import datetime
import math
from typing import List, Dict, Any
from database import appointments_collection, waitlist_collection, doctors_collection, patients_collection
from services.nlp_service import nlp_processor
from services.messaging_service import send_telegram_message

class IntakeParser:
    @staticmethod
    async def parse_request(text_or_transcript: str) -> dict:
        """Parses voice/text to extract patient name, date/time, and reason."""
        return await nlp_processor.analyze_symptoms(text_or_transcript) # using AI parser

class AppointmentAgent:
    """The Intelligent Appointment Booking Agent handling the autonomous cancellation workflow."""
    
    @staticmethod
    async def get_calendar_events(date_str: str) -> List[dict]:
        """Returns list of appointments and their statuses"""
        cursor = appointments_collection.find({"date": date_str})
        return [doc async for doc in cursor]

    @staticmethod
    async def check_doctor_availability(doctor_id: str, date_str: str) -> List[str]:
        """Returns open slots for a given doctor on a date"""
        # In a real system, compute difference between daily schedule mapping and existing appointments.
        # Mock logic: return a static free slot
        return ["10:00", "14:00", "15:30"]

    @staticmethod
    def calculate_priority_score(patient: dict, current_time: datetime.datetime) -> float:
        """
        Priority Score = (Days Waited * 10) - (Distance_km * 0.5) + (Urgency points)
        """
        try:
            wait_since = datetime.datetime.fromisoformat(patient.get('joinedAt', current_time.isoformat()))
            days_waited = (current_time - wait_since).days
        except:
            days_waited = 0
            
        distance = patient.get("distance_km", 10.0) # default 10km if missing
        
        urgency_points = 0
        urgency = str(patient.get("urgency", "low")).lower()
        if urgency == "high" or urgency == "emergency": urgency_points = 50
        elif urgency == "medium": urgency_points = 20
        
        score = (days_waited * 10) - (distance * 0.5) + urgency_points
        return float(score)

    @staticmethod
    async def get_waitlist(speciality: str, date_str: str) -> List[dict]:
        """Returns ranked list of waiting patients"""
        cursor = waitlist_collection.find({"status": "waiting"})
        patients = [doc async for doc in cursor]
        
        # In real scenario, filter by date constraints and speciality, but we rank all for demo
        now = datetime.datetime.utcnow()
        sorted_patients = sorted(
            patients, 
            key=lambda p: AppointmentAgent.calculate_priority_score(p, now),
            reverse=True
        )
        return sorted_patients

    @staticmethod
    async def send_message(patient_id: str, message_template: str, slot_details: dict) -> bool:
        """Sends WhatsApp/Telegram message"""
        msg = message_template.format(**slot_details)
        print(f"Agent Outreach -> Patient {patient_id}: {msg}")
        # Call Telegram Service here
        await send_telegram_message(patient_id, msg)
        return True

    @staticmethod
    async def book_appointment(patient_id: str, slot_id: str) -> bool:
        """Confirms booking in calendar"""
        # Here we mock booking. In real, update the cancelled slot with new patient info
        print(f"Agent System -> Slot {slot_id} assigned to {patient_id}.")
        return True

    @staticmethod
    async def update_waitlist_status(patient_id: str, status: str) -> bool:
        """Marks patient as contacted/booked"""
        await waitlist_collection.update_one({"id": patient_id}, {"$set": {"status": status}})
        return True

    @staticmethod
    async def handle_cancellation_workflow(appointment_id: str, doctor_id: str, slot_date: str, slot_time: str, reason: str):
        """The core event-driven cancellation engine."""
        print(f"\n[Agent] Cancellation Detected for Slot {slot_date} {slot_time} with Doc {doctor_id}")
        
        # 1. Fetch Waitlist
        ranked_waitlist = await AppointmentAgent.get_waitlist("General", slot_date)
        if not ranked_waitlist:
            print("[Agent] Waitlist is empty. No action taken.")
            return []

        # 2. Get Top 3
        top_3 = ranked_waitlist[:3]
        print(f"[Agent] Selected Top {len(top_3)} candidates based on proximity, urgency, and wait duration.")
        
        outreach_results = []
        # 3. Message simultaneously
        for pt in top_3:
            msg_temp = "Hello! A slot has just opened on {date} at {time}. Reply 'YES' to claim this appointment immediately."
            details = {"date": slot_date, "time": slot_time}
            
            await AppointmentAgent.update_waitlist_status(pt["id"], "contacted")
            await AppointmentAgent.send_message(pt["id"], msg_temp, details)
            outreach_results.append(pt["id"])
            
            # Optionally cache the active offer so when they reply YES, we know what slot it is
            # In memory cache or DB: active_offers[pt['id']] = slot_details
            
        print("[Agent] Notifications dispatched. Awaiting first-come-first-serve replies.")
        return outreach_results

appointment_agent = AppointmentAgent()
