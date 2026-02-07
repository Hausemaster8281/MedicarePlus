from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.api import api_router
from app.core.config import settings
from app.services.model_loader import ModelLoader

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION
)

# Set all CORS enabled origins
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(api_router)

@app.on_event("startup")
async def startup_event():
    ModelLoader.load_models()

@app.get("/")
def read_root():
    return {"message": "Welcome to Health Prediction API", "version": settings.VERSION}
