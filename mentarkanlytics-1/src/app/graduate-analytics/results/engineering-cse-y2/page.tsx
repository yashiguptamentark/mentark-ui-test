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
  Award,
  Users,
  Compass,
  Lightbulb,
  TrendingUp,
  Briefcase,
} from "lucide-react";
import { EngineeringY2Analytics } from "@/lib/analytics/engineering-y2-analytics";
import { EngineeringY2AIDescriptions } from "@/lib/ai/engineeringY2AILanguageLayer";
import { GaugeChart } from "@/components/charts";
import { EngineeringCareerStimulationCTA } from "@/components/career-stimulation/EngineeringCareerStimulationCTA";

export default function EngineeringCSEY2ResultsPage() {
  const router = useRouter();
  const [analyticsData, setAnalyticsData] = useState<{
    analytics: EngineeringY2Analytics;
    ai?: any;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    const storedUserId = sessionStorage.getItem("career-simulation-user-id");
    if (!storedUserId) {
      setError("Missing user ID. Please start from the beginning.");
      setLoading(false);
      return;
    }
    
    setUserId(storedUserId);

    const fetchAnalytics = async () => {
      try {
        const response = await fetch(
          `/api/analytics/engineering?user_id=${storedUserId}&academic_year=2&branch=CSE`
        );
        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(errorData.error || "Failed to fetch analytics");
        }
        const result = await response.json();
        if (result.success && result.data?.engineeringAnalytics) {
          setAnalyticsData({
            analytics: result.data.engineeringAnalytics,
            ai: result.data.ai,
          });
        } else {
          throw new Error("Invalid response from analytics API");
        }
      } catch (err) {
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
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-600 font-medium">Analyzing your CSE Year 2 profile...</p>
        </motion.div>
      </div>
    );
  }

  if (error || !analyticsData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 to-orange-50 p-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Error Loading Analytics</h2>
          <p className="text-slate-600 mb-6">{error}</p>
          <button onClick={() => router.push("/graduate-analytics/questions")} className="px-6 py-3 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition-colors">
            Go Back to Questions
          </button>
        </motion.div>
      </div>
    );
  }

  const { analytics, ai: aiBlock } = analyticsData;
  const ai_descriptions = aiBlock?.status === 'success' || aiBlock?.status === 'fallback' 
    ? aiBlock.data as EngineeringY2AIDescriptions
    : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button onClick={() => router.push("/graduate-analytics/questions")} className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors">
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Back</span>
            </button>
            <div className="flex items-center gap-3">
              <div className="text-2xl">💻</div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">Computer Science Engineering - Year 2</h1>
                <p className="text-sm text-slate-600">Your CSE Profile</p>
              </div>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl">
              <Sparkles className="w-5 h-5" />
              <span className="font-semibold">Year 2</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Specialization Readiness */}
        <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
                <Target className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Specialization Readiness</h2>
                <p className="text-slate-600 text-sm">Your readiness to explore specializations</p>
              </div>
            </div>
            <div className="mb-4">
              <GaugeChart
                value={analytics.specialization_readiness.score * 100}
                max={100}
                label="Specialization Readiness"
                color={analytics.specialization_readiness.band === 'high' ? '#10b981' : analytics.specialization_readiness.band === 'moderate' ? '#f59e0b' : '#ef4444'}
              />
            </div>
            <p className="text-lg font-medium text-indigo-600 mb-3">
              {ai_descriptions?.specialization_readiness?.summary || "Your specialization readiness indicates your comfort with exploring different areas."}
            </p>
            {analytics.specialization_readiness.recommendations.length > 0 && (
              <div className="mt-4 p-4 bg-slate-50 rounded-xl">
                <p className="text-xs font-medium text-slate-700 mb-1">Recommendations:</p>
                <ul className="list-disc list-inside text-xs text-slate-600">
                  {analytics.specialization_readiness.recommendations.map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </motion.section>

        {/* Skill Building Momentum */}
        <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Skill Building Momentum</h2>
                <p className="text-slate-600 text-sm">Your progress in skill development</p>
              </div>
            </div>
            <div className="mb-4">
              <GaugeChart
                value={analytics.skill_building_momentum.score * 100}
                max={100}
                label="Skill Building Momentum"
                color={analytics.skill_building_momentum.band === 'strong' ? '#10b981' : analytics.skill_building_momentum.band === 'developing' ? '#f59e0b' : '#ef4444'}
              />
            </div>
            <p className="text-lg font-medium text-green-600 mb-3">
              {ai_descriptions?.skill_building_momentum?.summary || "Your skill building momentum shows your progress in developing technical skills."}
            </p>
            <div className="grid md:grid-cols-3 gap-4 mt-4">
              <div className="p-3 bg-slate-50 rounded-lg">
                <p className="text-xs font-semibold text-slate-600 mb-1">Technical Skills</p>
                <p className="text-lg font-bold text-slate-900">{Math.round(analytics.skill_building_momentum.technical_skills * 100)}%</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg">
                <p className="text-xs font-semibold text-slate-600 mb-1">Problem Solving</p>
                <p className="text-lg font-bold text-slate-900">{Math.round(analytics.skill_building_momentum.problem_solving_skills * 100)}%</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg">
                <p className="text-xs font-semibold text-slate-600 mb-1">Practical Application</p>
                <p className="text-lg font-bold text-slate-900">{Math.round(analytics.skill_building_momentum.practical_application * 100)}%</p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Capability Profile */}
        <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Capability Profile</h2>
                <p className="text-slate-600 text-sm">Your dominant capability archetype</p>
              </div>
            </div>
            <p className="text-lg font-medium text-purple-600 mb-3">
              {ai_descriptions?.capability_profile?.summary || "Your capability profile shows your dominant strengths."}
            </p>
            <div className="p-4 bg-slate-50 rounded-xl">
              <p className="text-sm font-semibold text-slate-900 mb-2">
                Dominant Archetype: <span className="capitalize">{analytics.capability_profile.dominant_archetype.replace('_', ' ')}</span>
              </p>
              <div className="grid md:grid-cols-4 gap-3 mt-3">
                <div className="text-center">
                  <p className="text-xs text-slate-600 mb-1">Theoretical</p>
                  <p className="text-lg font-bold text-slate-900">{Math.round(analytics.capability_profile.theoretical_strength * 100)}%</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-slate-600 mb-1">Practical</p>
                  <p className="text-lg font-bold text-slate-900">{Math.round(analytics.capability_profile.practical_strength * 100)}%</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-slate-600 mb-1">Analytical</p>
                  <p className="text-lg font-bold text-slate-900">{Math.round(analytics.capability_profile.analytical_strength * 100)}%</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-slate-600 mb-1">Creative</p>
                  <p className="text-lg font-bold text-slate-900">{Math.round(analytics.capability_profile.creative_strength * 100)}%</p>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Career Clusters Preview */}
        {analytics.career_clusters_preview && analytics.career_clusters_preview.length > 0 && (
          <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="mb-8">
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center">
                  <Briefcase className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Career Clusters Preview</h2>
                  <p className="text-slate-600 text-sm">Potential career paths for you</p>
                </div>
              </div>
              <div className="grid md:grid-cols-3 gap-4">
                {analytics.career_clusters_preview.map((cluster, idx) => (
                  <div key={idx} className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                    <p className="font-semibold text-slate-900 mb-1">{cluster.name}</p>
                    <p className="text-xs text-slate-600 mb-2">Fit: {Math.round(cluster.fit_score * 100)}%</p>
                    {cluster.why_fit && cluster.why_fit.length > 0 && (
                      <ul className="list-disc list-inside text-xs text-slate-700">
                        {cluster.why_fit.slice(0, 2).map((reason, i) => (
                          <li key={i}>{reason}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </motion.section>
        )}

        {/* Primary Risk */}
        {analytics.primary_risk && (
          <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="mb-8">
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center">
                  <Lightbulb className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Primary Risk</h2>
                  <p className="text-slate-600 text-sm">Area to focus on</p>
                </div>
              </div>
              <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl">
                <p className="font-semibold text-amber-900 mb-2">{analytics.primary_risk.category}</p>
                <p className="text-amber-800">{analytics.primary_risk.description}</p>
              </div>
            </div>
          </motion.section>
        )}

        {/* Career Stimulation CTA */}
        {userId && (
          <EngineeringCareerStimulationCTA
            userId={userId}
            year={2}
            branch="CSE"
          />
        )}
      </div>
    </div>
  );
}
