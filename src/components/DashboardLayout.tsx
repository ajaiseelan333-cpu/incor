"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useAuthStore, useNotificationStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
    Calendar,
    LayoutDashboard,
    Users,
    ClipboardList,
    BarChart3,
    Settings,
    LogOut,
    Menu,
    Bell,
    Clock,
    Activity,
    Heart,
    MessageSquare,
    Stethoscope,
    X,
} from "lucide-react";
import { VirtualReceptionist } from "@/components/VirtualReceptionist";

interface NavItem {
    label: string;
    href: string;
    icon: React.ReactNode;
    badge?: number;
}

const patientNav: NavItem[] = [
    { label: "Dashboard", href: "/patient-dashboard", icon: <LayoutDashboard size={20} /> },
    { label: "Symptom Analysis", href: "/symptom-analysis", icon: <Stethoscope size={20} /> },
    { label: "Medical History", href: "/appointment-history", icon: <MessageSquare size={20} /> },
    { label: "Profile Settings", href: "/profile-settings", icon: <Settings size={20} /> },
];

const doctorNav: NavItem[] = [
    { label: "Dashboard", href: "/doctor-dashboard", icon: <LayoutDashboard size={20} /> },
    { label: "Appointments", href: "/appointment-booking", icon: <Calendar size={20} /> },
    { label: "Waitlist", href: "/waitlist-management", icon: <ClipboardList size={20} /> },
    { label: "Patients", href: "/patient-dashboard", icon: <Users size={20} /> },
    { label: "Analytics", href: "/analytics", icon: <BarChart3 size={20} /> },
    { label: "Settings", href: "/settings", icon: <Settings size={20} /> },
];

const adminNav: NavItem[] = [
    { label: "Dashboard", href: "/admin-dashboard", icon: <LayoutDashboard size={20} /> },
    { label: "Appointments", href: "/appointment-booking", icon: <Calendar size={20} /> },
    { label: "Waitlist", href: "/waitlist-management", icon: <ClipboardList size={20} /> },
    { label: "System Logs", href: "/admin-dashboard", icon: <Activity size={20} /> },
    { label: "Analytics", href: "/analytics", icon: <BarChart3 size={20} /> },
    { label: "Settings", href: "/settings", icon: <Settings size={20} /> },
];

function getNavItems(role: string): NavItem[] {
    switch (role) {
        case "doctor":
            return doctorNav;
        case "admin":
            return adminNav;
        default:
            return patientNav;
    }
}

function SidebarContent({
    navItems,
    pathname,
    onNavigate,
}: {
    navItems: NavItem[];
    pathname: string;
    onNavigate?: () => void;
}) {
    const { user, logout } = useAuthStore();

    return (
        <div className="flex h-full flex-col">
            {/* Logo */}
            <div className="flex items-center gap-3 px-6 py-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl medical-gradient shadow-depth-2">
                    <Heart className="h-5 w-5 text-white" fill="white" />
                </div>
                <div>
                    <h1 className="text-lg font-bold tracking-tight text-foreground">
                        MedFlow
                    </h1>
                    <p className="text-[11px] font-medium text-muted-foreground">
                        AI Scheduling
                    </p>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 space-y-2 px-4 py-6 overflow-y-auto">
                {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            onClick={onNavigate}
                            className={cn(
                                "group relative flex items-center gap-3 rounded-2xl px-4 py-4 text-sm font-bold transition-all duration-500",
                                isActive
                                    ? "text-primary tracking-tight"
                                    : "text-muted-foreground/60 hover:text-primary"
                            )}
                        >
                            {isActive && (
                                <motion.div
                                    layoutId="activeNav"
                                    className="absolute inset-0 rounded-2xl bg-white/80 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.1)] border border-primary/10"
                                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                                />
                            )}
                            <div className={cn(
                                "relative z-10 p-2.5 rounded-xl transition-all duration-500",
                                isActive
                                    ? "bg-primary text-white shadow-[0_0_20px_rgba(var(--primary-rgb),0.3)]"
                                    : "bg-muted/50 group-hover:bg-primary/10 group-hover:scale-110"
                            )}>
                                {React.isValidElement(item.icon) ? React.cloneElement(item.icon as React.ReactElement<any>, { size: 18 }) : item.icon}
                            </div>
                            <span className="relative z-10 tracking-tight">{item.label}</span>
                            {item.badge && (
                                <Badge
                                    className="relative z-10 ml-auto h-5 min-w-[20px] rounded-full px-1.5 text-[10px] bg-red-500 text-white border-none font-black"
                                >
                                    {item.badge}
                                </Badge>
                            )}
                        </Link>
                    );
                })}

                {/* System Health Module (Sidebar) */}
                <div className="mt-8 px-4 py-6 rounded-3xl bg-primary/5 border border-primary/10">
                    <div className="flex items-center justify-between mb-4">
                        <p className="text-[10px] font-black uppercase tracking-widest text-primary/60">System Health</p>
                        <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                    </div>
                    <div className="space-y-3">
                        <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: "84%" }}
                                className="h-full bg-primary rounded-full transition-all duration-1000"
                            />
                        </div>
                        <div className="flex justify-between text-[10px] font-bold text-muted-foreground uppercase">
                            <span>Uptime</span>
                            <span className="text-foreground">99.9%</span>
                        </div>
                    </div>
                </div>
            </nav>

            {/* User section */}
            <div className="mt-auto px-4 pb-8 pt-4">
                <div className="flex flex-col gap-4 rounded-3xl glass-card p-5 border-white/40 shadow-depth-3">
                    <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10 border-2 border-white shadow-depth-2">
                            <AvatarFallback className="bg-primary/20 text-primary font-bold">
                                {user?.name?.split(" ").map(n => n[0]).join("") || "U"}
                            </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-bold text-foreground truncate">{user?.name || "User"}</p>
                            <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">{user?.role || "Patient"}</p>
                        </div>
                    </div>
                    <Button
                        variant="ghost"
                        onClick={logout}
                        className="w-full justify-start gap-2 rounded-xl text-muted-foreground hover:bg-red-50 hover:text-red-600 transition-colors h-11"
                    >
                        <LogOut size={16} />
                        <span className="font-bold text-sm">Sign Out</span>
                    </Button>
                </div>
            </div>
        </div>
    );
}

export function DashboardLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const { user } = useAuthStore();
    const { unreadCount } = useNotificationStore();
    const [mobileOpen, setMobileOpen] = useState(false);

    const navItems = getNavItems(user?.role || "patient");

    return (
        <div className="flex h-screen bg-background">
            {/* Desktop Sidebar */}
            <aside className="hidden md:flex md:w-64 md:flex-col border-r border-border glass-sidebar">
                <SidebarContent navItems={navItems} pathname={pathname} />
            </aside>

            {/* Mobile Sidebar */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                <SheetContent side="left" className="w-64 p-0 glass-sidebar">
                    <SidebarContent
                        navItems={navItems}
                        pathname={pathname}
                        onNavigate={() => setMobileOpen(false)}
                    />
                </SheetContent>
            </Sheet>

            {/* Main Content */}
            <div className="flex flex-1 flex-col overflow-hidden relative">
                {/* Top Bar */}
                <header className="flex h-20 items-center justify-between px-6 md:px-10 z-20">
                    <div className="flex items-center gap-3">
                        <Button
                            variant="ghost"
                            size="icon"
                            className="md:hidden"
                            onClick={() => setMobileOpen(true)}
                        >
                            <Menu size={20} />
                        </Button>
                        <div>
                            <h2 className="text-lg font-semibold text-foreground">
                                {navItems.find((n) => n.href === pathname)?.label || "Dashboard"}
                            </h2>
                            <p className="text-xs text-muted-foreground">
                                {new Date().toLocaleDateString("en-US", {
                                    weekday: "long",
                                    year: "numeric",
                                    month: "long",
                                    day: "numeric",
                                })}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <Button
                            variant="ghost"
                            size="icon"
                            className="relative"
                        >
                            <Bell size={20} />
                            {unreadCount > 0 && (
                                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-bold text-white">
                                    {unreadCount}
                                </span>
                            )}
                        </Button>
                        <Avatar className="h-8 w-8 shadow-depth-1 md:hidden">
                            <AvatarFallback className="bg-primary/10 text-primary text-xs font-semibold">
                                {user?.name
                                    ?.split(" ")
                                    .map((n) => n[0])
                                    .join("") || "U"}
                            </AvatarFallback>
                        </Avatar>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 overflow-y-auto">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={pathname}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.2, ease: "easeInOut" }}
                            className="h-full"
                        >
                            {children}
                        </motion.div>
                    </AnimatePresence>
                </main>

                {/* Human-Centered AI Concierge ( Sarah ) */}
                {user?.role === "patient" && <VirtualReceptionist />}
            </div>
        </div>
    );
}
