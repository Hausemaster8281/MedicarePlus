# HL7 FHIR Export & Import Guide

## How to Export a Prediction as HL7 FHIR

### Step 1 — Run a Prediction

1. Open MediCarePlus in your browser (`http://localhost:5173`)
2. Navigate to any disease detection page (e.g., Diabetes, Heart Disease, Kidney Disease, etc.)
3. Fill in the form with patient data and click **"Perform Analysis"**
4. Wait for the AI prediction result to appear

### Step 2 — Export as FHIR Bundle

1. On the prediction result screen, look **below the "Perform New Analysis" button**
2. You'll see a button labeled **"Export as HL7 FHIR"** (blue/indigo with a download icon)
3. Click it — the button will show "Exporting…" briefly
4. A `.json` file will download automatically (e.g., `medicareplus_diabetes_fhir_bundle.json`)
5. The button will briefly show "Downloaded!" to confirm success

### What's in the Downloaded File?

The JSON file is a **FHIR R4 Bundle** containing:

- **Patient** — age, gender (extracted from your input)
- **Observation** (one per input field) — each with a LOINC code where applicable (e.g., Glucose = `2345-7`, BMI = `39156-5`)
- **DiagnosticReport** — the AI prediction result, confidence score, and references to all observations

This file can be imported into any HL7 FHIR-compatible EHR system (Epic, Cerner, etc.).

---

## How to Use the API Directly

### Export (Prediction → FHIR Bundle)

```bash
curl -X POST http://localhost:8000/hl7/export \
  -H "Content-Type: application/json" \
  -d '{
    "disease_type": "diabetes",
    "input_data": {
      "Pregnancies": 6, "Glucose": 148, "BloodPressure": 72,
      "SkinThickness": 35, "Insulin": 0, "BMI": 33.6,
      "DiabetesPedigreeFunction": 0.627, "Age": 50
    },
    "prediction_result": {
      "prediction": "Diabetic",
      "confidence": 0.87
    }
  }' | python3 -m json.tool
```

### Import (FHIR Bundle → Model Input)

```bash
# Use a previously exported bundle file:
curl -X POST http://localhost:8000/hl7/import \
  -H "Content-Type: application/json" \
  -d '{
    "target_disease": "diabetes",
    "bundle": '"$(cat medicareplus_diabetes_fhir_bundle.json)"'
  }' | python3 -m json.tool
```

This returns the mapped fields ready to send to `/predict/diabetes`.

### Supported Disease Types

| Disease Type | Endpoint |
|-------------|----------|
| `diabetes` | `/predict/diabetes` |
| `heart` | `/predict/heart` |
| `kidney` | `/predict/kidney` |
| `liver` | `/predict/liver` |
| `breast_cancer` | `/predict/breast_cancer` |
| `malaria` | `/predict/malaria` (image — export only) |
| `pneumonia` | `/predict/pneumonia` (image — export only) |

---

## Running the Test Suite

```bash
# Make sure the backend is running first
sudo docker compose up --build -d

# Wait ~10 seconds for models to load, then:
python3 backend/scripts/test_hl7.py
```

All 5 tests should pass, confirming export, import, round-trip, error handling, and JSON validity.
