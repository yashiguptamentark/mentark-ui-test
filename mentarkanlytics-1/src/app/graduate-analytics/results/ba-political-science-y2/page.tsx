"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  BarChart3,
  Compass,
  GraduationCap,
  Briefcase,
  Scale,
  Megaphone,
  Target,
} from "lucide-react";
import {
  BAPolSciY2Analytics,
  BAPolSciY2CategoryId,
  BAPolSciY2CategoryResult,
} from "@/lib/analytics/ba-political-science-y2/types";
import { BA_POLSCI_Y2_SIMULATIONS } from "@/lib/analytics/ba-political-science-y2/content";
import { BAPolSciY2AIDescriptions, StructuredDescription } from "@/lib/ai/baPolSciY2AILanguageLayer";
import { AnalyticsRadarChart, GaugeChart } from "@/components/charts";
import { BACareerStimulationCTA } from "@/components/career-stimulation/BACareerStimulationCTA";

function StructuredDescriptionDisplay({ structured }: { structured: StructuredDescription }) {
  const sections = [
    { key: "what_this_means", label: "What This Means" },
    { key: "who_typically_shows_this", label: "Who Typically Shows This" },
    { key: "what_it_typically_indicates", label: "What It Typically Indicates" },
    { key: "what_to_be_mindful_of", label: "What to Be Mindful Of" },
    { key: "how_it_can_evolve", label: "How It Can Evolve" },
  ] as const;

  return (
    <div className="space-y-4">
      {sections.map((s) => {
        const items = structured[s.key];
        if (!items || items.length === 0) return null;
        return (
          <div key={s.key} className="bg-white rounded-xl border border-slate-200 p-4">
            <h4 className="font-semibold text-slate-900 text-sm mb-2">{s.label}</h4>
            <ul className="space-y-1.5">
              {items.map((it, idx) => (
                <li key={idx} className="text-sm text-slate-700 flex gap-2">
                  <span className="text-slate-500 mt-1">•</span>
                  <span className="flex-1">{it}</span>
                </li>
              ))}
            </ul>
          </div>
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
  category: BAPolSciY2CategoryResult;
  rank: number;
  aiInsight?: string;
  onClick: () => void;
}) {
  const iconFor = (id: BAPolSciY2CategoryId) => {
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
    <motion.button
      onClick={onClick}
      whileHover={{ y: -2 }}
      className="w-full text-left bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="h-10 w-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-700">
            {iconFor(category.category_id)}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-500">#{rank}</span>
              <h3 className="text-lg font-bold text-slate-900">{category.label}</h3>
            </div>
            <p className="text-sm text-slate-600 mt-1">{category.one_liner}</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-extrabold text-slate-900">{category.score}%</div>
          <div className={`inline-flex mt-2 px-2.5 py-1 rounded-full border text-xs font-semibold ${badge(category.alignment)}`}>
            {category.alignment}
          </div>
        </div>
      </div>

      {category.blocked && category.blocker_reasons.length > 0 && (
        <div className="mt-4 p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-sm">
          <div className="flex items-center gap-2 font-semibold">
            <AlertTriangle className="h-4 w-4" />
            Blockers to address first
          </div>
          <ul className="mt-2 space-y-1">
            {category.blocker_reasons.slice(0, 2).map((r, idx) => (
              <li key={idx} className="flex gap-2">
                <span className="mt-1">•</span>
                <span className="flex-1">{r}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-4 grid md:grid-cols-2 gap-3">
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
          <div className="text-xs font-semibold text-slate-600 mb-2">Year 2 milestones</div>
          <ul className="space-y-1.5">
            {category.year2_milestones.slice(0, 3).map((t, idx) => (
              <li key={idx} className="text-sm text-slate-700 flex gap-2">
                <CheckCircle2 className="h-4 w-4 text-blue-600 mt-0.5" />
                <span className="flex-1">{t}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
          <div className="text-xs font-semibold text-slate-600 mb-2">Proof checklist</div>
          <ul className="space-y-1.5">
            {category.foundation_checklist.slice(0, 3).map((t, idx) => (
              <li key={idx} className="text-sm text-slate-700 flex gap-2">
                <span className="mt-1 text-slate-500">•</span>
                <span className="flex-1">{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {aiInsight && (
        <div className="mt-4 p-4 rounded-xl bg-gradient-to-br from-slate-50 to-white border border-slate-200">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="h-4 w-4 text-blue-600" />
            <span className="text-xs font-semibold text-slate-700">AI insight (Year 2)</span>
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">{aiInsight}</p>
        </div>
      )}
    </motion.button>
  );
}

export default function BAPoliticalScienceY2ResultsPage() {
  const router = useRouter();
  const [analytics, setAnalytics] = useState<BAPolSciY2Analytics | null>(null);
  const [aiDescriptions, setAiDescriptions] = useState<BAPolSciY2AIDescriptions | null>(null);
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

        const res = await fetch(`/api/analytics/ba-political-science-y2?user_id=${encodeURIComponent(storedUserId)}`);
        if (!res.ok) {
          const txt = await res.text();
          throw new Error(txt || "Failed to load analytics");
        }
        const data = await res.json();
        if (!data?.success) throw new Error(data?.error || "Invalid analytics response");

        setAnalytics(data.analytics);
        setAiDescriptions(data.ai_descriptions);
        sessionStorage.setItem("ba-political-science-y2-analytics", JSON.stringify(data));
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
        <div className="text-slate-600">Loading Political Science Year 2 results…</div>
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
          <button
            onClick={() => router.push("/graduate-analytics/questions")}
            className="px-5 py-2.5 rounded-xl bg-slate-900 text-white font-semibold"
          >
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
    { subject: "Pressure", value: analytics.domain_scores.pressure_management },
    { subject: "Decision", value: analytics.domain_scores.decision_readiness },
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
            <div className="text-xs font-semibold text-slate-500">BA Political Science • Year 2</div>
            <div className="text-lg font-extrabold text-slate-900">Clarity & Foundation Dashboard</div>
          </div>
          <div className="w-20" />
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-8 space-y-8">
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 p-6">
            <div className="flex items-center gap-2 mb-4">
              <BarChart3 className="h-5 w-5 text-blue-600" />
              <h2 className="text-xl font-bold text-slate-900">Year 2 Foundation</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="h-72">
                <AnalyticsRadarChart data={radarData} />
              </div>
              <div className="space-y-4">
                <div className="bg-slate-50 rounded-2xl border border-slate-200 p-4">
                  <div className="text-sm font-semibold text-slate-900 mb-2">Foundation strength</div>
                  <GaugeChart value={analytics.indices.foundation_strength} />
                  <div className="text-xs text-slate-600 mt-2">
                    Overall: <span className="font-semibold">{analytics.foundation_strength.overall_strength}</span>
                  </div>
                </div>
                <div className="bg-slate-50 rounded-2xl border border-slate-200 p-4">
                  <div className="text-sm font-semibold text-slate-900 mb-2">Clarity development</div>
                  <GaugeChart value={analytics.indices.clarity_development} />
                  <div className="text-xs text-slate-600 mt-2">
                    Level: <span className="font-semibold">{analytics.clarity_development.clarity_level}</span> • Readiness:{" "}
                    <span className="font-semibold">{analytics.clarity_development.decision_readiness}</span>
                  </div>
                </div>
                <div className="bg-slate-50 rounded-2xl border border-slate-200 p-4">
                  <div className="text-sm font-semibold text-slate-900 mb-2">Next 6-week proof tasks</div>
                  <ul className="space-y-2">
                    {analytics.path_narrowing.proof_tasks_next_6_weeks.slice(0, 4).map((t, idx) => (
                      <li key={idx} className="text-sm text-slate-700 flex gap-2">
                        <Target className="h-4 w-4 text-blue-600 mt-0.5" />
                        <span className="flex-1">{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-4">AI Personalization (Year 2)</h2>
            {!aiDescriptions && (
              <div className="text-sm text-slate-600">AI insight unavailable right now. Your analytics still work fully.</div>
            )}
            <div className="space-y-4">
              {aiDescriptions?.clarityInsight && (
                <div>
                  <div className="flex items-center gap-2 mb-2 text-slate-900 font-semibold">
                    <Sparkles className="h-4 w-4 text-blue-600" />
                    Clarity insight
                  </div>
                  <StructuredDescriptionDisplay structured={aiDescriptions.clarityInsight} />
                </div>
              )}
              {aiDescriptions?.focusPlan && (
                <div>
                  <div className="flex items-center gap-2 mb-2 text-slate-900 font-semibold">
                    <Sparkles className="h-4 w-4 text-blue-600" />
                    Focus plan
                  </div>
                  <StructuredDescriptionDisplay structured={aiDescriptions.focusPlan} />
                </div>
              )}
            </div>
          </div>
        </div>

        {(aiDescriptions?.foundationSnapshot || aiDescriptions?.gapAnalysis) && (
          <div className="bg-white rounded-3xl border border-slate-200 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="h-5 w-5 text-blue-600" />
              <h2 className="text-xl font-bold text-slate-900">AI Foundation & Gaps</h2>
            </div>
            <div className="grid lg:grid-cols-2 gap-6">
              {aiDescriptions.foundationSnapshot && (
                <div>
                  <h3 className="font-bold text-slate-900 mb-3">Foundation snapshot</h3>
                  <StructuredDescriptionDisplay structured={aiDescriptions.foundationSnapshot} />
                </div>
              )}
              {aiDescriptions.gapAnalysis && (
                <div>
                  <h3 className="font-bold text-slate-900 mb-3">Gap analysis</h3>
                  <StructuredDescriptionDisplay structured={aiDescriptions.gapAnalysis} />
                </div>
              )}
            </div>
          </div>
        )}

        <div className="bg-white rounded-3xl border border-slate-200 p-6">
          <div className="flex items-center justify-between gap-4 mb-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Your Directions (Year 2)</h2>
              <p className="text-sm text-slate-600">Click a card to see the Year 2 simulation and positioning plan.</p>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-4">
            {analytics.categories.map((cat, idx) => (
              <CategoryCard
                key={cat.category_id}
                category={cat}
                rank={idx + 1}
                aiInsight={aiDescriptions?.categoryInsights?.[cat.category_id] || undefined}
                onClick={() => {
                  if (!BA_POLSCI_Y2_SIMULATIONS[cat.category_id]) return;
                  router.push(`/graduate-analytics/ba-political-science-y2/simulation?category=${cat.category_id}`);
                }}
              />
            ))}
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 p-6">
          <h2 className="text-xl font-bold text-slate-900 mb-3">Parent conversation points</h2>
          <p className="text-sm text-slate-600 mb-4">Year 2: explain “proof tasks + narrowing” clearly.</p>
          <div className="grid md:grid-cols-2 gap-4">
            {analytics.categories.slice(0, 2).map((cat) => (
              <div key={cat.category_id} className="bg-slate-50 rounded-2xl border border-slate-200 p-4">
                <div className="font-semibold text-slate-900 mb-2">{cat.label}</div>
                <ul className="space-y-2">
                  {cat.parent_conversation_points.map((p, idx) => (
                    <li key={idx} className="text-sm text-slate-700 flex gap-2">
                      <span className="mt-1 text-slate-500">•</span>
                      <span className="flex-1">{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Career Stimulation CTA */}
        {userId && (
          <BACareerStimulationCTA
            userId={userId}
            year={2}
            stream="political_science"
          />
        )}
      </div>
    </div>
  );
}


