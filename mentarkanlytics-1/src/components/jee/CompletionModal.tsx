'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useJeeTheme } from '@/hooks/useJeeTheme';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface CompletionModalProps {
    isOpen: boolean;
    onClose: () => void;
    resultsLink?: string;
}

export const CompletionModal: React.FC<CompletionModalProps> = ({ isOpen, onClose, resultsLink = '/jee' }) => {
    const theme = useJeeTheme();
    const router = useRouter();

    if (!isOpen) return null;

    const handleProceed = () => {
        onClose();
        if (resultsLink && resultsLink !== '#') {
            router.push(resultsLink);
        }
    };

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                {/* Backdrop */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-slate-900/90 backdrop-blur-md"
                    onClick={onClose}
                />

                {/* Modal Content */}
                <motion.div
                    initial={{ scale: 0.9, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    className={`
                        relative w-full max-w-lg bg-slate-900 border border-${theme.colors.accent}-500/30 
                        rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden
                    `}
                >
                    {/* Archetype Header */}
                    <div className={`bg-${theme.colors.accent}-500/10 p-6 flex justify-center border-b border-${theme.colors.accent}-500/20`}>
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring", stiffness: 200, damping: 15 }}
                            className={`p-4 rounded-full bg-${theme.colors.accent}-500/20 text-${theme.colors.accent}-400`}
                        >
                            <CheckCircle size={48} />
                        </motion.div>
                    </div>

                    <div className="p-8 text-center space-y-6">
                        <h2 className="text-2xl font-bold text-white tracking-wide">
                            {theme.completionTitle}
                        </h2>

                        <p className="text-slate-400">
                            You have completed this module of the Strategic Order. Your performance data has been stabilized.
                        </p>

                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={handleProceed}
                            className={`
                                w-full py-4 rounded-xl font-bold text-lg
                                bg-${theme.colors.accent}-600 hover:bg-${theme.colors.accent}-500
                                text-white shadow-lg shadow-${theme.colors.accent}-500/20
                                transition-all flex items-center justify-center gap-2
                            `}
                        >
                            Proceed to Intelligence
                            <ArrowRight size={20} />
                        </motion.button>
                    </div>

                    {/* Decorative Bottom Line */}
                    <div className={`h-1 w-full bg-gradient-to-r from-${theme.colors.accent}-600 to-${theme.colors.accent}-400`} />
                </motion.div>
            </div>
        </AnimatePresence>
    );
};
