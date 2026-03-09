"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
    PieChart,
    Pie,
    Cell,
} from "recharts";

interface ChartCardProps {
    title: string;
    subtitle?: string;
    children: React.ReactNode;
    className?: string;
}

function ChartCard({ title, subtitle, children, className }: ChartCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ y: -4 }}
            className={cn(
                "glass-card-premium rounded-[2rem] p-6 shadow-depth-3 transition-all duration-300",
                className
            )}
        >
            <div className="mb-6">
                <h3 className="text-lg font-bold text-foreground tracking-tight">{title}</h3>
                {subtitle && (
                    <p className="text-xs text-muted-foreground/80 mt-1 font-medium">{subtitle}</p>
                )}
            </div>
            {children}
        </motion.div>
    );
}

// ===== Weekly Trend Chart =====
interface WeeklyTrendData {
    day: string;
    appointments: number;
    cancellations: number;
    waitlistFilled: number;
}

export function WeeklyTrendChart({
    data,
    className,
}: {
    data: WeeklyTrendData[];
    className?: string;
}) {
    return (
        <ChartCard
            title="Medical Performance Telemetry"
            subtitle="Real-time appointment and waitlist velocity"
            className={className}
        >
            <div className="h-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient id="gradAppt" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.4} />
                                <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="gradCancel" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.4} />
                                <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="gradWaitlist" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} opacity={0.4} />
                        <XAxis
                            dataKey="day"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fontSize: 11, fill: "var(--muted-foreground)", fontWeight: 500 }}
                            dy={10}
                        />
                        <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{ fontSize: 11, fill: "var(--muted-foreground)", fontWeight: 500 }}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: "rgba(255, 255, 255, 0.8)",
                                backdropFilter: "blur(12px)",
                                border: "1px solid rgba(255, 255, 255, 0.2)",
                                borderRadius: "16px",
                                fontSize: "12px",
                                fontWeight: 600,
                                boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
                            }}
                            cursor={{ stroke: 'var(--primary)', strokeWidth: 1, strokeDasharray: '4 4' }}
                        />
                        <Area
                            type="monotone"
                            dataKey="appointments"
                            stroke="var(--primary)"
                            fill="url(#gradAppt)"
                            strokeWidth={3}
                            animationDuration={1500}
                        />
                        <Area
                            type="monotone"
                            dataKey="cancellations"
                            stroke="#ef4444"
                            fill="url(#gradCancel)"
                            strokeWidth={3}
                            animationDuration={1500}
                        />
                        <Area
                            type="monotone"
                            dataKey="waitlistFilled"
                            stroke="#10b981"
                            fill="url(#gradWaitlist)"
                            strokeWidth={3}
                            animationDuration={1500}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
            <div className="flex items-center gap-6 mt-6 justify-center bg-muted/30 py-3 rounded-2xl">
                <Legend color="var(--primary)" label="Appointments" />
                <Legend color="#ef4444" label="Cancellations" />
                <Legend color="#10b981" label="Waitlist Filled" />
            </div>
        </ChartCard>
    );
}

// ===== Speciality Distribution Chart =====
const CHART_COLORS = [
    "#6C8EBF",
    "#82CA9D",
    "#A78BFA",
    "#F59E0B",
    "#EC4899",
];

interface SpecialityData {
    speciality: string;
    count: number;
    percentage: number;
}

export function SpecialityChart({
    data,
    className,
}: {
    data: SpecialityData[];
    className?: string;
}) {
    return (
        <ChartCard
            title="Speciality Distribution"
            subtitle="Appointment breakdown by speciality"
            className={className}
        >
            <div className="h-[240px] flex items-center">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            dataKey="count"
                            nameKey="speciality"
                            cx="50%"
                            cy="50%"
                            innerRadius={55}
                            outerRadius={85}
                            paddingAngle={3}
                            strokeWidth={0}
                        >
                            {data.map((_, index) => (
                                <Cell
                                    key={`cell-${index}`}
                                    fill={CHART_COLORS[index % CHART_COLORS.length]}
                                />
                            ))}
                        </Pie>
                        <Tooltip
                            contentStyle={{
                                backgroundColor: "var(--card)",
                                border: "1px solid var(--border)",
                                borderRadius: "12px",
                                fontSize: "12px",
                            }}
                        />
                    </PieChart>
                </ResponsiveContainer>
            </div>
            <div className="flex flex-wrap gap-3 mt-2 justify-center">
                {data.map((item, i) => (
                    <Legend
                        key={item.speciality}
                        color={CHART_COLORS[i % CHART_COLORS.length]}
                        label={`${item.speciality} (${item.percentage}%)`}
                    />
                ))}
            </div>
        </ChartCard>
    );
}

// ===== Hourly Distribution =====
interface HourlyData {
    hour: string;
    count: number;
}

export function HourlyChart({
    data,
    className,
}: {
    data: HourlyData[];
    className?: string;
}) {
    return (
        <ChartCard
            title="Hourly Distribution"
            subtitle="Appointment volume by time of day"
            className={className}
        >
            <div className="h-[240px]">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                        <XAxis
                            dataKey="hour"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fontSize: 10, fill: "var(--muted-foreground)" }}
                        />
                        <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: "var(--card)",
                                border: "1px solid var(--border)",
                                borderRadius: "12px",
                                fontSize: "12px",
                            }}
                        />
                        <Bar
                            dataKey="count"
                            fill="oklch(0.55 0.15 250)"
                            radius={[6, 6, 0, 0]}
                            barSize={24}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </ChartCard>
    );
}

// ===== Stat Card =====
interface StatCardProps {
    title: string;
    value: string | number;
    subtitle?: string;
    icon: React.ReactNode;
    trend?: { value: number; positive: boolean };
    className?: string;
}

export function StatCard({
    title,
    value,
    subtitle,
    icon,
    trend,
    className,
}: StatCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ y: -5, scale: 1.02 }}
            className={cn(
                "glass-card-premium rounded-[1.5rem] p-6 shadow-depth-2 transition-all duration-300 relative overflow-hidden group",
                className
            )}
        >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                {React.isValidElement(icon) ? React.cloneElement(icon as React.ReactElement<any>, { size: 64 }) : null}
            </div>

            <div className="relative z-10 flex flex-col h-full justify-between">
                <div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 mb-4 group-hover:scale-110 transition-transform">
                        {icon}
                    </div>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.1em]">
                        {title}
                    </p>
                    <p className="text-3xl font-black text-foreground mt-1 tabular-nums tracking-tight">{value}</p>
                </div>

                <div className="mt-4">
                    {subtitle && (
                        <p className="text-xs text-muted-foreground/70 font-medium">{subtitle}</p>
                    )}
                    {trend && (
                        <div
                            className={cn(
                                "flex items-center gap-1.5 mt-2 text-xs font-bold px-2 py-1 rounded-full w-fit",
                                trend.positive ? "bg-emerald-500/10 text-emerald-600" : "bg-red-500/10 text-red-600"
                            )}
                        >
                            <span>{trend.positive ? "↑" : "↓"}</span>
                            <span>{Math.abs(trend.value)}%</span>
                            <span className="opacity-60 font-normal">vs last week</span>
                        </div>
                    )}
                </div>
            </div>
        </motion.div>
    );
}

// ===== Legend =====
function Legend({ color, label }: { color: string; label: string }) {
    return (
        <div className="flex items-center gap-1.5">
            <div
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: color }}
            />
            <span className="text-[11px] text-muted-foreground">{label}</span>
        </div>
    );
}
