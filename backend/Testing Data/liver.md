I have successfully verified the Liver Disease Screening model and fixed a label inversion issue.

The model now correctly identifies healthy and diseased states. Below is the mock data you can use to test both conditions on the live platform:

1. Healthy Condition (Success/Green)
Parameter	Value
Age	25
Gender	Female
Total Bilirubin	0.5
Direct Bilirubin	0.1
Alkaline Phosphotase	100
Alamine Aminotransferase (ALT)	15
Aspartate Aminotransferase (AST)	20
Total Proteins	7.5
Albumin	4.5
Albumin/Globulin Ratio	1.2
2. Liver Disease Condition (Error/Red)
Parameter	Value
Age	50
Gender	Male
Total Bilirubin	10.0
Direct Bilirubin	5.0
Alkaline Phosphotase	800
Alamine Aminotransferase (ALT)	200
Aspartate Aminotransferase (AST)	250
Total Proteins	5.0
Albumin	2.0
Albumin/Globulin Ratio	0.5
Summary of Fixes for Liver Disease:
Feature Order: Corrected the input feature sequence in 
preprocessing.py
 to match the model's training data (moving Gender to the end).
Label Inversion: Fixed the prediction logic in 
predict.py
 where "Healthy" and "Disease" labels were swapped.
Verification: Confirmed with end-to-end browser tests and API scripts.