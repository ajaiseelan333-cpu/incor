"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { WaitlistEntry } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import {
    Clock,
    MapPin,
    AlertTriangle,
    ArrowUp,
    Phone,
    CheckCircle,
    Loader2,
    Bell,
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface WaitlistTableProps {
    entries: WaitlistEntry[];
    className?: string;
    onNotify?: (id: string) => void;
}

const statusConfig: Record<
    WaitlistEntry["status"],
    { label: string; icon: React.ReactNode; className: string }
> = {
    waiting: {
        label: "Waiting",
        icon: <Clock size={12} />,
        className: "bg-amber-50 text-amber-700 border-amber-200",
    },
    notified: {
        label: "Notified",
        icon: <Bell size={12} />,
        className: "bg-blue-50 text-blue-700 border-blue-200",
    },
    confirmed: {
        label: "Confirmed",
        icon: <CheckCircle size={12} />,
        className: "bg-emerald-50 text-emerald-700 border-emerald-200",
    },
    expired: {
        label: "Expired",
        icon: <Clock size={12} />,
        className: "bg-gray-50 text-gray-500 border-gray-200",
    },
};

export function WaitlistTable({ entries, className, onNotify }: WaitlistTableProps) {
    return (
        <div
            className={cn(
                "glass-card-premium rounded-[2rem] shadow-depth-3 overflow-hidden border border-white/20 transition-all hover:shadow-depth-4",
                className
            )}
        >
            {/* Header */}
            <div className="px-8 py-6 bg-white/5 border-b border-white/10 flex items-center justify-between">
                <div>
                    <h3 className="text-xl font-black text-foreground flex items-center gap-3">
                        <div className="p-2 bg-primary/10 rounded-xl">
                            <ClipboardIcon className="h-5 w-5 text-primary" />
                        </div>
                        Waitlist <span className="text-primary/70 italic font-medium">Tactical Queue</span>
                    </h3>
                    <p className="text-xs text-muted-foreground/80 mt-1 font-bold uppercase tracking-widest">
                        {entries.length} Active System Entries
                    </p>
                </div>
                <div className="flex gap-2">
                    <Badge className="bg-emerald-500/10 text-emerald-600 border-none px-3 font-bold">LIVE</Badge>
                </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="border-b border-border bg-muted/30">
                            <th className="px-4 py-2.5 text-left text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                                #
                            </th>
                            <th className="px-4 py-2.5 text-left text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                                Patient
                            </th>
                            <th className="px-4 py-2.5 text-left text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                                Doctor
                            </th>
                            <th className="px-4 py-2.5 text-left text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                                Priority
                            </th>
                            <th className="px-4 py-2.5 text-left text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                                Urgency
                            </th>
                            <th className="px-4 py-2.5 text-left text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                                Waiting
                            </th>
                            <th className="px-4 py-2.5 text-left text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                                Status
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {entries.map((entry, index) => {
                            const status = statusConfig[entry.status];
                            return (
                                <motion.tr
                                    key={entry.id}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                    className="border-b border-border/50 hover:bg-muted/20 transition-colors"
                                >
                                    <td className="px-4 py-3">
                                        <div
                                            className={cn(
                                                "flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold",
                                                index === 0
                                                    ? "bg-amber-100 text-amber-700"
                                                    : index === 1
                                                        ? "bg-gray-100 text-gray-600"
                                                        : index === 2
                                                            ? "bg-orange-50 text-orange-600"
                                                            : "bg-muted text-muted-foreground"
                                            )}
                                        >
                                            {index + 1}
                                        </div>
                                    </td>
                                    <td className="px-4 py-3">
                                        <div>
                                            <p className="text-sm font-medium text-foreground">
                                                {entry.patientName}
                                            </p>
                                            <p className="text-xs text-muted-foreground flex items-center gap-1">
                                                <Phone size={10} />
                                                {entry.patientPhone}
                                            </p>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3">
                                        <div>
                                            <p className="text-sm text-foreground">{entry.doctorName}</p>
                                            <p className="text-xs text-muted-foreground">
                                                {entry.speciality}
                                            </p>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3">
                                        <div className="flex items-center gap-1">
                                            <ArrowUp
                                                size={12}
                                                className={cn(
                                                    entry.priorityScore > 6
                                                        ? "text-red-500"
                                                        : entry.priorityScore > 4
                                                            ? "text-amber-500"
                                                            : "text-muted-foreground"
                                                )}
                                            />
                                            <span className="text-sm font-semibold text-foreground">
                                                {entry.priorityScore.toFixed(1)}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3">
                                        <div className="flex items-center gap-1.5">
                                            <div className="h-1.5 w-16 rounded-full bg-muted overflow-hidden">
                                                <div
                                                    className={cn(
                                                        "h-full rounded-full transition-all",
                                                        entry.urgency >= 8
                                                            ? "bg-red-400"
                                                            : entry.urgency >= 5
                                                                ? "bg-amber-400"
                                                                : "bg-emerald-400"
                                                    )}
                                                    style={{ width: `${entry.urgency * 10}%` }}
                                                />
                                            </div>
                                            <span className="text-xs text-muted-foreground">
                                                {entry.urgency}/10
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3">
                                        <span className="text-xs text-muted-foreground">
                                            {formatDistanceToNow(new Date(entry.waitingSince), {
                                                addSuffix: true,
                                            })}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3">
                                        <Badge
                                            variant="outline"
                                            className={cn(
                                                "text-[10px] gap-1",
                                                status.className
                                            )}
                                        >
                                            {status.icon}
                                            {status.label}
                                        </Badge>
                                    </td>
                                </motion.tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            {entries.length === 0 && (
                <div className="px-5 py-12 text-center">
                    <p className="text-sm text-muted-foreground">No patients in waitlist</p>
                </div>
            )}
        </div>
    );
}

function ClipboardIcon({ className }: { className?: string }) {
    return (
        <svg
            className={className}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
            <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
        </svg>
    );
}
