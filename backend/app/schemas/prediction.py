from pydantic import BaseModel, Field
from typing import Optional
try:
    from typing import Literal
except ImportError:
    from typing_extensions import Literal

class PredictionOutput(BaseModel):
    prediction: str
    confidence: Optional[float] = None


# 1. Breast Cancer
class BreastCancerInput(BaseModel):
    radius_mean: float
    texture_mean: float
    perimeter_mean: float
    area_mean: float
    smoothness_mean: float
    compactness_mean: float
    concavity_mean: float
    concave_points_mean: float
    symmetry_mean: float
    fractal_dimension_mean: float
    radius_se: float
    texture_se: float
    perimeter_se: float
    area_se: float
    smoothness_se: float
    compactness_se: float
    concavity_se: float
    concave_points_se: float
    symmetry_se: float
    fractal_dimension_se: float
    radius_worst: float
    texture_worst: float
    perimeter_worst: float
    area_worst: float
    smoothness_worst: float
    compactness_worst: float
    concavity_worst: float
    concave_points_worst: float
    symmetry_worst: float
    fractal_dimension_worst: float

# 2. Diabetes
class DiabetesInput(BaseModel):
    Pregnancies: int = Field(..., ge=0)
    Glucose: float = Field(..., ge=0)
    BloodPressure: float = Field(..., ge=0)
    SkinThickness: float = Field(..., ge=0)
    Insulin: float = Field(..., ge=0)
    BMI: float = Field(..., ge=0)
    DiabetesPedigreeFunction: float = Field(..., ge=0)
    Age: int = Field(..., ge=0)

# 3. Heart Disease
class HeartDiseaseInput(BaseModel):
    age: int = Field(..., ge=0)
    sex: int = Field(..., description="1: Male, 0: Female")
    cp: int = Field(..., description="Chest Pain Type (0-3)")
    trestbps: float = Field(..., description="Resting Blood Pressure")
    chol: float = Field(..., description="Serum Cholestoral in mg/dl")
    fbs: int = Field(..., description="Fasting Blood Sugar > 120 mg/dl (1 = true; 0 = false)")
    restecg: int = Field(..., description="Resting Electrocardiographic Results (0-2)")
    thalach: float = Field(..., description="Maximum Heart Rate Achieved")
    exang: int = Field(..., description="Exercise Induced Angina (1 = yes; 0 = no)")
    oldpeak: float = Field(..., description="ST depression induced by exercise relative to rest")
    slope: int = Field(..., description="Slope of the peak exercise ST segment (0-2)")
    ca: int = Field(..., description="Number of major vessels (0-4) colored by flourosopy")
    thal: int = Field(..., description="Thalassemia (0-3)")

# 4. Liver Disease
class LiverDiseaseInput(BaseModel):
    Age: int = Field(..., ge=0)
    Gender: Literal["Male", "Female"]
    Total_Bilirubin: float
    Direct_Bilirubin: float
    Alkaline_Phosphotase: float
    Alamine_Aminotransferase: float
    Aspartate_Aminotransferase: float
    Total_Protiens: float
    Albumin: float
    Albumin_and_Globulin_Ratio: float

# 5. Kidney Disease
class KidneyDiseaseInput(BaseModel):
    age: float
    bp: float = Field(..., description="Blood Pressure")
    sg: float = Field(..., description="Specific Gravity")
    al: float = Field(..., description="Albumin")
    su: float = Field(..., description="Sugar")
    rbc: Literal["normal", "abnormal"] = Field(..., description="Red Blood Cells")
    pc: Literal["normal", "abnormal"] = Field(..., description="Pus Cell")
    pcc: Literal["present", "notpresent"] = Field(..., description="Pus Cell Clumps")
    ba: Literal["present", "notpresent"] = Field(..., description="Bacteria")
    bgr: float = Field(..., description="Blood Glucose Random")
    bu: float = Field(..., description="Blood Urea")
    sc: float = Field(..., description="Serum Creatinine")
    sod: float = Field(..., description="Sodium")
    pot: float = Field(..., description="Potassium")
    hemo: float = Field(..., description="Hemoglobin")
    pcv: float = Field(..., description="Packed Cell Volume")
    wc: float = Field(..., description="White Blood Cell Count")
    rc: float = Field(..., description="Red Blood Cell Count")
    htn: Literal["yes", "no"] = Field(..., description="Hypertension")
    dm: Literal["yes", "no"] = Field(..., description="Diabetes Mellitus")
    cad: Literal["yes", "no"] = Field(..., description="Coronary Artery Disease")
    appet: Literal["good", "poor"] = Field(..., description="Appetite")
    pe: Literal["yes", "no"] = Field(..., description="Pedal Edema")
    ane: Literal["yes", "no"] = Field(..., description="Anemia")
