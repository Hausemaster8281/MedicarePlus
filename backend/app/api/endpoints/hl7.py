from fastapi import APIRouter, HTTPException
from app.schemas.hl7 import (
    FHIRExportRequest,
    FHIRImportRequest,
    FHIRBundleResponse,
    FHIRImportResponse,
)
from app.services.hl7_fhir import prediction_to_fhir_bundle, fhir_observations_to_input

router = APIRouter()


@router.post("/export", response_model=FHIRBundleResponse)
def export_to_fhir(request: FHIRExportRequest):
    """
    Convert a prediction input + result into a FHIR R4 Bundle.

    The bundle contains Patient, Observation, and DiagnosticReport resources
    conforming to the HL7 FHIR R4 specification.
    """
    try:
        bundle = prediction_to_fhir_bundle(
            disease_type=request.disease_type,
            input_data=request.input_data,
            prediction_result=request.prediction_result,
        )
        return FHIRBundleResponse(
            bundle=bundle,
            resource_count=len(bundle.get("entry", []))
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.post("/import", response_model=FHIRImportResponse)
def import_from_fhir(request: FHIRImportRequest):
    """
    Parse a FHIR R4 Bundle and extract Observation values, mapping them
    to the input fields expected by the specified disease prediction model.
    """
    try:
        mapped = fhir_observations_to_input(
            bundle_dict=request.bundle,
            target_disease=request.target_disease,
        )
        return FHIRImportResponse(
            target_disease=request.target_disease,
            mapped_fields=mapped,
            mapped_count=len(mapped),
        )
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
