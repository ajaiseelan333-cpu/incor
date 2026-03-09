/**
 * Waitlist API Service
 * Handles waitlist operations and priority scoring
 */

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

export interface WaitlistJoinPayload {
    patient_id: string;
    doctor_id: string;
    preferred_date: string;
    preferred_time_slot: "morning" | "afternoon" | "evening" | "any";
    urgency: number;
    distance: number;
}

export async function joinWaitlist(payload: WaitlistJoinPayload) {
    try {
        const response = await fetch(`${API_BASE}/waitlist/join`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
        });
        if (!response.ok) throw new Error("Failed to join waitlist");
        return response.json();
    } catch {
        console.warn("Waitlist API unavailable");
        return { success: true, id: `wl-${Date.now()}` };
    }
}

export async function getTopWaitlistCandidates(
    doctorId: string,
    date: string,
    limit: number = 3
) {
    try {
        const response = await fetch(
            `${API_BASE}/waitlist/top-candidates?doctor_id=${doctorId}&date=${date}&limit=${limit}`
        );
        if (!response.ok) throw new Error("Failed to get candidates");
        return response.json();
    } catch {
        console.warn("Waitlist API unavailable");
        return [];
    }
}

export async function triggerWaitlistAutomation(
    appointmentId: string,
    doctorId: string,
    slot: string
) {
    try {
        const response = await fetch(`${API_BASE}/webhooks/n8n/cancellation`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                appointment_id: appointmentId,
                doctor_id: doctorId,
                cancelled_slot: slot,
                timestamp: new Date().toISOString(),
            }),
        });
        if (!response.ok) throw new Error("Failed to trigger automation");
        return response.json();
    } catch {
        console.warn("Waitlist API unavailable");
        return { success: true };
    }
}
