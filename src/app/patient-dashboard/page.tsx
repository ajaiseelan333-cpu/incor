"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { DashboardLayout } from "@/components/DashboardLayout";
import { AppointmentCard } from "@/components/AppointmentCard";
import { CalendarWidget } from "@/components/CalendarWidget";
import { NotificationPanel } from "@/components/NotificationPanel";
import { StatCard } from "@/components/AnalyticsCharts";
import { DoctorListings } from "@/components/DoctorListings";
import { DoctorAvailabilityCalendar } from "@/components/DoctorAvailabilityCalendar";
import {
    useAppointmentStore,
    useNotificationStore,
    useWaitlistStore,
    useAuthStore,
} from "@/lib/store";
import { VoiceScheduler } from "@/components/VoiceScheduler";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
    Calendar,
    Clock,
    CheckCircle,
    Plus,
    Send,
    MessageCircle,
    Bot,
    User,
    Sparkles,
    ChevronRight,
    Search,
    Stethoscope,
    Activity,
} from "lucide-react";
import Link from "next/link";

export default function PatientDashboard() {
    const { user } = useAuthStore();
    const { appointments, cancelAppointment } = useAppointmentStore();
    const { notifications, markAsRead, markAllAsRead } = useNotificationStore();
    const { waitlist } = useWaitlistStore();
    const [activeView, setActiveView] = useState("overview");

    const patientId = user?.id || "pat-001";
    const myAppointments = appointments.filter((a) => a.patientId === patientId);
    const upcomingAppointments = myAppointments.filter(
        (a) => a.status === "scheduled"
    );
    const completedAppointments = myAppointments.filter(
        (a) => a.status === "completed"
    );
    const myWaitlist = waitlist.filter((w) => w.patientId === patientId);
    const appointmentDates = myAppointments.map((a) => a.date);

    const handleCancel = (id: string) => {
        cancelAppointment(id, "Cancelled by patient");
    };

    return (
        <DashboardLayout>
            <div className="max-w-[1400px] mx-auto p-4 md:p-8 lg:p-12 space-y-8">
                
                {/* Navigation Tabs */}
                <div className="glass-card rounded-2xl p-2 shadow-depth-2">
                    <div className="flex flex-wrap gap-2">
                        {[
                            { id: "overview", label: "Overview", icon: Activity },
                            { id: "doctors", label: "Find Doctors", icon: Stethoscope },
                            { id: "calendar", label: "Availability", icon: Calendar },
                            { id: "appointments", label: "Appointments", icon: Clock },
                        ].map((tab) => (
                            <Button
                                key={tab.id}
                                variant={activeView === tab.id ? "default" : "ghost"}
                                onClick={() => setActiveView(tab.id)}
                                className="rounded-xl flex items-center gap-2 px-6 py-3"
                            >
                                <tab.icon size={18} />
                                {tab.label}
                            </Button>
                        ))}
                    </div>
                </div>

                {/* Overview View */}
                {activeView === "overview" && (
                    <div className="space-y-8">
                        {/* Stats Section */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                            <div className="glass-card rounded-2xl p-8 shadow-depth-2 hover:shadow-depth-3 transition-all">
                                <div className="flex items-center justify-between mb-4">
                                    <Calendar className="text-primary" size={24} />
                                    <Badge className="bg-primary/10 text-primary border-none">Active</Badge>
                                </div>
                                <h3 className="text-4xl font-bold text-primary">{upcomingAppointments.length}</h3>
                                <p className="text-sm text-muted-foreground mt-2">Upcoming appointments</p>
                            </div>
                            <div className="glass-card rounded-2xl p-8 shadow-depth-2 hover:shadow-depth-3 transition-all">
                                <div className="flex items-center justify-between mb-4">
                                    <CheckCircle className="text-emerald-500" size={24} />
                                    <Badge className="bg-emerald-500/10 text-emerald-500 border-none">History</Badge>
                                </div>
                                <h3 className="text-4xl font-bold text-emerald-500">{completedAppointments.length}</h3>
                                <p className="text-sm text-muted-foreground mt-2">Completed visits</p>
                            </div>
                            <div className="glass-card rounded-2xl p-8 shadow-depth-2 hover:shadow-depth-3 transition-all">
                                <div className="flex items-center justify-between mb-4">
                                    <Clock className="text-amber-500" size={24} />
                                    <Badge className="bg-amber-500/10 text-amber-500 border-none">Queue</Badge>
                                </div>
                                <h3 className="text-4xl font-bold text-amber-500">{myWaitlist.length}</h3>
                                <p className="text-sm text-muted-foreground mt-2">Waitlist entries</p>
                            </div>
                        </div>

                        {/* Quick Actions */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="glass-card rounded-2xl p-8 shadow-depth-2">
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                                        <Stethoscope className="text-primary" size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold">Find a Doctor</h3>
                                        <p className="text-sm text-muted-foreground">Browse specialists</p>
                                    </div>
                                </div>
                                <Button 
                                    onClick={() => setActiveView("doctors")}
                                    className="w-full rounded-xl medical-gradient text-white hover:scale-105 transition-transform"
                                >
                                    Browse Doctors
                                </Button>
                            </div>
                            <div className="glass-card rounded-2xl p-8 shadow-depth-2">
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                                        <Calendar className="text-emerald-500" size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold">Book Appointment</h3>
                                        <p className="text-sm text-muted-foreground">Schedule a visit</p>
                                    </div>
                                </div>
                                <Button 
                                    onClick={() => setActiveView("calendar")}
                                    className="w-full rounded-xl bg-emerald-500 text-white hover:bg-emerald-600 transition-colors"
                                >
                                    Check Availability
                                </Button>
                            </div>
                        </div>

                        {/* Recent Appointments */}
                        <div className="space-y-6">
                            <div className="flex items-center justify-between">
                                <h2 className="text-2xl font-bold">Recent Appointments</h2>
                                <Button 
                                    variant="ghost" 
                                    onClick={() => setActiveView("appointments")}
                                    className="text-primary font-bold hover:bg-primary/5 gap-2"
                                >
                                    View All <ChevronRight size={16} />
                                </Button>
                            </div>

                            <div className="grid grid-cols-1 gap-6">
                                {upcomingAppointments.slice(0, 3).map((apt) => (
                                    <AppointmentCard
                                        key={apt.id}
                                        appointment={apt}
                                        className="border-none shadow-depth-2 hover:shadow-depth-3 rounded-2xl p-6"
                                        onCancel={handleCancel}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* Doctors View */}
                {activeView === "doctors" && (
                    <DoctorListings />
                )}

                {/* Calendar View */}
                {activeView === "calendar" && (
                    <DoctorAvailabilityCalendar 
                        doctorId="D001"
                        onSlotSelect={(date, time) => {
                            toast.success(`Selected slot: ${date} at ${time}`);
                        }}
                    />
                )}

                {/* Appointments View */}
                {activeView === "appointments" && (
                    <div className="space-y-6">
                        <div className="flex items-center justify-between">
                            <h2 className="text-2xl font-bold">All Appointments</h2>
                            <Link href="/appointment-booking">
                                <Button className="rounded-xl medical-gradient text-white">
                                    Book New
                                </Button>
                            </Link>
                        </div>

                        <div className="grid grid-cols-1 gap-6">
                            {myAppointments.length > 0 ? (
                                myAppointments.map((apt) => (
                                    <AppointmentCard
                                        key={apt.id}
                                        appointment={apt}
                                        className="border-none shadow-depth-2 hover:shadow-depth-3 rounded-2xl p-6"
                                        onCancel={handleCancel}
                                    />
                                ))
                            ) : (
                                <div className="rounded-2xl border-2 border-dashed border-border/40 p-16 text-center">
                                    <Calendar size={40} className="mx-auto text-muted-foreground/20 mb-4" />
                                    <h3 className="text-lg font-bold text-muted-foreground">No appointments yet</h3>
                                    <p className="text-sm text-muted-foreground/60 mt-2 mb-8 max-w-xs mx-auto">
                                        Start your health journey by booking your first consultation today.
                                    </p>
                                    <Button 
                                        onClick={() => setActiveView("doctors")}
                                        className="rounded-2xl medical-gradient text-white px-10 py-6 h-auto font-bold shadow-depth-3"
                                    >
                                        Find a Doctor
                                    </Button>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
}
