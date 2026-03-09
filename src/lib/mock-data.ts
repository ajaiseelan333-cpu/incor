import {
    Patient,
    Doctor,
    Appointment,
    WaitlistEntry,
    Message,
    SystemLog,
    Notification,
    AnalyticsData,
} from './types';

// ===== Doctors =====
export const mockDoctors: Doctor[] = [];

// ===== Patients =====
export const mockPatients: Patient[] = [];

// ===== Appointments =====
export const mockAppointments: Appointment[] = [];

// ===== Waitlist =====
export const mockWaitlist: WaitlistEntry[] = [];

// ===== Messages =====
export const mockMessages: Message[] = [];

// ===== System Logs =====
export const mockSystemLogs: SystemLog[] = [];

// ===== Notifications =====
export const mockNotifications: Notification[] = [];

// ===== Analytics =====
export const mockAnalytics: AnalyticsData = {
    appointmentSuccessRate: 0,
    cancellationRate: 0,
    waitlistFillRate: 0,
    totalAppointments: 0,
    totalCancellations: 0,
    totalWaitlistFilled: 0,
    weeklyTrend: [],
    specialityDistribution: [],
    hourlyDistribution: [],
};

// ===== Helper: Calculate Priority Scores =====
export function calculatePriorityScore(entry: WaitlistEntry): number {
    const now = new Date();
    const waitStart = new Date(entry.waitingSince);
    const waitingHours = (now.getTime() - waitStart.getTime()) / (1000 * 60 * 60);
    const normalizedWaitTime = Math.min(waitingHours / 72, 1) * 10; // normalize to 0-10 over 3 days
    const normalizedDistance = Math.max(0, 10 - entry.distance / 5); // closer = higher score

    const score =
        normalizedWaitTime * 0.5 +
        entry.urgency * 0.3 +
        normalizedDistance * 0.2;

    return Math.round(score * 100) / 100;
}

// Recalculate all waitlist scores
export function getWaitlistWithScores(): WaitlistEntry[] {
    return mockWaitlist
        .map((entry) => ({
            ...entry,
            priorityScore: calculatePriorityScore(entry),
        }))
        .sort((a, b) => b.priorityScore - a.priorityScore);
}
