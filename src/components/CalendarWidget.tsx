"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
    format,
    addMonths,
    subMonths,
    startOfMonth,
    endOfMonth,
    startOfWeek,
    endOfWeek,
    addDays,
    isSameMonth,
    isSameDay,
    isToday,
} from "date-fns";

interface CalendarWidgetProps {
    selectedDate?: Date;
    onDateSelect?: (date: Date) => void;
    appointmentDates?: string[];
    className?: string;
}

export function CalendarWidget({
    selectedDate,
    onDateSelect,
    appointmentDates = [],
    className,
}: CalendarWidgetProps) {
    const [currentMonth, setCurrentMonth] = useState(new Date());
    const selected = selectedDate || new Date();

    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(monthStart);
    const calStart = startOfWeek(monthStart);
    const calEnd = endOfWeek(monthEnd);

    const days: Date[] = [];
    let day = calStart;
    while (day <= calEnd) {
        days.push(day);
        day = addDays(day, 1);
    }

    const weeks: Date[][] = [];
    for (let i = 0; i < days.length; i += 7) {
        weeks.push(days.slice(i, i + 7));
    }

    const hasAppointment = (date: Date) =>
        appointmentDates.includes(format(date, "yyyy-MM-dd"));

    return (
        <div
            className={cn(
                "rounded-2xl border border-border bg-card p-5 shadow-depth-2",
                className
            )}
        >
            {/* Header */}
            <div className="flex items-center justify-between mb-5">
                <h3 className="text-sm font-semibold text-foreground">
                    {format(currentMonth, "MMMM yyyy")}
                </h3>
                <div className="flex gap-1">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7"
                        onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
                    >
                        <ChevronLeft size={14} />
                    </Button>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7"
                        onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
                    >
                        <ChevronRight size={14} />
                    </Button>
                </div>
            </div>

            {/* Day labels */}
            <div className="grid grid-cols-7 gap-1 mb-2">
                {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
                    <div
                        key={d}
                        className="text-center text-[11px] font-medium text-muted-foreground py-1"
                    >
                        {d}
                    </div>
                ))}
            </div>

            {/* Days grid */}
            <div className="space-y-1">
                {weeks.map((week, wi) => (
                    <div key={wi} className="grid grid-cols-7 gap-1">
                        {week.map((d, di) => {
                            const inMonth = isSameMonth(d, currentMonth);
                            const isSelected = isSameDay(d, selected);
                            const today = isToday(d);
                            const hasApt = hasAppointment(d);

                            return (
                                <motion.button
                                    key={di}
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => onDateSelect?.(d)}
                                    className={cn(
                                        "relative flex h-8 w-8 items-center justify-center rounded-lg text-xs transition-all duration-150 mx-auto",
                                        !inMonth && "text-muted-foreground/30",
                                        inMonth && !isSelected && "text-foreground hover:bg-accent",
                                        today && !isSelected && "font-bold text-primary",
                                        isSelected &&
                                        "bg-primary text-primary-foreground font-semibold shadow-depth-1"
                                    )}
                                >
                                    {format(d, "d")}
                                    {hasApt && !isSelected && (
                                        <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 h-1 w-1 rounded-full bg-primary" />
                                    )}
                                </motion.button>
                            );
                        })}
                    </div>
                ))}
            </div>
        </div>
    );
}
