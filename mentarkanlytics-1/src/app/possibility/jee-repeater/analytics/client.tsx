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
  Zap,
  TrendingUp,
  CheckCircle2,
  AlertCircle,
  Loader2,
  BarChart3,
  Award,
  Cpu,
  Wrench,
  Lightbulb,
  Heart,
  MessageCircle,
  Star,
  Shield,
  Clock,
  Compass,
  BookOpen,
  GraduationCap,
} from "lucide-react";
import { JEECategoryCard } from "@/components/possibility/JEECategoryCard";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";
import type { JEEPossibilityOutput, JEEDomainId, JeeRepeaterPossibilityInsights } from "@/lib/possibility/jee/types";
import SmartLoader from "@/components/ui/SmartLoader";
import { ParticleField, NeuralGrid, DataStream } from "@/components/layout/Backgrounds";
import { logger } from "@/lib/utils/logger";

// Domain configuration with solid colors (no gradients)
const DOMAIN_CONFIG: Record<JEEDomainId, {
  label: string;
  shortLabel: string;
  icon: React.ReactNode;
  bgColor: string;
  description: string;
}> = {
  preparation_endurance: {
    label: "Preparation Endurance & Fatigue",
    shortLabel: "Endurance",
    icon: <Target className="h-6 w-6" />,
    bgColor: "bg-orange-600",
    description: "Measures your mental stamina for long-term preparation and ability to handle preparation fatigue.",
  },
  engineering_learning_alignment: {
    label: "Engineering Learning Alignment",
    shortLabel: "Learning",
    icon: <Brain className="h-6 w-6" />,
    bgColor: "bg-blue-700",
    description: "How well your learning style and interests align with engineering education patterns.",
  },
  pressure_identity_load: {
    label: "Pressure & Identity Load",
    shortLabel: "Pressure",
    icon: <Heart className="h-6 w-6" />,
    bgColor: "bg-rose-600",
    description: "Your ability to handle exam pressure and manage identity-related stress during preparation.",
  },
  execution_stability: {
    label: "Execution & Life Stability",
    shortLabel: "Execution",
    icon: <Wrench className="h-6 w-6" />,
    bgColor: "bg-emerald-600",
    description: "How consistently you can execute your study plans and maintain life balance.",
  },
  career_technical_orientation: {
    label: "Career & Technical Orientation",
    shortLabel: "Orientation",
    icon: <Cpu className="h-6 w-6" />,
    bgColor: "bg-violet-600",
    description: "Your natural inclination towards technical thinking and engineering career paths.",
  },
};

// Band configuration
const BAND_CONFIG: Record<string, { label: string; color: string; textColor: string; bgColor: string }> = {
  fragile: { label: "Needs Attention", color: "bg-red-500", textColor: "text-red-700", bgColor: "bg-red-50" },
  strained: { label: "Building Up", color: "bg-orange-500", textColor: "text-orange-700", bgColor: "bg-orange-50" },
  developing: { label: "Developing", color: "bg-amber-500", textColor: "text-amber-700", bgColor: "bg-amber-50" },
  stable: { label: "Stable", color: "bg-blue-500", textColor: "text-blue-700", bgColor: "bg-blue-50" },
  strong: { label: "Strong", color: "bg-emerald-500", textColor: "text-emerald-700", bgColor: "bg-emerald-50" },
};

// Elder brother/sister messages for different scenarios
const getElderSiblingMessage = (domainScores: Record<JEEDomainId, { score: number; band: string }>, studentName: string | null) => {
  const name = studentName ? studentName.split(' ')[0] : null;
  const avgScore = Object.values(domainScores).reduce((acc, d) => acc + d.score, 0) / 5;
  const endurance = domainScores.preparation_endurance;
  const pressure = domainScores.pressure_identity_load;

  if (avgScore >= 70) {
    return {
      title: name ? `${name}, You're Built for This! 💪` : "You're Built for This! 💪",
      message: "Look, I'm not just saying this to make you feel good – your profile shows real strength. Your preparation stamina is solid, your technical aptitude is clear, and you've got the mental framework for engineering. The drop year wasn't a setback – it was time you used to understand yourself better. Now let's channel that into results.",
      type: "celebration" as const,
      tips: [
        "Your foundation is strong – focus on optimizing rather than rebuilding",
        "Channel your technical curiosity into deeper problem-solving",
        "Trust your preparation but stay consistent with revision"
      ]
    };
  } else if (pressure.band === 'fragile' || pressure.band === 'strained') {
    return {
      title: name ? `${name}, Let's Talk About the Pressure 💙` : "Let's Talk About the Pressure 💙",
      message: "I can see from your responses that you're carrying a lot right now. The pressure of being a repeater, family expectations, self-doubt – it's all real, and it's all valid. But here's what I need you to understand: many successful engineers and doctors went through exactly this. Your struggle isn't a sign of weakness – it's part of the journey.",
      type: "encouragement" as const,
      tips: [
        "Take 15 minutes daily for something non-academic that brings you peace",
        "Talk to someone – a friend, family member, or counselor",
        "Remember: your worth is not defined by an exam score"
      ]
    };
  } else if (endurance.band === 'fragile' || endurance.band === 'strained') {
    return {
      title: name ? `${name}, Let's Build Your Study Stamina 🎯` : "Let's Build Your Study Stamina 🎯",
      message: "Your preparation endurance needs some work – and that's completely fixable. After a year of intense preparation, feeling burnt out is natural. The key isn't to push harder; it's to study smarter. Small, consistent efforts beat marathon sessions every time.",
      type: "action" as const,
      tips: [
        "Use the Pomodoro technique: 25 min study, 5 min break",
        "Set realistic daily targets rather than overwhelming weekly goals",
        "Prioritize sleep – tired brains don't retain information well"
      ]
    };
  } else {
    return {
      title: name ? `${name}, Here's Your Honest Assessment 📊` : "Here's Your Honest Assessment 📊",
      message: "Let me be real with you – your profile shows both strengths and areas that need work. This isn't about being harsh; it's about giving you a clear picture so we can create a focused improvement plan. Many repeaters succeed not because they were naturally stronger, but because they knew exactly where to focus.",
      type: "insight" as const,
      tips: [
        "Identify your top 2 weak areas and prioritize them this month",
        "Don't spread yourself too thin – focused improvement beats scattered effort",
        "Track your progress weekly to see how far you've come"
      ]
    };
  }
};

export default function JEERepeaterPossibilityAnalyticsClient() {
  const router = useRouter();
  const [result, setResult] = useState<JEEPossibilityOutput | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [studentName, setStudentName] = useState<string | null>(null);
  const [aiInsights, setAiInsights] = useState<JeeRepeaterPossibilityInsights | null>(null);
  const [loadingAI, setLoadingAI] = useState(false);

  useEffect(() => {
    const stored = sessionStorage.getItem("jee-repeater-possibility-result");
    if (!stored) {
      router.push("/possibility/jee-repeater");
      return;
    }

    try {
      const parsed = JSON.parse(stored) as JEEPossibilityOutput;
      setResult(parsed);

      const fetchProfileName = async () => {
        const storedUserId = sessionStorage.getItem('career-simulation-user-id') ||
          sessionStorage.getItem('jee-diagnostic-user-id') ||
          sessionStorage.getItem('user-id');

        if (storedUserId) {
          try {
            const profileResponse = await fetch(`/api/profile/get?user_id=${storedUserId}`);
            if (profileResponse.ok) {
              const profileData = await profileResponse.json();
              setStudentName(profileData.full_name || null);
            }
          } catch (err) {
            console.error('Failed to fetch profile:', err);
          }
        }

        // Use the insights already processed by the server
        if ((parsed as any).aiInsights) {
          setAiInsights((parsed as any).aiInsights);
        } else {
          logger.warn('[Analytics] No AI insights found in result from server');
        }
      };

      fetchProfileName();

    } catch (err) {
      setError("Failed to load results");
      console.error("Error parsing results:", err);
    } finally {
      setLoading(false);
    }
  }, [router]);

  if (loading) {
    return (
      <SmartLoader
        message="Analyzing Your Comeback..."
        description="Mapping your technical resilience to future engineering opportunities."
        theme="dark"
      />
    );
  }

  if (error || !result) {
    return (
      <div className="min-h-screen bg-[var(--color-background)] flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <AlertCircle className="h-12 w-12 text-[var(--color-error)] mx-auto mb-4" />
          <p className="text-[var(--color-error)] mb-6">{error || "No results found"}</p>
          <button
            onClick={() => router.push("/possibility/jee-repeater")}
            className="px-6 py-3 rounded-xl bg-[var(--color-electric)] text-white font-semibold hover:opacity-90 transition-all"
          >
            Start Over
          </button>
        </div>
      </div>
    );
  }

  const domainScores = result.domainScores;
  const builtCards = result.builtCards;
  const elderMessage = getElderSiblingMessage(domainScores, studentName);

  const radarData = Object.entries(domainScores).map(([domainId, score]) => ({
    domain: DOMAIN_CONFIG[domainId as JEEDomainId].shortLabel,
    score: score.score,
    fullScore: 100,
  }));

  const avgScore = Math.round(Object.values(domainScores).reduce((acc, d) => acc + d.score, 0) / 5);

  const handleViewCategories = () => {
    router.push("/possibility/jee-repeater/categories");
  };

  return (
    <div className="min-h-screen bg-[var(--color-background)] relative text-[var(--color-foreground)]">
      <ParticleField />
      <NeuralGrid />
      <DataStream />
      {/* Header */}
      <div className="sticky top-0 z-20 bg-[var(--color-background)]/80 backdrop-blur-md border-b border-[var(--color-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push("/possibility/jee-repeater")}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-[var(--color-foreground)]/70 hover:text-[var(--color-electric)] hover:bg-[var(--color-surface)] transition-all"
            >
              <ArrowLeft className="h-5 w-5" />
              <span className="font-medium">Back to Quiz</span>
            </button>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-[var(--color-electric)] text-white">
                <BarChart3 className="h-5 w-5" />
              </div>
              <h1 className="text-xl font-bold text-[var(--color-foreground)]">Your Possibility Analytics</h1>
            </div>
            <button
              onClick={handleViewCategories}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--color-surface)] text-[var(--color-foreground)] border border-[var(--color-border)] hover:border-[var(--color-electric)] transition-all"
            >
              <Compass className="h-4 w-4" />
              <span className="font-medium">Explore Categories</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Elder Brother/Sister AI Message Block */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`relative overflow-hidden rounded-2xl border-2 p-8 mb-10 ${elderMessage.type === 'celebration' ? 'border-emerald-500/50 bg-emerald-500/10' :
            elderMessage.type === 'encouragement' ? 'border-rose-500/50 bg-rose-500/10' :
              elderMessage.type === 'action' ? 'border-[var(--color-electric)]/50 bg-[var(--color-electric)]/10' :
                'border-amber-500/50 bg-amber-500/10'
            }`}
        >
          <div className="absolute top-0 right-0 w-40 h-40 opacity-5">
            <MessageCircle className="w-full h-full" />
          </div>

          <div className="relative">
            <div className="flex items-start gap-4 mb-6">
              <div className={`p-4 rounded-xl text-white shadow-lg flex-shrink-0 ${elderMessage.type === 'celebration' ? 'bg-emerald-600' :
                elderMessage.type === 'encouragement' ? 'bg-rose-600' :
                  elderMessage.type === 'action' ? 'bg-blue-700' :
                    'bg-amber-600'
                }`}>
                {elderMessage.type === 'celebration' ? <Star className="h-7 w-7" /> :
                  elderMessage.type === 'encouragement' ? <Heart className="h-7 w-7" /> :
                    elderMessage.type === 'action' ? <Target className="h-7 w-7" /> :
                      <Lightbulb className="h-7 w-7" />}
              </div>
              <div>
                <h2 className="text-2xl font-bold text-[var(--color-foreground)] mb-2">
                  {elderMessage.title}
                </h2>
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-blue-600" />
                  <span className="text-sm font-medium text-[var(--color-foreground)]/70">AI Mentor Analysis</span>
                </div>
              </div>
            </div>

            <p className="text-lg leading-relaxed text-[var(--color-foreground)] mb-6">
              {elderMessage.message}
            </p>

            {elderMessage.tips && elderMessage.tips.length > 0 && (
              <div className={`p-5 rounded-xl border ${elderMessage.type === 'celebration' ? 'bg-emerald-100/50 border-emerald-200' :
                elderMessage.type === 'encouragement' ? 'bg-rose-100/50 border-rose-200' :
                  elderMessage.type === 'action' ? 'bg-blue-100/50 border-blue-200' :
                    'bg-amber-100/50 border-amber-200'
                }`}>
                <h4 className="font-bold text-[var(--color-foreground)] mb-3 flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  What You Should Do Next
                </h4>
                <ul className="space-y-3">
                  {elderMessage.tips.map((tip, index) => (
                    <li key={index} className="flex items-start gap-3 text-[var(--color-foreground)]/90">
                      <CheckCircle2 className="h-5 w-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                      <span className="font-medium">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </motion.div>

        {/* Overall Score Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-blue-700 rounded-2xl p-8 mb-10 text-white shadow-xl"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-xl font-semibold mb-2 opacity-90">Overall Readiness Score</h3>
              <div className="text-6xl font-bold mb-4">{avgScore}%</div>
              <p className="text-blue-100 text-lg leading-relaxed">
                This score reflects your overall alignment with engineering career paths based on
                preparation endurance, learning style, pressure handling, execution stability, and technical orientation.
              </p>
            </div>
            <div className="bg-[var(--color-surface)]/20 rounded-xl p-6 backdrop-blur-sm">
              <h4 className="font-semibold mb-4 text-center">Domain Balance</h4>
              <ResponsiveContainer width="100%" height={250}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="rgba(255,255,255,0.3)" />
                  <PolarAngleAxis dataKey="domain" tick={{ fill: 'white', fontSize: 11 }} />
                  <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: 'white', fontSize: 10 }} />
                  <Radar
                    name="Score"
                    dataKey="score"
                    stroke="#ffffff"
                    fill="#ffffff"
                    fillOpacity={0.3}
                    strokeWidth={2}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </motion.div>

        {/* Domain Analysis Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-10"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-xl bg-blue-700 text-white">
              <Target className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-[var(--color-foreground)]">Detailed Domain Analysis</h3>
              <p className="text-[var(--color-foreground)]/70">Deep dive into each aspect of your profile</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(domainScores).map(([domainId, score], index) => {
              const config = DOMAIN_CONFIG[domainId as JEEDomainId];
              const bandConfig = BAND_CONFIG[score.band] || BAND_CONFIG.developing;
              const domainInsight = aiInsights?.domainInsights?.[domainId as JEEDomainId];

              return (
                <motion.div
                  key={domainId}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="bg-[var(--color-surface)]/60 backdrop-blur-sm rounded-2xl border border-[var(--color-border)] overflow-hidden hover:border-[var(--color-electric)]/50 transition-all"
                >
                  {/* Header with solid color */}
                  <div className={`${config.bgColor} p-5 text-white`}>
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-[var(--color-surface)]/30">
                        {config.icon}
                      </div>
                      <div>
                        <h4 className="font-bold text-lg">{config.label}</h4>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-2xl font-bold">{score.score}</span>
                          <span className="text-white/80">/100</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    {/* Band indicator */}
                    <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-semibold mb-4 ${bandConfig.bgColor} ${bandConfig.textColor}`}>
                      <Shield className="h-4 w-4" />
                      {bandConfig.label}
                    </div>

                    {/* Progress bar */}
                    <div className="mb-4">
                      <div className="h-3 bg-[var(--color-surface)] rounded-full overflow-hidden">
                        <motion.div
                          className={bandConfig.color}
                          initial={{ width: 0 }}
                          animate={{ width: `${score.score}%` }}
                          transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                          style={{ height: '100%', borderRadius: '9999px' }}
                        />
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-[var(--color-foreground)]/70 text-sm leading-relaxed mb-4">
                      {config.description}
                    </p>

                    {/* AI Insights */}
                    {loadingAI ? (
                      <div className="flex items-center gap-2 text-[var(--color-foreground)]/60 text-sm">
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Analyzing...</span>
                      </div>
                    ) : domainInsight ? (
                      <div className="space-y-4">
                        {/* Summary */}
                        <div className="p-3 rounded-lg bg-[var(--color-surface)]/40 border border-[var(--color-border)]">
                          <p className="text-sm text-[var(--color-foreground)]/90 leading-relaxed">
                            {domainInsight.summary}
                          </p>
                        </div>

                        {/* Strengths */}
                        {domainInsight.strengths?.length > 0 && (
                          <div>
                            <h5 className="text-xs font-bold text-emerald-700 uppercase tracking-wide mb-2 flex items-center gap-1">
                              <CheckCircle2 className="h-3 w-3" />
                              Key Assets
                            </h5>
                            <ul className="space-y-1.5">
                              {domainInsight.strengths.slice(0, 2).map((s, i) => (
                                <li key={i} className="text-xs text-[var(--color-foreground)]/70 flex items-start gap-2">
                                  <span className="text-emerald-500 mt-0.5">✓</span>
                                  {s}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Considerations */}
                        {domainInsight.considerations?.length > 0 && (
                          <div>
                            <h5 className="text-xs font-bold text-amber-700 uppercase tracking-wide mb-2 flex items-center gap-1">
                              <Lightbulb className="h-3 w-3" />
                              Growth Areas
                            </h5>
                            <ul className="space-y-1.5">
                              {domainInsight.considerations.slice(0, 2).map((c, i) => (
                                <li key={i} className="text-xs text-[var(--color-foreground)]/70 flex items-start gap-2">
                                  <span className="text-amber-500 mt-0.5">→</span>
                                  {c}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    ) : null}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Transferable Skills Section */}
        {builtCards && builtCards.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mb-10"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-violet-600 text-white">
                <Award className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-[var(--color-foreground)]">Your Transferable Skills</h3>
                <p className="text-[var(--color-foreground)]/70">Capabilities you've built that apply across paths</p>
              </div>
            </div>

            {/* AI Capability Summary */}
            {aiInsights?.capabilityInsights && (
              <div className="bg-violet-50 border-2 border-violet-200 rounded-2xl p-6 mb-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-violet-600 text-white flex-shrink-0">
                    <Sparkles className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-violet-900 mb-2">Your Unique Strengths</h4>
                    <p className="text-violet-800 leading-relaxed mb-4">
                      {aiInsights.capabilityInsights.summary}
                    </p>
                    {aiInsights.capabilityInsights.highlights?.length > 0 && (
                      <ul className="space-y-2">
                        {aiInsights.capabilityInsights.highlights.map((h, i) => (
                          <li key={i} className="flex items-start gap-2 text-violet-700">
                            <Star className="h-5 w-5 text-violet-500 mt-0.5 flex-shrink-0" />
                            <span className="font-medium">{h}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            )}

            <div className="grid md:grid-cols-2 gap-5">
              {builtCards.map((card, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  className="bg-[var(--color-surface)]/60 backdrop-blur-sm rounded-xl border border-[var(--color-border)] p-5 hover:border-violet-200 hover:shadow-lg transition-all"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-violet-600 flex items-center justify-center text-white flex-shrink-0 shadow-md">
                      <Award className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[var(--color-foreground)] text-lg mb-2">{card.title}</h4>
                      <p className="text-[var(--color-foreground)]/70 leading-relaxed">{card.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Detailed Analytics Section */}
        {result?.engineeringLearningStyle && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mb-10"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-indigo-600 text-white">
                <BarChart3 className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-[var(--color-foreground)]">Detailed Analytics</h3>
                <p className="text-[var(--color-foreground)]/70">Deep insights into your learning patterns and readiness</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Engineering Learning Style */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.65 }}
                className="bg-[var(--color-surface)]/60 backdrop-blur-sm rounded-2xl border border-[var(--color-border)] p-6 hover:border-[var(--color-electric)]/50 transition-all"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-purple-600 flex items-center justify-center text-white flex-shrink-0">
                    <Brain className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[var(--color-foreground)] text-lg">Engineering Learning Style</h4>
                    <p className="text-purple-600 font-semibold">{result.engineeringLearningStyle.label}</p>
                  </div>
                </div>
                <p className="text-[var(--color-foreground)]/90 mb-4 leading-relaxed">{result.engineeringLearningStyle.description}</p>

                <div className="space-y-3">
                  <div>
                    <h5 className="font-semibold text-[var(--color-foreground)] mb-2 flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-600" />
                      Strengths
                    </h5>
                    <ul className="space-y-1">
                      {result.engineeringLearningStyle.strengths.slice(0, 2).map((strength, i) => (
                        <li key={i} className="text-sm text-[var(--color-foreground)]/70 pl-4">• {strength}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-purple-50 rounded-lg p-3">
                    <h5 className="font-semibold text-purple-900 mb-1 text-sm">Study Approach</h5>
                    <p className="text-sm text-purple-700">{result.engineeringLearningStyle.study_approach}</p>
                  </div>
                </div>
              </motion.div>

              {/* Preparation Rhythm */}
              {result?.preparationRhythm && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  className="bg-[var(--color-surface)]/60 backdrop-blur-sm rounded-2xl border border-[var(--color-border)] p-6 hover:border-[var(--color-electric)]/50 transition-all"
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center text-white flex-shrink-0">
                      <Clock className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[var(--color-foreground)] text-lg">Preparation Rhythm</h4>
                      <p className="text-blue-600 font-semibold">{result.preparationRhythm.label}</p>
                    </div>
                  </div>
                  <p className="text-[var(--color-foreground)]/90 mb-4 leading-relaxed">{result.preparationRhythm.description}</p>

                  <div className="grid grid-cols-3 gap-3 mb-4">
                    <div className="bg-[var(--color-surface)]/40 rounded-lg p-3 text-center">
                      <p className="text-xs text-[var(--color-foreground)]/70 mb-1">Endurance</p>
                      <p className={`font-bold text-sm ${result.preparationRhythm.endurance_level === 'high' ? 'text-green-600' :
                        result.preparationRhythm.endurance_level === 'moderate' ? 'text-blue-600' : 'text-amber-600'
                        }`}>
                        {result.preparationRhythm.endurance_level.toUpperCase()}
                      </p>
                    </div>
                    <div className="bg-[var(--color-surface)]/40 rounded-lg p-3 text-center">
                      <p className="text-xs text-[var(--color-foreground)]/70 mb-1">Burnout Risk</p>
                      <p className={`font-bold text-sm ${result.preparationRhythm.burnout_risk === 'low' ? 'text-green-600' :
                        result.preparationRhythm.burnout_risk === 'moderate' ? 'text-amber-600' : 'text-red-600'
                        }`}>
                        {result.preparationRhythm.burnout_risk.toUpperCase()}
                      </p>
                    </div>
                    <div className="bg-[var(--color-surface)]/40 rounded-lg p-3 text-center">
                      <p className="text-xs text-[var(--color-foreground)]/70 mb-1">Recovery</p>
                      <p className={`font-bold text-sm ${result.preparationRhythm.recovery_speed === 'fast' ? 'text-green-600' :
                        result.preparationRhythm.recovery_speed === 'moderate' ? 'text-blue-600' : 'text-amber-600'
                        }`}>
                        {result.preparationRhythm.recovery_speed.toUpperCase()}
                      </p>
                    </div>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-3">
                    <h5 className="font-semibold text-blue-900 mb-1 text-sm">Optimal Schedule</h5>
                    <p className="text-sm text-blue-700">{result.preparationRhythm.optimal_schedule}</p>
                  </div>
                </motion.div>
              )}

              {/* Pressure Management */}
              {result?.pressureManagement && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.75 }}
                  className="bg-[var(--color-surface)]/60 backdrop-blur-sm rounded-2xl border border-[var(--color-border)] p-6 hover:border-[var(--color-rose)]/50 transition-all"
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-rose-600 flex items-center justify-center text-white flex-shrink-0">
                      <Heart className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[var(--color-foreground)] text-lg">Pressure Management</h4>
                      <p className="text-rose-600 font-semibold">{result.pressureManagement.label}</p>
                    </div>
                  </div>
                  <p className="text-[var(--color-foreground)]/90 mb-4 leading-relaxed">{result.pressureManagement.description}</p>

                  <div className="space-y-3">
                    <div>
                      <h5 className="font-semibold text-[var(--color-foreground)] mb-2 text-sm">Key Triggers</h5>
                      <ul className="space-y-1">
                        {result.pressureManagement.triggers.slice(0, 2).map((trigger, i) => (
                          <li key={i} className="text-sm text-[var(--color-foreground)]/70 pl-4">• {trigger}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="bg-rose-50 rounded-lg p-3">
                      <h5 className="font-semibold text-rose-900 mb-1 text-sm">Coping Strategies</h5>
                      <p className="text-sm text-rose-700">{result.pressureManagement.coping_mechanisms[0]}</p>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Execution & Consistency */}
              {result?.executionPatterns && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  className="bg-[var(--color-surface)]/60 backdrop-blur-sm rounded-2xl border border-[var(--color-border)] p-6 hover:border-emerald-500/50 transition-all"
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-green-600 flex items-center justify-center text-white flex-shrink-0">
                      <Target className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[var(--color-foreground)] text-lg">Execution & Consistency</h4>
                      <p className="text-green-600 font-semibold">{result.executionPatterns.label}</p>
                    </div>
                  </div>
                  <p className="text-[var(--color-foreground)]/90 mb-4 leading-relaxed">{result.executionPatterns.description}</p>

                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="bg-[var(--color-surface)]/40 rounded-lg p-3">
                      <p className="text-xs text-[var(--color-foreground)]/70 mb-1">Consistency</p>
                      <p className={`font-bold text-sm ${result.executionPatterns.consistency_level === 'high' ? 'text-green-600' :
                        result.executionPatterns.consistency_level === 'moderate' ? 'text-blue-600' : 'text-amber-600'
                        }`}>
                        {result.executionPatterns.consistency_level.toUpperCase()}
                      </p>
                    </div>
                    <div className="bg-[var(--color-surface)]/40 rounded-lg p-3">
                      <p className="text-xs text-[var(--color-foreground)]/70 mb-1">Planning Style</p>
                      <p className="font-bold text-sm text-[var(--color-foreground)]/90 capitalize">
                        {result.executionPatterns.planning_style}
                      </p>
                    </div>
                  </div>

                  <div className="bg-green-50 rounded-lg p-3">
                    <h5 className="font-semibold text-green-900 mb-1 text-sm">Optimization Tip</h5>
                    <p className="text-sm text-green-700">{result.executionPatterns.optimization_tips[0]}</p>
                  </div>
                </motion.div>
              )}

              {/* Career Motivation */}
              {result?.careerMotivation && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.85 }}
                  className="bg-[var(--color-surface)]/60 backdrop-blur-sm rounded-2xl border border-[var(--color-border)] p-6 hover:border-indigo-500/50 transition-all"
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-indigo-600 flex items-center justify-center text-white flex-shrink-0">
                      <Compass className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[var(--color-foreground)] text-lg">Career Motivation</h4>
                      <p className="text-indigo-600 font-semibold">{result.careerMotivation.label}</p>
                    </div>
                  </div>
                  <p className="text-[var(--color-foreground)]/90 mb-4 leading-relaxed">{result.careerMotivation.description}</p>

                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-semibold text-[var(--color-foreground)]/90">Alignment with Engineering</span>
                        <span className={`text-sm font-bold ${result.careerMotivation.alignment_with_engineering === 'strong' ? 'text-green-600' :
                          result.careerMotivation.alignment_with_engineering === 'moderate' ? 'text-blue-600' : 'text-amber-600'
                          }`}>
                          {result.careerMotivation.alignment_with_engineering.toUpperCase()}
                        </span>
                      </div>
                      <div className="w-full bg-[var(--color-surface)] rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${result.careerMotivation.alignment_with_engineering === 'strong' ? 'bg-green-600' :
                            result.careerMotivation.alignment_with_engineering === 'moderate' ? 'bg-blue-600' : 'bg-amber-600'
                            }`}
                          style={{
                            width: result.careerMotivation.alignment_with_engineering === 'strong' ? '85%' :
                              result.careerMotivation.alignment_with_engineering === 'moderate' ? '60%' : '35%'
                          }}
                        />
                      </div>
                    </div>

                    <div className="bg-indigo-50 rounded-lg p-3">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-xs font-semibold text-indigo-900">Intrinsic</span>
                        <span className="text-xs font-semibold text-indigo-900">Extrinsic</span>
                      </div>
                      <div className="flex gap-1">
                        <div
                          className="bg-indigo-600 h-2 rounded-l-full"
                          style={{ width: `${result.careerMotivation.intrinsic_vs_extrinsic.intrinsic}%` }}
                        />
                        <div
                          className="bg-slate-400 h-2 rounded-r-full"
                          style={{ width: `${result.careerMotivation.intrinsic_vs_extrinsic.extrinsic}%` }}
                        />
                      </div>
                      <div className="flex justify-between mt-1">
                        <span className="text-xs text-indigo-700">{result.careerMotivation.intrinsic_vs_extrinsic.intrinsic}%</span>
                        <span className="text-xs text-[var(--color-foreground)]/70">{result.careerMotivation.intrinsic_vs_extrinsic.extrinsic}%</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Academic Readiness - Spans 2 columns */}
              {result?.academicReadiness && result?.subjectEngagement && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 }}
                  className="md:col-span-2 bg-[var(--color-surface)]/60 backdrop-blur-sm rounded-2xl border border-[var(--color-border)] p-6 hover:border-teal-500/50 transition-all"
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-teal-600 flex items-center justify-center text-white flex-shrink-0">
                      <GraduationCap className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[var(--color-foreground)] text-lg">Academic Readiness Assessment</h4>
                      <p className="text-teal-600 font-semibold">
                        Overall: {result.academicReadiness.overall_score}% ({result.academicReadiness.band.replace(/_/g, ' ').toUpperCase()})
                      </p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-4 mb-4">
                    {/* Physics */}
                    <div className="bg-[var(--color-surface)]/40 rounded-lg p-4">
                      <div className="flex justify-between items-center mb-2">
                        <h5 className="font-semibold text-[var(--color-foreground)]">Physics</h5>
                        <span className={`text-sm font-bold ${result.subjectEngagement.physics.score >= 70 ? 'text-green-600' :
                          result.subjectEngagement.physics.score >= 50 ? 'text-blue-600' : 'text-amber-600'
                          }`}>
                          {result.subjectEngagement.physics.score}%
                        </span>
                      </div>
                      <div className="w-full bg-[var(--color-surface)] rounded-full h-2 mb-2">
                        <div
                          className={`h-2 rounded-full ${result.subjectEngagement.physics.score >= 70 ? 'bg-green-600' :
                            result.subjectEngagement.physics.score >= 50 ? 'bg-blue-600' : 'bg-amber-600'
                            }`}
                          style={{ width: `${result.subjectEngagement.physics.score}%` }}
                        />
                      </div>
                      <p className="text-xs text-[var(--color-foreground)]/70">
                        Interest: <span className="font-semibold capitalize">{result.subjectEngagement.physics.interest_level}</span>
                      </p>
                    </div>

                    {/* Chemistry */}
                    <div className="bg-[var(--color-surface)]/40 rounded-lg p-4">
                      <div className="flex justify-between items-center mb-2">
                        <h5 className="font-semibold text-[var(--color-foreground)]">Chemistry</h5>
                        <span className={`text-sm font-bold ${result.subjectEngagement.chemistry.score >= 70 ? 'text-green-600' :
                          result.subjectEngagement.chemistry.score >= 50 ? 'text-blue-600' : 'text-amber-600'
                          }`}>
                          {result.subjectEngagement.chemistry.score}%
                        </span>
                      </div>
                      <div className="w-full bg-[var(--color-surface)] rounded-full h-2 mb-2">
                        <div
                          className={`h-2 rounded-full ${result.subjectEngagement.chemistry.score >= 70 ? 'bg-green-600' :
                            result.subjectEngagement.chemistry.score >= 50 ? 'bg-blue-600' : 'bg-amber-600'
                            }`}
                          style={{ width: `${result.subjectEngagement.chemistry.score}%` }}
                        />
                      </div>
                      <p className="text-xs text-[var(--color-foreground)]/70">
                        Interest: <span className="font-semibold capitalize">{result.subjectEngagement.chemistry.interest_level}</span>
                      </p>
                    </div>

                    {/* Mathematics */}
                    <div className="bg-[var(--color-surface)]/40 rounded-lg p-4">
                      <div className="flex justify-between items-center mb-2">
                        <h5 className="font-semibold text-[var(--color-foreground)]">Mathematics</h5>
                        <span className={`text-sm font-bold ${result.subjectEngagement.mathematics.score >= 70 ? 'text-green-600' :
                          result.subjectEngagement.mathematics.score >= 50 ? 'text-blue-600' : 'text-amber-600'
                          }`}>
                          {result.subjectEngagement.mathematics.score}%
                        </span>
                      </div>
                      <div className="w-full bg-[var(--color-surface)] rounded-full h-2 mb-2">
                        <div
                          className={`h-2 rounded-full ${result.subjectEngagement.mathematics.score >= 70 ? 'bg-green-600' :
                            result.subjectEngagement.mathematics.score >= 50 ? 'bg-blue-600' : 'bg-amber-600'
                            }`}
                          style={{ width: `${result.subjectEngagement.mathematics.score}%` }}
                        />
                      </div>
                      <p className="text-xs text-[var(--color-foreground)]/70">
                        Interest: <span className="font-semibold capitalize">{result.subjectEngagement.mathematics.interest_level}</span>
                      </p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-teal-50 rounded-lg p-4">
                      <h5 className="font-semibold text-teal-900 mb-2 text-sm">Priority Focus</h5>
                      <p className="text-sm text-teal-700">{result.subjectEngagement.priority_focus}</p>
                    </div>
                    <div className="bg-blue-50 rounded-lg p-4">
                      <h5 className="font-semibold text-blue-900 mb-2 text-sm">Timeline Estimate</h5>
                      <p className="text-sm text-blue-700">{result.academicReadiness.timeline_estimate}</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}

        {/* CTA Section */}



        {/* Secondary CTA */}
        {result?.categories && result.categories.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-[var(--color-surface)]/60 backdrop-blur-sm border border-[var(--color-border)] rounded-2xl p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 text-white shadow-md">
                <Target className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-[var(--color-foreground)]">Career Categories Overview</h3>
                <p className="text-[var(--color-foreground)]/70">Deep dive into paths that match your profile</p>
              </div>
            </div>

            <div className="space-y-6">
              {result.categories.slice(0, 6).map((category: any, index: number) => {
                return (
                  <JEECategoryCard
                    key={category.id}
                    category={category}
                    index={index}
                    analytics={result}
                  />
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Personalized Simulation CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="mt-10"
        >
          <div className="bg-violet-700 rounded-2xl p-8 shadow-lg text-white text-center">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-[var(--color-surface)]/30 rounded-lg">
                <Sparkles className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Your Personalized Future Simulation</h3>
                <p className="text-sm text-violet-100">AI-powered career journey visualization</p>
              </div>
            </div>
            <p className="text-lg mb-6 text-violet-100 max-w-2xl mx-auto">
              Experience a detailed simulation of your engineering career path over the next 4 years.
              See milestones, challenges, and success probabilities based on YOUR unique profile.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => {
                  const topCategory = result?.categories
                    .filter((c) => !c.blocked && c.alignment !== 'exploratory')
                    .sort((a, b) => b.alignmentScore - a.alignmentScore)[0];
                  if (topCategory) {
                    router.push(`/possibility/jee-repeater/simulation-personalized?category=${topCategory.id}`);
                  } else {
                    router.push('/possibility/jee-repeater/simulation-personalized');
                  }
                }}
                className="px-8 py-4 bg-[var(--color-electric)] text-white rounded-xl font-bold text-lg hover:opacity-90 transition-all inline-flex items-center gap-3"
              >
                <Sparkles className="h-5 w-5" />
                View Top Match Simulation
              </button>
              <button
                onClick={() => router.push('/possibility/jee-repeater/simulation-personalized')}
                className="px-6 py-3 bg-violet-600 text-white rounded-xl font-semibold hover:bg-violet-500 transition-all inline-flex items-center gap-2"
              >
                Explore All Paths
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
