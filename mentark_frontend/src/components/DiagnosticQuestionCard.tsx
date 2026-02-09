import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import clsx from 'clsx';
import { Question } from '@/lib/data/jee-11th-diagnostic-questions'; // Type is compatible across all

interface DiagnosticQuestionCardProps {
    question: Question;
    response: string | string[] | undefined;
    onAnswer: (questionId: string, value: string) => void;
    sectionColor: string; // Tailwind class string, e.g., "from-blue-500 to-cyan-500"
    isOptionDisabled?: (value: string) => boolean;
}

export default function DiagnosticQuestionCard({
    question,
    response,
    onAnswer,
    sectionColor,
    isOptionDisabled,
}: DiagnosticQuestionCardProps) {
    // Helper to check if an option is selected
    const isSelected = (value: string) => {
        if (question.type === 'multi') {
            return Array.isArray(response) && response.includes(value);
        }
        return response === value;
    };

    return (
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/20">
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
            >
                {/* Header / Meta */}
                <div className="mb-8">
                    <div className="flex items-center gap-3 mb-4">
                        <div className={clsx(
                            "px-3 py-1 rounded-full text-xs font-bold text-white uppercase tracking-wider bg-gradient-to-r shadow-sm",
                            sectionColor
                        )}>
                            {question.section}
                        </div>
                        {question.type === 'multi' && (
                            <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 bg-slate-100 px-2 py-1 rounded-full border border-slate-200">
                                <CheckCircle2 className="w-3 h-3" />
                                Multiple Choice
                            </div>
                        )}
                    </div>

                    <h2 className="text-2xl md:text-3xl font-bold text-slate-900 leading-tight">
                        {question.question}
                    </h2>
                </div>

                {/* Options */}
                <div className="space-y-3">
                    {question.options.map((option, idx) => {
                        const selected = isSelected(option.value);
                        const disabled = isOptionDisabled ? isOptionDisabled(option.value) : false;

                        return (
                            <motion.button
                                key={option.value}
                                disabled={disabled}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.05 + 0.2 }}
                                onClick={() => onAnswer(question.id, option.value)}
                                className={clsx(
                                    "group relative w-full text-left p-5 rounded-2xl border-2 transition-all duration-300 ease-out",
                                    selected
                                        ? "border-transparent ring-2 ring-offset-2 bg-slate-50"
                                        : disabled
                                            ? "border-slate-100 bg-slate-50 opacity-50 cursor-not-allowed"
                                            : "border-slate-100 hover:border-slate-300 hover:bg-slate-50/50 bg-white"
                                )}
                                style={{
                                    // Dynamically apply ring color if selected
                                    borderColor: selected ? 'transparent' : undefined,
                                    boxShadow: selected ? '0 4px 12px rgba(0,0,0,0.05)' : undefined
                                }}
                            >
                                {/* Active Border Gradient primitive using pseudo-element or inline style for simplicity */}
                                {selected && (
                                    <div
                                        className={clsx("absolute inset-0 rounded-2xl opacity-10 pointer-events-none bg-gradient-to-r", sectionColor)}
                                    />
                                )}

                                {/* Ring color override because Tailwind classes are static */}
                                {selected && (
                                    <div
                                        className={clsx("absolute inset-0 rounded-2xl ring-1 ring-inset pointer-events-none border-transparent", sectionColor)}
                                        style={{ opacity: 0.5 }}
                                    />
                                )}

                                <div className="flex items-center gap-4 relative z-10">
                                    {/* Checkbox/Radio Indicator */}
                                    <div
                                        className={clsx(
                                            "w-6 h-6 flex-shrink-0 flex items-center justify-center transition-all duration-300",
                                            question.type === 'multi' ? "rounded-lg" : "rounded-full",
                                            selected
                                                ? "text-white scale-110 shadow-md"
                                                : "bg-slate-100 text-transparent border border-slate-200 group-hover:border-slate-300"
                                        )}
                                    >
                                        {selected ? (
                                            <div className={clsx("absolute inset-0 w-full h-full bg-gradient-to-r rounded- inherit", sectionColor)} />
                                        ) : null}
                                        <CheckCircle2 className={clsx("w-3.5 h-3.5 relative z-10", selected ? "text-white" : "hidden")} />
                                    </div>

                                    <div className="flex-1">
                                        <span className={clsx(
                                            "text-lg font-medium transition-colors",
                                            selected ? "text-slate-900" : "text-slate-600 group-hover:text-slate-900"
                                        )}>
                                            {option.label}
                                        </span>
                                    </div>
                                </div>
                            </motion.button>
                        );
                    })}
                </div>
            </motion.div>
        </div>
    );
}
