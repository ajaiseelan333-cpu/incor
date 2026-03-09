from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel
from data_store import PATIENTS, DOCTORS
import jwt
from datetime import datetime, timedelta
import os
from dotenv import load_dotenv

load_dotenv()

SECRET_KEY = os.getenv("SECRET_KEY", "clinic-ai-booking-secure-key")
ALGORITHM = os.getenv("ALGORITHM", "HS256")
ACCESS_TOKEN_EXPIRE_MINUTES = int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", 60))

router = APIRouter()

class LoginRequest(BaseModel):
    email: str
    password: str
    role: str

def create_access_token(data: dict):
    to_encode = data.copy()
    expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

@router.post("/")
async def login(payload: LoginRequest):
    user_data = None
    
    if payload.role == 'patient':
        user = next((p for p in PATIENTS if p['email'] == payload.email), None)
        if user:
            user_data = {
                "id": user['id'],
                "name": user['name'],
                "email": user['email'],
                "role": "patient"
            }
    elif payload.role == 'doctor':
        user = next((d for d in DOCTORS if d.get('email') == payload.email), None)
        if user:
            user_data = {
                "id": user['id'],
                "name": user['name'],
                "email": user.get('email', payload.email),
                "role": "doctor"
            }
            
    if user_data:
        token = create_access_token(user_data)
        return {
            "access_token": token,
            "token_type": "bearer",
            "user": user_data
        }
            
    raise HTTPException(status_code=401, detail="Invalid email or role")
