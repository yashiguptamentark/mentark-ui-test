"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export const CyberGrid = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-[var(--color-background)] to-[var(--color-background)]" />
    </div>
);

export const HoloWaves = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10 opacity-30">
        <svg className="w-full h-full" viewBox="0 0 1440 320" preserveAspectRatio="none">
            <motion.path
                fill="none"
                stroke="var(--color-electric)"
                strokeWidth="2"
                d="M0,160L48,176C96,192,192,224,288,224C384,224,480,192,576,170.7C672,149,768,139,864,154.7C960,171,1056,213,1152,218.7C1248,224,1344,192,1392,176L1440,160"
                animate={{
                    d: [
                        "M0,160L48,176C96,192,192,224,288,224C384,224,480,192,576,170.7C672,149,768,139,864,154.7C960,171,1056,213,1152,218.7C1248,224,1344,192,1392,176L1440,160",
                        "M0,160L48,144C96,128,192,96,288,106.7C384,117,480,171,576,197.3C672,224,768,224,864,208C960,192,1056,160,1152,149.3C1248,139,1344,149,1392,154.7L1440,160",
                        "M0,160L48,176C96,192,192,224,288,224C384,224,480,192,576,170.7C672,149,768,139,864,154.7C960,171,1056,213,1152,218.7C1248,224,1344,192,1392,176L1440,160"
                    ]
                }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            />
        </svg>
    </div>
);

export const DigitalRain = () => {
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);

    if (!mounted) return null;

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10 opacity-10">
            {[...Array(10)].map((_, i) => (
                <div
                    key={i}
                    className="absolute top-0 w-px h-full bg-gradient-to-b from-transparent via-[var(--color-success)] to-transparent"
                    style={{ left: `${i * 10}%`, opacity: Math.random(), animation: `scanline ${Math.random() * 2 + 2}s linear infinite` }}
                />
            ))}
        </div>
    );
};

export const ReactorCore = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--color-electric)]/10 rounded-full blur-[100px] animate-pulse-slow mix-blend-screen" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-[var(--color-cyan)]/20 rounded-full blur-[60px] animate-pulse mix-blend-overlay" />
        <div className="absolute inset-x-0 bottom-0 h-[400px] bg-gradient-to-t from-[var(--color-background)] to-transparent" />
        <div className="absolute inset-0 grid-bg opacity-20 [perspective:1000px] [transform:rotateX(60deg) translateY(-100px) scale(2)]" />
    </div>
);

export const VoidNoise = () => (
    <div className="absolute inset-0 opacity-10 pointer-events-none -z-10">
        <svg className="w-full h-full filter contrast-125 brightness-110">
            <filter id="noise">
                <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
            </filter>
            <rect width="100%" height="100%" filter="url(#noise)" />
        </svg>
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-background)] via-transparent to-[var(--color-background)]" />
    </div>
);

export const DataStream = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10 opacity-20">
        {[...Array(6)].map((_, i) => (
            <div
                key={i}
                className="absolute top-0 w-[1px] h-full bg-gradient-to-b from-transparent via-[var(--color-electric)] to-transparent animate-scanline"
                style={{
                    left: `${15 + i * 15}%`,
                    animationDelay: `${i * 0.5}s`,
                    animationDuration: `${3 + i}s`
                }}
            />
        ))}
    </div>
);

export const Constellation = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--color-surface)_0%,var(--color-background)_70%)] opacity-40" />
        <div className="absolute top-20 right-20 w-64 h-64 border border-[var(--color-border)]/20 rounded-full animate-[spin_60s_linear_infinite]" />
        <div className="absolute top-40 right-40 w-32 h-32 border border-dashed border-[var(--color-electric)]/20 rounded-full animate-[spin_40s_linear_infinite_reverse]" />
    </div>
);

export const ParticleField = () => {
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);

    if (!mounted) return null;

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
            {[...Array(20)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-[var(--color-cyan)] rounded-full opacity-20"
                    style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                    }}
                    animate={{
                        y: [0, -100, 0],
                        opacity: [0, 1, 0],
                    }}
                    transition={{
                        duration: Math.random() * 5 + 5,
                        repeat: Infinity,
                        ease: "linear",
                        delay: Math.random() * 5
                    }}
                />
            ))}
        </div>
    );
};

export const NeuralGrid = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10 opacity-30">
        <svg className="w-full h-full">
            <pattern id="neural-pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1" className="fill-[var(--color-border)]" />
            </pattern>
            <rect x="0" y="0" width="100%" height="100%" fill="url(#neural-pattern)" />
        </svg>
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-background)] to-transparent" />
    </div>
);

export const DNAHelix = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10 opacity-30">
        <svg className="w-full h-full" preserveAspectRatio="none">
            {[...Array(20)].map((_, i) => (
                <motion.circle
                    key={i}
                    r="2"
                    fill="var(--color-electric)"
                    initial={{ cx: "50%", cy: `${i * 5}%` }}
                    animate={{
                        cx: ["40%", "60%", "40%"],
                        opacity: [0.2, 0.8, 0.2]
                    }}
                    transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: i * 0.1
                    }}
                />
            ))}
            {[...Array(20)].map((_, i) => (
                <motion.circle
                    key={`b-${i}`}
                    r="2"
                    fill="var(--color-cyan)"
                    initial={{ cx: "50%", cy: `${i * 5}%` }}
                    animate={{
                        cx: ["60%", "40%", "60%"],
                        opacity: [0.2, 0.8, 0.2]
                    }}
                    transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: i * 0.1
                    }}
                />
            ))}
        </svg>
    </div>
);

export const AnimatedCircuitBoard = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10 opacity-20">
        <svg className="w-full h-full">
            <defs>
                <pattern id="circuit" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                    <path d="M10,10 L90,10 M10,50 L90,50 M50,10 L50,90" stroke="var(--color-electric)" strokeWidth="1" fill="none" opacity="0.3" />
                    <circle cx="10" cy="10" r="2" fill="var(--color-electric)" />
                    <circle cx="90" cy="90" r="2" fill="var(--color-electric)" />
                    <circle cx="50" cy="50" r="2" fill="var(--color-cyan)" />
                </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#circuit)" />
            {[...Array(5)].map((_, i) => (
                <motion.circle
                    key={i}
                    r="1.5"
                    fill="white"
                    initial={{ cx: 10, cy: 10 + i * 20, opacity: 0 }}
                    animate={{
                        cx: [10, 90, 90, 10, 10],
                        cy: [10 + i * 20, 10 + i * 20, 50, 50, 10 + i * 20],
                        opacity: [0, 1, 1, 1, 0]
                    }}
                    transition={{
                        duration: 5 + i,
                        repeat: Infinity,
                        ease: "linear",
                        delay: i * 0.5
                    }}
                />
            ))}
        </svg>
    </div>
);

export const SecurityGrid = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10 opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        <svg className="w-full h-full absolute inset-0">
            <defs>
                <pattern id="sec-grid" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                    <rect x="0" y="0" width="40" height="40" fill="none" stroke="var(--color-electric)" strokeOpacity="0.1" />
                    <path d="M0 0 L10 0 M0 0 L0 10" stroke="var(--color-electric)" strokeOpacity="0.5" />
                </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#sec-grid)" />
        </svg>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
    </div>
);

export const FuturisticHeroBackground = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        {/* Deep Space Background */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#0f172a_0%,#000_100%)] opacity-80" />

        {/* Main Grid - Full coverage, less fading */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] opacity-30" />

        {/* Perspective Plane (Floor) */}
        <div className="absolute inset-x-0 bottom-0 h-[60vh] bg-[linear-gradient(to_right,#4f46e520_1px,transparent_1px),linear-gradient(to_bottom,#4f46e520_1px,transparent_1px)] bg-[size:40px_40px] [transform-origin:bottom] [transform:perspective(100vh)_rotateX(60deg)_translateY(0)] opacity-40 mask-linear-fade-up" />

        {/* Floating Particles - Dense Field */}
        <ParticleField />

        {/* Large Atmospheric Glows */}
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-[var(--color-electric)]/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-[var(--color-cyan)]/10 rounded-full blur-[120px]" />

        {/* Connecting Lines / Constellations */}
        <div className="absolute inset-0 opacity-20">
            <svg className="w-full h-full">
                <pattern id="hero-hex" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                    <path d="M50 0 L100 25 L100 75 L50 100 L0 75 L0 25 Z" fill="none" stroke="var(--color-electric)" strokeWidth="0.5" opacity="0.5" />
                </pattern>
                <rect width="100%" height="100%" fill="url(#hero-hex)" />
            </svg>
        </div>

        {/* Central visual anchor (Subtle reactor core) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[radial-gradient(circle,rgba(79,70,229,0.1)_0%,transparent_70%)] blur-3xl" />

        {/* Vignette to focus attention */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,#000_100%)] opacity-60" />
    </div>
);
