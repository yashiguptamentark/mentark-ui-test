'use client';

import React, { useEffect, useState } from 'react';

// Animation Types
export type AnimationType =
    | 'grid'
    | 'nodes'
    | 'flow'
    | 'molecular'
    | 'matrix'
    | 'blocks'
    | 'waves'
    | 'dna'
    | 'constellation';

interface CourseBackgroundAnimationProps {
    type: string; // Using string to allow loose matching from data, but internally cast to known types
}

export const CourseBackgroundAnimation: React.FC<CourseBackgroundAnimationProps> = ({ type }) => {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    // Render specific background based on type
    const renderBackground = () => {
        if (!mounted) return null; // Avoid hydration mismatch by rendering nothing specific on server/initial client render

        switch (type) {
            case 'grid':
                return (
                    <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.03] animate-grid-move bg-[length:50px_50px] invert" />
                );
            case 'nodes':
                return (
                    <>
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-100/40 via-transparent to-transparent opacity-60" />
                        {Array.from({ length: 20 }).map((_, i) => (
                            <div
                                key={i}
                                className="absolute w-2 h-2 bg-blue-500/40 rounded-full animate-node-pulse"
                                style={{
                                    top: `${Math.random() * 100}%`,
                                    left: `${Math.random() * 100}%`,
                                    animationDelay: `${Math.random() * 5}s`,
                                    animationDuration: `${3 + Math.random() * 4}s`
                                }}
                            />
                        ))}
                    </>
                );
            case 'flow':
                return (
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-200/30 via-transparent to-purple-200/30 animate-slow-flow opacity-50" />
                );
            case 'molecular':
                return (
                    <>
                        {Array.from({ length: 15 }).map((_, i) => (
                            <div
                                key={i}
                                className="absolute w-12 h-12 border border-emerald-500/20 rounded-full animate-molecule"
                                style={{
                                    top: `${Math.random() * 100}%`,
                                    left: `${Math.random() * 100}%`,
                                    width: `${20 + Math.random() * 40}px`,
                                    height: `${20 + Math.random() * 40}px`,
                                    animationDelay: `${Math.random() * 5}s`,
                                }}
                            />
                        ))}
                    </>
                );
            case 'dna':
                return (
                    <div className="absolute inset-0 opacity-30">
                        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-emerald-500/50 to-transparent animate-pulse-slow" />
                        <div className="absolute top-0 left-3/4 w-px h-full bg-gradient-to-b from-transparent via-emerald-500/50 to-transparent animate-pulse-slow delay-1000" />
                        {/* Simulate cross links */}
                        {Array.from({ length: 10 }).map((_, i) => (
                            <div
                                key={i}
                                className="absolute h-px bg-emerald-500/30"
                                style={{
                                    left: '25%',
                                    width: '50%',
                                    top: `${10 + i * 10}%`,
                                    opacity: 0.4
                                }}
                            />
                        ))}
                    </div>
                );
            case 'matrix':
                return (
                    <div className="absolute inset-0 overflow-hidden font-mono text-[10px] leading-3 text-cyan-700/30 select-none pointer-events-none">
                        {Array.from({ length: 30 }).map((_, i) => (
                            <div
                                key={i}
                                className="absolute animate-grid-move"
                                style={{
                                    left: `${i * 3.33}%`,
                                    top: `-${Math.random() * 100}px`,
                                    animationDuration: `${2 + Math.random() * 5}s`,
                                    opacity: 0.3 + Math.random() * 0.4
                                }}
                            >
                                {Array.from({ length: 20 }).map(() => Math.random() > 0.5 ? '1' : '0').join('\n')}
                            </div>
                        ))}
                    </div>
                );
            case 'waves':
                return (
                    <div className="absolute inset-0 bg-gradient-to-r from-sky-200/40 to-blue-200/40 opacity-60">
                        <div
                            className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 invert"
                        />
                    </div>
                );
            case 'blocks':
                return (
                    <div className="absolute inset-0 opacity-40">
                        {Array.from({ length: 15 }).map((_, i) => (
                            <div
                                key={i}
                                className="absolute bg-slate-900/5 backdrop-blur-sm"
                                style={{
                                    top: `${Math.random() * 100}%`,
                                    left: `${Math.random() * 100}%`,
                                    width: `${40 + Math.random() * 60}px`,
                                    height: `${40 + Math.random() * 60}px`,
                                    rotate: `${Math.random() * 90}deg`
                                }}
                            />
                        ))}
                    </div>
                );
            case 'constellation':
                return (
                    <div className="absolute inset-0 opacity-40">
                        {/* Similar to nodes but static lines */}
                        {Array.from({ length: 30 }).map((_, i) => (
                            <div
                                key={i}
                                className="absolute w-1 h-1 bg-slate-400 rounded-full"
                                style={{
                                    top: `${Math.random() * 100}%`,
                                    left: `${Math.random() * 100}%`,
                                    opacity: Math.random()
                                }}
                            />
                        ))}
                    </div>
                );
            default:
                // Default Grid fallback (Light mode grid)
                return (
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:24px_24px] mask-image-[radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
                );
        }
    };

    return (
        <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
            {/* Light Base Layer */}
            <div className="absolute inset-0 bg-slate-50" />

            {/* Dynamic Animation Layer */}
            <div className="absolute inset-0">
                {renderBackground()}
            </div>

            {/* Vignette Overlay for Focus (Light Mode) */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#f8fafc_100%)] opacity-80" />
        </div>
    );
};
