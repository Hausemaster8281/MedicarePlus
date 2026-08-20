from fastapi import APIRouter
from app.api.endpoints import predict
from app.api.endpoints import hl7
from app.api.endpoints import auth
from app.api.endpoints import users
from app.api.endpoints import doctors_api
from app.api.endpoints import appointments_api
from app.api.endpoints import access_logs

api_router = APIRouter()

# Existing AI routes
api_router.include_router(predict.router, prefix="/predict", tags=["prediction"])
api_router.include_router(hl7.router, prefix="/hl7", tags=["hl7-fhir"])

# Auth & user management (under /api/v1/ prefix added in main.py)
auth_router = APIRouter()
auth_router.include_router(auth.router, prefix="/auth", tags=["auth"])
auth_router.include_router(users.router, prefix="/users", tags=["users"])
auth_router.include_router(doctors_api.router, prefix="/doctors", tags=["doctors"])
auth_router.include_router(appointments_api.router, prefix="/appointments", tags=["appointments"])
auth_router.include_router(access_logs.router, prefix="/access-logs", tags=["access-logs"])
