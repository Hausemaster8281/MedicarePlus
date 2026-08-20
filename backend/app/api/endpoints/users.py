from fastapi import APIRouter, HTTPException, Request
from app.services.data_store import get_user_by_token

router = APIRouter()


def _get_current_user(request: Request):
    """Extract and validate user from Authorization header."""
    auth = request.headers.get("Authorization", "")
    user = get_user_by_token(auth)
    if not user:
        raise HTTPException(status_code=401, detail="Authentication required")
    return user


@router.get("/profile/me")
def get_my_profile(request: Request):
    user = _get_current_user(request)
    safe = {k: v for k, v in user.items() if k != "password_hash"}
    return {"status": True, "message": "Profile retrieved", "data": safe}
