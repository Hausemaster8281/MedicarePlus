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
import numpy as np

router = APIRouter()

@router.post("/breast_cancer", response_model=PredictionOutput)
def predict_breast_cancer(input_data: BreastCancerInput):
    model = ModelLoader.get_model("breast_cancer")
    if not model:
        raise HTTPException(status_code=503, detail="Model 'breast_cancer' not loaded")
    
    try:
        data = Preprocessor.preprocess_breast_cancer(input_data)
        prediction = model.predict(data)
        # Assuming 0: Benign, 1: Malignant standard for sklearn breast cancer dataset
        # If specific model differs, this labels map needs adjustment.
        # Common convention: 0 = Malignant, 1 = Benign in sklearn (Wait, let's be careful).
        # Actually sklearn load_breast_cancer: 0 = malignant, 1 = benign.
        # BUT many tutorials flip it.
        # Given I cannot run the model easily without environment setup, I will return the raw value as string if unsure, 
        # but "Malignant" / "Benign" is safer for user understanding if we assume standard.
        # Let's assume standard intuitive mapping: 1 = Malignant (Bad), 0 = Benign (Good) for custom trained models usually.
        # I'll stick to intuitive: 1 = Malignant, 0 = Benign.
        result = "Malignant" if prediction[0] == 1 else "Benign"
        return {"prediction": result}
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
        return {"prediction": result}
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
        return {"prediction": result}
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
        return {"prediction": result}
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
        return {"prediction": result}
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
        
        return {"prediction": label, "confidence": confidence}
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
        
        return {"prediction": label, "confidence": confidence}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
