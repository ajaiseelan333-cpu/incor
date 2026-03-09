from fastapi import APIRouter, HTTPException, UploadFile, File, Form
from pydantic import BaseModel
from typing import Optional, List
import uuid
import datetime
from database import symptom_reports_collection
from services.nlp_service import nlp_processor
import json

router = APIRouter()

class SymptomAnalysisRequest(BaseModel):
    patient_id: str
    description: str

@router.post("/analyze")
async def analyze_symptoms(
    patient_id: str = Form(...),
    description: str = Form(...),
    file: Optional[UploadFile] = File(None)
):
    # AI Analysis of the text description
    analysis = await nlp_processor.analyze_symptoms(description)
    
    report_id = f"SR{uuid.uuid4().hex[:6].upper()}"
    
    report = {
        "id": report_id,
        "patientId": patient_id,
        "description": description,
        "analysis": analysis,
        "has_attachment": file is not None,
        "status": "processed",
        "createdAt": datetime.datetime.utcnow().isoformat()
    }
    
    await symptom_reports_collection.insert_one(report)
    report.pop("_id", None)
    
    return {
        "success": True,
        "report": report
    }

@router.get("/{patient_id}")
async def get_patient_reports(patient_id: str):
    reports = []
    async for r in symptom_reports_collection.find({"patientId": patient_id}, {"_id": 0}):
        reports.append(r)
    return reports
