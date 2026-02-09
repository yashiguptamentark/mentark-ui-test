"use client";

import React from "react";
import { CourseTopBar } from "./CourseTopBar";
import { motion } from "framer-motion";

interface CourseLayoutWhiteProps {
    children: React.ReactNode;
    showStartAnalysis?: boolean;
    onStartAnalysis?: () => void;
    accentColor?: string;
    backPath?: string;
}

export const CourseLayoutWhite = ({
    children,
    showStartAnalysis = false,
    onStartAnalysis,
    accentColor = "indigo-600",
    backPath,
}: CourseLayoutWhiteProps) => {
    return (
        <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
            {/* Background Texture */}
            <div className="fixed inset-0 pointer-events-none opacity-[0.03] grid-bg-white" />

            <CourseTopBar
                showStartAnalysis={showStartAnalysis}
                onStartAnalysis={onStartAnalysis}
                accentColor={accentColor}
                backPath={backPath}
            />

            <main className="relative z-10 w-full overflow-hidden">
                {children}
            </main>

            {/* Decorative Light Elements */}
            <div className="fixed bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-slate-200 to-transparent opacity-50" />
        </div>
    );
};
