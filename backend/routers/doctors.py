from fastapi import APIRouter, HTTPException
from database import doctors_collection
from typing import List

router = APIRouter()

@router.get("/")
async def list_doctors():
    doctors = []
    async for doctor in doctors_collection.find({}, {"_id": 0}):
        doctors.append(doctor)
    return doctors

@router.get("/{doc_id}")
async def get_doctor(doc_id: str):
    doctor = await doctors_collection.find_one({"id": doc_id}, {"_id": 0})
    if doctor:
        return doctor
    raise HTTPException(status_code=404, detail="Doctor not found")
