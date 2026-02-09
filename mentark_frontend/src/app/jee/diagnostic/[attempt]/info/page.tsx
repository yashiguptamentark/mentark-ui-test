"use client";

import { useRouter, useParams } from "next/navigation";
import { useMemo } from "react";
import { analysisInfoContent } from "@/lib/data/analysis-info-content";
import { ArrowLeft, Loader2, ArrowRight } from "lucide-react";
import { JeeLayout } from "@/components/jee/JeeLayout";
import { ArchetypeHero } from "@/components/jee/ArchetypeHero";
import { useJeeTheme } from "@/hooks/useJeeTheme";
import { motion } from "framer-motion";

export default function JEEInfoPage() {
  const router = useRouter();
  const params = useParams();
  const attempt = params?.attempt as string;
  const theme = useJeeTheme();

  const content = useMemo(() => {
    if (!attempt) return null;
    return analysisInfoContent.jee[attempt];
  }, [attempt]);

  const handleStart = () => {
    // Navigate to the questions page
    // Map 'repeater' to standard route if needed, or keep clean
    if (attempt === 'repeater') {
      router.push('/diagnostic/jee-repeater');
    } else {
      router.push(`/diagnostic/jee-${attempt}`);
    }
  };

  if (!attempt || !content) {
    return (
      <JeeLayout className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <Loader2 className={`w-8 h-8 animate-spin mx-auto mb-4 text-${theme.colors.accent}-500`} />
          <p className="text-slate-400">Stabilizing connection...</p>
        </div>
      </JeeLayout>
    );
  }

  return (
    <JeeLayout className="min-h-screen pb-20">
      {/* Top Navigation */}
      <div className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex items-center justify-between bg-[#0f172a]/80 backdrop-blur-md border-b border-white/5">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="text-sm font-medium uppercase tracking-wider">Abort</span>
        </button>

        <div className={`
             hidden md:flex items-center gap-2 px-3 py-1 rounded-full border border-${theme.colors.accent}-500/20 bg-${theme.colors.accent}-500/10
        `}>
          <span className={`text-xs font-bold text-${theme.colors.accent}-400 uppercase tracking-widest`}>
            Secure Connection Established
          </span>
        </div>

        <button
          onClick={handleStart}
          className={`
                flex items-center gap-2 px-6 py-2 rounded-full font-bold text-sm
                bg-${theme.colors.accent}-600 hover:bg-${theme.colors.accent}-500
                text-white shadow-[0_0_20px_rgba(0,0,0,0.3)] transition-all
            `}
        >
          Start Analysis
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <div className="pt-24 px-4 md:px-8 max-w-7xl mx-auto space-y-12">
        {/* HERO */}
        <ArchetypeHero />

        {/* 4 CARDS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {content.cards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + (idx * 0.1) }}
              className={`
                        p-8 rounded-2xl bg-slate-900/50 border border-white/10 backdrop-blur-sm
                        hover:border-${theme.colors.accent}-500/50 hover:bg-slate-800/50 
                        transition-all duration-300 group
                    `}
            >
              <h3 className={`text-xl font-bold text-white mb-6 flex items-center gap-3`}>
                <span className={`w-1 h-6 bg-${theme.colors.accent}-500 rounded-full`} />
                {card.title}
              </h3>
              <ul className="space-y-4">
                {card.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-400 group-hover:text-slate-300 transition-colors">
                    <div className={`mt-1.5 w-1.5 h-1.5 rounded-full bg-${theme.colors.accent}-500/50 shrink-0`} />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Sticky Mobile CTA (if needed, but top bar covers it generally. Adding bottom block for clarity) */}
        <div className="flex justify-center pt-8 pb-12">
          <button
            onClick={handleStart}
            className={`
                    w-full md:w-auto px-12 py-4 rounded-xl font-bold text-lg uppercase tracking-wider
                    bg-${theme.colors.accent}-600 hover:bg-${theme.colors.accent}-500
                    text-white shadow-[0_0_30px_rgba(var(--color-${theme.colors.accent}),0.4)]
                    transition-all transform hover:scale-105
                `}
          >
            {content.cta}
          </button>
        </div>
      </div>
    </JeeLayout>
  );
}
