"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowLeft,
  Building2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  GraduationCap,
  Heart,
  Lightbulb,
  Briefcase,
  Brain,
  Rocket,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import { BAPsychY3CategoryId, BAPsychY3Analytics } from "@/lib/analytics/ba-psychology-y3/types";
import { BA_PSYCH_Y3_SIMULATIONS } from "@/lib/analytics/ba-psychology-y3/content";
import { BAPsychY3AIDescriptions } from "@/lib/ai/baPsychY3AILanguageLayer";

function BAPsychY3SimulationPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const categoryId = searchParams.get("category") as BAPsychY3CategoryId | null;

  const [analytics, setAnalytics] = useState<BAPsychY3Analytics | null>(null);
  const [aiDescriptions, setAiDescriptions] = useState<BAPsychY3AIDescriptions | null>(null);

  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentPhase, setCurrentPhase] = useState<"slides" | "decision" | "portfolio" | "transition">("slides");

  useEffect(() => {
    const stored = sessionStorage.getItem("ba-psychology-y3-analytics");
    if (!stored) return;
    try {
      const data = JSON.parse(stored);
      setAnalytics(data.analytics || data);
      setAiDescriptions(data.ai_descriptions || data.aiDescriptions || null);
    } catch (err) {
      console.error("Failed to parse analytics:", err);
    }
  }, []);

  if (!categoryId || !BA_PSYCH_Y3_SIMULATIONS[categoryId]) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
          <p className="text-slate-600 mb-4">Invalid category selected</p>
          <button
            onClick={() => router.push("/graduate-analytics/results/ba-psychology-y3")}
            className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-medium hover:shadow-lg transition"
          >
            Back to Results
          </button>
        </div>
      </div>
    );
  }

  const simulation = BA_PSYCH_Y3_SIMULATIONS[categoryId];
  const slides = simulation.slides || [];

  const getCategoryIcon = () => {
    switch (categoryId) {
      case "clinical_psychology":
        return <Brain className="h-5 w-5" />;
      case "io_psychology":
        return <Briefcase className="h-5 w-5" />;
      case "counseling_psychology":
        return <Heart className="h-5 w-5" />;
      case "research_academia":
        return <GraduationCap className="h-5 w-5" />;
      default:
        return <Compass className="h-5 w-5" />;
    }
  };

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
            <Clock className="h-5 w-5 text-indigo-600" />
            <span className="text-sm font-medium text-slate-500">{slide.year_range}</span>
          </div>
          <h2 className="text-3xl font-bold text-slate-900">{slide.title}</h2>
          <p className="text-lg text-slate-700 leading-relaxed">{slide.content}</p>
        </div>
      );
    }

    if (currentPhase === "decision") {
      const phase = simulation.decision_phase;
      return (
        <div className="space-y-6">
          <div className="flex items-center gap-2 mb-4">
            <Target className="h-6 w-6 text-indigo-600" />
            <h2 className="text-3xl font-bold text-slate-900">{phase.title}</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 bg-indigo-50 rounded-xl border border-indigo-200">
              <h3 className="font-semibold text-slate-900 mb-3">What to Decide Now</h3>
              <ul className="space-y-2">
                {phase.what_to_decide_now.map((item, idx) => (
                  <li key={idx} className="text-slate-700 flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-indigo-600 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-6 bg-amber-50 rounded-xl border border-amber-200">
              <h3 className="font-semibold text-slate-900 mb-3">Decision Questions</h3>
              <ul className="space-y-2">
                {phase.decision_questions.map((item, idx) => (
                  <li key={idx} className="text-slate-700 flex items-start gap-2 text-sm">
                    <span className="text-amber-600 mt-0.5">?</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 bg-green-50 rounded-xl border border-green-200">
              <h3 className="font-semibold text-slate-900 mb-3">Signals You’re Ready</h3>
              <ul className="space-y-2">
                {phase.signals_you_are_ready.map((item, idx) => (
                  <li key={idx} className="text-slate-700 flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-6 bg-red-50 rounded-xl border border-red-200">
              <h3 className="font-semibold text-slate-900 mb-3">Signals to Delay</h3>
              <ul className="space-y-2">
                {phase.signals_you_should_delay.map((item, idx) => (
                  <li key={idx} className="text-slate-700 flex items-start gap-2 text-sm">
                    <AlertCircle className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      );
    }

    if (currentPhase === "portfolio") {
      const phase = simulation.portfolio_phase;
      return (
        <div className="space-y-6">
          <div className="flex items-center gap-2 mb-4">
            <Building2 className="h-6 w-6 text-indigo-600" />
            <h2 className="text-3xl font-bold text-slate-900">{phase.title}</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 bg-indigo-50 rounded-xl border border-indigo-200">
              <h3 className="font-semibold text-slate-900 mb-3">Portfolio Building</h3>
              <ul className="space-y-2">
                {phase.portfolio_building.map((item, idx) => (
                  <li key={idx} className="text-slate-700 flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-indigo-600 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-6 bg-violet-50 rounded-xl border border-violet-200">
              <h3 className="font-semibold text-slate-900 mb-3">Exposure Targets</h3>
              <ul className="space-y-2">
                {phase.exposure_targets.map((item, idx) => (
                  <li key={idx} className="text-slate-700 flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-violet-600 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 bg-emerald-50 rounded-xl border border-emerald-200">
              <h3 className="font-semibold text-slate-900 mb-3">Outputs to Create</h3>
              <ul className="space-y-2">
                {phase.outputs_to_create.map((item, idx) => (
                  <li key={idx} className="text-slate-700 flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-6 bg-amber-50 rounded-xl border border-amber-200">
              <h3 className="font-semibold text-slate-900 mb-3">Credibility Builders</h3>
              <ul className="space-y-2">
                {phase.credibility_builders.map((item, idx) => (
                  <li key={idx} className="text-slate-700 flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-amber-600 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      );
    }

    if (currentPhase === "transition") {
      const phase = simulation.transition_phase;
      return (
        <div className="space-y-6">
          <div className="flex items-center gap-2 mb-4">
            <Rocket className="h-6 w-6 text-indigo-600" />
            <h2 className="text-3xl font-bold text-slate-900">{phase.title}</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 bg-indigo-50 rounded-xl border border-indigo-200">
              <h3 className="font-semibold text-slate-900 mb-3">Entrance Prep</h3>
              <ul className="space-y-2">
                {phase.entrance_prep.map((item, idx) => (
                  <li key={idx} className="text-slate-700 flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-indigo-600 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-6 bg-violet-50 rounded-xl border border-violet-200">
              <h3 className="font-semibold text-slate-900 mb-3">Applications</h3>
              <ul className="space-y-2">
                {phase.applications.map((item, idx) => (
                  <li key={idx} className="text-slate-700 flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-violet-600 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="p-6 bg-slate-50 rounded-xl border border-slate-200">
            <h3 className="font-semibold text-slate-900 mb-2">Timeline Expectations</h3>
            <p className="text-slate-700 text-sm">{phase.timeline_expectations}</p>
          </div>

          <div className="p-6 bg-amber-50 rounded-xl border border-amber-200">
            <h3 className="font-semibold text-slate-900 mb-2">Fallback Moves</h3>
            <ul className="space-y-2">
              {phase.fallback_moves.map((item, idx) => (
                <li key={idx} className="text-slate-700 flex items-start gap-2 text-sm">
                  <TrendingUp className="h-4 w-4 text-amber-600 mt-0.5 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      );
    }

    return null;
  };

  const handleNext = () => {
    if (currentPhase === "slides") {
      if (currentSlide < slides.length - 1) setCurrentSlide((p) => p + 1);
      else {
        setCurrentPhase("decision");
        setCurrentSlide(0);
      }
    } else if (currentPhase === "decision") setCurrentPhase("portfolio");
    else if (currentPhase === "portfolio") setCurrentPhase("transition");
  };

  const handlePrevious = () => {
    if (currentPhase === "transition") setCurrentPhase("portfolio");
    else if (currentPhase === "portfolio") setCurrentPhase("decision");
    else if (currentPhase === "decision") {
      setCurrentPhase("slides");
      setCurrentSlide(slides.length - 1);
    } else if (currentPhase === "slides" && currentSlide > 0) setCurrentSlide((p) => p - 1);
  };

  const canGoNext = () => currentPhase !== "transition";
  const canGoPrevious = () => (currentPhase === "slides" ? currentSlide > 0 : true);

  const phaseTabs = [
    { id: "slides", label: "Timeline", icon: <Clock className="h-4 w-4" /> },
    { id: "decision", label: "Decision", icon: <Target className="h-4 w-4" /> },
    { id: "portfolio", label: "Portfolio", icon: <Building2 className="h-4 w-4" /> },
    { id: "transition", label: "Transition", icon: <Rocket className="h-4 w-4" /> },
  ] as const;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50">
      <div className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-200 shadow-sm">
        <div className="mx-auto max-w-7xl px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push("/graduate-analytics/results/ba-psychology-y3")}
              className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Back to Results</span>
            </button>

            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white">
                {getCategoryIcon()}
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                {simulation.title}
              </span>
            </div>

            <div className="w-24" />
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-indigo-50 to-violet-50 border-b border-indigo-200">
        <div className="mx-auto max-w-7xl px-4 py-4">
          <div className="flex gap-2 overflow-x-auto">
            {phaseTabs.map((tab) => {
              const isActive = currentPhase === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    if (tab.id === "slides") {
                      setCurrentPhase("slides");
                      setCurrentSlide(0);
                    } else {
                      setCurrentPhase(tab.id);
                    }
                  }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition ${
                    isActive
                      ? "bg-indigo-600 text-white shadow-md"
                      : "bg-white text-slate-600 hover:bg-indigo-100 border border-slate-200"
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${currentPhase}-${currentSlide}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl p-8 shadow-lg border border-slate-200 min-h-[420px]"
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>

        <div className="flex items-center justify-between mt-8">
          <button
            onClick={handlePrevious}
            disabled={!canGoPrevious()}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition ${
              canGoPrevious() ? "bg-slate-100 text-slate-700 hover:bg-slate-200" : "bg-slate-50 text-slate-400 cursor-not-allowed"
            }`}
          >
            <ChevronLeft className="h-5 w-5" />
            Previous
          </button>

          {currentPhase === "slides" && (
            <div className="flex items-center gap-2">
              {slides.map((_, idx) => (
                <div
                  key={idx}
                  className={`w-2 h-2 rounded-full transition ${idx === currentSlide ? "bg-indigo-600 w-8" : "bg-slate-300"}`}
                />
              ))}
            </div>
          )}

          <button
            onClick={canGoNext() ? handleNext : () => router.push("/graduate-analytics/results/ba-psychology-y3")}
            className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-600 to-violet-600 hover:shadow-lg transition"
          >
            {currentPhase === "transition" ? "Back to Results" : "Next"}
            {currentPhase !== "transition" && <ChevronRight className="h-5 w-5" />}
          </button>
        </div>

        {/* Supporting sections */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-8 bg-white rounded-2xl p-6 shadow-lg border border-slate-200">
          <h3 className="font-bold text-lg text-slate-900 mb-4 flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-amber-600" />
            Pivot Points
          </h3>
          <ul className="space-y-2">
            {simulation.pivot_points.common_pivots.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2 text-slate-700 text-sm">
                <span className="text-amber-600 mt-0.5">↻</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-8 bg-gradient-to-br from-violet-50 to-purple-50 rounded-2xl p-6 shadow-lg border border-violet-200">
          <h3 className="font-bold text-lg text-slate-900 mb-4 flex items-center gap-2">
            <Users className="h-5 w-5 text-violet-600" />
            {simulation.parent_conversation.title}
          </h3>
          <ul className="space-y-2">
            {simulation.parent_conversation.key_points.map((point, idx) => (
              <li key={idx} className="flex items-start gap-2 text-slate-700 text-sm">
                <span className="text-violet-600 mt-0.5">•</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </div>
  );
}

export default function BAPsychY3SimulationPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4" />
            <p className="text-slate-600">Loading simulation...</p>
          </div>
        </div>
      }
    >
      <BAPsychY3SimulationPageContent />
    </Suspense>
  );
}



