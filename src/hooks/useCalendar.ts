"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getCalendarEvents, checkDoctorAvailability, bookAppointmentOnCalendar } from "@/services/calendarAPI";
import { useNotificationStore } from "@/lib/store";

export function useCalendar(doctorId?: string, date?: string) {
    const queryClient = useQueryClient();
    const notify = useNotificationStore((state) => state.addNotification);

    const availabilityQuery = useQuery({
        queryKey: ["availability", { doctorId, date }],
        queryFn: () => checkDoctorAvailability(doctorId!, date!),
        enabled: !!(doctorId && date),
    });

    const eventsQuery = useQuery({
        queryKey: ["events", { date }],
        queryFn: () => getCalendarEvents(date!),
        enabled: !!date,
    });

    const bookCalendarMutation = useMutation({
        mutationFn: ({ patientId, doctorId, slot, date }: { patientId: string; doctorId: string; slot: string; date: string }) =>
            bookAppointmentOnCalendar(patientId, doctorId, slot, date),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["availability"] });
            queryClient.invalidateQueries({ queryKey: ["events"] });
        },
    });

    return {
        availability: availabilityQuery.data?.slots || [],
        isDoctorAvailable: availabilityQuery.data?.available ?? false,
        events: eventsQuery.data || [],
        isLoadingAvailability: availabilityQuery.isLoading,
        isLoadingEvents: eventsQuery.isLoading,
        bookCalendar: bookCalendarMutation.mutateAsync,
    };
}
