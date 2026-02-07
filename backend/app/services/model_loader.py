import pickle
import os
import tensorflow as tf
from app.core.config import settings

class ModelLoader:
    _models = {}

    @classmethod
    def load_models(cls):
        """Loads all models defined in settings into memory."""
        print(f"Loading models from: {settings.MODELS_DIR}")
        
        if not os.path.exists(settings.MODELS_DIR):
             print(f"Error: Models directory not found at {settings.MODELS_DIR}")
             return

        for name, filename in settings.MODEL_PATHS.items():
            path = os.path.join(settings.MODELS_DIR, filename)
            
            if not os.path.exists(path):
                print(f"Warning: Model file not found: {path}")
                continue
            
            try:
                if filename.endswith(".pkl"):
                    with open(path, "rb") as f:
                        cls._models[name] = pickle.load(f)
                    print(f"Loaded {name} (Pickle)")
                elif filename.endswith(".h5"):
                    # Suppress TensorFlow warnings if possible or just load
                    cls._models[name] = tf.keras.models.load_model(path)
                    print(f"Loaded {name} (Keras)")
            except Exception as e:
                print(f"Failed to load model {name}: {e}")
    
    @classmethod
    def get_model(cls, name):
        """Retrieves a loaded model by name."""
        return cls._models.get(name)
