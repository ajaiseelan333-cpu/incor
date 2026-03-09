"use client";

import React from "react";
import { motion } from "framer-motion";
import { DashboardLayout } from "@/components/DashboardLayout";
import { useAppointmentStore, useAuthStore } from "@/lib/store";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    History,
    Calendar,
    Clock,
    User,
    Download,
    ExternalLink,
    Search,
    Filter,
    ChevronRight,
    Clipboard
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function AppointmentHistory() {
    const { user } = useAuthStore();
    const { appointments } = useAppointmentStore();

    const patientId = user?.id || "pat-001";
    const history = appointments
        .filter(a => a.patientId === patientId)
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    return (
        <DashboardLayout>
            <div className="max-w-6xl mx-auto p-8 space-y-12">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div className="space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="p-3 bg-primary/10 rounded-2xl">
                                <History className="h-6 w-6 text-primary" />
                            </div>
                            <h1 className="text-4xl font-black tracking-tighter">Medical Records</h1>
                        </div>
                        <p className="text-muted-foreground font-medium max-w-md">
                            Your complete history of consultations, prescriptions, and health summaries.
                        </p>
                    </div>

                    <div className="flex items-center gap-3">
                        <Button variant="outline" className="rounded-2xl h-12 gap-2 font-bold px-6">
                            <Download size={18} /> Export Records
                        </Button>
                    </div>
                </div>

                {/* Search & Filter Bar */}
                <div className="glass-card rounded-[2rem] p-4 flex flex-col md:flex-row gap-4 items-center shadow-depth-1 border-white/40">
                    <div className="relative flex-1 w-full">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground/50 h-4 w-4" />
                        <input
                            placeholder="Search by doctor, specialty, or date..."
                            className="w-full bg-white/50 h-14 pl-12 pr-6 rounded-2xl border-none text-sm font-medium focus:ring-2 focus:ring-primary/20 transition-all"
                        />
                    </div>
                    <Button variant="ghost" className="h-14 rounded-2xl gap-2 font-bold px-6">
                        <Filter size={18} /> Filters
                    </Button>
                </div>

                {/* History List */}
                <div className="space-y-6">
                    {history.length > 0 ? (
                        history.map((apt, index) => (
                            <motion.div
                                key={apt.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="group relative"
                            >
                                <div className="glass-card rounded-[2.5rem] p-8 shadow-depth-2 hover:shadow-depth-3 transition-all border-white/60 flex flex-col md:flex-row md:items-center gap-8">
                                    {/* Date Module */}
                                    <div className="flex flex-col items-center justify-center p-6 bg-primary/5 rounded-[2rem] min-w-[120px]">
                                        <span className="text-[10px] font-black uppercase tracking-widest text-primary/60 mb-1">
                                            {new Date(apt.date).toLocaleDateString(undefined, { month: 'short' })}
                                        </span>
                                        <span className="text-4xl font-black text-primary leading-none">
                                            {new Date(apt.date).getDate()}
                                        </span>
                                        <span className="text-[10px] font-black text-muted-foreground mt-1">
                                            {new Date(apt.date).getFullYear()}
                                        </span>
                                    </div>

                                    {/* Info Module */}
                                    <div className="flex-1 space-y-4">
                                        <div className="flex items-center gap-4 flex-wrap">
                                            <Badge className={cn(
                                                "px-4 py-1.5 rounded-full text-[10px] font-black border-none uppercase tracking-widest",
                                                apt.status === "completed" ? "bg-emerald-500/10 text-emerald-600" :
                                                    apt.status === "cancelled" ? "bg-red-500/10 text-red-600" :
                                                        "bg-blue-500/10 text-blue-600"
                                            )}>
                                                {apt.status}
                                            </Badge>
                                            <div className="flex items-center gap-2 text-muted-foreground font-bold text-xs uppercase tracking-widest">
                                                <Clock size={14} /> {apt.startTime}
                                            </div>
                                        </div>

                                        <div className="space-y-1">
                                            <h3 className="text-xl font-black text-foreground">{apt.doctorName}</h3>
                                            <p className="text-sm font-bold text-muted-foreground">{apt.speciality}</p>
                                        </div>
                                    </div>

                                    {/* Action Module */}
                                    <div className="flex items-center gap-4">
                                        <Button variant="outline" className="h-12 w-12 rounded-2xl p-0 border-primary/10 hover:bg-primary/5">
                                            <Clipboard size={18} className="text-primary" />
                                        </Button>
                                        <Button className="h-12 px-8 rounded-2xl bg-foreground text-background font-black gap-2 hover:scale-105 transition-transform shadow-depth-2">
                                            View Report <ExternalLink size={16} />
                                        </Button>
                                    </div>
                                </div>
                            </motion.div>
                        ))
                    ) : (
                        <div className="text-center py-20 bg-muted/20 rounded-[3rem] border-2 border-dashed border-border/40">
                            <History size={40} className="mx-auto text-muted-foreground/20 mb-4" />
                            <h3 className="text-lg font-bold text-muted-foreground">No records found</h3>
                            <p className="text-sm text-muted-foreground/60">Your future medical encounters will appear here.</p>
                        </div>
                    )}
                </div>
            </div>
        </DashboardLayout>
    );
}
