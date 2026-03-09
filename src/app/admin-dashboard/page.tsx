"use client";

import React from "react";
import { motion } from "framer-motion";
import { DashboardLayout } from "@/components/DashboardLayout";
import { WaitlistTable } from "@/components/WaitlistTable";
import { MessageStatusCard } from "@/components/MessageStatusCard";
import {
    WeeklyTrendChart,
    SpecialityChart,
    HourlyChart,
    StatCard,
} from "@/components/AnalyticsCharts";
import {
    useAppointmentStore,
    useWaitlistStore,
    useMessageStore,
    useLogStore,
} from "@/lib/store";
import { mockAnalytics } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import {
    Calendar,
    TrendingUp,
    AlertTriangle,
    CheckCircle,
    Clock,
    Activity,
    Zap,
    Server,
    BarChart3,
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { cn } from "@/lib/utils";

export default function AdminDashboard() {
    const { appointments } = useAppointmentStore();
    const { waitlist } = useWaitlistStore();
    const { messages } = useMessageStore();
    const { logs } = useLogStore();

    const totalScheduled = appointments.filter(
        (a) => a.status === "scheduled"
    ).length;
    const totalCancelled = appointments.filter(
        (a) => a.status === "cancelled"
    ).length;

    const severityColors: Record<string, string> = {
        info: "text-blue-600 bg-blue-50",
        success: "text-emerald-600 bg-emerald-50",
        warning: "text-amber-600 bg-amber-50",
        error: "text-red-600 bg-red-50",
    };

    const severityIcons: Record<string, React.ReactNode> = {
        info: <Activity size={14} />,
        success: <CheckCircle size={14} />,
        warning: <AlertTriangle size={14} />,
        error: <AlertTriangle size={14} />,
    };

    return (
        <DashboardLayout>
            <div className="relative min-h-screen overflow-hidden">
                {/* Visual Background Elements */}
                <div className="absolute inset-0 z-0 opacity-40">
                    <img
                        src="/medical_ops_background.png"
                        alt="Background"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/50 to-background" />
                </div>

                <div className="relative z-10 p-6 md:p-10 max-w-[1600px] mx-auto space-y-10">
                    {/* Header Section */}
                    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                        >
                            <Badge className="mb-4 medical-gradient text-white border-none px-4 py-1.5 rounded-full text-[10px] uppercase tracking-widest font-black">
                                System Status: Operational
                            </Badge>
                            <h1 className="text-5xl font-black text-foreground tracking-tighter leading-tight">
                                Control <span className="text-primary italic">Center</span>
                            </h1>
                            <p className="text-muted-foreground text-lg font-medium max-w-md mt-2">
                                Monitoring global clinic operations and AI agent orchestration.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="flex items-center gap-4 bg-white/5 backdrop-blur-xl p-2 rounded-[2rem] border border-white/10 shadow-depth-3"
                        >
                            <div className="flex -space-x-3 overflow-hidden p-2">
                                {[1, 2, 3, 4].map((i) => (
                                    <div key={i} className="inline-block h-10 w-10 rounded-full ring-4 ring-background bg-muted">
                                        <img src={`https://api.dicebear.com/7.x/notionists/svg?seed=${i * 123}`} alt="User" />
                                    </div>
                                ))}
                            </div>
                            <div className="pr-6 pl-2">
                                <p className="text-xs font-bold text-foreground">Awaiting Input</p>
                                <p className="text-[10px] text-muted-foreground uppercase font-black tracking-tighter">3 Active Admins</p>
                            </div>
                        </motion.div>
                    </div>

                    {/* Modern Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                        <StatCard
                            title="Operational Success"
                            value={`${mockAnalytics.appointmentSuccessRate}%`}
                            subtitle="Completion Velocity"
                            icon={<Activity size={24} className="text-primary" />}
                            trend={{ value: 3.2, positive: true }}
                            className="bg-primary/5"
                        />
                        <StatCard
                            title="Deployment Load"
                            value={mockAnalytics.totalAppointments}
                            subtitle="Appointments Registered"
                            icon={<BarChart3 size={24} className="text-indigo-500" />}
                            trend={{ value: 8, positive: true }}
                        />
                        <StatCard
                            title="System Friction"
                            value={`${mockAnalytics.cancellationRate}%`}
                            subtitle={`${totalCancelled} Dropout events`}
                            icon={<AlertTriangle size={24} className="text-orange-500" />}
                            trend={{ value: 2.1, positive: false }}
                        />
                        <StatCard
                            title="Resource Fill"
                            value={`${mockAnalytics.waitlistFillRate}%`}
                            subtitle="Waitlist efficiency"
                            icon={<Zap size={24} className="text-emerald-500" />}
                            trend={{ value: 5.4, positive: true }}
                        />
                    </div>

                    {/* Main Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Charts Column */}
                        <div className="lg:col-span-2 space-y-6">
                            <WeeklyTrendChart data={mockAnalytics.weeklyTrend} />

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <SpecialityChart data={mockAnalytics.specialityDistribution} />
                                <HourlyChart data={mockAnalytics.hourlyDistribution} />
                            </div>

                            {/* Cancellation Monitor */}
                            <div className="rounded-2xl border border-border bg-card shadow-depth-2 overflow-hidden">
                                <div className="px-5 py-4 border-b border-border">
                                    <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                                        <AlertTriangle size={16} className="text-amber-500" />
                                        Cancelled Slot Monitor
                                    </h3>
                                    <p className="text-xs text-muted-foreground mt-0.5">
                                        Recent cancellations and automated responses
                                    </p>
                                </div>
                                <div className="divide-y divide-border/50">
                                    {appointments
                                        .filter((a) => a.status === "cancelled")
                                        .map((apt, i) => (
                                            <motion.div
                                                key={apt.id}
                                                initial={{ opacity: 0, x: -10 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: i * 0.05 }}
                                                className="px-5 py-3 flex items-center gap-3 hover:bg-muted/20 transition-colors"
                                            >
                                                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-50 text-red-500 shrink-0">
                                                    <AlertTriangle size={14} />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-sm font-medium text-foreground">
                                                        {apt.patientName} — {apt.doctorName}
                                                    </p>
                                                    <p className="text-xs text-muted-foreground">
                                                        {apt.date} at {apt.startTime} · {apt.cancelReason}
                                                    </p>
                                                </div>
                                                <Badge
                                                    variant="outline"
                                                    className="text-[10px] bg-emerald-50 text-emerald-600 border-emerald-200"
                                                >
                                                    Waitlist Triggered
                                                </Badge>
                                            </motion.div>
                                        ))}
                                </div>
                            </div>

                            {/* Waitlist Ranking */}
                            <WaitlistTable entries={waitlist} />
                        </div>

                        {/* Right Column */}
                        <div className="space-y-6">
                            {/* System Logs */}
                            <div className="rounded-2xl border border-border bg-card shadow-depth-2 overflow-hidden">
                                <div className="px-5 py-4 border-b border-border">
                                    <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                                        <Activity size={16} className="text-primary" />
                                        Real-time System Logs
                                    </h3>
                                </div>
                                <div className="divide-y divide-border/50 max-h-[500px] overflow-y-auto">
                                    {logs.map((log, i) => (
                                        <motion.div
                                            key={log.id}
                                            initial={{ opacity: 0, y: 5 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: i * 0.03 }}
                                            className="px-4 py-3 hover:bg-muted/20 transition-colors"
                                        >
                                            <div className="flex items-start gap-2.5">
                                                <div
                                                    className={cn(
                                                        "mt-0.5 flex h-6 w-6 items-center justify-center rounded-md shrink-0",
                                                        severityColors[log.severity]
                                                    )}
                                                >
                                                    {severityIcons[log.severity]}
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-xs font-medium text-foreground leading-relaxed">
                                                        {log.message}
                                                    </p>
                                                    <div className="flex items-center gap-2 mt-1">
                                                        <Badge
                                                            variant="outline"
                                                            className="text-[9px] uppercase"
                                                        >
                                                            {log.type}
                                                        </Badge>
                                                        <span className="text-[10px] text-muted-foreground">
                                                            {formatDistanceToNow(new Date(log.timestamp), {
                                                                addSuffix: true,
                                                            })}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>

                            {/* Message Status */}
                            <MessageStatusCard messages={messages} />

                            {/* Automation Status */}
                            <div className="rounded-2xl border border-border bg-card p-5 shadow-depth-2">
                                <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                                    <Zap size={16} className="text-primary" />
                                    Agent Automation Status
                                </h3>
                                <div className="space-y-3">
                                    {[
                                        {
                                            name: "Calendar Polling",
                                            status: "active",
                                            interval: "Every 2 min",
                                        },
                                        {
                                            name: "Waitlist Processor",
                                            status: "active",
                                            interval: "Real-time",
                                        },
                                        {
                                            name: "WhatsApp Webhook",
                                            status: "active",
                                            interval: "Listening",
                                        },
                                        {
                                            name: "n8n Workflows",
                                            status: "active",
                                            interval: "3 active",
                                        },
                                        {
                                            name: "AI Parser",
                                            status: "active",
                                            interval: "On demand",
                                        },
                                    ].map((agent) => (
                                        <div
                                            key={agent.name}
                                            className="flex items-center justify-between py-1.5"
                                        >
                                            <div className="flex items-center gap-2">
                                                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-subtle-pulse" />
                                                <span className="text-sm text-foreground">
                                                    {agent.name}
                                                </span>
                                            </div>
                                            <span className="text-xs text-muted-foreground">
                                                {agent.interval}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
