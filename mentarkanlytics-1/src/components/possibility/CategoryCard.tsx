"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    ChevronDown,
    ChevronUp,
    Sparkles,
    Target,
    AlertTriangle,
    TrendingUp,
    Brain,
    Shield,
    Clock,
    Briefcase
} from "lucide-react";
import type {
    NEETPossibilityOutput,
    CategoryResult,
    NEETPossibilityCategoryId
} from "@/lib/possibility/neet/types";
import { buildMedicalPossibilityContext } from "@/lib/possibility/neet/ai-discovery";

interface CategoryCardProps {
    category: CategoryResult;
    index: number;
    analytics: NEETPossibilityOutput;
}

export function CategoryCard({ category, index, analytics }: CategoryCardProps) {
    const [isExpanded, setIsExpanded] = useState(false);
    const [aiContent, setAiContent] = useState<any>(null);
    const [loading, setLoading] = useState(false);

    const alignmentColor = category.alignment === 'strong' ? 'from-emerald-500 to-emerald-600' :
        category.alignment === 'moderate' ? 'from-blue-500 to-blue-600' :
            'from-slate-400 to-slate-500';

    const borderColor = category.alignment === 'strong' ? 'border-emerald-200' :
        category.alignment === 'moderate' ? 'border-blue-200' :
            'border-slate-200';

    const bgColor = category.alignment === 'strong' ? 'bg-emerald-50' :
        category.alignment === 'moderate' ? 'bg-blue-50' :
            'bg-slate-50';

    const handleExpand = async () => {
        setIsExpanded(!isExpanded);

        if (!aiContent && !isExpanded) {
            setLoading(true);
            try {
                // Build context on client side to send to API
                // In a real app, this logic might reside on server, but here we reuse the utility
                const context = buildMedicalPossibilityContext(
                    analytics.domainScores,
                    {}, // signals not fully available in output, using simplified context
                    analytics.attemptType,
                    analytics.metadata.confidence_score
                );

                const response = await fetch('/api/ai/discover-category', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        context,
                        categoryId: category.id,
                        examType: 'neet'
                    })
                });

                if (response.ok) {
                    const data = await response.json();
                    if (data.discovery) {
                        setAiContent(data.discovery);
                    }
                }
            } catch (err) {
                console.error("Failed to fetch AI discovery", err);
            } finally {
                setLoading(false);
            }
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 + index * 0.1 }}
            className={`rounded-2xl border-2 ${borderColor} ${bgColor} overflow-hidden transition-all hover:shadow-md`}
        >
            {/* Header Section (Always Visible) */}
            <div
                onClick={handleExpand}
                className="p-6 cursor-pointer flex items-start gap-4"
            >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${alignmentColor} flex-shrink-0 flex items-center justify-center text-xl shadow-sm`}>
                    {category.alignment === 'strong' ? '⭐' : category.alignment === 'moderate' ? '✨' : '🔍'}
                </div>

                <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                        <h4 className="text-lg font-bold text-slate-900">{category.label}</h4>
                        <div className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide flex items-center gap-1
              ${category.alignment === 'strong' ? 'bg-emerald-100 text-emerald-800' :
                                category.alignment === 'moderate' ? 'bg-blue-100 text-blue-800' :
                                    'bg-slate-200 text-slate-700'}`}>
                            {category.alignment} Match
                            {isExpanded ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
                        </div>
                    </div>

                    <p className="text-slate-600 text-sm mb-3">
                        {category.one_liner}
                    </p>

                    <div className="flex items-center gap-4 text-xs font-medium text-slate-500">
                        <div className="flex items-center gap-1.5">
                            <Target className="h-3.5 w-3.5" />
                            <span>{Math.round(category.alignmentScore)}% Alignment</span>
                        </div>
                        {category.id.includes('clinical') && (
                            <div className="flex items-center gap-1.5 text-amber-600 bg-amber-100 px-2 py-0.5 rounded-md">
                                <AlertTriangle className="h-3 w-3" />
                                <span>High Competition</span>
                            </div>
                        )}
                        {category.id.includes('flexible') && (
                            <div className="flex items-center gap-1.5 text-blue-600 bg-blue-100 px-2 py-0.5 rounded-md">
                                <Shield className="h-3 w-3" />
                                <span>Low Risk</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Expanded Content */}
            <AnimatePresence>
                {isExpanded && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="border-t border-white/50 bg-white/50 backdrop-blur-sm"
                    >
                        <div className="p-6 pt-2">
                            {loading ? (
                                <div className="py-8 flex flex-col items-center justify-center text-slate-500 space-y-3">
                                    <div className="animate-spin text-rose-600">
                                        <Sparkles className="h-6 w-6" />
                                    </div>
                                    <p className="text-sm font-medium">AI is analyzing this path for you...</p>
                                </div>
                            ) : aiContent ? (
                                <div className="space-y-6">
                                    {/* What this path is */}
                                    <div>
                                        <h5 className="flex items-center gap-2 text-sm font-bold text-slate-900 uppercase tracking-wide mb-3">
                                            <Briefcase className="h-4 w-4 text-slate-500" />
                                            What This Path Involves
                                        </h5>
                                        <ul className="space-y-2">
                                            {aiContent.what_this_path_is?.map((item: string, i: number) => (
                                                <li key={i} className="text-sm text-slate-700 flex items-start gap-2">
                                                    <span className="text-slate-400 mt-1">•</span>
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-6">
                                        {/* Demands */}
                                        <div className="bg-white p-4 rounded-xl border border-slate-200">
                                            <h5 className="flex items-center gap-2 text-sm font-bold text-slate-900 uppercase tracking-wide mb-3">
                                                <TrendingUp className="h-4 w-4 text-orange-500" />
                                                Key Demands
                                            </h5>
                                            <ul className="space-y-2">
                                                {aiContent.what_it_typically_demands?.map((item: string, i: number) => (
                                                    <li key={i} className="text-xs text-slate-600 flex items-start gap-2">
                                                        <span className="text-orange-400 mt-0.5">→</span>
                                                        {item}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        {/* Evolution */}
                                        <div className="bg-white p-4 rounded-xl border border-slate-200">
                                            <h5 className="flex items-center gap-2 text-sm font-bold text-slate-900 uppercase tracking-wide mb-3">
                                                <Clock className="h-4 w-4 text-blue-500" />
                                                Future Evolution
                                            </h5>
                                            <ul className="space-y-2">
                                                {aiContent.how_it_can_evolve?.map((item: string, i: number) => (
                                                    <li key={i} className="text-xs text-slate-600 flex items-start gap-2">
                                                        <span className="text-blue-400 mt-0.5">→</span>
                                                        {item}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>

                                    {/* Mindfulness */}
                                    <div className="bg-amber-50 p-4 rounded-xl border border-amber-100">
                                        <h5 className="flex items-center gap-2 text-sm font-bold text-amber-900 uppercase tracking-wide mb-3">
                                            <Brain className="h-4 w-4 text-amber-600" />
                                            Be Mindful Of
                                        </h5>
                                        <ul className="space-y-2">
                                            {aiContent.what_to_be_mindful_of?.map((item: string, i: number) => (
                                                <li key={i} className="text-sm text-amber-800 flex items-start gap-2">
                                                    <span className="text-amber-500 mt-1">•</span>
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            ) : (
                                <div className="text-center py-4 text-slate-500">
                                    <p>Could not load AI insights. Please try again.</p>
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}
