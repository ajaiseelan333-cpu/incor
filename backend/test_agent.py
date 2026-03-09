import asyncio
from services.agent import appointment_agent
from database import appointments_collection

async def test_agent_workflow():
    print("=== Testing Waitlist Agent Workflow ===")
    
    # 1. Simulate Cancellation Event
    print("\n[Step 1] Firing Cancellation Trigger...")
    outreach = await appointment_agent.handle_cancellation_workflow(
        appointment_id="A003",
        doctor_id="D001",
        slot_date="2026-03-12",
        slot_time="10:00",
        reason="Patient requested cancellation."
    )
    
    if outreach:
        print(f"\n[Success] Dispatched notifications to: {outreach}")
    else:
        print("\n[Warning] No waitlist candidates found (or waitlist is empty).")

    # 2. Simulate Patient Reply (YES)
    print("\n[Step 2] Simulating Patient Reply 'YES'...")
    reply_text = "YES"
    if "yes" in reply_text.lower():
        # First-come-first-serve test
        candidate = outreach[0] if outreach else "pat-002"
        await appointment_agent.book_appointment(candidate, "SLOT_XYZ")
        print(f"[Success] First to reply 'YES' secured the slot. Slot confirmed for {candidate}.")

    print("\n=== Test Complete ===")

if __name__ == "__main__":
    asyncio.run(test_agent_workflow())
