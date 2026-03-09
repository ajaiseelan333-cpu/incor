"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { DashboardLayout } from "@/components/DashboardLayout";
import { CalendarWidget } from "@/components/CalendarWidget";
import {
    useAppointmentStore,
    useDoctorStore,
    useAuthStore,
} from "@/lib/store";
import { Doctor, TimeSlot } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    Stethoscope,
    Star,
    Clock,
    DollarSign,
    CheckCircle,
    Calendar,
    Search,
    ArrowRight,
    ArrowLeft,
    User,
    MapPin,
    Award,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { format, addDays } from "date-fns";

const SPECIALITIES = [
    "All",
    "Dermatology",
    "Cardiology",
    "Pediatrics",
    "Orthopedics",
    "Neurology",
];

function generateTimeSlots(doctor: Doctor, dateStr: string): TimeSlot[] {
    const date = new Date(dateStr);
    const dayOfWeek = date.getDay();
    const avail = doctor.availability.find((a) => a.dayOfWeek === dayOfWeek);

    if (!avail) return [];

    const slots: TimeSlot[] = [];
    const [startH] = avail.startTime.split(":").map(Number);
    const [endH] = avail.endTime.split(":").map(Number);

    for (let h = startH; h < endH; h++) {
        for (const m of [0, 30]) {
            const time = `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
            const available = Math.random() > 0.3;
            slots.push({ time, available });
        }
    }

    return slots;
}

export default function AppointmentBookingPage() {
    const { user } = useAuthStore();
    const { doctors } = useDoctorStore();
    const { addAppointment } = useAppointmentStore();

    const [step, setStep] = useState(1);
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedSpeciality, setSelectedSpeciality] = useState("All");
    const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
    const [selectedDate, setSelectedDate] = useState<Date>(addDays(new Date(), 1));
    const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
    const [isBooking, setIsBooking] = useState(false);
    const [bookingComplete, setBookingComplete] = useState(false);

    const filteredDoctors = useMemo(() => {
        return doctors.filter((d) => {
            const matchesSpeciality =
                selectedSpeciality === "All" || d.speciality === selectedSpeciality;
            const matchesSearch =
                !searchQuery ||
                d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                d.speciality.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesSpeciality && matchesSearch;
        });
    }, [doctors, selectedSpeciality, searchQuery]);

    const timeSlots = useMemo(() => {
        if (!selectedDoctor) return [];
        return generateTimeSlots(
            selectedDoctor,
            format(selectedDate, "yyyy-MM-dd")
        );
    }, [selectedDoctor, selectedDate]);

    const morningSlots = timeSlots.filter(
        (s) => parseInt(s.time.split(":")[0]) < 12
    );
    const afternoonSlots = timeSlots.filter(
        (s) => parseInt(s.time.split(":")[0]) >= 12
    );

    const handleBookAppointment = async () => {
        if (!selectedDoctor || !selectedSlot) return;
        setIsBooking(true);

        await new Promise((r) => setTimeout(r, 1500));

        const [h, m] = selectedSlot.split(":").map(Number);
        const endTime = `${String(h).padStart(2, "0")}:${String(m + 30 >= 60 ? 0 : m + 30).padStart(2, "0")}`;

        addAppointment({
            id: `apt-${Date.now()}`,
            patientId: user?.id || "pat-001",
            patientName: user?.name || "John Anderson",
            doctorId: selectedDoctor.id,
            doctorName: selectedDoctor.name,
            speciality: selectedDoctor.speciality,
            date: format(selectedDate, "yyyy-MM-dd"),
            startTime: selectedSlot,
            endTime,
            status: "scheduled",
            type: "consultation",
            createdAt: new Date().toISOString(),
        });

        setIsBooking(false);
        setBookingComplete(true);
    };

    const resetBooking = () => {
        setStep(1);
        setSelectedDoctor(null);
        setSelectedSlot(null);
        setBookingComplete(false);
    };

    return (
        <DashboardLayout>
            <div className="p-4 md:p-6 space-y-6">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h1 className="text-2xl font-bold text-foreground">
                        Book an Appointment
                    </h1>
                    <p className="text-sm text-muted-foreground mt-1">
                        Find the right doctor and schedule your visit
                    </p>
                </motion.div>

                {/* Progress Steps */}
                <div className="flex items-center gap-2 justify-center">
                    {[
                        { num: 1, label: "Select Doctor" },
                        { num: 2, label: "Choose Slot" },
                        { num: 3, label: "Confirm" },
                    ].map((s, i) => (
                        <React.Fragment key={s.num}>
                            <div className="flex items-center gap-2">
                                <div
                                    className={cn(
                                        "flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold transition-all",
                                        step >= s.num
                                            ? "bg-primary text-primary-foreground shadow-depth-1"
                                            : "bg-muted text-muted-foreground"
                                    )}
                                >
                                    {step > s.num ? <CheckCircle size={16} /> : s.num}
                                </div>
                                <span
                                    className={cn(
                                        "text-sm hidden sm:block",
                                        step >= s.num
                                            ? "font-medium text-foreground"
                                            : "text-muted-foreground"
                                    )}
                                >
                                    {s.label}
                                </span>
                            </div>
                            {i < 2 && (
                                <div
                                    className={cn(
                                        "h-px w-12 sm:w-20",
                                        step > s.num ? "bg-primary" : "bg-border"
                                    )}
                                />
                            )}
                        </React.Fragment>
                    ))}
                </div>

                {/* Booking Complete */}
                {bookingComplete && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="max-w-md mx-auto text-center py-12"
                    >
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                            className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 mx-auto mb-6"
                        >
                            <CheckCircle size={40} className="text-emerald-600" />
                        </motion.div>
                        <h2 className="text-xl font-bold text-foreground mb-2">
                            Appointment Booked!
                        </h2>
                        <p className="text-sm text-muted-foreground mb-1">
                            Your appointment with{" "}
                            <span className="font-semibold">{selectedDoctor?.name}</span> has
                            been confirmed.
                        </p>
                        <p className="text-sm text-muted-foreground mb-6">
                            {format(selectedDate, "EEEE, MMMM d")} at {selectedSlot}
                        </p>
                        <div className="flex gap-3 justify-center">
                            <Button variant="outline" className="rounded-xl" onClick={resetBooking}>
                                Book Another
                            </Button>
                            <Button className="rounded-xl medical-gradient text-white">
                                View Appointments
                            </Button>
                        </div>
                    </motion.div>
                )}

                {/* Step 1: Select Doctor */}
                {!bookingComplete && step === 1 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="space-y-4"
                    >
                        {/* Filters */}
                        <div className="flex flex-col sm:flex-row gap-3">
                            <div className="relative flex-1">
                                <Search
                                    size={16}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                                />
                                <Input
                                    placeholder="Search doctors or speciality..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="pl-10 rounded-xl"
                                />
                            </div>
                            <Select
                                value={selectedSpeciality}
                                onValueChange={setSelectedSpeciality}
                            >
                                <SelectTrigger className="w-full sm:w-48 rounded-xl">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {SPECIALITIES.map((s) => (
                                        <SelectItem key={s} value={s}>
                                            {s}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        {/* Doctor Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {filteredDoctors.map((doctor, i) => (
                                <motion.div
                                    key={doctor.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.08 }}
                                    whileHover={{ y: -4 }}
                                    onClick={() => {
                                        setSelectedDoctor(doctor);
                                        setStep(2);
                                    }}
                                    className={cn(
                                        "cursor-pointer rounded-2xl border bg-card p-5 shadow-depth-2 transition-all hover:shadow-depth-3",
                                        selectedDoctor?.id === doctor.id
                                            ? "border-primary ring-2 ring-primary/20"
                                            : "border-border"
                                    )}
                                >
                                    <div className="flex items-start gap-3 mb-4">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-lg">
                                            {doctor.name.split(" ").pop()?.[0]}
                                        </div>
                                        <div>
                                            <h3 className="text-sm font-semibold text-foreground">
                                                {doctor.name}
                                            </h3>
                                            <p className="text-xs text-muted-foreground flex items-center gap-1">
                                                <Stethoscope size={11} />
                                                {doctor.speciality}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                            <Star size={12} className="text-amber-400 fill-amber-400" />
                                            <span>{doctor.rating} rating</span>
                                            <span className="text-border">•</span>
                                            <Award size={12} />
                                            <span>{doctor.experience} yrs exp</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                            <DollarSign size={12} />
                                            <span>${doctor.consultationFee} per visit</span>
                                        </div>
                                    </div>

                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="w-full mt-4 rounded-xl text-xs gap-1"
                                    >
                                        Select Doctor
                                        <ArrowRight size={12} />
                                    </Button>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* Step 2: Choose Slot */}
                {!bookingComplete && step === 2 && selectedDoctor && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="space-y-6"
                    >
                        <Button
                            variant="ghost"
                            size="sm"
                            className="gap-1 text-muted-foreground"
                            onClick={() => setStep(1)}
                        >
                            <ArrowLeft size={14} />
                            Back to Doctors
                        </Button>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            {/* Calendar */}
                            <CalendarWidget
                                selectedDate={selectedDate}
                                onDateSelect={(d) => {
                                    setSelectedDate(d);
                                    setSelectedSlot(null);
                                }}
                            />

                            {/* Time Slots */}
                            <div className="lg:col-span-2">
                                <div className="rounded-2xl border border-border bg-card p-5 shadow-depth-2">
                                    <div className="flex items-center justify-between mb-4">
                                        <div>
                                            <h3 className="text-sm font-semibold text-foreground">
                                                Available Slots
                                            </h3>
                                            <p className="text-xs text-muted-foreground">
                                                {format(selectedDate, "EEEE, MMMM d, yyyy")} ·{" "}
                                                {selectedDoctor.name}
                                            </p>
                                        </div>
                                        <Badge variant="outline" className="text-xs">
                                            {timeSlots.filter((s) => s.available).length} available
                                        </Badge>
                                    </div>

                                    {timeSlots.length > 0 ? (
                                        <div className="space-y-4">
                                            {morningSlots.length > 0 && (
                                                <div>
                                                    <p className="text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wider">
                                                        Morning
                                                    </p>
                                                    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
                                                        {morningSlots.map((slot) => (
                                                            <motion.button
                                                                key={slot.time}
                                                                whileHover={slot.available ? { scale: 1.05 } : {}}
                                                                whileTap={slot.available ? { scale: 0.95 } : {}}
                                                                onClick={() =>
                                                                    slot.available && setSelectedSlot(slot.time)
                                                                }
                                                                disabled={!slot.available}
                                                                className={cn(
                                                                    "rounded-xl border px-3 py-2 text-sm font-medium transition-all",
                                                                    slot.available && selectedSlot === slot.time
                                                                        ? "bg-primary text-primary-foreground border-primary shadow-depth-1"
                                                                        : slot.available
                                                                            ? "border-border bg-card hover:border-primary/50 hover:bg-primary/5"
                                                                            : "border-border/50 bg-muted/30 text-muted-foreground/40 cursor-not-allowed line-through"
                                                                )}
                                                            >
                                                                {slot.time}
                                                            </motion.button>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}

                                            {afternoonSlots.length > 0 && (
                                                <div>
                                                    <p className="text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wider">
                                                        Afternoon
                                                    </p>
                                                    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
                                                        {afternoonSlots.map((slot) => (
                                                            <motion.button
                                                                key={slot.time}
                                                                whileHover={slot.available ? { scale: 1.05 } : {}}
                                                                whileTap={slot.available ? { scale: 0.95 } : {}}
                                                                onClick={() =>
                                                                    slot.available && setSelectedSlot(slot.time)
                                                                }
                                                                disabled={!slot.available}
                                                                className={cn(
                                                                    "rounded-xl border px-3 py-2 text-sm font-medium transition-all",
                                                                    slot.available && selectedSlot === slot.time
                                                                        ? "bg-primary text-primary-foreground border-primary shadow-depth-1"
                                                                        : slot.available
                                                                            ? "border-border bg-card hover:border-primary/50 hover:bg-primary/5"
                                                                            : "border-border/50 bg-muted/30 text-muted-foreground/40 cursor-not-allowed line-through"
                                                                )}
                                                            >
                                                                {slot.time}
                                                            </motion.button>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    ) : (
                                        <div className="py-12 text-center">
                                            <Calendar
                                                size={32}
                                                className="mx-auto text-muted-foreground/30 mb-3"
                                            />
                                            <p className="text-sm text-muted-foreground">
                                                No slots available for this date
                                            </p>
                                            <p className="text-xs text-muted-foreground mt-1">
                                                Try selecting a different date
                                            </p>
                                        </div>
                                    )}

                                    {selectedSlot && (
                                        <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
                                            <p className="text-sm text-foreground">
                                                Selected:{" "}
                                                <span className="font-semibold">{selectedSlot}</span>
                                            </p>
                                            <Button
                                                className="rounded-xl medical-gradient text-white gap-1"
                                                onClick={() => setStep(3)}
                                            >
                                                Continue
                                                <ArrowRight size={14} />
                                            </Button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* Step 3: Confirm */}
                {!bookingComplete && step === 3 && selectedDoctor && selectedSlot && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="max-w-lg mx-auto"
                    >
                        <Button
                            variant="ghost"
                            size="sm"
                            className="gap-1 text-muted-foreground mb-4"
                            onClick={() => setStep(2)}
                        >
                            <ArrowLeft size={14} />
                            Back to Slots
                        </Button>

                        <div className="rounded-2xl border border-border bg-card p-6 shadow-depth-3">
                            <h3 className="text-lg font-semibold text-foreground mb-6 text-center">
                                Confirm Your Appointment
                            </h3>

                            <div className="space-y-4">
                                <div className="flex items-center gap-4 p-4 rounded-xl bg-muted/30">
                                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-xl">
                                        {selectedDoctor.name.split(" ").pop()?.[0]}
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-semibold text-foreground">
                                            {selectedDoctor.name}
                                        </h4>
                                        <p className="text-xs text-muted-foreground">
                                            {selectedDoctor.speciality} ·{" "}
                                            {selectedDoctor.experience} years experience
                                        </p>
                                        <div className="flex items-center gap-1 mt-0.5">
                                            <Star
                                                size={11}
                                                className="text-amber-400 fill-amber-400"
                                            />
                                            <span className="text-xs text-muted-foreground">
                                                {selectedDoctor.rating}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    <div className="rounded-xl bg-muted/30 p-3">
                                        <p className="text-[11px] text-muted-foreground uppercase tracking-wider mb-1">
                                            Date
                                        </p>
                                        <p className="text-sm font-medium text-foreground flex items-center gap-1.5">
                                            <Calendar size={14} className="text-primary" />
                                            {format(selectedDate, "MMM d, yyyy")}
                                        </p>
                                    </div>
                                    <div className="rounded-xl bg-muted/30 p-3">
                                        <p className="text-[11px] text-muted-foreground uppercase tracking-wider mb-1">
                                            Time
                                        </p>
                                        <p className="text-sm font-medium text-foreground flex items-center gap-1.5">
                                            <Clock size={14} className="text-primary" />
                                            {selectedSlot}
                                        </p>
                                    </div>
                                    <div className="rounded-xl bg-muted/30 p-3">
                                        <p className="text-[11px] text-muted-foreground uppercase tracking-wider mb-1">
                                            Patient
                                        </p>
                                        <p className="text-sm font-medium text-foreground flex items-center gap-1.5">
                                            <User size={14} className="text-primary" />
                                            {user?.name || "John Anderson"}
                                        </p>
                                    </div>
                                    <div className="rounded-xl bg-muted/30 p-3">
                                        <p className="text-[11px] text-muted-foreground uppercase tracking-wider mb-1">
                                            Fee
                                        </p>
                                        <p className="text-sm font-medium text-foreground flex items-center gap-1.5">
                                            <DollarSign size={14} className="text-primary" />
                                            ${selectedDoctor.consultationFee}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <Button
                                className="w-full mt-6 h-12 rounded-xl medical-gradient text-white font-medium shadow-depth-2 hover:shadow-depth-3 transition-all gap-2"
                                onClick={handleBookAppointment}
                                disabled={isBooking}
                            >
                                {isBooking ? (
                                    <motion.div
                                        animate={{ rotate: 360 }}
                                        transition={{
                                            duration: 1,
                                            repeat: Infinity,
                                            ease: "linear",
                                        }}
                                        className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full"
                                    />
                                ) : (
                                    <>
                                        <CheckCircle size={18} />
                                        Confirm Appointment
                                    </>
                                )}
                            </Button>
                        </div>
                    </motion.div>
                )}
            </div>
        </DashboardLayout>
    );
}
