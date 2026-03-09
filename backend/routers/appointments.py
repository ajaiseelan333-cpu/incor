from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional
import uuid
import datetime
import joblib
import pandas as pd
import os
from database import appointments_collection, patients_collection, doctors_collection
from services.nlp_service import nlp_processor
from services.calendar_service import calendar_service
from services.email_service import email_service
from services.messaging_service import send_n8n_trigger
from services.agent import appointment_agent

router = APIRouter()

# Load model if exists
MODEL_PATH = 'noshow_model.pkl'
model = None
le_gender = None
le_reason = None

if os.path.exists(MODEL_PATH):
    try:
        model = joblib.load(MODEL_PATH)
        le_gender = joblib.load('le_gender.pkl')
        le_reason = joblib.load('le_reason.pkl')
    except Exception as e:
        print(f"Error loading model: {e}")

class AppointmentCreate(BaseModel):
    patient_id: str
    doctor_id: str
    date: str
    start_time: str
    end_time: str
    type: str
    notes: Optional[str] = None

class AppointmentCancel(BaseModel):
    reason: str

class AppointmentReschedule(BaseModel):
    date: str
    time: str

@router.get("/")
async def list_appointments(
    patient_id: Optional[str] = None, 
    doctor_id: Optional[str] = None,
    date: Optional[str] = None
):
    query = {}
    if patient_id: query["patientId"] = patient_id
    if doctor_id: query["doctorId"] = doctor_id
    if date: query["date"] = date
    
    appointments = []
    async for apt in appointments_collection.find(query, {"_id": 0}):
        appointments.append(apt)
    return appointments

@router.post("/")
async def create_appointment(payload: AppointmentCreate):
    apt_id = f"A{uuid.uuid4().hex[:6].upper()}"
    
    # Fetch doctor and patient info
    doctor_data = await doctors_collection.find_one({"id": payload.doctor_id})
    patient_data = await patients_collection.find_one({"id": payload.patient_id})
    
    doc = {
        "id": apt_id,
        "patientId": payload.patient_id,
        "patientName": patient_data["name"] if patient_data else f"Patient {payload.patient_id}",
        "doctorId": payload.doctor_id,
        "doctorName": doctor_data["name"] if doctor_data else f"Doctor {payload.doctor_id}",
        "speciality": doctor_data["speciality"] if doctor_data else "General",
        "date": payload.date,
        "startTime": payload.start_time,
        "endTime": payload.end_time,
        "status": "scheduled",
        "type": payload.type,
        "createdAt": datetime.datetime.utcnow().isoformat()
    }
    
    await appointments_collection.insert_one(doc)
    doc.pop("_id", None) # Remove MongoDB _id for response
    
    # Send confirmation email
    try:
        email_service.send_confirmation(
            patient_email=patient_data["email"] if patient_data else f"patient_{payload.patient_id}@example.com",
            appointment_details={
                "id": apt_id,
                "doctor_name": doc["doctorName"],
                "date": doc["date"],
                "time": doc["startTime"]
            }
        )
    except Exception as e:
        print(f"Email failed: {e}")
    
    return {"success": True, "id": apt_id, "data": doc}

@router.post("/{apt_id}/cancel")
async def cancel_appointment(apt_id: str, payload: AppointmentCancel):
    apt = await appointments_collection.find_one({"id": apt_id})
    if not apt:
        raise HTTPException(status_code=404, detail="Appointment not found")
        
    update_data = {
        "status": "cancelled",
        "cancel_reason": payload.reason,
        "cancelled_at": datetime.datetime.utcnow().isoformat()
    }
    
    await appointments_collection.update_one({"id": apt_id}, {"$set": update_data})
    
    # Trigger n8n Waitlist Workflow
    try:
        await send_n8n_trigger({
            "event": "appointment_cancelled",
            "appointment_id": apt_id,
            "doctor_id": apt["doctorId"],
            "doctor_name": apt["doctorName"],
            "slot_date": apt["date"],
            "slot_time": apt["startTime"],
            "reason": payload.reason
        })
        
        # Fire The Intelligent Waitlist Agent!
        await appointment_agent.handle_cancellation_workflow(
            appointment_id=apt_id,
            doctor_id=apt["doctorId"],
            slot_date=apt["date"],
            slot_time=apt["startTime"],
            reason=payload.reason
        )
    except Exception as e:
        print(f"Cancel workflow/trigger failed: {e}")
                
    return {"success": True, "id": apt_id}

@router.post("/{apt_id}/reschedule")
async def reschedule_appointment(apt_id: str, payload: AppointmentReschedule):
    res = await appointments_collection.update_one(
        {"id": apt_id}, 
        {"$set": {"date": payload.date, "startTime": payload.time, "updatedAt": datetime.datetime.utcnow().isoformat()}}
    )
    if res.modified_count == 0:
        raise HTTPException(status_code=404, detail="Appointment not found or no change")
    return {"success": True}

@router.get("/{apt_id}/predict-noshow")
async def predict_noshow(apt_id: str):
    if not model:
        return {"error": "Model not trained yet", "probability": 0.0}
        
    target = await appointments_collection.find_one({"id": apt_id})
    if not target:
        raise HTTPException(status_code=404, detail="Appointment not found")
        
    try:
        dt = datetime.datetime.fromisoformat(target['date'])
        pat = await patients_collection.find_one({"id": target['patientId']})
        
        age = 30
        gender = 'M'
        if pat and 'dob' in pat:
             dob = datetime.datetime.fromisoformat(pat['dob'])
             age = (datetime.datetime.now() - dob).days // 365
             
        feat = {
            'month': dt.month,
            'day_of_week': dt.weekday(),
            'age': age,
            'hour': int(target['startTime'].split(':')[0]),
            'gender_encoded': le_gender.transform([gender])[0],
            'reason_encoded': le_reason.transform([target['type']])[0] if target['type'] in le_reason.classes_ else 0
        }
        
        X = pd.DataFrame([feat])
        prob = model.predict_proba(X)[0][1]
        
        return {
            "appointment_id": apt_id,
            "no_show_probability": float(round(prob, 2)),
            "risk_level": "High" if prob > 0.7 else "Medium" if prob > 0.4 else "Low"
        }
    except Exception as e:
        return {"error": str(e), "probability": 0.2}

class NLPRequest(BaseModel):
    text: str

@router.post("/nlp-schedule")
async def nlp_schedule(payload: NLPRequest):
    result = nlp_processor.process_booking_request(payload.text)
    confirm_msg = f"I've found a slot with {result['doctor']['name']} for {result['date']} at {result['time']}. Work for you?" if result['doctor'] else "I'm checking our availability. Which specialty are you looking for?"
    
    return {
        "success": True,
        "parsed": result,
        "human_response": confirm_msg
    }

@router.post("/{apt_id}/sync-calendar")
async def sync_calendar(apt_id: str):
    target = await appointments_collection.find_one({"id": apt_id})
    if not target:
        raise HTTPException(status_code=404, detail="Appointment not found")
        
    sync_res = calendar_service.create_event(
        summary=f"Clinical Visit",
        doctor_name=target['doctorName'],
        start_time_iso=f"{target['date']}T{target['startTime']}:00"
    )
    return sync_res
