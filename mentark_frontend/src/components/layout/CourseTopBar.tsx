"use client";

import { useRouter, usePathname } from "next/navigation";
import { ArrowLeft, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

interface CourseTopBarProps {
    showStartAnalysis?: boolean;
    onStartAnalysis?: () => void;
    accentColor?: string;
    backPath?: string;
}

export const CourseTopBar = ({
    showStartAnalysis = false,
    onStartAnalysis,
    accentColor = "indigo-600",
    backPath,
}: CourseTopBarProps) => {
    const router = useRouter();
    const pathname = usePathname();

    const handleBack = () => {
        if (backPath) {
            router.push(backPath);
        } else {
            router.back();
        }
    };

    // Determine level for breadcrumbs or context
    const pathParts = pathname.split("/").filter(Boolean);
    const isHome = pathParts.length === 1; // /courses

    return (
        <header className="sticky top-0 z-[100] h-16 md:h-20 bg-white/80 backdrop-blur-xl border-b border-slate-200">
            <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
                {/* Left: Back Button */}
                <div className="flex-1 flex items-center">
                    {!isHome && (
                        <button
                            onClick={handleBack}
                            className="flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors group"
                        >
                            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                            <span className="text-sm font-semibold uppercase tracking-wider hidden sm:inline">Back</span>
                        </button>
                    )}
                </div>

                {/* Center: Logo */}
                <div
                    className="flex items-center gap-3 cursor-pointer"
                    onClick={() => router.push("/courses")}
                >
                    <div className={`p-2 rounded-xl bg-${accentColor}/10 border border-${accentColor}/20 shadow-sm`}>
                        <Sparkles className={`w-5 h-5 text-${accentColor}`} />
                    </div>
                    <span className="text-xl font-black tracking-tighter text-slate-900">
                        MENTARK<span className={`text-${accentColor}`}>.</span>
                    </span>
                </div>

                {/* Right: Action */}
                <div className="flex-1 flex items-center justify-end">
                    {showStartAnalysis && (
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={onStartAnalysis}
                            className={`px-6 py-2.5 rounded-xl bg-${accentColor} text-white font-bold text-sm shadow-lg shadow-${accentColor}/20 hover:shadow-xl hover:shadow-${accentColor}/30 transition-all`}
                        >
                            START ANALYSIS
                        </motion.button>
                    )}
                </div>
            </div>
        </header>
    );
};
