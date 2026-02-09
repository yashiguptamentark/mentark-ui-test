"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ChevronRight,
  Clock,
  Users,
  AlertCircle,
  CheckCircle2,
  TrendingUp,
  Sparkles,
  Target,
} from "lucide-react";
import { BAY3Analytics, BACategoryId } from "@/lib/analytics/ba-general-y3/types";
import { BAY3AIDescriptions } from "@/lib/ai/baY3AILanguageLayer";
import { getRelevantSimulations, getSimulationForCategory } from "@/lib/analytics/ba-general-y3/content";
import { computeCategories } from "@/lib/analytics/ba-general-y3/categories";

export default function BAY3SimulationPage() {
  const router = useRouter();
  const [analytics, setAnalytics] = useState<BAY3Analytics | null>(null);
  const [aiDescriptions, setAiDescriptions] = useState<BAY3AIDescriptions | null>(null);
  const [selectedSimulation, setSelectedSimulation] = useState<BACategoryId | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedAnalytics = sessionStorage.getItem("ba-y3-analytics");
    
    if (!storedAnalytics) {
      router.push("/graduate-analytics/ba-general-y3/results");
      return;
    }

    try {
      const data = JSON.parse(storedAnalytics);
      setAnalytics(data);
      
      // Extract AI descriptions if available
      if (data.aiDescriptions) {
        setAiDescriptions(data.aiDescriptions);
      }
      
      // Get recommended categories
      const recommendedCategories = data.categories
        .filter((c: any) => c.alignment !== 'exploratory')
        .slice(0, 2)
        .map((c: any) => c.id);
      
      if (recommendedCategories.length > 0) {
        setSelectedSimulation(recommendedCategories[0]);
      }
      
      setLoading(false);
    } catch (err) {
      router.push("/graduate-analytics/ba-general-y3/results");
    }
  }, [router]);

  if (loading || !analytics) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-[var(--color-electric)] mx-auto mb-4"></div>
          <p className="text-slate-600 text-lg">Loading simulations...</p>
        </div>
      </div>
    );
  }

  const recommendedCategories = analytics.categories
    .filter(c => c.alignment !== 'exploratory')
    .slice(0, 2)
    .map(c => c.id);

  const simulations = getRelevantSimulations(recommendedCategories, 2);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-200 shadow-sm">
        <div className="mx-auto max-w-7xl px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push("/graduate-analytics/ba-general-y3/results")}
              className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Back to Results</span>
            </button>
            
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-sky)] text-white">
                <Sparkles className="h-5 w-5" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-sky)] bg-clip-text text-transparent">
                Stimulation Journeys
              </span>
            </div>

            <div className="w-24"></div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8">
        {/* Intro */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">
            What Life Usually Looks Like
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            These are pattern-based previews, not predictions. They show common trajectories people experience when they choose these directions.
          </p>
        </div>

        {/* Simulation Selector */}
        {simulations.length > 1 && (
          <div className="mb-8 flex gap-4 justify-center">
            {simulations.map((sim) => (
              <button
                key={sim.categoryId}
                onClick={() => setSelectedSimulation(sim.categoryId)}
                className={`px-6 py-3 rounded-xl font-semibold transition ${
                  selectedSimulation === sim.categoryId
                    ? "bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-sky)] text-white shadow-lg"
                    : "bg-white border-2 border-slate-200 text-slate-700 hover:border-slate-300"
                }`}
              >
                {sim.title}
              </button>
            ))}
          </div>
        )}

        {/* Selected Simulation */}
        {selectedSimulation && (
          <SimulationDisplay
            categoryId={selectedSimulation}
            onBack={() => router.push("/graduate-analytics/ba-general-y3/results")}
          />
        )}

        {/* Exit Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-12 bg-white rounded-2xl p-8 shadow-lg border border-slate-200 text-center"
        >
          <p className="text-lg text-slate-700 mb-4">
            You don't need to decide today.
          </p>
          <p className="text-slate-600 mb-6">
            Understanding patterns reduces regret more than rushing decisions.
          </p>
          <div className="flex gap-4 justify-center">
            <button
              onClick={() => router.push("/graduate-analytics/ba-general-y3/results")}
              className="px-6 py-3 bg-slate-100 text-slate-700 rounded-xl font-semibold hover:bg-slate-200 transition"
            >
              Back to Results
            </button>
            <button
              onClick={() => router.push("/graduate-analytics")}
              className="px-6 py-3 bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-sky)] text-white rounded-xl font-semibold hover:shadow-lg transition"
            >
              Explore Another Direction
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function SimulationDisplay({ 
  categoryId, 
  onBack 
}: { 
  categoryId: BACategoryId; 
  onBack: () => void;
}) {
  const simulation = getSimulationForCategory(categoryId);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [aiDescriptions, setAiDescriptions] = useState<BAY3AIDescriptions | null>(null);

  useEffect(() => {
    const storedAnalytics = sessionStorage.getItem("ba-y3-analytics");
    if (storedAnalytics) {
      try {
        const data = JSON.parse(storedAnalytics);
        if (data.aiDescriptions) {
          setAiDescriptions(data.aiDescriptions);
        }
      } catch (err) {
        console.error("Failed to parse analytics:", err);
      }
    }
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-3xl p-8 shadow-xl border border-slate-200 mb-8"
    >
      <h2 className="text-3xl font-bold text-slate-900 mb-2">{simulation.title}</h2>
      
      {/* Slides Navigation */}
      <div className="flex gap-2 mb-6">
        {simulation.slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              currentSlide === idx
                ? "bg-[var(--color-electric)] text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            {simulation.slides[idx].year_range || `Phase ${idx + 1}`}
          </button>
        ))}
      </div>

      {/* Current Slide */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="mb-8"
        >
          <div className="flex items-center gap-2 mb-4">
            <Clock className="h-5 w-5 text-[var(--color-electric)]" />
            <h3 className="text-xl font-bold text-slate-900">
              {simulation.slides[currentSlide].title}
            </h3>
            {simulation.slides[currentSlide].year_range && (
              <span className="text-sm text-slate-500">
                ({simulation.slides[currentSlide].year_range})
              </span>
            )}
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            {simulation.slides[currentSlide].content}
          </p>
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex justify-between items-center pt-6 border-t border-slate-200">
        <button
          onClick={() => setCurrentSlide(Math.max(0, currentSlide - 1))}
          disabled={currentSlide === 0}
          className={`px-4 py-2 rounded-lg font-medium transition ${
            currentSlide === 0
              ? "bg-slate-100 text-slate-400 cursor-not-allowed"
              : "bg-slate-200 text-slate-700 hover:bg-slate-300"
          }`}
        >
          Previous
        </button>
        <span className="text-sm text-slate-500">
          {currentSlide + 1} / {simulation.slides.length}
        </span>
        <button
          onClick={() => setCurrentSlide(Math.min(simulation.slides.length - 1, currentSlide + 1))}
          disabled={currentSlide === simulation.slides.length - 1}
          className={`px-4 py-2 rounded-lg font-medium transition ${
            currentSlide === simulation.slides.length - 1
              ? "bg-slate-100 text-slate-400 cursor-not-allowed"
              : "bg-slate-200 text-slate-700 hover:bg-slate-300"
          }`}
        >
          Next
        </button>
      </div>

      {/* Enhanced Sections */}
      {simulation.pivot_points && (
        <div className="mt-8 pt-8 border-t border-slate-200">
          <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-[var(--color-electric)]" />
            {simulation.pivot_points.title}
          </h3>
          <ul className="space-y-2">
            {simulation.pivot_points.common_pivots.map((pivot, idx) => (
              <li key={idx} className="flex items-start gap-2 text-slate-700">
                <span className="text-[var(--color-electric)] mt-1">•</span>
                <span>{pivot}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {simulation.parent_conversation && (
        <div className="mt-8 pt-8 border-t border-slate-200 bg-purple-50 rounded-xl p-6">
          <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Users className="h-5 w-5 text-purple-600" />
            {simulation.parent_conversation.title}
          </h3>
          <ul className="space-y-2">
            {simulation.parent_conversation.key_points.map((point, idx) => (
              <li key={idx} className="flex items-start gap-2 text-slate-700">
                <CheckCircle2 className="h-5 w-5 text-purple-600 mt-0.5 flex-shrink-0" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {simulation.reality_check && (
        <div className="mt-8 pt-8 border-t border-slate-200">
          <h3 className="text-xl font-bold text-slate-900 mb-4">Reality Check</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-green-50 rounded-xl p-6">
              <h4 className="font-semibold text-green-900 mb-3">Ideal Scenario</h4>
              <ul className="space-y-2">
                {simulation.reality_check.ideal_scenario.map((item, idx) => (
                  <li key={idx} className="text-sm text-green-800 flex items-start gap-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-amber-50 rounded-xl p-6">
              <h4 className="font-semibold text-amber-900 mb-3">Reality Check</h4>
              <ul className="space-y-2">
                {simulation.reality_check.reality_check.map((item, idx) => (
                  <li key={idx} className="text-sm text-amber-800 flex items-start gap-2">
                    <span className="text-amber-600 mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="text-sm text-slate-600 mt-4 italic">
            Both are true. Your experience will be somewhere in between.
          </p>
        </div>
      )}

      {simulation.common_concerns && (
        <div className="mt-8 pt-8 border-t border-slate-200">
          <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-amber-600" />
            Common Concerns
          </h3>
          <div className="space-y-4">
            {simulation.common_concerns.map((concern, idx) => (
              <div key={idx} className="bg-slate-50 rounded-xl p-4">
                <p className="font-semibold text-slate-900 mb-2">Q: {concern.question}</p>
                <p className="text-slate-700">A: {concern.answer}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {simulation.success_redefined && (
        <div className="mt-8 pt-8 border-t border-slate-200 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6">
          <h3 className="text-xl font-bold text-slate-900 mb-4">
            {simulation.success_redefined.title}
          </h3>
          <ul className="space-y-2 mb-4">
            {simulation.success_redefined.definition.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2 text-slate-700">
                <span className="text-blue-600 mt-1">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="text-sm font-medium text-slate-600">
            Timeline: {simulation.success_redefined.timeline}
          </p>
        </div>
      )}

      {/* AI-Enhanced Personalized Insights */}
      {aiDescriptions && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 shadow-lg border border-indigo-200"
        >
          <h3 className="font-bold text-lg text-slate-900 mb-4 flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-indigo-600" />
            Personalized Insights for You
          </h3>
          
          {/* Category-specific AI insight */}
          {aiDescriptions.categoryInsights && aiDescriptions.categoryInsights.find(insight => insight.categoryId === categoryId) && (
            <div className="mb-6 p-4 bg-white rounded-xl border border-indigo-200">
              <h4 className="font-semibold text-slate-900 mb-2">Why This Path Might Fit You:</h4>
              <p className="text-sm text-slate-700 mb-3">
                {aiDescriptions.categoryInsights.find(insight => insight.categoryId === categoryId)?.summary}
              </p>
              <ul className="space-y-2">
                {aiDescriptions.categoryInsights.find(insight => insight.categoryId === categoryId)?.why_this_might_fit.map((reason, idx) => (
                  <li key={idx} className="text-sm text-slate-700 flex items-start gap-2">
                    <span className="text-indigo-600 mt-1">•</span>
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 pt-4 border-t border-indigo-200">
                <h4 className="font-semibold text-slate-900 mb-2">How to Position for This Path:</h4>
                <ul className="space-y-2">
                  {aiDescriptions.categoryInsights.find(insight => insight.categoryId === categoryId)?.how_to_explore.map((action, idx) => (
                    <li key={idx} className="text-sm text-slate-700 flex items-start gap-2">
                      <Target className="h-4 w-4 text-indigo-600 mt-0.5 flex-shrink-0" />
                      <span>{action}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Foundation snapshot connection */}
          {aiDescriptions.foundationSnapshot && (
            <div className="p-4 bg-white rounded-xl border border-indigo-200">
              <h4 className="font-semibold text-slate-900 mb-2">Your Foundation Context:</h4>
              <p className="text-sm text-slate-700 mb-2">{aiDescriptions.foundationSnapshot.summary}</p>
              <p className="text-xs text-slate-600 italic">
                This path connects to your overall foundation and decision readiness pattern. Year 3 is about decision support and transition preparation.
              </p>
            </div>
          )}
        </motion.div>
      )}
    </motion.div>
  );
}


