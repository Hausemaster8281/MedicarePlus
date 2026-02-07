import os

class Settings:
    PROJECT_NAME: str = "Health Prediction API"
    VERSION: str = "1.0.0"
    
    # Path navigation: core -> app -> backend -> Med-Lab-main
    BASE_DIR = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
    # Models are now in backend/AI_models
    MODELS_DIR = os.path.join(BASE_DIR, "AI_models")
    
    MODEL_PATHS = {
        "breast_cancer": "breast_cancer.pkl",
        "diabetes": "diabetes.pkl",
        "heart": "heart.pkl",
        "kidney": "kidney.pkl",
        "liver": "liver.pkl",
        "malaria": "malaria.h5",
        "pneumonia": "pneumonia.h5"
    }

settings = Settings()
