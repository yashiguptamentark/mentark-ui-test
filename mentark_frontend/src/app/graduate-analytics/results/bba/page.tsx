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
  Brain,
  FileText,
  Download,
} from "lucide-react";
import { BBAY1Analytics } from "@/lib/analytics/bba-y1-analytics";
import { BBAY1AIDescriptions, StructuredDescription } from "@/lib/ai/bbaY1AILanguageLayer";
import { BBAY2Analytics } from "@/lib/analytics/bba-y2-analytics";
import { BBAY2AIDescriptions } from "@/lib/ai/bbaY2AILanguageLayer";
import { BBAY3Analytics } from "@/lib/analytics/bba-y3-analytics";
import { BBAY3AIDescriptions } from "@/lib/ai/bbaY3AILanguageLayer";
import { bbaCareerPaths, getBBACareerPathById, getEligibleBBACareerStimulations } from "@/lib/data/bba-content";
import { getEligibleBBASimulationPaths, getEligibleBBASimulationPathsY2, getEligibleBBASimulationPathsY3 } from "@/lib/data/bba-content";
import { AnalyticsRadarChart, AnalyticsBarChart, AnalyticsPieChart, GaugeChart, EnhancedProgressBar } from "@/components/charts";
import { getYearContext } from "@/lib/analytics/config/yearContext";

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

export default function BBAResultsPage() {
  // All hooks must be called unconditionally at the top level
  const router = useRouter();
  const [analyticsData, setAnalyticsData] = useState<((BBAY1Analytics | BBAY2Analytics | BBAY3Analytics) & { 
    yearContext?: { year: number; emphasis: string; key_question: string; focusAreas?: string[] };
    aiDescriptions?: BBAY1AIDescriptions | BBAY2AIDescriptions | BBAY3AIDescriptions | null;
  }) | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [academicYear, setAcademicYear] = useState<number | null>(null);
  const [studentName, setStudentName] = useState<string | null>(null);
  const [studentAge, setStudentAge] = useState<number | null>(null);

  // Get userId from URL or sessionStorage for export - MUST be called before any conditional returns
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const urlParams = new URLSearchParams(window.location.search);
    const urlUserId = urlParams.get('user_id');
    const storedUserId = sessionStorage.getItem('career-simulation-user-id');
    setUserId(urlUserId || storedUserId || null);
  }, []);

  // Single useEffect - all initialization logic here
  useEffect(() => {
    // Ensure we're on the client side
    if (typeof window === 'undefined') return;
    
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
        // #region agent log
        fetch('http://127.0.0.1:7244/ingest/0238afda-637f-40ba-bfd3-391ee59394d6',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'bba/page.tsx:140',message:'Frontend fetchAnalytics started',data:{userIdValue,yearValue},timestamp:Date.now(),sessionId:'debug-session',runId:'run2',hypothesisId:'ALL'})}).catch(()=>{});
        console.log('[DEBUG] BBA Frontend: Starting fetch', { userIdValue, yearValue });
        // #endregion
        
        const response = await fetch(
          `/api/analytics/bba?user_id=${userIdValue}&academic_year=${yearValue}`
        );

        // #region agent log
        fetch('http://127.0.0.1:7244/ingest/0238afda-637f-40ba-bfd3-391ee59394d6',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'bba/page.tsx:146',message:'Frontend response received',data:{ok:response.ok,status:response.status,statusText:response.statusText},timestamp:Date.now(),sessionId:'debug-session',runId:'run2',hypothesisId:'ALL'})}).catch(()=>{});
        console.log('[DEBUG] BBA Frontend: Response received', { ok: response.ok, status: response.status });
        // #endregion

        if (!response.ok) {
          const errorData = await response.json();
          // #region agent log
          fetch('http://127.0.0.1:7244/ingest/0238afda-637f-40ba-bfd3-391ee59394d6',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'bba/page.tsx:149',message:'Frontend response not ok',data:{errorData},timestamp:Date.now(),sessionId:'debug-session',runId:'run2',hypothesisId:'ALL'})}).catch(()=>{});
          console.error('[DEBUG] BBA Frontend: Response error', errorData);
          // #endregion
          throw new Error(errorData.error || "Failed to fetch analytics dashboard");
        }

        const result = await response.json();
        // #region agent log
        fetch('http://127.0.0.1:7244/ingest/0238afda-637f-40ba-bfd3-391ee59394d6',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'bba/page.tsx:156',message:'Frontend result parsed',data:{hasSuccess:!!result.success,hasData:!!result.data,resultKeys:Object.keys(result||{})},timestamp:Date.now(),sessionId:'debug-session',runId:'run2',hypothesisId:'ALL'})}).catch(()=>{});
        console.log('[DEBUG] BBA Frontend: Result parsed', { hasSuccess: !!result.success, hasData: !!result.data, keys: Object.keys(result || {}) });
        // #endregion
        
        if (result.success && result.data) {
          // #region agent log
          fetch('http://127.0.0.1:7244/ingest/0238afda-637f-40ba-bfd3-391ee59394d6',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'bba/page.tsx:160',message:'Frontend setting analytics data',data:{dataKeys:Object.keys(result.data||{}),hasIndices:!!result.data.indices,hasAiDescriptions:!!result.data.aiDescriptions},timestamp:Date.now(),sessionId:'debug-session',runId:'run2',hypothesisId:'ALL'})}).catch(()=>{});
          console.log('[DEBUG] BBA Frontend: Setting analytics data', { 
            dataKeys: Object.keys(result.data || {}), 
            hasIndices: !!result.data.indices,
            hasAiDescriptions: !!result.data.aiDescriptions,
            aiDescriptionsType: typeof result.data.aiDescriptions,
            aiDescriptionsValue: result.data.aiDescriptions,
            hasFoundationSnapshot: !!(result.data.aiDescriptions as any)?.foundationSnapshot,
            hasPrimaryInsight: !!(result.data.aiDescriptions as any)?.primaryInsight,
            aiDescriptionsKeys: result.data.aiDescriptions ? Object.keys(result.data.aiDescriptions) : []
          });
          // #endregion
          setAnalyticsData(result.data);
        } else {
          // #region agent log
          fetch('http://127.0.0.1:7244/ingest/0238afda-637f-40ba-bfd3-391ee59394d6',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'bba/page.tsx:163',message:'Frontend invalid response structure',data:{result},timestamp:Date.now(),sessionId:'debug-session',runId:'run2',hypothesisId:'ALL'})}).catch(()=>{});
          console.error('[DEBUG] BBA Frontend: Invalid response structure', result);
          // #endregion
          throw new Error("Invalid response from analytics API");
        }
        setLoading(false);
      } catch (err) {
        // #region agent log
        fetch('http://127.0.0.1:7244/ingest/0238afda-637f-40ba-bfd3-391ee59394d6',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'bba/page.tsx:170',message:'Frontend catch error',data:{error:err instanceof Error?err.message:String(err),stack:err instanceof Error?err.stack:undefined},timestamp:Date.now(),sessionId:'debug-session',runId:'run2',hypothesisId:'ALL'})}).catch(()=>{});
        console.error('[DEBUG] BBA Frontend: Catch error', err);
        // #endregion
        console.error("Failed to fetch BBA analytics:", err);
        setError(err instanceof Error ? err.message : "Failed to load analytics");
        setLoading(false);
      }
    };

    // Fetch student profile data (name, age) for display and PDF export
    const fetchStudentData = async () => {
      if (!userIdValue) return;
      
      try {
        // Fetch profile
        const profileResponse = await fetch(`/api/profile/get?user_id=${userIdValue}`);
        if (profileResponse.ok) {
          const profileData = await profileResponse.json();
          setStudentName(profileData.full_name || null);
          setStudentAge(profileData.age || null);
        }

        // Fetch context for additional info if needed
        const contextResponse = await fetch(`/api/context/get?user_id=${userIdValue}`);
        if (contextResponse.ok) {
          const contextData = await contextResponse.json();
          // Context data can be used for additional display if needed
        }
      } catch (err) {
        console.error('Failed to fetch student data:', err);
        // Don't set error state - profile data is optional for display
      }
    };

    fetchAnalytics();
    fetchStudentData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading your analytics...</p>
        </div>
      </div>
    );
  }

  if (error || !analyticsData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-lg p-8 max-w-md text-center">
          <AlertTriangle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-slate-900 mb-2">Error Loading Analytics</h2>
          <p className="text-slate-600 mb-6">{error || "Failed to load analytics data"}</p>
          <button
            onClick={() => router.push("/graduate-analytics/questions")}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Go Back to Questions
          </button>
        </div>
      </div>
    );
  }

  // #region agent log
  if (typeof window !== 'undefined') {
    fetch('http://127.0.0.1:7244/ingest/0238afda-637f-40ba-bfd3-391ee59394d6',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'bba/page.tsx:228',message:'Frontend render - analyticsData check',data:{hasAnalyticsData:!!analyticsData,hasIndices:!!analyticsData?.indices,hasAiDescriptions:!!analyticsData?.aiDescriptions,hasYearContext:!!analyticsData?.yearContext,analyticsDataKeys:analyticsData?Object.keys(analyticsData):[]},timestamp:Date.now(),sessionId:'debug-session',runId:'run2',hypothesisId:'ALL'})}).catch(()=>{});
    console.log('[DEBUG] BBA Frontend: Render check', { hasAnalyticsData: !!analyticsData, hasIndices: !!analyticsData?.indices });
  }
  // #endregion
  
  if (!analyticsData || !analyticsData.indices) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-lg p-8 max-w-md text-center">
          <AlertTriangle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-slate-900 mb-2">Invalid Analytics Data</h2>
          <p className="text-slate-600 mb-6">Analytics data is missing required fields. Please try again.</p>
          <button
            onClick={() => router.push("/graduate-analytics/questions")}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Go Back to Questions
          </button>
        </div>
      </div>
    );
  }

  const analytics = analyticsData;
  const aiDescriptions = analyticsData.aiDescriptions;
  const yearContext = analyticsData.yearContext || { year: 1, emphasis: 'Foundation & Adjustment Analytics', key_question: 'Are healthy foundations forming?' };
  const isYear1 = yearContext.year === 1;
  const isYear2 = yearContext.year === 2;
  const isYear3 = yearContext.year === 3;

  // Debug: Log AI descriptions status
  if (typeof window !== 'undefined') {
    const metadata = (analyticsData as any)?.metadata;
    const aiError = metadata?.aiError;
    
    console.log('[DEBUG] BBA Frontend: AI Descriptions Check', {
      hasAiDescriptions: !!aiDescriptions,
      aiDescriptionsType: typeof aiDescriptions,
      aiDescriptionsValue: aiDescriptions,
      hasFoundationSnapshot: !!(aiDescriptions as any)?.foundationSnapshot,
      hasPrimaryInsight: !!(aiDescriptions as any)?.primaryInsight,
      hasFocusAreas: !!(aiDescriptions as any)?.focusAreas,
      hasCareerPathInsights: !!(aiDescriptions as any)?.careerPathInsights,
      aiDescriptionsKeys: aiDescriptions ? Object.keys(aiDescriptions) : [],
      metadata: metadata,
      aiError: aiError,
    });
    
    // Log error to console if AI generation failed
    if (aiError || !aiDescriptions) {
      console.error('[DEBUG] BBA Frontend: AI Descriptions Missing', {
        error: aiError || 'No error message provided',
        metadata: metadata,
        suggestion: 'Check server terminal for detailed error logs. Common causes: AI API timeout, invalid API keys, rate limiting, or validation failure.'
      });
    }
  }

  // Get eligible simulation paths (Year 1, Year 2, or Year 3)
  const eligibleSimulationPaths = isYear1 
    ? getEligibleBBASimulationPaths({
        indices: (analytics as BBAY1Analytics).indices,
      })
    : isYear2
    ? getEligibleBBASimulationPathsY2({
        indices: (analytics as BBAY2Analytics).indices,
        positioning_momentum: (analytics as BBAY2Analytics).positioning_momentum,
        exposure_gap: (analytics as BBAY2Analytics).exposure_gap,
        initiative_pattern: (analytics as BBAY2Analytics).initiative_pattern,
        skill_direction_health: (analytics as BBAY2Analytics).skill_direction_health,
      })
    : isYear3
    ? getEligibleBBASimulationPathsY3({
        indices: (analytics as BBAY3Analytics).indices,
        access_reality: (analytics as BBAY3Analytics).access_reality,
        mba_dependence_risk: (analytics as BBAY3Analytics).mba_dependence_risk,
      })
    : [];

  // Get eligible career stimulations (Year 1 only)
  const eligibleCareerStimulations = isYear1 
    ? getEligibleBBACareerStimulations(
        analytics as BBAY1Analytics,
        1
      )
    : [];

  // Get year context with focus areas (use from analyticsData if available, otherwise fallback)
  const yearContextConfig = analyticsData?.yearContext?.focusAreas 
    ? { ...getYearContext(yearContext.year as 1 | 2 | 3), focusAreas: analyticsData.yearContext.focusAreas }
    : getYearContext(yearContext.year as 1 | 2 | 3);

  return (
    <ErrorBoundary>
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Enhanced Header with Export */}
      <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-slate-200 no-print">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <motion.button
              onClick={() => router.push("/graduate-analytics/questions")}
              className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors"
              whileHover={{ x: -4 }}
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Back to Questions</span>
            </motion.button>
            <div className="text-center">
              <h1 className="text-xl font-bold">BBA Analytics Dashboard</h1>
              {studentName && (
                <p className="text-sm text-slate-600 mt-1">
                  {studentName}
                  {studentAge && `, Age ${studentAge}`}
                </p>
              )}
            </div>
            <div className="flex gap-2">
              {userId && (
                <button
                  onClick={() => {
                    const url = `/api/export-report?studentId=${userId}&pageType=bba&year=${yearContext.year}`;
                    window.open(url, '_blank');
                  }}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm"
                >
                  <FileText className="h-4 w-4" />
                  <span className="hidden sm:inline">Export PDF</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <GraduationCap className="h-4 w-4" />
            <span>BBA Year {yearContext.year} Analytics</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            {isYear1 ? 'Your Foundation Snapshot' : isYear2 ? 'Your Career Readiness Dashboard' : 'Your Positioning & Access Dashboard'}
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-2">
            {yearContext.key_question}
          </p>
          <p className="text-lg text-slate-500">
            Year {yearContext.year} • {yearContext.emphasis}
          </p>
        </motion.div>

        {/* Year Focus Areas Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-3xl shadow-lg p-6 border border-slate-200 mb-8"
        >
          <div className="flex items-center justify-between gap-4 flex-wrap mb-4">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Your Focus This Year</h3>
              <p className="text-sm text-slate-600">
                Based on Year {yearContext.year}: {yearContextConfig.emphasis}
              </p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-blue-500 to-indigo-500">
              Year {yearContext.year}
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-3">
            {yearContextConfig.focusAreas.map((area, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.15 + idx * 0.05 }}
                className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl p-4 border border-slate-200"
              >
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <CheckCircle2 className="h-4 w-4 text-blue-600" />
                  </div>
                  <div className="text-sm font-semibold text-slate-900 flex-1">{area}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Normalization Message */}
        {isYear1 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8 text-center"
          >
            <p className="text-slate-700 text-lg">
              <strong>Uncertainty is common in the first year of BBA.</strong> This analysis reflects patterns commonly seen in early undergraduate management students. It is designed to increase clarity, not to force decisions or predict outcomes.
            </p>
          </motion.div>
        )}

        {isYear2 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-indigo-50 border border-indigo-200 rounded-xl p-6 mb-8 text-center"
          >
            <p className="text-slate-700 text-lg">
              <strong>Year-2 is about trajectory formation.</strong> This analysis shows whether your effort today is creating leverage tomorrow. It reflects patterns commonly seen in second-year BBA students and is designed to increase clarity, not force decisions.
            </p>
          </motion.div>
        )}

        {isYear3 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-purple-50 border border-purple-200 rounded-xl p-6 mb-8 text-center"
          >
            <p className="text-slate-700 text-lg">
              <strong>Year-3 is about positioning & access.</strong> This analysis shows what paths are realistically open to you given who you are and where you study. It reflects patterns commonly seen in third-year BBA students and is designed to increase clarity, not force decisions.
            </p>
          </motion.div>
        )}

        {/* Debug: Show AI Descriptions Status */}
        {process.env.NODE_ENV === 'development' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mb-8 p-4 border rounded-xl ${
              aiDescriptions 
                ? 'bg-green-50 border-green-200' 
                : 'bg-red-50 border-red-200'
            }`}
          >
            <h3 className={`text-sm font-bold mb-2 ${
              aiDescriptions ? 'text-green-800' : 'text-red-800'
            }`}>
              🔍 Debug: AI Descriptions Status
            </h3>
            <div className={`text-xs space-y-1 ${
              aiDescriptions ? 'text-green-700' : 'text-red-700'
            }`}>
              <p>Has aiDescriptions: {aiDescriptions ? '✅ Yes' : '❌ No'}</p>
              {aiDescriptions && (
                <>
                  <p>Has foundationSnapshot: {(aiDescriptions as any)?.foundationSnapshot ? '✅ Yes' : '❌ No'}</p>
                  <p>Has primaryInsight: {(aiDescriptions as any)?.primaryInsight ? '✅ Yes' : '❌ No'}</p>
                  <p>Has focusAreas: {(aiDescriptions as any)?.focusAreas ? '✅ Yes' : '❌ No'}</p>
                  <p>Has careerPathInsights: {(aiDescriptions as any)?.careerPathInsights ? '✅ Yes' : '❌ No'}</p>
                  <p>Keys: {Object.keys(aiDescriptions).join(', ')}</p>
                </>
              )}
              {(analyticsData as any)?.metadata && (
                <>
                  <p>AI Enabled: {(analyticsData as any).metadata.aiEnabled ? '✅ Yes' : '❌ No'}</p>
                  {(analyticsData as any).metadata.aiError && (
                    <div className="mt-2 p-2 bg-red-100 border border-red-300 rounded">
                      <p className="font-semibold">AI Error:</p>
                      <p className="text-red-800">{(analyticsData as any).metadata.aiError}</p>
                      <p className="mt-1 text-xs">Check server terminal for detailed error logs</p>
                    </div>
                  )}
                </>
              )}
            </div>
          </motion.div>
        )}

        {/* Unified Insight Section - AI-Generated Descriptions */}
        {aiDescriptions && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mb-12"
          >
            <div className="bg-gradient-to-br from-white to-blue-50 rounded-3xl shadow-lg p-8 border border-blue-200">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-lg">
                  <Brain className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Unified Insight</h2>
                  <p className="text-slate-600">AI-powered personalized analysis of your profile</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Foundation/Cognitive Patterns Summary - Year 1 */}
                {isYear1 && (aiDescriptions as BBAY1AIDescriptions)?.foundationSnapshot && (
                  <div className="bg-white rounded-2xl p-6 border border-slate-200">
                    <h3 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
                      <Compass className="h-5 w-5 text-blue-600" />
                      Foundation Patterns
                    </h3>
                    <p className="text-slate-700 leading-relaxed mb-4">
                      {(aiDescriptions as BBAY1AIDescriptions).foundationSnapshot.summary || 
                       'Your foundation patterns show how you\'re settling into college life and building core habits.'}
                    </p>
                    {(aiDescriptions as BBAY1AIDescriptions).foundationSnapshot.structured && (
                      <div className="text-sm text-slate-600">
                        <p className="font-semibold mb-2">Key Observations:</p>
                        <ul className="space-y-1">
                          {(aiDescriptions as BBAY1AIDescriptions).foundationSnapshot.structured.what_this_means?.slice(0, 2).map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="text-blue-600 mt-1">•</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}

                {/* Career Path Clarity Summary - Year 2 */}
                {isYear2 && (aiDescriptions as BBAY2AIDescriptions)?.careerPathClarity && (
                  <div className="bg-white rounded-2xl p-6 border border-slate-200">
                    <h3 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
                      <Compass className="h-5 w-5 text-indigo-600" />
                      Career Direction
                    </h3>
                    <p className="text-slate-700 leading-relaxed mb-4">
                      {(aiDescriptions as BBAY2AIDescriptions).careerPathClarity.summary || 
                       'Your career path clarity reflects how well-defined your direction is at this stage.'}
                    </p>
                    <div className="text-sm text-slate-600">
                      <p className="font-semibold mb-2">Current Status:</p>
                      <p className="text-slate-700">
                        {(analytics as BBAY2Analytics).career_path_clarity.band.replace('_', ' ').toUpperCase()} clarity
                        {((analytics as BBAY2Analytics).career_path_clarity.score >= 70) && ' - You have a clear direction'}
                        {((analytics as BBAY2Analytics).career_path_clarity.score >= 40 && (analytics as BBAY2Analytics).career_path_clarity.score < 70) && ' - Your direction is forming'}
                        {((analytics as BBAY2Analytics).career_path_clarity.score < 40) && ' - Still exploring options'}
                      </p>
                    </div>
                  </div>
                )}

                {/* Career Clusters Summary - Year 3 */}
                {isYear3 && (aiDescriptions as BBAY3AIDescriptions)?.careerClusters && 
                 (aiDescriptions as BBAY3AIDescriptions).careerClusters.length > 0 && (
                  <div className="bg-white rounded-2xl p-6 border border-slate-200">
                    <h3 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
                      <Briefcase className="h-5 w-5 text-purple-600" />
                      Career Clusters
                    </h3>
                    <p className="text-slate-700 leading-relaxed mb-4">
                      Based on your profile, here are the career paths that align with your strengths and interests.
                    </p>
                    <div className="space-y-2">
                      {(aiDescriptions as BBAY3AIDescriptions).careerClusters.slice(0, 3).map((cluster, idx) => {
                        const analyticsCluster = (analytics as BBAY3Analytics)?.career_clusters?.find(
                          (c) => c.cluster_id === cluster.cluster_id
                        );
                        const fitPercent = analyticsCluster ? Math.round(analyticsCluster.fit_score * 100) : 0;

                        return (
                          <div key={idx} className="flex items-center gap-2 text-sm">
                            <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full font-semibold">
                              {cluster.name}
                            </span>
                            <span className="text-slate-600">
                              {fitPercent >= 70 ? 'Strong fit' : fitPercent >= 50 ? 'Good fit' : 'Moderate fit'}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Academic Readiness Summary - All Years */}
                <div className="bg-white rounded-2xl p-6 border border-slate-200">
                  <h3 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
                    <GraduationCap className="h-5 w-5 text-green-600" />
                    Academic Readiness
                  </h3>
                  {isYear1 && (analytics as BBAY1Analytics).indices && (
                    <p className="text-slate-700 leading-relaxed mb-4">
                      Your foundation indices show your readiness across key areas: Routine Formation ({Math.round((analytics as BBAY1Analytics).indices.routine_formation * 100)}%), 
                      Learning Engagement ({Math.round((analytics as BBAY1Analytics).indices.learning_engagement * 100)}%), 
                      and Confidence Formation ({Math.round((analytics as BBAY1Analytics).indices.confidence_formation * 100)}%).
                    </p>
                  )}
                  {isYear2 && (analytics as BBAY2Analytics).indices && (
                    <p className="text-slate-700 leading-relaxed mb-4">
                      Your trajectory indices show: Execution Consistency ({Math.round((analytics as BBAY2Analytics).indices.execution_consistency * 100)}%), 
                      Directional Clarity ({Math.round((analytics as BBAY2Analytics).indices.directional_clarity * 100)}%), 
                      and Opportunity Awareness ({Math.round((analytics as BBAY2Analytics).indices.opportunity_awareness * 100)}%).
                    </p>
                  )}
                  {isYear3 && (analytics as BBAY3Analytics).indices && (
                    <p className="text-slate-700 leading-relaxed mb-4">
                      Your positioning indices show: Execution Consistency ({Math.round((analytics as BBAY3Analytics).indices.execution_consistency * 100)}%), 
                      Directional Clarity ({Math.round((analytics as BBAY3Analytics).indices.directional_clarity * 100)}%), 
                      and Confidence Stability ({Math.round((analytics as BBAY3Analytics).indices.confidence_stability * 100)}%).
                    </p>
                  )}
                  {!analytics && (
                    <p className="text-slate-600 text-sm italic">
                      Academic readiness data is being processed. Please refresh in a moment.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </motion.section>
        )}

        {/* YEAR 2: Career Path Clarity */}
        {isYear2 && (aiDescriptions as BBAY2AIDescriptions)?.careerPathClarity && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-12"
          >
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-slate-200">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-indigo-100 rounded-lg">
                  <Compass className="h-6 w-6 text-indigo-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Career Path Clarity</h2>
                  <p className="text-slate-600">How clear your career direction is</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
                {/* Gauge Chart */}
                <div className="flex justify-center">
                  <GaugeChart
                    value={(analytics as BBAY2Analytics).career_path_clarity.score / 100}
                    height={250}
                    label={`${(analytics as BBAY2Analytics).career_path_clarity.band} Clarity`}
                    color={
                      (analytics as BBAY2Analytics).career_path_clarity.score < 40
                        ? '#ef4444'
                        : (analytics as BBAY2Analytics).career_path_clarity.score < 70
                        ? '#f59e0b'
                        : '#10b981'
                    }
                  />
                </div>
                
                {/* Text Info */}
                <div>
                  <div className="mb-4">
                    <div className="text-5xl font-bold text-indigo-600 mb-2">
                      {(analytics as BBAY2Analytics).career_path_clarity.score}%
                    </div>
                    <p className="text-sm text-slate-600 capitalize mb-4">
                      {(analytics as BBAY2Analytics).career_path_clarity.band} Clarity
                    </p>
                    {(analytics as BBAY2Analytics).career_path_clarity.primary_path && (
                      <p className="text-lg text-slate-700 font-medium">
                        Primary Path: {(analytics as BBAY2Analytics).career_path_clarity.primary_path}
                      </p>
                    )}
                  </div>
                  <p className="text-slate-700 text-lg leading-relaxed">
                    {(aiDescriptions as BBAY2AIDescriptions).careerPathClarity.summary}
                  </p>
                </div>
              </div>

              <StructuredDescriptionDisplay structured={(aiDescriptions as BBAY2AIDescriptions).careerPathClarity.structured} />
            </div>
          </motion.section>
        )}

        {/* Enhanced Career Paths - YEAR 2 ONLY */}
        {isYear2 && (analytics as BBAY2Analytics)?.career_paths && (analytics as BBAY2Analytics).career_paths.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="mb-12"
          >
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-slate-200">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-indigo-100 rounded-lg">
                  <Briefcase className="h-6 w-6 text-indigo-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Career Intention Exploration</h2>
                  <p className="text-slate-600">Based on your profile, here are intentions to explore</p>
                </div>
              </div>

              <div className="space-y-6">
                {(analytics as BBAY2Analytics).career_paths.slice(0, 6).map((path, idx) => {
                  const intentionLabels: Record<string, string> = {
                    internship: 'Internship & Work Experience',
                    mba: 'MBA & Business School',
                    job: 'Direct Job Placement',
                    pg: 'Postgraduate Studies',
                    entrepreneurship: 'Entrepreneurship & Business Creation',
                    government: 'Government Exams & Public Service',
                  };
                  
                  const pathLabel = intentionLabels[path.path_id] || path.path_id;
                  const alignmentColors = {
                    strong: 'bg-green-100 text-green-800 border-green-300',
                    moderate: 'bg-yellow-100 text-yellow-800 border-yellow-300',
                    exploratory: 'bg-blue-100 text-blue-800 border-blue-300',
                  };
                  
                  return (
                    <motion.div
                      key={path.path_id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + idx * 0.1 }}
                      className={`bg-gradient-to-br from-slate-50 to-white rounded-xl p-6 border-2 ${
                        path.blocked ? 'border-red-300 bg-red-50' : 'border-slate-200'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-start gap-4 flex-1">
                          <div className="text-3xl">🎯</div>
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="text-xl font-bold text-slate-900">
                                {pathLabel}
                              </h3>
                              <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${alignmentColors[path.alignment]}`}>
                                {path.alignment.toUpperCase()}
                              </span>
                              {path.blocked && (
                                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-800 border border-red-300">
                                  BLOCKED
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-2 mb-2">
                              <span className="text-sm text-slate-600">Fit Score:</span>
                              <div className="flex-1 bg-slate-200 rounded-full h-2 max-w-[200px]">
                                <div 
                                  className={`h-2 rounded-full ${
                                    path.alignment === 'strong' ? 'bg-green-500' :
                                    path.alignment === 'moderate' ? 'bg-yellow-500' : 'bg-blue-500'
                                  }`}
                                  style={{ width: `${path.fit_score * 100}%` }}
                                />
                              </div>
                              <span className="text-sm font-semibold text-slate-700">
                                {Math.round(path.fit_score * 100)}%
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {path.blocked && (
                        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                          <div className="flex items-start gap-2">
                            <AlertTriangle className="h-5 w-5 text-red-600 mt-0.5" />
                            <div>
                              <p className="font-semibold text-red-900 mb-1">This intention may not align well with your profile</p>
                              <p className="text-sm text-red-700">Consider exploring other intentions that better match your strengths</p>
                            </div>
                          </div>
                        </div>
                      )}

                      {path.why_fit && path.why_fit.length > 0 && (
                        <div className="mb-4">
                          <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4 text-green-600" />
                            Why This Might Fit:
                          </h4>
                          <ul className="space-y-1">
                            {path.why_fit.map((reason, reasonIdx) => (
                              <li key={reasonIdx} className="flex items-start gap-2 text-sm text-slate-700">
                                <span className="text-green-600 mt-1">•</span>
                                <span>{reason}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {path.what_demands && path.what_demands.length > 0 && (
                        <div className="mb-4">
                          <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
                            <Target className="h-4 w-4 text-blue-600" />
                            What This Intention Demands:
                          </h4>
                          <ul className="space-y-1">
                            {path.what_demands.map((demand, demandIdx) => (
                              <li key={demandIdx} className="flex items-start gap-2 text-sm text-slate-700">
                                <span className="text-blue-600 mt-1">→</span>
                                <span>{demand}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {path.what_to_watch && path.what_to_watch.length > 0 && (
                        <div className="mb-4">
                          <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
                            <AlertTriangle className="h-4 w-4 text-amber-600" />
                            What to Watch:
                          </h4>
                          <ul className="space-y-1">
                            {path.what_to_watch.map((warning, warningIdx) => (
                              <li key={warningIdx} className="flex items-start gap-2 text-sm text-amber-700">
                                <span className="text-amber-600 mt-1">⚠</span>
                                <span>{warning}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.section>
        )}

        {/* YEAR 2: Job Readiness */}
        {isYear2 && (aiDescriptions as BBAY2AIDescriptions)?.jobReadiness && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-12"
          >
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-slate-200">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-green-100 rounded-lg">
                  <Briefcase className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Job Readiness</h2>
                  <p className="text-slate-600">Your readiness for career opportunities</p>
                </div>
              </div>
              
              <div className="mb-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-3xl font-bold text-green-600">
                    {(analytics as BBAY2Analytics).job_readiness.overall_score}%
                  </div>
                  <div>
                    <p className="text-sm text-slate-600 capitalize">
                      {(analytics as BBAY2Analytics).job_readiness.band.replace('_', ' ')} Ready
                    </p>
                  </div>
                </div>
                <p className="text-slate-700 text-lg leading-relaxed">
                  {(aiDescriptions as BBAY2AIDescriptions).jobReadiness.summary}
                </p>
              </div>

              {/* Readiness Breakdown - Bar Chart */}
              {(analytics as BBAY2Analytics).job_readiness && (
                <div className="mb-6">
                  <AnalyticsBarChart
                    data={[
                      { name: 'Resume', value: ((analytics as BBAY2Analytics).job_readiness.resume_readiness || 0) / 100 },
                      { name: 'Interview', value: ((analytics as BBAY2Analytics).job_readiness.interview_readiness || 0) / 100 },
                      { name: 'Networking', value: ((analytics as BBAY2Analytics).job_readiness.networking_readiness || 0) / 100 },
                      { name: 'Portfolio', value: ((analytics as BBAY2Analytics).job_readiness.portfolio_readiness || 0) / 100 },
                    ]}
                    height={250}
                    colors={['#10b981']}
                  />
                </div>
              )}
              
              {/* Enhanced Progress Bars */}
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <div className="bg-slate-50 rounded-xl p-4">
                  <EnhancedProgressBar
                    value={(analytics as BBAY2Analytics).job_readiness.resume_readiness / 100}
                    label="Resume"
                    color="#10b981"
                    height={12}
                  />
                </div>
                <div className="bg-slate-50 rounded-xl p-4">
                  <EnhancedProgressBar
                    value={(analytics as BBAY2Analytics).job_readiness.interview_readiness / 100}
                    label="Interview"
                    color="#10b981"
                    height={12}
                  />
                </div>
                <div className="bg-slate-50 rounded-xl p-4">
                  <EnhancedProgressBar
                    value={(analytics as BBAY2Analytics).job_readiness.networking_readiness / 100}
                    label="Networking"
                    color="#10b981"
                    height={12}
                  />
                </div>
                <div className="bg-slate-50 rounded-xl p-4">
                  <EnhancedProgressBar
                    value={(analytics as BBAY2Analytics).job_readiness.portfolio_readiness / 100}
                    label="Portfolio"
                    color="#10b981"
                    height={12}
                  />
                </div>
              </div>

              <StructuredDescriptionDisplay structured={(aiDescriptions as BBAY2AIDescriptions).jobReadiness.structured} />
            </div>
          </motion.section>
        )}

        {/* YEAR 2: Skill Gaps */}
        {isYear2 && (aiDescriptions as BBAY2AIDescriptions)?.skillGaps && (aiDescriptions as BBAY2AIDescriptions).skillGaps.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-12"
          >
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-slate-200">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-amber-100 rounded-lg">
                  <Target className="h-6 w-6 text-amber-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Skill Gaps to Address</h2>
                  <p className="text-slate-600">Skills to build for your career paths</p>
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                {(aiDescriptions as BBAY2AIDescriptions).skillGaps.map((gap, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + idx * 0.1 }}
                    className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-5 border border-slate-200"
                  >
                    <h4 className="font-semibold text-slate-900 mb-3">{gap.skill}</h4>
                    <StructuredDescriptionDisplay structured={gap.structured} compact={true} />
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.section>
        )}

        {/* Foundation Snapshot - YEAR 1 ONLY */}
        {isYear1 && (aiDescriptions as BBAY1AIDescriptions)?.foundationSnapshot && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-12"
          >
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-slate-200">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <Compass className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Foundation Snapshot</h2>
                  <p className="text-slate-600">How you're settling into college life</p>
                </div>
              </div>
              
              {/* Foundation Indices Radar Chart */}
              {(analytics as BBAY1Analytics).indices && (
                <div className="mb-8">
                  <AnalyticsRadarChart
                    data={[
                      { subject: 'Routine Formation', value: (analytics as BBAY1Analytics).indices.routine_formation || 0 },
                      { subject: 'Learning Engagement', value: (analytics as BBAY1Analytics).indices.learning_engagement || 0 },
                      { subject: 'Consistency Seed', value: (analytics as BBAY1Analytics).indices.consistency_seed || 0 },
                      { subject: 'Autonomy Comfort', value: (analytics as BBAY1Analytics).indices.autonomy_comfort || 0 },
                      { subject: 'Confidence Formation', value: (analytics as BBAY1Analytics).indices.confidence_formation || 0 },
                      { subject: 'Curiosity Openness', value: (analytics as BBAY1Analytics).indices.curiosity_openness || 0 },
                      { subject: 'Reflection Habit', value: (analytics as BBAY1Analytics).indices.reflection_habit || 0 },
                      { subject: 'Exploration Readiness', value: (analytics as BBAY1Analytics).indices.exploration_readiness || 0 },
                    ]}
                    height={350}
                    colors={{ fill: '#3b82f6', stroke: '#2563eb' }}
                  />
                </div>
              )}
              
              <div className="mb-6">
                <p className="text-slate-700 text-lg leading-relaxed">
                  {(aiDescriptions as BBAY1AIDescriptions)?.foundationSnapshot?.summary}
                </p>
              </div>

              {(aiDescriptions as BBAY1AIDescriptions)?.foundationSnapshot && (
                <StructuredDescriptionDisplay structured={(aiDescriptions as BBAY1AIDescriptions).foundationSnapshot.structured} />
              )}
            </div>
          </motion.section>
        )}

        {/* YEAR 2: Primary Insight */}
        {isYear2 && (aiDescriptions as BBAY2AIDescriptions)?.primaryInsight && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mb-12"
          >
            <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl shadow-lg p-8 border border-indigo-200">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-indigo-200 rounded-lg">
                  <Lightbulb className="h-6 w-6 text-indigo-700" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Primary Insight</h2>
                  <p className="text-slate-600">Your main trajectory pattern</p>
                </div>
              </div>
              
              <div className="mb-6">
                <p className="text-xl font-semibold text-slate-900 mb-2">
                  {(aiDescriptions as BBAY2AIDescriptions).primaryInsight.label}
                </p>
                <p className="text-slate-700">
                  {(analytics as BBAY2Analytics).primary_insight}
                </p>
              </div>

              <StructuredDescriptionDisplay structured={(aiDescriptions as BBAY2AIDescriptions).primaryInsight.structured} />
            </div>
          </motion.section>
        )}

        {/* YEAR 2: Action Timeline */}
        {isYear2 && (analytics as BBAY2Analytics)?.action_timeline && (analytics as BBAY2Analytics).action_timeline.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mb-12"
          >
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-slate-200">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-purple-100 rounded-lg">
                  <Rocket className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Action Timeline</h2>
                  <p className="text-slate-600">Your roadmap for the next 6 months</p>
                </div>
              </div>
              
              {(aiDescriptions as BBAY2AIDescriptions)?.actionPlan && (
                <div className="mb-6">
                  <p className="text-slate-700 text-lg leading-relaxed mb-4">
                    {(aiDescriptions as BBAY2AIDescriptions).actionPlan.summary}
                  </p>
                  <StructuredDescriptionDisplay structured={(aiDescriptions as BBAY2AIDescriptions).actionPlan.structured} compact={true} />
                </div>
              )}

              <div className="space-y-4">
                {(analytics as BBAY2Analytics).action_timeline.map((timeline, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 + idx * 0.1 }}
                    className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-5 border border-slate-200"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-semibold capitalize">
                        {timeline.timeframe.replace('_', ' ')}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        timeline.priority === 'high' ? 'bg-red-100 text-red-700' :
                        timeline.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {timeline.priority} priority
                      </span>
                    </div>
                    <ul className="space-y-2">
                      {timeline.actions.map((action, actionIdx) => (
                        <li key={actionIdx} className="flex items-start gap-2 text-slate-700">
                          <span className="text-purple-600 mt-1">→</span>
                          <span>{action}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.section>
        )}

        {/* YEAR 3: Core Indices Radar Chart */}
        {isYear3 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mb-12"
          >
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-slate-200">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-indigo-100 rounded-lg">
                  <BarChart3 className="h-6 w-6 text-indigo-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Core Positioning Indices</h2>
                  <p className="text-slate-600">Your key positioning indicators</p>
                </div>
              </div>
              
              {(analytics as BBAY3Analytics).indices && (
                <AnalyticsRadarChart
                  data={[
                    { subject: 'Execution Consistency', value: (analytics as BBAY3Analytics).indices.execution_consistency || 0 },
                    { subject: 'Directional Clarity', value: (analytics as BBAY3Analytics).indices.directional_clarity || 0 },
                    { subject: 'Confidence Stability', value: (analytics as BBAY3Analytics).indices.confidence_stability || 0 },
                    { subject: 'Risk Appetite', value: (analytics as BBAY3Analytics).indices.risk_appetite || 0 },
                    { subject: 'Motivation Source', value: (analytics as BBAY3Analytics).indices.motivation_source || 0 },
                    { subject: 'Analytical Fit', value: (analytics as BBAY3Analytics).indices.analytical_operational_fit || 0 },
                    { subject: 'Opportunity Awareness', value: (analytics as BBAY3Analytics).indices.opportunity_awareness || 0 },
                    { subject: 'Constraint Sensitivity', value: (analytics as BBAY3Analytics).indices.constraint_sensitivity || 0 },
                  ]}
                  height={350}
                  colors={{ fill: '#8b5cf6', stroke: '#7c3aed' }}
                />
              )}
            </div>
          </motion.section>
        )}

        {/* Enhanced Career Clusters - YEAR 3 ONLY */}
        {isYear3 && (analytics as BBAY3Analytics)?.career_clusters && (analytics as BBAY3Analytics).career_clusters.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-12"
          >
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-slate-200">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-purple-100 rounded-lg">
                  <Target className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Career Clusters</h2>
                  <p className="text-slate-600">Paths that align with your profile</p>
                </div>
              </div>
              
              {/* Career Clusters Bar Chart */}
              {(analytics as BBAY3Analytics).career_clusters && (analytics as BBAY3Analytics).career_clusters.length > 0 && (
                <div className="mb-8">
                  <AnalyticsBarChart
                    data={(analytics as BBAY3Analytics).career_clusters
                      .filter(cluster => cluster && typeof cluster.fit_score === 'number')
                      .map(cluster => ({
                        name: cluster.name,
                        value: cluster.fit_score || 0,
                        label: cluster.name,
                      }))}
                    height={300}
                    colors={['#8b5cf6']}
                  />
                </div>
              )}
              
              <div className="space-y-6">
                {(analytics as BBAY3Analytics).career_clusters.map((cluster, idx) => {
                  const alignmentColors = {
                    strong: 'bg-green-100 text-green-800 border-green-300',
                    moderate: 'bg-yellow-100 text-yellow-800 border-yellow-300',
                    exploratory: 'bg-blue-100 text-blue-800 border-blue-300',
                  };
                  
                  return (
                    <motion.div
                      key={cluster.cluster_id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + idx * 0.1 }}
                      className={`bg-gradient-to-br from-slate-50 to-white rounded-xl p-6 border-2 ${
                        cluster.blocked ? 'border-red-300 bg-red-50' : 'border-slate-200'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-start gap-4 flex-1">
                          <div className="text-3xl">🎯</div>
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="text-xl font-bold text-slate-900">
                                {cluster.name}
                              </h3>
                              <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${alignmentColors[cluster.alignment]}`}>
                                {cluster.alignment.toUpperCase()}
                              </span>
                              {cluster.blocked && (
                                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-800 border border-red-300">
                                  BLOCKED
                                </span>
                              )}
                              <span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${
                                cluster.access_friction === 'low' ? 'bg-green-100 text-green-700' :
                                cluster.access_friction === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                                'bg-red-100 text-red-700'
                              }`}>
                                {cluster.access_friction} access
                              </span>
                            </div>
                            <div className="flex items-center gap-2 mb-2">
                              <span className="text-sm text-slate-600">Fit Score:</span>
                              <div className="flex-1 bg-slate-200 rounded-full h-2 max-w-[200px]">
                                <div 
                                  className={`h-2 rounded-full ${
                                    cluster.alignment === 'strong' ? 'bg-green-500' :
                                    cluster.alignment === 'moderate' ? 'bg-yellow-500' : 'bg-blue-500'
                                  }`}
                                  style={{ width: `${cluster.fit_score * 100}%` }}
                                />
                              </div>
                              <span className="text-sm font-semibold text-slate-700">
                                {Math.round(cluster.fit_score * 100)}%
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {cluster.blocked && (
                        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                          <div className="flex items-start gap-2">
                            <AlertTriangle className="h-5 w-5 text-red-600 mt-0.5" />
                            <div>
                              <p className="font-semibold text-red-900 mb-1">This cluster may not align well with your profile</p>
                              <p className="text-sm text-red-700">Consider exploring other clusters that better match your strengths</p>
                            </div>
                          </div>
                        </div>
                      )}

                      {cluster.why_fit && cluster.why_fit.length > 0 && (
                        <div className="mb-4">
                          <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4 text-green-600" />
                            Why This Cluster Fits:
                          </h4>
                          <ul className="space-y-1">
                            {cluster.why_fit.map((reason, reasonIdx) => (
                              <li key={reasonIdx} className="flex items-start gap-2 text-sm text-slate-700">
                                <span className="text-green-600 mt-1">•</span>
                                <span>{reason}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {cluster.evidence && cluster.evidence.length > 0 && (
                        <div className="mb-4">
                          <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
                            <FileText className="h-4 w-4 text-blue-600" />
                            Evidence:
                          </h4>
                          <ul className="space-y-1">
                            {cluster.evidence.map((evidence, evidenceIdx) => (
                              <li key={evidenceIdx} className="flex items-start gap-2 text-sm text-slate-700">
                                <span className="text-blue-600 mt-1">✓</span>
                                <span>{evidence}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {cluster.what_demands && cluster.what_demands.length > 0 && (
                        <div className="mb-4">
                          <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
                            <Target className="h-4 w-4 text-indigo-600" />
                            What This Cluster Demands:
                          </h4>
                          <ul className="space-y-1">
                            {cluster.what_demands.map((demand, demandIdx) => (
                              <li key={demandIdx} className="flex items-start gap-2 text-sm text-slate-700">
                                <span className="text-indigo-600 mt-1">→</span>
                                <span>{demand}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {cluster.what_to_watch && cluster.what_to_watch.length > 0 && (
                        <div className="mb-4">
                          <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
                            <AlertTriangle className="h-4 w-4 text-amber-600" />
                            What to Watch:
                          </h4>
                          <ul className="space-y-1">
                            {cluster.what_to_watch.map((warning, warningIdx) => (
                              <li key={warningIdx} className="flex items-start gap-2 text-sm text-amber-700">
                                <span className="text-amber-600 mt-1">⚠</span>
                                <span>{warning}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {cluster.parent_conversation_points && cluster.parent_conversation_points.length > 0 && (
                        <div className="mb-4 mt-4 pt-4 border-t border-slate-200 bg-purple-50 rounded-lg p-4">
                          <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
                            <Users className="h-4 w-4 text-purple-600" />
                            Talking to Parents About This Path:
                          </h4>
                          <ul className="space-y-1">
                            {cluster.parent_conversation_points.map((point, pointIdx) => (
                              <li key={pointIdx} className="flex items-start gap-2 text-sm text-slate-700">
                                <span className="text-purple-600 mt-1">•</span>
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {(aiDescriptions as BBAY3AIDescriptions)?.careerClusters?.find(c => c.cluster_id === cluster.cluster_id) && (
                        <div className="mt-4 pt-4 border-t border-slate-200">
                          <p className="text-sm text-slate-600 italic">
                            {(aiDescriptions as BBAY3AIDescriptions).careerClusters.find(c => c.cluster_id === cluster.cluster_id)?.summary}
                          </p>
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.section>
        )}

        {/* YEAR 3: Career Clusters (Legacy - keep for backward compatibility) */}
        {isYear3 && (aiDescriptions as BBAY3AIDescriptions)?.careerClusters && (aiDescriptions as BBAY3AIDescriptions).careerClusters.length > 0 && 
         !(analytics as BBAY3Analytics)?.career_clusters && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-12"
          >
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-slate-200">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-purple-100 rounded-lg">
                  <Target className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Career Clusters</h2>
                  <p className="text-slate-600">Paths that align with your profile</p>
                </div>
              </div>
              
              <div className="grid md:grid-cols-1 gap-6">
                {(aiDescriptions as BBAY3AIDescriptions).careerClusters.map((cluster, idx) => {
                  const analyticsCluster = (analytics as BBAY3Analytics).career_clusters?.find(c => c.cluster_id === cluster.cluster_id);
                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + idx * 0.1 }}
                      className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-6 border border-slate-200"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xl font-bold text-slate-900">{cluster.name}</h3>
                        <div className="flex items-center gap-3">
                          <span className="text-2xl font-bold text-purple-600">
                            {analyticsCluster ? Math.round(analyticsCluster.fit_score * 100) : 0}%
                          </span>
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${
                            analyticsCluster?.access_friction === 'low' ? 'bg-green-100 text-green-700' :
                            analyticsCluster?.access_friction === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-red-100 text-red-700'
                          }`}>
                            {analyticsCluster?.access_friction} friction
                          </span>
                        </div>
                      </div>
                      <p className="text-slate-700 mb-4">{cluster.summary}</p>
                      <StructuredDescriptionDisplay structured={cluster.structured} compact={true} />
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.section>
        )}

        {/* YEAR 3: Access Reality */}
        {isYear3 && (aiDescriptions as BBAY3AIDescriptions)?.accessReality && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-12"
          >
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-slate-200">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <MapPin className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Access Reality</h2>
                  <p className="text-slate-600">Your environment and access channels</p>
                </div>
              </div>
              
              <div className="mb-6">
                <p className="text-slate-700 text-lg leading-relaxed mb-4">
                  {(aiDescriptions as BBAY3AIDescriptions).accessReality.summary}
                </p>
                
                {/* Access Reality Bar Chart */}
                {(analytics as BBAY3Analytics).access_reality && (
                  <div className="mb-6">
                    <AnalyticsBarChart
                      data={[
                        {
                          name: 'Campus Leverage',
                          value: (analytics as BBAY3Analytics).access_reality.campus_leverage === 'high' ? 0.8 :
                                 (analytics as BBAY3Analytics).access_reality.campus_leverage === 'moderate' ? 0.5 : 0.2,
                        },
                        {
                          name: 'Network Density',
                          value: (analytics as BBAY3Analytics).access_reality.network_density === 'high' ? 0.8 :
                                 (analytics as BBAY3Analytics).access_reality.network_density === 'moderate' ? 0.5 : 0.2,
                        },
                        {
                          name: 'Recruiter Exposure',
                          value: (analytics as BBAY3Analytics).access_reality.recruiter_exposure === 'strong' ? 0.9 :
                                 (analytics as BBAY3Analytics).access_reality.recruiter_exposure === 'moderate' ? 0.6 :
                                 (analytics as BBAY3Analytics).access_reality.recruiter_exposure === 'weak' ? 0.3 : 0.1,
                        },
                        {
                          name: 'Self-Initiative Dependency',
                          value: (analytics as BBAY3Analytics).access_reality.self_initiative_dependency === 'high' ? 0.8 :
                                 (analytics as BBAY3Analytics).access_reality.self_initiative_dependency === 'moderate' ? 0.5 : 0.2,
                        },
                      ]}
                      height={250}
                      colors={['#3b82f6']}
                    />
                  </div>
                )}
                
                <div className="grid md:grid-cols-2 gap-4 mb-6">
                  <div className="bg-slate-50 rounded-xl p-4">
                    <p className="text-sm text-slate-600 mb-1">Campus Leverage</p>
                    <p className="text-lg font-semibold text-slate-900 capitalize">
                      {(analytics as BBAY3Analytics).access_reality.campus_leverage}
                    </p>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-4">
                    <p className="text-sm text-slate-600 mb-1">Network Density</p>
                    <p className="text-lg font-semibold text-slate-900 capitalize">
                      {(analytics as BBAY3Analytics).access_reality.network_density}
                    </p>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-4">
                    <p className="text-sm text-slate-600 mb-1">Recruiter Exposure</p>
                    <p className="text-lg font-semibold text-slate-900 capitalize">
                      {(analytics as BBAY3Analytics).access_reality.recruiter_exposure}
                    </p>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-4">
                    <p className="text-sm text-slate-600 mb-1">Self-Initiative Dependency</p>
                    <p className="text-lg font-semibold text-slate-900 capitalize">
                      {(analytics as BBAY3Analytics).access_reality.self_initiative_dependency}
                    </p>
                  </div>
                </div>
              </div>

              <StructuredDescriptionDisplay structured={(aiDescriptions as BBAY3AIDescriptions).accessReality.structured} />
            </div>
          </motion.section>
        )}

        {/* YEAR 3: MBA Dependence */}
        {isYear3 && (aiDescriptions as BBAY3AIDescriptions)?.mbaDependence && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mb-12"
          >
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl shadow-lg p-8 border border-amber-200">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-amber-200 rounded-lg">
                  <GraduationCap className="h-6 w-6 text-amber-700" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">MBA Dependence Risk</h2>
                  <p className="text-slate-600">Understanding your MBA decision</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
                {/* Gauge Chart */}
                <div className="flex justify-center">
                  <GaugeChart
                    value={(analytics as BBAY3Analytics).mba_dependence_risk.score / 100}
                    height={250}
                    label={`${(analytics as BBAY3Analytics).mba_dependence_risk.band} Risk`}
                    color={
                      (analytics as BBAY3Analytics).mba_dependence_risk.score < 40
                        ? '#10b981'
                        : (analytics as BBAY3Analytics).mba_dependence_risk.score < 70
                        ? '#f59e0b'
                        : '#ef4444'
                    }
                  />
                </div>
                
                {/* Text Info */}
                <div>
                  <div className="mb-4">
                    <div className="text-5xl font-bold text-amber-600 mb-2">
                      {(analytics as BBAY3Analytics).mba_dependence_risk.score}%
                    </div>
                    <p className="text-sm text-slate-600 capitalize mb-2">
                      {(analytics as BBAY3Analytics).mba_dependence_risk.band} Risk
                    </p>
                    <p className="text-lg text-slate-700 font-medium">
                      {(analytics as BBAY3Analytics).mba_dependence_risk.reason}
                    </p>
                  </div>
                  <p className="text-slate-700 text-lg leading-relaxed">
                    {(aiDescriptions as BBAY3AIDescriptions).mbaDependence.summary}
                  </p>
                </div>
              </div>

              <StructuredDescriptionDisplay structured={(aiDescriptions as BBAY3AIDescriptions).mbaDependence.structured} />
            </div>
          </motion.section>
        )}

        {/* YEAR 3: Strengths */}
        {isYear3 && (aiDescriptions as BBAY3AIDescriptions)?.strengths && (aiDescriptions as BBAY3AIDescriptions).strengths.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mb-12"
          >
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-slate-200">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-green-100 rounded-lg">
                  <Sparkles className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Your Strengths</h2>
                  <p className="text-slate-600">Evidence-based strengths from your profile</p>
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                {(aiDescriptions as BBAY3AIDescriptions).strengths.map((strength, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 + idx * 0.1 }}
                    className="bg-gradient-to-br from-green-50 to-white rounded-xl p-5 border border-green-200"
                  >
                    <h4 className="font-semibold text-slate-900 mb-3">{strength.strength_name}</h4>
                    <p className="text-slate-700 mb-3">{strength.summary}</p>
                    <StructuredDescriptionDisplay structured={strength.structured} compact={true} />
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.section>
        )}

        {/* YEAR 3: Primary Risk */}
        {isYear3 && (aiDescriptions as BBAY3AIDescriptions)?.primaryRisk && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mb-12"
          >
            <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl shadow-lg p-8 border border-red-200">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-red-200 rounded-lg">
                  <AlertTriangle className="h-6 w-6 text-red-700" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Primary Risk</h2>
                  <p className="text-slate-600">What to be mindful of</p>
                </div>
              </div>
              
              <div className="mb-6">
                <div className="flex items-center gap-4 mb-4">
                  <span className={`px-4 py-2 rounded-full text-sm font-semibold capitalize ${
                    (analytics as BBAY3Analytics).primary_risk.severity === 'high' ? 'bg-red-200 text-red-800' :
                    (analytics as BBAY3Analytics).primary_risk.severity === 'moderate' ? 'bg-yellow-200 text-yellow-800' :
                    'bg-blue-200 text-blue-800'
                  }`}>
                    {(analytics as BBAY3Analytics).primary_risk.severity} Risk
                  </span>
                  <p className="text-lg font-semibold text-slate-900">
                    {(analytics as BBAY3Analytics).primary_risk.risk_type}
                  </p>
                </div>
                <p className="text-slate-700 text-lg leading-relaxed mb-2">
                  {(analytics as BBAY3Analytics).primary_risk.description}
                </p>
                <p className="text-slate-700 text-lg leading-relaxed">
                  {(aiDescriptions as BBAY3AIDescriptions).primaryRisk.summary}
                </p>
              </div>

              <StructuredDescriptionDisplay structured={(aiDescriptions as BBAY3AIDescriptions).primaryRisk.structured} />
            </div>
          </motion.section>
        )}

        {/* YEAR 3: Personalized Recommendations */}
        {isYear3 && (aiDescriptions as BBAY3AIDescriptions)?.personalizedRecommendations && (aiDescriptions as BBAY3AIDescriptions).personalizedRecommendations.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="mb-12"
          >
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-slate-200">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-purple-100 rounded-lg">
                  <Rocket className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Personalized Recommendations</h2>
                  <p className="text-slate-600">Actionable steps based on your profile</p>
                </div>
              </div>
              
              <div className="space-y-4">
                {(aiDescriptions as BBAY3AIDescriptions).personalizedRecommendations.map((rec, idx) => {
                  const analyticsRec = (analytics as BBAY3Analytics).personalized_recommendations.find(r => r.recommendation === rec.recommendation);
                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1.0 + idx * 0.1 }}
                      className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-6 border border-slate-200"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="text-lg font-semibold text-slate-900">{rec.recommendation}</h4>
                        {analyticsRec && (
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            analyticsRec.priority === 'high' ? 'bg-red-100 text-red-700' :
                            analyticsRec.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-blue-100 text-blue-700'
                          }`}>
                            {analyticsRec.priority} priority
                          </span>
                        )}
                      </div>
                      <p className="text-slate-700 mb-4">{rec.summary}</p>
                      <StructuredDescriptionDisplay structured={rec.structured} compact={true} />
                      {analyticsRec && analyticsRec.action_items.length > 0 && (
                        <div className="mt-4 pt-4 border-t border-slate-200">
                          <p className="text-sm font-semibold text-slate-700 mb-2">Action Items:</p>
                          <ul className="space-y-1">
                            {analyticsRec.action_items.map((item, itemIdx) => (
                              <li key={itemIdx} className="flex items-start gap-2 text-sm text-slate-600">
                                <span className="text-purple-600 mt-1">→</span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.section>
        )}

        {/* Adjustment Rhythm & Learning Orientation Cards - YEAR 1 ONLY */}
        {isYear1 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid md:grid-cols-2 gap-6 mb-12"
        >
          <div className="bg-white rounded-xl shadow-lg p-6 border border-slate-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-green-100 rounded-lg">
                <TrendingUp className="h-5 w-5 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Adjustment Rhythm</h3>
            </div>
            {(analytics as BBAY1Analytics).adjustment_rhythm && (
              <div className="mb-4">
                <AnalyticsPieChart
                  data={[
                    {
                      name: 'Settling In',
                      value: (analytics as BBAY1Analytics).adjustment_rhythm === 'settling_in' ? 1 : 0,
                      color: '#10b981',
                    },
                    {
                      name: 'Still Adjusting',
                      value: (analytics as BBAY1Analytics).adjustment_rhythm === 'still_adjusting' ? 1 : 0,
                      color: '#3b82f6',
                    },
                    {
                      name: 'Overwhelmed',
                      value: (analytics as BBAY1Analytics).adjustment_rhythm === 'overwhelmed' ? 1 : 0,
                      color: '#ef4444',
                    },
                  ].filter(item => item.value > 0)}
                  height={150}
                  showLegend={false}
                  innerRadius={40}
                  outerRadius={70}
                />
              </div>
            )}
            <p className="text-2xl font-semibold text-slate-700 capitalize mb-2">
              {(analytics as BBAY1Analytics).adjustment_rhythm.replace('_', ' ')}
            </p>
            <p className="text-slate-600 text-sm">
              {(analytics as BBAY1Analytics).adjustment_rhythm === 'settling_in' && 'You\'re finding your rhythm and building structure.'}
              {(analytics as BBAY1Analytics).adjustment_rhythm === 'still_adjusting' && 'You\'re in the process of adjusting to college life.'}
              {(analytics as BBAY1Analytics).adjustment_rhythm === 'overwhelmed' && 'College feels heavier than expected. This is common and temporary.'}
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border border-slate-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-purple-100 rounded-lg">
                <BookOpen className="h-5 w-5 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Learning Orientation</h3>
            </div>
            {(analytics as BBAY1Analytics).learning_orientation && (
              <div className="mb-4">
                <AnalyticsPieChart
                  data={[
                    {
                      name: 'Active',
                      value: (analytics as BBAY1Analytics).learning_orientation === 'active' ? 1 : 0,
                      color: '#10b981',
                    },
                    {
                      name: 'Mixed',
                      value: (analytics as BBAY1Analytics).learning_orientation === 'mixed' ? 1 : 0,
                      color: '#3b82f6',
                    },
                    {
                      name: 'Passive',
                      value: (analytics as BBAY1Analytics).learning_orientation === 'passive' ? 1 : 0,
                      color: '#f59e0b',
                    },
                  ].filter(item => item.value > 0)}
                  height={150}
                  showLegend={false}
                  innerRadius={40}
                  outerRadius={70}
                />
              </div>
            )}
            <p className="text-2xl font-semibold text-slate-700 capitalize mb-2">
              {(analytics as BBAY1Analytics).learning_orientation}
            </p>
            <p className="text-slate-600 text-sm">
              {(analytics as BBAY1Analytics).learning_orientation === 'active' && 'You engage actively with learning materials.'}
              {(analytics as BBAY1Analytics).learning_orientation === 'mixed' && 'Your learning style is developing.'}
              {(analytics as BBAY1Analytics).learning_orientation === 'passive' && 'You\'re still finding your learning approach.'}
            </p>
          </div>
        </motion.div>
        )}

        {/* Primary Insight - YEAR 1 ONLY */}
        {isYear1 && (aiDescriptions as BBAY1AIDescriptions)?.primaryInsight && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-12"
          >
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl shadow-lg p-8 border border-blue-200">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-blue-200 rounded-lg">
                  <Lightbulb className="h-6 w-6 text-blue-700" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Primary Insight</h2>
                  <p className="text-slate-600">Your main adjustment pattern</p>
                </div>
              </div>
              
              <div className="mb-6">
                <p className="text-xl font-semibold text-slate-900 mb-2">
                  {(aiDescriptions as BBAY1AIDescriptions).primaryInsight.label}
                </p>
              </div>

              <StructuredDescriptionDisplay structured={(aiDescriptions as BBAY1AIDescriptions).primaryInsight.structured} />
            </div>
          </motion.section>
        )}

        {/* Focus Areas for Next Year - YEAR 1 ONLY */}
        {isYear1 && (aiDescriptions as BBAY1AIDescriptions)?.focusAreas && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mb-12"
          >
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-slate-200">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-amber-100 rounded-lg">
                  <Target className="h-6 w-6 text-amber-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Focus Areas for Next Year</h2>
                  <p className="text-slate-600">What to focus on to build stronger foundations</p>
                </div>
              </div>
              
              <div className="mb-6">
                <p className="text-slate-700 text-lg leading-relaxed">
                  {(aiDescriptions as BBAY1AIDescriptions).focusAreas.summary}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {(aiDescriptions as BBAY1AIDescriptions).focusAreas.areas.map((area, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + idx * 0.1 }}
                    className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-5 border border-slate-200"
                  >
                    <h4 className="font-semibold text-slate-900 mb-2">{area.area}</h4>
                    <p className="text-slate-700 text-sm mb-2">{area.description}</p>
                    <p className="text-slate-600 text-xs italic">{area.why_important}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.section>
        )}

        {/* Enhanced Career Paths - YEAR 1 ONLY */}
        {isYear1 && (analytics as BBAY1Analytics)?.career_paths && (analytics as BBAY1Analytics).career_paths.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mb-12"
          >
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-slate-200">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-indigo-100 rounded-lg">
                  <Briefcase className="h-6 w-6 text-indigo-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Career Path Exploration</h2>
                  <p className="text-slate-600">Based on your profile, here are paths to explore</p>
                </div>
              </div>

              <div className="space-y-6">
                {(analytics as BBAY1Analytics).career_paths.slice(0, 6).map((path, idx) => {
                  const careerPath = getBBACareerPathById(path.path_id);
                  const alignmentColors = {
                    strong: 'bg-green-100 text-green-800 border-green-300',
                    moderate: 'bg-yellow-100 text-yellow-800 border-yellow-300',
                    exploratory: 'bg-blue-100 text-blue-800 border-blue-300',
                  };
                  
                  return (
                    <motion.div
                      key={path.path_id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.7 + idx * 0.1 }}
                      className={`bg-gradient-to-br from-slate-50 to-white rounded-xl p-6 border-2 ${
                        path.blocked ? 'border-red-300 bg-red-50' : 'border-slate-200'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-start gap-4 flex-1">
                          <div className="text-3xl">💼</div>
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="text-xl font-bold text-slate-900">
                                {careerPath?.title || path.path_id.replace(/_/g, ' ')}
                              </h3>
                              <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${alignmentColors[path.alignment]}`}>
                                {path.alignment.toUpperCase()}
                              </span>
                              {path.blocked && (
                                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-800 border border-red-300">
                                  BLOCKED
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-2 mb-2">
                              <span className="text-sm text-slate-600">Fit Score:</span>
                              <div className="flex-1 bg-slate-200 rounded-full h-2 max-w-[200px]">
                                <div 
                                  className={`h-2 rounded-full ${
                                    path.alignment === 'strong' ? 'bg-green-500' :
                                    path.alignment === 'moderate' ? 'bg-yellow-500' : 'bg-blue-500'
                                  }`}
                                  style={{ width: `${path.fit_score * 100}%` }}
                                />
                              </div>
                              <span className="text-sm font-semibold text-slate-700">
                                {Math.round(path.fit_score * 100)}%
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {path.blocked && (
                        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                          <div className="flex items-start gap-2">
                            <AlertTriangle className="h-5 w-5 text-red-600 mt-0.5" />
                            <div>
                              <p className="font-semibold text-red-900 mb-1">This path may not align well with your profile</p>
                              <p className="text-sm text-red-700">Consider exploring other paths that better match your strengths</p>
                            </div>
                          </div>
                        </div>
                      )}

                      {path.why_fit && path.why_fit.length > 0 && (
                        <div className="mb-4">
                          <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4 text-green-600" />
                            Why This Might Fit:
                          </h4>
                          <ul className="space-y-1">
                            {path.why_fit.map((reason, reasonIdx) => (
                              <li key={reasonIdx} className="flex items-start gap-2 text-sm text-slate-700">
                                <span className="text-green-600 mt-1">•</span>
                                <span>{reason}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {path.what_demands && path.what_demands.length > 0 && (
                        <div className="mb-4">
                          <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
                            <Target className="h-4 w-4 text-blue-600" />
                            What This Path Demands:
                          </h4>
                          <ul className="space-y-1">
                            {path.what_demands.map((demand, demandIdx) => (
                              <li key={demandIdx} className="flex items-start gap-2 text-sm text-slate-700">
                                <span className="text-blue-600 mt-1">→</span>
                                <span>{demand}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {path.what_to_watch && path.what_to_watch.length > 0 && (
                        <div className="mb-4">
                          <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
                            <AlertTriangle className="h-4 w-4 text-amber-600" />
                            What to Watch:
                          </h4>
                          <ul className="space-y-1">
                            {path.what_to_watch.map((warning, warningIdx) => (
                              <li key={warningIdx} className="flex items-start gap-2 text-sm text-amber-700">
                                <span className="text-amber-600 mt-1">⚠</span>
                                <span>{warning}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {(aiDescriptions as BBAY1AIDescriptions)?.careerPathInsights?.find(p => p.path_id === path.path_id) && (
                        <div className="mt-4 pt-4 border-t border-slate-200">
                          <p className="text-sm text-slate-600 italic">
                            {(aiDescriptions as BBAY1AIDescriptions).careerPathInsights.find(p => p.path_id === path.path_id)?.summary}
                          </p>
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.section>
        )}

        {/* Career Path Insights - YEAR 1 ONLY (Legacy - keep for backward compatibility) */}
        {isYear1 && (aiDescriptions as BBAY1AIDescriptions)?.careerPathInsights && (aiDescriptions as BBAY1AIDescriptions).careerPathInsights.length > 0 && 
         !(analytics as BBAY1Analytics)?.career_paths && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mb-12"
          >
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-slate-200">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-indigo-100 rounded-lg">
                  <Briefcase className="h-6 w-6 text-indigo-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Career Path Insights</h2>
                  <p className="text-slate-600">Based on your profile, here are paths to explore</p>
                </div>
              </div>

              <div className="space-y-6">
                {(aiDescriptions as BBAY1AIDescriptions).careerPathInsights.map((path, idx) => {
                  const careerPath = getBBACareerPathById(path.path_id);
                  return (
                    <motion.div
                      key={path.path_id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.7 + idx * 0.1 }}
                      className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-6 border border-slate-200"
                    >
                      <div className="flex items-start gap-4 mb-4">
                        <div className="text-3xl">💼</div>
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-slate-900 mb-1">
                            {careerPath?.title || path.path_id}
                          </h3>
                          <p className="text-slate-600 text-sm mb-3">{path.summary}</p>
                        </div>
                      </div>

                      <div className="mb-4">
                        <h4 className="font-semibold text-slate-900 mb-2">Why This Might Fit:</h4>
                        <ul className="space-y-1">
                          {path.why_this_might_fit.map((reason, reasonIdx) => (
                            <li key={reasonIdx} className="flex items-start gap-2 text-sm text-slate-700">
                              <span className="text-blue-600 mt-1">•</span>
                              <span>{reason}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-semibold text-slate-900 mb-2">How to Explore:</h4>
                        <ul className="space-y-1">
                          {path.how_to_explore.map((step, stepIdx) => (
                            <li key={stepIdx} className="flex items-start gap-2 text-sm text-slate-700">
                              <span className="text-purple-600 mt-1">→</span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.section>
        )}

        {/* Simulation Invitation */}
        {eligibleSimulationPaths.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mb-12"
          >
            <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl shadow-lg p-8 border border-purple-200 text-center">
              <div className="mb-6">
                <Sparkles className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-slate-900 mb-2">
                  Explore Orientation Patterns
                </h2>
                <p className="text-slate-600">
                  See how different adjustment patterns typically play out over time
                </p>
              </div>
              
              <button
                onClick={() => router.push(`/graduate-analytics/simulation/select?branch=BBA&year=${yearContext.year}`)}
                className="px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-semibold hover:from-purple-700 hover:to-blue-700 transition-all shadow-lg flex items-center gap-2 mx-auto"
              >
                <Rocket className="h-5 w-5" />
                <span>Explore Simulation Paths</span>
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </motion.section>
        )}

        {/* Career Stimulations - YEAR 1 ONLY */}
        {isYear1 && eligibleCareerStimulations.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="mb-12"
          >
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-slate-200">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-green-100 rounded-lg">
                  <Zap className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Profile-Based Career Stimulations</h2>
                  <p className="text-slate-600">Actionable insights for your top career paths</p>
                </div>
              </div>

              <div className="space-y-6">
                {eligibleCareerStimulations.slice(0, 3).map((careerPath, idx) => {
                  return (
                    <motion.div
                      key={careerPath.path_id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.0 + idx * 0.1 }}
                      className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-6 border border-slate-200"
                    >
                      <div className="flex items-start gap-4 mb-4">
                        <div className="text-3xl">💼</div>
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-slate-900 mb-1">
                            {careerPath.title}
                          </h3>
                          <p className="text-slate-600 text-sm">{careerPath.description}</p>
                        </div>
                      </div>

                      {careerPath.skills && careerPath.skills.length > 0 && (
                        <div className="space-y-4">
                          <div>
                            <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
                              <Target className="h-4 w-4 text-blue-600" />
                              Key Skills
                            </h4>
                            <ul className="list-disc list-inside text-slate-700 text-sm space-y-1">
                              {careerPath.skills.map((skill, skillIdx) => (
                                <li key={skillIdx}>{skill}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      )}
                      {careerPath.opportunities && careerPath.opportunities.length > 0 && (
                        <div className="mt-4">
                          <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
                            <Compass className="h-4 w-4 text-purple-600" />
                            Opportunities
                          </h4>
                          <ul className="list-disc list-inside text-slate-700 text-sm space-y-1">
                            {careerPath.opportunities.map((opp, oppIdx) => (
                              <li key={oppIdx}>{opp}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.section>
        )}

        {/* Footer CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
          className="text-center mb-12"
        >
          <p className="text-slate-600 mb-4">
            Remember: This is about exploration, not commitment. Take your time to understand yourself better.
          </p>
          <button
            onClick={() => router.push("/graduate-analytics/questions")}
            className="px-6 py-3 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-colors"
          >
            Retake Assessment
          </button>
        </motion.div>

        {/* Path Stimulation CTA - Year 1 */}
        {analyticsData && 'career_path_signals' in analyticsData && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-r from-blue-500 to-indigo-500 rounded-3xl shadow-2xl p-8 sm:p-12 text-center text-white mb-12"
          >
            <div className="max-w-3xl mx-auto">
              <div className="text-5xl mb-4">🌱</div>
              <h3 className="text-2xl font-bold mb-4">Explore Your Career Paths</h3>
              <p className="text-white/90 mb-2 max-w-2xl mx-auto text-lg">
                Get personalized, in-depth career path analysis tailored to your Year 1 profile
              </p>
              <p className="text-white/80 mb-6 max-w-2xl mx-auto text-sm">
                AI-powered insights on exploration, awareness building, and early career discovery. No pressure, just awareness.
              </p>
              <button
                onClick={() => {
                  router.push("/graduate-analytics/bba-y1/path-stimulation");
                }}
                className="px-8 py-4 bg-white text-blue-600 font-semibold rounded-xl hover:bg-blue-50 transition shadow-lg text-lg flex items-center gap-2 mx-auto"
              >
                Explore Career Paths
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </motion.div>
        )}

        {/* Path Stimulation CTA - Year 2 */}
        {analyticsData && 'career_intentions' in analyticsData && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-r from-blue-500 to-indigo-500 rounded-3xl shadow-2xl p-8 sm:p-12 text-center text-white mb-12"
          >
            <div className="max-w-3xl mx-auto">
              <div className="text-5xl mb-4">🎯</div>
              <h3 className="text-2xl font-bold mb-4">Explore Your Career Paths</h3>
              <p className="text-white/90 mb-2 max-w-2xl mx-auto text-lg">
                Get personalized, in-depth career path analysis tailored to your Year 2 profile
              </p>
              <p className="text-white/80 mb-6 max-w-2xl mx-auto text-sm">
                AI-powered insights on internships, skill building, and career exploration. Test fit and build capabilities.
              </p>
              <button
                onClick={() => {
                  router.push("/graduate-analytics/bba-y2/path-stimulation");
                }}
                className="px-8 py-4 bg-white text-blue-600 font-semibold rounded-xl hover:bg-blue-50 transition shadow-lg text-lg flex items-center gap-2 mx-auto"
              >
                Explore Career Paths
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </motion.div>
        )}

        {/* Path Stimulation CTA - Year 3 Only */}
        {analyticsData && 'career_clusters' in analyticsData && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-r from-blue-500 to-indigo-500 rounded-3xl shadow-2xl p-8 sm:p-12 text-center text-white mb-12"
          >
            <div className="max-w-3xl mx-auto">
              <div className="text-5xl mb-4">🎯</div>
              <h3 className="text-2xl font-bold mb-4">Explore Your Career Paths</h3>
              <p className="text-white/90 mb-2 max-w-2xl mx-auto text-lg">
                Get personalized, in-depth career path analysis tailored to your Year 3 profile
              </p>
              <p className="text-white/80 mb-6 max-w-2xl mx-auto text-sm">
                AI-powered insights on job vs MBA decisions, salary reality, and placement strategies. Based on your analytics profile.
              </p>
              <button
                onClick={() => {
                  router.push("/graduate-analytics/bba-y3/path-stimulation");
                }}
                className="px-8 py-4 bg-white text-blue-600 font-semibold rounded-xl hover:bg-blue-50 transition shadow-lg text-lg flex items-center gap-2 mx-auto"
              >
                Explore Career Paths
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
    </ErrorBoundary>
  );
}

