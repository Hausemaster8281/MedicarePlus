import numpy as np
import cv2
import base64
import io
import tensorflow as tf


class ExplainabilityService:

    @staticmethod
    def get_tabular_explainability(model, input_data, feature_names):
        """
        Compute feature importance for tree-based or linear sklearn models.
        Returns a sorted list of {feature, importance} dicts.
        """
        try:
            # Tree-based models (RandomForest, DecisionTree, GradientBoosting, etc.)
            if hasattr(model, 'feature_importances_'):
                importances = model.feature_importances_
            # Linear models (LogisticRegression, SVM with linear kernel, etc.)
            elif hasattr(model, 'coef_'):
                importances = np.abs(model.coef_).flatten()
            else:
                return None

            # Pair feature names with importances
            feature_importance_pairs = []
            for i, name in enumerate(feature_names):
                if i < len(importances):
                    feature_importance_pairs.append({
                        "feature": name,
                        "importance": round(float(importances[i]), 4)
                    })

            # Sort by importance descending
            feature_importance_pairs.sort(key=lambda x: x["importance"], reverse=True)

            # Normalize to percentages (relative to max)
            if feature_importance_pairs:
                max_imp = feature_importance_pairs[0]["importance"]
                if max_imp > 0:
                    for item in feature_importance_pairs:
                        item["percentage"] = round((item["importance"] / max_imp) * 100, 1)
                else:
                    for item in feature_importance_pairs:
                        item["percentage"] = 0.0

            return {
                "type": "tabular",
                "data": feature_importance_pairs
            }
        except Exception as e:
            print(f"Explainability error (tabular): {e}")
            return None

    @staticmethod
    def get_gradcam_heatmap(model, preprocessed_image, original_image_bytes=None):
        """
        Generate Grad-CAM heatmap for a Keras CNN model.
        Returns a dict with base64-encoded heatmap overlay image.
        """
        try:
            # Find the last convolutional layer
            last_conv_layer = None
            for layer in reversed(model.layers):
                if isinstance(layer, tf.keras.layers.Conv2D):
                    last_conv_layer = layer
                    break

            if last_conv_layer is None:
                print("No Conv2D layer found for Grad-CAM")
                return None

            # ---- Choose the best conv layer for Grad-CAM ----
            # Prefer an earlier conv layer with larger spatial dimensions for better detail
            # but not the very first one (too low-level features)
            conv_layers = [l for l in model.layers if isinstance(l, tf.keras.layers.Conv2D)]
            if len(conv_layers) >= 2:
                # Use second conv layer (good balance of spatial size and semantic features)
                target_conv_layer = conv_layers[1]
            else:
                target_conv_layer = conv_layers[0]

            print(f"Grad-CAM: using layer '{target_conv_layer.name}' with shape {target_conv_layer.output_shape}")

            # ---- Two-part model approach for reliable Grad-CAM ----
            # Part 1: input → target conv layer
            conv_model = tf.keras.Model(
                inputs=model.input,
                outputs=target_conv_layer.output
            )

            # Part 2: target conv layer → prediction
            layer_idx = None
            for i, layer in enumerate(model.layers):
                if layer.name == target_conv_layer.name:
                    layer_idx = i
                    break

            classifier_input = tf.keras.Input(shape=target_conv_layer.output.shape[1:])
            x = classifier_input
            for layer in model.layers[layer_idx + 1:]:
                x = layer(x)
            classifier_model = tf.keras.Model(classifier_input, x)

            # Step 1: Get conv outputs
            img_tensor = tf.cast(preprocessed_image, tf.float32)
            conv_outputs_val = conv_model(img_tensor)

            # Step 2: Forward through classifier to find predicted class
            full_pred = model.predict(preprocessed_image)
            if full_pred.shape[-1] > 1:
                # Multi-class (softmax): use the predicted class
                pred_class_idx = int(np.argmax(full_pred[0]))
            else:
                # Binary (sigmoid): use index 0
                pred_class_idx = 0

            print(f"Grad-CAM: prediction={full_pred[0]}, using class idx={pred_class_idx}")

            # Step 3: Compute gradients for the PREDICTED class
            conv_tensor = tf.constant(conv_outputs_val)
            with tf.GradientTape() as tape:
                tape.watch(conv_tensor)
                predictions = classifier_model(conv_tensor)
                if predictions.shape[-1] > 1:
                    loss = predictions[0, pred_class_idx]
                else:
                    loss = predictions[0, 0]

            grads = tape.gradient(loss, conv_tensor)

            if grads is None:
                print("Grad-CAM: gradients are None")
                return None

            grad_max = tf.reduce_max(tf.abs(grads)).numpy()
            print(f"Grad-CAM debug: grad_max={grad_max}, loss={loss.numpy()}")

            # Global average pooling of gradients
            pooled_grads = tf.reduce_mean(grads, axis=(0, 1, 2))

            # Weight conv outputs by pooled gradients
            conv_out = conv_tensor[0]
            heatmap = tf.reduce_sum(conv_out * pooled_grads, axis=-1)

            # ReLU to keep only positive activations
            heatmap = tf.maximum(heatmap, 0)
            heatmap = heatmap.numpy()

            # If heatmap is all zeros, try using absolute gradient weighting
            if np.max(heatmap) == 0:
                print("Grad-CAM: ReLU heatmap is all-zero, using absolute gradient weighting")
                heatmap_abs = tf.reduce_sum(tf.abs(conv_out * pooled_grads), axis=-1)
                heatmap = heatmap_abs.numpy()

            # Min-max normalization: stretch the actual value range to [0, 1]
            # This is critical because values are often clustered in a narrow range
            h_min = np.min(heatmap)
            h_max = np.max(heatmap)
            if h_max - h_min > 1e-10:
                heatmap = (heatmap - h_min) / (h_max - h_min)
            elif h_max > 0:
                heatmap = heatmap / h_max

            # Gamma correction to boost contrast
            heatmap = np.power(heatmap, 0.4)

            # Resize heatmap to match the input image size
            img_shape = preprocessed_image.shape[1:3]  # (H, W)
            heatmap_resized = cv2.resize(heatmap, (img_shape[1], img_shape[0]))

            # Convert to uint8 and apply colormap
            heatmap_uint8 = np.uint8(255 * heatmap_resized)
            heatmap_colored = cv2.applyColorMap(heatmap_uint8, cv2.COLORMAP_JET)

            # Get the original image for overlay
            original_img = preprocessed_image[0]
            if original_img.shape[-1] == 1:
                # Grayscale: convert to 3 channels
                original_img = np.concatenate([original_img] * 3, axis=-1)

            # Scale original image to uint8
            original_uint8 = np.uint8(255 * original_img)

            # Ensure BGR for OpenCV
            if original_uint8.shape[-1] == 3:
                original_bgr = cv2.cvtColor(original_uint8, cv2.COLOR_RGB2BGR)
            else:
                original_bgr = original_uint8

            # Superimpose heatmap on original image (make heatmap more prominent)
            superimposed = cv2.addWeighted(original_bgr, 0.3, heatmap_colored, 0.7, 0)

            # Upscale for better visibility
            display_size = (384, 384)
            superimposed = cv2.resize(superimposed, display_size, interpolation=cv2.INTER_CUBIC)
            original_display = cv2.resize(original_bgr, display_size, interpolation=cv2.INTER_CUBIC)

            # Encode both images to base64
            _, heatmap_buffer = cv2.imencode('.png', superimposed)
            heatmap_b64 = base64.b64encode(heatmap_buffer).decode('utf-8')

            _, original_buffer = cv2.imencode('.png', original_display)
            original_b64 = base64.b64encode(original_buffer).decode('utf-8')

            return {
                "type": "gradcam",
                "data": {
                    "heatmap": heatmap_b64,
                    "original": original_b64
                }
            }
        except Exception as e:
            print(f"Explainability error (Grad-CAM): {e}")
            import traceback
            traceback.print_exc()
            return None
