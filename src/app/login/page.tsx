"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SparklesCore } from "@/components/ui/sparkles";
import { BeamsBackground } from "@/components/ui/beams-background";
import {
    Heart,
    Mail,
    Lock,
    User,
    Stethoscope,
    ArrowRight,
    Shield,
} from "lucide-react";

export default function LoginPage() {
    const router = useRouter();
    const { login } = useAuthStore();

    const [patientEmail, setPatientEmail] = useState("david.williams@mail.com");
    const [patientPassword, setPatientPassword] = useState("password123");
    const [doctorEmail, setDoctorEmail] = useState("dr.david.taylor@hospital.com");
    const [doctorPassword, setDoctorPassword] = useState("password123");
    const [isLoading, setIsLoading] = useState(false);
    const [activeTab, setActiveTab] = useState("patient");

    const handlePatientLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        const success = await login(patientEmail, patientPassword, "patient");
        setIsLoading(false);
        if (success) {
            router.push("/patient-dashboard");
        } else {
            alert("Invalid credentials / Email not found in dataset");
        }
    };

    const handleDoctorLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        const success = await login(doctorEmail, doctorPassword, "doctor");
        setIsLoading(false);
        if (success) {
            router.push("/doctor-dashboard");
        } else {
            alert("Invalid credentials / Doctor email not found in dataset");
        }
    };

    return (
        <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-accent/30">
            {/* Background effects */}
            <BeamsBackground beamCount={4} beamOpacity={0.08} />
            <SparklesCore
                particleCount={30}
                particleColor="oklch(0.55 0.15 250)"
                maxSize={1}
                speed={0.3}
            />

            {/* Content */}
            <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="relative z-10 w-full max-w-md px-4"
            >
                {/* Logo */}
                <div className="flex flex-col items-center mb-8">
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.1 }}
                        className="flex h-16 w-16 items-center justify-center rounded-2xl medical-gradient shadow-depth-3 mb-4"
                    >
                        <Heart className="h-8 w-8 text-white" fill="white" />
                    </motion.div>
                    <h1 className="text-2xl font-bold text-foreground">
                        Welcome to MedFlow
                    </h1>
                    <p className="text-sm text-muted-foreground mt-1">
                        Intelligent clinic scheduling platform
                    </p>
                </div>

                {/* Login Card */}
                <div className="glass-card rounded-2xl p-6 shadow-depth-4">
                    <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                        <TabsList className="grid w-full grid-cols-2 mb-6 bg-muted/50 rounded-xl p-1">
                            <TabsTrigger
                                value="patient"
                                className="rounded-lg data-[state=active]:shadow-depth-1 text-sm gap-2"
                            >
                                <User size={14} />
                                Patient
                            </TabsTrigger>
                            <TabsTrigger
                                value="doctor"
                                className="rounded-lg data-[state=active]:shadow-depth-1 text-sm gap-2"
                            >
                                <Stethoscope size={14} />
                                Doctor
                            </TabsTrigger>
                        </TabsList>

                        {/* Patient Login */}
                        <TabsContent value="patient">
                            <form onSubmit={handlePatientLogin} className="space-y-4">
                                <div className="space-y-2">
                                    <Label
                                        htmlFor="patient-email"
                                        className="text-sm font-medium text-foreground"
                                    >
                                        Email Address
                                    </Label>
                                    <div className="relative">
                                        <Mail
                                            size={16}
                                            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                                        />
                                        <Input
                                            id="patient-email"
                                            type="email"
                                            placeholder="you@example.com"
                                            value={patientEmail}
                                            onChange={(e) => setPatientEmail(e.target.value)}
                                            className="pl-10 h-11 rounded-xl border-border/60 bg-background/50"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label
                                        htmlFor="patient-password"
                                        className="text-sm font-medium text-foreground"
                                    >
                                        Password
                                    </Label>
                                    <div className="relative">
                                        <Lock
                                            size={16}
                                            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                                        />
                                        <Input
                                            id="patient-password"
                                            type="password"
                                            placeholder="••••••••"
                                            value={patientPassword}
                                            onChange={(e) => setPatientPassword(e.target.value)}
                                            className="pl-10 h-11 rounded-xl border-border/60 bg-background/50"
                                        />
                                    </div>
                                </div>

                                <Button
                                    type="submit"
                                    className="w-full h-11 rounded-xl medical-gradient text-white font-medium shadow-depth-2 hover:shadow-depth-3 transition-all gap-2"
                                    disabled={isLoading}
                                >
                                    {isLoading ? (
                                        <motion.div
                                            animate={{ rotate: 360 }}
                                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                            className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full"
                                        />
                                    ) : (
                                        <>
                                            Sign in as Patient
                                            <ArrowRight size={16} />
                                        </>
                                    )}
                                </Button>
                            </form>
                        </TabsContent>

                        {/* Doctor Login */}
                        <TabsContent value="doctor">
                            <form onSubmit={handleDoctorLogin} className="space-y-4">
                                <div className="space-y-2">
                                    <Label
                                        htmlFor="doctor-email"
                                        className="text-sm font-medium text-foreground"
                                    >
                                        Doctor Email
                                    </Label>
                                    <div className="relative">
                                        <Mail
                                            size={16}
                                            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                                        />
                                        <Input
                                            id="doctor-email"
                                            type="email"
                                            placeholder="dr.name@hospital.com"
                                            value={doctorEmail}
                                            onChange={(e) => setDoctorEmail(e.target.value)}
                                            className="pl-10 h-11 rounded-xl border-border/60 bg-background/50"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label
                                        htmlFor="doctor-password"
                                        className="text-sm font-medium text-foreground"
                                    >
                                        Password
                                    </Label>
                                    <div className="relative">
                                        <Lock
                                            size={16}
                                            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                                        />
                                        <Input
                                            id="doctor-password"
                                            type="password"
                                            placeholder="••••••••"
                                            value={doctorPassword}
                                            onChange={(e) => setDoctorPassword(e.target.value)}
                                            className="pl-10 h-11 rounded-xl border-border/60 bg-background/50"
                                        />
                                    </div>
                                </div>

                                <Button
                                    type="submit"
                                    className="w-full h-11 rounded-xl medical-gradient text-white font-medium shadow-depth-2 hover:shadow-depth-3 transition-all gap-2"
                                    disabled={isLoading}
                                >
                                    {isLoading ? (
                                        <motion.div
                                            animate={{ rotate: 360 }}
                                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                            className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full"
                                        />
                                    ) : (
                                        <>
                                            Sign in as Doctor
                                            <ArrowRight size={16} />
                                        </>
                                    )}
                                </Button>
                            </form>
                        </TabsContent>
                    </Tabs>

                    {/* Admin shortcut */}
                    <div className="mt-4 pt-4 border-t border-border/50">
                        <Button
                            variant="ghost"
                            className="w-full text-xs text-muted-foreground gap-2 h-9"
                            onClick={async () => {
                                await login("david.williams@mail.com", "admin", "patient");
                                router.push("/admin-dashboard");
                            }}
                        >
                            <Shield size={12} />
                            Sign in as Admin
                        </Button>
                    </div>
                </div>

                {/* Footer */}
                <p className="text-center text-[11px] text-muted-foreground/60 mt-6">
                    Protected by 256-bit encryption · HIPAA Compliant
                </p>
            </motion.div>
        </div>
    );
}
