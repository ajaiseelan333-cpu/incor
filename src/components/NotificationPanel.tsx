"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Notification } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Bell,
    CheckCircle,
    AlertCircle,
    Info,
    AlertTriangle,
    Check,
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface NotificationPanelProps {
    notifications: Notification[];
    onMarkRead?: (id: string) => void;
    onMarkAllRead?: () => void;
    className?: string;
}

const typeConfig: Record<
    Notification["type"],
    { icon: React.ReactNode; className: string }
> = {
    success: {
        icon: <CheckCircle size={16} />,
        className: "text-emerald-600 bg-emerald-50",
    },
    error: {
        icon: <AlertCircle size={16} />,
        className: "text-red-600 bg-red-50",
    },
    warning: {
        icon: <AlertTriangle size={16} />,
        className: "text-amber-600 bg-amber-50",
    },
    info: {
        icon: <Info size={16} />,
        className: "text-blue-600 bg-blue-50",
    },
};

export function NotificationPanel({
    notifications,
    onMarkRead,
    onMarkAllRead,
    className,
}: NotificationPanelProps) {
    const unreadCount = notifications.filter((n) => !n.read).length;

    return (
        <div
            className={cn(
                "rounded-2xl border border-border bg-card shadow-depth-2 overflow-hidden",
                className
            )}
        >
            <div className="flex items-center justify-between px-5 py-4 border-b border-border">
                <div>
                    <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                        <Bell size={16} className="text-primary" />
                        Notifications
                    </h3>
                    {unreadCount > 0 && (
                        <p className="text-xs text-muted-foreground mt-0.5">
                            {unreadCount} unread
                        </p>
                    )}
                </div>
                {unreadCount > 0 && onMarkAllRead && (
                    <Button
                        variant="ghost"
                        size="sm"
                        className="text-xs text-primary"
                        onClick={onMarkAllRead}
                    >
                        Mark all read
                    </Button>
                )}
            </div>

            <div className="divide-y divide-border/50 max-h-[400px] overflow-y-auto">
                {notifications.map((notif, index) => {
                    const config = typeConfig[notif.type];
                    return (
                        <motion.div
                            key={notif.id}
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.03 }}
                            className={cn(
                                "px-5 py-3.5 hover:bg-muted/20 transition-colors cursor-pointer",
                                !notif.read && "bg-primary/[0.02]"
                            )}
                            onClick={() => !notif.read && onMarkRead?.(notif.id)}
                        >
                            <div className="flex items-start gap-3">
                                <div
                                    className={cn(
                                        "mt-0.5 flex h-8 w-8 items-center justify-center rounded-lg shrink-0",
                                        config.className
                                    )}
                                >
                                    {config.icon}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2">
                                        <p
                                            className={cn(
                                                "text-sm font-medium",
                                                notif.read
                                                    ? "text-muted-foreground"
                                                    : "text-foreground"
                                            )}
                                        >
                                            {notif.title}
                                        </p>
                                        {!notif.read && (
                                            <span className="h-2 w-2 rounded-full bg-primary shrink-0" />
                                        )}
                                    </div>
                                    <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">
                                        {notif.message}
                                    </p>
                                    <p className="text-[10px] text-muted-foreground/60 mt-1">
                                        {formatDistanceToNow(new Date(notif.timestamp), {
                                            addSuffix: true,
                                        })}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            {notifications.length === 0 && (
                <div className="px-5 py-12 text-center">
                    <Bell size={24} className="mx-auto text-muted-foreground/30 mb-2" />
                    <p className="text-sm text-muted-foreground">
                        No notifications
                    </p>
                </div>
            )}
        </div>
    );
}
