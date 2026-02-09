"use client";

import { motion } from "framer-motion";
import { LucideIcon, ChevronRight } from "lucide-react";

interface CourseCardProps {
    title: string;
    description?: string;
    icon?: React.ReactNode;
    onClick: () => void;
    accentColor?: string;
    variant?: "summary" | "hub" | "year";
}

export const CourseCard = ({
    title,
    description,
    icon,
    onClick,
    accentColor = "indigo-600",
    variant = "hub",
}: CourseCardProps) => {
    return (
        <motion.div
            whileHover={{ y: -8, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onClick}
            className="group relative cursor-pointer"
        >
            {/* Card Body */}
            <div className="relative h-full bg-white rounded-[2.5rem] p-8 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.08)] border border-slate-100 group-hover:border-slate-200 group-hover:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.12)] transition-all duration-500 overflow-hidden">
                {/* Subtle Accent Glow */}
                <div className={`absolute -right-20 -top-20 w-40 h-40 bg-${accentColor}/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />

                <div className="relative h-full flex flex-col items-start gap-6">
                    {/* Icon Container */}
                    {icon && (
                        <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br from-${accentColor}/10 to-white flex items-center justify-center text-${accentColor} group-hover:scale-110 transition-transform duration-500`}>
                            {icon}
                        </div>
                    )}

                    <div className="flex-grow space-y-3">
                        <h3 className="text-2xl font-bold text-slate-900 tracking-tight group-hover:text-black transition-colors">
                            {title}
                        </h3>
                        {description && (
                            <p className="text-slate-500 leading-relaxed text-sm group-hover:text-slate-600 transition-colors">
                                {description}
                            </p>
                        )}
                    </div>

                    {/* Action Indicator */}
                    <div className={`flex items-center gap-2 text-sm font-bold text-${accentColor} tracking-widest uppercase opacity-80 group-hover:opacity-100 group-hover:gap-4 transition-all duration-300`}>
                        <span>View Details</span>
                        <ChevronRight className="w-4 h-4" />
                    </div>
                </div>
            </div>
        </motion.div>
    );
};
