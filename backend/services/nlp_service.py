import os
import json
from openai import OpenAI
from dotenv import load_dotenv
from data_store import DOCTORS

load_dotenv()

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

# Check if we are using a placeholder or invalid key (e.g. Google Secret)
IS_MOCK_MODE = os.getenv("OPENAI_API_KEY", "").startswith("GOCSPX")

class NLPProcessor:
    @staticmethod
    def process_booking_request(text: str):
        """
        Uses OpenAI to extract doctor, date, and time from natural language strings.
        """
        doctors_list = [{"id": d["id"], "name": d["name"], "speciality": d["speciality"]} for d in DOCTORS]
        
        prompt = f"""
        Extract appointment details from the following text: "{text}"
        
        Available Doctors:
        {json.dumps(doctors_list)}
        
        Current Date: {os.popen('date /t').read().strip()} (Assume this is today)
        
        Return ONLY a JSON object with:
        {{
            "doctor_id": "string or null",
            "date": "YYYY-MM-DD",
            "time": "HH:MM (24h format)",
            "confidence": 0.0-1.0,
            "summary": "Short human-friendly summary"
        }}
        """
        
        if IS_MOCK_MODE:
            return {
                "doctor": DOCTORS[0],
                "date": "2026-03-12",
                "time": "14:30",
                "confidence": 0.9,
                "summary": "Mock: Scheduled with Dr. Sharma."
            }
        
        try:
            response = client.chat.completions.create(
                model="gpt-3.5-turbo",
                messages=[
                    {{"role": "system", "content": "You are a medical scheduling assistant."}},
                    {{"role": "user", "content": prompt}}
                ],
                temperature=0
            )
            
            result = json.loads(response.choices[0].message.content)
            found_doctor = next((d for d in DOCTORS if d["id"] == result.get("doctor_id")), None)
            
            return {{
                "doctor": found_doctor,
                "date": result.get("date"),
                "time": result.get("time"),
                "confidence": result.get("confidence", 0.5),
                "summary": result.get("summary", "Extracted details")
            }}
        except Exception as e:
            print(f"NLP Processing Error: {e}")
            # Fallback to simple logic if OpenAI fails
            return {{
                "doctor": DOCTORS[0],
                "date": "2026-03-10",
                "time": "10:00",
                "confidence": 0.1,
                "summary": "Error using AI, using fallback defaults."
            }}

    @staticmethod
    async def analyze_symptoms(text: str):
        """
        Uses OpenAI to analyze symptoms and suggest a specialist.
        """
        prompt = f"""
        Analyze the following patient symptoms: "{text}"
        
        Provide a professional medical triage report in JSON format:
        {{
            "severity": "Low | Medium | High | Emergency",
            "suggested_specialist": "e.g., Cardiology, Dermatology, General Physician",
            "key_observations": ["list of strings"],
            "urgency_level": "Immediate | Within 24 hours | Within a week",
            "human_summary": "A warm, supportive summary for the patient."
        }}
        """
        
        if IS_MOCK_MODE:
            return {
                "severity": "Medium",
                "suggested_specialist": "Cardiology",
                "key_observations": ["Chest pressure reported", "Possible arrhythmia"],
                "urgency_level": "Within 24 hours",
                "human_summary": "I've analyzed your symptoms. Based on the chest pain, I strongly suggest a consultation with a cardiologist within the next 24 hours just to be safe."
            }

        try:
            response = client.chat.completions.create(
                model="gpt-3.5-turbo",
                messages=[
                    {{"role": "system", "content": "You are a professional medical triage assistant. Be accurate but supportive."}},
                    {{"role": "user", "content": prompt}}
                ],
                temperature=0.2
            )
            
            return json.loads(response.choices[0].message.content)
        except Exception as e:
            print(f"Symptom Analysis Error: {e}")
            return {{
                "severity": "Inconclusive",
                "suggested_specialist": "General Physician",
                "key_observations": ["Unable to determine specific symptoms"],
                "urgency_level": "Consult a doctor",
                "human_summary": "I'm having trouble analyzing the specific details, but I recommend speaking with a general physician to be safe."
            }}

nlp_processor = NLPProcessor()
