"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
    ArrowLeft,
    Loader2,
    Sparkles,
    BarChart3,
    Lightbulb,
    Target
} from "lucide-react";
import clsx from "clsx";
import { BAY1Responses } from "@/lib/analytics/ba-general-y1/types";
import { genericQuestions } from "@/lib/analytics/generic-questions";

interface ResultsClientProps {
    courseId: string;
}

export default function ResultsClient({ courseId }: ResultsClientProps) {
    const router = useRouter();
    const [loading, setLoading] = useState(true);
    const [report, setReport] = useState<any>(null);

    useEffect(() => {
        // Determine user profile based on responses
        const responsesData = sessionStorage.getItem(`${courseId}-responses`);

        if (!responsesData) {
            router.push(`/graduate-analytics/${courseId}`);
            return;
        }

        try {
            const responses: BAY1Responses = JSON.parse(responsesData);

            // Basic synthesis logic
            let engagementScore = 0;
            let clarityScore = 0;

            Object.entries(responses).forEach(([qId, answer]) => {
                const question = genericQuestions.find(q => q.id === qId);
                const option = question?.options.find(o => o.id === (Array.isArray(answer) ? answer[0] : answer));
                if (option?.id === "A") { engagementScore += 2; clarityScore += 2; }
                if (option?.id === "B") { engagementScore += 1; clarityScore += 1; }
            });

            const profileType = engagementScore > 12 ? "Focused Achiever" : "Exploratory Learner";

            setReport({
                profileType,
                engagementScore,
                courseId: courseId
            });
            setLoading(false);

        } catch (e) {
            console.error("Failed to parse results", e);
            setLoading(false);
        }

    }, [courseId, router]);


    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <Loader2 className="h-10 w-10 animate-spin text-emerald-600" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 p-6 md:p-12">
            <div className="max-w-4xl mx-auto">
                <button
                    onClick={() => router.push('/courses')}
                    className="flex items-center gap-2 text-slate-500 hover:text-slate-900 transition mb-8"
                >
                    <ArrowLeft className="h-5 w-5" />
                    <span>Back to Courses</span>
                </button>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-3xl shadow-xl overflow-hidden"
                >
                    {/* Header */}
                    <div className="bg-gradient-to-r from-emerald-600 to-teal-600 p-8 md:p-12 text-white text-center">
                        <div className="inline-flex items-center justify-center p-4 bg-white/20 rounded-full mb-6 backdrop-blur-sm">
                            <Sparkles className="h-8 w-8 text-yellow-300" />
                        </div>
                        <h1 className="text-3xl md:text-5xl font-bold mb-4">Initial Profile Analysis</h1>
                        <p className="text-emerald-100 text-lg md:text-xl max-w-2xl mx-auto">
                            Based on your responses for {courseId}, here is a preliminary insight into your learning style.
                        </p>
                    </div>

                    <div className="p-8 md:p-12 space-y-12">
                        {/* Core Insight */}
                        <div className="text-center">
                            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Dominant Style</h2>
                            <h3 className="text-4xl font-extrabold text-slate-800 mb-4">{report.profileType}</h3>
                            <p className="text-slate-600 leading-relaxed max-w-2xl mx-auto">
                                {report.profileType === "Focused Achiever"
                                    ? "You show strong clarity and drive. You likely prefer structured paths and have specific goals in mind. Focus on deepening your expertise."
                                    : "You value breadth and flexibility. You are likely open to new ideas and prefer a learning environment that allows you to connect different concepts."}
                            </p>
                        </div>

                        {/* Metrics Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 text-center">
                                <BarChart3 className="h-8 w-8 text-teal-600 mx-auto mb-3" />
                                <h4 className="font-bold text-slate-700 mb-1">Engagement</h4>
                                <p className="text-sm text-slate-500">Your level of active participation potential is high.</p>
                            </div>
                            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 text-center">
                                <Target className="h-8 w-8 text-rose-500 mx-auto mb-3" />
                                <h4 className="font-bold text-slate-700 mb-1">Clarity</h4>
                                <p className="text-sm text-slate-500">
                                    {report.engagementScore > 10 ? "You have clear goals." : "You are still exploring options."}
                                </p>
                            </div>
                            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 text-center">
                                <Lightbulb className="h-8 w-8 text-amber-500 mx-auto mb-3" />
                                <h4 className="font-bold text-slate-700 mb-1">Potential</h4>
                                <p className="text-sm text-slate-500">Strong foundation for future growth in this field.</p>
                            </div>
                        </div>

                        {/* Notice */}
                        <div className="bg-blue-50 border border-blue-100 p-6 rounded-xl flex gap-4 items-start">
                            <div className="p-2 bg-blue-100 rounded-lg text-blue-600 shrink-0">
                                <Sparkles className="h-5 w-5" />
                            </div>
                            <div>
                                <h4 className="font-bold text-blue-900 mb-1">Full Analytics Coming Soon</h4>
                                <p className="text-blue-700/80 text-sm leading-relaxed">
                                    Detailed psychometric signal analysis for <strong>{courseId}</strong> is currently being calibrated.
                                    Check back later for deeper insights into your "Abstration Readiness" and "Learning Stability".
                                </p>
                            </div>
                        </div>

                    </div>
                </motion.div>
            </div>
        </div>
    );
}
