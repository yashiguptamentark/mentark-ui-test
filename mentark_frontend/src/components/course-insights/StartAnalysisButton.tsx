'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react'; // Assuming lucide-react is available, or we can use an SVG
import Link from 'next/link';
import React from 'react';

interface StartAnalysisButtonProps {
    route: string;
    accentColor?: string;
}

export const StartAnalysisButton: React.FC<StartAnalysisButtonProps> = ({ route, accentColor = 'blue' }) => {
    // Map generic colors to Tailwind classes if needed, or use inline styles style={{ '--accent': accentColor }}
    // For now, we'll keep it simple with a consistent primary aesthetic that matches the theme.

    const getColorClasses = (color: string) => {
        const map: Record<string, string> = {
            indigo: 'from-indigo-600 to-violet-600 shadow-indigo-500/25',
            blue: 'from-blue-600 to-indigo-600 shadow-blue-500/25',
            rose: 'from-rose-600 to-pink-600 shadow-rose-500/25',
            teal: 'from-teal-600 to-emerald-600 shadow-teal-500/25',
            violet: 'from-violet-600 to-purple-600 shadow-violet-500/25',
            emerald: 'from-emerald-600 to-teal-600 shadow-emerald-500/25',
            amber: 'from-amber-600 to-orange-600 shadow-amber-500/25',
            sky: 'from-sky-600 to-blue-600 shadow-sky-500/25',
            green: 'from-green-600 to-emerald-600 shadow-green-500/25',
            cyan: 'from-cyan-600 to-blue-600 shadow-cyan-500/25',
            fuchsia: 'from-fuchsia-600 to-pink-600 shadow-fuchsia-500/25',
            lime: 'from-lime-600 to-green-600 shadow-lime-500/25',
            slate: 'from-slate-600 to-gray-600 shadow-slate-500/25',
        };
        return map[color] || 'from-blue-600 to-indigo-600 shadow-blue-500/25';
    };


    return (
        <div className="sticky top-24 z-30 flex justify-end pointer-events-none"> {/* Container to position it */}
            <Link href={route} className="pointer-events-auto">
                <motion.button
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`
            group relative
            flex items-center gap-3
            px-8 py-4
            rounded-full
            bg-gradient-to-r ${getColorClasses(accentColor)}
            text-white font-bold tracking-wide
            shadow-lg hover:shadow-xl
            transition-all duration-300
          `}
                >
                    <span className="absolute inset-0 rounded-full bg-white/20 translate-y-1 blur opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span className="relative">Start Your Analysis</span>
                    <ArrowRight className="w-5 h-5 relative group-hover:translate-x-1 transition-transform" />

                    {/* Pulse Effect on Load */}
                    <span className="absolute -inset-1 rounded-full border border-white/30 animate-pulse opacity-50" />
                </motion.button>
            </Link>
        </div>
    );
};
