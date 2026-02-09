"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowLeft,
  BarChart3,
  Briefcase,
  CheckCircle2,
  Compass,
  GraduationCap,
  Lightbulb,
  Megaphone,
  Scale,
  Sparkles,
  Target,
} from "lucide-react";
import { AnalyticsRadarChart, GaugeChart } from "@/components/charts";
import {
  BAPolSciY3Analytics,
  BAPolSciY3CategoryId,
  BAPolSciY3CategoryResult,
} from "@/lib/analytics/ba-political-science-y3/types";
import { BA_POLSCI_Y3_SIMULATIONS } from "@/lib/analytics/ba-political-science-y3/content";
import { BAPolSciY3AIDescriptions, StructuredDescription } from "@/lib/ai/baPolSciY3AILanguageLayer";
import { BACareerStimulationCTA } from "@/components/career-stimulation/BACareerStimulationCTA";

function StructuredDescriptionDisplay({ structured }: { structured: StructuredDescription }) {
  const sections = [
    { key: "what_this_means", label: "What This Means", icon: "💡" },
    { key: "who_typically_shows_this", label: "Who Typically Shows This", icon: "👥" },
    { key: "what_it_typically_indicates", label: "What It Typically Indicates", icon: "📊" },
    { key: "what_to_be_mindful_of", label: "What to Be Mindful Of", icon: "⚠️" },
    { key: "how_it_can_evolve", label: "How It Can Evolve", icon: "🔄" },
  ] as const;

  return (
    <div className="space-y-4">
      {sections.map((section, idx) => {
        const items = structured[section.key];
        if (!items || items.length === 0) return null;
        return (
          <motion.div
            key={section.key}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.08 }}
            className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-4 border border-slate-200"
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="text-lg">{section.icon}</span>
              <h5 className="font-semibold text-slate-900 text-sm">{section.label}</h5>
            </div>
            <ul className="space-y-1.5">
              {items.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-slate-600 mt-1.5 text-xs">•</span>
                  <span className="text-slate-700 text-sm leading-relaxed flex-1">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        );
      })}
    </div>
  );
}

function CategoryCard({
  category,
  rank,
  aiInsight,
  onClick,
}: {
  category: BAPolSciY3CategoryResult;
  rank: number;
  aiInsight?: string;
  onClick: () => void;
}) {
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
        return <Compass className="h-5 w-5" />;
    }
  };

  const badge = (alignment: string) => {
    switch (alignment) {
      case "strong":
        return "bg-green-100 text-green-700 border-green-200";
      case "moderate":
        return "bg-amber-100 text-amber-700 border-amber-200";
      default:
        return "bg-slate-100 text-slate-700 border-slate-200";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: rank * 0.06 }}
      className={`bg-white rounded-xl p-6 shadow-lg border-2 cursor-pointer hover:shadow-xl transition-all group ${
        category.blocked ? "border-red-200" : "border-slate-200 hover:border-blue-300"
      }`}
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-700">
            {iconFor(category.category_id)}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-500">#{rank}</span>
              <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-700 transition">{category.label}</h3>
              <span className={`px-2 py-1 rounded-full border text-xs font-semibold ${badge(category.alignment)}`}>{category.alignment}</span>
            </div>
            <p className="text-sm text-slate-600 mt-1">{category.one_liner}</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-extrabold text-slate-900">{category.score}%</div>
        </div>
      </div>

      {category.blocked && category.blocker_reasons.length > 0 && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-xl">
          <div className="flex items-center gap-2 text-red-800 font-semibold text-sm">
            <AlertTriangle className="h-4 w-4" />
            Blockers
          </div>
          <ul className="mt-2 space-y-1">
            {category.blocker_reasons.slice(0, 2).map((r, i) => (
              <li key={i} className="text-red-700 text-sm flex gap-2">
                <span className="mt-1">•</span>
                <span className="flex-1">{r}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid md:grid-cols-3 gap-3">
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
          <div className="text-xs font-semibold text-slate-600 mb-2">Access gates</div>
          <ul className="space-y-1.5">
            {category.access_gates.slice(0, 3).map((t, i) => (
              <li key={i} className="text-sm text-slate-700 flex gap-2">
                <span className="mt-1 text-slate-500">•</span>
                <span className="flex-1">{t}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
          <div className="text-xs font-semibold text-slate-600 mb-2">Next 6 months</div>
          <ul className="space-y-1.5">
            {category.next_6_months_actions.slice(0, 3).map((t, i) => (
              <li key={i} className="text-sm text-slate-700 flex gap-2">
                <CheckCircle2 className="h-4 w-4 text-blue-600 mt-0.5" />
                <span className="flex-1">{t}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
          <div className="text-xs font-semibold text-slate-600 mb-2">Backup routes</div>
          <ul className="space-y-1.5">
            {category.backup_routes.slice(0, 3).map((t, i) => (
              <li key={i} className="text-sm text-slate-700 flex gap-2">
                <span className="mt-1 text-slate-500">•</span>
                <span className="flex-1">{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {aiInsight && (
        <div className="mt-4 p-4 rounded-xl bg-gradient-to-br from-blue-50 to-white border border-blue-200">
          <div className="flex items-center gap-2 mb-2 text-blue-800 font-semibold text-sm">
            <Sparkles className="h-4 w-4" />
            AI Insight (Year 3)
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">{aiInsight}</p>
        </div>
      )}
    </motion.div>
  );
}

export default function BAPoliticalScienceY3ResultsPage() {
  const router = useRouter();
  const [analytics, setAnalytics] = useState<BAPolSciY3Analytics | null>(null);
  const [aiDescriptions, setAiDescriptions] = useState<BAPolSciY3AIDescriptions | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const storedUserId = sessionStorage.getItem("career-simulation-user-id");
        if (!storedUserId) {
          setError("No user session found. Please complete the assessment first.");
          setLoading(false);
          return;
        }

        setUserId(storedUserId);

        const res = await fetch(`/api/analytics/ba-political-science-y3?user_id=${encodeURIComponent(storedUserId)}`);
        if (!res.ok) {
          const txt = await res.text();
          throw new Error(txt || "Failed to load analytics");
        }
        const data = await res.json();
        if (!data?.success) throw new Error(data?.error || "Invalid analytics response");

        setAnalytics(data.analytics);
        setAiDescriptions(data.ai_descriptions);
        sessionStorage.setItem("ba-political-science-y3-analytics", JSON.stringify(data));
      } catch (e) {
        setError(e instanceof Error ? e.message : "Failed to load analytics");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-slate-50 flex items-center justify-center">
        <div className="text-slate-600">Loading Political Science Year 3 results…</div>
      </div>
    );
  }

  if (error || !analytics) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-slate-50 flex items-center justify-center">
        <div className="max-w-md text-center bg-white rounded-2xl border border-slate-200 p-6">
          <AlertTriangle className="h-10 w-10 text-amber-500 mx-auto mb-3" />
          <p className="text-slate-800 font-semibold mb-2">Couldn’t load results</p>
          <p className="text-slate-600 text-sm mb-4">{error || "Unknown error"}</p>
          <button onClick={() => router.push("/graduate-analytics/questions")} className="px-5 py-2.5 rounded-xl bg-slate-900 text-white font-semibold">
            Back
          </button>
        </div>
      </div>
    );
  }

  const radarData = [
    { subject: "Concepts", value: analytics.domain_scores.conceptual_clarity },
    { subject: "Institutions", value: analytics.domain_scores.institutional_reasoning },
    { subject: "Analysis", value: analytics.domain_scores.analytical_comparison },
    { subject: "Endurance", value: analytics.domain_scores.academic_endurance },
    { subject: "Exam", value: analytics.domain_scores.exam_execution },
    { subject: "Portfolio", value: analytics.domain_scores.portfolio_orientation },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-slate-50">
      <div className="sticky top-0 z-10 bg-white/90 backdrop-blur border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
          <button onClick={() => router.push("/graduate-analytics/questions")} className="flex items-center gap-2 text-slate-600 hover:text-slate-900">
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>
          <div className="text-center">
            <div className="text-xs font-semibold text-slate-500">BA Political Science • Year 3</div>
            <div className="text-lg font-extrabold text-slate-900">Decision & Execution Dashboard</div>
          </div>
          <div className="w-20" />
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-8 space-y-8">
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 p-6">
            <div className="flex items-center gap-2 mb-4">
              <BarChart3 className="h-5 w-5 text-blue-600" />
              <h2 className="text-xl font-bold text-slate-900">Readiness Dashboard</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="h-72">
                <AnalyticsRadarChart data={radarData} />
              </div>
              <div className="space-y-4">
                <div className="bg-slate-50 rounded-2xl border border-slate-200 p-4">
                  <div className="text-sm font-semibold text-slate-900 mb-2">Transition readiness</div>
                  <GaugeChart value={analytics.indices.transition_readiness} />
                  <div className="text-xs text-slate-600 mt-2">
                    Band: <span className="font-semibold">{analytics.transition_readiness.readiness_band}</span> ({analytics.transition_readiness.readiness_score})
                  </div>
                </div>
                <div className="bg-slate-50 rounded-2xl border border-slate-200 p-4">
                  <div className="text-sm font-semibold text-slate-900 mb-2">Portfolio strength</div>
                  <GaugeChart value={analytics.indices.portfolio_strength} />
                </div>
                <div className="bg-slate-50 rounded-2xl border border-slate-200 p-4">
                  <div className="text-sm font-semibold text-slate-900 mb-2">Admissions readiness</div>
                  <GaugeChart value={analytics.indices.admissions_readiness} />
                </div>
                <div className="bg-slate-50 rounded-2xl border border-slate-200 p-4">
                  <div className="text-sm font-semibold text-slate-900 mb-2">Decision support</div>
                  <div className="text-sm text-slate-700">
                    Readiness: <span className="font-semibold">{analytics.decision_support.decision_readiness}</span>
                  </div>
                  <div className="text-sm text-slate-700 mt-1">
                    Primary: <span className="font-semibold">{analytics.decision_support.primary_path}</span>
                  </div>
                  <div className="text-sm text-slate-700 mt-1">
                    Backup: <span className="font-semibold">{analytics.decision_support.backup_path ?? "none"}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="h-5 w-5 text-blue-600" />
              <h2 className="text-xl font-bold text-slate-900">AI Support (Year 3)</h2>
            </div>
            {!aiDescriptions && <div className="text-sm text-slate-600">AI insight unavailable right now. Your analytics still work fully.</div>}
            <div className="space-y-6">
              {aiDescriptions?.decisionSupport && (
                <div>
                  <div className="text-sm font-semibold text-slate-900 mb-2 flex items-center gap-2">
                    <Lightbulb className="h-4 w-4 text-blue-600" />
                    Decision support
                  </div>
                  <StructuredDescriptionDisplay structured={aiDescriptions.decisionSupport} />
                </div>
              )}
              {aiDescriptions?.gapAnalysis && (
                <div>
                  <div className="text-sm font-semibold text-slate-900 mb-2 flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-blue-600" />
                    Gap analysis
                  </div>
                  <StructuredDescriptionDisplay structured={aiDescriptions.gapAnalysis} />
                </div>
              )}
            </div>
          </div>
        </div>

        {(aiDescriptions?.foundationSnapshot || aiDescriptions?.transitionReadiness) && (
          <div className="bg-white rounded-3xl border border-slate-200 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="h-5 w-5 text-blue-600" />
              <h2 className="text-xl font-bold text-slate-900">AI Foundation & Transition</h2>
            </div>
            <div className="grid lg:grid-cols-2 gap-6">
              {aiDescriptions.foundationSnapshot && (
                <div>
                  <h3 className="font-bold text-slate-900 mb-3">Foundation snapshot</h3>
                  <StructuredDescriptionDisplay structured={aiDescriptions.foundationSnapshot} />
                </div>
              )}
              {aiDescriptions.transitionReadiness && (
                <div>
                  <h3 className="font-bold text-slate-900 mb-3">Transition readiness</h3>
                  <StructuredDescriptionDisplay structured={aiDescriptions.transitionReadiness} />
                </div>
              )}
            </div>
          </div>
        )}

        <div className="bg-white rounded-3xl border border-slate-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Target className="h-5 w-5 text-blue-600" />
            <h2 className="text-xl font-bold text-slate-900">Next Steps (Action Plan)</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="font-semibold text-slate-900 mb-2">Portfolio</div>
              <ul className="space-y-2">
                {analytics.action_plan.portfolio.outputs.slice(0, 4).map((t, i) => (
                  <li key={i} className="text-sm text-slate-700 flex gap-2">
                    <CheckCircle2 className="h-4 w-4 text-blue-600 mt-0.5" />
                    <span className="flex-1">{t}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="font-semibold text-slate-900 mb-2">Admissions / Timeline</div>
              <ul className="space-y-2">
                {analytics.action_plan.admissions.exams_to_consider.slice(0, 4).map((t, i) => (
                  <li key={i} className="text-sm text-slate-700 flex gap-2">
                    <span className="mt-1 text-slate-500">•</span>
                    <span className="flex-1">{t}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="font-semibold text-slate-900 mb-2">Backup plan</div>
              <div className="text-sm text-slate-700 mb-2">
                Backup: <span className="font-semibold">{analytics.action_plan.backup_plan.backup_path}</span>
              </div>
              <ul className="space-y-2">
                {analytics.action_plan.backup_plan.what_to_keep_ready.slice(0, 4).map((t, i) => (
                  <li key={i} className="text-sm text-slate-700 flex gap-2">
                    <span className="mt-1 text-slate-500">•</span>
                    <span className="flex-1">{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Compass className="h-5 w-5 text-blue-600" />
            <h2 className="text-xl font-bold text-slate-900">Your Directions (Year 3)</h2>
          </div>
          <p className="text-sm text-slate-600 mb-4">Click a card to see decision + portfolio + transition simulation.</p>

          <div className="grid lg:grid-cols-2 gap-4">
            {analytics.categories.map((cat, idx) => (
              <CategoryCard
                key={cat.category_id}
                category={cat}
                rank={idx + 1}
                aiInsight={aiDescriptions?.categoryInsights?.[cat.category_id] || undefined}
                onClick={() => {
                  if (!BA_POLSCI_Y3_SIMULATIONS[cat.category_id]) return;
                  router.push(`/graduate-analytics/ba-political-science-y3/simulation?category=${cat.category_id}`);
                }}
              />
            ))}
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Lightbulb className="h-5 w-5 text-blue-600" />
            <h2 className="text-xl font-bold text-slate-900">Parent conversation points</h2>
          </div>
          <p className="text-sm text-slate-600 mb-4">Year 3: talk feasibility, timeline, and backups.</p>
          <div className="bg-slate-50 rounded-2xl border border-slate-200 p-4">
            <ul className="space-y-2">
              {analytics.parent_conversation_points.map((p, i) => (
                <li key={i} className="text-sm text-slate-700 flex gap-2">
                  <span className="mt-1 text-slate-500">•</span>
                  <span className="flex-1">{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Career Stimulation CTA */}
        {userId && (
          <BACareerStimulationCTA
            userId={userId}
            year={3}
            stream="political_science"
          />
        )}
      </div>
    </div>
  );
}


