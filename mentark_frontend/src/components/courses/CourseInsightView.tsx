"use client";

import React, { useRef } from "react";
import { CourseInsight } from "@/lib/data/course-insights";
import Link from "next/link";
import { ArrowLeft, Target, ArrowRight, Brain, BookOpen, Clock, Play } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { getCourseStartUrl } from "@/lib/data/course-routes";
import { useSearchParams } from "next/navigation";

interface CourseInsightViewProps {
    course: CourseInsight;
}

export default function CourseInsightView({ course }: CourseInsightViewProps) {
    const searchParams = useSearchParams();
    const targetParam = searchParams.get("target");
    const targetUrl = targetParam || getCourseStartUrl(course.slug);

    // Parser tailored for Clean Light Mode
    const renderContent = (content: string) => {
        const lines = content.split("\n");
        const sections: JSX.Element[] = [];
        let currentSection: React.ReactNode[] = [];
        let keyCounter = 0;

        const flushSection = () => {
            if (currentSection.length > 0) {
                sections.push(
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.4 }}
                        className="mb-6"
                        key={`sec-${keyCounter++}`}
                    >
                        {currentSection}
                    </motion.div>
                );
                currentSection = [];
            }
        };

        lines.forEach((line, index) => {
            const trimmedLine = line.trim();
            if (!trimmedLine) {
                if (currentSection.length > 0) flushSection();
                return;
            }

            // Main Headers (1. ...)
            if (/^\d+\.\s/.test(trimmedLine)) {
                flushSection();
                sections.push(
                    <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="mt-12 mb-6"
                        key={`header-${index}`}
                    >
                        <h2 className="text-3xl font-bold text-slate-900 tracking-tight leading-tight">
                            {line.replace(/^\d+\.\s/, "")}
                        </h2>
                        <div className="h-1 w-12 bg-indigo-600 mt-3 rounded-full"></div>
                    </motion.div>
                );
                return;
            }

            // Sub Headers (5.1 ...)
            if (/^\d+\.\d+\s/.test(trimmedLine)) {
                flushSection();
                sections.push(
                    <h3 key={`sub-${index}`} className="text-xl font-semibold text-slate-800 mt-8 mb-3 pl-4 border-l-4 border-indigo-100">
                        {line}
                    </h3>
                );
                return;
            }

            // Special Keys
            if (
                trimmedLine.startsWith("Mental state:") ||
                trimmedLine.startsWith("Students feel:") ||
                trimmedLine.startsWith("They ask:") ||
                trimmedLine.startsWith("What actually happens:") ||
                trimmedLine.startsWith("What they see:") ||
                trimmedLine.startsWith("Focus areas:") ||
                trimmedLine.startsWith("Paths shown:")
            ) {
                currentSection.push(
                    <div key={`label-${index}`} className="font-semibold text-indigo-600 mt-5 mb-2 uppercase tracking-wide text-xs flex items-center">
                        <Brain className="w-3 h-3 mr-2" />
                        {line}
                    </div>
                );
                return;
            }

            // CTA
            if (
                trimmedLine.toUpperCase().startsWith("CTA") ||
                trimmedLine.startsWith("Call to Action")
            ) {
                flushSection();
                sections.push(
                    <div key={`cta-${index}`} className="my-10 bg-indigo-50 border border-indigo-100 rounded-2xl p-8 text-center relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-100 rounded-full blur-3xl -mr-16 -mt-16 opacity-50"></div>
                        <h4 className="text-indigo-900 font-bold mb-3 text-lg flex items-center justify-center gap-2">
                            <Target className="w-5 h-5 text-indigo-600" />
                            Action Required
                        </h4>
                        <p className="text-indigo-800 text-lg mb-6">{trimmedLine.replace(/^(CTA|Call to Action)[:\s]*/i, "")}</p>
                        <Link href={targetUrl} className="inline-flex items-center justify-center px-8 py-3 bg-indigo-600 text-white font-semibold rounded-full hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200">
                            Start Analysis <ArrowRight className="ml-2 w-4 h-4" />
                        </Link>
                    </div>
                );
                return;
            }

            // Hookline
            if (trimmedLine.startsWith("Hookline:") || trimmedLine.startsWith("Hook:") || trimmedLine.startsWith("HOOK LINE")) {
                flushSection();
                sections.push(
                    <div key={`hook-${index}`} className="my-12 pl-6 md:pl-10 border-l-4 border-slate-900 py-2">
                        <p className="text-2xl md:text-3xl font-serif italic text-slate-800 leading-relaxed">
                            "{trimmedLine.replace(/^(Hookline|Hook|HOOK LINE)[:\-\s]*/i, "").replace(/^"/, "").replace(/"$/, "")}"
                        </p>
                    </div>
                );
                return;
            }

            // List items
            if (/^\d+\)|^\d+\.|^\s*-\s/.test(trimmedLine) && trimmedLine.length < 150) {
                currentSection.push(
                    <p key={`list-${index}`} className="text-slate-700 leading-relaxed pl-4 mb-3 flex items-start">
                        <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full mt-2.5 mr-3 flex-shrink-0"></span>
                        <span className="flex-1">{trimmedLine.replace(/^\d+[\)\.]\s*|^\s*-\s/, "")}</span>
                    </p>
                );
                return;
            }

            // Standard text
            currentSection.push(
                <p key={`text-${index}`} className="text-slate-600 leading-8 mb-4 text-lg">
                    {line}
                </p>
            );
        });

        flushSection();
        return sections;
    };

    return (
        <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
            {/* Sticky Header */}
            <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
                    <Link href="/" className="font-bold text-xl tracking-tight flex items-center gap-2">
                        <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center text-white">M</div>
                        Mentark
                    </Link>

                    <Link
                        href={targetUrl}
                        className="hidden sm:flex items-center gap-2 px-5 py-2 bg-black text-white text-sm font-medium rounded-full hover:bg-slate-800 transition-colors"
                    >
                        <Play size={14} fill="currentColor" />
                        Start Analysis
                    </Link>
                </div>
            </header>

            {/* Back Nav */}
            <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-12 pb-6">
                <Link href="/sitemap" className="inline-flex items-center text-slate-500 hover:text-black transition-colors text-sm font-medium group">
                    <ArrowLeft className="w-4 h-4 mr-1 group-hover:-translate-x-1 transition-transform" />
                    Back to Overview
                </Link>
            </div>

            {/* Hero Section */}
            <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16 border-b border-slate-100">
                <div className="inline-block px-3 py-1 bg-slate-100 rounded-full text-xs font-semibold text-slate-600 mb-6 uppercase tracking-wider">
                    Course Insight
                </div>
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-6 leading-[1.1]">
                    {course.title}
                </h1>
                <p className="text-xl text-slate-500 max-w-2xl leading-relaxed">
                    A data-driven breakdown of what to expect, covering academic pressure, psychological shifts, and career reality.
                </p>

                <div className="flex items-center gap-6 mt-8 text-sm text-slate-500 font-medium">
                    <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        10 min read
                    </div>
                    <div className="flex items-center gap-2">
                        <BookOpen className="w-4 h-4" />
                        Verified Data
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <article className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
                {renderContent(course.content)}
            </article>

            {/* Bottom CTA */}
            <div className="bg-slate-50 py-24 border-t border-slate-100">
                <div className="max-w-2xl mx-auto px-6 text-center">
                    <h2 className="text-3xl font-bold mb-6">Ready to find your path?</h2>
                    <p className="text-slate-600 text-lg mb-10">
                        Take the next step with our personalized diagnostic and career simulation tools.
                    </p>
                    <Link
                        href={targetUrl}
                        className="inline-flex items-center justify-center px-10 py-4 bg-black text-white text-lg font-bold rounded-full hover:scale-105 transition-transform shadow-xl shadow-slate-200"
                    >
                        Start Analysis Now <ArrowRight className="ml-2 w-5 h-5" />
                    </Link>
                </div>
            </div>

        </div>
    );
}
