"use client";

import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface BeamsBackgroundProps {
    className?: string;
    beamCount?: number;
    beamColor?: string;
    beamOpacity?: number;
}

export function BeamsBackground({
    className,
    beamCount = 6,
    beamColor = "rgba(108, 142, 191, 0.08)",
    beamOpacity = 0.15,
}: BeamsBackgroundProps) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const beams: HTMLDivElement[] = [];

        for (let i = 0; i < beamCount; i++) {
            const beam = document.createElement("div");
            const rotation = -30 + (i * 60) / beamCount;
            const left = (i / beamCount) * 100;
            const animDuration = 8 + Math.random() * 6;
            const delay = Math.random() * 4;

            beam.style.cssText = `
        position: absolute;
        top: -50%;
        left: ${left}%;
        width: ${40 + Math.random() * 80}px;
        height: 200%;
        background: linear-gradient(180deg, transparent, ${beamColor}, transparent);
        transform: rotate(${rotation}deg);
        opacity: ${beamOpacity};
        animation: beam-float ${animDuration}s ease-in-out ${delay}s infinite alternate;
        pointer-events: none;
      `;

            container.appendChild(beam);
            beams.push(beam);
        }

        // Add keyframe animation
        const style = document.createElement("style");
        style.textContent = `
      @keyframes beam-float {
        0% { transform: rotate(var(--rotation, -15deg)) translateX(-20px); opacity: ${beamOpacity * 0.5}; }
        50% { opacity: ${beamOpacity}; }
        100% { transform: rotate(var(--rotation, -15deg)) translateX(20px); opacity: ${beamOpacity * 0.5}; }
      }
    `;
        document.head.appendChild(style);

        return () => {
            beams.forEach((b) => b.remove());
            style.remove();
        };
    }, [beamCount, beamColor, beamOpacity]);

    return (
        <div
            ref={containerRef}
            className={cn(
                "pointer-events-none absolute inset-0 overflow-hidden",
                className
            )}
        />
    );
}
