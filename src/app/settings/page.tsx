"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { DashboardLayout } from "@/components/DashboardLayout";
import { useAuthStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
    User,
    Mail,
    Phone,
    Lock,
    Bell,
    Calendar,
    MessageSquare,
    Webhook,
    Zap,
    Globe,
    Shield,
    Save,
    CheckCircle,
    ExternalLink,
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
    const { user } = useAuthStore();
    const [saved, setSaved] = useState(false);

    const handleSave = () => {
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    };

    return (
        <DashboardLayout>
            <div className="p-4 md:p-6 space-y-6 max-w-4xl">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h1 className="text-2xl font-bold text-foreground">Settings</h1>
                    <p className="text-sm text-muted-foreground mt-1">
                        Manage your account, integrations, and preferences
                    </p>
                </motion.div>

                {/* Profile Section */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 }}
                    className="rounded-2xl border border-border bg-card p-6 shadow-depth-2"
                >
                    <h2 className="text-sm font-semibold text-foreground mb-5 flex items-center gap-2">
                        <User size={16} className="text-primary" />
                        Profile Information
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label className="text-xs">Full Name</Label>
                            <Input
                                defaultValue={user?.name || "John Anderson"}
                                className="rounded-xl"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label className="text-xs">Email</Label>
                            <div className="relative">
                                <Mail
                                    size={14}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                                />
                                <Input
                                    defaultValue={user?.email || "john@email.com"}
                                    className="rounded-xl pl-9"
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label className="text-xs">Phone</Label>
                            <div className="relative">
                                <Phone
                                    size={14}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                                />
                                <Input
                                    defaultValue="+1-555-1001"
                                    className="rounded-xl pl-9"
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label className="text-xs">Role</Label>
                            <Input
                                defaultValue={user?.role || "patient"}
                                disabled
                                className="rounded-xl capitalize"
                            />
                        </div>
                    </div>
                </motion.div>

                {/* Notification Preferences */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="rounded-2xl border border-border bg-card p-6 shadow-depth-2"
                >
                    <h2 className="text-sm font-semibold text-foreground mb-5 flex items-center gap-2">
                        <Bell size={16} className="text-primary" />
                        Notification Preferences
                    </h2>
                    <div className="space-y-4">
                        {[
                            {
                                label: "Appointment Reminders",
                                desc: "Get notified before your appointments",
                                enabled: true,
                            },
                            {
                                label: "Waitlist Updates",
                                desc: "Notified when slots become available",
                                enabled: true,
                            },
                            {
                                label: "WhatsApp Notifications",
                                desc: "Receive booking updates via WhatsApp",
                                enabled: true,
                            },
                            {
                                label: "Email Notifications",
                                desc: "Receive summaries via email",
                                enabled: false,
                            },
                            {
                                label: "Cancellation Alerts",
                                desc: "Alert when appointments are cancelled",
                                enabled: true,
                            },
                        ].map((pref) => (
                            <div
                                key={pref.label}
                                className="flex items-center justify-between py-2"
                            >
                                <div>
                                    <p className="text-sm font-medium text-foreground">
                                        {pref.label}
                                    </p>
                                    <p className="text-xs text-muted-foreground">{pref.desc}</p>
                                </div>
                                <button
                                    className={cn(
                                        "relative h-6 w-11 rounded-full transition-colors",
                                        pref.enabled ? "bg-primary" : "bg-muted"
                                    )}
                                >
                                    <motion.div
                                        className="absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-depth-1"
                                        animate={{ left: pref.enabled ? "22px" : "2px" }}
                                        transition={{ type: "spring", stiffness: 300, damping: 25 }}
                                    />
                                </button>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Integrations */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 }}
                    className="rounded-2xl border border-border bg-card p-6 shadow-depth-2"
                >
                    <h2 className="text-sm font-semibold text-foreground mb-5 flex items-center gap-2">
                        <Webhook size={16} className="text-primary" />
                        Integrations
                    </h2>
                    <div className="space-y-4">
                        {[
                            {
                                name: "Google Calendar",
                                desc: "Sync doctor schedules and appointments",
                                icon: <Calendar size={18} />,
                                status: "connected",
                                color: "bg-emerald-50 text-emerald-600",
                            },
                            {
                                name: "WhatsApp Business",
                                desc: "Send automated notifications to patients",
                                icon: <MessageSquare size={18} />,
                                status: "connected",
                                color: "bg-emerald-50 text-emerald-600",
                            },
                            {
                                name: "n8n Automation",
                                desc: "Workflow automation for cancellation handling",
                                icon: <Zap size={18} />,
                                status: "connected",
                                color: "bg-emerald-50 text-emerald-600",
                            },
                            {
                                name: "Webhook API",
                                desc: "Custom webhook endpoints for external systems",
                                icon: <Globe size={18} />,
                                status: "configured",
                                color: "bg-blue-50 text-blue-600",
                            },
                        ].map((integration) => (
                            <div
                                key={integration.name}
                                className="flex items-center gap-4 rounded-xl border border-border/50 p-4 hover:bg-muted/20 transition-colors"
                            >
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                    {integration.icon}
                                </div>
                                <div className="flex-1">
                                    <p className="text-sm font-medium text-foreground">
                                        {integration.name}
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        {integration.desc}
                                    </p>
                                </div>
                                <Badge
                                    variant="outline"
                                    className={cn("text-[10px] capitalize", integration.color)}
                                >
                                    {integration.status}
                                </Badge>
                                <Button variant="ghost" size="icon" className="h-8 w-8">
                                    <ExternalLink size={14} />
                                </Button>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Security */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="rounded-2xl border border-border bg-card p-6 shadow-depth-2"
                >
                    <h2 className="text-sm font-semibold text-foreground mb-5 flex items-center gap-2">
                        <Shield size={16} className="text-primary" />
                        Security
                    </h2>
                    <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label className="text-xs">Current Password</Label>
                                <div className="relative">
                                    <Lock
                                        size={14}
                                        className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                                    />
                                    <Input
                                        type="password"
                                        placeholder="••••••••"
                                        className="rounded-xl pl-9"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label className="text-xs">New Password</Label>
                                <div className="relative">
                                    <Lock
                                        size={14}
                                        className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                                    />
                                    <Input
                                        type="password"
                                        placeholder="••••••••"
                                        className="rounded-xl pl-9"
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Shield size={12} />
                            <span>256-bit encryption · HIPAA compliant · SOC 2 certified</span>
                        </div>
                    </div>
                </motion.div>

                {/* Save Button */}
                <div className="flex justify-end gap-3">
                    <Button variant="outline" className="rounded-xl">
                        Cancel
                    </Button>
                    <Button
                        className="rounded-xl medical-gradient text-white gap-2"
                        onClick={handleSave}
                    >
                        {saved ? (
                            <>
                                <CheckCircle size={16} />
                                Saved!
                            </>
                        ) : (
                            <>
                                <Save size={16} />
                                Save Changes
                            </>
                        )}
                    </Button>
                </div>
            </div>
        </DashboardLayout>
    );
}
