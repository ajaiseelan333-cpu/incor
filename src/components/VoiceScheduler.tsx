"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mic, MicOff, Loader2, Calendar, Clock, User, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface VoiceSchedulerProps {
    onScheduleSuccess?: (data: any) => void;
}

export function VoiceScheduler({ onScheduleSuccess }: VoiceSchedulerProps) {
    const [isListening, setIsListening] = useState(false);
    const [transcript, setTranscript] = useState("");
    const [isProcessing, setIsProcessing] = useState(false);
    const [parsedData, setParsedData] = useState<any>(null);
    const [aiResponse, setAiResponse] = useState("");

    // Use Web Speech API for simplicity in demo, or ready for production NLP
    useEffect(() => {
        if (typeof window !== "undefined" && "webkitSpeechRecognition" in window) {
            const recognition = new (window as any).webkitSpeechRecognition();
            recognition.continuous = false;
            recognition.interimResults = false;
            recognition.lang = "en-US";

            recognition.onresult = (event: any) => {
                const text = event.results[0][0].transcript;
                setTranscript(text);
                setIsListening(false);
                processNLP(text);
            };

            recognition.onerror = () => {
                setIsListening(false);
            };

            if (isListening) {
                recognition.start();
            } else {
                recognition.stop();
            }
        }
    }, [isListening]);

    const processNLP = async (text: string) => {
        setIsProcessing(true);
        try {
            const res = await fetch("http://localhost:8000/api/appointments/nlp-schedule", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ text }),
            });
            const data = await res.json();
            if (data.success) {
                setParsedData(data.parsed);
                setAiResponse(data.human_response);
            }
        } catch (error) {
            console.error("NLP Error:", error);
        } finally {
            setIsProcessing(false);
        }
    };

    const handleConfirm = () => {
        if (onScheduleSuccess && parsedData) {
            onScheduleSuccess(parsedData);
        }
        setParsedData(null);
        setTranscript("");
    };

    return (
        <div className="glass-card rounded-2xl p-6 relative overflow-hidden">
            <div className="flex items-center justify-between mb-4">
                <div>
                    <h3 className="text-lg font-bold text-foreground">AI Voice Booking</h3>
                    <p className="text-xs text-muted-foreground">Just say: "Book dermatology for tomorrow at 2pm"</p>
                </div>
                <Button
                    onClick={() => setIsListening(!isListening)}
                    variant={isListening ? "destructive" : "default"}
                    className={`rounded-full h-12 w-12 flex items-center justify-center p-0 shadow-lg transition-all ${isListening ? "animate-pulse" : "medical-gradient"
                        }`}
                >
                    {isListening ? <MicOff size={20} /> : <Mic size={20} />}
                </Button>
            </div>

            <AnimatePresence>
                {isListening && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="bg-primary/5 rounded-xl p-4 border border-primary/10 mb-4"
                    >
                        <div className="flex items-center gap-3">
                            <div className="flex gap-1">
                                {[1, 2, 3].map((i) => (
                                    <motion.div
                                        key={i}
                                        animate={{ height: [8, 16, 8] }}
                                        transition={{ repeat: Infinity, duration: 0.5, delay: i * 0.1 }}
                                        className="w-1 bg-primary rounded-full"
                                    />
                                ))}
                            </div>
                            <p className="text-sm font-medium animate-pulse">Listening...</p>
                        </div>
                    </motion.div>
                )}

                {isProcessing && (
                    <div className="flex items-center justify-center py-4">
                        <Loader2 className="animate-spin text-primary" size={24} />
                    </div>
                )}

                {parsedData && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-4"
                    >
                        <div className="text-sm font-medium text-primary bg-primary/5 p-3 rounded-xl border-l-4 border-primary">
                            {aiResponse || "Does this look correct?"}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                            <div className="bg-background/50 rounded-xl p-3 border border-border/50 flex items-center gap-3">
                                <User size={16} className="text-primary" />
                                <div>
                                    <p className="text-[10px] text-muted-foreground uppercase">Doctor</p>
                                    <p className="text-sm font-semibold">{parsedData.doctor?.name || "Any Doctor"}</p>
                                </div>
                            </div>
                            <div className="bg-background/50 rounded-xl p-3 border border-border/50 flex items-center gap-3">
                                <Calendar size={16} className="text-primary" />
                                <div>
                                    <p className="text-[10px] text-muted-foreground uppercase">Date</p>
                                    <p className="text-sm font-semibold">{parsedData.date}</p>
                                </div>
                            </div>
                            <div className="bg-background/50 rounded-xl p-3 border border-border/50 flex items-center gap-3">
                                <Clock size={16} className="text-primary" />
                                <div>
                                    <p className="text-[10px] text-muted-foreground uppercase">Time</p>
                                    <p className="text-sm font-semibold">{parsedData.time}</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-2">
                            <Button onClick={handleConfirm} className="flex-1 medical-gradient text-white rounded-xl gap-2">
                                <Check size={16} /> Confirm Booking
                            </Button>
                            <Button onClick={() => setParsedData(null)} variant="outline" className="rounded-xl">
                                <X size={16} />
                            </Button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
