"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Sparkles,
  Target,
  Brain,
  Zap,
  Code,
  BookOpen,
  GraduationCap,
  TrendingUp,
  Briefcase,
  DollarSign,
  Award,
  Cpu,
  Bug,
  Users,
} from "lucide-react";
import { BScCsY1Analytics } from "@/lib/analytics/bsc-cs-y1-analytics";
import { AnalyticsBarChart, GaugeChart } from "@/components/charts";
import { CsCareerStimulationCTA } from "@/components/career-stimulation/CsCareerStimulationCTA";
import { hasCsCareerStimulationTemplates } from "@/lib/career-stimulation/csContent";

export default function BScCsY1ResultsPage() {
  const router = useRouter();
  const [analyticsData, setAnalyticsData] = useState<{
    analytics: BScCsY1Analytics;
    ai_descriptions?: any;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    const storedUserId = sessionStorage.getItem("career-simulation-user-id");

    let userId: string | null = null;

    if (storedUserId) {
      userId = storedUserId;
      setUserId(userId);
    }

    if (!userId) {
      setError("Missing user ID. Please start from the beginning.");
      setLoading(false);
      return;
    }

    const fetchAnalytics = async () => {
      try {
        const response = await fetch(
          `/api/analytics/bsc-cs?user_id=${userId}&academic_year=1`
        );

        if (!response.ok) {
          let errorMessage = "Failed to fetch analytics";
          try {
            const errorData = await response.json();
            errorMessage = errorData.error || errorMessage;
          } catch {
            errorMessage = response.statusText || errorMessage;
          }
          throw new Error(errorMessage);
        }

        const result = await response.json();
        setAnalyticsData(result.data);
      } catch (err) {
        console.error("Error fetching analytics:", err);
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-600 font-medium">Analyzing your computer science profile...</p>
        </motion.div>
      </div>
    );
  }

  if (error || !analyticsData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 to-orange-50 p-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center"
        >
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">⚠️</span>
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Error Loading Analytics</h2>
          <p className="text-slate-600 mb-6">{error}</p>
          <button
            onClick={() => router.push("/graduate-analytics/questions")}
            className="px-6 py-3 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition-colors"
          >
            Go Back to Questions
          </button>
        </motion.div>
      </div>
    );
  }

  const { analytics, ai_descriptions } = analyticsData;
  const { indices, career_clusters_preview, foundation_readiness, learning_recommendations } = analytics;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push("/graduate-analytics/questions")}
              className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Back</span>
            </button>
            <div className="flex items-center gap-3">
              <div className="text-2xl">💻</div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">B.Sc Computer Science - Year 1</h1>
                <p className="text-sm text-slate-600">Your CS Profile</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl">
                <Sparkles className="w-5 h-5" />
                <span className="font-semibold">{analytics.confidence_score}% Confidence</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Computational Foundation */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
                <Cpu className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Computational Foundation</h2>
                <p className="text-slate-600 text-sm">Your programming and CS fundamentals</p>
              </div>
            </div>
            <div className="mb-4">
              <GaugeChart
                value={indices.computational_foundation_score}
                max={100}
                label="Computational Foundation"
                color={indices.computational_foundation_band === 'strong' ? '#10b981' : indices.computational_foundation_band === 'building' ? '#f59e0b' : '#ef4444'}
              />
            </div>
            <p className="text-lg font-medium text-blue-600 mb-3">{analytics.computational_foundation}</p>
            <div className="prose prose-slate max-w-none">
              <p className="text-slate-700 leading-relaxed">
                {ai_descriptions?.computational_foundation?.summary || "Your computational foundation shows your grasp of core CS concepts."}
              </p>
            </div>
          </div>
        </motion.section>

        {/* Debugging & Problem-Solving */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-pink-600 rounded-xl flex items-center justify-center">
                <Bug className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Debugging & Problem-Solving</h2>
                <p className="text-slate-600 text-sm">Your approach to debugging and resilience</p>
              </div>
            </div>
            <div className="mb-4">
              <GaugeChart
                value={indices.debugging_resilience_score}
                max={100}
                label="Debugging Resilience"
                color={indices.debugging_resilience_band === 'high' ? '#10b981' : indices.debugging_resilience_band === 'moderate' ? '#f59e0b' : '#ef4444'}
              />
            </div>
            <p className="text-lg font-medium text-red-600 mb-3">{analytics.debugging_problem_solving}</p>
            <div className="prose prose-slate max-w-none">
              <p className="text-slate-700 leading-relaxed">
                {ai_descriptions?.debugging_problem_solving?.summary || "Your debugging skills show how you approach and solve programming problems."}
              </p>
            </div>
          </div>
        </motion.section>

        {/* Learning Adaptation */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-violet-600 rounded-xl flex items-center justify-center">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Learning Adaptation</h2>
                <p className="text-slate-600 text-sm">How you learn programming concepts</p>
              </div>
            </div>
            <div className="mb-4">
              <GaugeChart
                value={indices.learning_adaptation_score}
                max={100}
                label="Learning Adaptation"
                color={indices.learning_adaptation_band === 'advanced' ? '#10b981' : indices.learning_adaptation_band === 'developing' ? '#f59e0b' : '#ef4444'}
              />
            </div>
            <p className="text-lg font-medium text-purple-600 mb-3">{analytics.learning_adaptation}</p>
            <div className="prose prose-slate max-w-none">
              <p className="text-slate-700 leading-relaxed">
                {ai_descriptions?.learning_adaptation?.summary || "Your learning style shows how you adapt to new programming concepts."}
              </p>
            </div>
            {learning_recommendations && (
              <div className="mt-4 p-4 bg-slate-50 rounded-xl">
                <p className="text-sm font-semibold text-slate-900 mb-2">Primary Learning Style: {learning_recommendations.primary_style}</p>
                {learning_recommendations.focus_areas.length > 0 && (
                  <div>
                    <p className="text-xs font-medium text-slate-700 mb-1">Focus Areas:</p>
                    <ul className="list-disc list-inside text-xs text-slate-600">
                      {learning_recommendations.focus_areas.map((area, i) => (
                        <li key={i}>{area}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        </motion.section>

        {/* Career Orientation & Intrinsic Motivation */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-lg flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Career Orientation</h3>
            </div>
            <p className="text-md font-medium text-indigo-600 mb-2">{analytics.career_orientation}</p>
            <p className="text-sm text-slate-600">Clarity: {indices.career_clarity}/100</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Intrinsic Motivation</h3>
            </div>
            <p className="text-md font-medium text-green-600 mb-2">{analytics.intrinsic_motivation_text}</p>
            <p className="text-sm text-slate-600">Band: {indices.motivation_band}</p>
          </motion.div>
        </div>

        {/* Financial Reality & Confidence */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-lg flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Financial Reality</h3>
            </div>
            <p className="text-md font-medium text-yellow-600 mb-2">{analytics.financial_reality}</p>
            <p className="text-sm text-slate-600">Pressure: {indices.financial_pressure_band}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-teal-600 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Confidence & Self-Perception</h3>
            </div>
            <p className="text-md font-medium text-cyan-600 mb-2">{analytics.confidence_self_perception}</p>
            <p className="text-sm text-slate-600">Band: {indices.confidence_band}</p>
          </motion.div>
        </div>

        {/* Resource & Opportunity */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-8"
        >
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-lg flex items-center justify-center">
                <Target className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Resource & Opportunity</h3>
            </div>
            <p className="text-md font-medium text-teal-600 mb-2">{analytics.resource_opportunity}</p>
            <p className="text-sm text-slate-600">Band: {indices.resource_band}</p>
          </div>
        </motion.section>

        {/* Foundation Readiness */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mb-8"
        >
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center">
                <Award className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Foundation Readiness</h2>
                <p className="text-slate-600 text-sm">Overall CS foundation assessment</p>
              </div>
            </div>
            <div className="mb-4">
              <GaugeChart
                value={foundation_readiness.score}
                max={100}
                label="Foundation Readiness"
                color={foundation_readiness.band === 'strong' ? '#10b981' : foundation_readiness.band === 'building' ? '#f59e0b' : '#ef4444'}
              />
            </div>
            <div className="grid md:grid-cols-2 gap-4 mt-4">
              <div>
                <h4 className="font-semibold text-slate-900 mb-2">Strengths</h4>
                <ul className="list-disc list-inside text-slate-600 space-y-1">
                  {foundation_readiness.strengths.length > 0 ? foundation_readiness.strengths.map((s, i) => (
                    <li key={i}>{s}</li>
                  )) : <li className="text-slate-400">Building strengths...</li>}
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-2">Priority Areas</h4>
                <ul className="list-disc list-inside text-slate-600 space-y-1">
                  {foundation_readiness.priority_areas.length > 0 ? foundation_readiness.priority_areas.map((a, i) => (
                    <li key={i}>{a}</li>
                  )) : <li className="text-slate-400">No specific priority areas identified</li>}
                </ul>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Career Clusters Preview */}
        {career_clusters_preview && career_clusters_preview.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mb-8"
          >
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200">
              <h3 className="text-xl font-bold text-slate-900 mb-4">Career Clusters Preview</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {career_clusters_preview.slice(0, 4).map((cluster, i) => (
                  <div key={i} className="p-4 bg-slate-50 rounded-xl">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-slate-900">{cluster.name}</span>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        cluster.band === 'high' ? 'bg-green-100 text-green-700' :
                        cluster.band === 'moderate' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-slate-100 text-slate-700'
                      }`}>
                        {cluster.fit_score}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.section>
        )}

        {/* Career Stimulation CTA - Only show if templates exist (Year 1) */}
        {userId && analytics && hasCsCareerStimulationTemplates(1) && (
          <CsCareerStimulationCTA
            userId={userId}
            year={1}
            csAnalytics={analytics}
          />
        )}
      </div>
    </div>
  );
}

