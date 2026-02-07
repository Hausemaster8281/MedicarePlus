import requests
import json
import os

BASE_URL = os.getenv("API_URL", "http://localhost:8000")

def print_result(name, response):
    if response.status_code == 200:
        print(f"[PASS] {name}: {response.json()}")
    else:
        print(f"[FAIL] {name}: {response.status_code} - {response.text}")

def test_root():
    try:
        r = requests.get(f"{BASE_URL}/")
        print_result("Root", r)
    except Exception as e:
        print(f"[ERR] Root: {e}")

def test_breast_cancer():
    data = {
        "radius_mean": 17.99, "texture_mean": 10.38, "perimeter_mean": 122.8,
        "area_mean": 1001.0, "smoothness_mean": 0.1184, "compactness_mean": 0.2776,
        "concavity_mean": 0.3001, "concave_points_mean": 0.1471, "symmetry_mean": 0.2419,
        "fractal_dimension_mean": 0.07871, "radius_se": 1.095, "texture_se": 0.9053,
        "perimeter_se": 8.589, "area_se": 153.4, "smoothness_se": 0.006399,
        "compactness_se": 0.04904, "concavity_se": 0.05373, "concave_points_se": 0.01587,
        "symmetry_se": 0.03003, "fractal_dimension_se": 0.006193, "radius_worst": 25.38,
        "texture_worst": 17.33, "perimeter_worst": 184.6, "area_worst": 2019.0,
        "smoothness_worst": 0.1622, "compactness_worst": 0.6656, "concavity_worst": 0.7119,
        "concave_points_worst": 0.2654, "symmetry_worst": 0.4601, "fractal_dimension_worst": 0.1189
    }
    try:
        r = requests.post(f"{BASE_URL}/predict/breast_cancer", json=data)
        print_result("Breast Cancer", r)
    except Exception as e:
        print(f"[ERR] Breast Cancer: {e}")

def test_diabetes():
    data = {
        "Pregnancies": 6, "Glucose": 148, "BloodPressure": 72,
        "SkinThickness": 35, "Insulin": 0, "BMI": 33.6,
        "DiabetesPedigreeFunction": 0.627, "Age": 50
    }
    try:
        r = requests.post(f"{BASE_URL}/predict/diabetes", json=data)
        print_result("Diabetes", r)
    except Exception as e:
         print(f"[ERR] Diabetes: {e}")

def test_heart():
    data = {
        "age": 63, "sex": 1, "cp": 3, "trestbps": 145, "chol": 233,
        "fbs": 1, "restecg": 0, "thalach": 150, "exang": 0,
        "oldpeak": 2.3, "slope": 0, "ca": 0, "thal": 1
    }
    try:
        r = requests.post(f"{BASE_URL}/predict/heart", json=data)
        print_result("Heart Disease", r)
    except Exception as e:
         print(f"[ERR] Heart: {e}")

def test_liver():
    data = {
        "Age": 65, "Gender": "Female", "Total_Bilirubin": 0.7,
        "Direct_Bilirubin": 0.1, "Alkaline_Phosphotase": 187,
        "Alamine_Aminotransferase": 16, "Aspartate_Aminotransferase": 18,
        "Total_Protiens": 6.8, "Albumin": 3.3, "Albumin_and_Globulin_Ratio": 0.9
    }
    try:
        r = requests.post(f"{BASE_URL}/predict/liver", json=data)
        print_result("Liver Disease", r)
    except Exception as e:
         print(f"[ERR] Liver: {e}")

def test_kidney():
    data = {
        "age": 48.0, "bp": 80.0, "sg": 1.020, "al": 1.0, "su": 0.0,
        "rbc": "normal", "pc": "normal", "pcc": "notpresent", "ba": "notpresent",
        "bgr": 121.0, "bu": 36.0, "sc": 1.2, "sod": 137.5, "pot": 4.6,
        "hemo": 15.4, "pcv": 44, "wc": 7800, "rc": 5.2,
        "htn": "yes", "dm": "yes", "cad": "no", "appet": "good",
        "pe": "no", "ane": "no"
    }
    try:
        r = requests.post(f"{BASE_URL}/predict/kidney", json=data)
        print_result("Kidney Disease", r)
    except Exception as e:
         print(f"[ERR] Kidney: {e}")

if __name__ == "__main__":
    print(f"Testing API at {BASE_URL}")
    test_root()
    test_breast_cancer()
    test_diabetes()
    test_heart()
    test_liver()
    test_kidney()
    print("To test Malaria/Pneumonia, ensure you have sample images and use curl or extend this script.")
