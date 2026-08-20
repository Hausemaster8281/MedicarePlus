"""
HL7 FHIR R4 Conversion Service for MediCarePlus.

Converts prediction inputs/outputs to/from FHIR Bundle resources
(Patient, Observation, DiagnosticReport) using plain Python dicts
conforming to the FHIR R4 JSON specification.
"""

import uuid
from datetime import datetime


# ──────────────────────────────────────────────────────────────────────
# LOINC Mapping — Standard codes for common clinical observations
# ──────────────────────────────────────────────────────────────────────

LOINC_MAP = {
    # Diabetes fields
    "Glucose":                    ("2345-7",  "Glucose [Mass/volume] in Serum or Plasma"),
    "BloodPressure":              ("8480-6",  "Systolic blood pressure"),
    "BMI":                        ("39156-5", "Body mass index (BMI)"),
    "Insulin":                    ("2484-4",  "Insulin [Units/volume] in Serum or Plasma"),
    "SkinThickness":              ("unknown", "Skin Thickness"),
    "DiabetesPedigreeFunction":   ("unknown", "Diabetes Pedigree Function"),
    "Pregnancies":                ("11996-6", "Number of pregnancies"),
    # Heart fields
    "age":                        ("30525-0", "Age"),
    "Age":                        ("30525-0", "Age"),
    "sex":                        ("76689-9", "Sex assigned at birth"),
    "cp":                         ("unknown", "Chest Pain Type"),
    "trestbps":                   ("8480-6",  "Systolic blood pressure"),
    "chol":                       ("2093-3",  "Cholesterol [Mass/volume] in Serum or Plasma"),
    "fbs":                        ("1558-6",  "Fasting glucose [Mass/volume] in Serum or Plasma"),
    "restecg":                    ("unknown", "Resting ECG Results"),
    "thalach":                    ("8867-4",  "Heart rate"),
    "exang":                      ("unknown", "Exercise Induced Angina"),
    "oldpeak":                    ("unknown", "ST Depression"),
    "slope":                      ("unknown", "ST Slope"),
    "ca":                         ("unknown", "Number of Major Vessels"),
    "thal":                       ("unknown", "Thalassemia"),
    # Kidney fields
    "bp":                         ("8480-6",  "Systolic blood pressure"),
    "al":                         ("1751-7",  "Albumin [Mass/volume] in Serum or Plasma"),
    "su":                         ("2345-7",  "Glucose [Mass/volume] in Serum or Plasma"),
    "rbc":                        ("789-8",   "Erythrocytes [#/volume] in Blood"),
    "pc":                         ("5794-3",  "Pus cells"),
    "pcc":                        ("unknown", "Pus Cell Clumps"),
    "ba":                         ("unknown", "Bacteria"),
    "bgr":                        ("2345-7",  "Glucose [Mass/volume] in Serum or Plasma"),
    "bu":                         ("3094-0",  "Urea nitrogen [Mass/volume] in Serum or Plasma"),
    "sc":                         ("2160-0",  "Creatinine [Mass/volume] in Serum or Plasma"),
    "pot":                        ("6298-4",  "Potassium [Moles/volume] in Blood"),
    "wc":                         ("6690-2",  "Leukocytes [#/volume] in Blood"),
    "htn":                        ("unknown", "Hypertension"),
    "dm":                         ("unknown", "Diabetes Mellitus"),
    "cad":                        ("unknown", "Coronary Artery Disease"),
    "pe":                         ("unknown", "Pedal Edema"),
    "ane":                        ("unknown", "Anemia"),
    # Liver fields
    "Gender":                     ("76689-9", "Sex assigned at birth"),
    "Total_Bilirubin":            ("1975-2",  "Bilirubin.total [Mass/volume] in Serum or Plasma"),
    "Direct_Bilirubin":           ("1968-7",  "Bilirubin.direct [Mass/volume] in Serum or Plasma"),
    "Alkaline_Phosphotase":       ("6768-6",  "Alkaline phosphatase [Enzymatic activity/volume] in Serum or Plasma"),
    "Alamine_Aminotransferase":   ("1742-6",  "Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma"),
    "Aspartate_Aminotransferase": ("1920-8",  "Aspartate aminotransferase [Enzymatic activity/volume] in Serum or Plasma"),
    "Total_Protiens":             ("2885-2",  "Protein [Mass/volume] in Serum or Plasma"),
    "Albumin":                    ("1751-7",  "Albumin [Mass/volume] in Serum or Plasma"),
    "Albumin_and_Globulin_Ratio": ("unknown", "Albumin/Globulin Ratio"),
    # Breast cancer fields
    "radius_mean":                ("unknown", "Radius Mean"),
    "texture_mean":               ("unknown", "Texture Mean"),
    "perimeter_mean":             ("unknown", "Perimeter Mean"),
    "area_mean":                  ("unknown", "Area Mean"),
    "smoothness_mean":            ("unknown", "Smoothness Mean"),
    "compactness_mean":           ("unknown", "Compactness Mean"),
    "concavity_mean":             ("unknown", "Concavity Mean"),
    "concave_points_mean":        ("unknown", "Concave Points Mean"),
    "symmetry_mean":              ("unknown", "Symmetry Mean"),
    "fractal_dimension_mean":     ("unknown", "Fractal Dimension Mean"),
    "radius_se":                  ("unknown", "Radius SE"),
    "texture_se":                 ("unknown", "Texture SE"),
    "perimeter_se":               ("unknown", "Perimeter SE"),
    "area_se":                    ("unknown", "Area SE"),
    "smoothness_se":              ("unknown", "Smoothness SE"),
    "compactness_se":             ("unknown", "Compactness SE"),
    "concavity_se":               ("unknown", "Concavity SE"),
    "concave_points_se":          ("unknown", "Concave Points SE"),
    "symmetry_se":                ("unknown", "Symmetry SE"),
    "fractal_dimension_se":       ("unknown", "Fractal Dimension SE"),
    "radius_worst":               ("unknown", "Radius Worst"),
    "texture_worst":              ("unknown", "Texture Worst"),
    "perimeter_worst":            ("unknown", "Perimeter Worst"),
    "area_worst":                 ("unknown", "Area Worst"),
    "smoothness_worst":           ("unknown", "Smoothness Worst"),
    "compactness_worst":          ("unknown", "Compactness Worst"),
    "concavity_worst":            ("unknown", "Concavity Worst"),
    "concave_points_worst":       ("unknown", "Concave Points Worst"),
    "symmetry_worst":             ("unknown", "Symmetry Worst"),
    "fractal_dimension_worst":    ("unknown", "Fractal Dimension Worst"),
}

# Reverse mapping: LOINC code → list of possible field names (for import)
LOINC_TO_FIELDS = {}
for field, (code, _) in LOINC_MAP.items():
    if code != "unknown":
        LOINC_TO_FIELDS.setdefault(code, []).append(field)

# Disease type → ICD-10 / SNOMED-CT coding for DiagnosticReport
DISEASE_CODING = {
    "diabetes":      {"system": "http://snomed.info/sct", "code": "73211009",  "display": "Diabetes mellitus"},
    "heart":         {"system": "http://snomed.info/sct", "code": "56265001",  "display": "Heart disease"},
    "kidney":        {"system": "http://snomed.info/sct", "code": "709044004", "display": "Chronic kidney disease"},
    "liver":         {"system": "http://snomed.info/sct", "code": "235856003", "display": "Liver disease"},
    "breast_cancer": {"system": "http://snomed.info/sct", "code": "254837009", "display": "Malignant neoplasm of breast"},
    "malaria":       {"system": "http://snomed.info/sct", "code": "61462000",  "display": "Malaria"},
    "pneumonia":     {"system": "http://snomed.info/sct", "code": "233604007", "display": "Pneumonia"},
    "general":       {"system": "http://snomed.info/sct", "code": "162673000", "display": "General health record"},
}


def _uid():
    """Generate a random UUID for FHIR resource IDs."""
    return str(uuid.uuid4())


def _now_iso():
    """Current UTC timestamp in ISO-8601."""
    return datetime.utcnow().strftime("%Y-%m-%dT%H:%M:%SZ")


# ──────────────────────────────────────────────────────────────────────
# EXPORT — Prediction result → FHIR Bundle
# ──────────────────────────────────────────────────────────────────────

def _build_patient(input_data):
    """Build a FHIR Patient resource from available demographics."""
    patient_id = _uid()
    patient = {
        "resourceType": "Patient",
        "id": patient_id,
        "meta": {"profile": ["http://hl7.org/fhir/StructureDefinition/Patient"]},
    }

    # Extract age if present
    age = input_data.get("Age") or input_data.get("age")
    if age is not None:
        patient["extension"] = [{
            "url": "http://hl7.org/fhir/StructureDefinition/patient-age",
            "valueAge": {
                "value": int(age),
                "unit": "years",
                "system": "http://unitsofmeasure.org",
                "code": "a"
            }
        }]

    # Extract gender if present
    gender_raw = input_data.get("Gender") or input_data.get("sex")
    if gender_raw is not None:
        if isinstance(gender_raw, str):
            patient["gender"] = gender_raw.lower()
        elif isinstance(gender_raw, (int, float)):
            patient["gender"] = "male" if int(gender_raw) == 1 else "female"

    return patient_id, patient


def _build_observation(field_name, value, patient_ref):
    """Build a FHIR Observation resource for a single input feature."""
    obs_id = _uid()
    loinc_code, display = LOINC_MAP.get(field_name, ("unknown", field_name))

    coding = []
    if loinc_code != "unknown":
        coding.append({
            "system": "http://loinc.org",
            "code": loinc_code,
            "display": display
        })
    else:
        coding.append({
            "system": "http://medicareplus.local/codes",
            "code": field_name,
            "display": display
        })

    obs = {
        "resourceType": "Observation",
        "id": obs_id,
        "status": "final",
        "code": {"coding": coding, "text": display},
        "subject": {"reference": "Patient/" + patient_ref},
        "effectiveDateTime": _now_iso(),
    }

    # Value handling
    if isinstance(value, (int, float)):
        obs["valueQuantity"] = {"value": value}
    elif isinstance(value, str):
        obs["valueString"] = value
    else:
        obs["valueString"] = str(value)

    return obs_id, obs


def _build_diagnostic_report(disease_type, prediction_result, patient_ref, observation_refs):
    """Build a FHIR DiagnosticReport wrapping the AI prediction."""
    report_id = _uid()

    coding = DISEASE_CODING.get(disease_type, {
        "system": "http://medicareplus.local/codes",
        "code": disease_type,
        "display": disease_type.replace("_", " ").title()
    })

    report = {
        "resourceType": "DiagnosticReport",
        "id": report_id,
        "status": "final",
        "code": {"coding": [coding], "text": coding["display"] + " — AI Screening"},
        "subject": {"reference": "Patient/" + patient_ref},
        "effectiveDateTime": _now_iso(),
        "issued": _now_iso(),
        "result": [{"reference": "Observation/" + oid} for oid in observation_refs],
        "conclusion": prediction_result.get("prediction", "Unknown"),
    }

    # Add confidence as an extension if available
    confidence = prediction_result.get("confidence")
    if confidence is not None:
        report["extension"] = [{
            "url": "http://medicareplus.local/fhir/StructureDefinition/ai-confidence",
            "valueDecimal": round(float(confidence), 4)
        }]

    # Add AI model metadata
    report["performer"] = [{
        "display": "MediCarePlus AI Engine"
    }]

    # Add category
    report["category"] = [{"coding": [{
        "system": "http://terminology.hl7.org/CodeSystem/v2-0074",
        "code": "LAB",
        "display": "Laboratory"
    }]}]

    return report


def prediction_to_fhir_bundle(disease_type, input_data, prediction_result):
    """
    Convert a prediction input + result into a FHIR R4 Bundle.

    Args:
        disease_type: e.g. "diabetes", "heart", "breast_cancer"
        input_data: dict of the original input features
        prediction_result: dict with "prediction", optionally "confidence"

    Returns:
        dict — a FHIR R4 Bundle (type: collection) with Patient,
        Observation, and DiagnosticReport resources.
    """
    entries = []

    # 1. Patient
    patient_id, patient = _build_patient(input_data)
    entries.append({
        "fullUrl": "urn:uuid:" + patient["id"],
        "resource": patient
    })

    # 2. Observations — skip demographic fields already captured in Patient
    skip_fields = {"Age", "age", "Gender", "sex"}
    obs_ids = []
    for field, value in input_data.items():
        if field in skip_fields:
            continue
        obs_id, obs = _build_observation(field, value, patient_id)
        obs_ids.append(obs_id)
        entries.append({
            "fullUrl": "urn:uuid:" + obs["id"],
            "resource": obs
        })

    # 3. DiagnosticReport
    report = _build_diagnostic_report(disease_type, prediction_result, patient_id, obs_ids)
    entries.append({
        "fullUrl": "urn:uuid:" + report["id"],
        "resource": report
    })

    bundle = {
        "resourceType": "Bundle",
        "id": _uid(),
        "type": "collection",
        "timestamp": _now_iso(),
        "meta": {
            "profile": ["http://hl7.org/fhir/StructureDefinition/Bundle"]
        },
        "entry": entries
    }

    return bundle


# ──────────────────────────────────────────────────────────────────────
# IMPORT — FHIR Bundle → mapped input data for prediction
# ──────────────────────────────────────────────────────────────────────

# Expected fields per disease model (for mapping)
DISEASE_FIELDS = {
    "diabetes": [
        "Pregnancies", "Glucose", "BloodPressure", "SkinThickness",
        "Insulin", "BMI", "DiabetesPedigreeFunction", "Age"
    ],
    "heart": [
        "age", "sex", "cp", "trestbps", "chol", "fbs", "restecg",
        "thalach", "exang", "oldpeak", "slope", "ca", "thal"
    ],
    "kidney": [
        "age", "bp", "al", "su", "rbc", "pc", "pcc", "ba",
        "bgr", "bu", "sc", "pot", "wc", "htn", "dm", "cad", "pe", "ane"
    ],
    "liver": [
        "Age", "Gender", "Total_Bilirubin", "Direct_Bilirubin",
        "Alkaline_Phosphotase", "Alamine_Aminotransferase",
        "Aspartate_Aminotransferase", "Total_Protiens",
        "Albumin", "Albumin_and_Globulin_Ratio"
    ],
    "breast_cancer": [
        "radius_mean", "texture_mean", "perimeter_mean", "area_mean",
        "smoothness_mean", "compactness_mean", "concavity_mean",
        "concave_points_mean", "symmetry_mean", "fractal_dimension_mean",
        "radius_se", "texture_se", "perimeter_se", "area_se",
        "smoothness_se", "compactness_se", "concavity_se",
        "concave_points_se", "symmetry_se", "fractal_dimension_se",
        "radius_worst", "texture_worst", "perimeter_worst", "area_worst",
        "smoothness_worst", "compactness_worst", "concavity_worst",
        "concave_points_worst", "symmetry_worst", "fractal_dimension_worst"
    ],
}


def fhir_observations_to_input(bundle_dict, target_disease):
    """
    Parse a FHIR Bundle and extract Observation values, mapping them
    to the input fields expected by the specified disease model.

    Args:
        bundle_dict: dict — parsed FHIR Bundle JSON
        target_disease: str — one of "diabetes", "heart", etc.

    Returns:
        dict — mapped input data ready to be sent to the prediction endpoint
    """
    expected_fields = DISEASE_FIELDS.get(target_disease)
    if expected_fields is None:
        raise ValueError(
            f"Unsupported disease for FHIR import: {target_disease}. "
            f"Supported: {list(DISEASE_FIELDS.keys())}"
        )

    result = {}
    patient_data = {}

    entries = bundle_dict.get("entry", [])

    # First pass: extract Patient demographics
    for entry in entries:
        resource = entry.get("resource", {})
        if resource.get("resourceType") == "Patient":
            gender = resource.get("gender")
            if gender:
                patient_data["gender"] = gender

            for ext in resource.get("extension", []):
                if "patient-age" in ext.get("url", ""):
                    age_val = ext.get("valueAge", {}).get("value")
                    if age_val is not None:
                        patient_data["age"] = age_val

    # Map patient demographics to expected fields
    if "Age" in expected_fields and "age" in patient_data:
        result["Age"] = patient_data["age"]
    if "age" in expected_fields and "age" in patient_data:
        result["age"] = float(patient_data["age"])
    if "Gender" in expected_fields and "gender" in patient_data:
        result["Gender"] = patient_data["gender"].capitalize()
    if "sex" in expected_fields and "gender" in patient_data:
        result["sex"] = 1 if patient_data["gender"] == "male" else 0

    # Second pass: extract Observation values
    for entry in entries:
        resource = entry.get("resource", {})
        if resource.get("resourceType") != "Observation":
            continue

        codings = resource.get("code", {}).get("coding", [])
        # Extract value
        value = None
        if "valueQuantity" in resource:
            value = resource["valueQuantity"].get("value")
        elif "valueString" in resource:
            value = resource["valueString"]

        if value is None:
            continue

        for coding in codings:
            system = coding.get("system", "")
            code = coding.get("code", "")

            # Direct field name match (local coding system)
            if system == "http://medicareplus.local/codes":
                if code in expected_fields:
                    result[code] = value
                continue

            # LOINC code match
            if system == "http://loinc.org":
                candidate_fields = LOINC_TO_FIELDS.get(code, [])
                for f in candidate_fields:
                    if f in expected_fields and f not in result:
                        result[f] = value

    return result
