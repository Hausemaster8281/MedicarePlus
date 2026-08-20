from fastapi import APIRouter, HTTPException, UploadFile, File
from app.schemas.prediction import (
    PredictionOutput, 
    BreastCancerInput, 
    DiabetesInput, 
    HeartDiseaseInput, 
    LiverDiseaseInput, 
    KidneyDiseaseInput
)
from app.services.model_loader import ModelLoader
from app.services.preprocessing import Preprocessor
from app.services.explainability import ExplainabilityService
import numpy as np

router = APIRouter()

# Feature name constants for each tabular model
BREAST_CANCER_FEATURES = [
    "Radius Mean", "Texture Mean", "Perimeter Mean", "Area Mean",
    "Smoothness Mean", "Compactness Mean", "Concavity Mean",
    "Concave Points Mean", "Symmetry Mean", "Fractal Dimension Mean",
    "Radius SE", "Texture SE", "Perimeter SE", "Area SE",
    "Smoothness SE", "Compactness SE", "Concavity SE",
    "Concave Points SE", "Symmetry SE", "Fractal Dimension SE",
    "Radius Worst", "Texture Worst", "Perimeter Worst", "Area Worst",
    "Smoothness Worst", "Compactness Worst", "Concavity Worst",
    "Concave Points Worst", "Symmetry Worst", "Fractal Dimension Worst"
]

DIABETES_FEATURES = [
    "Pregnancies", "Glucose", "Blood Pressure", "Skin Thickness",
    "Insulin", "BMI", "Diabetes Pedigree Function", "Age"
]

HEART_FEATURES = [
    "Age", "Sex", "Chest Pain Type", "Resting BP", "Cholesterol",
    "Fasting Blood Sugar", "Resting ECG", "Max Heart Rate",
    "Exercise Angina", "ST Depression", "ST Slope", "Major Vessels", "Thalassemia"
]

LIVER_FEATURES = [
    "Age", "Total Bilirubin", "Direct Bilirubin",
    "Alkaline Phosphotase", "Alamine Aminotransferase",
    "Aspartate Aminotransferase", "Total Proteins",
    "Albumin", "Albumin/Globulin Ratio", "Gender (Male)"
]

KIDNEY_FEATURES = [
    "Age", "Blood Pressure", "Albumin", "Sugar",
    "Red Blood Cells", "Pus Cell", "Pus Cell Clumps",
    "Bacteria", "Blood Glucose Random", "Blood Urea",
    "Serum Creatinine", "Potassium", "WBC Count",
    "Hypertension", "Diabetes Mellitus", "Coronary Artery Disease",
    "Pedal Edema", "Anemia"
]


@router.post("/breast_cancer", response_model=PredictionOutput)
def predict_breast_cancer(input_data: BreastCancerInput):
    model = ModelLoader.get_model("breast_cancer")
    if not model:
        raise HTTPException(status_code=503, detail="Model 'breast_cancer' not loaded")
    
    try:
        data = Preprocessor.preprocess_breast_cancer(input_data)
        prediction = model.predict(data)
        result = "Malignant" if prediction[0] == 1 else "Benign"
        
        explainability = ExplainabilityService.get_tabular_explainability(
            model, data, BREAST_CANCER_FEATURES
        )
        
        return {"prediction": result, "explainability": explainability}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/diabetes", response_model=PredictionOutput)
def predict_diabetes(input_data: DiabetesInput):
    model = ModelLoader.get_model("diabetes")
    if not model:
        raise HTTPException(status_code=503, detail="Model 'diabetes' not loaded")
    
    try:
        data = Preprocessor.preprocess_diabetes(input_data)
        prediction = model.predict(data)
        result = "Diabetic" if prediction[0] == 1 else "Non-Diabetic"
        
        explainability = ExplainabilityService.get_tabular_explainability(
            model, data, DIABETES_FEATURES
        )
        
        return {"prediction": result, "explainability": explainability}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/heart", response_model=PredictionOutput)
def predict_heart(input_data: HeartDiseaseInput):
    model = ModelLoader.get_model("heart")
    if not model:
        raise HTTPException(status_code=503, detail="Model 'heart' not loaded")
    
    try:
        data = Preprocessor.preprocess_heart(input_data)
        prediction = model.predict(data)
        result = "Heart Disease Detected" if prediction[0] == 1 else "Healthy Heart"
        
        explainability = ExplainabilityService.get_tabular_explainability(
            model, data, HEART_FEATURES
        )
        
        return {"prediction": result, "explainability": explainability}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/liver", response_model=PredictionOutput)
def predict_liver(input_data: LiverDiseaseInput):
    model = ModelLoader.get_model("liver")
    if not model:
        raise HTTPException(status_code=503, detail="Model 'liver' not loaded")
    
    try:
        data = Preprocessor.preprocess_liver(input_data)
        prediction = model.predict(data)
        # Based on notebook analysis: 1 = Healthy, 0 = Disease (after replace([2,1],[1,0]))
        result = "Healthy Liver" if prediction[0] == 1 else "Liver Disease Detected"
        
        explainability = ExplainabilityService.get_tabular_explainability(
            model, data, LIVER_FEATURES
        )
        
        return {"prediction": result, "explainability": explainability}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/kidney", response_model=PredictionOutput)
def predict_kidney(input_data: KidneyDiseaseInput):
    model = ModelLoader.get_model("kidney")
    if not model:
        raise HTTPException(status_code=503, detail="Model 'kidney' not loaded")
    
    try:
        data = Preprocessor.preprocess_kidney(input_data)
        prediction = model.predict(data)
        # Based on notebook analysis: 1 = CKD, 0 = NotCKD
        result = "Chronic Kidney Disease Detected" if prediction[0] == 1 else "Healthy Kidney"
        
        explainability = ExplainabilityService.get_tabular_explainability(
            model, data, KIDNEY_FEATURES
        )
        
        return {"prediction": result, "explainability": explainability}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/malaria", response_model=PredictionOutput)
async def predict_malaria(file: UploadFile = File(...)):
    model = ModelLoader.get_model("malaria")
    if not model:
        raise HTTPException(status_code=503, detail="Model 'malaria' not loaded")
    
    try:
        # Resize to 36x36, RGB (Model expects (36, 36, 3))
        data = await Preprocessor.preprocess_image(file, (36, 36), grayscale=False)
        prediction = model.predict(data)
        probability = float(prediction[0][0])
        
        # 0: Parasitized, 1: Uninfected
        label = "Uninfected" if probability > 0.5 else "Parasitized"
        confidence = probability if probability > 0.5 else 1 - probability
        
        # Generate Grad-CAM
        explainability = ExplainabilityService.get_gradcam_heatmap(model, data)
        
        return {"prediction": label, "confidence": confidence, "explainability": explainability}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.post("/pneumonia", response_model=PredictionOutput)
async def predict_pneumonia(file: UploadFile = File(...)):
    model = ModelLoader.get_model("pneumonia")
    if not model:
        raise HTTPException(status_code=503, detail="Model 'pneumonia' not loaded")
    
    try:
        # Resize to 36x36, Grayscale (Model expects (36, 36, 1))
        data = await Preprocessor.preprocess_image(file, (36, 36), grayscale=True)
        prediction = model.predict(data)
        probability = float(prediction[0][0])
        
        # 0: Normal, 1: Pneumonia (inverted from model output)
        label = "Normal" if probability > 0.5 else "Pneumonia"
        confidence = probability if probability > 0.5 else 1 - probability
        
        # Generate Grad-CAM
        explainability = ExplainabilityService.get_gradcam_heatmap(model, data)
        
        return {"prediction": label, "confidence": confidence, "explainability": explainability}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
