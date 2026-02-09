'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useJeeTheme } from '@/hooks/useJeeTheme';
import { CheckCircle2, XCircle } from 'lucide-react';

interface Option {
    id: string;
    text: string;
}

interface JeeQuestionCardProps {
    question: string;
    options: Option[];
    onSelect: (optionId: string) => void;
    selectedOption: string | string[] | null;
    isCorrect?: boolean | null; // null = not validated yet
    correctOptionId?: string | null;
}

export const JeeQuestionCard: React.FC<JeeQuestionCardProps> = ({
    question,
    options,
    onSelect,
    selectedOption,
    isCorrect,
    correctOptionId
}) => {
    const theme = useJeeTheme();

    return (
        <div className="w-full max-w-2xl mx-auto">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={isCorrect === false ? { x: [-5, 5, -5, 5, 0] } : { opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className={`
                    bg-white rounded-2xl shadow-xl overflow-hidden border-t-4
                    border-${theme.colors.accent}-500 relative
                `}
            >
                {/* Question Area */}
                <div className="p-8 pb-6">
                    <h3 className="text-xl md:text-2xl font-semibold text-slate-800 leading-relaxed">
                        {question}
                    </h3>
                </div>

                {/* Options Area */}
                <div className="p-8 pt-2 space-y-4">
                    {options.map((option) => {
                        const isSelected = selectedOption === option.id || (Array.isArray(selectedOption) && selectedOption.includes(option.id));
                        const isThisCorrect = correctOptionId === option.id;
                        const showCorrect = correctOptionId && isThisCorrect;
                        const showWrong = isSelected && isCorrect === false;

                        return (
                            <motion.button
                                key={option.id}
                                onClick={() => onSelect(option.id)}
                                whileHover={{ scale: 1.02, y: -2 }}
                                whileTap={{ scale: 0.98 }}
                                className={`
                                    w-full text-left p-4 rounded-xl border-2 transition-all duration-300 flex items-center justify-between group
                                    ${showCorrect
                                        ? `bg-${theme.colors.accent}-50 border-${theme.colors.accent}-500 shadow-[0_0_20px_rgba(59,130,246,0.3)]`
                                        : showWrong
                                            ? 'bg-rose-50 border-rose-500'
                                            : isSelected
                                                ? `bg-${theme.colors.accent}-50/50 border-${theme.colors.accent}-500`
                                                : 'bg-white border-slate-100 hover:border-slate-300 hover:shadow-md'
                                    }
                                `}
                            >
                                <span className={`text-lg font-medium ${showWrong ? 'text-rose-700' : 'text-slate-700'}`}>
                                    {option.text}
                                </span>

                                {/* Feedback Icons */}
                                <div className="ml-4 shrink-0">
                                    {showCorrect && (
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            className={`text-${theme.colors.accent}-600`}
                                        >
                                            <CheckCircle2 size={24} />
                                        </motion.div>
                                    )}
                                    {showWrong && (
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            className="text-rose-500"
                                        >
                                            <XCircle size={24} />
                                        </motion.div>
                                    )}
                                    {!(Array.isArray(selectedOption) ? selectedOption.length > 0 : selectedOption) && (
                                        <div className={`
                                            w-6 h-6 rounded-full border-2 border-slate-200 
                                            group-hover:border-${theme.colors.accent}-400 transition-colors
                                        `} />
                                    )}
                                </div>
                            </motion.button>
                        );
                    })}
                </div>

                {/* Progress Bar (Bottom) */}
                {(Array.isArray(selectedOption) ? selectedOption.length > 0 : selectedOption) && (
                    <motion.div
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 1.5 }}
                        className={`h-1 bg-${theme.colors.accent}-500 absolute bottom-0 left-0`}
                    />
                )}
            </motion.div>
        </div>
    );
};
