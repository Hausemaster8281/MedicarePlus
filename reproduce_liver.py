import requests

url = "http://localhost:8000/predict/liver"

def test_liver(data):
    response = requests.post(url, json=data)
    print(f"Data: {data['Total_Bilirubin']}, {data['Albumin']} -> {response.json()['prediction']}")

# Very healthy
data_healthy = {
    "Age": 20,
    "Gender": "Female",
    "Total_Bilirubin": 0.4,
    "Direct_Bilirubin": 0.1,
    "Alkaline_Phosphotase": 100.0,
    "Alamine_Aminotransferase": 10.0,
    "Aspartate_Aminotransferase": 15.0,
    "Total_Protiens": 7.5,
    "Albumin": 4.5,
    "Albumin_and_Globulin_Ratio": 1.5
}

# Very unhealthy
data_diseased = {
    "Age": 50,
    "Gender": "Male",
    "Total_Bilirubin": 10.0,
    "Direct_Bilirubin": 5.0,
    "Alkaline_Phosphotase": 800.0,
    "Alamine_Aminotransferase": 200.0,
    "Aspartate_Aminotransferase": 250.0,
    "Total_Protiens": 5.0,
    "Albumin": 2.0,
    "Albumin_and_Globulin_Ratio": 0.5
}

test_liver(data_healthy)
test_liver(data_diseased)
