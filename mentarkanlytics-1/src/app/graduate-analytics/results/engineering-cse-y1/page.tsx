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
  BookOpen,
  GraduationCap,
  TrendingUp,
  Briefcase,
  Award,
  Cpu,
  Users,
  Compass,
  Lightbulb,
} from "lucide-react";
import { EngineeringY1Analytics } from "@/lib/analytics/engineering-y1-analytics";
import { EngineeringY1AIDescriptions } from "@/lib/ai/engineeringY1AILanguageLayer";
import { GaugeChart } from "@/components/charts";
import { EngineeringCareerStimulationCTA } from "@/components/career-stimulation/EngineeringCareerStimulationCTA";

export default function EngineeringCSEY1ResultsPage() {
  const router = useRouter();
  const [analyticsData, setAnalyticsData] = useState<{
    analytics: EngineeringY1Analytics;
    ai?: any;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    // Use hybrid approach: try cookie first, then sessionStorage
    const { getUserId } = require('@/lib/utils/user-storage');
    const storedUserId = getUserId();
    if (storedUserId) {
      setUserId(storedUserId);
    }

    if (!storedUserId) {
      setError("Missing user ID. Please start from the beginning.");
      setLoading(false);
      return;
    }

    const fetchAnalytics = async () => {
      try {
        const response = await fetch(
          `/api/analytics/engineering?user_id=${storedUserId}&academic_year=1&branch=CSE`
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
        if (result.success && result.data && result.data.engineeringAnalytics) {
          setAnalyticsData({
            analytics: result.data.engineeringAnalytics,
            ai: result.data.ai,
          });
        } else {
          throw new Error("Invalid response from analytics API");
        }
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
          <p className="text-slate-600 font-medium">Analyzing your CSE Year 1 profile...</p>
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

  const { analytics, ai: aiBlock } = analyticsData;
  const ai_descriptions = aiBlock?.status === 'success' || aiBlock?.status === 'fallback' 
    ? aiBlock.data as EngineeringY1AIDescriptions
    : null;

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
                <h1 className="text-xl font-bold text-slate-900">Computer Science Engineering - Year 1</h1>
                <p className="text-sm text-slate-600">Your CSE Profile</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl">
                <Sparkles className="w-5 h-5" />
                <span className="font-semibold">Year 1</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Foundation Readiness */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
                <Award className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Foundation Readiness</h2>
                <p className="text-slate-600 text-sm">Your academic foundation assessment</p>
              </div>
            </div>
            <div className="mb-4">
              <GaugeChart
                value={analytics.foundation_readiness.score * 100}
                max={100}
                label="Foundation Readiness"
                color={analytics.foundation_readiness.band === 'strong' ? '#10b981' : analytics.foundation_readiness.band === 'building' ? '#f59e0b' : '#ef4444'}
              />
            </div>
            <p className="text-lg font-medium text-blue-600 mb-3">
              {ai_descriptions?.foundation_readiness?.summary || "Your foundation is developing. Continue building consistent learning habits."}
            </p>
            <div className="grid md:grid-cols-2 gap-4 mt-4">
              <div>
                <h4 className="font-semibold text-slate-900 mb-2">Strengths</h4>
                <ul className="list-disc list-inside text-slate-600 space-y-1">
                  {analytics.foundation_readiness.strengths.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-2">Priority Areas</h4>
                <ul className="list-disc list-inside text-amber-600 space-y-1">
                  {analytics.foundation_readiness.priority_areas.map((a, i) => (
                    <li key={i}>{a}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Learning Adaptation */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-violet-600 rounded-xl flex items-center justify-center">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Learning Adaptation</h2>
                <p className="text-slate-600 text-sm">Your learning style and adaptation</p>
              </div>
            </div>
            <div className="mb-4">
              <GaugeChart
                value={analytics.learning_adaptation.score * 100}
                max={100}
                label="Learning Adaptation"
                color={analytics.learning_adaptation.band === 'advanced' ? '#10b981' : analytics.learning_adaptation.band === 'developing' ? '#f59e0b' : '#ef4444'}
              />
            </div>
            <p className="text-lg font-medium text-purple-600 mb-3">
              {ai_descriptions?.learning_adaptation?.summary || "Your learning style shows how you adapt to new concepts."}
            </p>
            <div className="mt-4 p-4 bg-slate-50 rounded-xl">
              <p className="text-sm font-semibold text-slate-900 mb-2">
                Learning Style: <span className="capitalize">{analytics.learning_adaptation.learning_style.replace('_', ' ')}</span>
              </p>
              {analytics.learning_adaptation.recommendations.length > 0 && (
                <div>
                  <p className="text-xs font-medium text-slate-700 mb-1">Recommendations:</p>
                  <ul className="list-disc list-inside text-xs text-slate-600">
                    {analytics.learning_adaptation.recommendations.map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </motion.section>

        {/* Exploration Readiness & Adjustment Status */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-lg flex items-center justify-center">
                <Compass className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Exploration Readiness</h3>
            </div>
            <p className="text-md font-medium text-indigo-600 mb-2">
              {ai_descriptions?.exploration_readiness?.summary || "Your exploration readiness indicates your openness to new areas."}
            </p>
            <p className="text-sm text-slate-600">Band: <span className="capitalize font-semibold">{analytics.exploration_readiness.band}</span></p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Adjustment Status</h3>
            </div>
            <p className="text-md font-medium text-green-600 mb-2">
              {ai_descriptions?.adjustment_status?.summary || "Your adjustment status shows how you're adapting to engineering."}
            </p>
            <p className="text-sm text-slate-600">
              Rhythm: <span className="capitalize font-semibold">{analytics.adjustment_status.rhythm.replace('_', ' ')}</span>
            </p>
          </motion.div>
        </div>

        {/* Primary Insight */}
        {analytics.primary_insight && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-8"
          >
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center">
                  <Lightbulb className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Primary Insight</h2>
                  <p className="text-slate-600 text-sm">Key focus area for your development</p>
                </div>
              </div>
              <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl">
                <p className="font-semibold text-amber-900 mb-2">{analytics.primary_insight.category}</p>
                <p className="text-amber-800">{analytics.primary_insight.message}</p>
                <p className="text-xs text-amber-700 mt-2">Priority: <span className="capitalize">{analytics.primary_insight.priority}</span></p>
              </div>
            </div>
          </motion.section>
        )}

        {/* Career Stimulation CTA */}
        {userId && (
          <EngineeringCareerStimulationCTA
            userId={userId}
            year={1}
            branch="CSE"
          />
        )}
      </div>
    </div>
  );
}
