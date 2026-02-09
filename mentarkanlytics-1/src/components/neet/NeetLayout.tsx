'use client';

import React from 'react';
import { useNeetTheme } from '@/hooks/useNeetTheme';

interface NeetLayoutProps {
    children: React.ReactNode;
    className?: string;
}

export const NeetLayout: React.FC<NeetLayoutProps> = ({ children, className = '' }) => {
    const theme = useNeetTheme();

    return (
        <div className={`
            relative min-h-screen w-full overflow-hidden text-slate-200
            bg-[#0f172a]
            selection:bg-rose-500/30 selection:text-rose-200
        `}>
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px] opacity-20" />

            {theme.animation === 'grid-grow' && (
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(244,63,94,0.15),transparent_70%)] animate-grid-grow" />
            )}
            {theme.animation === 'sharp-scan' && (
                <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,rgba(225,29,72,0.1),transparent)] animate-sharp-scan" />
            )}
            {theme.animation === 'wave-distort' && (
                <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(190,18,60,0.1),transparent)] animate-wave-distort" />
            )}

            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#0f172a_100%)] pointer-events-none" />

            <main className={`relative z-10 ${className}`}>
                {children}
            </main>
        </div>
    );
};
