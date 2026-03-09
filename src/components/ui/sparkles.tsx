"use client";

import React, { useEffect, useRef, useCallback } from "react";
import { cn } from "@/lib/utils";

interface SparklesCoreProps {
    className?: string;
    background?: string;
    minSize?: number;
    maxSize?: number;
    speed?: number;
    particleCount?: number;
    particleColor?: string;
}

export function SparklesCore({
    className,
    background = "transparent",
    minSize = 0.4,
    maxSize = 1.2,
    speed = 1,
    particleCount = 50,
    particleColor = "#6C8EBF",
}: SparklesCoreProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const animationRef = useRef<number>(0);

    const animate = useCallback(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const particles: Array<{
            x: number;
            y: number;
            size: number;
            opacity: number;
            speed: number;
            direction: number;
            fadeSpeed: number;
        }> = [];

        const resize = () => {
            canvas.width = canvas.offsetWidth * window.devicePixelRatio;
            canvas.height = canvas.offsetHeight * window.devicePixelRatio;
            ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
        };

        resize();
        window.addEventListener("resize", resize);

        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * canvas.offsetWidth,
                y: Math.random() * canvas.offsetHeight,
                size: minSize + Math.random() * (maxSize - minSize),
                opacity: Math.random(),
                speed: (0.2 + Math.random() * 0.5) * speed,
                direction: Math.random() * Math.PI * 2,
                fadeSpeed: 0.005 + Math.random() * 0.01,
            });
        }

        const draw = () => {
            ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);

            particles.forEach((p) => {
                p.x += Math.cos(p.direction) * p.speed;
                p.y += Math.sin(p.direction) * p.speed;
                p.opacity += p.fadeSpeed;

                if (p.opacity >= 1 || p.opacity <= 0) p.fadeSpeed *= -1;

                if (p.x < 0) p.x = canvas.offsetWidth;
                if (p.x > canvas.offsetWidth) p.x = 0;
                if (p.y < 0) p.y = canvas.offsetHeight;
                if (p.y > canvas.offsetHeight) p.y = 0;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = particleColor;
                ctx.globalAlpha = Math.max(0, Math.min(1, p.opacity));
                ctx.fill();
            });

            ctx.globalAlpha = 1;
            animationRef.current = requestAnimationFrame(draw);
        };

        draw();

        return () => {
            window.removeEventListener("resize", resize);
            cancelAnimationFrame(animationRef.current);
        };
    }, [minSize, maxSize, speed, particleCount, particleColor]);

    useEffect(() => {
        const cleanup = animate();
        return cleanup;
    }, [animate]);

    return (
        <canvas
            ref={canvasRef}
            className={cn("pointer-events-none absolute inset-0 h-full w-full", className)}
            style={{ background }}
        />
    );
}
