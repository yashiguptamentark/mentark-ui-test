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
  Lightbulb,
  Compass,
  Rocket,
  Heart,
  Zap,
  FileText,
  Globe,
  Wifi,
  Camera,
  Mic,
  PenTool,
} from "lucide-react";
import { JMCY3Analytics } from "@/lib/analytics/jmc-y3-analytics";
import { JMCY2Analytics } from "@/lib/analytics/jmc-y2-analytics";
import { JMCY1Analytics } from "@/lib/analytics/jmc-y1-analytics";
import { JMCY3AIDescriptions } from "@/lib/ai/jmcY3AILanguageLayer";
import { StructuredDescription } from "@/lib/ai/bbaY2AILanguageLayer";
import { JMCY2AIDescriptions } from "@/lib/ai/jmcY2AILanguageLayer";
import { JMCY1AIDescriptions } from "@/lib/ai/jmcY1AILanguageLayer";
import { getEligibleJMCStimulationPaths, getEligibleJMCY2StimulationPaths } from "@/lib/data/jmc-content";
import { JMC_Y1_SIMULATIONS, JMCY1CategoryId } from "@/lib/data/jmc-y1-content";
import { JMC_Y2_SIMULATIONS, JMCY2CategoryId } from "@/lib/data/jmc-y2-content";
import { JMC_Y3_SIMULATIONS, JMCY3CategoryId } from "@/lib/data/jmc-y3-content";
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

export default function JMCResultsPage() {
  const router = useRouter();
  const [analyticsData, setAnalyticsData] = useState<{
    analytics: JMCY3Analytics | JMCY2Analytics | JMCY1Analytics;
    ai: {
      status: 'success' | 'fallback' | 'error';
      data?: JMCY3AIDescriptions | JMCY2AIDescriptions | JMCY1AIDescriptions;
      provider?: string;
      error?: string;
    };
    stimulation_paths?: any[];
    metadata?: { academic_year: number };
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [academicYear, setAcademicYear] = useState<number>(3);

  useEffect(() => {
    const storedUserId = sessionStorage.getItem("career-simulation-user-id");
    const storedYear = sessionStorage.getItem("career-simulation-academic-year");
    const storedContext = sessionStorage.getItem("graduate-context");

    let userId: string | null = null;
    let year = 3;

    if (storedUserId) {
      userId = storedUserId;
      setUserId(userId);
    }

    if (storedYear) {
      year = parseInt(storedYear, 10);
      setAcademicYear(year);
    } else if (storedContext) {
      try {
        const context = JSON.parse(storedContext);
        if (context.year) {
          year = context.year;
          setAcademicYear(year);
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
          `/api/analytics/jmc?user_id=${userId}&academic_year=${year}`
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
        // API returns { success, analytics, ai (AIBlock), stimulation_paths, metadata }
        if (result.success && result.analytics && result.ai) {
          setAnalyticsData({
            analytics: result.analytics,
            ai: result.ai, // AIBlock structure
            stimulation_paths: result.stimulation_paths || [],
            metadata: result.metadata,
          });
        } else {
          throw new Error(result.error || "Invalid response structure from analytics API");
        }
        setLoading(false);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Failed to load analytics";
        setError(errorMessage);
        if (process.env.NODE_ENV === 'development') {
          console.error("Failed to fetch JMC analytics:", err);
        }
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading your media analytics...</p>
        </div>
      </div>
    );
  }

  if (error || !analyticsData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-lg p-8 max-w-md text-center">
          <AlertTriangle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-slate-900 mb-2">Error Loading Analytics</h2>
          <p className="text-slate-600 mb-6">{error || "Failed to load analytics data"}</p>
          <button
            onClick={() => router.push("/graduate-analytics/questions")}
            className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            Go Back to Questions
          </button>
        </div>
      </div>
    );
  }

  const { analytics, ai: aiBlock } = analyticsData;
  
  // Extract AI descriptions from AIBlock structure
  const aiDescriptions = (aiBlock?.status === 'success' || aiBlock?.status === 'fallback')
    ? aiBlock.data as (JMCY3AIDescriptions | JMCY2AIDescriptions | JMCY1AIDescriptions) | null
    : null;
  
  const year = analyticsData.metadata?.academic_year || academicYear;
  const isYear1 = year === 1;
  const isYear2 = year === 2;
  const isYear3 = year === 3;

  // Get eligible simulation paths (Year 1 doesn't have stimulation paths yet)
  const eligibleSimulationPaths = isYear1
    ? []
    : isYear2 
    ? getEligibleJMCY2StimulationPaths(analytics as JMCY2Analytics)
    : getEligibleJMCStimulationPaths(analytics as JMCY3Analytics);

  // Prepare chart data (Year 1, Year 2, or Year 3)
  const coreIndicesData = isYear1
    ? [
        { subject: 'Field/Desk', value: (analytics as JMCY1Analytics).indices.field_desk_orientation * 100 },
        { subject: 'Communication', value: (analytics as JMCY1Analytics).indices.communication_strength * 100 },
        { subject: 'Creative Exploration', value: (analytics as JMCY1Analytics).indices.creative_exploration * 100 },
        { subject: 'Resilience', value: (analytics as JMCY1Analytics).indices.resilience_awareness * 100 },
        { subject: 'Structure Need', value: (analytics as JMCY1Analytics).indices.structure_need * 100 },
        { subject: 'Interest Alignment', value: (analytics as JMCY1Analytics).indices.interest_alignment * 100 },
      ]
    : isYear2
    ? [
        { subject: 'Field/Desk', value: (analytics as JMCY2Analytics).indices.field_desk_orientation * 100 },
        { subject: 'Communication', value: (analytics as JMCY2Analytics).indices.communication_strength * 100 },
        { subject: 'Creative Patterns', value: (analytics as JMCY2Analytics).indices.creative_patterns * 100 },
        { subject: 'Resilience', value: (analytics as JMCY2Analytics).indices.resilience * 100 },
        { subject: 'Structure Need', value: (analytics as JMCY2Analytics).indices.structure_need * 100 },
        { subject: 'Values Alignment', value: (analytics as JMCY2Analytics).indices.values_alignment * 100 },
        { subject: 'Skill Readiness', value: (analytics as JMCY2Analytics).indices.skill_readiness * 100 },
      ]
    : [
        { subject: 'Field/Desk', value: (analytics as JMCY3Analytics).indices.field_desk_orientation * 100 },
        { subject: 'Communication', value: (analytics as JMCY3Analytics).indices.communication_strength * 100 },
        { subject: 'Creative Output', value: (analytics as JMCY3Analytics).indices.creative_sustainability * 100 },
        { subject: 'Resilience', value: (analytics as JMCY3Analytics).indices.resilience * 100 },
        { subject: 'Structure Need', value: (analytics as JMCY3Analytics).indices.structure_need * 100 },
        { subject: 'Values Alignment', value: (analytics as JMCY3Analytics).indices.values_alignment * 100 },
        { subject: 'Financial Urgency', value: (analytics as JMCY3Analytics).indices.financial_urgency * 100 },
        { subject: 'Niche Alignment', value: (analytics as JMCY3Analytics).indices.niche_alignment * 100 },
      ];

  // Year 1 doesn't have career_clusters. Use a structural guard for Y2/Y3.
  const careerClusters = ('career_clusters' in analytics ? (analytics as any).career_clusters : undefined) as
    | Array<{ name: string; fit_score: number; access_friction?: string; exploration_priority?: string }>
    | undefined;

  const careerClustersData = careerClusters
    ? careerClusters
        .sort((a, b) => b.fit_score - a.fit_score)
        .slice(0, 6)
        .map((cluster) => ({
          name: cluster.name,
          value: cluster.fit_score,
          accessFriction: isYear2 ? undefined : (cluster as any).access_friction,
          explorationPriority: isYear2 ? (cluster as any).exploration_priority : undefined,
        }))
    : [];

  const portfolioData = isYear1
    ? [
        { name: 'Foundation Readiness', value: (analytics as JMCY1Analytics).foundation_readiness.readiness_score },
      ]
    : isYear2
    ? [
        { name: 'Portfolio Development', value: (analytics as JMCY2Analytics).portfolio_development.score },
      ]
    : [
        { name: 'Portfolio Readiness', value: (analytics as JMCY3Analytics).portfolio_readiness.score },
      ];

  const industryExposureData = isYear2
    ? [
        { name: 'Exposure Level', value: (analytics as JMCY2Analytics).industry_exposure.exposure_level === 'active' ? 80 : (analytics as JMCY2Analytics).industry_exposure.exposure_level === 'moderate' ? 50 : 20 },
        { name: 'Experience Types', value: (analytics as JMCY2Analytics).industry_exposure.experience_types.length * 15 },
        { name: 'Understanding', value: (analytics as JMCY2Analytics).industry_exposure.understanding_level === 'clear' ? 80 : (analytics as JMCY2Analytics).industry_exposure.understanding_level === 'basic' ? 50 : (analytics as JMCY2Analytics).industry_exposure.understanding_level === 'confused' ? 30 : 10 },
      ]
    : [
        { name: 'Network Density', value: (analytics as JMCY3Analytics).access_reality.network_density === 'high' ? 80 : (analytics as JMCY3Analytics).access_reality.network_density === 'moderate' ? 50 : 20 },
        { name: 'Campus Leverage', value: (analytics as JMCY3Analytics).access_reality.campus_leverage === 'strong' ? 80 : (analytics as JMCY3Analytics).access_reality.campus_leverage === 'moderate' ? 50 : (analytics as JMCY3Analytics).access_reality.campus_leverage === 'weak' ? 30 : 10 },
        { name: 'Industry Exposure', value: (analytics as JMCY3Analytics).access_reality.industry_exposure === 'regular' ? 80 : (analytics as JMCY3Analytics).access_reality.industry_exposure === 'occasional' ? 50 : (analytics as JMCY3Analytics).access_reality.industry_exposure === 'rare' ? 30 : 10 },
        { name: 'Mentor Access', value: (analytics as JMCY3Analytics).access_reality.mentor_access === 'available' ? 80 : (analytics as JMCY3Analytics).access_reality.mentor_access === 'limited' ? 40 : 10 },
      ];

  const pathExplorationData = isYear2
    ? [
        { name: 'Exploration Readiness', value: (analytics as JMCY2Analytics).path_exploration.readiness_score },
        { name: 'Openness Level', value: (analytics as JMCY2Analytics).path_exploration.openness_level === 'high' ? 80 : (analytics as JMCY2Analytics).path_exploration.openness_level === 'moderate' ? 50 : 20 },
      ]
    : [];

  const technologyReadinessData = !isYear2
    ? [
        { name: 'Digital Tools', value: (analytics as JMCY3Analytics).technology_readiness.digital_tools_familiarity === 'strong' ? 80 : (analytics as JMCY3Analytics).technology_readiness.digital_tools_familiarity === 'moderate' ? 50 : 20 },
        { name: 'Learning Comfort', value: (analytics as JMCY3Analytics).technology_readiness.comfort_level === 'high' ? 80 : (analytics as JMCY3Analytics).technology_readiness.comfort_level === 'moderate' ? 50 : 20 },
      ]
    : [];

  return (
    <ErrorBoundary>
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => router.push("/graduate-analytics/questions")}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <ArrowLeft className="h-5 w-5 text-slate-600" />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">Journalism & Mass Communication</h1>
                <p className="text-sm text-slate-600">Year {year} Analytics Dashboard</p>
              </div>
            </div>
            {eligibleSimulationPaths.length > 0 && (
              <button
                onClick={() => router.push(`/graduate-analytics/simulation/select?branch=JMC&year=${year}`)}
                className="px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all flex items-center gap-2 shadow-lg"
              >
                <Compass className="h-4 w-4" />
                {isYear2 ? 'Explore Paths' : 'Explore Paths'}
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Overview Cards */}
        <div className={`grid grid-cols-1 md:grid-cols-2 ${isYear2 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'} gap-6 mb-8`}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white shadow-lg"
          >
            <div className="flex items-center justify-between mb-4">
              <FileText className="h-8 w-8" />
              <span className="text-2xl font-bold">
                {isYear2 
                  ? `${(analytics as JMCY2Analytics).portfolio_development.score}%`
                  : `${(analytics as JMCY3Analytics).portfolio_readiness.score}%`}
              </span>
            </div>
            <h3 className="font-semibold mb-1">{isYear2 ? 'Portfolio Development' : 'Portfolio Readiness'}</h3>
            <p className="text-sm text-purple-100">
              {isYear2
                ? (analytics as JMCY2Analytics).portfolio_development.band === 'ready_to_showcase' ? 'Ready to Showcase' : (analytics as JMCY2Analytics).portfolio_development.band === 'building' ? 'Building' : 'Starting'
                : (analytics as JMCY3Analytics).portfolio_readiness.band === 'ready' ? 'Ready' : (analytics as JMCY3Analytics).portfolio_readiness.band === 'building' ? 'Building' : 'Needs Focus'}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-gradient-to-br from-pink-500 to-pink-600 rounded-xl p-6 text-white shadow-lg"
          >
            <div className="flex items-center justify-between mb-4">
              <Users className="h-8 w-8" />
              <span className="text-2xl font-bold">
                {isYear2
                  ? (analytics as JMCY2Analytics).industry_exposure.exposure_level === 'active' ? 'Active' : (analytics as JMCY2Analytics).industry_exposure.exposure_level === 'moderate' ? 'Mod' : 'Exploring'
                  : (analytics as JMCY3Analytics).access_reality.network_density === 'high' ? 'High' : (analytics as JMCY3Analytics).access_reality.network_density === 'moderate' ? 'Mod' : 'Low'}
              </span>
            </div>
            <h3 className="font-semibold mb-1">{isYear2 ? 'Industry Exposure' : 'Network Access'}</h3>
            <p className="text-sm text-pink-100">{isYear2 ? 'Learning & Experience' : 'Industry Connections'}</p>
          </motion.div>

          {isYear2 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl p-6 text-white shadow-lg"
            >
              <div className="flex items-center justify-between mb-4">
                <Compass className="h-8 w-8" />
                <span className="text-2xl font-bold">
                  {(analytics as JMCY2Analytics).path_exploration.openness_level === 'high' ? 'High' : (analytics as JMCY2Analytics).path_exploration.openness_level === 'moderate' ? 'Mod' : 'Low'}
                </span>
              </div>
              <h3 className="font-semibold mb-1">Path Exploration</h3>
              <p className="text-sm text-indigo-100">Readiness to Explore</p>
            </motion.div>
          ) : (
            <>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl p-6 text-white shadow-lg"
              >
                <div className="flex items-center justify-between mb-4">
                  <MapPin className="h-8 w-8" />
                  <span className="text-2xl font-bold">
                    {(analytics as JMCY3Analytics).location_leverage.flexibility_level === 'high' ? 'High' : (analytics as JMCY3Analytics).location_leverage.flexibility_level === 'moderate' ? 'Mod' : 'Low'}
                  </span>
                </div>
                <h3 className="font-semibold mb-1">Location Flexibility</h3>
                <p className="text-sm text-indigo-100">{(analytics as JMCY3Analytics).location_leverage.recommended_cities.length} Cities</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg"
              >
                <div className="flex items-center justify-between mb-4">
                  <Wifi className="h-8 w-8" />
                  <span className="text-2xl font-bold">
                    {(analytics as JMCY3Analytics).technology_readiness.comfort_level === 'high' ? 'High' : (analytics as JMCY3Analytics).technology_readiness.comfort_level === 'moderate' ? 'Mod' : 'Low'}
                  </span>
                </div>
                <h3 className="font-semibold mb-1">Tech Readiness</h3>
                <p className="text-sm text-blue-100">Digital Tools</p>
              </motion.div>
            </>
          )}
        </div>

        {/* Core Indices Radar Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-lg p-6 mb-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <Target className="h-6 w-6 text-purple-600" />
            <h2 className="text-xl font-bold text-slate-900">Core Media Indices</h2>
          </div>
          <div className="h-96">
            <AnalyticsRadarChart data={coreIndicesData} />
          </div>
        </motion.div>

        {/* Primary Analytics Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Work Style / Work Style Discovery */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <Briefcase className="h-5 w-5 text-purple-600" />
              <h3 className="text-lg font-bold text-slate-900">
                {isYear2 ? 'Your Media Work Style Discovery' : 'Your Media Work Style'}
              </h3>
            </div>
            <p className="text-slate-700 mb-4">
              {isYear2 
                ? (analytics as JMCY2Analytics).work_style_discovery
                : (analytics as JMCY3Analytics).work_style}
            </p>
            {aiDescriptions && (
              <StructuredDescriptionDisplay 
                structured={isYear2 
                  ? (aiDescriptions as JMCY2AIDescriptions).workStyleDiscovery.structured
                  : (aiDescriptions as JMCY3AIDescriptions).workStyle.structured} 
                compact 
              />
            )}
          </motion.div>

          {/* Creative Rhythm / Creative Energy Patterns */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <Sparkles className="h-5 w-5 text-pink-600" />
              <h3 className="text-lg font-bold text-slate-900">
                {isYear2 ? 'Your Creative Energy Patterns' : 'Creative & Output Rhythm'}
              </h3>
            </div>
            <p className="text-slate-700 mb-4">
              {isYear2
                ? (analytics as JMCY2Analytics).creative_energy_patterns
                : (analytics as JMCY3Analytics).creative_rhythm}
            </p>
            {aiDescriptions && (
              <StructuredDescriptionDisplay 
                structured={isYear2
                  ? (aiDescriptions as JMCY2AIDescriptions).creativeEnergyPatterns.structured
                  : (aiDescriptions as JMCY3AIDescriptions).creativeRhythm.structured} 
                compact 
              />
            )}
          </motion.div>

          {/* Pressure Tolerance / Resilience Building Journey */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <Heart className="h-5 w-5 text-red-600" />
              <h3 className="text-lg font-bold text-slate-900">
                {isYear2 ? 'Your Resilience Building Journey' : 'Pressure & Visibility Tolerance'}
              </h3>
            </div>
            <p className="text-slate-700 mb-4">
              {isYear2
                ? (analytics as JMCY2Analytics).resilience_building_journey
                : (analytics as JMCY3Analytics).pressure_tolerance}
            </p>
            {aiDescriptions && (
              <StructuredDescriptionDisplay 
                structured={isYear2
                  ? (aiDescriptions as JMCY2AIDescriptions).resilienceBuildingJourney.structured
                  : (aiDescriptions as JMCY3AIDescriptions).pressureTolerance.structured} 
                compact 
              />
            )}
          </motion.div>

          {/* Structure Needs / Structure Direction Needs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <Compass className="h-5 w-5 text-indigo-600" />
              <h3 className="text-lg font-bold text-slate-900">Structure & Direction Needs</h3>
            </div>
            <p className="text-slate-700 mb-4">
              {isYear2
                ? (analytics as JMCY2Analytics).structure_direction_needs
                : (analytics as JMCY3Analytics).structure_needs}
            </p>
            {aiDescriptions && (
              <StructuredDescriptionDisplay 
                structured={isYear2
                  ? (aiDescriptions as JMCY2AIDescriptions).structureDirectionNeeds.structured
                  : (aiDescriptions as JMCY3AIDescriptions).structureNeeds.structured} 
                compact 
              />
            )}
          </motion.div>

          {/* Interest Value Alignment (Year 2) / Financial Reality (Year 3) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              {isYear2 ? (
                <Lightbulb className="h-5 w-5 text-amber-600" />
              ) : (
                <TrendingUp className="h-5 w-5 text-green-600" />
              )}
              <h3 className="text-lg font-bold text-slate-900">
                {isYear2 ? 'Your Interest & Value Alignment' : 'Financial Reality Lens'}
              </h3>
            </div>
            <p className="text-slate-700 mb-4">
              {isYear2
                ? (analytics as JMCY2Analytics).interest_value_alignment
                : (analytics as JMCY3Analytics).financial_reality}
            </p>
            {aiDescriptions && (
              <StructuredDescriptionDisplay 
                structured={isYear2
                  ? (aiDescriptions as JMCY2AIDescriptions).interestValueAlignment.structured
                  : (aiDescriptions as JMCY3AIDescriptions).financialReality.structured} 
                compact 
              />
            )}
          </motion.div>

          {/* Skill Building Readiness (Year 2 only) */}
          {isYear2 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <Rocket className="h-5 w-5 text-blue-600" />
                <h3 className="text-lg font-bold text-slate-900">Your Skill Building Readiness</h3>
              </div>
              <p className="text-slate-700 mb-4">{(analytics as JMCY2Analytics).skill_building_readiness}</p>
              {aiDescriptions && (
                <StructuredDescriptionDisplay 
                  structured={(aiDescriptions as JMCY2AIDescriptions).skillBuildingReadiness.structured} 
                  compact 
                />
              )}
            </motion.div>
          )}
        </div>

        {/* Enhanced Analytics Section */}
        <div className={`grid grid-cols-1 ${isYear2 ? 'lg:grid-cols-3' : 'lg:grid-cols-2'} gap-6 mb-8`}>
          {/* Portfolio Development / Portfolio Readiness */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <FileText className="h-5 w-5 text-purple-600" />
              <h3 className="text-lg font-bold text-slate-900">
                {isYear2 ? 'Portfolio Development' : 'Portfolio Readiness'}
              </h3>
            </div>
            <div className="mb-4">
              <GaugeChart 
                value={isYear2 
                  ? (analytics as JMCY2Analytics).portfolio_development.score
                  : (analytics as JMCY3Analytics).portfolio_readiness.score} 
                label={isYear2 ? "Development Score" : "Readiness Score"} 
              />
            </div>
            <div className="space-y-2">
              <p className="text-sm text-slate-600">
                <strong>Band:</strong> {isYear2
                  ? (analytics as JMCY2Analytics).portfolio_development.band === 'ready_to_showcase' ? 'Ready to Showcase' : (analytics as JMCY2Analytics).portfolio_development.band === 'building' ? 'Building' : 'Starting'
                  : (analytics as JMCY3Analytics).portfolio_readiness.band}
              </p>
              {isYear2 ? (
                <>
                  {(analytics as JMCY2Analytics).portfolio_development.current_state.length > 0 && (
                    <div>
                      <p className="text-sm font-semibold text-slate-900 mb-1">Current State:</p>
                      <ul className="text-sm text-slate-600 space-y-1">
                        {(analytics as JMCY2Analytics).portfolio_development.current_state.map((state, idx) => (
                          <li key={idx} className="flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4 text-purple-600" />
                            {state}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {(analytics as JMCY2Analytics).portfolio_development.priority_actions.length > 0 && (
                    <div>
                      <p className="text-sm font-semibold text-slate-900 mb-1">Priority Actions:</p>
                      <ul className="text-sm text-slate-600 space-y-1">
                        {(analytics as JMCY2Analytics).portfolio_development.priority_actions.map((action, idx) => (
                          <li key={idx} className="flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4 text-purple-600" />
                            {action}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </>
              ) : (
                <>
                  {(analytics as JMCY3Analytics).portfolio_readiness.priority_actions.length > 0 && (
                    <div>
                      <p className="text-sm font-semibold text-slate-900 mb-1">Priority Actions:</p>
                      <ul className="text-sm text-slate-600 space-y-1">
                        {(analytics as JMCY3Analytics).portfolio_readiness.priority_actions.map((action, idx) => (
                          <li key={idx} className="flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4 text-purple-600" />
                            {action}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </>
              )}
            </div>
            {aiDescriptions && (
              <div className="mt-4">
                <StructuredDescriptionDisplay 
                  structured={isYear2
                    ? (aiDescriptions as JMCY2AIDescriptions).portfolioDevelopment.structured
                    : (aiDescriptions as JMCY3AIDescriptions).portfolioReadiness.structured} 
                  compact 
                />
              </div>
            )}
          </motion.div>

          {/* Industry Exposure (Year 2) / Access Reality (Year 3) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <Users className="h-5 w-5 text-pink-600" />
              <h3 className="text-lg font-bold text-slate-900">
                {isYear2 ? 'Industry Exposure & Learning' : 'Access Reality'}
              </h3>
            </div>
            {isYear2 ? (
              <>
                <div className="mb-4 h-64">
                  <AnalyticsBarChart data={industryExposureData} />
                </div>
                <div className="space-y-2 text-sm">
                  <p><strong>Exposure Level:</strong> {(analytics as JMCY2Analytics).industry_exposure.exposure_level}</p>
                  <p><strong>Understanding:</strong> {(analytics as JMCY2Analytics).industry_exposure.understanding_level}</p>
                  {(analytics as JMCY2Analytics).industry_exposure.experience_types.length > 0 && (
                    <div>
                      <p className="text-sm font-semibold text-slate-900 mb-1">Experience Types:</p>
                      <div className="flex flex-wrap gap-2">
                        {(analytics as JMCY2Analytics).industry_exposure.experience_types.map((type, idx) => (
                          <span key={idx} className="px-2 py-1 bg-pink-100 text-pink-700 rounded text-xs">
                            {type}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                {aiDescriptions && (
                  <div className="mt-4">
                    <StructuredDescriptionDisplay 
                      structured={(aiDescriptions as JMCY2AIDescriptions).industryExposure.structured} 
                      compact 
                    />
                  </div>
                )}
              </>
            ) : (
              <>
                <div className="mb-4 h-64">
                  <AnalyticsBarChart data={industryExposureData} />
                </div>
                <div className="space-y-2 text-sm">
                  <p><strong>Network:</strong> {(analytics as JMCY3Analytics).access_reality.network_density}</p>
                  <p><strong>Campus Leverage:</strong> {(analytics as JMCY3Analytics).access_reality.campus_leverage}</p>
                  <p><strong>Industry Exposure:</strong> {(analytics as JMCY3Analytics).access_reality.industry_exposure}</p>
                  <p><strong>Mentor Access:</strong> {(analytics as JMCY3Analytics).access_reality.mentor_access}</p>
                </div>
                {aiDescriptions && (
                  <div className="mt-4">
                    <StructuredDescriptionDisplay 
                      structured={(aiDescriptions as JMCY3AIDescriptions).accessReality.structured} 
                      compact 
                    />
                  </div>
                )}
              </>
            )}
          </motion.div>

          {/* Path Exploration (Year 2 only) */}
          {isYear2 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <Compass className="h-5 w-5 text-indigo-600" />
                <h3 className="text-lg font-bold text-slate-900">Path Exploration Readiness</h3>
              </div>
              <div className="mb-4">
                <GaugeChart 
                  value={(analytics as JMCY2Analytics).path_exploration.readiness_score} 
                  label="Readiness Score" 
                />
              </div>
              <div className="space-y-2 text-sm">
                <p><strong>Openness Level:</strong> {(analytics as JMCY2Analytics).path_exploration.openness_level}</p>
                {(analytics as JMCY2Analytics).path_exploration.suggested_exploration_areas.length > 0 && (
                  <div>
                    <p className="text-sm font-semibold text-slate-900 mb-1">Suggested Areas:</p>
                    <ul className="text-sm text-slate-600 space-y-1">
                      {(analytics as JMCY2Analytics).path_exploration.suggested_exploration_areas.map((area, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-indigo-600" />
                          {area}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
              {aiDescriptions && (
                <div className="mt-4">
                  <StructuredDescriptionDisplay 
                    structured={(aiDescriptions as JMCY2AIDescriptions).pathExploration.structured} 
                    compact 
                  />
                </div>
              )}
            </motion.div>
          )}

          {/* Location Leverage (Year 3 only) */}
          {!isYear2 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <MapPin className="h-5 w-5 text-indigo-600" />
                <h3 className="text-lg font-bold text-slate-900">Location Leverage</h3>
              </div>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-slate-600 mb-2"><strong>Metro Necessity:</strong> {(analytics as JMCY3Analytics).location_leverage.metro_necessity}</p>
                  <p className="text-sm text-slate-600 mb-2"><strong>Flexibility:</strong> {(analytics as JMCY3Analytics).location_leverage.flexibility_level}</p>
                  <p className="text-sm text-slate-600 mb-2"><strong>Constraint Impact:</strong> {(analytics as JMCY3Analytics).location_leverage.constraint_impact}</p>
                </div>
                {(analytics as JMCY3Analytics).location_leverage.recommended_cities.length > 0 && (
                  <div>
                    <p className="text-sm font-semibold text-slate-900 mb-2">Recommended Cities:</p>
                    <div className="flex flex-wrap gap-2">
                      {(analytics as JMCY3Analytics).location_leverage.recommended_cities.map((city, idx) => (
                        <span key={idx} className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-medium">
                          {city}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              {aiDescriptions && (
                <div className="mt-4">
                  <StructuredDescriptionDisplay 
                    structured={(aiDescriptions as JMCY3AIDescriptions).locationLeverage.structured} 
                    compact 
                  />
                </div>
              )}
            </motion.div>
          )}

          {/* Technology Readiness (Year 3 only) */}
          {!isYear2 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <Wifi className="h-5 w-5 text-blue-600" />
                <h3 className="text-lg font-bold text-slate-900">Technology Readiness</h3>
              </div>
              <div className="mb-4 h-48">
                <AnalyticsBarChart data={technologyReadinessData} />
              </div>
              <div className="space-y-2 text-sm">
                <p><strong>Comfort Level:</strong> {(analytics as JMCY3Analytics).technology_readiness.comfort_level}</p>
                <p><strong>Digital Tools:</strong> {(analytics as JMCY3Analytics).technology_readiness.digital_tools_familiarity}</p>
                <p><strong>Learning Curve:</strong> {(analytics as JMCY3Analytics).technology_readiness.learning_curve_estimate}</p>
              </div>
              {(analytics as JMCY3Analytics).technology_readiness.recommended_focus.length > 0 && (
                <div className="mt-4">
                  <p className="text-sm font-semibold text-slate-900 mb-2">Recommended Focus:</p>
                  <div className="flex flex-wrap gap-2">
                    {(analytics as JMCY3Analytics).technology_readiness.recommended_focus.map((focus, idx) => (
                      <span key={idx} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                        {focus}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {aiDescriptions && (
                <div className="mt-4">
                  <StructuredDescriptionDisplay 
                    structured={(aiDescriptions as JMCY3AIDescriptions).technologyReadiness.structured} 
                    compact 
                  />
                </div>
              )}
            </motion.div>
          )}
        </div>

        {/* Year 1: Parent Conversation Points */}
        {isYear1 && (analytics as JMCY1Analytics).parent_conversation_points && (analytics as JMCY1Analytics).parent_conversation_points.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl shadow-lg p-6 mb-8 border border-purple-200"
          >
            <div className="flex items-center gap-3 mb-4">
              <Users className="h-6 w-6 text-purple-600" />
              <h2 className="text-xl font-bold text-slate-900">Talking to Parents About Your Journey</h2>
            </div>
            <p className="text-sm text-slate-600 mb-4">
              These points can help you explain your media exploration to parents. Remember: Year 1 is about discovery, not decisions.
            </p>
            <ul className="space-y-3">
              {(analytics as JMCY1Analytics).parent_conversation_points.map((point, idx) => (
                <li key={idx} className="flex items-start gap-3 p-3 bg-white rounded-lg border border-purple-100">
                  <span className="text-purple-500 mt-0.5">•</span>
                  <span className="text-slate-700 text-sm">{point}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        )}

        {/* Year 1: Media Exploration Paths */}
        {isYear1 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-lg p-6 mb-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <Compass className="h-6 w-6 text-purple-600" />
              <h2 className="text-xl font-bold text-slate-900">Media Exploration Paths</h2>
            </div>
            <p className="text-sm text-slate-600 mb-6">
              Based on your responses, explore these paths to discover what resonates with you. These are starting points, not final decisions.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {(Object.keys(JMC_Y1_SIMULATIONS) as JMCY1CategoryId[]).map((categoryId, idx) => {
                const simulation = JMC_Y1_SIMULATIONS[categoryId];
                const getCategoryIcon = (id: JMCY1CategoryId) => {
                  switch (id) {
                    case 'journalism_news': return <FileText className="h-5 w-5" />;
                    case 'content_digital': return <Camera className="h-5 w-5" />;
                    case 'pr_corporate': return <Globe className="h-5 w-5" />;
                    case 'policy_development': return <Users className="h-5 w-5" />;
                    case 'academic_media': return <BookOpen className="h-5 w-5" />;
                    default: return <Compass className="h-5 w-5" />;
                  }
                };
                return (
                  <motion.div
                    key={categoryId}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-5 border border-purple-200 hover:shadow-lg transition-all cursor-pointer group"
                    onClick={() => {
                      // Store analytics for simulation page
                      sessionStorage.setItem("jmc-y1-analytics", JSON.stringify(analyticsData));
                      router.push(`/graduate-analytics/jmc-y1/simulation?category=${categoryId}`);
                    }}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                        {getCategoryIcon(categoryId)}
                      </div>
                      <h4 className="font-semibold text-slate-900 group-hover:text-purple-700 transition">{simulation.title}</h4>
                    </div>
                    <p className="text-sm text-slate-600 mb-3">{simulation.slides[0]?.content.slice(0, 100)}...</p>
                    <div className="flex items-center text-purple-600 text-sm font-medium">
                      <span>Explore Path</span>
                      <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Year 2: Media Exploration Paths */}
        {isYear2 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-lg p-6 mb-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <Compass className="h-6 w-6 text-purple-600" />
              <h2 className="text-xl font-bold text-slate-900">Year 2 Exploration Paths</h2>
            </div>
            <p className="text-sm text-slate-600 mb-6">
              Building on your Year 1 foundation, explore these deeper paths to develop clarity about your media career direction.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {(Object.keys(JMC_Y2_SIMULATIONS) as JMCY2CategoryId[]).map((categoryId, idx) => {
                const simulation = JMC_Y2_SIMULATIONS[categoryId];
                const getCategoryIcon = (id: JMCY2CategoryId) => {
                  switch (id) {
                    case 'journalism_news': return <FileText className="h-5 w-5" />;
                    case 'content_digital': return <Camera className="h-5 w-5" />;
                    case 'pr_corporate': return <Globe className="h-5 w-5" />;
                    case 'policy_development': return <Users className="h-5 w-5" />;
                    case 'academic_media': return <BookOpen className="h-5 w-5" />;
                    default: return <Compass className="h-5 w-5" />;
                  }
                };
                return (
                  <motion.div
                    key={categoryId}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-5 border border-purple-200 hover:shadow-lg transition-all cursor-pointer group"
                    onClick={() => {
                      sessionStorage.setItem("jmc-y2-analytics", JSON.stringify(analyticsData));
                      router.push(`/graduate-analytics/jmc-y2/simulation?category=${categoryId}`);
                    }}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                        {getCategoryIcon(categoryId)}
                      </div>
                      <h4 className="font-semibold text-slate-900 group-hover:text-purple-700 transition">{simulation.title}</h4>
                    </div>
                    <p className="text-sm text-slate-600 mb-3">{simulation.slides[0]?.content.slice(0, 100)}...</p>
                    <div className="flex items-center text-purple-600 text-sm font-medium">
                      <span>Explore Path</span>
                      <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Year 3: Media Exploration Paths */}
        {isYear3 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-lg p-6 mb-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <Compass className="h-6 w-6 text-purple-600" />
              <h2 className="text-xl font-bold text-slate-900">Year 3 Career Paths</h2>
            </div>
            <p className="text-sm text-slate-600 mb-6">
              Your final year is about making decisions and positioning for your career. Explore these paths to finalize your direction.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {(Object.keys(JMC_Y3_SIMULATIONS) as JMCY3CategoryId[]).map((categoryId, idx) => {
                const simulation = JMC_Y3_SIMULATIONS[categoryId];
                const getCategoryIcon = (id: JMCY3CategoryId) => {
                  switch (id) {
                    case 'journalism_news': return <FileText className="h-5 w-5" />;
                    case 'content_digital': return <Camera className="h-5 w-5" />;
                    case 'pr_corporate': return <Globe className="h-5 w-5" />;
                    case 'policy_development': return <Users className="h-5 w-5" />;
                    case 'academic_media': return <BookOpen className="h-5 w-5" />;
                    case 'transition_hybrid': return <TrendingUp className="h-5 w-5" />;
                    default: return <Compass className="h-5 w-5" />;
                  }
                };
                return (
                  <motion.div
                    key={categoryId}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-5 border border-purple-200 hover:shadow-lg transition-all cursor-pointer group"
                    onClick={() => {
                      sessionStorage.setItem("jmc-y3-analytics", JSON.stringify(analyticsData));
                      router.push(`/graduate-analytics/jmc-y3/simulation?category=${categoryId}`);
                    }}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                        {getCategoryIcon(categoryId)}
                      </div>
                      <h4 className="font-semibold text-slate-900 group-hover:text-purple-700 transition">{simulation.title}</h4>
                    </div>
                    <p className="text-sm text-slate-600 mb-3">{simulation.slides[0]?.content.slice(0, 100)}...</p>
                    <div className="flex items-center text-purple-600 text-sm font-medium">
                      <span>Explore Path</span>
                      <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Career Clusters (Year 2 & 3 only) - Analytics View */}
        {!isYear1 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-lg p-6 mb-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <Target className="h-6 w-6 text-purple-600" />
              <h2 className="text-xl font-bold text-slate-900">Career Direction Analytics</h2>
            </div>
            <div className="h-96 mb-6">
              <AnalyticsBarChart data={careerClustersData.map(c => ({ name: c.name, value: c.value }))} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {(careerClusters ? [...careerClusters].sort((a, b) => b.fit_score - a.fit_score).slice(0, 6) : [])
                .map((cluster, idx) => (
                  <motion.div
                    key={`${cluster.name}-${idx}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="bg-gradient-to-br from-slate-50 to-white rounded-lg p-4 border border-slate-200"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-slate-900">{cluster.name}</h4>
                      <span className="text-sm font-bold text-purple-600">{cluster.fit_score}%</span>
                    </div>
                    <div className="space-y-1">
                      {isYear2 ? (
                        <p className="text-xs text-slate-600">Exploration Priority: <span className="font-medium">{(cluster as any).exploration_priority}</span></p>
                      ) : (
                        <p className="text-xs text-slate-600">Access Friction: <span className="font-medium">{(cluster as any).access_friction}</span></p>
                      )}
                      {(cluster as any).why_fit && (cluster as any).why_fit.length > 0 && (
                        <div>
                          <p className="text-xs font-semibold text-slate-900 mb-1">{isYear2 ? 'Why Explore:' : 'Why Fit:'}</p>
                          <ul className="text-xs text-slate-600 space-y-0.5">
                            {(cluster as any).why_fit.slice(0, 2).map((reason: string, rIdx: number) => (
                              <li key={rIdx} className="flex items-start gap-1">
                                <span>•</span>
                                <span>{reason}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
            </div>
          </motion.div>
        )}

        {/* Financial Reality (Year 3 only) */}
        {!isYear2 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-lg p-6 mb-8"
          >
            <div className="flex items-center gap-3 mb-4">
              <TrendingUp className="h-5 w-5 text-green-600" />
              <h3 className="text-lg font-bold text-slate-900">Financial Reality Lens</h3>
            </div>
            <p className="text-slate-700 mb-4">{(analytics as JMCY3Analytics).financial_reality}</p>
            {aiDescriptions && (
              <StructuredDescriptionDisplay 
                structured={(aiDescriptions as JMCY3AIDescriptions).financialReality.structured} 
                compact 
              />
            )}
          </motion.div>
        )}

        {/* Top Niches */}
        {(!isYear1 && (analytics as any).top_niches?.length > 0) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-lg p-6 mb-8"
          >
            <div className="flex items-center gap-3 mb-4">
              <Lightbulb className="h-5 w-5 text-yellow-600" />
              <h3 className="text-lg font-bold text-slate-900">Your Niche Alignment Signals</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {(analytics as any).top_niches.map((niche: string, idx: number) => (
                <span
                  key={idx}
                  className="px-4 py-2 bg-gradient-to-r from-yellow-100 to-orange-100 text-yellow-800 rounded-lg text-sm font-medium"
                >
                  {niche.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                </span>
              ))}
            </div>
          </motion.div>
        )}

        {/* CTA Section - Year 2 & 3 */}
        {!isYear1 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl shadow-lg p-8 text-white text-center"
          >
            <Rocket className="h-12 w-12 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">
              {isYear2 ? 'Building Your Foundation' : 'Ready for Your Career Launch?'}
            </h2>
            <p className="text-purple-100 mb-6">
              {isYear2 
                ? 'Year 2 is about developing clarity and building your portfolio. Explore paths above to understand your options.'
                : 'Year 3 is about making decisions and positioning for your career. Explore paths above to finalize your direction.'
              }
            </p>
            <p className="text-sm text-purple-200">
              Click any exploration path card above to dive deeper into that direction.
            </p>
          </motion.div>
        )}

        {/* CTA Section - Year 1 */}
        {isYear1 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl shadow-lg p-8 text-white text-center"
          >
            <Compass className="h-12 w-12 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">Year 1 is About Discovery</h2>
            <p className="text-purple-100 mb-6">
              Explore different media paths above to understand what resonates with you. 
              Remember: this is exploration, not commitment!
            </p>
            <p className="text-sm text-purple-200">
              Click any exploration path card above to dive deeper into that direction.
            </p>
          </motion.div>
        )}
      </div>
    </div>
    </ErrorBoundary>
  );
}
