"""
In-memory data store for MediCarePlus.
All data is ephemeral — cleared when the server restarts.
"""

import uuid
import hashlib
import time

# ──────────────────────────────────────────────────────────────────────
# Helpers
# ──────────────────────────────────────────────────────────────────────

def _uid():
    return str(uuid.uuid4())

def _now():
    return time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())

def _hash_pw(password):
    return hashlib.sha256(password.encode()).hexdigest()

def _verify_pw(password, hashed):
    return _hash_pw(password) == hashed

# ──────────────────────────────────────────────────────────────────────
# Data Collections (in-memory dicts/lists)
# ──────────────────────────────────────────────────────────────────────

# Users: { user_id: { id, name, email, password_hash, role, gender, bloodType, photo, vitals, createdAt } }
users = {}

# Tokens: { token_string: user_id }
tokens = {}

# Appointments: [ { id, patientId, doctorId, date, time, status, reason, createdAt } ]
appointments = []

# Access Logs: [ { id, patientId, accessedBy, accessedByName, action, details, timestamp } ]
access_logs = []

# Doctor Tasks: [ { id, doctorId, title, completed, dueDate, createdAt } ]
tasks = []

# Patient Issues: [ { id, patientId, logEntryId, description, status, createdAt } ]
issues = []


# ──────────────────────────────────────────────────────────────────────
# Seed Demo Data
# ──────────────────────────────────────────────────────────────────────

def seed():
    """Populate with demo accounts. Called on startup."""
    global users, tokens, appointments, access_logs, tasks, issues
    users.clear()
    tokens.clear()
    appointments.clear()
    access_logs.clear()
    tasks.clear()
    issues.clear()

    doctor_id = "demo-doctor-001"
    patient_id = "demo-patient-001"

    users[doctor_id] = {
        "id": doctor_id,
        "name": "Dr. Sarah Mitchell",
        "email": "doctor@demo.com",
        "password_hash": _hash_pw("demo123"),
        "role": "doctor",
        "gender": "female",
        "photo": "",
        "specialization": "General Medicine",
        "bio": "Board-certified physician with 10+ years of experience in internal medicine and AI-assisted diagnostics.",
        "phone": "+1-555-0100",
        "qualifications": [
            {"degree": "MBBS", "university": "VIT Bhopal University", "year": "2016"},
            {"degree": "MD Internal Medicine", "university": "AIIMS Delhi", "year": "2020"}
        ],
        "experiences": [
            {"position": "Senior Physician", "hospital": "MediCarePlus Clinic", "duration": "2020 - Present"}
        ],
        "ticketPrice": 50,
        "isApproved": "approved",
        "averageRating": 4.8,
        "totalRating": 124,
        "about": "Specialized in leveraging AI-powered diagnostic tools for early disease detection. Expert in cardiology and metabolic disorders.",
        "timeSlots": [
            {"day": "Monday", "startTime": "09:00", "endTime": "17:00"},
            {"day": "Wednesday", "startTime": "09:00", "endTime": "17:00"},
            {"day": "Friday", "startTime": "10:00", "endTime": "15:00"}
        ],
        "patients": [patient_id],
        "createdAt": _now(),
    }

    users[patient_id] = {
        "id": patient_id,
        "name": "John Anderson",
        "email": "patient@demo.com",
        "password_hash": _hash_pw("demo123"),
        "role": "patient",
        "gender": "male",
        "photo": "",
        "bloodType": "O+",
        "phone": "+1-555-0200",
        "vitals": {
            "height": "175 cm",
            "weight": "78 kg",
            "bloodPressure": "120/80 mmHg",
            "heartRate": "72 bpm",
            "temperature": "98.6°F",
            "notes": "No known allergies. Regular checkup — all values normal.",
            "lastUpdated": _now(),
            "updatedBy": doctor_id,
        },
        "labReports": [
            {
                "id": _uid(),
                "testName": "Complete Blood Count",
                "date": "2026-03-15",
                "status": "completed",
                "results": "WBC: 7.2, RBC: 5.1, Hemoglobin: 14.2, Platelets: 250",
                "addedBy": doctor_id,
            }
        ],
        "assignedDoctor": doctor_id,
        "createdAt": _now(),
    }

    # Seed a demo appointment
    appointments.append({
        "id": _uid(),
        "patientId": patient_id,
        "doctorId": doctor_id,
        "patientName": "John Anderson",
        "doctorName": "Dr. Sarah Mitchell",
        "date": "2026-03-28",
        "time": "10:00 AM",
        "status": "confirmed",
        "reason": "Routine checkup + diabetes screening",
        "createdAt": _now(),
    })

    # Seed a demo access log
    access_logs.append({
        "id": _uid(),
        "patientId": patient_id,
        "accessedBy": doctor_id,
        "accessedByName": "Dr. Sarah Mitchell",
        "accessedByRole": "doctor",
        "action": "Updated vitals",
        "details": "Updated blood pressure and heart rate values",
        "timestamp": _now(),
    })

    # Seed demo tasks
    tasks.append({
        "id": _uid(),
        "doctorId": doctor_id,
        "title": "Review John Anderson's lab results",
        "completed": False,
        "dueDate": "2026-03-28",
        "createdAt": _now(),
    })
    tasks.append({
        "id": _uid(),
        "doctorId": doctor_id,
        "title": "Follow up on diabetic patient screening",
        "completed": False,
        "dueDate": "2026-03-29",
        "createdAt": _now(),
    })

    print("Demo data seeded: doctor@demo.com / patient@demo.com (password: demo123)")


# ──────────────────────────────────────────────────────────────────────
# Auth Helpers
# ──────────────────────────────────────────────────────────────────────

def create_token(user_id):
    """Generate a session token for a user."""
    token = _uid()
    tokens[token] = user_id
    return token

def get_user_by_token(token):
    """Look up user from a Bearer token."""
    if not token:
        return None
    # Strip "Bearer " prefix
    t = token.replace("Bearer ", "").strip()
    uid = tokens.get(t)
    if uid:
        return users.get(uid)
    return None

def get_user_by_email(email):
    """Find user by email."""
    for u in users.values():
        if u["email"] == email:
            return u
    return None

def add_access_log(patient_id, accessed_by_id, accessed_by_name, role, action, details=""):
    """Record a data access event."""
    entry = {
        "id": _uid(),
        "patientId": patient_id,
        "accessedBy": accessed_by_id,
        "accessedByName": accessed_by_name,
        "accessedByRole": role,
        "action": action,
        "details": details,
        "timestamp": _now(),
    }
    access_logs.append(entry)
    return entry
