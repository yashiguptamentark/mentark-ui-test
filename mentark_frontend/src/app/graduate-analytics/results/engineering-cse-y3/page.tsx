"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Sparkles,
  Target,
  Brain,
  Award,
  Briefcase,
  TrendingUp,
  Lightbulb,
  Users,
} from "lucide-react";
import { EngineeringY3Analytics } from "@/lib/analytics/engineering-y3-analytics";
import { EngineeringY3AIDescriptions } from "@/lib/ai/engineeringY3AILanguageLayer";
import { GaugeChart } from "@/components/charts";
import { EngineeringCareerStimulationCTA } from "@/components/career-stimulation/EngineeringCareerStimulationCTA";

export default function EngineeringCSEY3ResultsPage() {
  const router = useRouter();
  const [analyticsData, setAnalyticsData] = useState<{
    analytics: EngineeringY3Analytics;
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
          `/api/analytics/engineering?user_id=${storedUserId}&academic_year=3&branch=CSE`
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
          <p className="text-slate-600 font-medium">Analyzing your CSE Year 3 profile...</p>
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
    ? aiBlock.data as EngineeringY3AIDescriptions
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
                <h1 className="text-xl font-bold text-slate-900">Computer Science Engineering - Year 3</h1>
                <p className="text-sm text-slate-600">Your CSE Profile</p>
              </div>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl">
              <Sparkles className="w-5 h-5" />
              <span className="font-semibold">Year 3</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Placement Readiness */}
        <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
                <Target className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Placement Readiness</h2>
                <p className="text-slate-600 text-sm">Your readiness for placement season</p>
              </div>
            </div>
            <div className="mb-4">
              <GaugeChart
                value={analytics.placement_readiness.overall_score}
                max={100}
                label="Placement Readiness"
                color={analytics.placement_readiness.band === 'excellent' ? '#10b981' : analytics.placement_readiness.band === 'good' ? '#3b82f6' : analytics.placement_readiness.band === 'average' ? '#f59e0b' : '#ef4444'}
              />
            </div>
            <p className="text-lg font-medium text-green-600 mb-3">
              {ai_descriptions?.placement_readiness?.summary || "Your placement readiness shows your preparation for the placement season."}
            </p>
            <div className="grid md:grid-cols-4 gap-4 mt-4">
              <div className="p-3 bg-slate-50 rounded-lg text-center">
                <p className="text-xs font-semibold text-slate-600 mb-1">Technical</p>
                <p className="text-lg font-bold text-slate-900 capitalize">{analytics.placement_readiness.technical_skills}</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg text-center">
                <p className="text-xs font-semibold text-slate-600 mb-1">Communication</p>
                <p className="text-lg font-bold text-slate-900 capitalize">{analytics.placement_readiness.communication}</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg text-center">
                <p className="text-xs font-semibold text-slate-600 mb-1">Problem Solving</p>
                <p className="text-lg font-bold text-slate-900 capitalize">{analytics.placement_readiness.problem_solving}</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg text-center">
                <p className="text-xs font-semibold text-slate-600 mb-1">Teamwork</p>
                <p className="text-lg font-bold text-slate-900 capitalize">{analytics.placement_readiness.teamwork}</p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Career Clusters */}
        {analytics.career_clusters && analytics.career_clusters.length > 0 && (
          <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mb-8">
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <Briefcase className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Career Clusters</h2>
                  <p className="text-slate-600 text-sm">Career paths that align with your profile</p>
                </div>
              </div>
              <div className="grid md:grid-cols-3 gap-4">
                {analytics.career_clusters.map((cluster, idx) => {
                  const clusterAI = ai_descriptions?.career_clusters?.find(c => c.cluster_id === cluster.cluster_id);
                  return (
                    <div key={idx} className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                      <p className="font-semibold text-slate-900 mb-1">{cluster.name}</p>
                      <p className="text-xs text-slate-600 mb-2">Fit: {Math.round(cluster.fit_score * 100)}%</p>
                      <p className="text-xs text-slate-700 mb-2">
                        {clusterAI?.summary || "This career path aligns with your profile."}
                      </p>
                      {cluster.why_fit && cluster.why_fit.length > 0 && (
                        <ul className="list-disc list-inside text-xs text-slate-700">
                          {cluster.why_fit.slice(0, 2).map((reason, i) => (
                            <li key={i}>{reason}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.section>
        )}

        {/* Specialization Fit */}
        <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Specialization Fit</h2>
                <p className="text-slate-600 text-sm">Your fit for different specialization areas</p>
              </div>
            </div>
            <p className="text-lg font-medium text-purple-600 mb-3">
              {ai_descriptions?.specialization_fit?.summary || "Your specialization fit shows which areas align with your strengths."}
            </p>
            <div className="grid md:grid-cols-4 gap-4 mt-4">
              <div className="p-3 bg-slate-50 rounded-lg text-center">
                <p className="text-xs font-semibold text-slate-600 mb-1">Core Technical</p>
                <p className="text-lg font-bold text-slate-900">{Math.round(analytics.specialization_fit.core_technical * 100)}%</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg text-center">
                <p className="text-xs font-semibold text-slate-600 mb-1">Applied Technical</p>
                <p className="text-lg font-bold text-slate-900">{Math.round(analytics.specialization_fit.applied_technical * 100)}%</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg text-center">
                <p className="text-xs font-semibold text-slate-600 mb-1">Management Technical</p>
                <p className="text-lg font-bold text-slate-900">{Math.round(analytics.specialization_fit.management_technical * 100)}%</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg text-center">
                <p className="text-xs font-semibold text-slate-600 mb-1">Research Academic</p>
                <p className="text-lg font-bold text-slate-900">{Math.round(analytics.specialization_fit.research_academic * 100)}%</p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Primary Risk */}
        {analytics.primary_risk && (
          <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="mb-8">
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
                {ai_descriptions?.primary_risk?.summary && (
                  <p className="text-sm text-amber-700 mt-2">{ai_descriptions.primary_risk.summary}</p>
                )}
              </div>
            </div>
          </motion.section>
        )}

        {/* Career Stimulation CTA */}
        {userId && (
          <EngineeringCareerStimulationCTA
            userId={userId}
            year={3}
            branch="CSE"
          />
        )}
      </div>
    </div>
  );
}
