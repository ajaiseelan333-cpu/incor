import asyncio
from database import patients_collection, doctors_collection, appointments_collection
from data_store import PATIENTS, DOCTORS, APPOINTMENTS

async def seed():
    # Clear existing
    await patients_collection.delete_many({})
    await doctors_collection.delete_many({})
    await appointments_collection.delete_many({})
    
    # Seed Patients
    if PATIENTS:
        await patients_collection.insert_many(PATIENTS)
        print(f"Seeded {len(PATIENTS)} patients")
        
    # Seed Doctors
    if DOCTORS:
        await doctors_collection.insert_many(DOCTORS)
        print(f"Seeded {len(DOCTORS)} doctors")
        
    # Seed Appointments
    if APPOINTMENTS:
        # Convert some fields if necessary (like ensuring IDs are strings)
        await appointments_collection.insert_many(APPOINTMENTS)
        print(f"Seeded {len(APPOINTMENTS)} appointments")

if __name__ == "__main__":
    asyncio.run(seed())
