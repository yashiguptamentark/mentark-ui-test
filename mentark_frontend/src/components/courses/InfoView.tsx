"use client";

import { CourseNode } from "@/data/course-hierarchy";
import { COURSE_CONTENT } from "@/data/course-content";
import { motion } from "framer-motion";
import Link from 'next/link';
import { ArrowLeft, Play, Info } from 'lucide-react';

interface InfoViewProps {
    node: CourseNode;
    backPath: string;
    accentColor?: string;
}

export function InfoView({ node, backPath, accentColor = 'indigo' }: InfoViewProps) {
    const contentData = node.contentKey ? COURSE_CONTENT[node.contentKey] : null;

    // Fallback if no content found
    const fullText = contentData?.fullContent || "Content coming soon...";

    // Simple Parser to chunk content
    // We'll split by double newlines and try to identify types
    const chunks = fullText.split('\n\n').filter(c => c.trim().length > 0);

    return (
        <div className="min-h-screen bg-[#050505] text-white selection:bg-indigo-500/30">
            {/* Header */}
            <header className="fixed top-0 left-0 w-full z-50 px-6 py-6 flex justify-between items-center pointer-events-none bg-gradient-to-b from-[#050505] to-transparent">
                <Link href={backPath} className="pointer-events-auto flex items-center text-white/50 hover:text-white transition-colors">
                    <ArrowLeft className="w-5 h-5 mr-2" />
                    <span className="uppercase tracking-widest text-xs font-bold">Back</span>
                </Link>
                <div className="pointer-events-auto">
                    <span className="font-bold text-xl tracking-tighter">MENTARK</span>
                </div>
            </header>

            <main className="container mx-auto px-6 pt-32 pb-32">
                <div className="max-w-3xl mx-auto">
                    {/* Hero Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-12 border-b border-white/10 pb-8"
                    >
                        <h1 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight text-white">
                            {contentData?.originalTitle || node.title}
                        </h1>
                        <div className="flex flex-wrap gap-4 mt-8">
                            {node.startAnalysisRoute && (
                                <Link
                                    href={node.startAnalysisRoute}
                                    className="flex items-center bg-white text-black px-6 py-3 rounded-full font-bold hover:scale-105 transition-transform"
                                >
                                    <Play className="w-4 h-4 mr-2 fill-current" />
                                    Start Analysis
                                </Link>
                            )}
                        </div>
                    </motion.div>

                    {/* Content Flow */}
                    <div className="space-y-8">
                        {chunks.map((chunk, index) => {
                            // Heuristics for formatting
                            const trimmed = chunk.trim();
                            const lines = trimmed.split('\n');
                            const firstLine = lines[0];

                            // Main Headers (e.g., "1. ...", "5.1 ...")
                            if (/^\d+(\.\d+)?\s/.test(firstLine)) {
                                return (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true, margin: "-100px" }}
                                        className="p-6 md:p-8 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors"
                                    >
                                        <h2 className={`text-xl md:text-2xl font-bold text-${accentColor}-400 mb-4`}>
                                            {firstLine}
                                        </h2>
                                        <div className="text-white/80 leading-relaxed text-lg space-y-4">
                                            {lines.slice(1).map((l, i) => <p key={i}>{l}</p>)}
                                        </div>
                                    </motion.div>
                                );
                            }

                            // "CTA" or "Call to Action"
                            if (/^(CTA|Call to Action)/i.test(firstLine)) {
                                return (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        className={`p-6 rounded-2xl bg-gradient-to-r from-${accentColor}-900/40 to-purple-900/40 border border-${accentColor}-500/30`}
                                    >
                                        <h3 className={`text-lg font-bold text-${accentColor}-300 mb-2 uppercase tracking-wider flex items-center`}>
                                            <Info className="w-4 h-4 mr-2" />
                                            Action Required
                                        </h3>
                                        <div className="text-white/90 font-medium">
                                            {lines.map((l, i) => <p key={i} className="mb-1">{l}</p>)}
                                        </div>
                                    </motion.div>
                                );
                            }

                            // Sub-section headers like "Mental state:" usually appear inside chunks
                            // But if a chunk starts with "Mental state:", format it distinctively
                            if (/^(Mental state|Students feel|They ask|Focus areas):/i.test(firstLine)) {
                                return (
                                    <div key={index} className="pl-4 border-l-2 border-white/20 ml-2">
                                        <h4 className="text-white/60 text-sm font-bold uppercase tracking-wider mb-2">
                                            {firstLine}
                                        </h4>
                                        <div className="text-white/90 text-lg space-y-2">
                                            {lines.slice(1).map((l, i) => <p key={i}>{l}</p>)}
                                        </div>
                                    </div>
                                );
                            }

                            // Default Text Block
                            return (
                                <p key={index} className="text-white/70 text-lg leading-relaxed whitespace-pre-line">
                                    {trimmed}
                                </p>
                            );
                        })}
                    </div>

                    {/* Bottom CTA */}
                    {node.startAnalysisRoute && (
                        <div className="mt-20 text-center">
                            <h3 className="text-2xl font-bold text-white mb-6">Ready to see your breakdown?</h3>
                            <Link
                                href={node.startAnalysisRoute}
                                className="inline-flex items-center bg-white text-black px-8 py-4 rounded-full font-bold text-lg hover:bg-indigo-50 transition-colors shadow-lg shadow-indigo-500/20"
                            >
                                <Play className="w-5 h-5 mr-2 fill-current" />
                                Start Full Analysis
                            </Link>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
