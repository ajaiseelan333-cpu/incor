import { create } from 'zustand';
import {
    AuthUser,
    Appointment,
    WaitlistEntry,
    Message,
    Notification,
    Doctor,
    SystemLog,
} from './types';
import {
    mockAppointments,
    mockWaitlist,
    mockMessages,
    mockNotifications,
    mockDoctors,
    mockSystemLogs,
    getWaitlistWithScores,
} from './mock-data';

// ===== Auth Store =====
interface AuthState {
    user: AuthUser | null;
    token: string | null;
    isAuthenticated: boolean;
    login: (email: string, password: string, role: 'patient' | 'doctor') => Promise<boolean>;
    logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
    user: null,
    token: typeof window !== 'undefined' ? localStorage.getItem('clinic_token') : null,
    isAuthenticated: false,
    login: async (email: string, password: string, role: 'patient' | 'doctor') => {
        try {
            const res = await fetch("http://localhost:8000/api/auth", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password, role }),
            });

            if (res.ok) {
                const data = await res.json();
                set({ user: data.user, token: data.access_token, isAuthenticated: true });
                localStorage.setItem('clinic_token', data.access_token);
                return true;
            }
            return false;
        } catch (error) {
            console.error("Login failed:", error);
            return false;
        }
    },
    logout: () => {
        localStorage.removeItem('clinic_token');
        set({ user: null, token: null, isAuthenticated: false });
    },
}));

// ===== Appointments Store =====
interface AppointmentState {
    appointments: Appointment[];
    selectedDate: string;
    setSelectedDate: (date: string) => void;
    setAppointments: (appointments: Appointment[]) => void;
    addAppointment: (appointment: Appointment) => void;
    cancelAppointment: (id: string, reason: string) => void;
    getPatientAppointments: (patientId: string) => Appointment[];
    getDoctorAppointments: (doctorId: string, date?: string) => Appointment[];
}

export const useAppointmentStore = create<AppointmentState>((set, get) => ({
    appointments: [],
    setAppointments: (appointments: Appointment[]) => set({ appointments }),
    selectedDate: new Date().toISOString().split('T')[0],
    setSelectedDate: (date: string) => set({ selectedDate: date }),
    addAppointment: (appointment: Appointment) =>
        set((state) => ({ appointments: [...state.appointments, appointment] })),
    cancelAppointment: (id: string, reason: string) =>
        set((state) => ({
            appointments: state.appointments.map((apt) =>
                apt.id === id
                    ? {
                        ...apt,
                        status: 'cancelled' as const,
                        cancelledAt: new Date().toISOString(),
                        cancelReason: reason,
                    }
                    : apt
            ),
        })),
    getPatientAppointments: (patientId: string) =>
        get().appointments.filter((apt) => apt.patientId === patientId),
    getDoctorAppointments: (doctorId: string, date?: string) =>
        get().appointments.filter(
            (apt) => apt.doctorId === doctorId && (!date || apt.date === date)
        ),
}));

// ===== Waitlist Store =====
interface WaitlistState {
    waitlist: WaitlistEntry[];
    refreshScores: () => void;
    setWaitlist: (waitlist: WaitlistEntry[]) => void;
    addToWaitlist: (entry: WaitlistEntry) => void;
    updateStatus: (id: string, status: WaitlistEntry['status']) => void;
    getTopCandidates: (doctorId: string, count?: number) => WaitlistEntry[];
}

export const useWaitlistStore = create<WaitlistState>((set, get) => ({
    waitlist: [],
    setWaitlist: (waitlist: WaitlistEntry[]) => set({ waitlist }),
    refreshScores: () => set({ waitlist: getWaitlistWithScores() }),
    addToWaitlist: (entry: WaitlistEntry) =>
        set((state) => ({ waitlist: [...state.waitlist, entry] })),
    updateStatus: (id: string, status: WaitlistEntry['status']) =>
        set((state) => ({
            waitlist: state.waitlist.map((w) => (w.id === id ? { ...w, status } : w)),
        })),
    getTopCandidates: (doctorId: string, count = 3) =>
        get()
            .waitlist.filter((w) => w.doctorId === doctorId && w.status === 'waiting')
            .sort((a, b) => b.priorityScore - a.priorityScore)
            .slice(0, count),
}));

// ===== Messages Store =====
interface MessageState {
    messages: Message[];
    addMessage: (message: Message) => void;
    setMessages: (messages: Message[]) => void;
}

export const useMessageStore = create<MessageState>((set) => ({
    messages: [],
    setMessages: (messages: Message[]) => set({ messages }),
    addMessage: (message: Message) =>
        set((state) => ({ messages: [...state.messages, message] })),
}));

// ===== Notifications Store =====
interface NotificationState {
    notifications: Notification[];
    unreadCount: number;
    markAsRead: (id: string) => void;
    markAllAsRead: () => void;
    addNotification: (notification: Notification) => void;
    setNotifications: (notifications: Notification[]) => void;
}

export const useNotificationStore = create<NotificationState>((set, get) => ({
    notifications: [],
    unreadCount: 0,
    setNotifications: (notifications: Notification[]) => set({ notifications, unreadCount: notifications.filter(n => !n.read).length }),
    markAsRead: (id: string) =>
        set((state) => {
            const updated = state.notifications.map((n) =>
                n.id === id ? { ...n, read: true } : n
            );
            return {
                notifications: updated,
                unreadCount: updated.filter((n) => !n.read).length,
            };
        }),
    markAllAsRead: () =>
        set((state) => ({
            notifications: state.notifications.map((n) => ({ ...n, read: true })),
            unreadCount: 0,
        })),
    addNotification: (notification: Notification) =>
        set((state) => ({
            notifications: [notification, ...state.notifications],
            unreadCount: get().unreadCount + 1,
        })),
}));

// ===== Doctors Store =====
interface DoctorState {
    doctors: Doctor[];
    selectedDoctor: Doctor | null;
    setSelectedDoctor: (doctor: Doctor | null) => void;
    getDoctorsBySpeciality: (speciality: string) => Doctor[];
    setDoctors: (doctors: Doctor[]) => void;
}

export const useDoctorStore = create<DoctorState>((set, get) => ({
    doctors: [],
    setDoctors: (doctors: Doctor[]) => set({ doctors }),
    selectedDoctor: null,
    setSelectedDoctor: (doctor: Doctor | null) => set({ selectedDoctor: doctor }),
    getDoctorsBySpeciality: (speciality: string) =>
        get().doctors.filter((d) => d.speciality === speciality),
}));

// ===== System Logs Store =====
interface LogState {
    logs: SystemLog[];
    addLog: (log: SystemLog) => void;
    setLogs: (logs: SystemLog[]) => void;
}

export const useLogStore = create<LogState>((set) => ({
    logs: [],
    setLogs: (logs: SystemLog[]) => set({ logs }),
    addLog: (log: SystemLog) =>
        set((state) => ({ logs: [log, ...state.logs] })),
}));


interface AppInitState {
    isInitialized: boolean;
    setInitialized: (initialized: boolean) => void;
}

export const useAppInitStore = create<AppInitState>((set) => ({
    isInitialized: false,
    setInitialized: (initialized: boolean) => set({ isInitialized: initialized }),
}));
