"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import {
    Calendar,
    Clock,
    CheckCircle,
    XCircle,
    AlertCircle,
    User,
    DollarSign,
    Loader2,
} from "lucide-react";
import { format, addDays, isPast, isToday, setHours, setMinutes } from "date-fns";
import { useAppointmentStore, useWaitlistStore, useAuthStore } from "@/lib/store";
import { toast } from "sonner";

interface BookingModalProps {
    isOpen: boolean;
    onClose: () => void;
    doctor: {
        id: string;
        name: string;
        speciality: string;
        rating: number;
        experience: number;
        consultationFee: number;
        availability?: Array<{
            dayOfWeek: number;
            startTime: string;
            endTime: string;
        }>;
    };
}

// Generate time slots for a specific date
function generateTimeSlots(doctor: any, date: Date) {
    if (!doctor.availability) return [];
    
    const dayOfWeek = date.getDay();
    const dayAvailability = doctor.availability.find((a: any) => a.dayOfWeek === dayOfWeek);
    
    if (!dayAvailability) return [];
    
    const slots = [];
    const [startHour, startMin] = dayAvailability.startTime.split(":").map(Number);
    const [endHour, endMin] = dayAvailability.endTime.split(":").map(Number);
    
    let currentTime = setHours(setMinutes(date, startMin), startHour);
    const endTime = setHours(setMinutes(date, endMin), endHour);
    
    while (currentTime < endTime) {
        slots.push({
            time: format(currentTime, "HH:mm"),
            available: Math.random() > 0.3, // Simulate availability
        });
        currentTime = addDays(currentTime, 0);
        currentTime = setMinutes(currentTime, currentTime.getMinutes() + 30);
    }
    
    return slots;
}

export function BookingModal({ isOpen, onClose, doctor }: BookingModalProps) {
    const { user } = useAuthStore();
    const { appointments, addAppointment } = useAppointmentStore();
    const { addToWaitlist } = useWaitlistStore();
    
    const [selectedDate, setSelectedDate] = useState<Date>(addDays(new Date(), 1));
    const [selectedTime, setSelectedTime] = useState<string | null>(null);
    const [isChecking, setIsChecking] = useState(false);
    const [isBooking, setIsBooking] = useState(false);
    const [bookingResult, setBookingResult] = useState<'available' | 'waitlist' | null>(null);

    // Generate calendar days
    const calendarDays = useMemo(() => {
        const days = [];
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        for (let i = 0; i < 30; i++) {
            const date = addDays(today, i);
            days.push(date);
        }
        return days;
    }, []);

    // Generate time slots for selected date
    const timeSlots = useMemo(() => {
        return generateTimeSlots(doctor, selectedDate);
    }, [doctor, selectedDate]);

    // Check if doctor is available at selected time
    const checkAvailability = async () => {
        if (!selectedTime) return;
        
        setIsChecking(true);
        
        // Simulate API call to check availability
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const selectedSlot = timeSlots.find(slot => slot.time === selectedTime);
        if (selectedSlot && selectedSlot.available) {
            setBookingResult('available');
        } else {
            setBookingResult('waitlist');
        }
        
        setIsChecking(false);
    };

    // Handle booking
    const handleBooking = async () => {
        if (!selectedTime || !bookingResult) return;
        
        setIsBooking(true);
        
        if (bookingResult === 'available') {
            // Create appointment
            const [hours, minutes] = selectedTime.split(":").map(Number);
            const endTime = format(
                setMinutes(setHours(selectedDate, hours), minutes + 30),
                "HH:mm"
            );
            
            addAppointment({
                id: `apt-${Date.now()}`,
                patientId: user?.id || "pat-001",
                patientName: user?.name || "Patient",
                doctorId: doctor.id,
                doctorName: doctor.name,
                speciality: doctor.speciality,
                date: format(selectedDate, "yyyy-MM-dd"),
                startTime: selectedTime,
                endTime,
                status: "scheduled",
                type: "consultation",
                createdAt: new Date().toISOString(),
            });
            
            toast.success("Appointment booked successfully!");
        } else {
            // Add to waitlist
            addToWaitlist({
                id: `wait-${Date.now()}`,
                patientId: user?.id || "pat-001",
                patientName: user?.name || "Patient",
                patientPhone: "+1 (555) 000-0000", // Default phone number
                doctorId: doctor.id,
                doctorName: doctor.name,
                speciality: doctor.speciality,
                preferredDate: format(selectedDate, "yyyy-MM-dd"),
                preferredTimeSlot: 'any', // Convert specific time to general slot
                urgency: 5, // Default urgency
                distance: 0, // Default distance
                waitingSince: new Date().toISOString(),
                priorityScore: 0, // Will be calculated
                status: 'waiting',
            });
            
            toast.success("Added to waitlist! We'll notify you when a slot becomes available.");
        }
        
        setIsBooking(false);
        onClose();
    };

    const resetBooking = () => {
        setSelectedTime(null);
        setBookingResult(null);
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle className="text-xl font-bold">
                        Book Appointment with {doctor.name}
                    </DialogTitle>
                </DialogHeader>

                <div className="space-y-6">
                    {/* Doctor Info */}
                    <div className="flex items-center gap-4 p-4 rounded-xl bg-muted/30">
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-bold">
                            {doctor.name.split(" ").pop()?.[0]}
                        </div>
                        <div className="flex-1">
                            <h3 className="font-semibold">{doctor.name}</h3>
                            <p className="text-sm text-muted-foreground">{doctor.speciality}</p>
                            <div className="flex items-center gap-2 mt-1">
                                <span className="text-sm font-medium text-primary">
                                    ${doctor.consultationFee}
                                </span>
                                <span className="text-xs text-muted-foreground">•</span>
                                <span className="text-xs text-muted-foreground">
                                    {doctor.experience} years exp
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Date Selection */}
                    <div>
                        <h4 className="font-semibold mb-3 flex items-center gap-2">
                            <Calendar size={16} />
                            Select Date
                        </h4>
                        <div className="grid grid-cols-7 gap-2">
                            {calendarDays.map((date) => {
                                const isDatePast = isPast(date) && !isToday(date);
                                const isSelected = selectedDate.toDateString() === date.toDateString();
                                const hasAvailability = generateTimeSlots(doctor, date).length > 0;
                                
                                return (
                                    <motion.button
                                        key={date.toISOString()}
                                        whileHover={{ scale: isDatePast ? 1 : 1.05 }}
                                        whileTap={{ scale: isDatePast ? 1 : 0.95 }}
                                        onClick={() => !isDatePast && setSelectedDate(date)}
                                        disabled={isDatePast || !hasAvailability}
                                        className={`
                                            p-2 rounded-lg border text-xs font-medium transition-all
                                            ${isSelected 
                                                ? 'bg-primary text-primary-foreground border-primary' 
                                                : isDatePast || !hasAvailability
                                                    ? 'bg-muted/30 text-muted-foreground/40 cursor-not-allowed'
                                                    : 'border-border hover:border-primary hover:bg-primary/5'
                                            }
                                        `}
                                    >
                                        <div>{format(date, "d")}</div>
                                        <div className="text-xs opacity-70">{format(date, "EEE")}</div>
                                    </motion.button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Time Selection */}
                    <div>
                        <h4 className="font-semibold mb-3 flex items-center gap-2">
                            <Clock size={16} />
                            Select Time
                        </h4>
                        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                            {timeSlots.map((slot) => (
                                <motion.button
                                    key={slot.time}
                                    whileHover={slot.available ? { scale: 1.05 } : {}}
                                    whileTap={slot.available ? { scale: 0.95 } : {}}
                                    onClick={() => slot.available && setSelectedTime(slot.time)}
                                    disabled={!slot.available}
                                    className={`
                                        p-3 rounded-xl border text-sm font-medium transition-all
                                        ${selectedTime === slot.time
                                            ? 'bg-primary text-primary-foreground border-primary'
                                            : slot.available
                                                ? 'border-border hover:border-primary hover:bg-primary/5'
                                                : 'border-border/50 bg-muted/30 text-muted-foreground/40 cursor-not-allowed line-through'
                                        }
                                    `}
                                >
                                    {slot.time}
                                    {!slot.available && (
                                        <div className="text-xs opacity-70">Busy</div>
                                    )}
                                </motion.button>
                            ))}
                        </div>
                    </div>

                    {/* Availability Check Result */}
                    {bookingResult && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`
                                p-4 rounded-xl border
                                ${bookingResult === 'available' 
                                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                                    : 'bg-amber-50 border-amber-200 text-amber-800'
                                }
                            `}
                        >
                            <div className="flex items-center gap-3">
                                {bookingResult === 'available' ? (
                                    <CheckCircle size={20} />
                                ) : (
                                    <AlertCircle size={20} />
                                )}
                                <div>
                                    <p className="font-medium">
                                        {bookingResult === 'available' 
                                            ? 'Slot Available!' 
                                            : 'Doctor Busy - Waitlist Available'
                                        }
                                    </p>
                                    <p className="text-sm opacity-80">
                                        {bookingResult === 'available'
                                            ? 'You can book this appointment.'
                                            : 'You will be added to the waitlist and notified when a slot opens.'
                                        }
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {/* Actions */}
                    <div className="flex gap-3 pt-4 border-t">
                        <Button
                            variant="outline"
                            onClick={onClose}
                            className="flex-1"
                        >
                            Cancel
                        </Button>
                        
                        {!selectedTime ? (
                            <Button
                                disabled
                                className="flex-1"
                            >
                                Select Time
                            </Button>
                        ) : !bookingResult ? (
                            <Button
                                onClick={checkAvailability}
                                disabled={isChecking}
                                className="flex-1 medical-gradient text-white"
                            >
                                {isChecking ? (
                                    <Loader2 size={16} className="animate-spin" />
                                ) : (
                                    'Check Availability'
                                )}
                            </Button>
                        ) : (
                            <Button
                                onClick={handleBooking}
                                disabled={isBooking}
                                className="flex-1 medical-gradient text-white"
                            >
                                {isBooking ? (
                                    <Loader2 size={16} className="animate-spin" />
                                ) : bookingResult === 'available' ? (
                                    'Book Appointment'
                                ) : (
                                    'Join Waitlist'
                                )}
                            </Button>
                        )}
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
