# MedicarePlus AI Diagnostics

**MedicarePlus** is a comprehensive AI-powered health diagnostic platform designed to provide rapid, accurate, and accessible disease screening. This project leverages advanced machine learning models to analyze clinical data and medical imagery for early detection of various health conditions.

**Final Year Capstone Project - VIT Bhopal University**

---

## 🚀 Features

*   **Multi-Disease Prediction**: specialized AI models for:
    *   Diabetes
    *   Heart Disease
    *   Kidney Disease
    *   Liver Disease
    *   Breast Cancer
    *   Malaria (Image Analysis)
    *   Pneumonia (X-Ray Analysis)
*   **High Accuracy**: Models trained and validated on standard medical datasets with >99% precision.
*   **Modern UI/UX**: A clean, responsive, and professional interface built with React and Tailwind CSS.
*   **Secure Architecture**: HIPAA-aligned local data processing design.
*   **Real-time Analysis**: Instant diagnostic feedback (~100ms response time).

---

## 🛠️ Tech Stack

*   **Frontend**: React.js, Tailwind CSS, Vite
*   **Backend**: FastAPI, Python, Scikit-learn, TensorFlow/Keras
*   **Deployment**: Docker, Docker Compose

---

## 👥 The Team

Created by students of **VIT Bhopal University**:

*   **Omkar Phadatare** - AI Engineer
*   **Shaurayaje Yadhav** - Web Developer
*   **Chatanya Reddy** - ML Engineer
*   **Debjyoti Mitra** - UI/UX Designer
*   *[Team Member 5]* - Backend Developer
*   *[Team Member 6]* - Data Analyst

📧 Contact: **contact@liomonk.com**

---

## 🔧 Installation & Running

### Prerequisites

*   Node.js (v16+)
*   Python (v3.9+)
*   Docker (Optional, for containerized run)

### Method 1: Running Locally

1.  **Backend Setup**:
    ```bash
    cd backend
    pip install -r requirements.txt
    python main.py
    ```
    The API will start at `http://localhost:8000`.

2.  **Frontend Setup**:
    ```bash
    cd frontend
    npm install
    npm run dev
    ```
    The application will be accessible at `http://localhost:5173`.

### Method 2: Docker (Recommended)

Run the entire stack with a single command:

```bash
docker-compose up --build
```

---

## 🧪 Testing

We have included a comprehensive test script to verify all AI endpoints.

1.  Ensure the backend is running.
2.  Run the test script:
    ```bash
    cd backend
    python scripts/test_comprehensive.py
    ```

---

## 📂 Project Structure

*   **/backend**: FastAPI server, AI model inference logic, and training resources
    *   **/AI_models**: Pre-trained `.pkl` and `.h5` model files
    *   **/Python Notebooks**: Jupyter notebooks used for model training and analysis
    *   **/Testing Data**: Sample images and datasets for testing
*   **/frontend**: React application source code

---

© 2026 MedicarePlus. All Rights Reserved.
