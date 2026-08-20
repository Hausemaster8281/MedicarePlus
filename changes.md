# Project Changes: Post-HL7 & Explainability Implementation

This document tracks all features, architectural changes, and UI modifications implemented *after* the HL7 interoperability and AI Model Explainability components were completed.

## 1. Architectural Changes: In-Memory Backend
* **Removed External Database Dependency:** The application previously attempted to fetch data and auth from an external MongoDB backend on `localhost:5000`. This was entirely removed.
* **FastAPI In-Memory Store:** Built a complete in-memory data store (`data_store.py`) within the existing backend at `localhost:8000`.
* **Ephemeral Data:** All Users, Appointments, Tasks, and Patient Access Logs are stored in local Python structures and automatically reset when the Docker containers restart.
* **Demo Data Seeding:** The backend automatically injects two fully-featured demo users on startup:
  * Doctor: `doctor@demo.com` (password: `demo123`)
  * Patient: `patient@demo.com` (password: `demo123`)
* **API Redirection:** Frontend configuration (`utils/config.js`) was updated to point all standard API and Auth fetch requests to `localhost:8000/api/v1`.

## 2. Authentication & Access Control
* **Role-Based Login UI:** Overhauled `Login.jsx` with prominent selection cards for "Doctor" and "Patient", featuring custom styling, icons, and one-click demo credential filling.
* **AI Model Route Protection:** Configured `Routers.jsx` to wrap all `/disease/:id` paths inside a `ProtectedRoute` component restricted to the `"doctor"` role. Unauthorized users are forcefully redirected to the login screen.
* **Public UI Pruning:**
  * Removed the "AI Diagnostic Suite" section and "Explore AI Models" buttons from the public Landing Page (`Home.jsx` and `About.jsx`).
  * Removed "/services" from the global navigation `Header.jsx` and `Footer.jsx`.
  * *Result:* AI features are now entirely hidden from public view and strictly gated to the physician portal.

## 3. Doctor Dashboard Enhancements
The Doctor Dashboard (`Dashboard.jsx`, `Tabs.jsx`) was drastically expanded to include 6 specific tabs:
* **AI Diagnostics Tab:** The full suite of disease prediction models (Heart, Diabetes, Kidney, Liver, Breast Cancer, etc.) is now directly embedded and run from within the dashboard.
* **Patient Management List:** Doctors can view a searchable list of registered patients.
* **Patient Onboarding Process:** An "Onboard Patient" interface was added, allowing doctors to directly register patients with initial vitals. Patient accounts created here receive an automatic default password (`patient123`).
* **Clinical Records Editor:** Doctors can select any patient to modify their Vitals (Height, Weight, Blood Pressure, etc.) and add Lab Reports. **(Every edit here generates an automated access log for the patient).**
* **To-Do Task List & Calendar:** Added a to-do list UI with full CRUD capability for doctors, paired alongside a dynamic mini-calendar that highlights the current date and shows indicators on dates with pending tasks.
* **Appointments Tab:** Displays the doctor's active patient booking requests.

## 4. Patient Dashboard Enhancements
The Patient Dashboard (`MyAccount.jsx`) was rebuilt to prioritize data portability and transparency:
* **HL7 Patient Data Export:** Added an `HL7PatientExport.jsx` tab. Patients can generate and download their own demographic and clinical vitals history compiled as a valid JSON HL7 FHIR R4 Bundle. (The backend `/hl7` generator was updated to support a `'general'` health record coding).
* **Access Log Tracking:** Built a security-focused `AccessLog.jsx` tab. Patients can transparently see exactly *when*, *why*, and *by whom* (e.g., "Dr. Sarah Mitchell") their clinical records were viewed or modified.
* **Issue Reporting System:** If a patient identifies an unauthorized or suspicious log entry, they can click "Raise Issue" to attach a concern to that specific timestamp, which is then flagged in the system.
* **Self-Service Appointments:** Patients can navigate to the "My Bookings" tab, select an available doctor from a dropdown, choose a date/time, and schedule an appointment directly into the system.
