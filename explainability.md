# AI Model Explainability Implementation Details

This document outlines the architectural changes and features implemented to provide **Explainable AI (XAI)** capabilities for the 7 disease prediction models in the MediCarePlus platform. 

The goal of this implementation was to shift the AI models from "black boxes" into transparent, clinical decision-support tools by explaining exactly *why* a specific prediction was made.

## 1. Backend: Explainability Service
A centralized explainability engine was built at `backend/app/services/explainability.py` (`ExplainabilityService` class) to handle both tabular and image-based models dynamically.

### A. Tabular Data Models
**(Diabetes, Heart Disease, Kidney Disease, Liver Disease, Breast Cancer)**

For models built using sci-kit learn (Random Forests and Decision Trees), we implemented **Feature Importance Extraction**:
1. **Extraction:** The service dynamically checks if the loaded model exposes a `.feature_importances_` attribute.
2. **Mapping:** The service takes the raw array of feature importances and maps them directly to the human-readable input field names (e.g., matching the 8th feature array index to "BloodPressure").
3. **Sorting & Filtering:** The service sorts the features by their absolute contribution weight and returns the top 3-5 most influential factors that drove the specific prediction.
4. **Data Delivery:** The API returns a list of dictionaries containing the feature name, the input value provided by the user, and its percentage impact on the final decision.

### B. Image-Based Models
**(Malaria Cell Detection, Pneumonia Chest X-Ray)**

For Keras Deep Learning Convolutional Neural Networks (CNNs), we implemented **Grad-CAM (Gradient-weighted Class Activation Mapping)**:
1. **Layer Targeting:** The service identifies the final convolutional layer of the loaded CNN model.
2. **Gradient Computation:** When an image is passed through, the model computes the mathematical gradients of the predicted target class with respect to the output feature map of the final convolutional layer.
3. **Heatmap Generation:** These gradients are pooled and multiplied against the feature maps to generate a spatial heatmap indicating which pixels were most "activated" or "focused on" by the AI.
4. **Overlay & Encoding:** The heatmap uses OpenCV to apply a color map (JET) and overlays it transparently onto the original X-Ray or blood smear image.
5. **Data Delivery:** The superimposed image is encoded directly into a Base64 string and sent to the frontend inside the JSON response.

## 2. API Endpoint Updates
The `backend/app/api/endpoints/predict.py` file was updated to integrate the `ExplainabilityService` into every endpoint:
* Each HTTP route (e.g., `/predict/diabetes`, `/predict/pneumonia`) now intercepts the prediction result before sending it to the client.
* It passes the model, input data, and prediction result into the explainability service.
* An `explanation` key is appended to every API response containing either the feature importance list or the Base64 Grad-CAM image.

## 3. Frontend Visualization 
The `frontend/src/components/AI/PredictionResult.jsx` component was updated to render these explanations natively without altering the existing theme:
* **The "AI Insights" Panel:** A new visually distinct section appears underneath the main positive/negative prediction badge.
* **Tabular Rendering:** If tabular feature importances are detected, it renders them as a list of sleek progress bars, showing the exact percentage of contribution for top clinical factors (e.g., `Glucose: 156mg/dL (38% Impact)`).
* **Image Rendering:** If a Base64 string is detected, it renders a specialized "Model Focus Map" image container alongside the original uploaded image, allowing the doctor to visually compare the raw X-Ray against the Grad-CAM highlight.