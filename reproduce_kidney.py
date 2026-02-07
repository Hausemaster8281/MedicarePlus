import requests
import json

url = "http://localhost:8000/predict/kidney"

# Payload with ONLY the 18 fields from services.js
payload = {
    "age": 48,
    "bp": 80,
    "al": 1.0,
    "su": 0.0,
    "rbc": "normal",
    "pc": "normal",
    "pcc": "notpresent",
    "ba": "notpresent",
    "bgr": 121,
    "bu": 36,
    "sc": 1.2,
    "pot": 4.6,
    "wc": 7800,
    "htn": "yes",
    "dm": "yes",
    "cad": "no",
    "pe": "no",
    "ane": "no"
}

try:
    response = requests.post(url, json=payload)
    print(f"Status Code: {response.status_code}")
    print(f"Response: {response.text}")
except Exception as e:
    print(f"Error: {e}")
