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
