from fastapi import APIRouter
from pydantic import BaseModel
import sys
import logging
from services.messaging_service import send_n8n_trigger

router = APIRouter()
logger = logging.getLogger(__name__)

class CancellationEvent(BaseModel):
    appointment_id: str
    doctor_id: str
    cancelled_slot: str
    timestamp: str

@router.post("/n8n/cancellation")
async def trigger_n8n_cancellation(payload: CancellationEvent):
    logger.info(f"Triggered workflow for ipt {payload.appointment_id}")
    res = await send_n8n_trigger(payload.dict())
    return {"message": "Webhook processed", "detail": res}

class WhatsAppWebhookIn(BaseModel):
    patient_id: str
    patient_reply: str

@router.post("/whatsapp/reply")
async def handle_whatsapp_reply(payload: WhatsAppWebhookIn):
    # Simulation: 
    # If YES is detected in reply, secure the slot.
    msg = payload.patient_reply.lower()
    if "yes" in msg:
        # Book logic here
        return {"status": "Confirmed", "text": "Slot booked successfully!"}
    return {"status": "Ignored", "text": "Passed on slot."}
