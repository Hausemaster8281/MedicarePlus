from fastapi import APIRouter, HTTPException, Request
from pydantic import BaseModel
from typing import Optional
from app.services.data_store import (
    users, appointments, get_user_by_token, _uid, _now
)

router = APIRouter()


def _get_current_user(request: Request):
    auth = request.headers.get("Authorization", "")
    user = get_user_by_token(auth)
    if not user:
        raise HTTPException(status_code=401, detail="Authentication required")
    return user


class BookAppointment(BaseModel):
    doctorId: str
    date: str
    time: str
    reason: Optional[str] = "General Consultation"


@router.post("/book")
def book_appointment(req: BookAppointment, request: Request):
    user = _get_current_user(request)

    doctor = users.get(req.doctorId)
    if not doctor or doctor["role"] != "doctor":
        raise HTTPException(status_code=404, detail="Doctor not found")

    appt = {
        "id": _uid(),
        "patientId": user["id"],
        "doctorId": req.doctorId,
        "patientName": user["name"],
        "doctorName": doctor["name"],
        "date": req.date,
        "time": req.time,
        "status": "pending",
        "reason": req.reason or "General Consultation",
        "createdAt": _now(),
    }
    appointments.append(appt)
    return {"status": True, "message": "Appointment booked", "data": appt}


@router.get("/my")
def my_appointments(request: Request):
    user = _get_current_user(request)
    if user["role"] == "doctor":
        my = [a for a in appointments if a["doctorId"] == user["id"]]
    else:
        my = [a for a in appointments if a["patientId"] == user["id"]]

    # Attach user info
    result = []
    for a in my:
        other_id = a["doctorId"] if user["role"] == "patient" else a["patientId"]
        other = users.get(other_id, {})
        result.append({
            **a,
            "user": {
                "name": other.get("name", "Unknown"),
                "email": other.get("email", ""),
                "gender": other.get("gender", ""),
            }
        })
    return {"status": True, "data": result}


class StatusUpdate(BaseModel):
    status: str  # confirmed, cancelled, completed

@router.put("/{appointment_id}/status")
def update_status(appointment_id: str, update: StatusUpdate, request: Request):
    user = _get_current_user(request)
    for a in appointments:
        if a["id"] == appointment_id:
            if user["role"] == "doctor" and a["doctorId"] != user["id"]:
                raise HTTPException(status_code=403, detail="Not your appointment")
            a["status"] = update.status
            return {"status": True, "message": f"Appointment {update.status}"}
    raise HTTPException(status_code=404, detail="Appointment not found")
