# 🏥 MediCarePlus — Integrated Smart Medical Laboratory & AI Diagnostic System

[![Python](https://img.shields.io/badge/Python-3.9+-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://python.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.100+-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com)
[![React](https://img.shields.io/badge/React-18.0+-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org)
[![TensorFlow](https://img.shields.io/badge/TensorFlow-2.x-FF6F00?style=for-the-badge&logo=tensorflow&logoColor=white)](https://tensorflow.org)
[![Docker](https://img.shields.io/badge/Docker-Enabled-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://docker.com)
[![HL7 FHIR](https://img.shields.io/badge/HL7%20FHIR-R4%20Standard-E02424?style=for-the-badge)](https://hl7.org/fhir)

> **MediCarePlus** is an advanced, production-grade AI health diagnostic and laboratory management platform. It combines multimodal machine learning models, an Explainable AI (XAI) engine, and an HL7 FHIR R4 interoperability layer to deliver rapid, transparent, and standards-compliant medical decision support.

*Final Year Capstone Project — Computer Science & Engineering, VIT Bhopal University*

---

## 🌟 Key Features

### 🔬 Multi-Disease Screening Pipeline (7 Pathologies)
Screen clinical data and medical imagery across 7 distinct medical conditions with **93.38% average cross-model accuracy** and **sub-100ms inference latency**:
- **Diabetes**: 8 clinical markers (Glucose, Insulin, BMI, Age, etc.)
- **Heart Disease**: 13 cardiovascular parameters (Resting BP, Cholesterol, Max HR, etc.)
- **Chronic Kidney Disease (CKD)**: 18 laboratory values (Serum Creatinine, Blood Urea, Albumin, etc.)
- **Liver Disease**: 10 hepatic enzyme metrics (Bilirubin, ALT, AST, Albumin/Globulin ratio)
- **Breast Cancer**: 30 nuclear feature characteristics (Radius, Texture, Concavity, etc.)
- **Malaria**: 36×36 RGB blood cell smear analysis (Parasitized vs. Uninfected)
- **Pneumonia**: 36×36 Grayscale chest X-Ray image analysis (Normal vs. Pneumonia)

### 🧠 Explainable AI Engine (XAI)
Eliminates "black-box" limitations in clinical AI to provide transparent, interpretable diagnostic rationales:
- **Grad-CAM (Gradient-weighted Class Activation Mapping)**: For CNN vision models (Malaria & Pneumonia), computes gradients from the final convolutional layer to generate localized spatial heatmaps, returning Base64 JET colormap overlays on chest X-Rays and blood smears.
- **Tabular Feature Importance**: For Scikit-Learn models, dynamically extracts feature contribution weights and displays percentage impact metrics (e.g. `Glucose: 156 mg/dL (38% Impact)`).

### 🏥 Enterprise Healthcare Interoperability (HL7 FHIR R4)
- Native bi-directional conversion between prediction inputs/outputs and **HL7 FHIR R4 JSON Bundles** (`Patient`, `Observation`, `DiagnosticReport`).
- Mapped to standardized medical terminologies: **LOINC** (e.g. Glucose `2345-7`, BMI `39156-5`, Serum Creatinine `2160-0`) and **SNOMED-CT**.
- Allows seamless data exchange with enterprise Electronic Health Record (EHR/EMR) systems such as Epic, Cerner, and Allscripts.

### 🔒 Security & Performance
- **HIPAA-Aligned Architecture**: Designed for localized data processing, token-based authentication, and audit access logging.
- **Microservices Deployment**: FastAPI backend coupled with React + Vite frontend, fully containerized via Docker Compose.

---

## 🏗️ System Architecture

```
                    +---------------------------------------------------+
                    |              React + Vite Frontend                |
                    |   - Interactive Diagnostic Workstations           |
                    |   - Grad-CAM Heatmap Overlay Viewer               |
                    |   - Feature Contribution Progress Bars            |
                    |   - One-Click HL7 FHIR R4 Bundle Downloader       |
                    +-------------------------+-------------------------+
                                              | REST API
                                              v
                    +---------------------------------------------------+
                    |                FastAPI Backend API                |
                    |                                                   |
                    |  +------------------+     +--------------------+  |
                    |  | Preprocessing    |     | Model Loader       |  |
                    |  | Pipeline         |     | Scikit-learn / Keras|  |
                    |  +--------+---------+     +---------+----------+  |
                    |           |                         |             |
                    |           +------------+------------+             |
                    |                        |                          |
                    |                        v                          |
                    |  +---------------------------------------------+  |
                    |  |         7-Pathology AI Engines              |  |
                    |  +---------------------+-----------------------+  |
                    |                        |                          |
                    |         +--------------+--------------+           |
                    |         |                             |           |
                    |         v                             v           |
                    |  +------------------+     +--------------------+  |
                    |  | Explainability   |     | HL7 FHIR R4        |  |
                    |  | Engine (XAI)     |     | Data Mapping Engine|  |
                    |  | - Grad-CAM CNN   |     | - LOINC Codes      |  |
                    |  | - Tabular Weights|     | - SNOMED-CT        |  |
                    |  +------------------+     +--------------------+  |
                    +---------------------------------------------------+
```

---

## 🛠️ Tech Stack

| Component | Technologies |
|---|---|
| **Frontend** | React.js (v18), Tailwind CSS, Vite, Lucide Icons |
| **Backend Framework** | FastAPI (Python 3.9+), Uvicorn, Pydantic |
| **Machine Learning** | PyTorch, TensorFlow / Keras, Scikit-learn, OpenCV, NumPy |
| **Explainable AI (XAI)** | Grad-CAM (CNN spatial activation), Tree Feature Importance |
| **Healthcare Standards** | HL7 FHIR R4, LOINC, SNOMED-CT |
| **Containerization** | Docker, Docker Compose |

---

## ⚡ Quick Start & Installation

### Prerequisites
- **Node.js**: v16+
- **Python**: v3.9+
- **Docker & Docker Compose** (Optional, recommended)

---

### Method 1: Docker (Recommended)

Run the full stack (Frontend + Backend) with a single command:

```bash
docker-compose up --build
```
- **Frontend App**: `http://localhost:5173`
- **FastAPI API Docs**: `http://localhost:8000/docs`

---

### Method 2: Manual Local Setup

#### 1. Backend Setup
```bash
cd backend
python -m venv .venv
source .venv/bin/activate   # On Windows: .venv\Scripts\activate
pip install -r requirements.txt
python main.py
```
*API server starts at `http://localhost:8000`.*

#### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
*Web client starts at `http://localhost:5173`.*

---

## 🔌 API Endpoints & Interoperability

### Diagnostic Predictions (`POST`)

| Route | Model Type | Payload / Input | Response Features |
|---|---|---|---|
| `/predict/diabetes` | Scikit-learn | 8 tabular clinical metrics | Prediction + XAI Feature Importance |
| `/predict/heart` | Scikit-learn | 13 cardiovascular metrics | Prediction + XAI Feature Importance |
| `/predict/kidney` | Scikit-learn | 18 laboratory markers | Prediction + XAI Feature Importance |
| `/predict/liver` | Scikit-learn | 10 hepatic metrics | Prediction + XAI Feature Importance |
| `/predict/breast_cancer` | Scikit-learn | 30 nuclear feature metrics | Prediction + XAI Feature Importance |
| `/predict/malaria` | Keras CNN | Blood cell smear image | Prediction + Grad-CAM Heatmap Base64 |
| `/predict/pneumonia` | Keras CNN | Chest X-Ray image | Prediction + Grad-CAM Heatmap Base64 |

---

### HL7 FHIR R4 Interoperability (`POST`)

#### Export Prediction to FHIR Bundle:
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
  }'
```

#### Import FHIR Bundle into Model Inputs:
```bash
curl -X POST http://localhost:8000/hl7/import \
  -H "Content-Type: application/json" \
  -d '{
    "target_disease": "diabetes",
    "bundle": <FHIR_BUNDLE_JSON>
  }'
```

---

## 🧪 Testing Suite

We provide automated test scripts to verify API endpoints and HL7 FHIR capabilities.

```bash
# Ensure backend is running, then run:

# Comprehensive Endpoints Test
python backend/scripts/test_comprehensive.py

# HL7 FHIR Interoperability Test
python backend/scripts/test_hl7.py
```

---

## 📂 Project Structure

```
MediCarePlus/
├── Dockerfile                   # Multi-stage container build definition
├── docker-compose.yml           # Orchestration for frontend & backend services
├── README.md                    # Project documentation
├── HL7_GUIDE.md                 # Detailed HL7 FHIR integration guide
├── explainability.md            # Technical specs for Grad-CAM & XAI engine
├── backend/
│   ├── main.py                  # FastAPI application entrypoint
│   ├── requirements.txt         # Python dependencies
│   ├── AI_models/               # Pre-trained ML models (.pkl and .h5)
│   ├── app/
│   │   ├── api/endpoints/      # REST API route handlers
│   │   ├── core/                # Configuration and environment settings
│   │   ├── schemas/             # Pydantic data validation schemas
│   │   └── services/            # Core business logic (XAI, FHIR, Preprocessing)
│   └── scripts/                 # Automated test & verification scripts
└── frontend/
    ├── src/
    │   ├── components/          # Reusable UI components & AI visualization modules
    │   ├── pages/               # Multi-disease diagnostic workstations
    │   └── services/            # Axios API client & FHIR bundle exporter
    ├── package.json
    └── vite.config.js
```

---

## 👥 The Team

Created by students of **VIT Bhopal University**:

- **Lingareddy Chaitanya Chakravarti Reddy** — AI Systems & Machine Learning Engineer
- **Omkar Phadatare** — AI Engineer
- **Shaurayaje Yadhav** — Web Developer
- **Debjyoti Mitra** — UI/UX Designer

📧 Contact: `contact@liomonk.com`

---

© 2026 MediCarePlus. All Rights Reserved.
