from fastapi import APIRouter, HTTPException, Request
from pydantic import BaseModel
from typing import Optional
from app.services.data_store import (
    access_logs, issues, get_user_by_token, _uid, _now
)

router = APIRouter()


def _get_current_user(request: Request):
    auth = request.headers.get("Authorization", "")
    user = get_user_by_token(auth)
    if not user:
        raise HTTPException(status_code=401, detail="Authentication required")
    return user


@router.get("/my")
def my_access_logs(request: Request):
    user = _get_current_user(request)
    if user["role"] == "patient":
        logs = [l for l in access_logs if l["patientId"] == user["id"]]
    else:
        # Doctors see logs of their own actions
        logs = [l for l in access_logs if l["accessedBy"] == user["id"]]
    return {"status": True, "data": logs}


class IssueCreate(BaseModel):
    logEntryId: str
    description: str

@router.post("/issues")
def raise_issue(req: IssueCreate, request: Request):
    user = _get_current_user(request)

    # Verify log entry exists and belongs to patient
    log_entry = None
    for l in access_logs:
        if l["id"] == req.logEntryId:
            log_entry = l
            break
    if not log_entry:
        raise HTTPException(status_code=404, detail="Log entry not found")
    if log_entry["patientId"] != user["id"]:
        raise HTTPException(status_code=403, detail="Not your record")

    issue = {
        "id": _uid(),
        "patientId": user["id"],
        "patientName": user["name"],
        "logEntryId": req.logEntryId,
        "logAction": log_entry["action"],
        "logAccessedBy": log_entry["accessedByName"],
        "description": req.description,
        "status": "open",
        "createdAt": _now(),
    }
    issues.append(issue)
    return {"status": True, "message": "Issue raised successfully", "data": issue}


@router.get("/issues")
def get_issues(request: Request):
    user = _get_current_user(request)
    if user["role"] == "patient":
        my_issues = [i for i in issues if i["patientId"] == user["id"]]
    else:
        my_issues = issues  # Doctors/admins see all
    return {"status": True, "data": my_issues}
