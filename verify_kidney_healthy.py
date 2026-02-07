import requests
import json

url = "http://localhost:8000/predict/kidney"

# Payload with "Healthy" parameters based on common medical knowledge and notebook patterns
healthy_payload = {
    "age": 34,
    "bp": 70,
    "al": 0,
    "su": 0,
    "rbc": "normal",
    "pc": "normal",
    "pcc": "notpresent",
    "ba": "notpresent",
    "bgr": 121,
    "bu": 18,
    "sc": 1.2,
    "pot": 4.2,
    "wc": 6700,
    "htn": "no",
    "dm": "no",
    "cad": "no",
    "pe": "no",
    "ane": "no"
}

try:
    response = requests.post(url, json=healthy_payload)
    print(f"Status Code: {response.status_code}")
    print(f"Response: {response.text}")
except Exception as e:
    print(f"Error: {e}")
