"""
Test script for HL7 FHIR endpoints.

Run with the backend running:
    python backend/scripts/test_hl7.py

Tests:
1. Export — diabetes prediction → FHIR Bundle
2. Import — FHIR Bundle → mapped input fields
3. Round-trip — export → import → verify fields match
4. Error handling — invalid disease type
"""

import requests
import json
import os
import sys

BASE_URL = os.getenv("API_URL", "http://localhost:8000")

SAMPLE_DIABETES_INPUT = {
    "Pregnancies": 6,
    "Glucose": 148.0,
    "BloodPressure": 72.0,
    "SkinThickness": 35.0,
    "Insulin": 0.0,
    "BMI": 33.6,
    "DiabetesPedigreeFunction": 0.627,
    "Age": 50
}

SAMPLE_DIABETES_RESULT = {
    "prediction": "Diabetic",
    "confidence": 0.87
}

SAMPLE_HEART_INPUT = {
    "age": 63, "sex": 1, "cp": 3, "trestbps": 145, "chol": 233,
    "fbs": 1, "restecg": 0, "thalach": 150, "exang": 0,
    "oldpeak": 2.3, "slope": 0, "ca": 0, "thal": 1
}

SAMPLE_HEART_RESULT = {
    "prediction": "Heart Disease Detected",
    "confidence": 0.92
}


def test_export_diabetes():
    """Test: Export diabetes prediction to FHIR Bundle."""
    print("\n[TEST 1] Export diabetes prediction to FHIR Bundle")
    try:
        r = requests.post(f"{BASE_URL}/hl7/export", json={
            "disease_type": "diabetes",
            "input_data": SAMPLE_DIABETES_INPUT,
            "prediction_result": SAMPLE_DIABETES_RESULT,
        })
        if r.status_code != 200:
            print(f"  [FAIL] Status {r.status_code}: {r.text}")
            return None

        data = r.json()
        bundle = data["bundle"]

        # Validate bundle structure
        assert bundle["resourceType"] == "Bundle", "Missing resourceType"
        assert bundle["type"] == "collection", "Wrong bundle type"
        assert len(bundle["entry"]) > 0, "No entries"

        # Check resource types present
        types = [e["resource"]["resourceType"] for e in bundle["entry"]]
        assert "Patient" in types, "Missing Patient resource"
        assert "Observation" in types, "Missing Observation resources"
        assert "DiagnosticReport" in types, "Missing DiagnosticReport"

        obs_count = types.count("Observation")
        print(f"  [PASS] Bundle has {len(types)} resources: Patient, {obs_count} Observations, DiagnosticReport")
        print(f"  [INFO] Resource count from API: {data['resource_count']}")
        return bundle

    except Exception as e:
        print(f"  [FAIL] {e}")
        return None


def test_export_heart():
    """Test: Export heart disease prediction to FHIR Bundle."""
    print("\n[TEST 2] Export heart disease prediction to FHIR Bundle")
    try:
        r = requests.post(f"{BASE_URL}/hl7/export", json={
            "disease_type": "heart",
            "input_data": SAMPLE_HEART_INPUT,
            "prediction_result": SAMPLE_HEART_RESULT,
        })
        if r.status_code != 200:
            print(f"  [FAIL] Status {r.status_code}: {r.text}")
            return None

        data = r.json()
        bundle = data["bundle"]

        # Check DiagnosticReport conclusion
        report = [e["resource"] for e in bundle["entry"]
                  if e["resource"]["resourceType"] == "DiagnosticReport"][0]
        assert report["conclusion"] == "Heart Disease Detected"
        print(f"  [PASS] DiagnosticReport conclusion: '{report['conclusion']}'")
        return bundle

    except Exception as e:
        print(f"  [FAIL] {e}")
        return None


def test_import_from_bundle(bundle):
    """Test: Import FHIR Bundle → mapped diabetes input."""
    print("\n[TEST 3] Import FHIR Bundle → mapped diabetes input")
    if bundle is None:
        print("  [SKIP] No bundle from export test")
        return

    try:
        r = requests.post(f"{BASE_URL}/hl7/import", json={
            "target_disease": "diabetes",
            "bundle": bundle,
        })
        if r.status_code != 200:
            print(f"  [FAIL] Status {r.status_code}: {r.text}")
            return

        data = r.json()
        mapped = data["mapped_fields"]

        print(f"  [INFO] Mapped {data['mapped_count']} fields: {list(mapped.keys())}")

        # Verify key fields came back correctly
        if "Glucose" in mapped:
            assert mapped["Glucose"] == SAMPLE_DIABETES_INPUT["Glucose"], \
                f"Glucose mismatch: {mapped['Glucose']} != {SAMPLE_DIABETES_INPUT['Glucose']}"
            print(f"  [PASS] Glucose round-trip: {mapped['Glucose']}")

        if "BMI" in mapped:
            assert mapped["BMI"] == SAMPLE_DIABETES_INPUT["BMI"], \
                f"BMI mismatch: {mapped['BMI']} != {SAMPLE_DIABETES_INPUT['BMI']}"
            print(f"  [PASS] BMI round-trip: {mapped['BMI']}")

        if "Age" in mapped:
            assert mapped["Age"] == SAMPLE_DIABETES_INPUT["Age"], \
                f"Age mismatch: {mapped['Age']} != {SAMPLE_DIABETES_INPUT['Age']}"
            print(f"  [PASS] Age round-trip: {mapped['Age']}")

        print(f"  [PASS] Round-trip import successful")

    except Exception as e:
        print(f"  [FAIL] {e}")


def test_invalid_disease():
    """Test: Import with invalid disease type returns 400."""
    print("\n[TEST 4] Import with invalid disease type")
    try:
        r = requests.post(f"{BASE_URL}/hl7/import", json={
            "target_disease": "nonexistent",
            "bundle": {"resourceType": "Bundle", "type": "collection", "entry": []},
        })
        assert r.status_code == 400, f"Expected 400, got {r.status_code}"
        print(f"  [PASS] Correctly returned 400 for invalid disease")
    except Exception as e:
        print(f"  [FAIL] {e}")


def test_fhir_json_validity(bundle):
    """Test: Verify the exported FHIR Bundle is valid JSON with required fields."""
    print("\n[TEST 5] FHIR JSON structure validation")
    if bundle is None:
        print("  [SKIP] No bundle")
        return

    try:
        # Verify it's serializable
        json_str = json.dumps(bundle, indent=2)
        reparsed = json.loads(json_str)
        assert reparsed == bundle, "JSON roundtrip mismatch"
        print(f"  [PASS] JSON roundtrip OK ({len(json_str)} bytes)")

        # Verify patient has expected fields
        patient = [e["resource"] for e in bundle["entry"]
                   if e["resource"]["resourceType"] == "Patient"][0]
        assert "id" in patient, "Patient missing id"
        print(f"  [PASS] Patient resource has id: {patient['id'][:8]}...")

        # Verify Observations have coding
        obs_list = [e["resource"] for e in bundle["entry"]
                    if e["resource"]["resourceType"] == "Observation"]
        for obs in obs_list:
            assert "code" in obs, "Observation missing code"
            assert "coding" in obs["code"], "Observation code missing coding"
        print(f"  [PASS] All {len(obs_list)} Observations have proper coding")

    except Exception as e:
        print(f"  [FAIL] {e}")


if __name__ == "__main__":
    print(f"=" * 60)
    print(f"  HL7 FHIR Endpoint Tests — {BASE_URL}")
    print(f"=" * 60)

    diabetes_bundle = test_export_diabetes()
    test_export_heart()
    test_import_from_bundle(diabetes_bundle)
    test_invalid_disease()
    test_fhir_json_validity(diabetes_bundle)

    print(f"\n{'=' * 60}")
    print("  All tests complete!")
    print(f"{'=' * 60}")
