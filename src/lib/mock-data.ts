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
export const mockDoctors: Doctor[] = [
    {
        id: "D001",
        name: "Dr. David Taylor",
        email: "david.taylor@medflow.com",
        phone: "+1 (555) 123-4567",
        speciality: "Dermatology",
        rating: 4.8,
        experience: 17,
        consultationFee: 150,
        availability: [
            { dayOfWeek: 1, startTime: "09:00", endTime: "17:00" },
            { dayOfWeek: 2, startTime: "09:00", endTime: "17:00" },
            { dayOfWeek: 3, startTime: "09:00", endTime: "17:00" },
            { dayOfWeek: 4, startTime: "09:00", endTime: "17:00" },
            { dayOfWeek: 5, startTime: "09:00", endTime: "17:00" }
        ],
        avatar: "https://api.dicebear.com/7.x/notionists/svg?seed=David"
    },
    {
        id: "D002",
        name: "Dr. Jane Davis",
        email: "jane.davis@medflow.com",
        phone: "+1 (555) 234-5678",
        speciality: "Pediatrics",
        rating: 4.8,
        experience: 24,
        consultationFee: 150,
        availability: [
            { dayOfWeek: 1, startTime: "09:00", endTime: "17:00" },
            { dayOfWeek: 2, startTime: "09:00", endTime: "17:00" },
            { dayOfWeek: 3, startTime: "09:00", endTime: "17:00" },
            { dayOfWeek: 4, startTime: "09:00", endTime: "17:00" },
            { dayOfWeek: 5, startTime: "09:00", endTime: "17:00" }
        ],
        avatar: "https://api.dicebear.com/7.x/notionists/svg?seed=Jane"
    },
    {
        id: "D003",
        name: "Dr. Jane Smith",
        email: "jane.smith@medflow.com",
        phone: "+1 (555) 345-6789",
        speciality: "Pediatrics",
        rating: 4.8,
        experience: 19,
        consultationFee: 150,
        availability: [
            { dayOfWeek: 1, startTime: "09:00", endTime: "17:00" },
            { dayOfWeek: 2, startTime: "09:00", endTime: "17:00" },
            { dayOfWeek: 3, startTime: "09:00", endTime: "17:00" },
            { dayOfWeek: 4, startTime: "09:00", endTime: "17:00" },
            { dayOfWeek: 5, startTime: "09:00", endTime: "17:00" }
        ],
        avatar: "https://api.dicebear.com/7.x/notionists/svg?seed=Jane2"
    },
    {
        id: "D004",
        name: "Dr. David Jones",
        email: "david.jones@medflow.com",
        phone: "+1 (555) 456-7890",
        speciality: "Cardiology",
        rating: 4.9,
        experience: 22,
        consultationFee: 200,
        availability: [
            { dayOfWeek: 1, startTime: "09:00", endTime: "17:00" },
            { dayOfWeek: 2, startTime: "09:00", endTime: "17:00" },
            { dayOfWeek: 3, startTime: "09:00", endTime: "17:00" },
            { dayOfWeek: 4, startTime: "09:00", endTime: "17:00" },
            { dayOfWeek: 5, startTime: "09:00", endTime: "17:00" }
        ],
        avatar: "https://api.dicebear.com/7.x/notionists/svg?seed=David2"
    },
    {
        id: "D005",
        name: "Dr. Sarah Taylor",
        email: "sarah.taylor@medflow.com",
        phone: "+1 (555) 567-8901",
        speciality: "Dermatology",
        rating: 4.6,
        experience: 15,
        consultationFee: 150,
        availability: [
            { dayOfWeek: 1, startTime: "09:00", endTime: "17:00" },
            { dayOfWeek: 2, startTime: "09:00", endTime: "17:00" },
            { dayOfWeek: 3, startTime: "09:00", endTime: "17:00" },
            { dayOfWeek: 4, startTime: "09:00", endTime: "17:00" },
            { dayOfWeek: 5, startTime: "09:00", endTime: "17:00" }
        ],
        avatar: "https://api.dicebear.com/7.x/notionists/svg?seed=Sarah"
    }
];

// ===== Patients =====
export const mockPatients: Patient[] = [];

// ===== Appointments =====
export const mockAppointments: Appointment[] = [
    {
        id: "apt-001",
        patientId: "pat-001",
        patientName: "John Anderson",
        doctorId: "D001",
        doctorName: "Dr. David Taylor",
        speciality: "Dermatology",
        date: "2024-01-15",
        startTime: "10:00",
        endTime: "10:30",
        status: "scheduled",
        type: "consultation",
        createdAt: "2024-01-10T10:00:00Z"
    },
    {
        id: "apt-002",
        patientId: "pat-001",
        patientName: "John Anderson",
        doctorId: "D002",
        doctorName: "Dr. Jane Davis",
        speciality: "Pediatrics",
        date: "2024-01-20",
        startTime: "14:00",
        endTime: "14:30",
        status: "completed",
        type: "follow-up",
        createdAt: "2024-01-15T10:00:00Z"
    }
];

// ===== Waitlist =====
export const mockWaitlist: WaitlistEntry[] = [
    {
        id: "wait-001",
        patientId: "pat-001",
        patientName: "John Anderson",
        patientPhone: "+1 (555) 123-4567",
        doctorId: "D001",
        doctorName: "Dr. David Taylor",
        speciality: "Dermatology",
        preferredDate: "2024-01-25",
        preferredTimeSlot: "morning",
        urgency: 7,
        distance: 5,
        waitingSince: "2024-01-15T10:00:00Z",
        priorityScore: 8.5,
        status: "waiting"
    },
    {
        id: "wait-002",
        patientId: "pat-002",
        patientName: "Emily Smith",
        patientPhone: "+1 (555) 234-5678",
        doctorId: "D002",
        doctorName: "Dr. Jane Davis",
        speciality: "Pediatrics",
        preferredDate: "2024-01-26",
        preferredTimeSlot: "afternoon",
        urgency: 5,
        distance: 10,
        waitingSince: "2024-01-14T14:30:00Z",
        priorityScore: 6.2,
        status: "waiting"
    }
];

// ===== Messages =====
export const mockMessages: Message[] = [];

// ===== System Logs =====
export const mockSystemLogs: SystemLog[] = [];

// ===== Notifications =====
export const mockNotifications: Notification[] = [
    {
        id: "notif-001",
        title: "Appointment Reminder",
        message: "You have an appointment with Dr. David Taylor tomorrow at 10:00 AM",
        type: "info",
        read: false,
        createdAt: "2024-01-14T09:00:00Z"
    },
    {
        id: "notif-002",
        title: "Lab Results Available",
        message: "Your recent lab results are now available to view",
        type: "success",
        read: false,
        createdAt: "2024-01-13T14:30:00Z"
    },
    {
        id: "notif-003",
        title: "Payment Confirmation",
        message: "Payment for your consultation on Jan 20 has been processed",
        type: "success",
        read: true,
        createdAt: "2024-01-12T16:45:00Z"
    }
];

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
