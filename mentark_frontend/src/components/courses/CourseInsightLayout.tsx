"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Play } from "lucide-react";
import CourseBackground from "./CourseBackground";
import { cn } from "@/lib/utils";

interface CourseInsightLayoutProps {
    course: {
        title: string;
        hero: { hookline: string; intro: string };
        theme: { accentColor: string; animationType: string };
        navigation: { startAnalysisRoute: string };
    };
    children: React.ReactNode;
}

export default function CourseInsightLayout({ course, children }: CourseInsightLayoutProps) {
    const { title, hero, theme, navigation } = course;

    const getButtonClass = () => {
        switch (theme.accentColor) {
            case "indigo": return "bg-indigo-600 hover:bg-indigo-700 ring-indigo-200";
            case "blue": return "bg-blue-600 hover:bg-blue-700 ring-blue-200";
            case "rose": return "bg-rose-600 hover:bg-rose-700 ring-rose-200";
            case "teal": return "bg-teal-600 hover:bg-teal-700 ring-teal-200";
            case "violet": return "bg-violet-600 hover:bg-violet-700 ring-violet-200";
            case "emerald": return "bg-emerald-600 hover:bg-emerald-700 ring-emerald-200";
            case "slate": return "bg-slate-800 hover:bg-slate-900 ring-slate-200";
            default: return "bg-black hover:bg-gray-800 ring-gray-200";
        }
    };

    return (
        <div className="min-h-screen font-sans text-gray-900 selection:bg-gray-200 selection:text-black">
            <CourseBackground type={theme.animationType} accentColor={theme.accentColor} />

            {/* Navigation Bar (Simple) */}
            <nav className="fixed top-0 left-0 right-0 z-50 flex h-16 items-center justify-between px-6 backdrop-blur-md bg-white/50 border-b border-white/20">
                <Link href="/courses" className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-black transition-colors">
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back to Courses</span>
                </Link>

                <Link
                    href={navigation.startAnalysisRoute || '/diagnostic'}
                    className={cn(
                        "flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium text-white transition-all shadow-lg hover:shadow-xl focus:ring-4",
                        getButtonClass()
                    )}
                >
                    <span>Start Analysis</span>
                    <Play className="w-3 h-3 fill-current" />
                </Link>
            </nav>

            <div className="relative z-10 mx-auto max-w-7xl px-4 pt-28 pb-20 sm:px-6 lg:px-8">

                {/* Header Section */}
                <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">

                    {/* Hero Content (Left) */}
                    <div className="lg:col-span-7">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                        >
                            <div className={cn("mb-6 inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium uppercase tracking-widest backdrop-blur-sm",
                                `border-${theme.accentColor}-200 text-${theme.accentColor}-600 bg-${theme.accentColor}-50/50`
                            )}>
                                Course Insight
                            </div>
                            <h1 className="text-4xl font-light tracking-tight text-gray-900 sm:text-5xl md:text-6xl mb-8">
                                {title}
                            </h1>

                            <h2 className="text-lg font-medium text-gray-500 mb-8 italic border-l-2 pl-4 border-gray-300">
                                "{hero.hookline}"
                            </h2>

                            <div className="prose prose-lg text-gray-600 leading-relaxed font-light whitespace-pre-line">
                                {hero.intro}
                            </div>
                        </motion.div>
                    </div>

                    {/* Quick Stats / Right Side Sticky Nav can go here if needed, 
              but for now keeping it clean as per 'white premium' aesthetic 
          */}
                    <div className="lg:col-span-5 relative hidden lg:block">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2, duration: 0.8 }}
                            className="sticky top-32 p-8 rounded-3xl bg-white/40 backdrop-blur-xl border border-white/50 shadow-2xl"
                        >
                            <p className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Why this matters</p>
                            <p className="text-xl text-gray-800 font-light leading-relaxed">
                                "Understanding the hidden curriculum of your degree is often more valuable than the syllabus itself."
                            </p>
                            <div className="mt-8 flex gap-4">
                                <div className="h-1 w-12 rounded-full bg-gray-900/10"></div>
                                <div className="h-1 w-8 rounded-full bg-gray-900/10"></div>
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Dynamic Content Columns */}
                <div className="mt-24">
                    {children}
                </div>

                {/* Footer CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-32 rounded-3xl bg-gray-900 py-16 px-6 text-center shadow-2xl relative overflow-hidden"
                >
                    <div className="relative z-10 max-w-2xl mx-auto">
                        <h2 className="text-3xl font-light text-white mb-6">Ready to see where you actually stand?</h2>
                        <p className="text-gray-400 mb-8 text-lg">
                            This insight was just the beginning. The diagnostic analysis will give you a precise map of your current position.
                        </p>
                        <Link
                            href={navigation.startAnalysisRoute}
                            className="inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-base font-semibold text-gray-900 hover:bg-gray-100 transition-colors"
                        >
                            Begin Full Analysis
                            <Play className="w-4 h-4 fill-current" />
                        </Link>
                    </div>

                    {/* Background glow in footer */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/20 rounded-full blur-[100px]"></div>

                </motion.div>

            </div>
        </div>
    );
}
