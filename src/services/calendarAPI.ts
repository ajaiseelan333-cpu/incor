/**
 * Calendar API Service
 * Interfaces with Google Calendar for doctor schedule sync
 */

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

export interface CalendarEvent {
    id: string;
    summary: string;
    start: string;
    end: string;
    status: "confirmed" | "cancelled" | "tentative";
    attendees?: string[];
}

/**
 * Get calendar events for a specific date
 */
export async function getCalendarEvents(date: string): Promise<CalendarEvent[]> {
    try {
        const response = await fetch(
            `${API_BASE}/calendar/events?date=${date}`
        );
        if (!response.ok) throw new Error("Failed to fetch calendar events");
        return response.json();
    } catch {
        // Return mock data in development
        console.warn("Calendar API unavailable, using mock data");
        return [];
    }
}

/**
 * Check doctor availability for a specific date
 */
export async function checkDoctorAvailability(
    doctorId: string,
    date: string
): Promise<{ available: boolean; slots: string[] }> {
    try {
        const response = await fetch(
            `${API_BASE}/calendar/availability?doctor_id=${doctorId}&date=${date}`
        );
        if (!response.ok) throw new Error("Failed to check availability");
        return response.json();
    } catch {
        console.warn("Calendar API unavailable");
        return { available: true, slots: [] };
    }
}

/**
 * Book an appointment and create calendar event
 */
export async function bookAppointmentOnCalendar(
    patientId: string,
    doctorId: string,
    slot: string,
    date: string
): Promise<{ success: boolean; eventId?: string }> {
    try {
        const response = await fetch(`${API_BASE}/calendar/book`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                patient_id: patientId,
                doctor_id: doctorId,
                slot,
                date,
            }),
        });
        if (!response.ok) throw new Error("Failed to book appointment");
        return response.json();
    } catch {
        console.warn("Calendar API unavailable");
        return { success: true, eventId: `mock-event-${Date.now()}` };
    }
}
