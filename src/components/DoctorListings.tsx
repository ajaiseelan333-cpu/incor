"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BookingModal } from "@/components/BookingModal";
import { 
    Search, 
    Star, 
    MapPin, 
    Clock, 
    Phone, 
    Mail,
    Calendar,
    Filter,
    Heart,
    Award,
    Users
} from "lucide-react";

// Mock doctor data with enhanced information
const DOCTORS_DATA = [
    {
        id: "D001",
        name: "Dr. David Taylor",
        speciality: "Dermatology",
        rating: 4.8,
        experience: 17,
        patients: 1250,
        consultationFee: 150,
        location: "New York, NY",
        phone: "+1 (555) 123-4567",
        email: "david.taylor@medflow.com",
        availability: ["Mon", "Tue", "Wed", "Thu", "Fri"],
        nextAvailable: "Today, 2:00 PM",
        languages: ["English", "Spanish"],
        education: "Harvard Medical School",
        awards: ["Best Dermatologist 2023", "Top Rated Doctor"],
        imageUrl: "https://api.dicebear.com/7.x/notionists/svg?seed=David"
    },
    {
        id: "D002", 
        name: "Dr. Jane Davis",
        speciality: "Pediatrics",
        rating: 4.9,
        experience: 24,
        patients: 2100,
        consultationFee: 150,
        location: "Boston, MA",
        phone: "+1 (555) 234-5678",
        email: "jane.davis@medflow.com",
        availability: ["Mon", "Tue", "Wed", "Thu", "Fri"],
        nextAvailable: "Tomorrow, 9:00 AM",
        languages: ["English", "French"],
        education: "Johns Hopkins University",
        awards: ["Excellence in Pediatrics 2023"],
        imageUrl: "https://api.dicebear.com/7.x/notionists/svg?seed=Jane"
    },
    {
        id: "D003",
        name: "Dr. Jane Smith", 
        speciality: "Pediatrics",
        rating: 4.7,
        experience: 19,
        patients: 1800,
        consultationFee: 150,
        location: "Los Angeles, CA",
        phone: "+1 (555) 345-6789",
        email: "jane.smith@medflow.com",
        availability: ["Mon", "Wed", "Fri"],
        nextAvailable: "Today, 3:30 PM",
        languages: ["English", "Mandarin"],
        education: "UCLA Medical School",
        awards: ["Patient Choice Award 2023"],
        imageUrl: "https://api.dicebear.com/7.x/notionists/svg?seed=Jane2"
    },
    {
        id: "D004",
        name: "Dr. David Jones",
        speciality: "Cardiology",
        rating: 4.9,
        experience: 22,
        patients: 1900,
        consultationFee: 200,
        location: "Chicago, IL", 
        phone: "+1 (555) 456-7890",
        email: "david.jones@medflow.com",
        availability: ["Tue", "Thu", "Sat"],
        nextAvailable: "Friday, 10:00 AM",
        languages: ["English", "German"],
        education: "Mayo Clinic College of Medicine",
        awards: ["Top Cardiologist 2023", "Research Excellence"],
        imageUrl: "https://api.dicebear.com/7.x/notionists/svg?seed=David2"
    },
    {
        id: "D005",
        name: "Dr. Sarah Taylor",
        speciality: "Dermatology",
        rating: 4.6,
        experience: 15,
        patients: 950,
        consultationFee: 150,
        location: "Houston, TX",
        phone: "+1 (555) 567-8901",
        email: "sarah.taylor@medflow.com",
        availability: ["Mon", "Wed", "Fri"],
        nextAvailable: "Tomorrow, 11:00 AM",
        languages: ["English", "Arabic"],
        education: "Baylor College of Medicine",
        awards: ["Young Achiever Award 2023"],
        imageUrl: "https://api.dicebear.com/7.x/notionists/svg?seed=Sarah"
    }
];

const SPECIALIZATIONS = ["All", "Dermatology", "Pediatrics", "Cardiology", "Orthopedics", "Neurology"];

interface DoctorCardProps {
    doctor: typeof DOCTORS_DATA[0];
    onSelect: (doctor: typeof DOCTORS_DATA[0]) => void;
}

function DoctorCard({ doctor, onSelect }: DoctorCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5 }}
            className="glass-card rounded-2xl p-6 hover:shadow-depth-3 transition-all duration-300 cursor-pointer group"
            onClick={() => onSelect(doctor)}
        >
            <div className="flex gap-6">
                {/* Doctor Image */}
                <div className="relative">
                    <img
                        src={doctor.imageUrl}
                        alt={doctor.name}
                        className="w-24 h-24 rounded-2xl object-cover border-2 border-primary/20"
                    />
                    <div className="absolute -top-2 -right-2">
                        <Badge className="bg-primary text-white text-xs px-2 py-1 rounded-full">
                            {doctor.rating} ⭐
                        </Badge>
                    </div>
                </div>

                {/* Doctor Info */}
                <div className="flex-1 space-y-3">
                    <div>
                        <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                            {doctor.name}
                        </h3>
                        <p className="text-muted-foreground font-medium">{doctor.speciality}</p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        <Badge variant="secondary" className="text-xs">
                            <MapPin size={12} className="mr-1" />
                            {doctor.location}
                        </Badge>
                        <Badge variant="secondary" className="text-xs">
                            <Clock size={12} className="mr-1" />
                            {doctor.experience} years
                        </Badge>
                        <Badge variant="secondary" className="text-xs">
                            <Users size={12} className="mr-1" />
                            {doctor.patients}+ patients
                        </Badge>
                    </div>

                    <div className="flex items-center justify-between">
                        <div className="space-y-1">
                            <p className="text-sm text-muted-foreground flex items-center gap-1">
                                <Calendar size={14} className="text-primary" />
                                Next: {doctor.nextAvailable}
                            </p>
                            <p className="text-sm font-semibold text-primary">
                                ${doctor.consultationFee} consultation
                            </p>
                        </div>
                        
                        <Button 
                            size="sm" 
                            className="rounded-xl medical-gradient text-white hover:scale-105 transition-transform"
                        >
                            Book Now
                        </Button>
                    </div>
                </div>
            </div>

            {/* Awards */}
            {doctor.awards.length > 0 && (
                <div className="mt-4 pt-4 border-t border-border/50">
                    <div className="flex items-center gap-2">
                        <Award size={16} className="text-amber-500" />
                        <span className="text-xs text-muted-foreground">
                            {doctor.awards[0]}
                        </span>
                    </div>
                </div>
            )}
        </motion.div>
    );
}

export function DoctorListings() {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedSpeciality, setSelectedSpeciality] = useState("All");
    const [sortBy, setSortBy] = useState("rating");
    const [selectedDoctor, setSelectedDoctor] = useState<any>(null);
    const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

    const filteredDoctors = useMemo(() => {
        let filtered = DOCTORS_DATA;

        // Filter by search term
        if (searchTerm) {
            filtered = filtered.filter(doctor =>
                doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                doctor.speciality.toLowerCase().includes(searchTerm.toLowerCase()) ||
                doctor.location.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        // Filter by speciality
        if (selectedSpeciality !== "All") {
            filtered = filtered.filter(doctor => doctor.speciality === selectedSpeciality);
        }

        // Sort
        filtered.sort((a, b) => {
            switch (sortBy) {
                case "rating":
                    return b.rating - a.rating;
                case "experience":
                    return b.experience - a.experience;
                case "price":
                    return a.consultationFee - b.consultationFee;
                default:
                    return 0;
            }
        });

        return filtered;
    }, [searchTerm, selectedSpeciality, sortBy]);

    const handleDoctorSelect = (doctor: typeof DOCTORS_DATA[0]) => {
        setSelectedDoctor(doctor);
        setIsBookingModalOpen(true);
    };

    return (
        <>
            <div className="space-y-8">
                {/* Header */}
                <div className="text-center space-y-4">
                    <h2 className="text-4xl font-bold gradient-text">Find Your Perfect Doctor</h2>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        Connect with top-rated specialists in your area. Book appointments instantly.
                    </p>
                </div>

                {/* Search and Filters */}
                <div className="glass-card rounded-2xl p-6 space-y-4">
                    <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                        <Input
                            placeholder="Search by name, specialty, or location..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-12 h-14 rounded-xl bg-background/50 border-border/60"
                        />
                    </div>

                    <div className="flex flex-wrap gap-4">
                        <div className="flex items-center gap-2">
                            <Filter size={20} className="text-muted-foreground" />
                            <span className="text-sm font-medium text-muted-foreground">Specialty:</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {SPECIALIZATIONS.map((spec) => (
                                <Button
                                    key={spec}
                                    variant={selectedSpeciality === spec ? "default" : "outline"}
                                    size="sm"
                                    onClick={() => setSelectedSpeciality(spec)}
                                    className="rounded-xl"
                                >
                                    {spec}
                                </Button>
                            ))}
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <span className="text-sm font-medium text-muted-foreground">Sort by:</span>
                        <div className="flex gap-2">
                            {[
                                { value: "rating", label: "Rating" },
                                { value: "experience", label: "Experience" },
                                { value: "price", label: "Price" }
                            ].map((option) => (
                                <Button
                                    key={option.value}
                                    variant={sortBy === option.value ? "default" : "outline"}
                                    size="sm"
                                    onClick={() => setSortBy(option.value)}
                                    className="rounded-xl"
                                >
                                    {option.label}
                                </Button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Results Count */}
                <div className="flex items-center justify-between">
                    <p className="text-muted-foreground">
                        Found <span className="font-bold text-primary">{filteredDoctors.length}</span> doctors
                    </p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Heart size={16} className="text-red-500" />
                        <span>All doctors are verified and background-checked</span>
                    </div>
                </div>

                {/* Doctor Cards */}
                <div className="grid grid-cols-1 gap-6">
                    <AnimatePresence>
                        {filteredDoctors.map((doctor) => (
                            <DoctorCard
                                key={doctor.id}
                                doctor={doctor}
                                onSelect={handleDoctorSelect}
                            />
                        ))}
                    </AnimatePresence>
                </div>

                {/* No Results */}
                {filteredDoctors.length === 0 && (
                    <div className="text-center py-16">
                        <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-muted flex items-center justify-center">
                            <Search size={32} className="text-muted-foreground" />
                        </div>
                        <h3 className="text-xl font-bold text-muted-foreground mb-2">
                            No doctors found
                        </h3>
                        <p className="text-muted-foreground">
                            Try adjusting your search or filters
                        </p>
                    </div>
                )}
            </div>

            {/* Booking Modal */}
            {selectedDoctor && (
                <BookingModal
                    isOpen={isBookingModalOpen}
                    onClose={() => {
                        setIsBookingModalOpen(false);
                        setSelectedDoctor(null);
                    }}
                    doctor={selectedDoctor}
                />
            )}
        </>
    );
}
