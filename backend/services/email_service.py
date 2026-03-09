import os
import logging
from jinja2 import Template

logger = logging.getLogger(__name__)

class EmailService:
    @staticmethod
    def send_confirmation(patient_email, appointment_details):
        """
        Simulates sending a confirmation email with a cancellation link.
        """
        doctor_name = appointment_details.get("doctor_name", "your doctor")
        date = appointment_details.get("date")
        time = appointment_details.get("time")
        appt_id = appointment_details.get("id")
        
        # In a real app, this would be a real URL pointing to your frontend/API
        cancellation_url = f"http://localhost:3000/cancel-appointment?id={appt_id}&email={patient_email}"
        
        email_template = """
        Subject: Appointment Confirmed - MedFlow AI
        
        Hello, 
        
        Your appointment with {{ doctor_name }} has been confirmed for {{ date }} at {{ time }}.
        
        Health Tip: Please arrive 10 minutes early.
        
        If you need to cancel or reschedule, please use the link below:
        {{ cancellation_url }}
        
        Best regards, 
        MedFlow AI Team
        """
        
        template = Template(email_template)
        body = template.render(
            doctor_name=doctor_name,
            date=date,
            time=time,
            cancellation_url=cancellation_url
        )
        
        # Logging instead of actual SMTP for now
        logger.info(f"EMAIL SENT TO {patient_email}:\n{body}")
        
        return {
            "status": "sent_simulated",
            "recipient": patient_email,
            "cancellation_link": cancellation_url
        }

email_service = EmailService()
