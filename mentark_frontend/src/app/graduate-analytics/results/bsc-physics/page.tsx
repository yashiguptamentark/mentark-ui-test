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
  FlaskConical,
  BookOpen,
  GraduationCap,
  TrendingUp,
  Briefcase,
  DollarSign,
  Award,
} from "lucide-react";
import { BScPhysicsY1Analytics } from "@/lib/analytics/bsc-physics-y1-analytics";
import { AnalyticsBarChart, GaugeChart } from "@/components/charts";
import { CareerStimulationCTA } from "@/components/career-stimulation/CareerStimulationCTA";
import { transformY1Analytics } from "@/lib/career-stimulation/bscPhysicsAnalyticsTransformer";

export default function BScPhysicsResultsPage() {
  const router = useRouter();
  const [analyticsData, setAnalyticsData] = useState<{
    analytics: BScPhysicsY1Analytics;
    ai?: any; // AIBlock structure
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [academicYear, setAcademicYear] = useState<number>(1);

  useEffect(() => {
    const storedUserId = sessionStorage.getItem("career-simulation-user-id");
    const storedContext = sessionStorage.getItem("graduate-context");

    let userId: string | null = null;
    let academicYear = 1; // Year 1 results page

    if (storedUserId) {
      userId = storedUserId;
      setUserId(userId);
    }

    if (storedContext) {
      try {
        const context = JSON.parse(storedContext);
        if (context.year) {
          academicYear = context.year;
          setAcademicYear(academicYear);
        }
      } catch (e) {
        console.error("Failed to parse graduate context:", e);
      }
    }

    if (!userId) {
      setError("Missing user ID. Please start from the beginning.");
      setLoading(false);
      return;
    }

    const fetchAnalytics = async () => {
      try {
        const response = await fetch(
          `/api/analytics/bsc-physics?user_id=${userId}&academic_year=${academicYear}`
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
          <p className="text-slate-600 font-medium">Analyzing your physics profile...</p>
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
            onClick={() => router.push("/")}
            className="px-6 py-3 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition-colors"
          >
            Go Back Home
          </button>
        </motion.div>
      </div>
    );
  }

  const { analytics, ai: aiBlock } = analyticsData;
  const { indices, career_clusters_preview, foundation_readiness, learning_recommendations } = analytics;
  
  // Extract AI descriptions from AIBlock structure
  const ai_descriptions = aiBlock?.status === 'success' || aiBlock?.status === 'fallback' 
    ? aiBlock.data 
    : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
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
              <div className="text-2xl">⚛️</div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">B.Sc Physics - Year 1</h1>
                <p className="text-sm text-slate-600">Your Physics Profile</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl">
                <Sparkles className="w-5 h-5" />
                <span className="font-semibold">{analytics.confidence_score}% Confidence</span>
              </div>
              <button
                onClick={() => {
                  sessionStorage.setItem("career-simulation-user-id", sessionStorage.getItem("career-simulation-user-id") || "");
                  sessionStorage.setItem("graduate-context", JSON.stringify({ stream: "physics", year: 1 }));
                  router.push("/graduate-analytics/simulation/select?branch=BSC_PHYSICS&year=1");
                }}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl hover:from-emerald-600 hover:to-teal-700 transition-all shadow-lg hover:shadow-xl"
              >
                <Briefcase className="w-5 h-5" />
                <span className="font-semibold">Explore Career Paths</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Identity Clarity */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <Target className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Identity Clarity</h2>
                <p className="text-slate-600 text-sm">Why you chose physics</p>
              </div>
            </div>
            <p className="text-lg font-medium text-blue-600 mb-3">{analytics.identity_clarity}</p>
            <div className="prose prose-slate max-w-none">
              <p className="text-slate-700 leading-relaxed">
                {ai_descriptions?.identity_clarity || "Your choice reflects your unique journey into physics."}
              </p>
            </div>
          </div>
        </motion.section>

        {/* Physics Triangle */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Your Physics Archetype</h2>
                <p className="text-slate-600 text-sm">Theory • Math • Experiment</p>
              </div>
            </div>
            <p className="text-lg font-medium text-purple-600 mb-4">{analytics.physics_triangle_position}</p>
            
            {/* Triangle Scores */}
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="text-center p-4 bg-blue-50 rounded-xl">
                <div className="text-3xl font-bold text-blue-600">{indices.theoretical_score}</div>
                <div className="text-sm text-slate-600 mt-1">Theorist</div>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-xl">
                <div className="text-3xl font-bold text-purple-600">{indices.mathematical_score}</div>
                <div className="text-sm text-slate-600 mt-1">Mathematician</div>
              </div>
              <div className="text-center p-4 bg-pink-50 rounded-xl">
                <div className="text-3xl font-bold text-pink-600">{indices.experimental_score}</div>
                <div className="text-sm text-slate-600 mt-1">Experimenter</div>
              </div>
            </div>
            
            <div className="prose prose-slate max-w-none">
              <p className="text-slate-700 leading-relaxed">
                {ai_descriptions?.physics_triangle_position || "Your physics profile shows your unique strengths."}
              </p>
            </div>
          </div>
        </motion.section>

        {/* Math Foundation */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Mathematical Foundation</h2>
                <p className="text-slate-600 text-sm">The #1 success factor</p>
              </div>
            </div>
            <div className="mb-4">
              <GaugeChart
                value={indices.math_readiness}
                max={100}
                label="Math Readiness"
                color={indices.math_readiness >= 70 ? '#10b981' : indices.math_readiness >= 40 ? '#f59e0b' : '#ef4444'}
              />
            </div>
            <p className="text-lg font-medium text-orange-600 mb-3">{analytics.mathematical_foundation}</p>
            <div className="prose prose-slate max-w-none">
              <p className="text-slate-700 leading-relaxed">
                {ai_descriptions?.mathematical_foundation || "Your mathematical comfort directly impacts physics success."}
              </p>
            </div>
          </div>
        </motion.section>

        {/* Learning Orientation & Lab Readiness */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-teal-600 rounded-lg flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Learning Style</h3>
            </div>
            <p className="text-md font-medium text-green-600 mb-2">{analytics.learning_orientation}</p>
            <p className="text-sm text-slate-600">Primary: {learning_recommendations.primary_style}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center">
                <FlaskConical className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Lab Readiness</h3>
            </div>
            <p className="text-md font-medium text-cyan-600 mb-2">{analytics.lab_experimental_readiness}</p>
            <p className="text-sm text-slate-600">Experimental Score: {indices.experimental_score}/100</p>
          </motion.div>
        </div>

        {/* Career Awareness & Financial Reality */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Career Awareness</h3>
            </div>
            <p className="text-md font-medium text-indigo-600 mb-2">{analytics.career_awareness}</p>
            <p className="text-sm text-slate-600">Score: {indices.career_clarity}/100</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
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
        </div>

        {/* Career Clusters */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-8"
        >
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
                <Briefcase className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Your Top Career Paths</h2>
                <p className="text-slate-600 text-sm">Based on your physics profile</p>
              </div>
            </div>
            
            <div className="mb-6">
              <AnalyticsBarChart
                data={career_clusters_preview.map((c) => ({ name: c.name, value: c.fit_score }))}
                colors={["#10b981", "#3b82f6", "#8b5cf6", "#f59e0b", "#ef4444"]}
                height={300}
              />
            </div>

            <div className="grid gap-4">
              {career_clusters_preview.map((cluster, idx) => (
                <div
                  key={cluster.cluster_id}
                  className="p-4 bg-gradient-to-r from-slate-50 to-white rounded-xl border border-slate-200"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-bold text-slate-900">{cluster.name}</h4>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      cluster.band === 'high' ? 'bg-green-100 text-green-700' :
                      cluster.band === 'moderate' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {cluster.fit_score}% Fit
                    </span>
                  </div>
                  {ai_descriptions?.career_cluster_descriptions?.[cluster.cluster_id] && (
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {ai_descriptions.career_cluster_descriptions[cluster.cluster_id]}
                    </p>
                  )}
                </div>
              ))}
            </div>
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
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-purple-600 rounded-xl flex items-center justify-center">
                <Award className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Foundation Readiness</h2>
                <p className="text-slate-600 text-sm">{foundation_readiness.band}</p>
              </div>
            </div>
            
            <div className="mb-6">
              <GaugeChart
                value={foundation_readiness.score}
                max={100}
                label="Overall Readiness"
                color={foundation_readiness.score >= 70 ? '#10b981' : foundation_readiness.score >= 50 ? '#f59e0b' : '#ef4444'}
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-bold text-green-700 mb-3 flex items-center gap-2">
                  <span>✅</span> Your Strengths
                </h4>
                <ul className="space-y-2">
                  {foundation_readiness.strengths.map((strength, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-green-600 mt-1">•</span>
                      <span className="text-slate-700 text-sm">{strength}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h4 className="font-bold text-orange-700 mb-3 flex items-center gap-2">
                  <span>🎯</span> Priority Areas
                </h4>
                <ul className="space-y-2">
                  {foundation_readiness.priority_areas.map((area, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-orange-600 mt-1">•</span>
                      <span className="text-slate-700 text-sm">{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Learning Resources */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mb-8"
        >
          <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl shadow-lg p-6 text-white">
            <h3 className="text-2xl font-bold mb-4">📚 Recommended Resources</h3>
            <div className="grid gap-3">
              {learning_recommendations.resources.map((resource, idx) => (
                <div key={idx} className="bg-white/10 backdrop-blur-sm rounded-xl p-3">
                  <p className="font-medium">{resource}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Career Stimulation CTA */}
        {userId && analyticsData && (
          <CareerStimulationCTA
            userId={userId}
            year={academicYear as 1 | 2}
            analytics={transformY1Analytics(analyticsData.analytics, userId, 19)}
          />
        )}
      </div>
    </div>
  );
}

