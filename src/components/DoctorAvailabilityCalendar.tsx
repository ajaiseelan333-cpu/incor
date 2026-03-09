"use client";

import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
    Calendar as CalendarIcon,
    Clock,
    MapPin,
    User,
    CheckCircle,
    XCircle,
    AlertCircle,
    ChevronLeft,
    ChevronRight,
    Video,
    Phone
} from "lucide-react";

// Mock availability data
const DOCTOR_AVAILABILITY = {
    "D001": {
        name: "Dr. David Taylor",
        speciality: "Dermatology",
        schedule: {
            Monday: { available: true, slots: ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00"] },
            Tuesday: { available: true, slots: ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00"] },
            Wednesday: { available: true, slots: ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00"] },
            Thursday: { available: true, slots: ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00"] },
            Friday: { available: true, slots: ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00"] },
            Saturday: { available: false, slots: [] },
            Sunday: { available: false, slots: [] }
        },
        location: "New York Medical Center",
        consultationTypes: ["In-Person", "Video", "Phone"]
    },
    "D002": {
        name: "Dr. Jane Davis",
        speciality: "Pediatrics", 
        schedule: {
            Monday: { available: true, slots: ["08:00", "09:00", "10:00", "11:00", "14:00", "15:00"] },
            Tuesday: { available: true, slots: ["08:00", "09:00", "10:00", "11:00", "14:00", "15:00"] },
            Wednesday: { available: true, slots: ["08:00", "09:00", "10:00", "11:00", "14:00", "15:00"] },
            Thursday: { available: true, slots: ["08:00", "09:00", "10:00", "11:00", "14:00", "15:00"] },
            Friday: { available: true, slots: ["08:00", "09:00", "10:00", "11:00", "14:00", "15:00"] },
            Saturday: { available: false, slots: [] },
            Sunday: { available: false, slots: [] }
        },
        location: "Boston Children's Hospital",
        consultationTypes: ["In-Person", "Video"]
    },
    "D003": {
        name: "Dr. Jane Smith",
        speciality: "Pediatrics",
        schedule: {
            Monday: { available: true, slots: ["09:00", "10:00", "14:00", "15:00", "16:00"] },
            Tuesday: { available: false, slots: [] },
            Wednesday: { available: true, slots: ["09:00", "10:00", "14:00", "15:00", "16:00"] },
            Thursday: { available: false, slots: [] },
            Friday: { available: true, slots: ["09:00", "10:00", "14:00", "15:00", "16:00"] },
            Saturday: { available: true, slots: ["10:00", "11:00", "12:00"] },
            Sunday: { available: false, slots: [] }
        },
        location: "Los Angeles Pediatric Center",
        consultationTypes: ["In-Person", "Video", "Phone"]
    }
};

const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

interface DoctorAvailabilityCalendarProps {
    doctorId: string;
    onSlotSelect?: (date: string, time: string) => void;
}

export function DoctorAvailabilityCalendar({ doctorId, onSlotSelect }: DoctorAvailabilityCalendarProps) {
    const [currentMonth, setCurrentMonth] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
    const [consultationType, setConsultationType] = useState("In-Person");

    const doctorData = DOCTOR_AVAILABILITY[doctorId as keyof typeof DOCTOR_AVAILABILITY];

    const getDaysInMonth = (date: Date) => {
        const year = date.getFullYear();
        const month = date.getMonth();
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const daysInMonth = lastDay.getDate();
        const startingDayOfWeek = firstDay.getDay();

        const days = [];
        for (let i = 0; i < startingDayOfWeek; i++) {
            days.push(null);
        }
        for (let i = 1; i <= daysInMonth; i++) {
            days.push(new Date(year, month, i));
        }
        return days;
    };

    const getDayAvailability = (date: Date) => {
        if (!doctorData) return { available: false, slots: [] };
        const dayName = WEEKDAYS[date.getDay() === 0 ? 6 : date.getDay() - 1];
        return doctorData.schedule[dayName as keyof typeof doctorData.schedule] || { available: false, slots: [] };
    };

    const handleDateSelect = (date: Date) => {
        setSelectedDate(date);
        setSelectedSlot(null);
    };

    const handleSlotSelect = (time: string) => {
        if (!selectedDate) return;
        setSelectedSlot(time);
        const dateStr = selectedDate.toISOString().split('T')[0];
        onSlotSelect?.(dateStr, time);
    };

    const navigateMonth = (direction: number) => {
        setCurrentMonth(prev => new Date(prev.getFullYear(), prev.getMonth() + direction, 1));
    };

    const days = getDaysInMonth(currentMonth);

    if (!doctorData) {
        return (
            <div className="glass-card rounded-2xl p-8 text-center">
                <AlertCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-bold text-muted-foreground">Doctor availability not found</h3>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="text-center space-y-4">
                <div className="flex items-center justify-center gap-4 mb-4">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => navigateMonth(-1)}
                        className="rounded-xl"
                    >
                        <ChevronLeft size={16} />
                    </Button>
                    <h3 className="text-2xl font-bold">
                        {MONTHS[currentMonth.getMonth()]} {currentMonth.getFullYear()}
                    </h3>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => navigateMonth(1)}
                        className="rounded-xl"
                    >
                        <ChevronRight size={16} />
                    </Button>
                </div>
                
                <div className="flex items-center justify-center gap-6">
                    <div className="flex items-center gap-2">
                        <User size={20} className="text-primary" />
                        <span className="font-medium">{doctorData.name}</span>
                    </div>
                    <Badge variant="secondary" className="text-sm">
                        {doctorData.speciality}
                    </Badge>
                </div>
                
                <div className="flex items-center justify-center gap-2 text-muted-foreground">
                    <MapPin size={16} />
                    <span className="text-sm">{doctorData.location}</span>
                </div>
            </div>

            {/* Consultation Type Selector */}
            <div className="glass-card rounded-2xl p-6">
                <h4 className="text-lg font-bold mb-4">Consultation Type</h4>
                <div className="flex flex-wrap gap-3">
                    {doctorData.consultationTypes.map((type) => (
                        <Button
                            key={type}
                            variant={consultationType === type ? "default" : "outline"}
                            size="sm"
                            onClick={() => setConsultationType(type)}
                            className="rounded-xl flex items-center gap-2"
                        >
                            {type === "Video" && <Video size={16} />}
                            {type === "Phone" && <Phone size={16} />}
                            {type === "In-Person" && <MapPin size={16} />}
                            {type}
                        </Button>
                    ))}
                </div>
            </div>

            {/* Calendar Grid */}
            <div className="glass-card rounded-2xl p-6">
                {/* Weekday Headers */}
                <div className="grid grid-cols-7 gap-2 mb-4">
                    {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                        <div key={day} className="text-center text-sm font-bold text-muted-foreground py-2">
                            {day}
                        </div>
                    ))}
                </div>

                {/* Calendar Days */}
                <div className="grid grid-cols-7 gap-2">
                    {days.map((date, index) => {
                        if (!date) {
                            return <div key={`empty-${index}`} className="aspect-square" />;
                        }

                        const availability = getDayAvailability(date);
                        const isSelected = selectedDate?.toDateString() === date.toDateString();
                        const isPast = date.getTime() < new Date().setHours(0, 0, 0, 0);
                        const isToday = date.toDateString() === new Date().toDateString();

                        return (
                            <motion.div
                                key={date.toISOString()}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className={`
                                    aspect-square rounded-xl border-2 p-2 cursor-pointer transition-all
                                    ${isSelected ? 'border-primary bg-primary/10' : 'border-border/60'}
                                    ${isPast ? 'opacity-30 cursor-not-allowed' : 'hover:border-primary/50'}
                                    ${isToday ? 'ring-2 ring-primary/30' : ''}
                                    ${availability.available && !isPast ? 'hover:bg-primary/5' : ''}
                                `}
                                onClick={() => !isPast && availability.available && handleDateSelect(date)}
                            >
                                <div className="text-center">
                                    <div className={`
                                        text-sm font-medium
                                        ${isSelected ? 'text-primary' : isPast ? 'text-muted-foreground/50' : 'text-foreground'}
                                    `}>
                                        {date.getDate()}
                                    </div>
                                    {availability.available && !isPast && (
                                        <div className="flex justify-center mt-1">
                                            <CheckCircle size={12} className="text-green-500" />
                                        </div>
                                    )}
                                    {!availability.available && !isPast && (
                                        <div className="flex justify-center mt-1">
                                            <XCircle size={12} className="text-red-500" />
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>

            {/* Time Slots */}
            {selectedDate && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass-card rounded-2xl p-6"
                >
                    <h4 className="text-lg font-bold mb-4 flex items-center gap-2">
                        <Clock size={20} className="text-primary" />
                        Available times for {selectedDate.toLocaleDateString()}
                    </h4>
                    
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                        {getDayAvailability(selectedDate).slots.map((time) => (
                            <motion.div
                                key={time}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className={`
                                    p-3 rounded-xl border-2 cursor-pointer transition-all text-center
                                    ${selectedSlot === time 
                                        ? 'border-primary bg-primary text-primary-foreground' 
                                        : 'border-border/60 hover:border-primary hover:bg-primary/5'
                                    }
                                `}
                                onClick={() => handleSlotSelect(time)}
                            >
                                <div className="font-medium">{time}</div>
                            </motion.div>
                        ))}
                    </div>

                    {selectedSlot && (
                        <div className="mt-6 p-4 bg-primary/10 rounded-xl border border-primary/30">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="font-medium text-primary">
                                        Selected: {selectedDate.toLocaleDateString()} at {selectedSlot}
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                        {consultationType} consultation
                                    </p>
                                </div>
                                <Button className="rounded-xl medical-gradient text-white">
                                    Book Appointment
                                </Button>
                            </div>
                        </div>
                    )}
                </motion.div>
            )}

            {/* Legend */}
            <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                    <CheckCircle size={16} className="text-green-500" />
                    <span>Available</span>
                </div>
                <div className="flex items-center gap-2">
                    <XCircle size={16} className="text-red-500" />
                    <span>Unavailable</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded border-2 border-primary ring-2 ring-primary/30"></div>
                    <span>Today</span>
                </div>
            </div>
        </div>
    );
}
