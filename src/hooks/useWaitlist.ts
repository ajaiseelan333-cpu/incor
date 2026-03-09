"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { joinWaitlist, getTopWaitlistCandidates, triggerWaitlistAutomation } from "@/services/waitlistAPI";
import { useWaitlistStore, useNotificationStore } from "@/lib/store";

export function useWaitlist(doctorId?: string, date?: string) {
    const queryClient = useQueryClient();
    const store = useWaitlistStore();
    const notify = useNotificationStore((state) => state.addNotification);

    const topCandidatesQuery = useQuery({
        queryKey: ["waitlist", "top", { doctorId, date }],
        queryFn: () => getTopWaitlistCandidates(doctorId!, date!),
        enabled: !!(doctorId && date),
    });

    const joinMutation = useMutation({
        mutationFn: joinWaitlist,
        onSuccess: (data, variables) => {
            queryClient.invalidateQueries({ queryKey: ["waitlist"] });
            notify({
                id: `notif-${Date.now()}`,
                title: "Joined Waitlist",
                message: "You have successfully joined the waitlist for this doctor. We'll notify you if a slot opens up.",
                type: "success",
                read: false,
                timestamp: new Date().toISOString(),
            });
        },
    });

    const triggerAutomationMutation = useMutation({
        mutationFn: ({ appointmentId, doctorId, slot }: { appointmentId: string; doctorId: string; slot: string }) =>
            triggerWaitlistAutomation(appointmentId, doctorId, slot),
        onSuccess: () => {
            notify({
                id: `notif-${Date.now()}`,
                title: "Waitlist Automation Triggered",
                message: "The n8n workflow has been triggered to find a replacement.",
                type: "info",
                read: false,
                timestamp: new Date().toISOString(),
            });
        },
    });

    return {
        waitlist: store.waitlist,
        topCandidates: topCandidatesQuery.data || [],
        isLoadingTop: topCandidatesQuery.isLoading,
        joinWaitlist: joinMutation.mutateAsync,
        triggerAutomation: triggerAutomationMutation.mutateAsync,
        isJoining: joinMutation.isPending,
    };
}
