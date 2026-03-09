"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { DashboardLayout } from "@/components/DashboardLayout";
import { AppointmentCard } from "@/components/AppointmentCard";
import { CalendarWidget } from "@/components/CalendarWidget";
import { WaitlistTable } from "@/components/WaitlistTable";
import { StatCard } from "@/components/AnalyticsCharts";
import {
    useAppointmentStore,
    useWaitlistStore,
    useAuthStore,
    useDoctorStore,
} from "@/lib/store";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Calendar,
    Clock,
    Users,
    AlertTriangle,
    CheckCircle,
    XCircle,
    User,
    ChevronRight,
    Wifi,
    ArrowRight,
} from "lucide-react";

export default function DoctorDashboard() {
    const { user } = useAuthStore();
    const { appointments } = useAppointmentStore();
    const { waitlist } = useWaitlistStore();
    const { doctors } = useDoctorStore();

    const doctorId = user?.id || "doc-001";
    const doctor = doctors.find((d) => d.id === doctorId);
    const todayStr = "2026-03-10";

    const todayAppointments = appointments
        .filter((a) => a.doctorId === doctorId && a.date === todayStr)
        .sort((a, b) => a.startTime.localeCompare(b.startTime));

    const scheduledToday = todayAppointments.filter(
        (a) => a.status === "scheduled"
    );
    const cancelledToday = todayAppointments.filter(
        (a) => a.status === "cancelled"
    );

    const myWaitlist = waitlist.filter((w) => w.doctorId === doctorId);
    const allAppointments = appointments.filter((a) => a.doctorId === doctorId);
    const appointmentDates = allAppointments.map((a) => a.date);

    // Expanded patient
    const [expandedPatient, setExpandedPatient] = useState<string | null>(null);

    return (
        <DashboardLayout>
            <div className="p-4 md:p-6 space-y-6">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"
                >
                    <div>
                        <h1 className="text-2xl font-bold text-foreground">
                            Good morning, {doctor?.name || "Doctor"} 🩺
                        </h1>
                        <p className="text-sm text-muted-foreground mt-1">
                            You have{" "}
                            <span className="font-semibold text-foreground">
                                {scheduledToday.length} appointments
                            </span>{" "}
                            today and{" "}
                            <span className="font-semibold text-amber-600">
                                {myWaitlist.filter((w) => w.status === "waiting").length} patients
                                waiting
                            </span>
                        </p>
                    </div>
                    <div className="flex items-center gap-2">
                        <Badge variant="outline" className="gap-1.5 py-1.5 px-3 bg-emerald-50 text-emerald-700 border-emerald-200">
                            <Wifi size={12} />
                            Google Calendar Synced
                        </Badge>
                    </div>
                </motion.div>

                {/* Stats */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <StatCard
                        title="Today's Schedule"
                        value={scheduledToday.length}
                        subtitle="Active appointments"
                        icon={<Calendar size={20} className="text-primary" />}
                        trend={{ value: 12, positive: true }}
                    />
                    <StatCard
                        title="Patients Today"
                        value={todayAppointments.length}
                        subtitle="Total booked"
                        icon={<Users size={20} className="text-blue-500" />}
                    />
                    <StatCard
                        title="Cancellations"
                        value={cancelledToday.length}
                        subtitle="Today's cancellations"
                        icon={<XCircle size={20} className="text-red-400" />}
                    />
                    <StatCard
                        title="Waitlist"
                        value={myWaitlist.length}
                        subtitle="Pending patients"
                        icon={<Clock size={20} className="text-amber-500" />}
                    />
                </div>

                {/* Main Content */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Timeline Column */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Daily Timeline */}
                        <div className="rounded-2xl border border-border bg-card shadow-depth-2 overflow-hidden">
                            <div className="px-5 py-4 border-b border-border flex items-center justify-between">
                                <div>
                                    <h2 className="text-sm font-semibold text-foreground flex items-center gap-2">
                                        <Clock size={16} className="text-primary" />
                                        Today&apos;s Schedule
                                    </h2>
                                    <p className="text-xs text-muted-foreground mt-0.5">
                                        March 10, 2026
                                    </p>
                                </div>
                                <Badge variant="outline" className="text-xs">
                                    {scheduledToday.length} remaining
                                </Badge>
                            </div>

                            <div className="divide-y divide-border/50">
                                {todayAppointments.length > 0 ? (
                                    todayAppointments.map((apt, index) => (
                                        <motion.div
                                            key={apt.id}
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: index * 0.08 }}
                                            className="hover:bg-muted/20 transition-colors"
                                        >
                                            <button
                                                className="w-full px-5 py-4 text-left"
                                                onClick={() =>
                                                    setExpandedPatient(
                                                        expandedPatient === apt.id ? null : apt.id
                                                    )
                                                }
                                            >
                                                <div className="flex items-center gap-4">
                                                    {/* Time */}
                                                    <div className="w-16 shrink-0">
                                                        <p className="text-sm font-semibold text-foreground">
                                                            {apt.startTime}
                                                        </p>
                                                        <p className="text-[10px] text-muted-foreground">
                                                            {apt.endTime}
                                                        </p>
                                                    </div>

                                                    {/* Timeline dot */}
                                                    <div className="relative flex flex-col items-center">
                                                        <div
                                                            className={`h-3 w-3 rounded-full ${apt.status === "cancelled"
                                                                    ? "bg-red-400"
                                                                    : apt.status === "completed"
                                                                        ? "bg-emerald-400"
                                                                        : "bg-primary"
                                                                }`}
                                                        />
                                                        {index < todayAppointments.length - 1 && (
                                                            <div className="w-px h-full bg-border absolute top-3" />
                                                        )}
                                                    </div>

                                                    {/* Patient info */}
                                                    <div className="flex-1 min-w-0">
                                                        <div className="flex items-center gap-2">
                                                            <p className="text-sm font-medium text-foreground">
                                                                {apt.patientName}
                                                            </p>
                                                            <Badge
                                                                variant="outline"
                                                                className={`text-[10px] ${apt.status === "cancelled"
                                                                        ? "bg-red-50 text-red-600 border-red-200"
                                                                        : apt.status === "completed"
                                                                            ? "bg-emerald-50 text-emerald-600 border-emerald-200"
                                                                            : "bg-blue-50 text-blue-600 border-blue-200"
                                                                    }`}
                                                            >
                                                                {apt.status}
                                                            </Badge>
                                                        </div>
                                                        <p className="text-xs text-muted-foreground">
                                                            {apt.type} · {apt.speciality}
                                                        </p>
                                                    </div>

                                                    <ChevronRight
                                                        size={16}
                                                        className={`text-muted-foreground transition-transform ${expandedPatient === apt.id ? "rotate-90" : ""
                                                            }`}
                                                    />
                                                </div>
                                            </button>

                                            {/* Expanded details */}
                                            {expandedPatient === apt.id && (
                                                <motion.div
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: "auto", opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }}
                                                    className="px-5 pb-4 ml-20"
                                                >
                                                    <div className="rounded-xl bg-muted/30 p-4 space-y-2">
                                                        <div className="flex items-center gap-2 text-sm">
                                                            <User size={14} className="text-muted-foreground" />
                                                            <span className="text-muted-foreground">Patient:</span>
                                                            <span className="font-medium">{apt.patientName}</span>
                                                        </div>
                                                        <div className="flex items-center gap-2 text-sm">
                                                            <Calendar size={14} className="text-muted-foreground" />
                                                            <span className="text-muted-foreground">Type:</span>
                                                            <span className="font-medium capitalize">
                                                                {apt.type}
                                                            </span>
                                                        </div>
                                                        {apt.notes && (
                                                            <div className="text-sm">
                                                                <span className="text-muted-foreground">Notes: </span>
                                                                <span>{apt.notes}</span>
                                                            </div>
                                                        )}
                                                        {apt.status === "cancelled" && apt.cancelReason && (
                                                            <div className="text-sm text-red-600">
                                                                <span className="text-muted-foreground">
                                                                    Cancellation reason:{" "}
                                                                </span>
                                                                {apt.cancelReason}
                                                            </div>
                                                        )}
                                                        <div className="flex gap-2 pt-2">
                                                            <Button size="sm" variant="outline" className="text-xs rounded-lg">
                                                                View Records
                                                            </Button>
                                                            <Button size="sm" className="text-xs rounded-lg medical-gradient text-white">
                                                                Start Consultation
                                                            </Button>
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            )}
                                        </motion.div>
                                    ))
                                ) : (
                                    <div className="px-5 py-12 text-center">
                                        <Calendar
                                            size={32}
                                            className="mx-auto text-muted-foreground/30 mb-3"
                                        />
                                        <p className="text-sm text-muted-foreground">
                                            No appointments scheduled for today
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Cancellation Alerts */}
                        {cancelledToday.length > 0 && (
                            <div>
                                <h2 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                                    <AlertTriangle size={16} className="text-amber-500" />
                                    Live Cancellations
                                </h2>
                                <div className="space-y-3">
                                    {cancelledToday.map((apt) => (
                                        <motion.div
                                            key={apt.id}
                                            initial={{ opacity: 0, scale: 0.98 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            className="flex items-center gap-4 rounded-xl border border-red-100 bg-red-50/30 p-4"
                                        >
                                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-100 text-red-600">
                                                <XCircle size={18} />
                                            </div>
                                            <div className="flex-1">
                                                <p className="text-sm font-medium text-foreground">
                                                    {apt.patientName} — {apt.startTime}
                                                </p>
                                                <p className="text-xs text-muted-foreground">
                                                    {apt.cancelReason || "No reason provided"}
                                                </p>
                                            </div>
                                            <Button size="sm" variant="outline" className="text-xs rounded-lg gap-1">
                                                Fill from Waitlist
                                                <ArrowRight size={12} />
                                            </Button>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Waitlist Suggestions */}
                        {myWaitlist.length > 0 && (
                            <WaitlistTable entries={myWaitlist.slice(0, 5)} />
                        )}
                    </div>

                    {/* Right Sidebar */}
                    <div className="space-y-6">
                        <CalendarWidget
                            appointmentDates={appointmentDates}
                            onDateSelect={() => { }}
                        />

                        {/* Quick Stats */}
                        <div className="rounded-2xl border border-border bg-card p-5 shadow-depth-2">
                            <h3 className="text-sm font-semibold text-foreground mb-4">
                                Analytics Summary
                            </h3>
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <span className="text-xs text-muted-foreground">
                                        Completion Rate
                                    </span>
                                    <span className="text-sm font-semibold text-emerald-600">
                                        92%
                                    </span>
                                </div>
                                <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: "92%" }}
                                        transition={{ duration: 1, delay: 0.3 }}
                                        className="h-full rounded-full bg-emerald-400"
                                    />
                                </div>

                                <div className="flex items-center justify-between pt-2">
                                    <span className="text-xs text-muted-foreground">
                                        Patient Satisfaction
                                    </span>
                                    <span className="text-sm font-semibold text-primary">
                                        4.9/5
                                    </span>
                                </div>
                                <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: "98%" }}
                                        transition={{ duration: 1, delay: 0.5 }}
                                        className="h-full rounded-full bg-primary"
                                    />
                                </div>

                                <div className="flex items-center justify-between pt-2">
                                    <span className="text-xs text-muted-foreground">
                                        Avg. Wait Time
                                    </span>
                                    <span className="text-sm font-semibold text-amber-600">
                                        8 min
                                    </span>
                                </div>
                                <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: "25%" }}
                                        transition={{ duration: 1, delay: 0.7 }}
                                        className="h-full rounded-full bg-amber-400"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
