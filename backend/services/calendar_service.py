import os
import json
from google.oauth2.credentials import Credentials
from google_auth_oauthlib.flow import InstalledAppFlow
from google.auth.transport.requests import Request
from googleapiclient.discovery import build
from datetime import datetime, timedelta
from dotenv import load_dotenv

load_dotenv()

class CalendarService:
    def __init__(self):
        self.client_id = os.getenv("GOOGLE_CLIENT_ID")
        self.client_secret = os.getenv("GOOGLE_CLIENT_SECRET")
        self.calendar_id = os.getenv("GOOGLE_CALENDAR_ID", "primary")
        self.token_path = 'token.json'
        self.scopes = ['https://www.googleapis.com/auth/calendar']
        self.service = None
        
        self._authenticate()

    def _authenticate(self):
        creds = None
        # The file token.json stores the user's access and refresh tokens
        if os.path.exists(self.token_path):
            creds = Credentials.from_authorized_user_file(self.token_path, self.scopes)
        
        # If there are no (valid) credentials available, let the user log in.
        if not creds or not creds.valid:
            if creds and creds.expired and creds.refresh_token:
                try:
                    creds.refresh(Request())
                except Exception:
                    creds = None
            
            if not creds:
                # We can't run the flow here as it's non-interactive
                # But we will initialize it to NULL so we don't crash
                print("Google Calendar: No valid token.json found. Please run auth_setup.py")
                return

        try:
            self.service = build('calendar', 'v3', credentials=creds)
        except Exception as e:
            print(f"Calendar Connect Error: {e}")

    def create_event(self, summary, doctor_name, start_time_iso, duration_minutes=30):
        if not self.service:
            return {
                "status": "error", 
                "message": "Google Calendar not connected. Please see instructions to authenticate.",
                "setup_required": True
            }

        start = start_time_iso
        end = (datetime.fromisoformat(start) + timedelta(minutes=duration_minutes)).isoformat()

        event = {
            'summary': f'MedFlow AI: {summary}',
            'location': 'MedFlow Virtual Clinic',
            'description': f'Scheduled appointment with {doctor_name}.',
            'start': {'dateTime': start, 'timeZone': 'UTC'},
            'end': {'dateTime': end, 'timeZone': 'UTC'},
            'reminders': {
                'useDefault': False,
                'overrides': [
                    {'method': 'email', 'minutes': 24 * 60},
                    {'method': 'popup', 'minutes': 30},
                ],
            },
        }

        try:
            event = self.service.events().insert(calendarId=self.calendar_id, body=event).execute()
            return {"status": "success", "link": event.get('htmlLink')}
        except Exception as e:
            return {"status": "error", "message": str(e)}

calendar_service = CalendarService()
