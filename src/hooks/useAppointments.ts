"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getAppointments, createAppointment, cancelAppointment, rescheduleAppointment } from "@/services/appointmentAPI";
import { useAppointmentStore } from "@/lib/store";
import { useNotificationStore } from "@/lib/store";

export function useAppointments(patientId?: string, doctorId?: string, date?: string) {
    const queryClient = useQueryClient();
    const store = useAppointmentStore();
    const notify = useNotificationStore((state) => state.addNotification);

    // In a real app we would useReact Query with API:
    const appointmentsQuery = useQuery({
        queryKey: ["appointments", { patientId, doctorId, date }],
        queryFn: () => getAppointments({ patient_id: patientId, doctor_id: doctorId, date }),
        // Since we are using a mock store currently:
        enabled: false,
    });

    const bookMutation = useMutation({
        mutationFn: createAppointment,
        onSuccess: (data, variables) => {
            queryClient.invalidateQueries({ queryKey: ["appointments"] });
            notify({
                id: `notif-${Date.now()}`,
                title: "Appointment Booked",
                message: "Your new appointment has been successfully booked.",
                type: "success",
                read: false,
                timestamp: new Date().toISOString(),
            });
        },
    });

    const cancelMutation = useMutation({
        mutationFn: ({ id, reason }: { id: string; reason: string }) =>
            cancelAppointment(id, reason),
        onSuccess: (data, variables) => {
            store.cancelAppointment(variables.id, variables.reason);
            queryClient.invalidateQueries({ queryKey: ["appointments"] });
            notify({
                id: `notif-${Date.now()}`,
                title: "Appointment Cancelled",
                message: "Your appointment has been cancelled successfully.",
                type: "warning",
                read: false,
                timestamp: new Date().toISOString(),
            });
        },
    });

    return {
        appointments: store.appointments, // using store directly for the mock UI
        isLoading: appointmentsQuery.isLoading,
        bookAppointment: bookMutation.mutateAsync,
        cancelAppointment: cancelMutation.mutateAsync,
        isBooking: bookMutation.isPending,
        isCancelling: cancelMutation.isPending,
    };
}
