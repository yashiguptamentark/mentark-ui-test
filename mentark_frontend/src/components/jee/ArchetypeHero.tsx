'use client';

import React from 'react';
import { useJeeTheme } from '@/hooks/useJeeTheme';
import { motion } from 'framer-motion';

export const ArchetypeHero: React.FC = () => {
    const theme = useJeeTheme();

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full max-w-4xl mx-auto text-center mb-12 mt-8"
        >
            {/* Archetype Badge */}
            <div className={`
                inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase mb-6
                bg-${theme.colors.accent}-500/10 text-${theme.colors.accent}-400 border border-${theme.colors.accent}-500/20
            `}>
                <span className="relative flex h-2 w-2">
                    <span className={`animate-ping absolute inline-flex h-full w-full rounded-full bg-${theme.colors.accent}-400 opacity-75`}></span>
                    <span className={`relative inline-flex rounded-full h-2 w-2 bg-${theme.colors.accent}-500`}></span>
                </span>
                The Strategic Order
            </div>

            {/* Main Title */}
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6">
                <span className={`text-${theme.colors.accent}-400 block text-lg font-medium mb-2 uppercase tracking-[0.2em] opacity-80`}>
                    Identity: {theme.name}
                </span>
                {theme.description.split('. ')[0]}.
            </h1>

            {/* Subtext */}
            <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
                {theme.description.split('. ').slice(1).join('. ')}
            </p>

            {/* Decorative Line */}
            <div className={`h-px w-24 mx-auto mt-8 bg-gradient-to-r from-transparent via-${theme.colors.accent}-500/50 to-transparent`} />
        </motion.div>
    );
};
