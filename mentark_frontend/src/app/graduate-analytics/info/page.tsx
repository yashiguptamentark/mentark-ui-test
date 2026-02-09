"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useEffect, useState } from "react";
import AnalysisInfoScreen from "@/components/analysis/AnalysisInfoScreen";
import { analysisInfoContent } from "@/lib/data/analysis-info-content";
import { ArrowLeft, Loader2 } from "lucide-react";
import { GraduateContext } from "@/lib/types/graduate";

export default function GraduateInfoPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [context, setContext] = useState<GraduateContext | null>(null);
    const [loading, setLoading] = useState(true);

    // Load context from storage or params
    useEffect(() => {
        // Try to get from storage first
        const storedContext = sessionStorage.getItem('graduate-context');
        if (storedContext) {
            try {
                setContext(JSON.parse(storedContext));
                setLoading(false);
                return;
            } catch (e) {
                console.error("Failed to parse context", e);
            }
        }

        // Fallback: Check URL Search Params for direct access testing
        const degree = searchParams.get('degree') as GraduateContext['degree_type'];
        const stream = searchParams.get('stream') as GraduateContext['stream'];
        const year = parseInt(searchParams.get('year') || '0', 10) as GraduateContext['year'];

        if (degree && year) {
            setContext({
                level: 'undergraduate',
                degree_type: degree,
                stream: stream || null,
                specialization: null,
                year: year
            });
        }

        setLoading(false);
    }, [searchParams]);

    const contentKey = useMemo(() => {
        if (!context) return null;

        // Construct the key expected in analysisInfoContent.degree
        // Logic must match the keys we created: bsc-math-y1, bsc-cs-y1, ba-sociology-y1, etc.
        let slug = "";

        if (context.degree_type === 'science') {
            if (context.stream === 'mathematics') slug = 'bsc-math';
            if (context.stream === 'biology') slug = 'bsc-biology'; // Note: check key in data file
            if (context.stream === 'computer_science') slug = 'bsc-cs';
            if (context.stream === 'chemistry') slug = 'bsc-chemistry';
            if (context.stream === 'physics') slug = 'bsc-physics';
        } else if (context.degree_type === 'commerce') {
            if (context.stream === 'bcom') slug = 'bcom';
            if (context.stream === 'bba') slug = 'bba';
        } else if (context.degree_type === 'arts') {
            if (context.stream === 'psychology') slug = 'ba-psychology';
            if (context.stream === 'sociology') slug = 'ba-sociology';
            if (context.stream === 'political_science') slug = 'ba-political-science';
            if (context.stream === 'mass_communication') slug = 'ba-mass-communication';
        } else if (context.degree_type === 'bpharm') {
            slug = 'bpharm';
        }

        if (!slug || !context.year) return null;

        return `${slug}-y${context.year}`;
    }, [context]);

    const content = useMemo(() => {
        if (!contentKey) return null;
        return analysisInfoContent.degree[contentKey];
    }, [contentKey]);

    const handleStart = () => {
        router.push('/graduate-analytics/questions');
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-950 flex items-center justify-center text-slate-400">
                <div className="text-center">
                    <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-indigo-500" />
                    <p>Loading profile...</p>
                </div>
            </div>
        );
    }

    if (!context || !content) {
        // Fallback or error state
        return (
            <div className="min-h-screen bg-slate-950 flex items-center justify-center text-slate-400 p-4">
                <div className="text-center max-w-md">
                    <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-red-500" />
                    <h2 className="text-xl text-white font-semibold mb-2">Configuration Not Found</h2>
                    <p className="mb-6">We couldn't find the specific analysis content for your selection.</p>
                    <button
                        onClick={() => router.push('/graduate-analytics')}
                        className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition"
                    >
                        Return to Selection
                    </button>
                </div>
            </div>
        );
    }

    return (
        <>
            <div className="fixed top-6 left-6 z-50">
                <button
                    onClick={() => router.back()}
                    className="p-2 rounded-full bg-slate-900/50 text-slate-400 hover:text-white hover:bg-slate-800 transition-all border border-slate-800 backdrop-blur-sm"
                >
                    <ArrowLeft className="w-5 h-5" />
                </button>
            </div>
            <AnalysisInfoScreen config={content} onStart={handleStart} />
        </>
    );
}
