from fastapi import APIRouter
from pydantic import BaseModel
from typing import List
import uuid

router = APIRouter()

class WaitlistJoin(BaseModel):
    patient_id: str
    doctor_id: str
    preferred_date: str
    preferred_time_slot: str
    urgency: int
    distance: float

# Fake database for waitlist
waitlist_db = []

def calculate_priority(w_item, now_ms: int):
    # Simulated priority scoring logic from the front-end translated to Python
    # Waiting time 50%, Urgency 30%, Distance 20%
    join_time = w_item.get("joined_at_ms", now_ms)
    wait_time_hours = min((now_ms - join_time) / (1000 * 60 * 60), 72)
    score = (wait_time_hours / 72) * 5.0
    u_score = (w_item.get("urgency", 3) / 10) * 3.0
    dist = w_item.get("distance", 15)
    d_score = max(0, (30 - dist) / 30) * 2.0
    return round(score + u_score + d_score, 1)

@router.post("/join")
async def join_waitlist(payload: WaitlistJoin):
    import time
    now_ms = int(time.time() * 1000)
    w_doc = payload.dict()
    w_doc["id"] = f"wl-{uuid.uuid4().hex[:8]}"
    w_doc["joined_at_ms"] = now_ms
    w_doc["status"] = "waiting"
    w_doc["priority_score"] = calculate_priority(w_doc, now_ms)
    waitlist_db.append(w_doc)
    return {"success": True, "data": w_doc}

@router.get("/top-candidates")
async def get_top_candidates(doctor_id: str, date: str, limit: int = 3):
    import time
    now_ms = int(time.time() * 1000)
    matches = [
        w for w in waitlist_db 
        if w.get("doctor_id") == doctor_id and w.get("preferred_date") == date and w.get("status") == "waiting"
    ]
    # Re-calculate priority
    for m in matches:
        m["priority_score"] = calculate_priority(m, now_ms)
        
    sorted_matches = sorted(matches, key=lambda x: x["priority_score"], reverse=True)
    return sorted_matches[:limit]
