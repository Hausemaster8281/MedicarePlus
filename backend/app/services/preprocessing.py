import numpy as np
import cv2
import io
from PIL import Image

class Preprocessor:
    
    @staticmethod
    def preprocess_breast_cancer(data):
        # Input order must match training
        return [[
            data.radius_mean, data.texture_mean, data.perimeter_mean, data.area_mean,
            data.smoothness_mean, data.compactness_mean, data.concavity_mean,
            data.concave_points_mean, data.symmetry_mean, data.fractal_dimension_mean,
            data.radius_se, data.texture_se, data.perimeter_se, data.area_se,
            data.smoothness_se, data.compactness_se, data.concavity_se,
            data.concave_points_se, data.symmetry_se, data.fractal_dimension_se,
            data.radius_worst, data.texture_worst, data.perimeter_worst, data.area_worst,
            data.smoothness_worst, data.compactness_worst, data.concavity_worst,
            data.concave_points_worst, data.symmetry_worst, data.fractal_dimension_worst
        ]]

    @staticmethod
    def preprocess_diabetes(data):
        return [[
            data.Pregnancies, data.Glucose, data.BloodPressure, data.SkinThickness,
            data.Insulin, data.BMI, data.DiabetesPedigreeFunction, data.Age
        ]]

    @staticmethod
    def preprocess_heart(data):
        return [[
            data.age, data.sex, data.cp, data.trestbps, data.chol, data.fbs,
            data.restecg, data.thalach, data.exang, data.oldpeak, data.slope,
            data.ca, data.thal
        ]]

    @staticmethod
    def preprocess_liver(data):
        # Gender handling: Model likely expects 1 for Male, 0 for Female based on One-Hot Encoding
        # The notebook did: pd.get_dummies(data, columns=['Gender'], drop_first=True)
        # If 'Male' is dropped or kept? Usually Female is 0, Male is 1 if Female is first alphabetically? 
        # Actually Female (F) < Male (M). So Female is dropped. 
        # Gender_Male column: 1 if Male, 0 if Female.
        gender_male = 1 if data.Gender == "Male" else 0
        
        return [[
            data.Age, gender_male, data.Total_Bilirubin, data.Direct_Bilirubin,
            data.Alkaline_Phosphotase, data.Alamine_Aminotransferase,
            data.Aspartate_Aminotransferase, data.Total_Protiens,
            data.Albumin, data.Albumin_and_Globulin_Ratio
        ]]

    @staticmethod
    def preprocess_kidney(data):
        # Mappings from notebook
        mappings = {
            "rbc": {"abnormal": 1, "normal": 0},
            "pc": {"abnormal": 1, "normal": 0},
            "pcc": {"present": 1, "notpresent": 0},
            "ba": {"notpresent": 0, "present": 1},
            "htn": {"yes": 1, "no": 0},
            "dm": {"yes": 1, "no": 0},
            "cad": {"yes": 1, "no": 0},
            "appet": {"good": 1, "poor": 0},
            "pe": {"yes": 1, "no": 0},
            "ane": {"yes": 1, "no": 0}
        }
        
        # Original columns: [age, bp, sg, al, su, rbc, pc, pcc, ba, bgr, bu, sc, sod, pot, hemo, pcv, wc, rc, htn, dm, cad, appet, pe, ane]
        # Dropped: ['sg', 'appet', 'rc', 'pcv', 'hemo', 'sod']
        return [[
            data.age, data.bp, data.al, data.su,
            mappings["rbc"][data.rbc],
            mappings["pc"][data.pc],
            mappings["pcc"][data.pcc],
            mappings["ba"][data.ba],
            data.bgr, data.bu, data.sc, data.pot, data.wc,
            mappings["htn"][data.htn],
            mappings["dm"][data.dm],
            mappings["cad"][data.cad],
            mappings["pe"][data.pe],
            mappings["ane"][data.ane]
        ]]

    @staticmethod
    async def preprocess_image(file, target_size, grayscale=False):
        contents = await file.read()
        nparr = np.frombuffer(contents, np.uint8)
        
        if grayscale:
            img = cv2.imdecode(nparr, cv2.IMREAD_GRAYSCALE)
        else:
            img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
            
        if img is None:
            raise ValueError("Could not read image")

        img_resized = cv2.resize(img, target_size)
        
        # Reshape for model input: (1, height, width, channels)
        if grayscale:
            # Add channel dimension for grayscale: (H, W) -> (H, W, 1)
            img_resized = img_resized.reshape(target_size[0], target_size[1], 1)
        else:
            # OpenCV reads as BGR, convert to RGB if needed? 
            # Notebooks usually use matplotlib/PIL which are RGB. Let's convert BGR to RGB.
            img_resized = cv2.cvtColor(img_resized, cv2.COLOR_BGR2RGB)
            
        # Normalize
        img_normalized = img_resized / 255.0
        
        # Add batch dimension: (1, H, W, C)
        img_batch = np.expand_dims(img_normalized, axis=0)
        
        return img_batch
