from fastapi import APIRouter
from pydantic import BaseModel
from typing import Optional
from data_store import DOCTORS

router = APIRouter()

class CalendarBook(BaseModel):
    patient_id: str
    doctor_id: str
    slot: str
    date: str

@router.get("/events")
async def get_events(date: str):
    # Mock Google Calendar Integration
    return [
        {
            "id": "mock-evt-1",
            "summary": "Consultation - John Anderson",
            "start": f"{date}T09:00:00Z",
            "end": f"{date}T09:30:00Z",
            "status": "confirmed"
        }
    ]

@router.get("/availability")
async def check_availability(doctor_id: str, date: str):
    doc = next((d for d in DOCTORS if d['id'] == doctor_id), None)
    if not doc:
        return {"available": False, "slots": []}
        
    # Standard clinic slots
    all_slots = ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "14:00", "14:30", "15:00", "15:30"]
    return {"available": True, "slots": all_slots}

@router.post("/book")
async def book_event(payload: CalendarBook):
    # In a real system, you would call calendar.events().insert(...)
    return {"success": True, "event_id": f"evt-{payload.slot.replace(':', '')}"}
