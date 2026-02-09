'use client';

import React from 'react';
import { useJeeTheme } from '@/hooks/useJeeTheme';
import { motion } from 'framer-motion';

interface JeeLayoutProps {
    children: React.ReactNode;
    className?: string;
}

export const JeeLayout: React.FC<JeeLayoutProps> = ({ children, className = '' }) => {
    const theme = useJeeTheme();

    return (
        <div className={`
            relative min-h-screen w-full overflow-hidden text-slate-200
            bg-[#0f172a] /* Slate 900 base */
            selection:bg-${theme.colors.accent}-500/30 selection:text-${theme.colors.accent}-200
        `}>
            {/* Background Layers */}

            {/* 1. Base Grid (Common to all) */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px] opacity-20" />

            {/* 2. Archetype Specific Animation */}
            {theme.animation === 'grid-grow' && (
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.15),transparent_70%)] animate-grid-grow" />
            )}

            {theme.animation === 'sharp-scan' && (
                <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,rgba(99,102,241,0.1),transparent)] animate-sharp-scan" />
            )}

            {theme.animation === 'wave-distort' && (
                <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(139,92,246,0.1),transparent)] animate-wave-distort" />
            )}

            {/* 3. Vignette Overlay */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#0f172a_100%)] pointer-events-none" />

            {/* Content Content - Z-Index to stay above background */}
            <main className={`relative z-10 ${className}`}>
                {children}
            </main>
        </div>
    );
};
