"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Target,
  Sparkles,
  GraduationCap,
  TrendingUp,
  MapPin,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  BarChart3,
  Users,
  Briefcase,
  BookOpen,
} from "lucide-react";
import { CommerceAnalytics } from "@/lib/analytics/commerce-analytics";
import { CommerceAIDescriptions } from "@/lib/ai/commerceAILanguageLayer";
import { CommerceY2Analytics } from "@/lib/analytics/commerce-y2-analytics";
import { CommerceY2AIDescriptions, StructuredDescription } from "@/lib/ai/commerceY2AILanguageLayer";
import { CommerceY1Analytics } from "@/lib/analytics/commerce-y1-analytics";
import { CommerceY1AIDescriptions } from "@/lib/ai/commerceY1AILanguageLayer";
import {
  careerClusters,
  specialisationReadinessStates,
  mastersVsJobStates,
  geographicCategories,
  primaryRisks,
} from "@/lib/data/commerce-content";
import { AnalyticsRadarChart, AnalyticsBarChart, AnalyticsPieChart, GaugeChart, EnhancedProgressBar } from "@/components/charts";

// =====================================================
// STRUCTURED DESCRIPTION COMPONENT
// =====================================================

interface StructuredDescriptionDisplayProps {
  structured: StructuredDescription;
  textColor?: string;
  bulletColor?: string;
  compact?: boolean;
}

function StructuredDescriptionDisplay({
  structured,
  textColor = "text-slate-700",
  bulletColor = "text-slate-600",
  compact = false,
}: StructuredDescriptionDisplayProps) {
  const sections = [
    { key: 'what_this_means', label: 'What This Means', icon: '💡' },
    { key: 'who_typically_shows_this', label: 'Who Typically Shows This', icon: '👥' },
    { key: 'what_it_typically_indicates', label: 'What It Typically Indicates', icon: '📊' },
    { key: 'what_to_be_mindful_of', label: 'What to Be Mindful Of', icon: '⚠️' },
    { key: 'how_it_can_evolve', label: 'How It Can Evolve', icon: '🔄' },
  ] as const;

  return (
    <div className={compact ? "space-y-3" : "space-y-4"}>
      {sections.map((section, idx) => {
        const items = structured[section.key];
        if (!items || items.length === 0) return null;

        return (
          <motion.div
            key={section.key}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-4 border border-slate-200"
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="text-lg">{section.icon}</span>
              <h5 className="font-semibold text-slate-900 text-sm">{section.label}</h5>
            </div>
            <ul className="space-y-1.5">
              {items.map((item, itemIdx) => (
                <li key={itemIdx} className="flex items-start gap-2">
                  <span className={`${bulletColor} mt-1.5 text-xs`}>•</span>
                  <span className={`${textColor} text-sm leading-relaxed flex-1`}>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        );
      })}
    </div>
  );
}

export default function CommerceResultsPage() {
  const router = useRouter();
  const [analyticsData, setAnalyticsData] = useState<(CommerceAnalytics | CommerceY2Analytics | CommerceY1Analytics) & { 
    yearContext?: { year: number; emphasis: string };
    aiDescriptions?: CommerceAIDescriptions | CommerceY2AIDescriptions | CommerceY1AIDescriptions | null;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [academicYear, setAcademicYear] = useState<number | null>(null);

  useEffect(() => {
    const storedUserId = sessionStorage.getItem("career-simulation-user-id");
    const storedContext = sessionStorage.getItem("graduate-context");

    let userIdValue: string | null = null;
    let yearValue: number | null = null;

    if (storedUserId) {
      userIdValue = storedUserId;
    }

    if (storedContext) {
      try {
        const context = JSON.parse(storedContext);
        if (context.year) {
          yearValue = context.year;
        }
      } catch (e) {
        console.error("Failed to parse graduate context:", e);
      }
    }

    if (!userIdValue || !yearValue) {
      setError("Missing user ID or academic year. Please start from the beginning.");
      setLoading(false);
      return;
    }

    setUserId(userIdValue);
    setAcademicYear(yearValue);

    const fetchAnalytics = async () => {
      try {
        const response = await fetch(
          `/api/analytics/commerce?user_id=${userIdValue}&academic_year=${yearValue}`
        );

        if (!response.ok) {
          let errorMessage = "Failed to fetch analytics dashboard";
          try {
            const errorData = await response.json();
            errorMessage = errorData.error || errorMessage;
          } catch {
            errorMessage = response.statusText || errorMessage;
          }
          throw new Error(errorMessage);
        }

        const result = await response.json();
        if (result.success && result.data) {
          // Extract aiDescriptions from AIBlock structure
          const data = result.data;
          const aiBlock = data.ai;
          const aiDescriptions = aiBlock?.status === 'success' || aiBlock?.status === 'fallback' 
            ? aiBlock.data 
            : null;
          
          // Set analytics data with extracted aiDescriptions
          setAnalyticsData({
            ...data,
            aiDescriptions,
          });
        } else {
          throw new Error("Invalid response from analytics API");
        }
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Failed to load analytics dashboard";
        setError(errorMessage);
        if (process.env.NODE_ENV === 'development') {
          console.error("Failed to fetch analytics:", err);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-700 font-medium">Loading your analytics...</p>
        </div>
      </div>
    );
  }

  if (error || !analyticsData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertTriangle className="h-8 w-8 text-red-600" />
          </div>
          <p className="text-red-700 font-semibold mb-2">Error Loading Analytics</p>
          <p className="text-slate-600 mb-6">{error || "Failed to load analytics dashboard"}</p>
          <button
            onClick={() => router.push("/graduate-analytics/questions")}
            className="px-6 py-3 rounded-xl bg-emerald-500 text-white font-semibold hover:bg-emerald-600 transition shadow-lg"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const transitionBandColors = {
    low: "from-yellow-400 to-orange-500",
    moderate: "from-blue-400 to-cyan-500",
    high: "from-emerald-400 to-teal-500",
  };

  return (
    <ErrorBoundary>
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-emerald-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push("/graduate-analytics/questions")}
              className="flex items-center gap-2 text-slate-600 hover:text-emerald-600 transition font-medium"
            >
              <ArrowLeft className="h-5 w-5" />
              <span className="hidden sm:inline">Back</span>
            </button>
            <div className="text-center">
              <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                B.Com Year {academicYear || analyticsData?.yearContext?.year || 3} Analytics
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                {analyticsData?.yearContext?.year === 1 ? 'Orientation & Belonging Analytics' :
                 analyticsData?.yearContext?.year === 2 ? 'Decision Readiness & Commitment Analytics' :
                 'Transition, Positioning & Consequence Analytics'}
              </p>
            </div>
            <div className="w-20 sm:w-24"></div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Year 1: 5-Step Narrative Flow */}
        {analyticsData.yearContext?.year === 1 ? (
          <>
            {/* Step 1: Normalization */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-3xl shadow-xl border border-slate-200 p-6 sm:p-8"
            >
              <div className="text-center max-w-3xl mx-auto">
                <p className="text-lg sm:text-xl text-slate-700 italic leading-relaxed">
                  "Uncertainty is common in the first year of commerce."
                </p>
              </div>
            </motion.div>

            {/* Step 2: Orientation Snapshot */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-3xl shadow-2xl border border-emerald-100 p-8 sm:p-12"
            >
              <div className="text-center mb-8">
                <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                  Your Orientation Snapshot
                </h2>
                <p className="text-slate-600 text-lg">
                  Here's how commerce currently fits your thinking style.
                </p>
              </div>
              
              {(analyticsData.aiDescriptions as CommerceY1AIDescriptions)?.orientationSnapshot?.summary && (
                <p className="text-slate-600 max-w-2xl mx-auto text-lg mb-6 text-center">
                  {(analyticsData.aiDescriptions as CommerceY1AIDescriptions).orientationSnapshot.summary}
                </p>
              )}
              
              {/* Orientation Snapshot Bar Chart */}
              {(analyticsData as CommerceY1Analytics).orientation_snapshot && (
                <div className="mb-8">
                  <AnalyticsBarChart
                    data={[
                      {
                        name: 'Commercial Fit',
                        value: (analyticsData as CommerceY1Analytics).orientation_snapshot.commercial_fit === 'very_high' ? 1.0 :
                               (analyticsData as CommerceY1Analytics).orientation_snapshot.commercial_fit === 'high' ? 0.8 :
                               (analyticsData as CommerceY1Analytics).orientation_snapshot.commercial_fit === 'moderate' ? 0.6 :
                               (analyticsData as CommerceY1Analytics).orientation_snapshot.commercial_fit === 'low' ? 0.4 : 0.2,
                      },
                      {
                        name: 'Awareness Level',
                        value: (analyticsData as CommerceY1Analytics).orientation_snapshot.awareness_level === 'very_high' ? 1.0 :
                               (analyticsData as CommerceY1Analytics).orientation_snapshot.awareness_level === 'high' ? 0.8 :
                               (analyticsData as CommerceY1Analytics).orientation_snapshot.awareness_level === 'moderate' ? 0.6 :
                               (analyticsData as CommerceY1Analytics).orientation_snapshot.awareness_level === 'low' ? 0.4 : 0.2,
                      },
                      {
                        name: 'Energy Pattern',
                        value: (analyticsData as CommerceY1Analytics).orientation_snapshot.energy_pattern === 'sustainable' ? 0.9 :
                               (analyticsData as CommerceY1Analytics).orientation_snapshot.energy_pattern === 'moderate' ? 0.6 : 0.3,
                      },
                      {
                        name: 'Confidence Pattern',
                        value: (analyticsData as CommerceY1Analytics).orientation_snapshot.confidence_pattern === 'stable' ? 0.9 :
                               (analyticsData as CommerceY1Analytics).orientation_snapshot.confidence_pattern === 'moderate' ? 0.6 : 0.4,
                      },
                    ]}
                    height={250}
                    colors={["#10b981"]}
                  />
                </div>
              )}
              
              {/* Confidence Score Gauge */}
              {typeof (analyticsData as CommerceY1Analytics).confidence_score === 'number' && (
                <div className="mb-8 flex justify-center">
                  <div className="w-full max-w-xs">
                    <GaugeChart
                      value={(analyticsData as CommerceY1Analytics).confidence_score}
                      height={200}
                      label="Confidence Score"
                      color="#10b981"
                    />
                  </div>
                </div>
              )}
              
              {(analyticsData.aiDescriptions as CommerceY1AIDescriptions)?.orientationSnapshot?.structured && (
                <div className="max-w-4xl mx-auto mt-6 space-y-4">
                  <StructuredDescriptionDisplay
                    structured={(analyticsData.aiDescriptions as CommerceY1AIDescriptions).orientationSnapshot.structured}
                  />
                </div>
              )}
            </motion.div>

            {/* Step 3: Strength Signal */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-3xl shadow-xl border border-emerald-200 p-6 sm:p-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <CheckCircle2 className="h-6 w-6 text-emerald-600" />
                <h3 className="text-xl font-bold text-slate-900">This is working in your favor</h3>
              </div>
              <p className="text-slate-700">
                Your profile shows strengths in certain areas. These patterns typically support growth and clarity.
              </p>
            </motion.div>

            {/* Step 4: Tension Signal (Key Tension) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-3xl shadow-xl border border-orange-200 p-6 sm:p-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <AlertTriangle className="h-6 w-6 text-orange-600" />
                <h3 className="text-xl font-bold text-slate-900">This is what's holding you back right now</h3>
              </div>
              <p className="text-slate-700 text-lg italic">
                {(analyticsData as CommerceY1Analytics).key_tension}
              </p>
            </motion.div>

          </>
        ) : (
          /* Year 2 & 3: Hero with Readiness Score */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative overflow-hidden bg-white rounded-3xl shadow-2xl border border-emerald-100"
          >
            {/* Background gradient */}
            <div className={`absolute inset-0 bg-gradient-to-br ${transitionBandColors[analyticsData.yearContext?.year === 2 ? (analyticsData as CommerceY2Analytics).decision_readiness_band : (analyticsData as CommerceAnalytics).transition_readiness_band]} opacity-10`}></div>
          
          <div className="relative p-8 sm:p-12">
            <div className="text-center">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 mb-6 shadow-lg"
              >
                <Target className="h-10 w-10 text-white" />
              </motion.div>
              
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                {analyticsData.yearContext?.year === 2 ? 'Your Decision Readiness' : 'Your Transition Readiness'}
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                {/* Gauge Chart */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3, type: "spring", stiffness: 150 }}
                  className="flex justify-center"
                >
                  {analyticsData.yearContext?.year === 2 ? (
                    <GaugeChart
                      value={(analyticsData as CommerceY2Analytics).decision_readiness_score / 100}
                      height={250}
                      label={`${(analyticsData as CommerceY2Analytics).decision_readiness_band} Readiness`}
                      color="#10b981"
                    />
                  ) : (
                    <GaugeChart
                      value={(analyticsData as CommerceAnalytics).transition_readiness_score / 100}
                      height={250}
                      label={`${(analyticsData as CommerceAnalytics).transition_readiness_band} Readiness`}
                      color="#10b981"
                    />
                  )}
                </motion.div>
                
                {/* Text Display (for mobile) */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-center md:text-left"
                >
                  {analyticsData.yearContext?.year === 2 ? (
                    <>
                      <div className={`text-5xl sm:text-6xl font-black bg-gradient-to-r ${transitionBandColors[(analyticsData as CommerceY2Analytics).decision_readiness_band]} bg-clip-text text-transparent mb-2`}>
                        {(analyticsData as CommerceY2Analytics).decision_readiness_score}%
                      </div>
                      <div className="text-xl sm:text-2xl font-bold text-slate-700 capitalize">
                        {(analyticsData as CommerceY2Analytics).decision_readiness_band} Readiness
                      </div>
                    </>
                  ) : (
                    <>
                      <div className={`text-5xl sm:text-6xl font-black bg-gradient-to-r ${transitionBandColors[(analyticsData as CommerceAnalytics).transition_readiness_band]} bg-clip-text text-transparent mb-2`}>
                        {(analyticsData as CommerceAnalytics).transition_readiness_score}%
                      </div>
                      <div className="text-xl sm:text-2xl font-bold text-slate-700 capitalize">
                        {(analyticsData as CommerceAnalytics).transition_readiness_band} Readiness
                      </div>
                    </>
                  )}
                </motion.div>
              </div>
              
              {analyticsData.yearContext?.year === 2 ? (
                <>
                  {(analyticsData.aiDescriptions as CommerceY2AIDescriptions)?.decisionReadiness?.summary && (
                    <p className="text-slate-600 max-w-2xl mx-auto text-lg mb-6">
                      {(analyticsData.aiDescriptions as CommerceY2AIDescriptions).decisionReadiness.summary}
                    </p>
                  )}
                  {(analyticsData.aiDescriptions as CommerceY2AIDescriptions)?.decisionReadiness?.structured && (
                    <div className="max-w-4xl mx-auto mt-6 space-y-4">
                      <StructuredDescriptionDisplay
                        structured={(analyticsData.aiDescriptions as CommerceY2AIDescriptions).decisionReadiness.structured}
                      />
                    </div>
                  )}
                </>
              ) : (
                <>
                  {(analyticsData.aiDescriptions as CommerceAIDescriptions)?.transitionReadiness?.summary && (
                    <p className="text-slate-600 max-w-2xl mx-auto text-lg mb-6">
                      {(analyticsData.aiDescriptions as CommerceAIDescriptions).transitionReadiness.summary}
                    </p>
                  )}
                  {(analyticsData.aiDescriptions as CommerceAIDescriptions)?.transitionReadiness?.structured && (
                    <div className="max-w-4xl mx-auto mt-6 space-y-4">
                      <StructuredDescriptionDisplay
                        structured={(analyticsData.aiDescriptions as CommerceAIDescriptions).transitionReadiness.structured}
                      />
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </motion.div>
        )}

        {/* Core Indices - Radar Chart + Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-3xl shadow-xl border border-slate-200 p-6 sm:p-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white">
              <BarChart3 className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-slate-900">Core Indices</h3>
              <p className="text-sm text-slate-600">Your key transition indicators</p>
            </div>
          </div>

          {/* Radar Chart for Core Indices */}
          {analyticsData.indices && Object.keys(analyticsData.indices).length > 0 && (
            <div className="mb-8">
              <AnalyticsRadarChart
                data={Object.entries(analyticsData.indices).map(([key, value]) => ({
                  subject: key.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase()),
                  name: key.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase()),
                  value: typeof value === 'number' ? value : 0,
                }))}
                height={350}
                colors={{ fill: '#10b981', stroke: '#059669' }}
              />
            </div>
          )}

          {/* Enhanced Progress Bars Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.entries(analyticsData.indices).map(([key, value], idx) => {
              const label = key
                .replace(/_/g, " ")
                .replace(/\b\w/g, (l) => l.toUpperCase());
              
              // Determine color based on value
              let color = '#10b981'; // emerald-500
              if (value < 0.4) color = '#ef4444'; // red-500
              else if (value < 0.7) color = '#f59e0b'; // amber-500
              
              return (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + idx * 0.05 }}
                  className="p-4 bg-gradient-to-br from-slate-50 to-white rounded-xl border border-slate-200 hover:shadow-md transition"
                >
                  <EnhancedProgressBar
                    value={value}
                    label={label}
                    color={color}
                    height={10}
                  />
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Career Clusters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-3xl shadow-xl border border-slate-200 p-6 sm:p-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white">
              <Sparkles className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-slate-900">Your Career Clusters</h3>
              <p className="text-sm text-slate-600">Career paths aligned with your profile (not ranked)</p>
            </div>
          </div>

          {/* Career Clusters Bar Chart */}
          {analyticsData.career_clusters && analyticsData.career_clusters.length > 0 && (
            <div className="mb-8">
              <AnalyticsBarChart
                data={analyticsData.career_clusters
                  .filter(cluster => cluster && typeof cluster.score === 'number')
                  .map(cluster => {
                    const clusterInfo = careerClusters.find(c => c.id === cluster.cluster_id);
                    return {
                      name: clusterInfo?.name || cluster.cluster_id,
                      value: cluster.score || 0,
                      label: clusterInfo?.name || cluster.cluster_id,
                    };
                  })}
                height={300}
                colors={["#8b5cf6"]}
              />
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {analyticsData.top_clusters.map((clusterId, idx) => {
              const cluster = careerClusters.find((c) => c.id === clusterId);
              if (!cluster) return null;
              
              // Use AI description (required)
              const aiCluster = analyticsData.yearContext?.year === 1
                ? (analyticsData.aiDescriptions as CommerceY1AIDescriptions)?.careerClusters?.find(c => c.cluster_id === clusterId)
                : analyticsData.yearContext?.year === 2
                ? (analyticsData.aiDescriptions as CommerceY2AIDescriptions)?.careerClusters?.find(c => c.cluster_id === clusterId)
                : (analyticsData.aiDescriptions as CommerceAIDescriptions)?.careerClusters?.find(c => c.cluster_id === clusterId);
              
              // Year 1, 2, and 3 all use structured format
              const isYear1 = analyticsData.yearContext?.year === 1;
              const isYear2 = analyticsData.yearContext?.year === 2;
              const structured = aiCluster ? (aiCluster as any).structured : null;
              const typicalRoles = !isYear1 && !isYear2 && aiCluster ? (aiCluster as any).typical_roles : [];
              
              return (
                <motion.div
                  key={clusterId}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + idx * 0.1 }}
                  className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${cluster.gradient} text-white shadow-xl hover:shadow-2xl transition-all transform hover:scale-[1.02]`}
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                  <div className="relative p-6">
                    <div className="text-5xl mb-4">{cluster.icon}</div>
                    <h4 className="text-2xl font-bold mb-3">{cluster.name}</h4>
                    
                    {/* Both Year 2 and Year 3 use structured format */}
                    {structured ? (
                      <div className="mb-4">
                        <StructuredDescriptionDisplay
                          structured={structured}
                          textColor="text-white/90"
                          bulletColor="text-white/70"
                          compact={true}
                        />
                      </div>
                    ) : (
                      <p className="text-white/90 mb-4 leading-relaxed">Description loading...</p>
                    )}
                    
                    {/* Year 3: Show typical roles */}
                    {!isYear1 && !isYear2 && typicalRoles.length > 0 && (
                      <div className="mb-4 pt-4 border-t border-white/20">
                        <p className="text-xs font-semibold uppercase tracking-wide text-white/80 mb-2">
                          Typical Roles
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {typicalRoles.map((role: string, roleIdx: number) => (
                            <span key={roleIdx} className="px-3 py-1 bg-white/20 rounded-full text-xs text-white/90">
                              {role}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    <div className="space-y-3 pt-4 border-t border-white/20">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-white/80 mb-1">
                          Who Fits
                        </p>
                        <p className="text-sm text-white/90">{cluster.whoFits}</p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-white/80 mb-1">
                          Common Trade-off
                        </p>
                        <p className="text-sm text-white/90">{cluster.commonTradeoff}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Specialisation & Masters vs Job - Side by Side (Year 3 only) */}
        {analyticsData.yearContext?.year === 3 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Specialisation Readiness */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-3xl shadow-xl border border-slate-200 p-6 sm:p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">Specialisation Timing</h3>
                <p className="text-xs text-slate-600">When to consider specialisation</p>
              </div>
            </div>
            
            {/* Specialisation Readiness Pie Chart */}
            {(analyticsData as CommerceAnalytics).specialisation_readiness && (
              <div className="mb-6">
                <AnalyticsPieChart
                  data={[
                    {
                      name: 'Ready Now',
                      value: (analyticsData as CommerceAnalytics).specialisation_readiness === 'ready_now' ? 1 : 0,
                      color: '#10b981',
                    },
                    {
                      name: 'Generalist First',
                      value: (analyticsData as CommerceAnalytics).specialisation_readiness === 'generalist_first' ? 1 : 0,
                      color: '#3b82f6',
                    },
                    {
                      name: 'Avoid For Now',
                      value: (analyticsData as CommerceAnalytics).specialisation_readiness === 'avoid_for_now' ? 1 : 0,
                      color: '#ef4444',
                    },
                  ].filter(item => item.value > 0)}
                  height={200}
                  showLegend={false}
                  innerRadius={60}
                  outerRadius={90}
                />
              </div>
            )}
            {(() => {
              const state = specialisationReadinessStates.find(
                (s) => s.id === (analyticsData as CommerceAnalytics).specialisation_readiness
              );
              if (!state) return null;
              
              // Use AI description (required)
              const aiDescription = (analyticsData.aiDescriptions as CommerceAIDescriptions)?.specialisationReadiness;
              const explanation = aiDescription?.explanation || 'Loading explanation...';
              const context = aiDescription?.context;
              
              return (
                <div className={`p-6 rounded-2xl bg-gradient-to-br ${state.color} text-white`}>
                  <h4 className="text-xl font-bold mb-3">{state.label}</h4>
                  <p className="text-white/90 leading-relaxed mb-3">{explanation}</p>
                  {context && (
                    <p className="text-white/80 text-sm italic leading-relaxed">{context}</p>
                  )}
                </div>
              );
            })()}
          </motion.div>

          {/* Masters vs Job */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-3xl shadow-xl border border-slate-200 p-6 sm:p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-r from-rose-500 to-pink-500 text-white">
                <TrendingUp className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">Masters vs Job</h3>
                <p className="text-xs text-slate-600">Pattern-based insight</p>
              </div>
            </div>
            
            {/* Masters vs Job Pie Chart */}
            {(analyticsData as CommerceAnalytics).masters_vs_job && (
              <div className="mb-6">
                <AnalyticsPieChart
                  data={[
                    {
                      name: 'Masters Accelerator',
                      value: (analyticsData as CommerceAnalytics).masters_vs_job === 'masters_accelerator' ? 1 : 0,
                      color: '#10b981',
                    },
                    {
                      name: 'Masters Escape Risk',
                      value: (analyticsData as CommerceAnalytics).masters_vs_job === 'masters_escape_risk' ? 1 : 0,
                      color: '#ef4444',
                    },
                    {
                      name: 'Job First, Masters Later',
                      value: (analyticsData as CommerceAnalytics).masters_vs_job === 'job_first_masters_later' ? 1 : 0,
                      color: '#3b82f6',
                    },
                    {
                      name: 'Job Only Optimal',
                      value: (analyticsData as CommerceAnalytics).masters_vs_job === 'job_only_optimal' ? 1 : 0,
                      color: '#8b5cf6',
                    },
                  ].filter(item => item.value > 0)}
                  height={200}
                  showLegend={false}
                  innerRadius={60}
                  outerRadius={90}
                />
              </div>
            )}
            {(() => {
              const state = mastersVsJobStates.find((s) => s.id === (analyticsData as CommerceAnalytics).masters_vs_job);
              if (!state) return null;
              
              // Use AI description (required)
              const aiDescription = (analyticsData.aiDescriptions as CommerceAIDescriptions)?.mastersVsJob;
              const explanation = aiDescription?.explanation || 'Loading explanation...';
              const context = aiDescription?.context;
              
              return (
                <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-50 to-white border-2 border-slate-200">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-4xl">{state.icon}</span>
                    <h4 className="text-xl font-bold text-slate-900">{state.label}</h4>
                  </div>
                  <p className="text-slate-700 mb-4 leading-relaxed">{explanation}</p>
                  {context && (
                    <p className="text-slate-600 text-sm italic mb-4 leading-relaxed">{context}</p>
                  )}
                  {state.warning && (
                    <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
                      <p className="text-sm text-yellow-800 font-medium">{state.warning}</p>
                    </div>
                  )}
                </div>
              );
            })()}
          </motion.div>
        </div>
        )}

        {/* Geographic Leverage & Primary Risk/Insight - Side by Side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Geographic Leverage (Year 3 only) */}
          {analyticsData.yearContext?.year === 3 && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white rounded-3xl shadow-xl border border-slate-200 p-6 sm:p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white">
                <MapPin className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">Geographic Leverage</h3>
                <p className="text-xs text-slate-600">Best compounding environment</p>
              </div>
            </div>
            {(() => {
              const category = geographicCategories.find(
                (c) => c.id === (analyticsData as CommerceAnalytics).geographic_leverage
              );
              if (!category) return null;
              
              // Use AI description (required)
              const aiDescription = (analyticsData.aiDescriptions as CommerceAIDescriptions)?.geographicLeverage;
              const explanation = aiDescription?.explanation || 'Loading explanation...';
              const cityExamples = aiDescription?.city_examples || [];
              
              return (
                <div className="p-6 rounded-2xl bg-gradient-to-br from-cyan-50 to-blue-50 border-2 border-cyan-200">
                  <h4 className="text-xl font-bold text-slate-900 mb-3">{category.label}</h4>
                  <p className="text-slate-700 mb-4 leading-relaxed">{explanation}</p>
                  {cityExamples.length > 0 && (
                    <div className="pt-4 border-t border-cyan-200">
                      <p className="text-sm font-semibold text-slate-600 mb-2">Examples:</p>
                      <div className="flex flex-wrap gap-2">
                        {cityExamples.map((example, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 bg-cyan-100 text-cyan-800 rounded-full text-sm font-medium"
                          >
                            {example}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })()}
          </motion.div>
          )}

          {/* Primary Risk (Year 3) or Primary Insight (Year 2) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white rounded-3xl shadow-xl border border-slate-200 p-6 sm:p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 text-white">
                <AlertTriangle className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">
                  {analyticsData.yearContext?.year === 1 ? 'Primary Insight' :
                   analyticsData.yearContext?.year === 2 ? 'Primary Insight' : 'Primary Risk'}
                </h3>
                <p className="text-xs text-slate-600">
                  {analyticsData.yearContext?.year === 1 ? 'Orientation pattern' :
                   analyticsData.yearContext?.year === 2 ? 'Decision pattern' : 'Next 12-18 months'}
                </p>
              </div>
            </div>
            {analyticsData.yearContext?.year === 1 ? (
              (() => {
                const insight = (analyticsData as CommerceY1Analytics).primary_insight;
                const aiDescription = (analyticsData.aiDescriptions as CommerceY1AIDescriptions)?.primaryInsight;
                const label = aiDescription?.label || insight.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
                
                return (
                  <div className="p-6 rounded-2xl bg-gradient-to-br from-orange-500 to-red-500 text-white">
                    <div className="flex items-center gap-3 mb-4">
                      <AlertTriangle className="h-6 w-6" />
                      <h4 className="text-xl font-bold">{label}</h4>
                    </div>
                    {aiDescription?.structured && (
                      <StructuredDescriptionDisplay
                        structured={aiDescription.structured}
                        textColor="text-white/90"
                        bulletColor="text-white/80"
                      />
                    )}
                  </div>
                );
              })()
            ) : analyticsData.yearContext?.year === 2 ? (
              (() => {
                const insight = (analyticsData as CommerceY2Analytics).primary_insight;
                const aiDescription = (analyticsData.aiDescriptions as CommerceY2AIDescriptions)?.primaryInsight;
                const label = aiDescription?.label || insight.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
                
                return (
                  <div className="p-6 rounded-2xl bg-gradient-to-br from-orange-500 to-red-500 text-white">
                    <div className="flex items-center gap-3 mb-4">
                      <AlertTriangle className="h-6 w-6" />
                      <h4 className="text-xl font-bold">{label}</h4>
                    </div>
                    {aiDescription?.structured && (
                      <StructuredDescriptionDisplay
                        structured={aiDescription.structured}
                        textColor="text-white/90"
                        bulletColor="text-white/80"
                      />
                    )}
                  </div>
                );
              })()
            ) : (
              (() => {
                const risk = primaryRisks.find((r) => r.id === (analyticsData as CommerceAnalytics).primary_risk);
                if (!risk) return null;
                
                const aiDescription = (analyticsData.aiDescriptions as CommerceAIDescriptions)?.primaryRisk;
                const explanation = aiDescription?.explanation || 'Loading explanation...';
                const structured = aiDescription?.structured;
                const mitigationContext = aiDescription?.mitigation_context;
                
                return (
                  <div className={`p-6 rounded-2xl bg-gradient-to-br ${risk.color} text-white`}>
                    <div className="flex items-center gap-3 mb-4">
                      <AlertTriangle className="h-6 w-6" />
                      <h4 className="text-xl font-bold">{risk.label}</h4>
                    </div>
                    <p className="text-white/90 leading-relaxed mb-4">{explanation}</p>
                    {structured && (
                      <div className="mb-4">
                        <StructuredDescriptionDisplay
                          structured={structured}
                          textColor="text-white/90"
                          bulletColor="text-white/70"
                          compact={true}
                        />
                      </div>
                    )}
                    {mitigationContext && (
                      <div className="pt-3 border-t border-white/20">
                        <p className="text-white/80 text-sm italic leading-relaxed">{mitigationContext}</p>
                      </div>
                    )}
                  </div>
                );
              })()
            )}
          </motion.div>
        </div>

        {/* Resource Searches (if available) */}
        {((analyticsData.yearContext?.year === 1 && 
           (analyticsData.aiDescriptions as CommerceY1AIDescriptions)?.resourceSearches?.length > 0) ||
          (analyticsData.yearContext?.year === 2 && 
           (analyticsData.aiDescriptions as CommerceY2AIDescriptions)?.resourceSearches?.length > 0) ||
          (analyticsData.yearContext?.year === 3 && 
           ((analyticsData.aiDescriptions as CommerceAIDescriptions)?.resourceSearches?.career_clusters?.length ?? 0) > 0)) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="bg-white rounded-3xl shadow-xl border border-slate-200 p-6 sm:p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-r from-violet-500 to-purple-500 text-white">
                <BookOpen className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-slate-900">Learning Resources</h3>
                <p className="text-sm text-slate-600">Resources commonly used for your career clusters</p>
              </div>
            </div>

            <div className="space-y-6">
              {analyticsData.yearContext?.year === 1 ? (
                // Year 1: Simple resource searches array
                (analyticsData.aiDescriptions as CommerceY1AIDescriptions)?.resourceSearches?.map((search, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8 + idx * 0.1 }}
                    className="p-6 bg-gradient-to-br from-slate-50 to-white rounded-2xl border border-slate-200"
                  >
                    <h4 className="text-lg font-bold text-slate-900 mb-2">{search.query}</h4>
                    <p className="text-slate-600 text-sm">{search.description}</p>
                  </motion.div>
                ))
              ) : analyticsData.yearContext?.year === 2 ? (
                // Year 2: Simple resource searches array
                (analyticsData.aiDescriptions as CommerceY2AIDescriptions)?.resourceSearches?.map((search, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8 + idx * 0.1 }}
                    className="p-6 bg-gradient-to-br from-slate-50 to-white rounded-2xl border border-slate-200"
                  >
                    <h4 className="text-lg font-bold text-slate-900 mb-2">{search.query}</h4>
                    <p className="text-slate-600 text-sm">{search.description}</p>
                  </motion.div>
                ))
              ) : (
                // Year 3: Career cluster-based resource searches
                (analyticsData.aiDescriptions as CommerceAIDescriptions)?.resourceSearches?.career_clusters?.map((cluster, idx) => {
                const clusterInfo = careerClusters.find(c => c.id === cluster.cluster_id);
                if (!cluster.resources || cluster.resources.length === 0) return null;
                
                return (
                  <motion.div
                    key={cluster.cluster_id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8 + idx * 0.1 }}
                    className="p-6 bg-gradient-to-br from-slate-50 to-white rounded-2xl border border-slate-200"
                  >
                    <h4 className="text-xl font-bold text-slate-900 mb-4">
                      {clusterInfo?.name || cluster.cluster_id}
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {cluster.resources.map((resource, resIdx) => (
                        <div
                          key={resIdx}
                          className="p-4 bg-white rounded-xl border border-slate-200 hover:shadow-md transition"
                        >
                          <div className="flex items-start gap-3">
                            <div className={`p-2 rounded-lg ${
                              resource.type === 'course' ? 'bg-blue-100 text-blue-600' :
                              resource.type === 'certification' ? 'bg-green-100 text-green-600' :
                              resource.type === 'skill' ? 'bg-purple-100 text-purple-600' :
                              'bg-orange-100 text-orange-600'
                            }`}>
                              {resource.type === 'course' && <BookOpen className="h-4 w-4" />}
                              {resource.type === 'certification' && <CheckCircle2 className="h-4 w-4" />}
                              {resource.type === 'skill' && <Sparkles className="h-4 w-4" />}
                              {resource.type === 'network' && <Users className="h-4 w-4" />}
                            </div>
                            <div className="flex-1">
                              <h5 className="font-semibold text-slate-900 mb-1">{resource.title}</h5>
                              <p className="text-sm text-slate-600 mb-2">{resource.description}</p>
                              <p className="text-xs text-slate-500 italic">{resource.relevance}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                );
              }))}
            </div>
          </motion.div>
        )}

        {/* Disclaimer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-6"
        >
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-blue-100">
              <BookOpen className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <h4 className="font-semibold text-blue-900 mb-2">Important Note</h4>
              <p className="text-sm text-blue-800 leading-relaxed">
                This analysis reflects patterns commonly seen during the transition phase of undergraduate commerce,
                when students move from education to real-world positioning. It is designed to increase clarity, not
                predict outcomes. All insights are pattern-based and descriptive—no recommendations or career advice
                are provided.
              </p>
            </div>
          </div>
        </motion.div>

        {/* CTA: Explore Career Paths */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 rounded-3xl shadow-2xl p-8 sm:p-12 text-center overflow-hidden relative"
        >
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width=%2260%22%20height=%2260%22%20viewBox=%220%200%2060%2060%22%20xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg%20fill=%22none%22%20fill-rule=%22evenodd%22%3E%3Cg%20fill=%22%23ffffff%22%20fill-opacity=%220.05%22%3E%3Cpath%20d=%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-20"></div>
          
          <div className="relative z-10">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm mb-6"
            >
              <Sparkles className="h-8 w-8 text-white" />
            </motion.div>
            
            <h3 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to Explore Career Paths?
            </h3>
            <p className="text-emerald-50 text-lg mb-8 max-w-2xl mx-auto">
              Discover detailed career progression paths aligned with your profile. These are categories, not
              rankings—explore possibilities that match your transition readiness.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                const userId = sessionStorage.getItem("career-simulation-user-id") || new URLSearchParams(window.location.search).get('user_id');
                const year = analyticsData?.yearContext?.year || 3;
                if (year === 3 && userId) {
                  router.push(`/graduate-analytics/commerce-y3/path-stimulation?user_id=${userId}`);
                } else if (year === 2 && userId) {
                  router.push(`/graduate-analytics/commerce-y2/path-stimulation?user_id=${userId}`);
                } else if (year === 1 && userId) {
                  router.push(`/graduate-analytics/commerce-y1/path-stimulation?user_id=${userId}`);
                } else {
                  router.push("/graduate-analytics/simulation/select");
                }
              }}
              className="inline-flex items-center gap-3 px-8 py-4 bg-white text-emerald-600 font-bold rounded-xl hover:bg-emerald-50 transition-all shadow-2xl hover:shadow-3xl text-lg"
            >
              {(analyticsData?.yearContext?.year === 3 || analyticsData?.yearContext?.year === 2 || analyticsData?.yearContext?.year === 1) ? 'Explore Personalized Career Paths' : 'Explore Next-Step Paths'}
              <ArrowRight className="h-6 w-6" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
    </ErrorBoundary>
  );
}

