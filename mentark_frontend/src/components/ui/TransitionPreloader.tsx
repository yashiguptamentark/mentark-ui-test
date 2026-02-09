"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";

interface TransitionPreloaderProps {
    onComplete?: () => void;
    text?: string;
}

export default function TransitionPreloader({
    onComplete,
    text = "Illuminating your future path..."
}: TransitionPreloaderProps) {
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        // Sequence:
        // 1. Show logo + text (1.5s)
        // 2. Fade out (1s)
        // 3. Complete
        const timer = setTimeout(() => {
            setIsVisible(false);
            setTimeout(() => {
                onComplete?.();
            }, 800); // Wait for exit animation to finish
        }, 2000);

        return () => clearTimeout(timer);
    }, [onComplete]);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0f172a]"
                >
                    {/* Glowing Background Effect */}
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[100px] animate-pulse-slow" />
                    </div>

                    <div className="relative z-10 flex flex-col items-center space-y-8">
                        {/* Logo Animation */}
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="relative"
                        >
                            <div className="p-4 rounded-2xl border border-indigo-500/30 bg-indigo-500/5 backdrop-blur-md shadow-[0_0_30px_rgba(79,70,229,0.2)]">
                                <Sparkles className="w-12 h-12 text-indigo-400" />
                            </div>
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                                className="absolute -inset-1 rounded-2xl border border-indigo-500/30 border-t-transparent border-l-transparent"
                            />
                        </motion.div>

                        {/* Text Animation */}
                        <div className="text-center space-y-2">
                            <motion.h1
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3, duration: 0.6 }}
                                className="text-2xl font-bold tracking-widest text-white"
                            >
                                MENTARK
                            </motion.h1>
                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.6, duration: 0.6 }}
                                className="text-slate-400 font-light tracking-wide text-sm"
                            >
                                {text}
                            </motion.p>
                        </div>

                        {/* Loading Bar */}
                        <motion.div
                            initial={{ width: 0, opacity: 0 }}
                            animate={{ width: 120, opacity: 1 }}
                            transition={{ delay: 0.4, duration: 1.5, ease: "easeInOut" }}
                            className="h-0.5 bg-gradient-to-r from-transparent via-indigo-500 to-transparent"
                        />
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
