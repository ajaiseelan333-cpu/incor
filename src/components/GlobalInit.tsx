"use client";

import { useEffect } from "react";
import {
    useDoctorStore,
    useAppointmentStore,
    useAppInitStore,
    useNotificationStore,
    useLogStore
} from "@/lib/store";

export function GlobalInit() {
    const setDoctors = useDoctorStore((state) => state.setDoctors);
    const setAppointments = useAppointmentStore((state) => state.setAppointments);
    const setInitialized = useAppInitStore((state) => state.setInitialized);
    const isInitialized = useAppInitStore((state) => state.isInitialized);

    useEffect(() => {
        if (isInitialized) return;

        async function initData() {
            try {
                console.log("Initializing data from API...");

                // Fetch Doctors
                const docsRes = await fetch("http://localhost:8000/api/doctors");
                if (docsRes.ok) {
                    const docs = await docsRes.json();
                    setDoctors(docs);
                }

                // Fetch Appointments
                const aptsRes = await fetch("http://localhost:8000/api/appointments");
                if (aptsRes.ok) {
                    const apts = await aptsRes.json();
                    setAppointments(apts);
                }

                setInitialized(true);
            } catch (error) {
                console.error("Failed to initialize data:", error);
            }
        }

        initData();
    }, [setDoctors, setAppointments, setInitialized, isInitialized]);

    return null;
}
