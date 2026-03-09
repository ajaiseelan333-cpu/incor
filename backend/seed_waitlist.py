import asyncio
import datetime
from database import waitlist_collection

MOCK_WAITLIST = [
    {
        "id": "pat-001",
        "name": "Alex Johnson",
        "phone": "+1234567890",
        "speciality": "General",
        "date_requested": "2026-03-10",
        "joinedAt": (datetime.datetime.utcnow() - datetime.timedelta(days=2)).isoformat(),
        "distance_km": 5.2,
        "urgency": "medium",
        "status": "waiting"
    },
    {
        "id": "pat-002",
        "name": "Sarah Smith",
        "phone": "+1987654321",
        "speciality": "General",
        "date_requested": "2026-03-10",
        "joinedAt": (datetime.datetime.utcnow() - datetime.timedelta(days=5)).isoformat(),
        "distance_km": 15.0,
        "urgency": "high",
        "status": "waiting"
    },
    {
        "id": "pat-003",
        "name": "Michael Brown",
        "phone": "+1122334455",
        "speciality": "General",
        "date_requested": "2026-03-10",
        "joinedAt": (datetime.datetime.utcnow() - datetime.timedelta(days=1)).isoformat(),
        "distance_km": 2.1,
        "urgency": "low",
        "status": "waiting"
    },
    {
        "id": "pat-004",
        "name": "Emily Davis",
        "phone": "+1555666777",
        "speciality": "General",
        "date_requested": "2026-03-10",
        "joinedAt": (datetime.datetime.utcnow() - datetime.timedelta(days=10)).isoformat(),
        "distance_km": 50.0,
        "urgency": "low",
        "status": "waiting"
    }
]

async def seed_waitlist():
    await waitlist_collection.delete_many({})
    await waitlist_collection.insert_many(MOCK_WAITLIST)
    print(f"Seeded {len(MOCK_WAITLIST)} waitlist entries.")

if __name__ == "__main__":
    asyncio.run(seed_waitlist())
