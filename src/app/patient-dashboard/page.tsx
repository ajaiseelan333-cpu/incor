"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { DashboardLayout } from "@/components/DashboardLayout";
import { AppointmentCard } from "@/components/AppointmentCard";
import { CalendarWidget } from "@/components/CalendarWidget";
import { NotificationPanel } from "@/components/NotificationPanel";
import { StatCard } from "@/components/AnalyticsCharts";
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
} from "lucide-react";
import Link from "next/link";

export default function PatientDashboard() {
    const { user } = useAuthStore();
    const { appointments, cancelAppointment } = useAppointmentStore();
    const { notifications, markAsRead, markAllAsRead } = useNotificationStore();
    const { waitlist } = useWaitlistStore();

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
            <div className="max-w-[1400px] mx-auto p-4 md:p-8 lg:p-12 space-y-12">

                {/* Editorial Header */}
                <div className="relative group">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="relative rounded-[3rem] overflow-hidden shadow-depth-4 bg-white/40 p-3 border border-white/60"
                    >
                        <div className="relative h-[400px] w-full rounded-[2.5rem] overflow-hidden">
                            <img
                                src="/clinic_hero.png"
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-105"
                                alt="Clinic"
                            />
                            <div className="absolute inset-0 bg-gradient-to-r from-[#fdfcfb] via-[#fdfcfb]/60 to-transparent flex items-center px-10 md:px-20">
                                <div className="max-w-2xl">
                                    <div className="flex items-center gap-3 mb-6">
                                        <Badge className="bg-primary text-white border-none text-[10px] px-4 py-1.5 rounded-full uppercase tracking-widest font-black">
                                            Premium Healthcare
                                        </Badge>
                                        <div className="flex -space-x-3">
                                            {[1, 2, 3].map(i => (
                                                <div key={i} className="h-8 w-8 rounded-full border-2 border-white bg-muted overflow-hidden">
                                                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=Doc${i}`} alt="doc" />
                                                </div>
                                            ))}
                                            <div className="h-8 w-8 rounded-full border-2 border-white bg-primary/10 flex items-center justify-center text-[10px] font-black text-primary">
                                                50+
                                            </div>
                                        </div>
                                    </div>
                                    <h1 className="text-5xl md:text-7xl font-black text-foreground tracking-tighter leading-[0.95] mb-8">
                                        Your health, <br />
                                        <span className="text-primary italic font-serif">Perfectly Orchestrated.</span>
                                    </h1>
                                    <p className="text-muted-foreground/80 text-xl font-medium max-w-lg leading-relaxed">
                                        Welcome, <span className="text-primary font-black underline decoration-primary/20 underline-offset-4">{user?.name || "Patient"}</span>. We've optimized your schedule for maximum recovery and comfort.
                                    </p>
                                    <div className="flex gap-4 mt-10">
                                        <Link href="/appointment-booking">
                                            <Button className="rounded-2xl bg-foreground text-background px-8 py-7 h-auto font-black shadow-depth-3 hover:scale-105 transition-transform">
                                                Secure A Slot
                                            </Button>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Grid Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

                    {/* Left/Main Column */}
                    <div className="lg:col-span-8 space-y-12">

                        {/* Stats Section */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                            <div className="glass-card rounded-[2rem] p-8 shadow-depth-2 hover:shadow-depth-3 transition-all">
                                <p className="text-xs uppercase tracking-widest text-muted-foreground font-bold mb-2">Upcoming</p>
                                <h3 className="text-4xl font-bold text-primary">{upcomingAppointments.length}</h3>
                                <p className="text-xs text-muted-foreground mt-2">Scheduled visits</p>
                            </div>
                            <div className="glass-card rounded-[2rem] p-8 shadow-depth-2 hover:shadow-depth-3 transition-all">
                                <p className="text-xs uppercase tracking-widest text-muted-foreground font-bold mb-2">Completed</p>
                                <h3 className="text-4xl font-bold text-emerald-500">{completedAppointments.length}</h3>
                                <p className="text-xs text-muted-foreground mt-2">Past history</p>
                            </div>
                            <div className="glass-card rounded-[2rem] p-8 shadow-depth-2 hover:shadow-depth-3 transition-all">
                                <p className="text-xs uppercase tracking-widest text-muted-foreground font-bold mb-2">Waitlist</p>
                                <h3 className="text-4xl font-bold text-amber-500">{myWaitlist.length}</h3>
                                <p className="text-xs text-muted-foreground mt-2">Queue status</p>
                            </div>
                        </div>

                        {/* Appointments Feed */}
                        <div className="space-y-6">
                            <div className="flex items-center justify-between">
                                <h2 className="text-2xl font-bold tracking-tight">Your Schedule</h2>
                                <Link href="/appointment-booking">
                                    <Button variant="ghost" className="text-primary font-bold hover:bg-primary/5 gap-2">
                                        Book New <ChevronRight size={16} />
                                    </Button>
                                </Link>
                            </div>

                            <div className="grid grid-cols-1 gap-6">
                                {upcomingAppointments.length > 0 ? (
                                    upcomingAppointments.map((apt) => (
                                        <AppointmentCard
                                            key={apt.id}
                                            appointment={apt}
                                            className="border-none shadow-depth-2 hover:shadow-depth-3 rounded-[2rem] p-6"
                                            onCancel={handleCancel}
                                        />
                                    ))
                                ) : (
                                    <div className="rounded-[2.5rem] border-2 border-dashed border-border/40 p-16 text-center">
                                        <Calendar size={40} className="mx-auto text-muted-foreground/20 mb-4" />
                                        <h3 className="text-lg font-bold text-muted-foreground">No appointments yet</h3>
                                        <p className="text-sm text-muted-foreground/60 mt-2 mb-8 max-w-xs mx-auto">
                                            Start your health journey by booking your first consultation today.
                                        </p>
                                        <Link href="/appointment-booking">
                                            <Button className="rounded-2xl medical-gradient text-white px-10 py-6 h-auto font-bold shadow-depth-3">
                                                Find a Doctor
                                            </Button>
                                        </Link>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Sidebar Column */}
                    <div className="lg:col-span-4 space-y-10">

                        {/* Voice & AI Card */}
                        <VoiceScheduler onScheduleSuccess={() => toast.success("Scheduled successfully!")} />

                        {/* Specialist Spotlight */}
                        <div className="relative group rounded-[2.5rem] glass-card overflow-hidden shadow-depth-3 transition-all hover:shadow-depth-4">
                            <div className="absolute top-4 right-4 z-10">
                                <Badge className="bg-white/90 backdrop-blur-md text-primary font-bold border-none">
                                    Top Rated
                                </Badge>
                            </div>
                            <img
                                src="/professional_doctor.png"
                                className="w-full h-64 object-cover transition-transform duration-1000 group-hover:scale-105"
                                alt="Professional Doctor"
                            />
                            <div className="p-8">
                                <h3 className="text-xl font-bold">Expert Consultations</h3>
                                <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                                    Our AI-matched specialists are here to provide world-class medical guidance.
                                </p>
                                <Button className="w-full mt-6 rounded-2xl py-6 h-auto border-primary/20 text-primary bg-primary/5 hover:bg-primary/10 transition-all font-bold">
                                    Meet Our Team
                                </Button>
                            </div>
                        </div>

                        {/* Notifications & Calendar */}
                        <div className="space-y-6">
                            <CalendarWidget
                                appointmentDates={appointmentDates}
                                onDateSelect={() => { }}
                            />
                            <div className="glass-card rounded-[2.5rem] p-8 shadow-depth-2">
                                <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                                    <MessageCircle size={18} className="text-primary" />
                                    Updates
                                </h3>
                                <NotificationPanel
                                    notifications={notifications}
                                    onMarkRead={markAsRead}
                                    onMarkAllRead={markAllAsRead}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
