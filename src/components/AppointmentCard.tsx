"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Appointment } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Clock,
    Calendar,
    User,
    MoreHorizontal,
    X,
    RefreshCw,
    Stethoscope,
    Share2,
} from "lucide-react";
import { toast } from "sonner";

interface AppointmentCardProps {
    appointment: Appointment;
    variant?: "compact" | "full";
    onCancel?: (id: string) => void;
    onReschedule?: (id: string) => void;
    className?: string;
}

const statusConfig: Record<
    Appointment["status"],
    { label: string; className: string }
> = {
    scheduled: {
        label: "Scheduled",
        className: "bg-blue-50 text-blue-700 border-blue-200",
    },
    completed: {
        label: "Completed",
        className: "bg-emerald-50 text-emerald-700 border-emerald-200",
    },
    cancelled: {
        label: "Cancelled",
        className: "bg-red-50 text-red-700 border-red-200",
    },
    "no-show": {
        label: "No Show",
        className: "bg-amber-50 text-amber-700 border-amber-200",
    },
    "in-progress": {
        label: "In Progress",
        className: "bg-violet-50 text-violet-700 border-violet-200",
    },
};

const typeIcons: Record<Appointment["type"], string> = {
    consultation: "🩺",
    "follow-up": "🔄",
    emergency: "🚨",
    routine: "📋",
};

export function AppointmentCard({
    appointment,
    variant = "full",
    onCancel,
    onReschedule,
    className,
}: AppointmentCardProps) {
    const status = statusConfig[appointment.status];

    if (variant === "compact") {
        return (
            <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className={cn(
                    "flex items-center gap-3 rounded-xl border border-border bg-card p-3 shadow-depth-1 transition-all duration-200 hover:shadow-depth-2",
                    className
                )}
            >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-lg">
                    {typeIcons[appointment.type]}
                </div>
                <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">
                        {appointment.doctorName}
                    </p>
                    <p className="text-xs text-muted-foreground">
                        {appointment.startTime} — {appointment.speciality}
                    </p>
                </div>
                <Badge
                    variant="outline"
                    className={cn("text-[10px] shrink-0", status.className)}
                >
                    {status.label}
                </Badge>
            </motion.div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4, scale: 1.01 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className={cn(
                "group rounded-[2rem] border border-white/40 bg-white/40 backdrop-blur-md p-6 shadow-depth-2 transition-all duration-300 hover:shadow-depth-4 hover:bg-white/60",
                className
            )}
        >
            <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-xl">
                        {typeIcons[appointment.type]}
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold text-foreground">
                            {appointment.doctorName}
                        </h3>
                        <p className="text-xs text-muted-foreground flex items-center gap-1">
                            <Stethoscope size={12} />
                            {appointment.speciality}
                        </p>
                    </div>
                </div>
                <Badge
                    variant="outline"
                    className={cn("text-xs", status.className)}
                >
                    {status.label}
                </Badge>
            </div>

            <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar size={14} className="text-primary/60" />
                    <span>{new Date(appointment.date).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock size={14} className="text-primary/60" />
                    <span>
                        {appointment.startTime} — {appointment.endTime}
                    </span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <User size={14} className="text-primary/60" />
                    <span>{appointment.patientName}</span>
                </div>
            </div>

            {appointment.notes && (
                <p className="text-xs text-muted-foreground bg-muted/50 rounded-lg p-2.5 mb-4">
                    {appointment.notes}
                </p>
            )}

            {appointment.status === "scheduled" && (onCancel || onReschedule) && (
                <div className="flex gap-2 pt-2 border-t border-border">
                    {onReschedule && (
                        <Button
                            variant="outline"
                            size="sm"
                            className="flex-1 text-xs"
                            onClick={() => onReschedule(appointment.id)}
                        >
                            <RefreshCw size={12} className="mr-1" />
                            Reschedule
                        </Button>
                    )}
                    {onCancel && (
                        <Button
                            variant="outline"
                            size="sm"
                            className="flex-1 text-xs text-destructive hover:bg-destructive hover:text-white"
                            onClick={() => onCancel(appointment.id)}
                        >
                            <X size={12} className="mr-1" />
                            Cancel
                        </Button>
                    )}
                    <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 text-xs text-primary bg-primary/5 border-primary/20 hover:bg-primary/10"
                        onClick={async () => {
                            try {
                                const res = await fetch(`http://localhost:8000/api/appointments/${appointment.id}/sync-calendar`, { method: 'POST' });
                                const data = await res.json();
                                if (data.status === 'success' || data.status === 'mock_success') {
                                    toast.success("Successfully synced to Google Calendar!");
                                    if (data.link && data.link !== '#') window.open(data.link, '_blank');
                                }
                            } catch (e) {
                                toast.error("Calendar sync failed");
                            }
                        }}
                    >
                        <Share2 size={12} className="mr-1" />
                        Sync
                    </Button>
                </div>
            )}
        </motion.div>
    );
}
