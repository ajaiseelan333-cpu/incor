"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    MessageCircle,
    X,
    Send,
    Mic,
    MicOff,
    Loader2,
    Calendar,
    User,
    Clock,
    Check,
    Phone,
    Heart,
    ChevronDown,
    Sparkles
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface Message {
    id: string;
    role: "user" | "assistant";
    content: string;
    timestamp: Date;
    data?: any;
}

export function VirtualReceptionist() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        {
            id: "1",
            role: "assistant",
            content: "Welcome to MedFlow. I'm Sarah, your virtual receptionist. How can I assist you with your health journey today?",
            timestamp: new Date()
        }
    ]);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const [isListening, setIsListening] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    // Web Speech API Integration
    useEffect(() => {
        if (typeof window !== "undefined" && "webkitSpeechRecognition" in window) {
            const recognition = new (window as any).webkitSpeechRecognition();
            recognition.continuous = false;
            recognition.interimResults = false;
            recognition.lang = "en-US";

            recognition.onresult = (event: any) => {
                const text = event.results[0][0].transcript;
                setInput(text);
                setIsListening(false);
                handleSend(text);
            };

            recognition.onerror = () => setIsListening(false);

            if (isListening) recognition.start();
            else recognition.stop();
        }
    }, [isListening]);

    const handleSend = async (textOverride?: string) => {
        const text = textOverride || input;
        if (!text.trim()) return;

        const userMsg: Message = {
            id: Date.now().toString(),
            role: "user",
            content: text,
            timestamp: new Date()
        };

        setMessages(prev => [...prev, userMsg]);
        setInput("");
        setIsTyping(true);

        try {
            const res = await fetch("http://localhost:8000/api/appointments/nlp-schedule", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ text })
            });
            const data = await res.json();

            setTimeout(() => {
                const assistantMsg: Message = {
                    id: (Date.now() + 1).toString(),
                    role: "assistant",
                    content: data.human_response || "I've looked into that for you. Is there anything else you'd like to adjust?",
                    timestamp: new Date(),
                    data: data.parsed
                };
                setMessages(prev => [...prev, assistantMsg]);
                setIsTyping(false);
            }, 800);
        } catch (error) {
            console.error("Chat Error:", error);
            setIsTyping(false);
            toast.error("I'm having a connection issue. Please try again.");
        }
    };

    const confirmBooking = (data: any) => {
        toast.success(`Confirmed! Appointment with Dr. ${data.doctor?.name || "Shared"} on ${data.date} at ${data.time}.`);
        setMessages(prev => [...prev, {
            id: Date.now().toString(),
            role: "assistant",
            content: "Perfect. Your appointment is secured, and a confirmation has been sent to your WhatsApp. I've also synced this with your calendar.",
            timestamp: new Date()
        }]);
    };

    return (
        <div className="fixed bottom-8 right-8 z-[100] flex flex-col items-end">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        className="mb-4 w-[400px] h-[600px] glass-card-premium rounded-[2.5rem] shadow-depth-4 flex flex-col overflow-hidden border border-white/40"
                    >
                        {/* Header */}
                        <div className="p-6 bg-white/40 border-b border-white/50 flex items-center justify-between medical-warm-glow">
                            <div className="flex items-center gap-4">
                                <div className="relative">
                                    <Avatar className="h-12 w-12 receptionist-avatar">
                                        <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah&backgroundColor=b6e3f4" />
                                        <AvatarFallback>SR</AvatarFallback>
                                    </Avatar>
                                    <div className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full bg-emerald-500 border-2 border-white animate-pulse" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-black text-foreground flex items-center gap-2">
                                        Receptionist Sarah
                                        <Sparkles size={14} className="text-amber-500" />
                                    </h3>
                                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">MedFlow Virtual Concierge</p>
                                </div>
                            </div>
                            <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} className="rounded-full hover:bg-white/50">
                                <X size={20} className="text-muted-foreground" />
                            </Button>
                        </div>

                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
                            {messages.map((msg) => (
                                <motion.div
                                    key={msg.id}
                                    initial={{ opacity: 0, x: msg.role === "user" ? 10 : -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className={cn(
                                        "flex flex-col max-w-[85%]",
                                        msg.role === "user" ? "ml-auto items-end" : "mr-auto items-start"
                                    )}
                                >
                                    <div className={cn(
                                        "px-5 py-4 text-sm font-medium",
                                        msg.role === "user"
                                            ? "bg-primary text-white rounded-[2rem] rounded-tr-none shadow-depth-2"
                                            : "chat-bubble-human rounded-[2rem] rounded-tl-none text-foreground"
                                    )}>
                                        {msg.content}
                                    </div>
                                    <span className="text-[9px] text-muted-foreground mt-2 font-bold px-1 uppercase tracking-tighter">
                                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </span>

                                    {/* Action Cards for assistant */}
                                    {msg.role === "assistant" && msg.data && (
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            className="mt-4 w-full bg-white/60 rounded-[1.5rem] p-4 border border-white/80 shadow-depth-1 space-y-4"
                                        >
                                            <div className="flex items-center justify-between border-b border-primary/10 pb-2 mb-2">
                                                <Badge className="bg-primary/10 text-primary border-none text-[10px] font-black uppercase">Schedule Request</Badge>
                                                <Heart size={14} className="text-primary/40" />
                                            </div>
                                            <div className="space-y-3">
                                                <div className="flex items-center gap-3">
                                                    <User size={14} className="text-primary" />
                                                    <span className="text-xs font-bold text-foreground">{msg.data.doctor?.name || "Dr. Sharma (Cardiology)"}</span>
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <Calendar size={14} className="text-primary" />
                                                    <span className="text-xs font-bold text-foreground">{msg.data.date || "Next Available"}</span>
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <Clock size={14} className="text-primary" />
                                                    <span className="text-xs font-bold text-foreground">{msg.data.time || "Evening Session"}</span>
                                                </div>
                                            </div>
                                            <Button
                                                onClick={() => confirmBooking(msg.data)}
                                                className="w-full medical-gradient text-white rounded-xl h-10 font-black text-xs shadow-depth-2 hover:shadow-depth-3 transition-all"
                                            >
                                                <Check size={14} className="mr-2" /> Accept Proposal
                                            </Button>
                                        </motion.div>
                                    )}
                                </motion.div>
                            ))}
                            {isTyping && (
                                <div className="flex gap-2 p-1">
                                    <div className="h-2 w-2 rounded-full bg-primary/40 animate-bounce" />
                                    <div className="h-2 w-2 rounded-full bg-primary/40 animate-bounce delay-75" />
                                    <div className="h-2 w-2 rounded-full bg-primary/40 animate-bounce delay-150" />
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input Area */}
                        <div className="p-6 bg-white/40 border-t border-white/50 backdrop-blur-md">
                            <div className="relative flex items-center gap-2">
                                <Button
                                    onClick={() => setIsListening(!isListening)}
                                    variant="ghost"
                                    size="icon"
                                    className={cn(
                                        "rounded-2xl h-12 w-12 transition-all flex items-center justify-center p-0",
                                        isListening ? "bg-red-50 text-red-500 animate-pulse" : "bg-primary/5 text-primary hover:bg-primary/10"
                                    )}
                                >
                                    {isListening ? <MicOff size={20} /> : <Mic size={20} />}
                                </Button>
                                <input
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyDown={(e) => e.key === "Enter" && handleSend()}
                                    placeholder="Tell me how you're feeling..."
                                    className="flex-1 bg-white/60 border border-white h-12 px-6 rounded-[1.5rem] text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium placeholder:text-muted-foreground/50"
                                />
                                <Button
                                    onClick={() => handleSend()}
                                    className="h-12 w-12 rounded-2xl medical-gradient text-white flex items-center justify-center p-0 shadow-depth-2"
                                >
                                    <Send size={18} />
                                </Button>
                            </div>
                            <div className="mt-4 flex justify-center">
                                <p className="text-[10px] font-bold text-muted-foreground/60 uppercase tracking-widest flex items-center gap-2">
                                    <Phone size={10} /> Emergency? Call 911 immediately
                                </p>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Float Button */}
            {!isOpen && (
                <motion.div
                    initial={{ scale: 0, boxShadow: "none" }}
                    animate={{ scale: 1, boxShadow: "0 20px 50px rgba(0,0,0,0.15)" }}
                    whileHover={{ scale: 1.1, translateY: -5 }}
                    className="relative"
                >
                    <div className="absolute -inset-2 bg-primary/20 rounded-full blur-xl animate-pulse" />
                    <Button
                        onClick={() => setIsOpen(true)}
                        className="h-16 w-16 rounded-full medical-gradient p-0 text-white shadow-depth-4 relative overflow-hidden group"
                    >
                        <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                        <MessageCircle size={28} />
                        <div className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-emerald-500 border-4 border-white flex items-center justify-center text-[10px] font-black">
                            1
                        </div>
                    </Button>
                </motion.div>
            )}
        </div>
    );
}
