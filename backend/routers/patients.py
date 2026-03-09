from fastapi import APIRouter, HTTPException
from database import patients_collection
from typing import List

router = APIRouter()

@router.get("/")
async def list_patients():
    patients = []
    async for patient in patients_collection.find({}, {"_id": 0}):
        patients.append(patient)
    return patients

@router.get("/{pat_id}")
async def get_patient(pat_id: str):
    patient = await patients_collection.find_one({"id": pat_id}, {"_id": 0})
    if patient:
        return patient
    raise HTTPException(status_code=404, detail="Patient not found")
