"use client";

import { useEffect } from "react";
import {
    useDoctorStore,
    useAppointmentStore,
    useAppInitStore,
    useNotificationStore,
    useWaitlistStore,
    useLogStore
} from "@/lib/store";
import { mockDoctors, mockAppointments, mockNotifications, mockWaitlist } from "@/lib/mock-data";

export function GlobalInit() {
    const setDoctors = useDoctorStore((state) => state.setDoctors);
    const setAppointments = useAppointmentStore((state) => state.setAppointments);
    const setNotifications = useNotificationStore((state) => state.setNotifications);
    const setWaitlist = useWaitlistStore((state) => state.setWaitlist);
    const setInitialized = useAppInitStore((state) => state.setInitialized);
    const isInitialized = useAppInitStore((state) => state.isInitialized);

    useEffect(() => {
        if (isInitialized) return;

        async function initData() {
            try {
                console.log("Initializing data from API...");

                // Fetch Doctors
                try {
                    const docsRes = await fetch("http://localhost:8000/api/doctors");
                    if (docsRes.ok) {
                        const docs = await docsRes.json();
                        setDoctors(docs);
                        console.log("Loaded doctors from API:", docs);
                    } else {
                        throw new Error("API failed");
                    }
                } catch (error) {
                    console.log("Using mock doctors data");
                    setDoctors(mockDoctors);
                }

                // Fetch Appointments
                try {
                    const aptsRes = await fetch("http://localhost:8000/api/appointments");
                    if (aptsRes.ok) {
                        const apts = await aptsRes.json();
                        setAppointments(apts);
                        console.log("Loaded appointments from API:", apts);
                    } else {
                        throw new Error("API failed");
                    }
                } catch (error) {
                    console.log("Using mock appointments data");
                    setAppointments(mockAppointments);
                }

                // Load Notifications
                try {
                    const notifRes = await fetch("http://localhost:8000/api/notifications");
                    if (notifRes.ok) {
                        const notifs = await notifRes.json();
                        setNotifications(notifs);
                        console.log("Loaded notifications from API:", notifs);
                    } else {
                        throw new Error("API failed");
                    }
                } catch (error) {
                    console.log("Using mock notifications data");
                    setNotifications(mockNotifications);
                }

                // Load Waitlist
                try {
                    const waitRes = await fetch("http://localhost:8000/api/waitlist");
                    if (waitRes.ok) {
                        const waitlist = await waitRes.json();
                        setWaitlist(waitlist);
                        console.log("Loaded waitlist from API:", waitlist);
                    } else {
                        throw new Error("API failed");
                    }
                } catch (error) {
                    console.log("Using mock waitlist data");
                    setWaitlist(mockWaitlist);
                }

                setInitialized(true);
            } catch (error) {
                console.error("Failed to initialize data:", error);
                // Use mock data as ultimate fallback
                setDoctors(mockDoctors);
                setAppointments(mockAppointments);
                setNotifications(mockNotifications);
                setWaitlist(mockWaitlist);
                setInitialized(true);
            }
        }

        initData();
    }, [setDoctors, setAppointments, setNotifications, setWaitlist, setInitialized, isInitialized]);

    return null;
}
