// ===== Core Types =====

export interface Patient {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  medicalHistory?: string[];
  createdAt: string;
}

export interface Doctor {
  id: string;
  name: string;
  email: string;
  speciality: string;
  avatar?: string;
  phone: string;
  experience: number; // years
  rating: number;
  consultationFee: number;
  availability: DoctorAvailability[];
  calendarId?: string; // Google Calendar ID
}

export interface DoctorAvailability {
  dayOfWeek: number; // 0-6
  startTime: string; // HH:mm
  endTime: string; // HH:mm
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  speciality: string;
  date: string;
  startTime: string;
  endTime: string;
  status: 'scheduled' | 'completed' | 'cancelled' | 'no-show' | 'in-progress';
  type: 'consultation' | 'follow-up' | 'emergency' | 'routine';
  notes?: string;
  createdAt: string;
  cancelledAt?: string;
  cancelReason?: string;
}

export interface WaitlistEntry {
  id: string;
  patientId: string;
  patientName: string;
  patientPhone: string;
  doctorId: string;
  doctorName: string;
  speciality: string;
  preferredDate: string;
  preferredTimeSlot: 'morning' | 'afternoon' | 'evening' | 'any';
  urgency: number; // 1-10
  distance: number; // km
  waitingSince: string;
  priorityScore: number;
  status: 'waiting' | 'notified' | 'confirmed' | 'expired';
  notifiedAt?: string;
  confirmedAt?: string;
}

export interface TimeSlot {
  time: string;
  available: boolean;
  appointmentId?: string;
}

export interface Message {
  id: string;
  patientId: string;
  patientName: string;
  type: 'whatsapp' | 'sms' | 'email';
  content: string;
  status: 'sent' | 'delivered' | 'read' | 'failed';
  direction: 'inbound' | 'outbound';
  timestamp: string;
  relatedAppointmentId?: string;
}

export interface SystemLog {
  id: string;
  type: 'cancellation' | 'booking' | 'waitlist' | 'notification' | 'system' | 'automation';
  message: string;
  severity: 'info' | 'warning' | 'error' | 'success';
  timestamp: string;
  metadata?: Record<string, string>;
}

export interface AnalyticsData {
  appointmentSuccessRate: number;
  cancellationRate: number;
  waitlistFillRate: number;
  totalAppointments: number;
  totalCancellations: number;
  totalWaitlistFilled: number;
  weeklyTrend: WeeklyDataPoint[];
  specialityDistribution: SpecialityData[];
  hourlyDistribution: HourlyData[];
}

export interface WeeklyDataPoint {
  day: string;
  appointments: number;
  cancellations: number;
  waitlistFilled: number;
}

export interface SpecialityData {
  speciality: string;
  count: number;
  percentage: number;
}

export interface HourlyData {
  hour: string;
  count: number;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  timestamp: string;
  actionUrl?: string;
}

// AI Parsing Types
export interface ParsedBookingIntent {
  patientName?: string;
  speciality?: string;
  doctorName?: string;
  preferredDate?: string;
  preferredTime?: string;
  urgency?: 'low' | 'medium' | 'high';
  rawInput: string;
  confidence: number;
}

export type UserRole = 'patient' | 'doctor' | 'admin';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}
