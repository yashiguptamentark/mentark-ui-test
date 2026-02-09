"use client";

import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Zap, Target, BookOpen } from "lucide-react";
import { CourseLayoutWhite } from "@/components/layout/CourseLayoutWhite";

interface LeafViewProps {
    title: string;
    category: string;
    accentBase: string;
    content: { title: string; content: string };
    onStartAnalysis: () => void;
    backPath: string;
}

export const LeafView = ({
    title,
    category,
    accentBase,
    content,
    onStartAnalysis,
    backPath,
}: LeafViewProps) => {
    const sections = [
        {
            title: "The Psychological Load",
            icon: <Zap className="w-5 h-5" />,
            content: content.content.split('\n').filter(l => l.length > 5).slice(0, 5).join('\n\n')
        },
        {
            title: "Conceptual Foundations",
            icon: <BookOpen className="w-5 h-5" />,
            content: content.content.split('\n').filter(l => l.length > 5).slice(10, 15).join('\n\n')
        },
        {
            title: "Trajectory Roadmap",
            icon: <Target className="w-5 h-5" />,
            content: content.content.split('\n').filter(l => l.length > 5).slice(20, 25).join('\n\n')
        }
    ];

    return (
        <CourseLayoutWhite
            showStartAnalysis={true}
            onStartAnalysis={onStartAnalysis}
            accentColor={accentBase + "-600"}
            backPath={backPath}
        >
            <div className="py-16 px-6">
                <div className="max-w-5xl mx-auto space-y-12">
                    {/* Header */}
                    <div className="space-y-6">
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-${accentBase}-50 text-${accentBase}-600 text-xs font-bold tracking-widest uppercase`}
                        >
                            <Sparkles className="w-4 h-4" />
                            <span>{category.toUpperCase()} INSIGHTS</span>
                        </motion.div>
                        <motion.h1
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            className="text-6xl font-black text-slate-900 tracking-tight leading-tight"
                        >
                            {title}
                        </motion.h1>
                        <motion.p
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.1 }}
                            className="text-xl text-slate-500 leading-relaxed max-w-3xl font-medium"
                        >
                            Exclusive diagnostic insights derived from student performance data and psychological modeling.
                        </motion.p>
                    </div>

                    {/* Quick Stats/Callout */}
                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="bg-slate-50 border border-slate-200 rounded-[2rem] p-8 flex flex-col md:flex-row items-center justify-between gap-6"
                    >
                        <div className="space-y-1">
                            <h3 className="text-xl font-bold text-slate-900">Start Your Professional Mapping</h3>
                            <p className="text-slate-500 text-sm">Estimated Analysis Time: 12-15 Minutes.</p>
                        </div>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={onStartAnalysis}
                            className={`px-10 py-4 bg-${accentBase}-600 text-white font-black rounded-2xl shadow-xl shadow-${accentBase}-200 flex items-center gap-3 transition-all`}
                        >
                            START ANALYSIS
                            <ArrowRight className="w-5 h-5" />
                        </motion.button>
                    </motion.div>

                    {/* Sections */}
                    <div className="space-y-10">
                        {sections.map((section, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ y: 20, opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-white rounded-[2.5rem] p-12 shadow-sm border border-slate-100 hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-500"
                            >
                                <div className="flex items-center gap-4 mb-8">
                                    <div className={`p-4 rounded-2xl bg-${accentBase}-50 text-${accentBase}-600`}>
                                        {section.icon}
                                    </div>
                                    <h2 className="text-3xl font-black text-slate-800 tracking-tight">{section.title}</h2>
                                </div>
                                <div className="prose prose-slate max-w-none text-slate-600 leading-[1.8] text-lg font-medium whitespace-pre-wrap">
                                    {section.content}
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Bottom Conversion */}
                    <motion.div
                        initial={{ scale: 0.95, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        className={`bg-slate-900 rounded-[3rem] p-20 text-center text-white space-y-8 shadow-2xl relative overflow-hidden`}
                    >
                        <div className={`absolute top-0 right-0 w-64 h-64 bg-${accentBase}-500/20 blur-3xl rounded-full`} />
                        <div className={`absolute bottom-0 left-0 w-64 h-64 bg-${accentBase}-500/10 blur-3xl rounded-full`} />

                        <div className="relative z-10 space-y-8">
                            <h2 className="text-4xl md:text-6xl font-black tracking-tighter">Transition to Assessment.</h2>
                            <p className="text-slate-400 text-xl max-w-2xl mx-auto font-medium leading-relaxed">
                                Move from reading to execution. Our diagnostic engine will now analyze your specific responses to build your profile.
                            </p>
                            <button
                                onClick={onStartAnalysis}
                                className={`px-16 py-6 bg-${accentBase}-600 text-white rounded-2xl font-black text-2xl hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-${accentBase}-500/40`}
                            >
                                LAUNCH ANALYSIS
                            </button>
                        </div>
                    </motion.div>
                </div>
            </div>
        </CourseLayoutWhite>
    );
};
