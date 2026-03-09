"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Message } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import {
    MessageCircle,
    Check,
    CheckCheck,
    AlertCircle,
    ArrowUpRight,
    ArrowDownLeft,
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface MessageStatusCardProps {
    messages: Message[];
    className?: string;
}

const statusIcons: Record<Message["status"], React.ReactNode> = {
    sent: <Check size={12} className="text-muted-foreground" />,
    delivered: <CheckCheck size={12} className="text-blue-500" />,
    read: <CheckCheck size={12} className="text-emerald-500" />,
    failed: <AlertCircle size={12} className="text-red-500" />,
};

export function MessageStatusCard({
    messages,
    className,
}: MessageStatusCardProps) {
    return (
        <div
            className={cn(
                "glass-card-premium rounded-[2rem] shadow-depth-3 overflow-hidden border border-white/20 transition-all hover:shadow-depth-4",
                className
            )}
        >
            <div className="px-8 py-6 bg-white/5 border-b border-white/10">
                <h3 className="text-xl font-black text-foreground flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-xl">
                        <MessageCircle size={20} className="text-primary" />
                    </div>
                    Communications <span className="text-primary/70 italic font-medium">Log</span>
                </h3>
                <p className="text-xs text-muted-foreground/80 mt-1 font-bold uppercase tracking-widest">
                    Real-time Messaging Telemetry
                </p>
            </div>

            <div className="divide-y divide-border/50">
                {messages.slice(0, 6).map((msg, index) => (
                    <motion.div
                        key={msg.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="px-5 py-3 hover:bg-muted/20 transition-colors"
                    >
                        <div className="flex items-start gap-3">
                            <div
                                className={cn(
                                    "mt-0.5 flex h-7 w-7 items-center justify-center rounded-full shrink-0",
                                    msg.direction === "outbound"
                                        ? "bg-primary/10"
                                        : "bg-emerald-50"
                                )}
                            >
                                {msg.direction === "outbound" ? (
                                    <ArrowUpRight size={14} className="text-primary" />
                                ) : (
                                    <ArrowDownLeft size={14} className="text-emerald-600" />
                                )}
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-0.5">
                                    <span className="text-sm font-medium text-foreground">
                                        {msg.patientName}
                                    </span>
                                    <div className="flex items-center gap-1">
                                        {statusIcons[msg.status]}
                                        <span className="text-[10px] text-muted-foreground capitalize">
                                            {msg.status}
                                        </span>
                                    </div>
                                </div>
                                <p className="text-xs text-muted-foreground line-clamp-2">
                                    {msg.content}
                                </p>
                                <p className="text-[10px] text-muted-foreground/60 mt-1">
                                    {formatDistanceToNow(new Date(msg.timestamp), {
                                        addSuffix: true,
                                    })}
                                </p>
                            </div>
                            <Badge
                                variant="outline"
                                className="text-[9px] uppercase shrink-0"
                            >
                                {msg.type}
                            </Badge>
                        </div>
                    </motion.div>
                ))}
            </div>

            {messages.length === 0 && (
                <div className="px-5 py-12 text-center">
                    <p className="text-sm text-muted-foreground">No messages yet</p>
                </div>
            )}
        </div>
    );
}
