from fastapi import APIRouter, HTTPException, Request
from pydantic import BaseModel
from typing import Optional
from app.services.data_store import (
    users, get_user_by_email, create_token, _uid, _now, _hash_pw, _verify_pw
)

router = APIRouter()


class LoginRequest(BaseModel):
    email: str
    password: str

class RegisterRequest(BaseModel):
    name: str
    email: str
    password: str
    role: Optional[str] = "patient"
    gender: Optional[str] = ""


@router.post("/login")
def login(req: LoginRequest):
    user = get_user_by_email(req.email)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    if not _verify_pw(req.password, user["password_hash"]):
        raise HTTPException(status_code=400, detail="Invalid credentials")

    token = create_token(user["id"])

    # Build safe user data (no password hash)
    safe = {k: v for k, v in user.items() if k != "password_hash"}

    return {
        "status": True,
        "message": "Login successful",
        "token": token,
        "role": user["role"],
        "data": safe,
    }


@router.post("/register")
def register(req: RegisterRequest):
    existing = get_user_by_email(req.email)
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")

    user_id = _uid()
    user = {
        "id": user_id,
        "name": req.name,
        "email": req.email,
        "password_hash": _hash_pw(req.password),
        "role": req.role or "patient",
        "gender": req.gender or "",
        "photo": "",
        "phone": "",
        "createdAt": _now(),
    }

    if req.role == "doctor":
        user.update({
            "specialization": "",
            "bio": "",
            "qualifications": [],
            "experiences": [],
            "ticketPrice": 0,
            "isApproved": "approved",
            "averageRating": 0,
            "totalRating": 0,
            "about": "",
            "timeSlots": [],
            "patients": [],
        })
    else:
        user.update({
            "bloodType": "",
            "vitals": {},
            "labReports": [],
            "assignedDoctor": None,
        })

    users[user_id] = user
    return {"status": True, "message": "Account created successfully"}
