"use client";

import React from "react";
import { motion } from "framer-motion";
import { DashboardLayout } from "@/components/DashboardLayout";
import { WaitlistTable } from "@/components/WaitlistTable";
import { StatCard } from "@/components/AnalyticsCharts";
import { useWaitlistStore } from "@/lib/store";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Clock,
    Users,
    CheckCircle,
    Bell,
    ArrowUpDown,
    RefreshCw,
    Zap,
    AlertTriangle,
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function WaitlistManagementPage() {
    const { waitlist, refreshScores } = useWaitlistStore();

    const waitingCount = waitlist.filter((w) => w.status === "waiting").length;
    const notifiedCount = waitlist.filter((w) => w.status === "notified").length;
    const confirmedCount = waitlist.filter((w) => w.status === "confirmed").length;
    const avgScore =
        waitlist.length > 0
            ? (
                waitlist.reduce((sum, w) => sum + w.priorityScore, 0) /
                waitlist.length
            ).toFixed(1)
            : "0";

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
                            Waitlist Management
                        </h1>
                        <p className="text-sm text-muted-foreground mt-1">
                            Priority-based patient queue with automated slot filling
                        </p>
                    </div>
                    <div className="flex gap-2">
                        <Button
                            variant="outline"
                            className="rounded-xl gap-2 text-sm"
                            onClick={refreshScores}
                        >
                            <RefreshCw size={14} />
                            Refresh Scores
                        </Button>
                        <Button className="rounded-xl medical-gradient text-white gap-2 text-sm">
                            <Zap size={14} />
                            Run Automation
                        </Button>
                    </div>
                </motion.div>

                {/* Stats */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <StatCard
                        title="Waiting"
                        value={waitingCount}
                        subtitle="In queue"
                        icon={<Clock size={20} className="text-amber-500" />}
                    />
                    <StatCard
                        title="Notified"
                        value={notifiedCount}
                        subtitle="Awaiting response"
                        icon={<Bell size={20} className="text-blue-500" />}
                    />
                    <StatCard
                        title="Confirmed"
                        value={confirmedCount}
                        subtitle="Slots filled"
                        icon={<CheckCircle size={20} className="text-emerald-500" />}
                    />
                    <StatCard
                        title="Avg Priority"
                        value={avgScore}
                        subtitle="Score out of 10"
                        icon={<ArrowUpDown size={20} className="text-primary" />}
                    />
                </div>

                {/* Priority Scoring Formula */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="rounded-2xl border border-border bg-card p-5 shadow-depth-2"
                >
                    <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                        <Zap size={16} className="text-primary" />
                        Priority Scoring Algorithm
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="rounded-xl bg-muted/30 p-4">
                            <div className="flex items-center gap-2 mb-2">
                                <div className="h-2 w-2 rounded-full bg-primary" />
                                <span className="text-xs font-semibold text-foreground uppercase tracking-wider">
                                    Waiting Time
                                </span>
                                <Badge variant="outline" className="text-[10px] ml-auto">
                                    50%
                                </Badge>
                            </div>
                            <p className="text-xs text-muted-foreground">
                                Normalized time since joining. Longer wait = higher score. Max
                                normalizes at 72 hours.
                            </p>
                        </div>
                        <div className="rounded-xl bg-muted/30 p-4">
                            <div className="flex items-center gap-2 mb-2">
                                <div className="h-2 w-2 rounded-full bg-red-400" />
                                <span className="text-xs font-semibold text-foreground uppercase tracking-wider">
                                    Urgency Level
                                </span>
                                <Badge variant="outline" className="text-[10px] ml-auto">
                                    30%
                                </Badge>
                            </div>
                            <p className="text-xs text-muted-foreground">
                                Patient urgency rating (1-10). Higher urgency contributes
                                proportionally more to the score.
                            </p>
                        </div>
                        <div className="rounded-xl bg-muted/30 p-4">
                            <div className="flex items-center gap-2 mb-2">
                                <div className="h-2 w-2 rounded-full bg-emerald-400" />
                                <span className="text-xs font-semibold text-foreground uppercase tracking-wider">
                                    Distance Score
                                </span>
                                <Badge variant="outline" className="text-[10px] ml-auto">
                                    20%
                                </Badge>
                            </div>
                            <p className="text-xs text-muted-foreground">
                                Closer patients score higher. Inversely proportional to distance
                                from clinic.
                            </p>
                        </div>
                    </div>
                    <div className="mt-4 p-3 rounded-lg bg-primary/5 border border-primary/10">
                        <code className="text-xs text-primary font-mono">
                            priority = (waiting_time × 0.5) + (urgency × 0.3) +
                            (distance_score × 0.2)
                        </code>
                    </div>
                </motion.div>

                {/* Waitlist Table */}
                <WaitlistTable entries={waitlist} />

                {/* Automation Flow */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="rounded-2xl border border-border bg-card p-5 shadow-depth-2"
                >
                    <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                        <Zap size={16} className="text-primary" />
                        Cancellation → Waitlist Automation Flow
                    </h3>
                    <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
                        {[
                            {
                                step: "1",
                                title: "Detect Cancellation",
                                desc: "Google Calendar poll every 2 min",
                                icon: <AlertTriangle size={16} />,
                                color: "text-red-500 bg-red-50",
                            },
                            {
                                step: "2",
                                title: "Fetch Waitlist",
                                desc: "Get matching patients",
                                icon: <Users size={16} />,
                                color: "text-blue-500 bg-blue-50",
                            },
                            {
                                step: "3",
                                title: "Rank Top 3",
                                desc: "Priority scoring algorithm",
                                icon: <ArrowUpDown size={16} />,
                                color: "text-purple-500 bg-purple-50",
                            },
                            {
                                step: "4",
                                title: "Send WhatsApp",
                                desc: "Notify top candidates",
                                icon: <Bell size={16} />,
                                color: "text-emerald-500 bg-emerald-50",
                            },
                            {
                                step: "5",
                                title: "First YES Wins",
                                desc: "Auto-book confirmed slot",
                                icon: <CheckCircle size={16} />,
                                color: "text-emerald-600 bg-emerald-50",
                            },
                        ].map((item, i) => (
                            <React.Fragment key={item.step}>
                                <div className="flex-1 rounded-xl border border-border/50 p-4 text-center">
                                    <div
                                        className={cn(
                                            "flex h-9 w-9 items-center justify-center rounded-lg mx-auto mb-2",
                                            item.color
                                        )}
                                    >
                                        {item.icon}
                                    </div>
                                    <p className="text-xs font-semibold text-foreground">
                                        {item.title}
                                    </p>
                                    <p className="text-[10px] text-muted-foreground mt-0.5">
                                        {item.desc}
                                    </p>
                                </div>
                                {i < 4 && (
                                    <div className="hidden md:flex items-center text-muted-foreground/30">
                                        →
                                    </div>
                                )}
                            </React.Fragment>
                        ))}
                    </div>
                </motion.div>
            </div>
        </DashboardLayout>
    );
}
