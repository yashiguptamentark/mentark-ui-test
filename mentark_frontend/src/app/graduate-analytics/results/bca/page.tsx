"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Target,
  Sparkles,
  GraduationCap,
  TrendingUp,
  Code,
  Database,
  Cloud,
  Shield,
  Brain,
  Zap,
  CheckCircle2,
  AlertCircle,
  BookOpen,
  Briefcase,
} from "lucide-react";
import { BCAY1Analytics } from "@/lib/analytics/bca-y1-analytics";
import { BCAY2Analytics } from "@/lib/analytics/bca-y2-analytics";
import { BCAY3Analytics } from "@/lib/analytics/bca-y3-analytics";
import { GaugeChart } from "@/components/charts";
import AIStatusBanner from "@/components/ai/AIStatusBanner";
import { AIBlock } from "@/lib/ai/contracts/AIBlock";
import { shouldShowAIStatusBanner } from "@/lib/ai/utils/frontendHelpers";
import { BCACareerStimulationCTA } from "@/components/career-stimulation/BCACareerStimulationCTA";

type BCAAnalytics = BCAY1Analytics | BCAY2Analytics | BCAY3Analytics;

export default function BCAResultsPage() {
  const router = useRouter();
  const [analyticsData, setAnalyticsData] = useState<{
    analytics: BCAAnalytics;
    ai: AIBlock<any>;
    yearContext?: { year: number; emphasis: string };
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [academicYear, setAcademicYear] = useState<number>(1);

  useEffect(() => {
    const storedUserId = sessionStorage.getItem("career-simulation-user-id");
    const storedContext = sessionStorage.getItem("graduate-context");

    let userIdValue: string | null = null;
    let yearValue = 1;

    if (storedUserId) {
      userIdValue = storedUserId;
      setUserId(userIdValue);
    }

    if (storedContext) {
      try {
        const context = JSON.parse(storedContext);
        if (context.year) {
          yearValue = context.year;
          setAcademicYear(yearValue);
        }
      } catch (e) {
        console.error("Failed to parse graduate context:", e);
      }
    }

    if (!userIdValue) {
      setError("Missing user ID. Please start from the beginning.");
      setLoading(false);
      return;
    }

    const fetchAnalytics = async () => {
      try {
        const response = await fetch(
          `/api/analytics/bca?user_id=${userIdValue}&academic_year=${yearValue}`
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
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-600 font-medium">Analyzing your BCA profile...</p>
        </motion.div>
      </div>
    );
  }

  if (error || !analyticsData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center"
        >
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="text-red-600" size={32} />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Error</h2>
          <p className="text-slate-600 mb-6">{error || "Failed to load analytics data"}</p>
          <button
            onClick={() => router.push("/graduate-analytics/questions")}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Back to Home
          </button>
        </motion.div>
      </div>
    );
  }

  const { analytics, ai, yearContext } = analyticsData;
  const year = yearContext?.year || academicYear;

  // Render Year 1
  if (year === 1 && 'programming_orientation' in analytics) {
    return <BCAY1View analytics={analytics as BCAY1Analytics} ai={ai} router={router} />;
  }

  // Render Year 2
  if (year === 2 && 'specialization_areas' in analytics) {
    return <BCAY2View analytics={analytics as BCAY2Analytics} ai={ai} router={router} />;
  }

  // Render Year 3
  if (year === 3 && 'career_clusters' in analytics) {
    return (
      <BCAY3View
        analytics={analytics as BCAY3Analytics}
        ai={ai}
        router={router}
        userId={userId}
        academicYear={year}
      />
    );
  }

  return null;
}

function BCAY1View({ analytics, ai, router }: { analytics: BCAY1Analytics; ai: AIBlock<any>; router: any }) {
  const analyticsCards = [
    {
      title: "Programming Foundation",
      icon: Code,
      color: "blue",
      gradient: "from-blue-500 to-indigo-600",
      value: analytics.indices.programming_foundation,
    },
    {
      title: "Problem Solving Approach",
      icon: Brain,
      color: "purple",
      gradient: "from-purple-500 to-pink-600",
      value: analytics.indices.problem_solving_approach,
    },
    {
      title: "Logical Thinking",
      icon: Zap,
      color: "orange",
      gradient: "from-orange-500 to-red-600",
      value: analytics.indices.logical_thinking,
    },
    {
      title: "Systems Understanding",
      icon: Database,
      color: "teal",
      gradient: "from-teal-500 to-cyan-600",
      value: analytics.indices.systems_understanding,
    },
    {
      title: "Execution Consistency",
      icon: TrendingUp,
      color: "green",
      gradient: "from-green-500 to-emerald-600",
      value: analytics.indices.execution_consistency,
    },
    {
      title: "Learning Engagement",
      icon: BookOpen,
      color: "yellow",
      gradient: "from-yellow-500 to-orange-600",
      value: analytics.indices.learning_engagement,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 pb-16">
      <div className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push("/graduate-analytics/questions")}
              className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors"
            >
              <ArrowLeft size={20} />
              <span className="font-medium">Back</span>
            </button>
            <div className="flex items-center gap-2">
              <Code className="text-blue-500" size={24} />
              <h1 className="text-xl font-bold text-slate-800">BCA Year 1 Analytics</h1>
            </div>
            <div className="w-20" />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {shouldShowAIStatusBanner(ai) && (
          <div className="mb-6">
            <AIStatusBanner status={ai.status} message={ai.error_message} />
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-xl p-8 mb-8 text-white"
        >
          <h2 className="text-3xl font-bold mb-2">Your Year 1 BCA Profile</h2>
          <p className="text-blue-100 text-lg">
            Foundation & Programming Readiness Analysis
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {analyticsCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg p-6"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-3 rounded-lg bg-gradient-to-br ${card.gradient}`}>
                    <Icon className="text-white" size={24} />
                  </div>
                  <h3 className="font-bold text-slate-800">{card.title}</h3>
                </div>
                <GaugeChart value={card.value * 100} />
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function BCAY2View({ analytics, ai, router }: { analytics: BCAY2Analytics; ai: AIBlock<any>; router: any }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 pb-16">
      <div className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push("/graduate-analytics/questions")}
              className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors"
            >
              <ArrowLeft size={20} />
              <span className="font-medium">Back</span>
            </button>
            <div className="flex items-center gap-2">
              <Code className="text-blue-500" size={24} />
              <h1 className="text-xl font-bold text-slate-800">BCA Year 2 Analytics</h1>
            </div>
            <div className="w-20" />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {shouldShowAIStatusBanner(ai) && (
          <div className="mb-6">
            <AIStatusBanner status={ai.status} message={ai.error_message} />
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-xl p-8 mb-8 text-white"
        >
          <h2 className="text-3xl font-bold mb-2">Your Year 2 BCA Profile</h2>
          <p className="text-blue-100 text-lg">
            Skill Development & Specialization Analysis
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <h3 className="text-xl font-bold text-slate-800 mb-4">Project Readiness</h3>
            <GaugeChart value={analytics.project_readiness_score.score} />
            <p className="text-sm text-slate-600 mt-4">
              Band: <span className="font-semibold">{analytics.project_readiness_score.band}</span>
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <h3 className="text-xl font-bold text-slate-800 mb-4">Career Path Clarity</h3>
            <GaugeChart value={analytics.career_path_clarity.score} />
            <p className="text-sm text-slate-600 mt-4">
              Band: <span className="font-semibold">{analytics.career_path_clarity.band}</span>
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function BCAY3View({
  analytics,
  ai,
  router,
  userId,
  academicYear,
}: {
  analytics: BCAY3Analytics;
  ai: AIBlock<any>;
  router: any;
  userId?: string | null;
  academicYear?: number;
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 pb-16">
      <div className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push("/graduate-analytics/questions")}
              className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors"
            >
              <ArrowLeft size={20} />
              <span className="font-medium">Back</span>
            </button>
            <div className="flex items-center gap-2">
              <Code className="text-blue-500" size={24} />
              <h1 className="text-xl font-bold text-slate-800">BCA Year 3 Analytics</h1>
            </div>
            <div className="w-20" />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {shouldShowAIStatusBanner(ai) && (
          <div className="mb-6">
            <AIStatusBanner status={ai.status} message={ai.error_message} />
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-xl p-8 mb-8 text-white"
        >
          <h2 className="text-3xl font-bold mb-2">Your Year 3 BCA Profile</h2>
          <p className="text-blue-100 text-lg">
            Transition Readiness & Career Positioning Analysis
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <h3 className="text-xl font-bold text-slate-800 mb-4">Job Readiness</h3>
            <GaugeChart value={analytics.job_readiness.overall_score} />
            <p className="text-sm text-slate-600 mt-4">
              Band: <span className="font-semibold">{analytics.job_readiness.band}</span>
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <h3 className="text-xl font-bold text-slate-800 mb-4">Transition Readiness</h3>
            <GaugeChart value={analytics.transition_planning.readiness_score} />
            <p className="text-sm text-slate-600 mt-4">
              Timeline: <span className="font-semibold">{analytics.transition_planning.timeline}</span>
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-lg p-6 mb-8"
        >
          <h3 className="text-xl font-bold text-slate-800 mb-4">Career Clusters</h3>
          <div className="space-y-4">
            {analytics.career_clusters.slice(0, 5).map((cluster, idx) => (
              <div key={idx} className="border border-slate-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-slate-800">{cluster.name}</h4>
                  <span className="text-sm font-medium text-blue-600">
                    {Math.round(cluster.fit_score * 100)}% Fit
                  </span>
                </div>
                <GaugeChart value={cluster.fit_score * 100} />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Career Stimulation CTA */}
        {userId && (
          <BCACareerStimulationCTA
            userId={userId}
            year={academicYear as 1 | 2 | 3}
          />
        )}
      </div>
    </div>
  );
}

