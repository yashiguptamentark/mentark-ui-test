"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ChevronRight,
  ChevronLeft,
  Clock,
  AlertCircle,
  Sparkles,
  Compass,
  Lightbulb,
  Target,
  BookOpen,
  GraduationCap,
  Briefcase,
  Scale,
  Megaphone,
} from "lucide-react";
import { BAPolSciY3Analytics, BAPolSciY3CategoryId } from "@/lib/analytics/ba-political-science-y3/types";
import { BA_POLSCI_Y3_SIMULATIONS } from "@/lib/analytics/ba-political-science-y3/content";
import { BAPolSciY3AIDescriptions } from "@/lib/ai/baPolSciY3AILanguageLayer";

function BAPolSciY3SimulationPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const categoryId = searchParams.get("category") as BAPolSciY3CategoryId | null;

  const [analytics, setAnalytics] = useState<BAPolSciY3Analytics | null>(null);
  const [aiDescriptions, setAiDescriptions] = useState<BAPolSciY3AIDescriptions | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentPhase, setCurrentPhase] = useState<"slides" | "decision" | "portfolio" | "transition" | "extras">("slides");

  useEffect(() => {
    const stored = sessionStorage.getItem("ba-political-science-y3-analytics");
    if (!stored) return;
    try {
      const data = JSON.parse(stored);
      setAnalytics(data.analytics || data);
      setAiDescriptions(data.ai_descriptions || data.aiDescriptions || null);
    } catch {
      // ignore
    }
  }, []);

  if (!categoryId || !BA_POLSCI_Y3_SIMULATIONS[categoryId]) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-slate-50 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
          <p className="text-slate-600 mb-4">Invalid category selected</p>
          <button
            onClick={() => router.push("/graduate-analytics/results/ba-political-science-y3")}
            className="px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:shadow-lg transition"
          >
            Back to Results
          </button>
        </div>
      </div>
    );
  }

  const simulation = BA_POLSCI_Y3_SIMULATIONS[categoryId];
  const slides = simulation.slides || [];

  const iconFor = (id: BAPolSciY3CategoryId) => {
    switch (id) {
      case "civil_services_upsc":
        return <Compass className="h-5 w-5" />;
      case "policy_governance":
        return <Briefcase className="h-5 w-5" />;
      case "law_public_affairs":
        return <Scale className="h-5 w-5" />;
      case "political_communication":
        return <Megaphone className="h-5 w-5" />;
      case "research_academia":
        return <GraduationCap className="h-5 w-5" />;
      default:
        return <BookOpen className="h-5 w-5" />;
    }
  };

  const phases = [
    { key: "slides", label: "Timeline", icon: <Clock className="h-4 w-4" /> },
    { key: "decision", label: "Decision", icon: <Lightbulb className="h-4 w-4" /> },
    { key: "portfolio", label: "Portfolio", icon: <Target className="h-4 w-4" /> },
    { key: "transition", label: "Transition", icon: <ChevronRight className="h-4 w-4" /> },
    { key: "extras", label: "Reality & Concerns", icon: <BookOpen className="h-4 w-4" /> },
  ] as const;

  const renderContent = () => {
    if (currentPhase === "slides") {
      if (currentSlide >= slides.length) {
        setCurrentPhase("decision");
        setCurrentSlide(0);
        return null;
      }
      const slide = slides[currentSlide];
      return (
        <div className="space-y-6">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="h-5 w-5 text-blue-600" />
            <span className="text-sm font-medium text-slate-500">{slide.year_range}</span>
          </div>
          <h2 className="text-3xl font-bold text-slate-900">{slide.title}</h2>
          <p className="text-lg text-slate-700 leading-relaxed">{slide.content}</p>
        </div>
      );
    }

    if (currentPhase === "decision") {
      return (
        <div className="space-y-4">
          <h2 className="text-3xl font-bold text-slate-900">{simulation.decision_phase.title}</h2>
          <ul className="space-y-2">
            {simulation.decision_phase.bullets.map((b, i) => (
              <li key={i} className="text-slate-700 flex gap-2">
                <span className="mt-1 text-slate-500">•</span>
                <span className="flex-1">{b}</span>
              </li>
            ))}
          </ul>
        </div>
      );
    }

    if (currentPhase === "portfolio") {
      return (
        <div className="space-y-4">
          <h2 className="text-3xl font-bold text-slate-900">{simulation.portfolio_phase.title}</h2>
          <ul className="space-y-2">
            {simulation.portfolio_phase.bullets.map((b, i) => (
              <li key={i} className="text-slate-700 flex gap-2">
                <span className="mt-1 text-slate-500">•</span>
                <span className="flex-1">{b}</span>
              </li>
            ))}
          </ul>
        </div>
      );
    }

    if (currentPhase === "transition") {
      return (
        <div className="space-y-4">
          <h2 className="text-3xl font-bold text-slate-900">{simulation.transition_phase.title}</h2>
          <ul className="space-y-2">
            {simulation.transition_phase.bullets.map((b, i) => (
              <li key={i} className="text-slate-700 flex gap-2">
                <span className="mt-1 text-slate-500">•</span>
                <span className="flex-1">{b}</span>
              </li>
            ))}
          </ul>
        </div>
      );
    }

    return (
      <div className="space-y-8">
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Lightbulb className="h-5 w-5 text-blue-600" />
            Pivot points
          </h2>
          <ul className="mt-4 space-y-2">
            {simulation.pivot_points.map((p, idx) => (
              <li key={idx} className="text-slate-700 flex gap-2">
                <span className="mt-1 text-slate-500">•</span>
                <span className="flex-1">{p}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-blue-600" />
            Reality check
          </h2>
          <ul className="mt-4 space-y-2">
            {simulation.reality_check.map((p, idx) => (
              <li key={idx} className="text-slate-700 flex gap-2">
                <span className="mt-1 text-slate-500">•</span>
                <span className="flex-1">{p}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-blue-600" />
            Common concerns
          </h2>
          <div className="mt-4 space-y-4">
            {simulation.common_concerns.map((c, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="font-semibold text-slate-900">{c.q}</div>
                <div className="text-slate-700 mt-2">{c.a}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Target className="h-5 w-5 text-blue-600" />
            Success (Year 3 definition)
          </h2>
          <ul className="mt-4 space-y-2">
            {simulation.success_redefined.map((p, idx) => (
              <li key={idx} className="text-slate-700 flex gap-2">
                <span className="mt-1 text-slate-500">•</span>
                <span className="flex-1">{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  };

  const canGoPrev = () => {
    if (currentPhase === "slides") return currentSlide > 0;
    const idx = phases.findIndex((p) => p.key === currentPhase);
    return idx > 0;
  };

  const canGoNext = () => {
    if (currentPhase === "slides") return currentSlide < slides.length;
    const idx = phases.findIndex((p) => p.key === currentPhase);
    return idx < phases.length - 1;
  };

  const goPrev = () => {
    if (currentPhase === "slides") {
      setCurrentSlide((s) => Math.max(0, s - 1));
      return;
    }
    const idx = phases.findIndex((p) => p.key === currentPhase);
    const prev = phases[Math.max(0, idx - 1)]?.key;
    setCurrentPhase(prev as any);
    setCurrentSlide(0);
  };

  const goNext = () => {
    if (currentPhase === "slides") {
      setCurrentSlide((s) => s + 1);
      return;
    }
    const idx = phases.findIndex((p) => p.key === currentPhase);
    const next = phases[Math.min(phases.length - 1, idx + 1)]?.key;
    setCurrentPhase(next as any);
    setCurrentSlide(0);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-slate-50">
      <div className="sticky top-0 z-10 bg-white/90 backdrop-blur border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
          <button
            onClick={() => router.push("/graduate-analytics/results/ba-political-science-y3")}
            className="flex items-center gap-2 text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Results
          </button>
          <div className="text-center">
            <div className="text-xs font-semibold text-slate-500">BA Political Science • Year 3</div>
            <div className="text-lg font-extrabold text-slate-900 flex items-center gap-2 justify-center">
              {iconFor(categoryId)}
              {simulation.title}
            </div>
          </div>
          <div className="w-40 text-right">
            {aiDescriptions?.categoryInsights?.[categoryId] && (
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-blue-700">
                <Sparkles className="h-4 w-4" />
                AI insight available
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-6 flex flex-wrap gap-2">
          {phases.map((p) => (
            <button
              key={p.key}
              onClick={() => {
                setCurrentPhase(p.key as any);
                setCurrentSlide(0);
              }}
              className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl border text-sm font-semibold transition ${
                currentPhase === p.key ? "bg-blue-600 text-white border-blue-600" : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
              }`}
            >
              {p.icon}
              {p.label}
            </button>
          ))}
        </div>

        {aiDescriptions?.categoryInsights?.[categoryId] && (
          <div className="mb-6 p-5 rounded-2xl bg-gradient-to-br from-blue-50 to-white border border-blue-200">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="h-5 w-5 text-blue-700" />
              <div className="font-bold text-slate-900">AI insight (Year 3)</div>
            </div>
            <p className="text-slate-700 leading-relaxed">{aiDescriptions.categoryInsights[categoryId]}</p>
          </div>
        )}

        <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${currentPhase}-${currentSlide}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-6 flex items-center justify-between">
          <button
            onClick={canGoPrev() ? goPrev : () => router.push("/graduate-analytics/results/ba-political-science-y3")}
            className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold border transition ${
              canGoPrev() ? "bg-white border-slate-200 text-slate-700 hover:bg-slate-50" : "bg-slate-100 border-slate-200 text-slate-500"
            }`}
          >
            <ChevronLeft className="h-4 w-4" />
            Back
          </button>

          <button
            onClick={canGoNext() ? goNext : () => router.push("/graduate-analytics/results/ba-political-science-y3")}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold bg-blue-600 text-white hover:shadow-lg transition"
          >
            {canGoNext() ? "Next" : "Finish"}
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {analytics && (
          <div className="mt-8 grid lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-3xl border border-slate-200 p-6">
              <div className="font-bold text-slate-900 mb-2">Your Year 3 snapshot (quick)</div>
              <div className="text-sm text-slate-600 mb-4">Year 3 = execution + backups, not just exploration.</div>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex gap-2">
                  <span className="mt-1 text-slate-500">•</span>
                  <span className="flex-1">
                    Decision readiness: <span className="font-semibold">{analytics.decision_support.decision_readiness}</span>
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="mt-1 text-slate-500">•</span>
                  <span className="flex-1">
                    Portfolio strength: <span className="font-semibold">{analytics.indices.portfolio_strength}</span>
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="mt-1 text-slate-500">•</span>
                  <span className="flex-1">
                    Admissions readiness: <span className="font-semibold">{analytics.indices.admissions_readiness}</span>
                  </span>
                </li>
              </ul>
            </div>
            <div className="bg-white rounded-3xl border border-slate-200 p-6">
              <div className="font-bold text-slate-900 mb-2">Parent conversation</div>
              <div className="text-sm text-slate-600 mb-4">Use these lines to explain feasibility + backups.</div>
              <ul className="space-y-2">
                {simulation.parent_conversation.map((p, idx) => (
                  <li key={idx} className="text-sm text-slate-700 flex gap-2">
                    <span className="mt-1 text-slate-500">•</span>
                    <span className="flex-1">{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function BAPolSciY3SimulationPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading simulation…</div>}>
      <BAPolSciY3SimulationPageContent />
    </Suspense>
  );
}



