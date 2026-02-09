'use client';

import { motion } from 'framer-motion';
import React from 'react';

import { twMerge } from 'tailwind-merge';

interface CourseCardProps {
    title?: string; // Optional title for grouped sections
    children: React.ReactNode;
    className?: string;
    delay?: number;
}

export const CourseCard: React.FC<CourseCardProps> = ({ title, children, className = '', delay = 0 }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay, ease: "easeOut" }}
            className={twMerge(`
                relative overflow-hidden rounded-2xl
                bg-white/80 backdrop-blur-md
                border border-slate-200
                p-6 md:p-8
                hover:border-indigo-300 hover:bg-white hover:shadow-xl hover:shadow-indigo-500/10
                transition-all duration-300
                group
            `, className)}
        >
            {/* Subtle Glow Effect - Adjusted for Light Mode */}
            <div className="absolute -inset-px bg-gradient-to-r from-transparent via-indigo-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm pointer-events-none" />

            {title && (
                <h3 className="text-xl font-semibold text-slate-900 group-hover:text-indigo-900 mb-4 tracking-wide transition-colors">
                    {title}
                </h3>
            )}

            <div className="relative z-10 text-slate-600 group-hover:text-slate-900 leading-relaxed space-y-4 transition-colors">
                {children}
            </div>
        </motion.div>
    );
};
