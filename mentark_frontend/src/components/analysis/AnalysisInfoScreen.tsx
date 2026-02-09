"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { AnalysisInfoContent } from "@/lib/data/analysis-info-content";

type AnalysisInfoScreenProps = {
    config: AnalysisInfoContent;
    onStart: () => void;
};

export default function AnalysisInfoScreen({ config, onStart }: AnalysisInfoScreenProps) {
    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500/30">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">

                {/* Hero Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-16 text-center md:text-left"
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-medium text-slate-400 mb-6 uppercase tracking-wider">
                        <Sparkles className="w-3 h-3 text-indigo-400" />
                        <span>Analysis Initiation</span>
                    </div>

                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight tracking-tight">
                        {config.hero.title}
                    </h1>

                    <div className="space-y-3 max-w-2xl">
                        {config.hero.subtitle.map((line, idx) => (
                            <motion.p
                                key={idx}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.2 + (idx * 0.1), duration: 0.5 }}
                                className="text-lg md:text-xl text-slate-400 font-light leading-relaxed"
                            >
                                {line}
                            </motion.p>
                        ))}
                    </div>
                </motion.div>

                {/* Cards Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
                    {config.cards.map((card, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 + (idx * 0.1), duration: 0.5 }}
                            className="group bg-slate-900/50 backdrop-blur-sm border border-slate-800 p-6 rounded-2xl hover:border-slate-700 hover:bg-slate-900 transition-all duration-300"
                        >
                            <h3 className="text-lg font-semibold text-white mb-4 group-hover:text-indigo-400 transition-colors">
                                {card.title}
                            </h3>
                            <ul className="space-y-3">
                                {card.items.map((item, itemIdx) => (
                                    <li key={itemIdx} className="flex items-start gap-3 text-sm text-slate-400">
                                        <span className="w-1.5 h-1.5 rounded-full bg-slate-700 mt-1.5 shrink-0 group-hover:bg-indigo-500 transition-colors" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>

                {/* CTA Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 0.5 }}
                >
                    <button
                        onClick={onStart}
                        className="w-full relative group overflow-hidden bg-gradient-to-r from-indigo-600 to-purple-600 p-[1px] rounded-xl hover:shadow-2xl hover:shadow-indigo-500/20 transition-all duration-300"
                    >
                        <div className="relative bg-slate-950 group-hover:bg-transparent transition-colors duration-300 rounded-[11px] px-8 py-5 flex items-center justify-center gap-3">
                            <span className="text-lg font-semibold text-white tracking-wide">
                                {config.cta}
                            </span>
                            <ArrowRight className="w-5 h-5 text-indigo-400 group-hover:text-white transition-colors group-hover:translate-x-1 duration-300" />
                        </div>

                        {/* Glossy Overlay Effect */}
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                    </button>

                    <p className="text-center text-xs text-slate-600 mt-4">
                        Estimated time: ~10 minutes • Progress saves automatically
                    </p>
                </motion.div>

            </div>
        </div>
    );
}
