import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import LabelEncoder
import joblib
import json
import os

BASE_DIR = r"d:\anti gravity new"

def load_data():
    appointments = pd.read_csv(os.path.join(BASE_DIR, "appointments.csv"))
    patients = pd.read_csv(os.path.join(BASE_DIR, "patients.csv"))
    doctors = pd.read_csv(os.path.join(BASE_DIR, "doctors.csv"))
    return appointments, patients, doctors

def train_noshow_model():
    print("Loading data for model training...")
    appointments, patients, doctors = load_data()
    
    # Merge appointments with patient data
    df = pd.merge(appointments, patients, on='patient_id', how='left')
    
    # Drop where status is not completed or No-show or Scheduled (we want historical for training)
    historical = df[df['status'].isin(['Completed', 'No-show'])].copy()
    print(f"Historical records for training: {len(historical)}")
    
    # Target
    historical['is_no_show'] = (historical['status'] == 'No-show').astype(int)
    
    # Feature Engineering
    historical['appointment_date'] = pd.to_datetime(historical['appointment_date'])
    historical['month'] = historical['appointment_date'].dt.month
    historical['day_of_week'] = historical['appointment_date'].dt.dayofweek
    
    historical['dob'] = pd.to_datetime(historical['date_of_birth'])
    historical['age'] = (historical['appointment_date'] - historical['dob']).dt.days // 365
    
    historical['hour'] = pd.to_datetime(historical['appointment_time'], format='%H:%M:%S').dt.hour
    
    # Categoricals
    le_gender = LabelEncoder()
    historical['gender_encoded'] = le_gender.fit_transform(historical['gender'].astype(str))
    
    le_reason = LabelEncoder()
    historical['reason_encoded'] = le_reason.fit_transform(historical['reason_for_visit'].astype(str))
    
    features = ['month', 'day_of_week', 'age', 'hour', 'gender_encoded', 'reason_encoded']
    X = historical[features]
    y = historical['is_no_show']
    
    if len(X) > 10:
        X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
        model = RandomForestClassifier(n_estimators=100, random_state=42, max_depth=5)
        model.fit(X_train, y_train)
        
        score = model.score(X_test, y_test)
        print(f"Model trained! Testing Accuracy: {score:.2f}")
        
        # Save model and encoders
        joblib.dump(model, 'noshow_model.pkl')
        joblib.dump(le_gender, 'le_gender.pkl')
        joblib.dump(le_reason, 'le_reason.pkl')
        print("Model saved to noshow_model.pkl")
    else:
        print("Not enough historical data perfectly train. Skipping deep training.")

def export_json_store():
    print("Exporting CSVs to JSON for backend data store...")
    appointments, patients, doctors = load_data()
    
    # Convert dates to strings and format properly
    appointments['id'] = appointments['appointment_id']
    patients['id'] = patients['patient_id']
    doctors['id'] = doctors['doctor_id']
    
    # We need to map doctor headers to our TS interfaces
    docs_records = []
    for _, doc in doctors.iterrows():
        docs_records.append({
            "id": doc['id'],
            "name": f"Dr. {doc['first_name']} {doc['last_name']}",
            "speciality": doc['specialization'],
            "rating": 4.8, # Mock rating as dataset missing this
            "experience": int(doc['years_experience']),
            "patients": 0,
            "consultationFee": 150,
            "availability": [
                {"dayOfWeek": i, "startTime": "09:00", "endTime": "17:00"} for i in range(1, 6)
            ],
            "imageUrl": f"https://api.dicebear.com/7.x/notionists/svg?seed={doc['first_name']}"
        })
        
    pat_records = []
    for _, pat in patients.iterrows():
        pat_records.append({
            "id": pat['id'],
            "name": f"{pat['first_name']} {pat['last_name']}",
            "email": pat['email'],
            "phone": str(pat['contact_number']),
            "dob": str(pat['date_of_birth']),
            "insurance": pat['insurance_provider']
        })
        
    apt_records = []
    for _, apt in appointments.iterrows():
        status_map = {
            "Scheduled": "scheduled",
            "Completed": "completed",
            "No-show": "cancelled",
            "Cancelled": "cancelled"
        }
        
        # Get doctor name and spec
        d_id = apt['doctor_id']
        p_id = apt['patient_id']
        
        doc_row = doctors[doctors['doctor_id'] == d_id]
        d_name = f"Dr. {doc_row['first_name'].values[0]} {doc_row['last_name'].values[0]}" if len(doc_row) else "Unknown Doctor"
        d_spec = doc_row['specialization'].values[0] if len(doc_row) else "General"
        
        pat_row = patients[patients['patient_id'] == p_id]
        p_name = f"{pat_row['first_name'].values[0]} {pat_row['last_name'].values[0]}" if len(pat_row) else "Unknown Patient"
        
        time_str = str(apt['appointment_time'])[:-3] # HH:MM
        
        # approximate end time
        h, m = map(int, time_str.split(':'))
        m_new = m + 30
        h_new = h + (m_new // 60)
        m_new = m_new % 60
        end_time_str = f"{h_new:02d}:{m_new:02d}"
        
        apt_records.append({
            "id": apt['id'],
            "patientId": p_id,
            "patientName": p_name,
            "doctorId": d_id,
            "doctorName": d_name,
            "speciality": d_spec,
            "date": str(apt['appointment_date']),
            "startTime": time_str,
            "endTime": end_time_str,
            "status": status_map.get(apt['status'], 'scheduled'),
            "type": apt['reason_for_visit'],
            "createdAt": str(apt['appointment_date']) + "T00:00:00Z"
        })
        
    # Write to a Python file to act as our in-memory DB
    with open('data_store.py', 'w') as f:
        f.write("# This file is auto-generated from your CSV datasets\n\n")
        f.write(f"import datetime\n\n")
        f.write(f"DOCTORS = {json.dumps(docs_records, indent=4)}\n\n")
        f.write(f"PATIENTS = {json.dumps(pat_records, indent=4)}\n\n")
        f.write(f"APPOINTMENTS = {json.dumps(apt_records, indent=4)}\n\n")
        
    print("Exported data_store.py successfully.")

if __name__ == "__main__":
    train_noshow_model()
    export_json_store()
