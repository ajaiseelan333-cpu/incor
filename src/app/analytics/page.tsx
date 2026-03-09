"use client";

import React from "react";
import { motion } from "framer-motion";
import { DashboardLayout } from "@/components/DashboardLayout";
import {
    WeeklyTrendChart,
    SpecialityChart,
    HourlyChart,
    StatCard,
} from "@/components/AnalyticsCharts";
import { mockAnalytics } from "@/lib/mock-data";
import {
    TrendingUp,
    Calendar,
    AlertTriangle,
    CheckCircle,
    Users,
    Clock,
    Activity,
    BarChart3,
} from "lucide-react";

export default function AnalyticsPage() {
    return (
        <DashboardLayout>
            <div className="p-4 md:p-6 space-y-6">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h1 className="text-2xl font-bold text-foreground">Analytics</h1>
                    <p className="text-sm text-muted-foreground mt-1">
                        Comprehensive insights into your clinic&apos;s performance
                    </p>
                </motion.div>

                {/* Key Metrics */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <StatCard
                        title="Total Appointments"
                        value={mockAnalytics.totalAppointments}
                        subtitle="This month"
                        icon={<Calendar size={20} className="text-primary" />}
                        trend={{ value: 12, positive: true }}
                    />
                    <StatCard
                        title="Success Rate"
                        value={`${mockAnalytics.appointmentSuccessRate}%`}
                        subtitle="Completion rate"
                        icon={<TrendingUp size={20} className="text-emerald-500" />}
                        trend={{ value: 3.2, positive: true }}
                    />
                    <StatCard
                        title="Cancellations"
                        value={mockAnalytics.totalCancellations}
                        subtitle={`${mockAnalytics.cancellationRate}% rate`}
                        icon={<AlertTriangle size={20} className="text-amber-500" />}
                        trend={{ value: 2.1, positive: false }}
                    />
                    <StatCard
                        title="Waitlist Filled"
                        value={mockAnalytics.totalWaitlistFilled}
                        subtitle={`${mockAnalytics.waitlistFillRate}% fill rate`}
                        icon={<CheckCircle size={20} className="text-emerald-500" />}
                        trend={{ value: 5.4, positive: true }}
                    />
                </div>

                {/* Charts */}
                <WeeklyTrendChart data={mockAnalytics.weeklyTrend} />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <SpecialityChart data={mockAnalytics.specialityDistribution} />
                    <HourlyChart data={mockAnalytics.hourlyDistribution} />
                </div>

                {/* Performance Indicators */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="rounded-2xl border border-border bg-card p-6 shadow-depth-2"
                >
                    <h3 className="text-sm font-semibold text-foreground mb-5 flex items-center gap-2">
                        <Activity size={16} className="text-primary" />
                        Performance Indicators
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Appointment Success */}
                        <div className="text-center">
                            <div className="relative mx-auto w-32 h-32">
                                <svg className="w-32 h-32 -rotate-90" viewBox="0 0 120 120">
                                    <circle
                                        cx="60"
                                        cy="60"
                                        r="50"
                                        fill="none"
                                        stroke="var(--muted)"
                                        strokeWidth="8"
                                    />
                                    <motion.circle
                                        cx="60"
                                        cy="60"
                                        r="50"
                                        fill="none"
                                        stroke="oklch(0.60 0.18 155)"
                                        strokeWidth="8"
                                        strokeLinecap="round"
                                        strokeDasharray={`${mockAnalytics.appointmentSuccessRate * 3.14} 314`}
                                        initial={{ strokeDasharray: "0 314" }}
                                        animate={{
                                            strokeDasharray: `${mockAnalytics.appointmentSuccessRate * 3.14} 314`,
                                        }}
                                        transition={{ duration: 1.5, ease: "easeOut" }}
                                    />
                                </svg>
                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <span className="text-2xl font-bold text-foreground">
                                        {mockAnalytics.appointmentSuccessRate}%
                                    </span>
                                    <span className="text-[10px] text-muted-foreground">
                                        Success
                                    </span>
                                </div>
                            </div>
                            <p className="text-sm font-medium text-foreground mt-3">
                                Appointment Success
                            </p>
                            <p className="text-xs text-muted-foreground">
                                Completed vs total booked
                            </p>
                        </div>

                        {/* Cancellation Rate */}
                        <div className="text-center">
                            <div className="relative mx-auto w-32 h-32">
                                <svg className="w-32 h-32 -rotate-90" viewBox="0 0 120 120">
                                    <circle
                                        cx="60"
                                        cy="60"
                                        r="50"
                                        fill="none"
                                        stroke="var(--muted)"
                                        strokeWidth="8"
                                    />
                                    <motion.circle
                                        cx="60"
                                        cy="60"
                                        r="50"
                                        fill="none"
                                        stroke="oklch(0.58 0.22 27)"
                                        strokeWidth="8"
                                        strokeLinecap="round"
                                        strokeDasharray={`${mockAnalytics.cancellationRate * 3.14} 314`}
                                        initial={{ strokeDasharray: "0 314" }}
                                        animate={{
                                            strokeDasharray: `${mockAnalytics.cancellationRate * 3.14} 314`,
                                        }}
                                        transition={{ duration: 1.5, ease: "easeOut" }}
                                    />
                                </svg>
                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <span className="text-2xl font-bold text-foreground">
                                        {mockAnalytics.cancellationRate}%
                                    </span>
                                    <span className="text-[10px] text-muted-foreground">
                                        Cancellation
                                    </span>
                                </div>
                            </div>
                            <p className="text-sm font-medium text-foreground mt-3">
                                Cancellation Rate
                            </p>
                            <p className="text-xs text-muted-foreground">
                                Cancelled vs total booked
                            </p>
                        </div>

                        {/* Waitlist Fill */}
                        <div className="text-center">
                            <div className="relative mx-auto w-32 h-32">
                                <svg className="w-32 h-32 -rotate-90" viewBox="0 0 120 120">
                                    <circle
                                        cx="60"
                                        cy="60"
                                        r="50"
                                        fill="none"
                                        stroke="var(--muted)"
                                        strokeWidth="8"
                                    />
                                    <motion.circle
                                        cx="60"
                                        cy="60"
                                        r="50"
                                        fill="none"
                                        stroke="oklch(0.55 0.15 250)"
                                        strokeWidth="8"
                                        strokeLinecap="round"
                                        strokeDasharray={`${mockAnalytics.waitlistFillRate * 3.14} 314`}
                                        initial={{ strokeDasharray: "0 314" }}
                                        animate={{
                                            strokeDasharray: `${mockAnalytics.waitlistFillRate * 3.14} 314`,
                                        }}
                                        transition={{ duration: 1.5, ease: "easeOut" }}
                                    />
                                </svg>
                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <span className="text-2xl font-bold text-foreground">
                                        {mockAnalytics.waitlistFillRate}%
                                    </span>
                                    <span className="text-[10px] text-muted-foreground">
                                        Fill Rate
                                    </span>
                                </div>
                            </div>
                            <p className="text-sm font-medium text-foreground mt-3">
                                Waitlist Fill Rate
                            </p>
                            <p className="text-xs text-muted-foreground">
                                Slots filled from waitlist
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </DashboardLayout>
    );
}
