"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { DashboardLayout } from "@/components/DashboardLayout";
import { useAuthStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
    Settings,
    User,
    Bell,
    Shield,
    CreditCard,
    Camera,
    Mail,
    Phone,
    MapPin,
    Save,
    Calendar,
    Heart
} from "lucide-react";
import { toast } from "sonner";

export default function ProfileSettings() {
    const { user } = useAuthStore();
    const [isLoading, setIsLoading] = useState(false);

    const handleSave = () => {
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            toast.success("Profile updated successfully!");
        }, 1000);
    };

    return (
        <DashboardLayout>
            <div className="max-w-5xl mx-auto p-8 space-y-12">
                {/* Header */}
                <div className="space-y-4">
                    <div className="flex items-center gap-3">
                        <div className="p-3 bg-primary/10 rounded-2xl">
                            <Settings className="h-6 w-6 text-primary" />
                        </div>
                        <h1 className="text-4xl font-black tracking-tighter">Settings</h1>
                    </div>
                    <p className="text-muted-foreground font-medium">
                        Manage your personal information, notification preferences, and account security.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                    {/* Navigation Sidebar */}
                    <div className="lg:col-span-4 space-y-4">
                        <div className="glass-card rounded-[2.5rem] p-4 shadow-depth-1 space-y-2 border-white/40">
                            {[
                                { icon: User, label: "Personal Info", active: true },
                                { icon: Bell, label: "Notifications", active: false },
                                { icon: Shield, label: "Security", active: false },
                                { icon: CreditCard, label: "Billing", active: false },
                                { icon: Calendar, label: "Preferences", active: false },
                            ].map((item, i) => (
                                <Button
                                    key={i}
                                    variant="ghost"
                                    className={`w-full justify-start gap-4 rounded-2xl h-14 px-6 font-bold transition-all ${item.active
                                            ? "bg-primary/10 text-primary shadow-depth-1"
                                            : "text-muted-foreground hover:bg-primary/5 hover:text-primary"
                                        }`}
                                >
                                    <item.icon size={20} />
                                    {item.label}
                                </Button>
                            ))}
                        </div>

                        {/* Quick Health Status Card */}
                        <div className="glass-card rounded-[2.5rem] p-8 shadow-depth-2 bg-gradient-to-br from-primary/5 to-transparent border-white/40">
                            <h3 className="text-sm font-black uppercase tracking-widest text-primary/60 mb-6">Patient Status</h3>
                            <div className="space-y-4">
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-muted-foreground font-bold italic">Membership</span>
                                    <span className="font-black text-foreground">Premium Core</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-muted-foreground font-bold italic">Verification</span>
                                    <span className="text-emerald-500 font-extrabold flex items-center gap-1">
                                        Verified
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Main Settings Form */}
                    <div className="lg:col-span-8 space-y-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="glass-card rounded-[3rem] p-10 shadow-depth-3 space-y-10 border-white/60"
                        >
                            {/* Profile Photo */}
                            <div className="flex items-center gap-8 pb-8 border-b border-primary/10">
                                <div className="relative group cursor-pointer">
                                    <Avatar className="h-24 w-24 border-4 border-white shadow-depth-3 transition-transform group-hover:scale-105">
                                        <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.name || 'User'}`} />
                                        <AvatarFallback className="bg-primary/10 text-primary font-black text-xl">
                                            {user?.name?.[0] || 'U'}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                        <Camera className="text-white h-6 w-6" />
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <h2 className="text-xl font-black">{user?.name || "Patient Name"}</h2>
                                    <p className="text-xs text-muted-foreground font-bold font-mono tracking-tighter italic uppercase">{user?.role || "Verified Member"}</p>
                                    <Button variant="link" className="p-0 h-auto text-primary font-black text-xs">Change Avatar</Button>
                                </div>
                            </div>

                            {/* Form Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-3">
                                    <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-2">Full Name</Label>
                                    <Input
                                        defaultValue={user?.name}
                                        className="h-14 rounded-2xl bg-white/50 border-white/80 font-bold px-6 focus:ring-primary/20"
                                    />
                                </div>
                                <div className="space-y-3">
                                    <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-2">Email Address</Label>
                                    <div className="relative">
                                        <Mail size={16} className="absolute left-6 top-1/2 -translate-y-1/2 text-primary/40" />
                                        <Input
                                            defaultValue={user?.email || "patient@medflow.ai"}
                                            className="h-14 rounded-2xl bg-white/50 border-white/80 font-bold pl-14 pr-6 focus:ring-primary/20"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-2">Phone Number</Label>
                                    <div className="relative">
                                        <Phone size={16} className="absolute left-6 top-1/2 -translate-y-1/2 text-primary/40" />
                                        <Input
                                            defaultValue="+1 (555) 0123-4567"
                                            className="h-14 rounded-2xl bg-white/50 border-white/80 font-bold pl-14 pr-6 focus:ring-primary/20"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-2">Location</Label>
                                    <div className="relative">
                                        <MapPin size={16} className="absolute left-6 top-1/2 -translate-y-1/2 text-primary/40" />
                                        <Input
                                            defaultValue="San Francisco, CA"
                                            className="h-14 rounded-2xl bg-white/50 border-white/80 font-bold pl-14 pr-6 focus:ring-primary/20"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* CTA */}
                            <div className="pt-8 flex justify-end gap-4 border-t border-primary/10">
                                <Button variant="ghost" className="rounded-2xl h-14 px-8 font-black">Discard Changes</Button>
                                <Button
                                    onClick={handleSave}
                                    disabled={isLoading}
                                    className="h-14 px-10 rounded-2xl bg-foreground text-background font-black gap-2 hover:scale-105 transition-transform shadow-depth-3 min-w-[180px]"
                                >
                                    {isLoading ? <span className="animate-pulse">Saving...</span> : <><Save size={18} /> Update Profile</>}
                                </Button>
                            </div>
                        </motion.div>

                        {/* Security Extra Card */}
                        <div className="glass-card rounded-[2.5rem] p-8 border-white/40 flex items-center justify-between">
                            <div className="flex items-center gap-6">
                                <div className="h-14 w-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center">
                                    <Shield className="text-emerald-500" />
                                </div>
                                <div>
                                    <h4 className="font-black">Two-Factor Authentication</h4>
                                    <p className="text-sm text-muted-foreground font-medium">Add an extra layer of security to your health data.</p>
                                </div>
                            </div>
                            <Button variant="outline" className="rounded-2xl font-black h-12 px-6 border-primary/20 text-primary">Enable</Button>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
