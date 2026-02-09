"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Sparkles,
  Brain,
  BookOpen,
  Users,
  Target,
  TrendingUp,
  Lightbulb,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
  Clock,
  BarChart3,
  Compass,
  Rocket,
  Calendar,
  Zap,
  Heart,
  Star,
} from "lucide-react";
import { BAY2Analytics } from "@/lib/analytics/ba-general-y2/types";
import { BAY2AIDescriptions } from "@/lib/ai/baY2AILanguageLayer";

export default function BAY2ResultsPage() {
  const router = useRouter();
  const [analytics, setAnalytics] = useState<BAY2Analytics | null>(null);
  const [aiDescriptions, setAiDescriptions] = useState<BAY2AIDescriptions | null>(null);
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
      const storedAnalytics = sessionStorage.getItem("ba-y2-analytics");
      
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
      const response = await fetch(`/api/analytics/ba-general-y2?user_id=${userId}`);
      
      if (!response.ok) {
        throw new Error(`Failed to fetch analytics: ${response.statusText}`);
      }

      const result = await response.json();
      
      if (result.success && result.data) {
        setAnalytics(result.data);
        setAiDescriptions(result.data.aiDescriptions || null);
        // Store in sessionStorage for backward compatibility
        sessionStorage.setItem("ba-y2-analytics", JSON.stringify(result.data));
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
            onClick={() => router.push("/graduate-analytics/ba-general-y2")}
            className="px-6 py-3 bg-[var(--color-electric)] text-white rounded-xl font-medium hover:shadow-lg transition"
          >
            Start Assessment
          </button>
        </div>
      </div>
    );
  }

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
              <div className="p-2 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white">
                <Compass className="h-5 w-5" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">
                Your Exploration Snapshot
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
          Year 2 is about exploration and foundation building. This reflects your readiness to explore, build skills, and develop clarity.
        </p>

        {/* Core Insight Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {analytics.insight_cards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200 hover:shadow-xl transition"
            >
              <h3 className="font-bold text-lg text-slate-900 mb-3">{card.title}</h3>
              <p className="text-slate-700 mb-4 leading-relaxed">{card.insight}</p>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-full border border-blue-200">
                <span className="text-sm font-medium text-blue-700">{card.descriptor}</span>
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
            className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-8 shadow-lg border border-cyan-200 mb-12"
          >
            <h2 className="text-2xl font-bold text-slate-900 mb-2 flex items-center gap-2">
              <Star className="h-6 w-6 text-cyan-600" />
              What You're Exploring
            </h2>
            <p className="text-slate-700 mb-6 leading-relaxed">{aiDescriptions.interestSnapshot.summary}</p>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-slate-900 mb-3">What This Means:</h3>
                <ul className="space-y-2">
                  {aiDescriptions.interestSnapshot.structured.what_this_means.map((item, idx) => (
                    <li key={idx} className="text-sm text-slate-700 flex items-start gap-2">
                      <span className="text-cyan-600 mt-1">•</span>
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
                      <TrendingUp className="h-4 w-4 text-cyan-600 mt-0.5 flex-shrink-0" />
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
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl p-8 shadow-lg border border-slate-200 mb-12"
          >
            <h2 className="text-2xl font-bold text-slate-900 mb-2">What You're Exploring</h2>
            <p className="text-slate-600 mb-6">Your interests and activities in Year 2 shape your foundation.</p>
            
            <div className="grid md:grid-cols-2 gap-6">
            <div className="p-4 bg-blue-50 rounded-xl">
              <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-blue-600" />
                Academic Interests
              </h4>
              <p className="text-slate-700">{analytics.interest_snapshot.academic_interests}</p>
            </div>
            
            <div className="p-4 bg-cyan-50 rounded-xl">
              <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
                <Rocket className="h-5 w-5 text-cyan-600" />
                Exploration Activities
              </h4>
              <p className="text-slate-700">{analytics.interest_snapshot.exploration_activities}</p>
            </div>
            
            <div className="p-4 bg-purple-50 rounded-xl">
              <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
                <Heart className="h-5 w-5 text-purple-600" />
                Value-Driven Interests
              </h4>
              <p className="text-slate-700">{analytics.interest_snapshot.value_driven_interests}</p>
            </div>
            
            <div className="p-4 bg-green-50 rounded-xl">
              <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
                <Zap className="h-5 w-5 text-green-600" />
                Skill-Building Interests
              </h4>
              <p className="text-slate-700">{analytics.interest_snapshot.skill_building_interests}</p>
            </div>
          </div>
        </motion.div>
        )}

        {/* Synthesis Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 shadow-lg border border-blue-200 mb-12"
        >
          <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Compass className="h-6 w-6 text-blue-600" />
            {analytics.synthesis.title}
          </h2>
          <ul className="space-y-3">
            {analytics.synthesis.bullets.map((bullet, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <span className="text-slate-700 leading-relaxed">{bullet}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Readiness Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-white rounded-2xl p-8 shadow-lg border border-slate-200 mb-12"
        >
          <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <BarChart3 className="h-6 w-6 text-[var(--color-electric)]" />
            Readiness Indicators
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border border-blue-200">
              <p className="text-sm text-slate-600 mb-2">Exploration Readiness</p>
              <p className="text-2xl font-bold text-blue-700">{analytics.readiness_indicators.exploration_readiness}</p>
            </div>
            <div className="p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-xl border border-green-200">
              <p className="text-sm text-slate-600 mb-2">Foundation Building</p>
              <p className="text-2xl font-bold text-green-700">{analytics.readiness_indicators.foundation_building}</p>
            </div>
            <div className="p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl border border-purple-200">
              <p className="text-sm text-slate-600 mb-2">Clarity Development</p>
              <p className="text-2xl font-bold text-purple-700">{analytics.readiness_indicators.clarity_development}</p>
            </div>
          </div>
        </motion.div>

        {/* Exploration Timeline */}
        {analytics.exploration_timeline && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="bg-white rounded-2xl p-8 shadow-lg border border-slate-200 mb-12"
          >
            <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Calendar className="h-6 w-6 text-[var(--color-electric)]" />
              Exploration Timeline
            </h2>
            <div className="space-y-6">
              <TimelineItem
                period="Next 6 Months"
                content={analytics.exploration_timeline.next_6_months}
                color="blue"
              />
              <TimelineItem
                period="Months 6-12"
                content={analytics.exploration_timeline.months_6_12}
                color="cyan"
              />
              <TimelineItem
                period="Months 12-18"
                content={analytics.exploration_timeline.months_12_18}
                color="purple"
              />
              <TimelineItem
                period="Months 18-24"
                content={analytics.exploration_timeline.months_18_24}
                color="green"
              />
            </div>
          </motion.div>
        )}

        {/* Foundation Building Checklist */}
        {analytics.foundation_building_checklist && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 shadow-lg border border-green-200 mb-12"
          >
            <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Rocket className="h-6 w-6 text-green-600" />
              Foundation Building Checklist
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                  <Zap className="h-5 w-5 text-green-600" />
                  Skills to Explore
                </h3>
                <ul className="space-y-2">
                  {analytics.foundation_building_checklist.skills_to_explore.map((skill, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-slate-700">
                      <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                  <Target className="h-5 w-5 text-green-600" />
                  Activities to Try
                </h3>
                <ul className="space-y-2">
                  {analytics.foundation_building_checklist.activities_to_try.map((activity, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-slate-700">
                      <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>{activity}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                  <Users className="h-5 w-5 text-green-600" />
                  Experiences to Gain
                </h3>
                <ul className="space-y-2">
                  {analytics.foundation_building_checklist.experiences_to_gain.map((exp, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-slate-700">
                      <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>{exp}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-green-600" />
                  Knowledge to Build
                </h3>
                <ul className="space-y-2">
                  {analytics.foundation_building_checklist.knowledge_to_build.map((knowledge, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-slate-700">
                      <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>{knowledge}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        )}

        {/* Clarity Development Path */}
        {analytics.clarity_development_path && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0 }}
            className="bg-white rounded-2xl p-8 shadow-lg border border-slate-200 mb-12"
          >
            <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Lightbulb className="h-6 w-6 text-[var(--color-electric)]" />
              Clarity Development Path
            </h2>
            <div className="space-y-6">
              <div className="p-6 bg-blue-50 rounded-xl">
                <h3 className="font-semibold text-slate-900 mb-2">Current Clarity</h3>
                <p className="text-slate-700">{analytics.clarity_development_path.current_clarity}</p>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-3">How Clarity Develops</h3>
                <ul className="space-y-2">
                  {analytics.clarity_development_path.how_clarity_develops.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-slate-700">
                      <span className="text-blue-600 mt-1">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-3">Actions to Increase Clarity</h3>
                <ul className="space-y-2">
                  {analytics.clarity_development_path.actions_to_increase_clarity.map((action, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-slate-700">
                      <CheckCircle2 className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span>{action}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-4 bg-purple-50 rounded-xl">
                <p className="text-sm font-medium text-slate-700">
                  <strong>Timeline Expectations:</strong> {analytics.clarity_development_path.timeline_expectations}
                </p>
              </div>
            </div>
          </motion.div>
        )}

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

        {/* Possibility Categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Directions to Explore</h2>
          <p className="text-slate-600 mb-6">These paths align with your profile. Explore them to see what fits. Remember: Year 2 is about exploration, not decisions.</p>
          <div className="space-y-4">
            {analytics.categories.map((category, idx) => {
              // Find AI insight for this category
              const aiInsight = aiDescriptions?.categoryInsights?.find(
                insight => insight.categoryId === category.id
              );
              
              return (
                <CategoryCard
                  key={idx}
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
            className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl p-8 shadow-lg border border-slate-200 mb-12"
          >
            <h2 className="text-2xl font-bold text-slate-900 mb-2 flex items-center gap-2">
              <Compass className="h-6 w-6 text-blue-600" />
              Resources to Explore
            </h2>
            <p className="text-slate-600 mb-6">Personalized resource searches based on your profile.</p>
            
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
                <h3 className="font-semibold text-slate-900 mb-2">Foundation Building Status</h3>
                <p className="text-slate-700">{analytics.parent_summary.foundation_building_status}</p>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-2">Exploration Value</h3>
                <p className="text-slate-700">{analytics.parent_summary.exploration_value}</p>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-2">Clarity Timeline</h3>
                <p className="text-slate-700">{analytics.parent_summary.clarity_timeline}</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Boundary Statement */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="text-center text-sm text-slate-500 mb-8"
        >
          <p>This is exploration support, not decision-making. Year 2 is about building foundation and developing clarity.</p>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3 }}
          className="text-center"
        >
          <button
            onClick={() => {
              const topCategory = analytics.categories[0]?.id;
              if (topCategory) {
                router.push(`/graduate-analytics/ba-general-y2/simulation?category=${topCategory}`);
              }
            }}
            className="px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-semibold text-lg hover:shadow-xl transition shadow-lg"
          >
            Explore Your Top Path →
          </button>
          <p className="text-slate-600 mt-3">See what life typically looks like in paths that align with you</p>
        </motion.div>
      </div>
    </div>
  );
}

// Timeline Item Component
function TimelineItem({ period, content, color }: { period: string; content: string; color: string }) {
  const colorClasses = {
    blue: "border-blue-200 bg-blue-50",
    cyan: "border-cyan-200 bg-cyan-50",
    purple: "border-purple-200 bg-purple-50",
    green: "border-green-200 bg-green-50",
  };

  return (
    <div className={`p-4 rounded-xl border ${colorClasses[color as keyof typeof colorClasses]}`}>
      <p className="font-semibold text-slate-900 mb-2">{period}</p>
      <p className="text-slate-700">{content}</p>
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
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200 hover:shadow-xl transition"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-slate-900 mb-2">{category.label}</h3>
          <p className="text-slate-600">{category.one_liner}</p>
        </div>
        <div className="ml-4">
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
            category.alignment === 'strong' ? 'bg-green-100 text-green-700' :
            category.alignment === 'moderate' ? 'bg-blue-100 text-blue-700' :
            'bg-purple-100 text-purple-700'
          }`}>
            {category.alignment}
          </span>
        </div>
      </div>
      
      {/* AI-Enhanced Insight */}
      {aiInsight && (
        <div className="mb-4 p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg border border-purple-200">
          <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-purple-600" />
            AI-Enhanced Insight
          </h4>
          <p className="text-sm text-slate-700 mb-3">{aiInsight.summary}</p>
          {aiInsight.why_this_might_fit && aiInsight.why_this_might_fit.length > 0 && (
            <div className="mb-2">
              <p className="text-xs font-semibold text-slate-900 mb-1">Why This Might Fit:</p>
              <ul className="space-y-1">
                {aiInsight.why_this_might_fit.map((reason: string, idx: number) => (
                  <li key={idx} className="text-xs text-slate-700 flex items-start gap-2">
                    <span className="text-purple-600 mt-1">•</span>
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {aiInsight.how_to_explore && aiInsight.how_to_explore.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-slate-900 mb-1">How to Explore:</p>
              <ul className="space-y-1">
                {aiInsight.how_to_explore.map((action: string, idx: number) => (
                  <li key={idx} className="text-xs text-slate-700 flex items-start gap-2">
                    <Compass className="h-3 w-3 text-purple-600 mt-0.5 flex-shrink-0" />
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
                <span className="text-blue-500 mt-1">•</span>
                <span>{reason}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex items-center gap-4">
        <button
          onClick={onToggle}
          className="text-sm font-medium text-blue-600 hover:underline"
        >
          {isExpanded ? 'Show Less' : 'Learn More'}
        </button>
        <button
          onClick={() => {
            window.location.href = `/graduate-analytics/ba-general-y2/simulation?category=${category.id}`;
          }}
          className="px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg font-medium hover:shadow-lg transition"
        >
          Explore This Path →
        </button>
      </div>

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
    </motion.div>
  );
}
