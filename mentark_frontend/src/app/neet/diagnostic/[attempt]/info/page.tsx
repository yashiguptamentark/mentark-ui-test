"use client";

import { useRouter, useParams } from "next/navigation";
import { useMemo } from "react";
import AnalysisInfoScreen from "@/components/analysis/AnalysisInfoScreen";
import { analysisInfoContent } from "@/lib/data/analysis-info-content";
import { ArrowLeft, Loader2 } from "lucide-react";

export default function NEETInfoPage() {
  const router = useRouter();
  const params = useParams();
  const attempt = params?.attempt as string;

  const content = useMemo(() => {
    if (!attempt) return null;
    return analysisInfoContent.neet[attempt];
  }, [attempt]);

  const handleStart = () => {
    // Navigate to the questions page
    if (attempt === 'repeater') {
      router.push('/diagnostic/neet-repeater');
    } else {
      router.push(`/diagnostic/neet-${attempt}`);
    }
  };

  if (!attempt || !content) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-slate-400">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-emerald-500" />
          <p>Loading analysis configuration...</p>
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
