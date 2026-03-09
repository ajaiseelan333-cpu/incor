from fastapi import APIRouter, Request
from pydantic import BaseModel
import logging
from services.messaging_service import send_n8n_trigger, send_telegram_message
from services.agent import appointment_agent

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

@router.post("/telegram/webhook")
async def handle_telegram_webhook(request: Request):
    """
    Handles incoming messages from Telegram Bot.
    This acts as the agent's patient reply listener.
    """
    try:
        data = await request.json()
    except Exception as e:
        return {"status": "error", "error": "Invalid JSON"}

    if "message" in data:
        chat_id = data["message"]["chat"]["id"]
        text = data["message"].get("text", "").strip()

        logger.info(f"Received Telegram Message from {chat_id}: {text}")

        # The Intelligent Agent Logic
        if "yes" in text.lower():
            # In a real app we'd map chat_id to patient_id.
            # We mock the booking.
            await appointment_agent.book_appointment(str(chat_id), "SLOT_XYZ")
            await send_telegram_message(str(chat_id), "Thank you! Your appointment has been confirmed.")
            
            # Additional agent action: notify others
            # agent.notify_others_slot_filled()
            
            return {"status": "Confirmed"}
        elif "no" in text.lower():
            await send_telegram_message(str(chat_id), "Understood. Let me know if you need to schedule another time.")
            return {"status": "Declined"}
        else:
            # Fallback for voice transcripts or general requests
            parsed = await appointment_agent.parse_request(text)
            if parsed and parsed.get('doctor'):
                await send_telegram_message(str(chat_id), f"I see you want to schedule with {parsed['doctor']['name']}. Let me check availability...")
            else:
                await send_telegram_message(str(chat_id), "I can help you book an appointment. Just tell me what you need!")

    return {"status": "ok"}
