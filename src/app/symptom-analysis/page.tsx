"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { DashboardLayout } from "@/components/DashboardLayout";
import { useAuthStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
    Stethoscope,
    Upload,
    Sparkles,
    ChevronRight,
    AlertCircle,
    CheckCircle2,
    Clock,
    User,
    Activity,
    FileText,
    ArrowLeft
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export default function SymptomChecker() {
    const { user } = useAuthStore();
    const [description, setDescription] = useState("");
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [result, setResult] = useState<any>(null);
    const [history, setHistory] = useState<any[]>([]);

    const handleAnalyze = async () => {
        if (!description.trim()) {
            toast.error("Please describe how you're feeling first.");
            return;
        }

        setIsAnalyzing(true);
        try {
            const formData = new FormData();
            formData.append("patient_id", user?.id || "pat-001");
            formData.append("description", description);

            const res = await fetch("http://localhost:8000/api/symptoms/analyze", {
                method: "POST",
                body: formData,
            });
            const data = await res.json();

            if (data.success) {
                setResult(data.report.analysis);
                setHistory(prev => [data.report, ...prev]);
                toast.success("Analysis complete!");
            }
        } catch (error) {
            console.error("Analysis failed:", error);
            toast.error("Could not complete analysis. Please try again.");
        } finally {
            setIsAnalyzing(false);
        }
    };

    const reset = () => {
        setResult(null);
        setDescription("");
    };

    return (
        <DashboardLayout>
            <div className="max-w-5xl mx-auto p-8 space-y-12 pb-24">
                {/* Header */}
                <div className="space-y-4">
                    <div className="flex items-center gap-3">
                        <div className="p-3 bg-primary/10 rounded-2xl">
                            <Stethoscope className="h-6 w-6 text-primary" />
                        </div>
                        <h1 className="text-4xl font-black tracking-tighter">AI Symptom Insights</h1>
                    </div>
                    <p className="text-muted-foreground font-medium max-w-lg">
                        Describe your symptoms in natural language. Sarah AI will analyze your data to suggest the best medical path forward.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

                    {/* Interaction Zone */}
                    <div className="lg:col-span-8 space-y-8">
                        <AnimatePresence mode="wait">
                            {!result ? (
                                <motion.div
                                    key="input"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    className="glass-card-premium rounded-[3rem] p-10 border-white/60 shadow-depth-3 space-y-8"
                                >
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between">
                                            <label className="text-xs font-black uppercase tracking-widest text-primary/60 ml-2">Describe Your Symptoms</label>
                                            <Badge variant="outline" className="text-[10px] font-bold border-primary/20 text-primary px-3">Sarah AI Active</Badge>
                                        </div>
                                        <Textarea
                                            value={description}
                                            onChange={(e) => setDescription(e.target.value)}
                                            placeholder="Example: I've been having a persistent dull headache for 3 days and I'm feeling slightly nauseous in the mornings..."
                                            className="min-h-[200px] rounded-[2rem] bg-white/50 border-white/80 p-8 text-lg font-medium focus:ring-primary/20 resize-none placeholder:text-muted-foreground/30"
                                        />
                                    </div>

                                    <div className="flex flex-col sm:flex-row gap-4">
                                        <Button
                                            variant="outline"
                                            className="h-16 rounded-2xl flex-1 gap-3 border-primary/10 hover:bg-primary/5 font-bold"
                                        >
                                            <Upload size={18} /> Attach Photo/Report
                                        </Button>
                                        <Button
                                            onClick={handleAnalyze}
                                            disabled={isAnalyzing}
                                            className="h-16 rounded-2xl flex-[1.5] medical-gradient text-white font-black text-lg shadow-depth-3 hover:scale-[1.02] transition-all gap-4"
                                        >
                                            {isAnalyzing ? (
                                                <><span className="animate-spin border-2 border-white/30 border-t-white rounded-full h-5 w-5" /> Analyzing...</>
                                            ) : (
                                                <><Sparkles size={20} /> Sarah, Analyze This</>
                                            )}
                                        </Button>
                                    </div>

                                    <div className="pt-6 border-t border-primary/10 flex items-center gap-4 text-xs text-muted-foreground font-bold italic">
                                        <AlertCircle size={14} className="text-amber-500" />
                                        This is for informational purposes only. In case of emergency, call 911.
                                    </div>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="result"
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="space-y-8"
                                >
                                    {/* Result Card */}
                                    <div className="glass-card-premium rounded-[3rem] overflow-hidden border-white/60 shadow-depth-4">
                                        <div className="medical-warm-glow p-10 space-y-8">
                                            <div className="flex justify-between items-start">
                                                <Button variant="ghost" onClick={reset} className="rounded-full h-10 w-10 p-0 hover:bg-white/50">
                                                    <ArrowLeft size={20} />
                                                </Button>
                                                <Badge className={cn(
                                                    "px-6 py-2 rounded-full font-black uppercase tracking-widest text-[10px]",
                                                    result.severity === "High" || result.severity === "Emergency" ? "bg-red-500 text-white" :
                                                        result.severity === "Medium" ? "bg-amber-500 text-white" : "bg-emerald-500 text-white"
                                                )}>
                                                    {result.severity} Severity
                                                </Badge>
                                            </div>

                                            <div className="space-y-6">
                                                <div className="space-y-2">
                                                    <h2 className="text-4xl font-black italic tracking-tighter">Analysis Brief</h2>
                                                    <p className="text-muted-foreground text-lg leading-relaxed font-medium italic">"{result.human_summary}"</p>
                                                </div>

                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
                                                    <div className="bg-white/60 rounded-[2rem] p-6 border border-white/80 space-y-3">
                                                        <div className="flex items-center gap-2 text-primary font-black uppercase text-[10px] tracking-widest">
                                                            <User size={14} /> Suggested Expert
                                                        </div>
                                                        <p className="text-xl font-black text-foreground">{result.suggested_specialist}</p>
                                                    </div>
                                                    <div className="bg-white/60 rounded-[2rem] p-6 border border-white/80 space-y-3">
                                                        <div className="flex items-center gap-2 text-primary font-black uppercase text-[10px] tracking-widest">
                                                            <Clock size={14} /> Urgency Level
                                                        </div>
                                                        <p className="text-xl font-black text-foreground">{result.urgency_level}</p>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="space-y-4">
                                                <h4 className="text-xs font-black uppercase tracking-widest text-primary/60 px-4">Key Observations</h4>
                                                <div className="flex flex-wrap gap-2">
                                                    {result.key_observations?.map((obs: string, i: number) => (
                                                        <Badge key={i} variant="secondary" className="bg-primary/5 text-primary border-primary/10 px-4 py-2 rounded-xl text-xs font-bold">
                                                            • {obs}
                                                        </Badge>
                                                    ))}
                                                </div>
                                            </div>

                                            <div className="pt-8 flex gap-4">
                                                <Button className="flex-1 h-16 rounded-2xl medical-gradient text-white font-black shadow-depth-3 hover:scale-105 transition-all">
                                                    Book Specialist Now
                                                </Button>
                                                <Button variant="outline" className="h-16 px-8 rounded-2xl border-primary/10 font-bold">
                                                    Save to Records
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Sidebar: History */}
                    <div className="lg:col-span-4 space-y-8">
                        <div className="glass-card rounded-[2.5rem] p-8 space-y-8 border-white/40 shadow-depth-2">
                            <h3 className="text-lg font-black flex items-center gap-2">
                                <Activity size={20} className="text-primary" />
                                Recent Reports
                            </h3>

                            <div className="space-y-4">
                                {history.length > 0 ? history.map((h, i) => (
                                    <div key={i} className="group p-4 bg-muted/20 rounded-2xl hover:bg-muted/40 transition-all cursor-pointer border border-transparent hover:border-primary/10">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="text-[10px] font-black text-primary/60 uppercase">
                                                {new Date(h.createdAt).toLocaleDateString()}
                                            </span>
                                            <Badge className="bg-emerald-500/10 text-emerald-600 text-[8px] border-none uppercase">Processed</Badge>
                                        </div>
                                        <p className="text-sm font-bold line-clamp-1">{h.description}</p>
                                        <div className="mt-3 flex items-center gap-2 text-[10px] font-extrabold text-muted-foreground">
                                            <FileText size={12} /> {h.analysis?.suggested_specialist}
                                        </div>
                                    </div>
                                )) : (
                                    <div className="text-center py-12 space-y-4">
                                        <div className="h-12 w-12 bg-muted/30 rounded-full flex items-center justify-center mx-auto">
                                            <Clock size={20} className="text-muted-foreground/30" />
                                        </div>
                                        <p className="text-xs text-muted-foreground font-bold italic">No history yet</p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Educational Card */}
                        <div className="bg-foreground rounded-[2.5rem] p-8 text-background space-y-6 shadow-depth-4">
                            <Sparkles className="h-8 w-8 text-primary" />
                            <h4 className="text-lg font-black leading-tight">Sarah AI uses clinical-grade NLP.</h4>
                            <p className="text-sm font-medium text-background/60 leading-relaxed italic">
                                "Our insights are based on patterns from thousands of medical datasets, ensuring you see the right specialist at the right time."
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
