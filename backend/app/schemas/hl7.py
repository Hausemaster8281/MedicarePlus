from pydantic import BaseModel, Field
from typing import Optional, Dict, Any
try:
    from typing import Literal
except ImportError:
    from typing_extensions import Literal


class FHIRExportRequest(BaseModel):
    """Request to convert a prediction result to a FHIR Bundle."""
    disease_type: str = Field(
        ...,
        description="Disease model identifier, e.g. 'diabetes', 'heart', 'breast_cancer'"
    )
    input_data: Dict[str, Any] = Field(
        ...,
        description="Original input features sent to the prediction endpoint"
    )
    prediction_result: Dict[str, Any] = Field(
        ...,
        description="Prediction output including 'prediction' and optionally 'confidence'"
    )


class FHIRImportRequest(BaseModel):
    """Request to parse a FHIR Bundle into model-ready input data."""
    target_disease: str = Field(
        ...,
        description="Target disease model to map observations to, e.g. 'diabetes'"
    )
    bundle: Dict[str, Any] = Field(
        ...,
        description="FHIR R4 Bundle JSON containing Patient and Observation resources"
    )


class FHIRBundleResponse(BaseModel):
    """Response wrapping a generated FHIR Bundle."""
    bundle: Dict[str, Any] = Field(
        ...,
        description="FHIR R4 Bundle (type: collection)"
    )
    resource_count: int = Field(
        ...,
        description="Total number of resources in the bundle"
    )


class FHIRImportResponse(BaseModel):
    """Response from FHIR import — mapped input data."""
    target_disease: str
    mapped_fields: Dict[str, Any] = Field(
        ...,
        description="Input fields mapped from FHIR Observations, ready for prediction"
    )
    mapped_count: int = Field(
        ...,
        description="Number of fields successfully mapped"
    )
