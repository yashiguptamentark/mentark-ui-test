"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Target,
  Brain,
  Heart,
  Zap,
  TrendingUp,
  CheckCircle2,
  AlertCircle,
  Loader2,
  BarChart3,
  Award,
  Globe,
  Lightbulb,
  RefreshCw
} from "lucide-react";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import type { NEETPossibilityOutput, NEETDomainId } from "@/lib/possibility/neet/types";
import { generateNeetRepeaterPossibilityInsights, NeetRepeaterPossibilityInsights } from "@/lib/utils/neetRepeaterPossibilityAILanguageLayer";

// Domain labels for display
const DOMAIN_LABELS: Record<NEETDomainId, { label: string; shortLabel: string; icon: React.ReactNode; color: string }> = {
  preparation_endurance: {
    label: "Preparation Endurance & Fatigue",
    shortLabel: "Endurance",
    icon: <Target className="h-5 w-5" />,
    color: "from-orange-400 to-red-500",
  },
  medical_learning_alignment: {
    label: "Medical Learning Alignment",
    shortLabel: "Learning",
    icon: <Brain className="h-5 w-5" />,
    color: "from-rose-500 to-pink-500",
  },
  pressure_identity_load: {
    label: "Pressure & Identity Load",
    shortLabel: "Pressure",
    icon: <Heart className="h-5 w-5" />,
    color: "from-purple-400 to-pink-500",
  },
  execution_stability: {
    label: "Execution & Life Stability",
    shortLabel: "Execution",
    icon: <Zap className="h-5 w-5" />,
    color: "from-blue-400 to-cyan-500",
  },
  human_career_orientation: {
    label: "Human & Career Orientation",
    shortLabel: "Orientation",
    icon: <TrendingUp className="h-5 w-5" />,
    color: "from-emerald-400 to-teal-500",
  },
};

// Band colors
const BAND_COLORS: Record<string, string> = {
  fragile: "bg-red-100 text-red-800 border-red-300",
  strained: "bg-orange-100 text-orange-800 border-orange-300",
  developing: "bg-yellow-100 text-yellow-800 border-yellow-300",
  stable: "bg-blue-100 text-blue-800 border-blue-300",
  strong: "bg-emerald-100 text-emerald-800 border-emerald-300",
};

export default function NEETRepeaterPossibilityAnalyticsClient() {
  const router = useRouter();
  const [result, setResult] = useState<NEETPossibilityOutput | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [studentName, setStudentName] = useState<string | null>(null);
  const [aiInsights, setAiInsights] = useState<NeetRepeaterPossibilityInsights | null>(null);
  const [loadingAI, setLoadingAI] = useState(false);

  useEffect(() => {
    const stored = sessionStorage.getItem("neet-repeater-possibility-result");
    if (!stored) {
      router.push("/possibility/neet-repeater");
      return;
    }

    try {
      const parsed = JSON.parse(stored) as NEETPossibilityOutput;
      setResult(parsed);
      
      // Fetch user profile name
      const fetchProfileName = async () => {
        const storedUserId = sessionStorage.getItem('career-simulation-user-id') || 
                            sessionStorage.getItem('neet-diagnostic-user-id') ||
                            sessionStorage.getItem('user-id');
        
        let name = null;
        if (storedUserId) {
          try {
            const profileResponse = await fetch(`/api/profile/get?user_id=${storedUserId}`);
            if (profileResponse.ok) {
              const profileData = await profileResponse.json();
              name = profileData.full_name || null;
              setStudentName(name);
            }
          } catch (err) {
            console.error('Failed to fetch profile:', err);
          }
        }
        
        // Generate AI insights using the new layer
        setLoadingAI(true);
        generateNeetRepeaterPossibilityInsights(parsed, name).then(insights => {
          setAiInsights(insights);
          setLoadingAI(false);
        });
      };

      fetchProfileName();
      
    } catch (err) {
      setError("Failed to load results");
      console.error("Error parsing results:", err);
    } finally {
      setLoading(false);
    }
  }, [router]);

  const handleViewCategories = () => {
    router.push("/possibility/neet-repeater/results");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-purple-50 flex flex-col items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-purple-600 mb-4" />
        <h2 className="text-xl font-semibold text-slate-700">Analyzing Your Comeback...</h2>
        <p className="text-slate-500 max-w-md text-center mt-2">
          Mapping your resilience and skills to future opportunities.
        </p>
      </div>
    );
  }

  if (error || !result) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <AlertCircle className="h-12 w-12 text-red-400 mx-auto mb-4" />
          <p className="text-red-600 mb-6">{error || "No results found"}</p>
          <button
            onClick={() => router.push("/possibility/neet-repeater")}
            className="px-6 py-3 rounded-xl bg-purple-600 text-white font-semibold hover:opacity-90 transition-all"
          >
            Start Over
          </button>
        </div>
      </div>
    );
  }

  const domainScores = result.domainScores;
  const builtCards = result.builtCards;
  
  // Prepare radar chart data
  const radarData = Object.entries(domainScores).map(([domainId, score]) => ({
    domain: DOMAIN_LABELS[domainId as NEETDomainId].shortLabel,
    score: score.score,
    fullScore: 100,
  }));

  const getBandColor = (band: string) => {
    switch (band) {
      case 'strong': return '#7c3aed'; // Violet-600
      case 'stable': return '#8b5cf6'; // Violet-500
      case 'developing': return '#d97706'; // Amber-600
      case 'strained': return '#ea580c'; // Orange-600
      case 'fragile': return '#dc2626'; // Red-600
      default: return '#94a3b8';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-purple-50">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-white/90 backdrop-blur-md border-b border-violet-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push("/possibility/neet-repeater")}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-slate-600 hover:text-purple-600 transition-all"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back</span>
            </button>
            <div className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-purple-600" />
              <h1 className="text-lg font-bold text-slate-800">Your Possibility Analytics</h1>
            </div>
            <div className="w-20"></div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
            {studentName ? `Hi ${studentName.split(' ')[0]}, Here is Your Comeback Map` : 'Your Comeback Map'}
          </h2>
          {loadingAI ? (
            <div className="flex flex-col items-center justify-center gap-2 text-slate-600">
              <div className="flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin text-purple-600" />
                <p>Consulting AI Career Coach...</p>
              </div>
              <p className="text-xs text-slate-400">Analyzing market trends & your resilience</p>
            </div>
          ) : aiInsights ? (
            <div className="max-w-4xl mx-auto space-y-4">
              <p className="text-lg text-slate-700 leading-relaxed">
                {aiInsights.overallSummary}
              </p>
              {aiInsights.marketReality && (
                <div className="flex flex-wrap justify-center gap-3 mt-4">
                  <div className="bg-white/80 px-4 py-2 rounded-full border border-purple-200 text-sm text-purple-800 flex items-center gap-2 shadow-sm">
                    <Globe className="h-4 w-4" />
                    {aiInsights.marketReality.cutoffs}
                  </div>
                  {aiInsights.marketReality.alternative_options.map((opt, i) => (
                    <div key={i} className="bg-white/80 px-4 py-2 rounded-full border border-amber-200 text-sm text-amber-800 flex items-center gap-2 shadow-sm">
                      <TrendingUp className="h-4 w-4" />
                      {opt}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              Based on your responses, here's a deep analysis of your profile across five key domains.
            </p>
          )}
        </motion.div>

        {/* Domain Scores Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-12"
        >
          <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
            <Target className="h-6 w-6 text-purple-600" />
            Strategic Domain Analysis
          </h3>

          {/* Radar Chart */}
          <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-slate-100">
            <h4 className="text-lg font-semibold text-slate-700 mb-4">Profile Balance</h4>
            <ResponsiveContainer width="100%" height={400}>
              <RadarChart data={radarData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="domain" tick={{ fill: '#64748b', fontSize: 12 }} />
                <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: '#64748b', fontSize: 10 }} />
                <Radar
                  name="Score"
                  dataKey="score"
                  stroke="#8b5cf6"
                  fill="#8b5cf6"
                  fillOpacity={0.6}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          {/* Domain Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(domainScores).map(([domainId, score], index) => {
              const domainInfo = DOMAIN_LABELS[domainId as NEETDomainId];
              const bandColor = getBandColor(score.band);
              
              return (
                <motion.div
                  key={domainId}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  className="bg-white rounded-2xl shadow-lg p-6 border-2 border-slate-100 hover:border-purple-200 transition-all"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${domainInfo.color} flex items-center justify-center text-white`}>
                      {domainInfo.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-slate-800">{domainInfo.label}</h4>
                      <div className="flex items-center gap-2 mt-1">
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold border ${BAND_COLORS[score.band]}`}>
                          {score.band.charAt(0).toUpperCase() + score.band.slice(1)}
                        </span>
                        <span className="text-sm text-slate-600">{score.score}/100</span>
                      </div>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-4">
                    <div className="h-3 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${score.score}%`,
                          backgroundColor: bandColor,
                        }}
                      />
                    </div>
                  </div>

                  {/* AI Insights */}
                  {aiInsights?.domainInsights[domainId as NEETDomainId] && (
                    <div className="space-y-3">
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {aiInsights.domainInsights[domainId as NEETDomainId].summary}
                      </p>
                      
                      {aiInsights.domainInsights[domainId as NEETDomainId].strengths.length > 0 && (
                        <div>
                          <p className="text-xs font-semibold text-slate-700 mb-1">Key Assets:</p>
                          <ul className="space-y-1">
                            {aiInsights.domainInsights[domainId as NEETDomainId].strengths.map((strength, i) => (
                              <li key={i} className="flex items-start gap-2 text-xs text-slate-600">
                                <CheckCircle2 className="h-3 w-3 text-emerald-500 mt-0.5 flex-shrink-0" />
                                <span>{strength}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {aiInsights.domainInsights[domainId as NEETDomainId].considerations.length > 0 && (
                        <div>
                          <p className="text-xs font-semibold text-slate-700 mb-1">Growth Areas:</p>
                          <ul className="space-y-1">
                            {aiInsights.domainInsights[domainId as NEETDomainId].considerations.map((consideration, i) => (
                              <li key={i} className="flex items-start gap-2 text-xs text-slate-600">
                                <Lightbulb className="h-3 w-3 text-amber-500 mt-0.5 flex-shrink-0" />
                                <span>{consideration}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Built Capability Cards Section */}
        {builtCards && builtCards.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-12"
          >
            <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <Award className="h-6 w-6 text-purple-600" />
              Your Transferable Skills
            </h3>

            {loadingAI && !aiInsights?.capabilityInsights && (
              <div className="flex items-center justify-center gap-2 text-slate-600 mb-6">
                <Loader2 className="h-4 w-4 animate-spin" />
                <p>Identifying your superpowers...</p>
              </div>
            )}
            
            {aiInsights?.capabilityInsights && (
              <div className="bg-purple-50 border border-purple-200 rounded-2xl p-6 mb-6">
                <p className="text-slate-700 leading-relaxed mb-4 font-medium">
                  {aiInsights.capabilityInsights.summary}
                </p>
                {aiInsights.capabilityInsights.highlights.length > 0 && (
                  <ul className="space-y-2">
                    {aiInsights.capabilityInsights.highlights.map((highlight, i) => (
                      <li key={i} className="flex items-start gap-2 text-slate-700">
                        <Sparkles className="h-4 w-4 text-purple-500 mt-0.5 flex-shrink-0" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            <div className="grid md:grid-cols-2 gap-6">
              {builtCards.map((card, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="bg-white rounded-2xl shadow-lg p-6 border-2 border-slate-100 hover:border-purple-200 transition-all"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-violet-500 flex items-center justify-center text-white flex-shrink-0">
                      <Award className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-slate-800 mb-2">{card.title}</h4>
                      <p className="text-sm text-slate-600 leading-relaxed">{card.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="space-y-4 mb-8"
        >
          <div className="bg-gradient-to-r from-purple-600 to-violet-600 rounded-2xl p-8 text-center text-white shadow-xl">
            <h3 className="text-2xl font-bold mb-4">Visualize Your Future Paths</h3>
            <p className="text-lg mb-6 opacity-90 max-w-2xl mx-auto">
              See a detailed simulation of how your career could unfold—whether you choose to pivot or persevere.
            </p>
            <button
              onClick={() => {
                const topCategory = result?.categories
                  .filter((c: any) => !c.blocked && c.alignment !== 'exploratory')
                  .sort((a: any, b: any) => b.alignmentScore - a.alignmentScore)[0];
                if (topCategory) {
                  router.push(`/possibility/neet-repeater/simulation-personalized?category=${topCategory.id}`);
                } else {
                  router.push('/possibility/neet-repeater/simulation-personalized');
                }
              }}
              className="px-8 py-4 bg-white text-purple-700 rounded-xl font-bold text-lg hover:shadow-xl hover:scale-105 transition-all flex items-center gap-3 mx-auto mb-4"
            >
              <Sparkles className="h-5 w-5" />
              View Personalized Simulation
            </button>
          </div>
          
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 text-center">
            <p className="text-amber-800 text-sm mb-4">
              Curious about other options? Explore all career categories.
            </p>
            <button
              onClick={handleViewCategories}
              className="px-6 py-3 bg-amber-600 text-white rounded-xl font-semibold hover:bg-amber-700 transition-all flex items-center gap-2 mx-auto"
            >
              Explore Career Paths
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
