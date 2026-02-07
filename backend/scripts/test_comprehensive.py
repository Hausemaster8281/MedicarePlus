import requests
import json
import os
import time

# Wait for API to be ready
BASE_URL = "http://localhost:8000"
print(f"Waiting for API at {BASE_URL}...")
for i in range(300):
    try:
        requests.get(f"{BASE_URL}/")
        print("API is ready.")
        break
    except:
        if i % 10 == 0:
            print(f"Waiting for API... ({i*2}s elapsed)")
        time.sleep(2)
else:
    print("API failed to come up.")
    exit(1)

def run_test(name, endpoint, payload_list, method="POST", is_file=False):
    print(f"\n--- Testing {name} ---")
    passes = 0
    for i, data in enumerate(payload_list):
        try:
            if is_file:
                # data is filename
                # Adjust path to look in project root "Testing Data" if running from backend/scripts
                # The script assumes it's run from backend/ usually, but file paths are relative to where it's run or need adjustment.
                # Let's assume user runs from project root or backend.
                # We will try to find the file.
                file_path = data
                if not os.path.exists(file_path):
                    # Try looking up one level if we are in backend
                    file_path = os.path.join("..", data)
                
                if not os.path.exists(file_path):
                     print(f"Case {i+1}: [SKIP] File not found: {data}")
                     continue

                files = {'file': open(file_path, 'rb')}
                r = requests.post(f"{BASE_URL}{endpoint}", files=files)
            else:
                r = requests.post(f"{BASE_URL}{endpoint}", json=data)
            
            if r.status_code == 200:
                print(f"Case {i+1}: [PASS] Response: {r.json()}")
                passes += 1
            else:
                print(f"Case {i+1}: [FAIL] Status: {r.status_code}, Response: {r.text}")
        except Exception as e:
            print(f"Case {i+1}: [ERR] {e}")
    
    print(f"{name} Results: {passes}/{len(payload_list)} passed.")

# 1. Breast Cancer Data (from CSV)
breast_cancer_cases = [
    # M
    {"radius_mean": 20.57, "texture_mean": 17.77, "perimeter_mean": 132.9, "area_mean": 1326, "smoothness_mean": 0.08474, "compactness_mean": 0.07864, "concavity_mean": 0.0869, "concave_points_mean": 0.07017, "symmetry_mean": 0.1812, "fractal_dimension_mean": 0.05667, "radius_se": 0.5435, "texture_se": 0.7339, "perimeter_se": 3.398, "area_se": 74.08, "smoothness_se": 0.005225, "compactness_se": 0.01308, "concavity_se": 0.0186, "concave_points_se": 0.0134, "symmetry_se": 0.01389, "fractal_dimension_se": 0.003532, "radius_worst": 24.99, "texture_worst": 23.41, "perimeter_worst": 158.8, "area_worst": 1956, "smoothness_worst": 0.1238, "compactness_worst": 0.1866, "concavity_worst": 0.2416, "concave_points_worst": 0.186, "symmetry_worst": 0.275, "fractal_dimension_worst": 0.08902},
    # M
    {"radius_mean": 19.69, "texture_mean": 21.25, "perimeter_mean": 130, "area_mean": 1203, "smoothness_mean": 0.1096, "compactness_mean": 0.1599, "concavity_mean": 0.1974, "concave_points_mean": 0.1279, "symmetry_mean": 0.2069, "fractal_dimension_mean": 0.05999, "radius_se": 0.7456, "texture_se": 0.7869, "perimeter_se": 4.585, "area_se": 94.03, "smoothness_se": 0.00615, "compactness_se": 0.04006, "concavity_se": 0.03832, "concave_points_se": 0.02058, "symmetry_se": 0.0225, "fractal_dimension_se": 0.004571, "radius_worst": 23.57, "texture_worst": 25.53, "perimeter_worst": 152.5, "area_worst": 1709, "smoothness_worst": 0.1444, "compactness_worst": 0.4245, "concavity_worst": 0.4504, "concave_points_worst": 0.243, "symmetry_worst": 0.3613, "fractal_dimension_worst": 0.08758},
    # M
    {"radius_mean": 11.42, "texture_mean": 20.38, "perimeter_mean": 77.58, "area_mean": 386.1, "smoothness_mean": 0.1425, "compactness_mean": 0.2839, "concavity_mean": 0.2414, "concave_points_mean": 0.1052, "symmetry_mean": 0.2597, "fractal_dimension_mean": 0.09744, "radius_se": 0.4956, "texture_se": 1.156, "perimeter_se": 3.445, "area_se": 27.23, "smoothness_se": 0.00911, "compactness_se": 0.07458, "concavity_se": 0.05661, "concave_points_se": 0.01867, "symmetry_se": 0.05963, "fractal_dimension_se": 0.009208, "radius_worst": 14.91, "texture_worst": 26.5, "perimeter_worst": 98.87, "area_worst": 567.7, "smoothness_worst": 0.2098, "compactness_worst": 0.8663, "concavity_worst": 0.6869, "concave_points_worst": 0.2575, "symmetry_worst": 0.6638, "fractal_dimension_worst": 0.173},
    # M
    {"radius_mean": 20.29, "texture_mean": 14.34, "perimeter_mean": 135.1, "area_mean": 1297, "smoothness_mean": 0.1003, "compactness_mean": 0.1328, "concavity_mean": 0.198, "concave_points_mean": 0.1043, "symmetry_mean": 0.1809, "fractal_dimension_mean": 0.05883, "radius_se": 0.7572, "texture_se": 0.7813, "perimeter_se": 5.438, "area_se": 94.44, "smoothness_se": 0.01149, "compactness_se": 0.02461, "concavity_se": 0.05688, "concave_points_se": 0.01885, "symmetry_se": 0.01756, "fractal_dimension_se": 0.005115, "radius_worst": 22.54, "texture_worst": 16.67, "perimeter_worst": 152.2, "area_worst": 1575, "smoothness_worst": 0.1374, "compactness_worst": 0.205, "concavity_worst": 0.4, "concave_points_worst": 0.1625, "symmetry_worst": 0.2364, "fractal_dimension_worst": 0.07678},
    # M
    {"radius_mean": 12.45, "texture_mean": 15.7, "perimeter_mean": 82.57, "area_mean": 477.1, "smoothness_mean": 0.1278, "compactness_mean": 0.17, "concavity_mean": 0.1578, "concave_points_mean": 0.08089, "symmetry_mean": 0.2087, "fractal_dimension_mean": 0.07613, "radius_se": 0.3345, "texture_se": 0.8902, "perimeter_se": 2.217, "area_se": 27.19, "smoothness_se": 0.00751, "compactness_se": 0.03345, "concavity_se": 0.03672, "concave_points_se": 0.01137, "symmetry_se": 0.02165, "fractal_dimension_se": 0.005082, "radius_worst": 15.47, "texture_worst": 23.75, "perimeter_worst": 103.4, "area_worst": 741.6, "smoothness_worst": 0.1791, "compactness_worst": 0.5249, "concavity_worst": 0.5355, "concave_points_worst": 0.1741, "symmetry_worst": 0.3985, "fractal_dimension_worst": 0.1244}
]

# 2. Diabetes
diabetes_cases = [
    {"Pregnancies": 6, "Glucose": 148, "BloodPressure": 72, "SkinThickness": 35, "Insulin": 0, "BMI": 33.6, "DiabetesPedigreeFunction": 0.627, "Age": 50},
    {"Pregnancies": 1, "Glucose": 85, "BloodPressure": 66, "SkinThickness": 29, "Insulin": 0, "BMI": 26.6, "DiabetesPedigreeFunction": 0.351, "Age": 31},
    {"Pregnancies": 8, "Glucose": 183, "BloodPressure": 64, "SkinThickness": 0, "Insulin": 0, "BMI": 23.3, "DiabetesPedigreeFunction": 0.672, "Age": 32},
    {"Pregnancies": 1, "Glucose": 89, "BloodPressure": 66, "SkinThickness": 23, "Insulin": 94, "BMI": 28.1, "DiabetesPedigreeFunction": 0.167, "Age": 21},
    {"Pregnancies": 0, "Glucose": 137, "BloodPressure": 40, "SkinThickness": 35, "Insulin": 168, "BMI": 43.1, "DiabetesPedigreeFunction": 2.288, "Age": 33}
]

# 3. Heart Disease
heart_cases = [
    {"age": 63, "sex": 1, "cp": 3, "trestbps": 145, "chol": 233, "fbs": 1, "restecg": 0, "thalach": 150, "exang": 0, "oldpeak": 2.3, "slope": 0, "ca": 0, "thal": 1},
    {"age": 37, "sex": 1, "cp": 2, "trestbps": 130, "chol": 250, "fbs": 0, "restecg": 1, "thalach": 187, "exang": 0, "oldpeak": 3.5, "slope": 0, "ca": 0, "thal": 2},
    {"age": 41, "sex": 0, "cp": 1, "trestbps": 130, "chol": 204, "fbs": 0, "restecg": 0, "thalach": 172, "exang": 0, "oldpeak": 1.4, "slope": 2, "ca": 0, "thal": 2},
    {"age": 56, "sex": 1, "cp": 1, "trestbps": 120, "chol": 236, "fbs": 0, "restecg": 1, "thalach": 178, "exang": 0, "oldpeak": 0.8, "slope": 2, "ca": 0, "thal": 2},
    {"age": 57, "sex": 0, "cp": 0, "trestbps": 120, "chol": 354, "fbs": 0, "restecg": 1, "thalach": 163, "exang": 1, "oldpeak": 0.6, "slope": 2, "ca": 0, "thal": 2}
]

# 4. Liver Disease
# Mapped Gender to string as expected by model
liver_cases = [
    {"Age": 65, "Gender": "Female", "Total_Bilirubin": 0.7, "Direct_Bilirubin": 0.1, "Alkaline_Phosphotase": 187, "Alamine_Aminotransferase": 16, "Aspartate_Aminotransferase": 18, "Total_Protiens": 6.8, "Albumin": 3.3, "Albumin_and_Globulin_Ratio": 0.9},
    {"Age": 62, "Gender": "Male", "Total_Bilirubin": 10.9, "Direct_Bilirubin": 5.5, "Alkaline_Phosphotase": 699, "Alamine_Aminotransferase": 64, "Aspartate_Aminotransferase": 100, "Total_Protiens": 7.5, "Albumin": 3.2, "Albumin_and_Globulin_Ratio": 0.74},
    {"Age": 62, "Gender": "Male", "Total_Bilirubin": 7.3, "Direct_Bilirubin": 4.1, "Alkaline_Phosphotase": 490, "Alamine_Aminotransferase": 60, "Aspartate_Aminotransferase": 68, "Total_Protiens": 7.0, "Albumin": 3.3, "Albumin_and_Globulin_Ratio": 0.89},
    {"Age": 58, "Gender": "Male", "Total_Bilirubin": 1.0, "Direct_Bilirubin": 0.4, "Alkaline_Phosphotase": 182, "Alamine_Aminotransferase": 14, "Aspartate_Aminotransferase": 20, "Total_Protiens": 6.8, "Albumin": 3.4, "Albumin_and_Globulin_Ratio": 1.00},
    {"Age": 72, "Gender": "Male", "Total_Bilirubin": 3.9, "Direct_Bilirubin": 2.0, "Alkaline_Phosphotase": 195, "Alamine_Aminotransferase": 27, "Aspartate_Aminotransferase": 59, "Total_Protiens": 7.3, "Albumin": 2.4, "Albumin_and_Globulin_Ratio": 0.40}
]

# 5. Kidney Disease
# Filling NaNs with normal/no/0 values to ensure test passes validation
kidney_cases = [
    # Row 0
    {"age": 48.0, "bp": 80.0, "sg": 1.020, "al": 1.0, "su": 0.0, "rbc": "normal", "pc": "normal", "pcc": "notpresent", "ba": "notpresent", "bgr": 121.0, "bu": 36.0, "sc": 1.2, "sod": 137.5, "pot": 4.6, "hemo": 15.4, "pcv": 44, "wc": 7800, "rc": 5.2, "htn": "yes", "dm": "yes", "cad": "no", "appet": "good", "pe": "no", "ane": "no"},
    # Row 1
    {"age": 7.0, "bp": 50.0, "sg": 1.020, "al": 4.0, "su": 0.0, "rbc": "normal", "pc": "normal", "pcc": "notpresent", "ba": "notpresent", "bgr": 100.0, "bu": 18.0, "sc": 0.8, "sod": 137.5, "pot": 4.6, "hemo": 11.3, "pcv": 38, "wc": 6000, "rc": 5.0, "htn": "no", "dm": "no", "cad": "no", "appet": "good", "pe": "no", "ane": "no"},
    # Row 2
    {"age": 62.0, "bp": 80.0, "sg": 1.010, "al": 2.0, "su": 3.0, "rbc": "normal", "pc": "normal", "pcc": "notpresent", "ba": "notpresent", "bgr": 423.0, "bu": 53.0, "sc": 1.8, "sod": 137.5, "pot": 4.6, "hemo": 9.6, "pcv": 31, "wc": 7500, "rc": 4.5, "htn": "no", "dm": "yes", "cad": "no", "appet": "poor", "pe": "no", "ane": "yes"},
    # Row 3
    {"age": 48.0, "bp": 70.0, "sg": 1.005, "al": 4.0, "su": 0.0, "rbc": "normal", "pc": "abnormal", "pcc": "present", "ba": "notpresent", "bgr": 117.0, "bu": 56.0, "sc": 3.8, "sod": 111.0, "pot": 2.5, "hemo": 11.2, "pcv": 32, "wc": 6700, "rc": 3.9, "htn": "yes", "dm": "no", "cad": "no", "appet": "poor", "pe": "yes", "ane": "yes"},
    # Row 4
    {"age": 51.0, "bp": 80.0, "sg": 1.010, "al": 2.0, "su": 0.0, "rbc": "normal", "pc": "normal", "pcc": "notpresent", "ba": "notpresent", "bgr": 106.0, "bu": 26.0, "sc": 1.4, "sod": 137.5, "pot": 4.6, "hemo": 11.6, "pcv": 35, "wc": 7300, "rc": 4.6, "htn": "no", "dm": "no", "cad": "no", "appet": "good", "pe": "no", "ane": "no"}
]

# 6. Malaria (Images)
malaria_files = [
    "Testing Data/p1.png",
    "Testing Data/p2.png",
    "Testing Data/p3.png",
    "Testing Data/u1.png",
    "Testing Data/u2.png"
]

# 7. Pneumonia (Images)
pneumonia_files = [
    "Testing Data/PNEUMONIA (1).jpeg",
    "Testing Data/PNEUMONIA (2).jpeg",
    "Testing Data/NORMAL  (1).jpeg",
    "Testing Data/NORMAL  (2).jpeg",
    "Testing Data/PNEUMONIA (3).jpeg"
]

print("Starting Comprehensive Tests...")

run_test("Breast Cancer", "/predict/breast_cancer", breast_cancer_cases)
run_test("Diabetes", "/predict/diabetes", diabetes_cases)
run_test("Heart Disease", "/predict/heart", heart_cases)
run_test("Liver Disease", "/predict/liver", liver_cases)
run_test("Kidney Disease", "/predict/kidney", kidney_cases)
run_test("Malaria", "/predict/malaria", malaria_files, is_file=True)
run_test("Pneumonia", "/predict/pneumonia", pneumonia_files, is_file=True)

print("\nAll Tests Complete.")
