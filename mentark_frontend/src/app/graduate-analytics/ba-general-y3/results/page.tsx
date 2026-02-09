"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Download,
  Share2,
  Sparkles,
  Brain,
  BookOpen,
  Heart,
  Users,
  Target,
  TrendingUp,
  Lightbulb,
  CheckCircle2,
  AlertCircle,
  Clock,
  MessageSquare,
  BarChart3,
  Eye,
  EyeOff,
  Compass,
} from "lucide-react";
import { BAY3Analytics } from "@/lib/analytics/ba-general-y3/types";
import { BAY3AIDescriptions } from "@/lib/ai/baY3AILanguageLayer";
import { getSimulationForCategory, WHAT_I_WISH_I_KNEW, getNext30DaysActions, BOUNDARY_STATEMENT, CTA_CONTENT } from "@/lib/analytics/ba-general-y3/content";
import { computeCategories } from "@/lib/analytics/ba-general-y3/categories";

export default function BAY3ResultsPage() {
  const router = useRouter();
  const [analytics, setAnalytics] = useState<BAY3Analytics | null>(null);
  const [aiDescriptions, setAiDescriptions] = useState<BAY3AIDescriptions | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showParentSummary, setShowParentSummary] = useState(false);
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    // Get user_id from URL or sessionStorage
    const urlParams = new URLSearchParams(window.location.search);
    const userIdParam = urlParams.get('user_id');
    const storedUserId = sessionStorage.getItem('user_id');
    const currentUserId = userIdParam || storedUserId;

    if (currentUserId) {
      setUserId(currentUserId);
      fetchAnalytics(currentUserId);
    } else {
      // Fallback to sessionStorage analytics (for backward compatibility)
      const storedAnalytics = sessionStorage.getItem("ba-y3-analytics");
      
      if (!storedAnalytics) {
        setError("No analytics data found. Please complete the assessment first.");
        setLoading(false);
        return;
      }

      try {
        const data = JSON.parse(storedAnalytics);
        setAnalytics(data);
        if (data.aiDescriptions) {
          setAiDescriptions(data.aiDescriptions);
        }
        setLoading(false);
      } catch (err) {
        setError("Failed to load analytics data.");
        setLoading(false);
      }
    }
  }, []);

  const fetchAnalytics = async (userId: string) => {
    try {
      const response = await fetch(`/api/analytics/ba-general-y3?user_id=${userId}`);
      
      if (!response.ok) {
        throw new Error(`Failed to fetch analytics: ${response.statusText}`);
      }

      const result = await response.json();
      
      if (result.success && result.data) {
        setAnalytics(result.data);
        setAiDescriptions(result.data.aiDescriptions || null);
        // Store in sessionStorage for backward compatibility
        sessionStorage.setItem("ba-y3-analytics", JSON.stringify(result.data));
      } else {
        throw new Error("Invalid response from analytics API");
      }
    } catch (err) {
      console.error("Failed to fetch analytics:", err);
      setError(err instanceof Error ? err.message : "Failed to load analytics");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-[var(--color-electric)] mx-auto mb-4"></div>
          <p className="text-slate-600 text-lg">Loading your insights...</p>
        </div>
      </div>
    );
  }

  if (error || !analytics) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 flex items-center justify-center">
        <div className="text-center max-w-md">
          <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-slate-900 mb-2">Unable to Load Results</h1>
          <p className="text-slate-600 mb-6">{error || "Analytics data not found"}</p>
          <button
            onClick={() => router.push("/graduate-analytics/ba-general-y3")}
            className="px-6 py-3 bg-[var(--color-electric)] text-white rounded-xl font-medium hover:shadow-lg transition"
          >
            Start Assessment
          </button>
        </div>
      </div>
    );
  }

  const recommendedCategories = analytics.categories
    .filter(c => c.alignment !== 'exploratory')
    .slice(0, 3)
    .map(c => c.id);
  const next30DaysActions = getNext30DaysActions(
    analytics.readiness_indicators.decision_readiness,
    recommendedCategories
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-200 shadow-sm">
        <div className="mx-auto max-w-7xl px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push("/graduate-analytics/questions")}
              className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Back</span>
            </button>
            
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-sky)] text-white">
                <Sparkles className="h-5 w-5" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-sky)] bg-clip-text text-transparent">
                Your Readiness Snapshot
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowParentSummary(!showParentSummary)}
                className="p-2 rounded-lg hover:bg-slate-100 transition"
                title="Toggle parent summary"
              >
                {showParentSummary ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8">
        {/* Subtext */}
        <p className="text-center text-slate-600 mb-8 max-w-2xl mx-auto">
          This reflects how you think, work, and handle uncertainty at this stage of your life.
        </p>

        {/* Core Insight Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {analytics.insight_cards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200"
            >
              <h3 className="font-bold text-lg text-slate-900 mb-3">{card.title}</h3>
              <p className="text-slate-700 mb-4 leading-relaxed">{card.insight}</p>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-100 rounded-full">
                <span className="text-sm font-medium text-slate-600">{card.descriptor}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* AI-Enhanced Interest Snapshot */}
        {aiDescriptions?.interestSnapshot ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-8 shadow-lg border border-indigo-200 mb-12"
          >
            <h2 className="text-2xl font-bold text-slate-900 mb-2 flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-indigo-600" />
              What Consistently Draws Your Attention
            </h2>
            <p className="text-slate-700 mb-6 leading-relaxed">{aiDescriptions.interestSnapshot.summary}</p>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-slate-900 mb-3">What This Means:</h3>
                <ul className="space-y-2">
                  {aiDescriptions.interestSnapshot.structured.what_this_means.map((item, idx) => (
                    <li key={idx} className="text-sm text-slate-700 flex items-start gap-2">
                      <span className="text-indigo-600 mt-1">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-3">How It Can Evolve:</h3>
                <ul className="space-y-2">
                  {aiDescriptions.interestSnapshot.structured.how_it_can_evolve.map((item, idx) => (
                    <li key={idx} className="text-sm text-slate-700 flex items-start gap-2">
                      <TrendingUp className="h-4 w-4 text-indigo-600 mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white rounded-2xl p-8 shadow-lg border border-slate-200 mb-12"
          >
            <h2 className="text-2xl font-bold text-slate-900 mb-2">What Consistently Draws Your Attention</h2>
            <p className="text-slate-600 mb-6">Interests don't decide careers—but they strongly influence satisfaction.</p>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-[var(--color-electric)]" />
                  Academic Curiosity
                </h4>
                <p className="text-slate-700">{analytics.interest_snapshot.academic_curiosity}</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-[var(--color-sky)]" />
                  Expression Style
                </h4>
                <p className="text-slate-700">{analytics.interest_snapshot.expression_style}</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
                  <Target className="h-5 w-5 text-[var(--color-rose)]" />
                  Engagement Pattern
                </h4>
                <p className="text-slate-700">{analytics.interest_snapshot.engagement_pattern}</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
                  <Heart className="h-5 w-5 text-[var(--color-amber)]" />
                  Motivation Driver
                </h4>
                <p className="text-slate-700">{analytics.interest_snapshot.motivation_driver}</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Synthesis Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 shadow-lg border border-blue-200 mb-12"
        >
          <h2 className="text-2xl font-bold text-slate-900 mb-4">{analytics.synthesis.title}</h2>
          <ul className="space-y-3">
            {analytics.synthesis.bullets.map((bullet, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <span className="text-slate-700 leading-relaxed">{bullet}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* AI-Enhanced Focus Areas */}
        {aiDescriptions?.focusAreas && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-8 shadow-lg border border-indigo-200 mb-12"
          >
            <h2 className="text-2xl font-bold text-slate-900 mb-2 flex items-center gap-2">
              <Target className="h-6 w-6 text-indigo-600" />
              Your Focus Areas
            </h2>
            <p className="text-slate-700 mb-6 leading-relaxed">{aiDescriptions.focusAreas.summary}</p>
            
            <div className="grid md:grid-cols-2 gap-6">
              {aiDescriptions.focusAreas.areas.map((area, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + idx * 0.1 }}
                  className="bg-white rounded-xl p-6 border border-indigo-200"
                >
                  <h3 className="font-bold text-slate-900 mb-2">{area.area}</h3>
                  <p className="text-sm text-slate-700 mb-3">{area.description}</p>
                  <div className="p-3 bg-indigo-50 rounded-lg">
                    <p className="text-xs font-semibold text-indigo-900 mb-1">Why This Matters:</p>
                    <p className="text-xs text-indigo-700">{area.why_important}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Readiness Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-white rounded-2xl p-8 shadow-lg border border-slate-200 mb-12"
        >
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Readiness Indicators</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 bg-slate-50 rounded-xl">
              <p className="text-sm text-slate-600 mb-1">Decision Readiness</p>
              <p className="text-lg font-semibold text-slate-900">{analytics.readiness_indicators.decision_readiness}</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl">
              <p className="text-sm text-slate-600 mb-1">Structure Need</p>
              <p className="text-lg font-semibold text-slate-900">{analytics.readiness_indicators.structure_need}</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl">
              <p className="text-sm text-slate-600 mb-1">Risk Appetite</p>
              <p className="text-lg font-semibold text-slate-900">{analytics.readiness_indicators.risk_appetite}</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl">
              <p className="text-sm text-slate-600 mb-1">Stability Preference</p>
              <p className="text-lg font-semibold text-slate-900">{analytics.readiness_indicators.stability_preference}</p>
            </div>
          </div>
        </motion.div>

        {/* Enhancement Sections */}
        {analytics.decision_readiness_vs_urgency && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="bg-white rounded-2xl p-8 shadow-lg border border-slate-200 mb-12"
          >
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Decision Readiness vs Urgency</h2>
            <div className="grid md:grid-cols-2 gap-6 mb-4">
              <div>
                <p className="text-sm text-slate-600 mb-1">Readiness</p>
                <p className="text-xl font-semibold text-slate-900">{analytics.decision_readiness_vs_urgency.readiness}</p>
              </div>
              <div>
                <p className="text-sm text-slate-600 mb-1">Urgency</p>
                <p className="text-xl font-semibold text-slate-900">{analytics.decision_readiness_vs_urgency.urgency}</p>
              </div>
            </div>
            <p className="text-slate-700 bg-blue-50 p-4 rounded-xl">{analytics.decision_readiness_vs_urgency.interpretation}</p>
          </motion.div>
        )}

        {analytics.time_sensitivity && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="bg-white rounded-2xl p-8 shadow-lg border border-slate-200 mb-12"
          >
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Decision Timeline Readiness</h2>
            <div className="flex items-center gap-4">
              <div className="text-4xl font-mono">{analytics.time_sensitivity.indicator}</div>
              <div>
                <p className="text-lg font-semibold text-slate-900 capitalize">{analytics.time_sensitivity.level} Time Sensitivity</p>
                <p className="text-sm text-slate-600">
                  {analytics.time_sensitivity.level === 'high' && 'You have time to explore'}
                  {analytics.time_sensitivity.level === 'moderate' && "You're ready to narrow focus"}
                  {analytics.time_sensitivity.level === 'low' && 'Decision support needed now'}
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Possibility Categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Directions That Tend to Align With You</h2>
          <div className="space-y-4">
            {analytics.categories
              .filter(c => c.alignment !== 'exploratory' || recommendedCategories.includes(c.id))
              .slice(0, 3)
              .map((category) => {
                // Find AI insight for this category
                const aiInsight = aiDescriptions?.categoryInsights?.find(
                  insight => insight.categoryId === category.id
                );
                
                return (
                  <CategoryCard
                    key={category.id}
                    category={category}
                    aiInsight={aiInsight}
                    isExpanded={expandedCategory === category.id}
                    onToggle={() => setExpandedCategory(expandedCategory === category.id ? null : category.id)}
                  />
                );
              })}
          </div>
        </motion.div>

        {/* AI-Enhanced Resource Searches */}
        {aiDescriptions?.resourceSearches && aiDescriptions.resourceSearches.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="bg-gradient-to-br from-slate-50 to-indigo-50 rounded-2xl p-8 shadow-lg border border-slate-200 mb-12"
          >
            <h2 className="text-2xl font-bold text-slate-900 mb-2 flex items-center gap-2">
              <Compass className="h-6 w-6 text-indigo-600" />
              Resources for Decision Support
            </h2>
            <p className="text-slate-600 mb-6">Personalized resource searches based on your profile for decision support and transition preparation.</p>
            
            <div className="grid md:grid-cols-2 gap-4">
              {aiDescriptions.resourceSearches.map((search, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.3 + idx * 0.1 }}
                  className="bg-white rounded-xl p-4 border border-slate-200 hover:shadow-md transition"
                >
                  <p className="text-sm font-semibold text-slate-900 mb-1">{search.description}</p>
                  <p className="text-xs text-slate-600 italic">"{search.query}"</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Next 30 Days */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 shadow-lg border border-green-200 mb-12"
        >
          <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Clock className="h-6 w-6 text-green-600" />
            Your Next 30 Days
          </h2>
          <p className="text-slate-600 mb-4">Based on your pattern, focus on:</p>
          <ul className="space-y-2">
            {next30DaysActions.map((action, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                <span className="text-slate-700">{action}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* What I Wish I Knew */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="bg-white rounded-2xl p-8 shadow-lg border border-slate-200 mb-12"
        >
          <h2 className="text-2xl font-bold text-slate-900 mb-4">What BA Year 3 Students Wish They Knew</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {WHAT_I_WISH_I_KNEW.map((insight, idx) => (
              <div key={idx} className="flex items-start gap-3 p-4 bg-slate-50 rounded-xl">
                <MessageSquare className="h-5 w-5 text-slate-400 mt-0.5 flex-shrink-0" />
                <p className="text-slate-700 text-sm">{insight}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Parent Summary (Toggleable) */}
        {showParentSummary && analytics.parent_summary && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 shadow-lg border border-purple-200 mb-12"
          >
            <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Users className="h-6 w-6 text-purple-600" />
              Share with Parents
            </h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-slate-900 mb-2">Summary</h3>
                <ul className="space-y-2">
                  {analytics.parent_summary.summary_bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-slate-700">
                      <span className="text-purple-600 mt-1">•</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-2">Recommended Paths</h3>
                <p className="text-slate-700">{analytics.parent_summary.recommended_paths.join(", ")}</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Boundary Statement */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
          className="text-center text-sm text-slate-500 mb-8"
        >
          {BOUNDARY_STATEMENT}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 }}
          className="text-center"
        >
          <button
            onClick={() => router.push("/graduate-analytics/ba-general-y3/simulation")}
            className="px-8 py-4 bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-sky)] text-white rounded-xl font-semibold text-lg hover:shadow-xl transition shadow-lg"
          >
            {CTA_CONTENT.button_text}
          </button>
          <p className="text-slate-600 mt-3">{CTA_CONTENT.subtext}</p>
        </motion.div>
      </div>
    </div>
  );
}

// Category Card Component
function CategoryCard({ 
  category, 
  aiInsight,
  isExpanded, 
  onToggle 
}: { 
  category: any; 
  aiInsight?: any;
  isExpanded: boolean; 
  onToggle: () => void;
}) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-slate-900 mb-2">{category.label}</h3>
          <p className="text-slate-600">{category.one_liner}</p>
        </div>
        <div className="ml-4">
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
            category.alignment === 'strong' ? 'bg-green-100 text-green-700' :
            category.alignment === 'moderate' ? 'bg-blue-100 text-blue-700' :
            'bg-slate-100 text-slate-700'
          }`}>
            {category.alignment}
          </span>
        </div>
      </div>
      
      {/* AI-Enhanced Insight */}
      {aiInsight && (
        <div className="mb-4 p-4 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-lg border border-indigo-200">
          <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-indigo-600" />
            AI-Enhanced Insight
          </h4>
          <p className="text-sm text-slate-700 mb-3">{aiInsight.summary}</p>
          {aiInsight.why_this_might_fit && aiInsight.why_this_might_fit.length > 0 && (
            <div className="mb-2">
              <p className="text-xs font-semibold text-slate-900 mb-1">Why This Might Fit:</p>
              <ul className="space-y-1">
                {aiInsight.why_this_might_fit.map((reason: string, idx: number) => (
                  <li key={idx} className="text-xs text-slate-700 flex items-start gap-2">
                    <span className="text-indigo-600 mt-1">•</span>
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {aiInsight.how_to_explore && aiInsight.how_to_explore.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-slate-900 mb-1">How to Position:</p>
              <ul className="space-y-1">
                {aiInsight.how_to_explore.map((action: string, idx: number) => (
                  <li key={idx} className="text-xs text-slate-700 flex items-start gap-2">
                    <Target className="h-3 w-3 text-indigo-600 mt-0.5 flex-shrink-0" />
                    <span>{action}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
      
      {category.why_fit && category.why_fit.length > 0 && (
        <div className="mb-4">
          <p className="text-sm font-semibold text-slate-700 mb-2">Why this fits:</p>
          <ul className="space-y-1">
            {category.why_fit.map((reason: string, idx: number) => (
              <li key={idx} className="text-sm text-slate-600 flex items-start gap-2">
                <span className="text-[var(--color-electric)] mt-1">•</span>
                <span>{reason}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <button
        onClick={onToggle}
        className="text-sm font-medium text-[var(--color-electric)] hover:underline"
      >
        {isExpanded ? 'Show Less' : 'Learn More'}
      </button>

      {isExpanded && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mt-4 space-y-4 pt-4 border-t border-slate-200"
        >
          {category.what_demands && category.what_demands.length > 0 && (
            <div>
              <p className="text-sm font-semibold text-slate-700 mb-2">What it demands:</p>
              <ul className="space-y-1">
                {category.what_demands.map((demand: string, idx: number) => (
                  <li key={idx} className="text-sm text-slate-600 flex items-start gap-2">
                    <span className="text-orange-500 mt-1">•</span>
                    <span>{demand}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {category.what_to_watch && category.what_to_watch.length > 0 && (
            <div>
              <p className="text-sm font-semibold text-slate-700 mb-2">What to watch:</p>
              <ul className="space-y-1">
                {category.what_to_watch.map((watch: string, idx: number) => (
                  <li key={idx} className="text-sm text-slate-600 flex items-start gap-2">
                    <span className="text-amber-500 mt-1">•</span>
                    <span>{watch}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
}

