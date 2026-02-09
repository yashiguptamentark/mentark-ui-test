"use client";

import { useState, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import {
    ArrowLeft,
    ArrowRight,
    CheckCircle2,
    Brain,
    Sparkles
} from "lucide-react";
import clsx from "clsx";
import { genericQuestions } from "@/lib/analytics/generic-questions";
import { Likert4, BAY1Responses } from "@/lib/analytics/ba-general-y1/types";

// Helper to group generic questions for the UI
const sections = [
    {
        id: "general",
        title: "General Assessment",
        icon: <Brain className="h-5 w-5" />,
        color: "from-emerald-500 to-teal-500",
        questions: genericQuestions,
    }
];

interface AnalyticsClientProps {
    courseId: string;
}

export default function AnalyticsClient({ courseId }: AnalyticsClientProps) {
    const router = useRouter();
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [responses, setResponses] = useState<BAY1Responses>({});
    const [isAnalyzing, setIsAnalyzing] = useState(false);

    const currentSection = sections[0];
    const currentQuestion = currentSection.questions[currentQuestionIndex];
    const isLastQuestion = currentQuestionIndex === currentSection.questions.length - 1;

    const progress = useMemo(() => {
        const totalQuestions = currentSection.questions.length;
        const answeredQuestions = Object.keys(responses).length;
        return Math.round((answeredQuestions / totalQuestions) * 100);
    }, [responses]);

    const handleAnswer = useCallback((questionId: string, value: string) => {
        setResponses(prev => ({ ...prev, [questionId]: value as Likert4 }));
    }, []);

    const handleNext = () => {
        if (currentQuestionIndex < currentSection.questions.length - 1) {
            setCurrentQuestionIndex(prev => prev + 1);
        } else {
            handleComplete();
        }
    };

    const handlePrevious = () => {
        if (currentQuestionIndex > 0) {
            setCurrentQuestionIndex(prev => prev - 1);
        }
    };

    const handleComplete = useCallback(async () => {
        setIsAnalyzing(true);

        // Simulate generic "analysis" delay
        setTimeout(() => {
            // Store responses and redirect to results
            sessionStorage.setItem(`${courseId}-responses`, JSON.stringify(responses));
            router.push(`/graduate-analytics/${courseId}/results`);
        }, 1500);

    }, [responses, router, courseId]);

    const canProceed = useMemo(() => {
        if (!currentQuestion) return false;
        return responses[currentQuestion.id] !== undefined;
    }, [currentQuestion, responses]);

    if (isAnalyzing) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-emerald-500 mx-auto mb-4"></div>
                    <p className="text-slate-600 text-lg">Analyzing your profile...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[var(--color-background)]">
            {/* Header */}
            <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-[var(--color-border)] shadow-sm">
                <div className="mx-auto max-w-4xl px-4 py-4">
                    <div className="flex items-center justify-between">
                        <button
                            onClick={() => router.push('/courses')}
                            className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition"
                        >
                            <ArrowLeft className="h-5 w-5" />
                            <span>Exit</span>
                        </button>

                        <div className="flex-1 mx-6">
                            <div className="h-3 bg-slate-200 rounded-full overflow-hidden shadow-inner">
                                <motion.div
                                    className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 shadow-sm"
                                    initial={{ width: 0 }}
                                    animate={{ width: `${progress}%` }}
                                    transition={{ duration: 0.3, ease: "easeOut" as any }}
                                />
                            </div>
                        </div>

                        <div className="text-sm text-slate-600">
                            {currentQuestionIndex + 1} / {currentSection.questions.length}
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="mx-auto max-w-2xl px-4 py-12">
                <AnimatePresence mode="wait">
                    {currentQuestion && (
                        <motion.div
                            key={currentQuestionIndex}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                            className="space-y-8"
                        >
                            <div>
                                <span className="inline-block px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-semibold tracking-wide uppercase mb-4">
                                    Question {currentQuestionIndex + 1}
                                </span>
                                <h2 className="text-2xl md:text-3xl font-bold text-slate-900 leading-tight">
                                    {currentQuestion.prompt}
                                </h2>
                            </div>

                            <div className="space-y-4">
                                {currentQuestion.options.map((option) => {
                                    const isSelected = responses[currentQuestion.id] === option.id;
                                    return (
                                        <motion.button
                                            key={option.id}
                                            onClick={() => handleAnswer(currentQuestion.id, option.id)}
                                            whileHover={{ scale: 1.02, backgroundColor: "rgb(240, 253, 244)" }} // emerald-50
                                            whileTap={{ scale: 0.98 }}
                                            className={clsx(
                                                "w-full text-left p-5 rounded-2xl border-2 transition-all duration-200 flex items-center justify-between group",
                                                isSelected
                                                    ? "bg-emerald-50 border-emerald-500 shadow-md"
                                                    : "bg-white border-slate-200 hover:border-emerald-300"
                                            )}
                                        >
                                            <span className={clsx(
                                                "text-lg font-medium",
                                                isSelected ? "text-slate-900" : "text-slate-700 group-hover:text-slate-900"
                                            )}>
                                                {option.label}
                                            </span>
                                            {isSelected && (
                                                <CheckCircle2 className="h-6 w-6 text-emerald-500" />
                                            )}
                                        </motion.button>
                                    );
                                })}
                            </div>

                            <div className="flex items-center justify-between pt-8 border-t border-slate-100">
                                <button
                                    onClick={handlePrevious}
                                    disabled={currentQuestionIndex === 0}
                                    className={clsx(
                                        "flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition",
                                        currentQuestionIndex > 0
                                            ? "text-slate-600 hover:bg-slate-100"
                                            : "text-slate-300 cursor-not-allowed"
                                    )}
                                >
                                    <ArrowLeft className="h-4 w-4" />
                                    Previous
                                </button>

                                <button
                                    onClick={handleNext}
                                    disabled={!canProceed}
                                    className={clsx(
                                        "flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-white transition shadow-lg",
                                        canProceed
                                            ? "bg-gradient-to-r from-emerald-600 to-teal-600 hover:shadow-xl hover:scale-105"
                                            : "bg-slate-200 cursor-not-allowed shadow-none"
                                    )}
                                >
                                    {isLastQuestion ? "Complete Analysis" : "Next Question"}
                                    {!isLastQuestion && <ArrowRight className="h-5 w-5" />}
                                    {isLastQuestion && <Sparkles className="h-5 w-5" />}
                                </button>
                            </div>

                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
