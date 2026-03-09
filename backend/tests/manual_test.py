import requests
import json
import time

BASE_URL = "http://localhost:8000/api"

def test_nlp_scheduling():
    print("\n--- Testing NLP Scheduling (OpenAI) ---")
    payload = {"text": "I need a dermatologist for tomorrow at 2 PM"}
    try:
        res = requests.post(f"{BASE_URL}/appointments/nlp-schedule", json=payload)
        data = res.json()
        if data.get("success"):
            print(f"✅ NLP Success: {data['human_response']}")
            return data['parsed']
        else:
            print(f"❌ NLP Failed: {data}")
    except Exception as e:
        print(f"❌ NLP Error: {e}")
    return None

def test_appointment_creation(parsed_data):
    if not parsed_data: return
    print("\n--- Testing Appointment Creation & Email Trigger ---")
    payload = {
        "patient_id": "pat-001",
        "doctor_id": parsed_data['doctor']['id'],
        "date": parsed_data['date'],
        "start_time": parsed_data['time'],
        "end_time": "14:30",
        "type": "Consultation",
        "notes": "Testing automated flow"
    }
    try:
        res = requests.post(f"{BASE_URL}/appointments", json=payload)
        data = res.json()
        if data.get("success"):
            print(f"✅ Appointment Created ID: {data['id']}")
            return data['id']
        else:
            print(f"❌ Creation Failed: {data}")
    except Exception as e:
        print(f"❌ Creation Error: {e}")
    return None

def test_calendar_sync(apt_id):
    if not apt_id: return
    print("\n--- Testing Google Calendar Sync ---")
    try:
        res = requests.post(f"{BASE_URL}/appointments/{apt_id}/sync-calendar")
        data = res.json()
        if data.get("status") == "success":
            print(f"✅ Calendar Sync Success: {data['link']}")
        else:
            print(f"⚠️ Calendar Sync (Expected) Alert: {data.get('message', 'Check token.json')}")
    except Exception as e:
        print(f"❌ Calendar Error: {e}")

if __name__ == "__main__":
    print("🚀 Starting End-to-End Integration Test...")
    parsed = test_nlp_scheduling()
    apt_id = test_appointment_creation(parsed)
    test_calendar_sync(apt_id)
