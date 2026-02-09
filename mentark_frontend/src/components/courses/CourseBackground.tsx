"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface CourseBackgroundProps {
    type: string;
    accentColor: string;
}

export default function CourseBackground({ type, accentColor }: CourseBackgroundProps) {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return <div className="fixed inset-0 bg-[#F9FAFB] -z-50" />;

    const getColor = (opacity: number) => {
        switch (accentColor) {
            case "indigo": return `rgba(99, 102, 241, ${opacity})`;
            case "blue": return `rgba(59, 130, 246, ${opacity})`;
            case "rose": return `rgba(244, 63, 94, ${opacity})`;
            case "teal": return `rgba(20, 184, 166, ${opacity})`;
            case "violet": return `rgba(139, 92, 246, ${opacity})`;
            case "emerald": return `rgba(16, 185, 129, ${opacity})`;
            case "green": return `rgba(34, 197, 94, ${opacity})`;
            case "slate": return `rgba(100, 116, 139, ${opacity})`;
            default: return `rgba(99, 102, 241, ${opacity})`;
        }
    };

    return (
        <div className="fixed inset-0 -z-50 overflow-hidden bg-[#F9FAFB]">

            {/* Base Gradient */}
            <div
                className="absolute inset-0 opacity-30"
                style={{
                    background: `radial-gradient(circle at 50% 50%, ${getColor(0.05)}, transparent 70%)`
                }}
            />

            {/* Grid Animation (Math, Physics, JEE) */}
            {type === "grid" && (
                <div className="absolute inset-0 opacity-[0.03]"
                    style={{
                        backgroundImage: `linear-gradient(${getColor(0.5)} 1px, transparent 1px), linear-gradient(90deg, ${getColor(0.5)} 1px, transparent 1px)`,
                        backgroundSize: '40px 40px'
                    }}>
                    <motion.div
                        className="absolute inset-0"
                        animate={{ y: [0, 40] }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        style={{
                            backgroundImage: `linear-gradient(${getColor(0.5)} 1px, transparent 1px), linear-gradient(90deg, ${getColor(0.5)} 1px, transparent 1px)`,
                            backgroundSize: '40px 40px'
                        }}
                    />
                </div>
            )}

            {/* Nodes Integration (CS, Tech) */}
            {type === "nodes" && (
                <div className="absolute inset-0">
                    {[...Array(20)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="absolute rounded-full"
                            style={{
                                width: Math.random() * 4 + 2 + 'px',
                                height: Math.random() * 4 + 2 + 'px',
                                backgroundColor: getColor(0.2),
                                left: `${Math.random() * 100}%`,
                                top: `${Math.random() * 100}%`,
                            }}
                            animate={{
                                y: [0, Math.random() * 100 - 50],
                                x: [0, Math.random() * 100 - 50],
                                opacity: [0.1, 0.3, 0.1],
                            }}
                            transition={{
                                duration: Math.random() * 10 + 10,
                                repeat: Infinity,
                                ease: "linear",
                            }}
                        />
                    ))}
                </div>
            )}

            {/* Molecular/Organic (Biology, Pharma) */}
            {type === "molecular" && (
                <div className="absolute inset-0">
                    {[...Array(15)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="absolute border rounded-full"
                            style={{
                                width: Math.random() * 60 + 20 + 'px',
                                height: Math.random() * 60 + 20 + 'px',
                                borderColor: getColor(0.1),
                                left: `${Math.random() * 100}%`,
                                top: `${Math.random() * 100}%`,
                            }}
                            animate={{
                                rotate: 360,
                                scale: [1, 1.1, 1],
                            }}
                            transition={{
                                duration: Math.random() * 20 + 20,
                                repeat: Infinity,
                                ease: "linear",
                            }}
                        />
                    ))}
                </div>
            )}

            {/* Flow (Arts, Sociology) */}
            {type === "flow" && (
                <motion.div
                    className="absolute inset-0 opacity-[0.05]"
                    animate={{
                        backgroundPosition: ["0% 0%", "100% 100%"],
                    }}
                    transition={{
                        duration: 30,
                        repeat: Infinity,
                        repeatType: "reverse",
                    }}
                    style={{
                        background: `linear-gradient(45deg, ${getColor(0.5)}, transparent, ${getColor(0.5)})`,
                        backgroundSize: "200% 200%",
                    }}
                />
            )}

        </div>
    );
}
