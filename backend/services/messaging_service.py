import os
import httpx
from dotenv import load_dotenv

load_dotenv()

N8N_WEBHOOK_URL = os.getenv("N8N_WEBHOOK_URL")

async def send_n8n_trigger(payload: dict):
    if not N8N_WEBHOOK_URL:
        print("N8N_WEBHOOK_URL not set. In-memory log created.")
        return {"status": "mock", "message": "n8n URL missing"}
    
    async with httpx.AsyncClient() as client:
        try:
            response = await client.post(N8N_WEBHOOK_URL, json=payload)
            return {"status": "success", "response": response.json()}
        except Exception as e:
            return {"status": "error", "error": str(e)}

async def send_telegram_message(patient_id: str, message: str):
    """
    Sends a message via Telegram Bot API using the TELEGRAM_BOT_TOKEN and a mapped chat_id.
    """
    token = os.getenv("TELEGRAM_BOT_TOKEN")
    chat_id = os.getenv("TELEGRAM_CHAT_ID") # For demo, we send to a specific dev chat ID
    
    if not token or not chat_id:
        print(f"[Telegram Mock] Msg to {patient_id}: {message}")
        return {"status": "mock", "message": "Telegram credentials missing"}
        
    url = f"https://api.telegram.org/bot{token}/sendMessage"
    payload = {"chat_id": chat_id, "text": message}
    
    async with httpx.AsyncClient() as client:
        try:
            response = await client.post(url, json=payload)
            return {"status": "success", "response": response.json()}
        except Exception as e:
            print(f"[Telegram Error] {e}")
            return {"status": "error", "error": str(e)}
