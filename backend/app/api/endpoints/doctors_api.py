from fastapi import APIRouter, HTTPException, Request
from pydantic import BaseModel
from typing import Optional, List
from app.services.data_store import (
    users, tasks, get_user_by_token, add_access_log, _uid, _now, _hash_pw
)

router = APIRouter()


def _require_doctor(request: Request):
    auth = request.headers.get("Authorization", "")
    user = get_user_by_token(auth)
    if not user:
        raise HTTPException(status_code=401, detail="Authentication required")
    if user["role"] != "doctor":
        raise HTTPException(status_code=403, detail="Doctor access required")
    return user


# ── Doctor Profile ──

@router.get("/profile/me")
def get_doctor_profile(request: Request):
    doctor = _require_doctor(request)
    safe = {k: v for k, v in doctor.items() if k != "password_hash"}

    # Attach appointments
    from app.services.data_store import appointments
    my_appts = [a for a in appointments if a["doctorId"] == doctor["id"]]

    # Build appointment list with user info
    appt_data = []
    for a in my_appts:
        patient = users.get(a["patientId"], {})
        appt_data.append({
            **a,
            "user": {
                "name": patient.get("name", "Unknown"),
                "email": patient.get("email", ""),
                "gender": patient.get("gender", ""),
            }
        })
    safe["appointments"] = appt_data
    return {"status": True, "message": "Profile retrieved", "data": safe}


# ── List All Doctors ──

@router.get("/")
def list_doctors():
    docs = []
    for u in users.values():
        if u["role"] == "doctor":
            safe = {k: v for k, v in u.items() if k != "password_hash"}
            docs.append(safe)
    return {"status": True, "data": docs}


# ── Patient Management ──

@router.get("/patients")
def list_patients(request: Request):
    doctor = _require_doctor(request)
    patient_list = []
    for u in users.values():
        if u["role"] == "patient":
            safe = {k: v for k, v in u.items() if k != "password_hash"}
            patient_list.append(safe)
    return {"status": True, "data": patient_list}


@router.get("/patients/{patient_id}")
def get_patient(patient_id: str, request: Request):
    doctor = _require_doctor(request)
    patient = users.get(patient_id)
    if not patient or patient["role"] != "patient":
        raise HTTPException(status_code=404, detail="Patient not found")

    add_access_log(patient_id, doctor["id"], doctor["name"], "doctor",
                   "Viewed patient details", f"Viewed profile of {patient['name']}")

    safe = {k: v for k, v in patient.items() if k != "password_hash"}
    return {"status": True, "data": safe}


class OnboardRequest(BaseModel):
    name: str
    email: str
    gender: Optional[str] = ""
    bloodType: Optional[str] = ""
    phone: Optional[str] = ""
    notes: Optional[str] = ""

@router.post("/onboard-patient")
def onboard_patient(req: OnboardRequest, request: Request):
    doctor = _require_doctor(request)

    from app.services.data_store import get_user_by_email
    if get_user_by_email(req.email):
        raise HTTPException(status_code=400, detail="Patient with this email already exists")

    patient_id = _uid()
    patient = {
        "id": patient_id,
        "name": req.name,
        "email": req.email,
        "password_hash": _hash_pw("patient123"),
        "role": "patient",
        "gender": req.gender or "",
        "photo": "",
        "phone": req.phone or "",
        "bloodType": req.bloodType or "",
        "vitals": {
            "notes": req.notes or "Onboarded by doctor",
            "lastUpdated": _now(),
            "updatedBy": doctor["id"],
        },
        "labReports": [],
        "assignedDoctor": doctor["id"],
        "createdAt": _now(),
    }
    users[patient_id] = patient

    # Add to doctor's patient list
    if "patients" not in doctor:
        doctor["patients"] = []
    doctor["patients"].append(patient_id)

    add_access_log(patient_id, doctor["id"], doctor["name"], "doctor",
                   "Onboarded patient", f"Created patient record for {req.name}")

    return {
        "status": True,
        "message": f"Patient {req.name} onboarded successfully. Default password: patient123",
        "data": {"id": patient_id, "email": req.email}
    }


class VitalsUpdate(BaseModel):
    height: Optional[str] = None
    weight: Optional[str] = None
    bloodPressure: Optional[str] = None
    heartRate: Optional[str] = None
    temperature: Optional[str] = None
    notes: Optional[str] = None
    bloodType: Optional[str] = None

class LabReport(BaseModel):
    testName: str
    date: str
    results: str
    status: Optional[str] = "completed"

@router.put("/patients/{patient_id}/vitals")
def update_vitals(patient_id: str, vitals: VitalsUpdate, request: Request):
    doctor = _require_doctor(request)
    patient = users.get(patient_id)
    if not patient or patient["role"] != "patient":
        raise HTTPException(status_code=404, detail="Patient not found")

    current = patient.get("vitals", {})
    update_fields = vitals.dict(exclude_none=True)
    current.update(update_fields)
    current["lastUpdated"] = _now()
    current["updatedBy"] = doctor["id"]
    patient["vitals"] = current

    if vitals.bloodType:
        patient["bloodType"] = vitals.bloodType

    add_access_log(patient_id, doctor["id"], doctor["name"], "doctor",
                   "Updated vitals", f"Updated: {', '.join(update_fields.keys())}")

    return {"status": True, "message": "Vitals updated successfully"}


@router.post("/patients/{patient_id}/lab-reports")
def add_lab_report(patient_id: str, report: LabReport, request: Request):
    doctor = _require_doctor(request)
    patient = users.get(patient_id)
    if not patient or patient["role"] != "patient":
        raise HTTPException(status_code=404, detail="Patient not found")

    entry = {
        "id": _uid(),
        "testName": report.testName,
        "date": report.date,
        "results": report.results,
        "status": report.status or "completed",
        "addedBy": doctor["id"],
    }
    if "labReports" not in patient:
        patient["labReports"] = []
    patient["labReports"].append(entry)

    add_access_log(patient_id, doctor["id"], doctor["name"], "doctor",
                   "Added lab report", f"Added {report.testName}")

    return {"status": True, "message": "Lab report added"}


# ── Doctor Tasks (To-Do) ──

class TaskCreate(BaseModel):
    title: str
    dueDate: Optional[str] = ""

class TaskUpdate(BaseModel):
    title: Optional[str] = None
    completed: Optional[bool] = None
    dueDate: Optional[str] = None

@router.get("/tasks")
def get_tasks(request: Request):
    doctor = _require_doctor(request)
    my_tasks = [t for t in tasks if t["doctorId"] == doctor["id"]]
    return {"status": True, "data": my_tasks}

@router.post("/tasks")
def create_task(task: TaskCreate, request: Request):
    doctor = _require_doctor(request)
    entry = {
        "id": _uid(),
        "doctorId": doctor["id"],
        "title": task.title,
        "completed": False,
        "dueDate": task.dueDate or "",
        "createdAt": _now(),
    }
    tasks.append(entry)
    return {"status": True, "message": "Task created", "data": entry}

@router.put("/tasks/{task_id}")
def update_task(task_id: str, update: TaskUpdate, request: Request):
    doctor = _require_doctor(request)
    for t in tasks:
        if t["id"] == task_id and t["doctorId"] == doctor["id"]:
            if update.title is not None:
                t["title"] = update.title
            if update.completed is not None:
                t["completed"] = update.completed
            if update.dueDate is not None:
                t["dueDate"] = update.dueDate
            return {"status": True, "message": "Task updated", "data": t}
    raise HTTPException(status_code=404, detail="Task not found")

@router.delete("/tasks/{task_id}")
def delete_task(task_id: str, request: Request):
    doctor = _require_doctor(request)
    for i, t in enumerate(tasks):
        if t["id"] == task_id and t["doctorId"] == doctor["id"]:
            tasks.pop(i)
            return {"status": True, "message": "Task deleted"}
    raise HTTPException(status_code=404, detail="Task not found")
