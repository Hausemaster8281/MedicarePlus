#!/usr/bin/env python3
"""
Pneumonia Model Prediction Test Script
Tests the fixed pneumonia prediction logic with actual test images
"""
import requests
import os

BASE_URL = "http://localhost:8000"
TEST_DATA_DIR = "/media/op/DATA/Omkar/Downloads/Med-Lab-main/backend/Testing Data"

def test_pneumonia_prediction(image_path, expected_label):
    """Test a single pneumonia prediction"""
    try:
        with open(image_path, 'rb') as f:
            files = {'file': f}
            response = requests.post(f"{BASE_URL}/predict/pneumonia", files=files)
        
        if response.status_code == 200:
            result = response.json()
            prediction = result.get('prediction')
            confidence = result.get('confidence', 0)
            
            status = "✓ PASS" if prediction == expected_label else "✗ FAIL"
            print(f"{status} | {os.path.basename(image_path):30} | Expected: {expected_label:10} | Got: {prediction:10} | Confidence: {confidence:.2%}")
            return prediction == expected_label
        else:
            print(f"✗ ERROR | {os.path.basename(image_path):30} | Status: {response.status_code}")
            return False
    except Exception as e:
        print(f"✗ ERROR | {os.path.basename(image_path):30} | {str(e)}")
        return False

def main():
    print("=" * 100)
    print("PNEUMONIA MODEL PREDICTION TEST")
    print("=" * 100)
    print(f"\nTesting endpoint: {BASE_URL}/predict/pneumonia")
    print(f"Test data directory: {TEST_DATA_DIR}\n")
    
    # Test cases: (filename, expected_label)
    test_cases = [
        # Normal cases
        ("NORMAL  (1).jpeg", "Normal"),
        ("NORMAL  (2).jpeg", "Normal"),
        ("NORMAL  (3).jpeg", "Normal"),
        # Pneumonia cases
        ("PNEUMONIA (1).jpeg", "Pneumonia"),
        ("PNEUMONIA (2).jpeg", "Pneumonia"),
        ("PNEUMONIA (3).jpeg", "Pneumonia"),
    ]
    
    passed = 0
    failed = 0
    
    print(f"{'Status':<8} | {'Image File':<30} | {'Expected':<10} | {'Predicted':<10} | Confidence")
    print("-" * 100)
    
    for filename, expected in test_cases:
        image_path = os.path.join(TEST_DATA_DIR, filename)
        if os.path.exists(image_path):
            if test_pneumonia_prediction(image_path, expected):
                passed += 1
            else:
                failed += 1
        else:
            print(f"✗ SKIP  | {filename:30} | File not found")
            failed += 1
    
    print("\n" + "=" * 100)
    print(f"RESULTS: {passed} passed, {failed} failed out of {passed + failed} tests")
    print("=" * 100)
    
    if failed == 0:
        print("\n✓ All tests passed! Pneumonia prediction logic is working correctly.")
    else:
        print(f"\n✗ {failed} test(s) failed. Please review the prediction logic.")

if __name__ == "__main__":
    main()
