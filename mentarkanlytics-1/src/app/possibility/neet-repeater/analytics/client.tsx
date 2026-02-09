"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Compass,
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
  Lightbulb,
  Heart,
  MessageCircle,
  Star,
  Shield,
  Stethoscope,
  Clock,
  BookOpen,
  GraduationCap,
  RefreshCw,
} from "lucide-react";
import { CategoryCard } from "@/components/possibility/CategoryCard";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";
import type { NEETPossibilityOutput, NEETDomainId, NeetRepeaterPossibilityInsights } from "@/lib/possibility/neet/types";
import SmartLoader from "@/components/ui/SmartLoader";
import { ParticleField, NeuralGrid, DataStream } from "@/components/layout/Backgrounds";
import { logger } from "@/lib/utils/logger";

// Domain configuration with solid colors (NEET theme - Rose)
const DOMAIN_CONFIG: Record<NEETDomainId, {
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
    description: "Measures your mental stamina for continued NEET preparation and ability to handle study fatigue after a drop year.",
  },
  medical_learning_alignment: {
    label: "Medical Learning Alignment",
    shortLabel: "Learning",
    icon: <Stethoscope className="h-6 w-6" />,
    bgColor: "bg-rose-700",
    description: "How well your learning style aligns with medical education - memorization, pattern recognition, and application.",
  },
  pressure_identity_load: {
    label: "Pressure & Identity Load",
    shortLabel: "Pressure",
    icon: <Heart className="h-6 w-6" />,
    bgColor: "bg-pink-600",
    description: "Your ability to handle repeater-specific pressure and manage expectations during your comeback journey.",
  },
  execution_stability: {
    label: "Execution & Life Stability",
    shortLabel: "Execution",
    icon: <Zap className="h-6 w-6" />,
    bgColor: "bg-emerald-600",
    description: "How consistently you can follow through on study plans and maintain balance during this crucial year.",
  },
  human_career_orientation: {
    label: "Medical Career Orientation",
    shortLabel: "Orientation",
    icon: <Brain className="h-6 w-6" />,
    bgColor: "bg-violet-600",
    description: "Your clarity and motivation towards a career in medicine, even after the previous attempt.",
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

// Elder brother/sister messages for NEET repeaters
const getNEETRepeaterElderMessage = (
  domainScores: Record<NEETDomainId, { score: number; band: string }>,
  studentName: string | null
) => {
  const name = studentName ? studentName.split(' ')[0] : null;
  const avgScore = Object.values(domainScores).reduce((acc, d) => acc + d.score, 0) / 5;
  const endurance = domainScores.preparation_endurance;
  const pressure = domainScores.pressure_identity_load;
  const learning = domainScores.medical_learning_alignment;

  if (avgScore >= 70) {
    return {
      title: name ? `${name}, Your Persistence Will Pay Off! 🌟` : "Your Persistence Will Pay Off! 🌟",
      message: "Many successful doctors took multiple attempts to crack NEET. What matters is that you're still here, still fighting. Your profile shows the resilience and dedication that medical schools look for. Taking a drop year showed maturity – you knew you needed more preparation, and you took that step. Now let's make this year count.",
      type: "celebration" as const,
      tips: [
        "Your experience from last attempt is invaluable – use it wisely",
        "Focus on filling specific gaps rather than redoing everything",
        "Practice NCERT thoroughly – it's still the NEET Bible",
        "Your exam experience gives you an edge in time management"
      ]
    };
  }

  if (pressure?.band === 'fragile' || pressure?.band === 'strained') {
    return {
      title: name ? `${name}, The Pressure is Real – But So is Your Strength 💚` : "The Pressure is Real – But So is Your Strength 💚",
      message: "NEET repeater pressure is intense – the expectations, the comparisons, the fear of another setback. I see it in your responses, and I want you to know: what you're feeling is completely valid. But here's what you need to remember – you're preparing to be a healer. That journey requires learning to heal yourself first.",
      type: "encouragement" as const,
      tips: [
        "Your worth is not defined by exam outcomes – medicine has many paths",
        "Connect with other repeaters – they understand what you're going through",
        "Take mental health seriously – a stressed mind can't perform optimally",
        "Celebrate small wins – every chapter mastered is progress"
      ]
    };
  }

  if (endurance?.band === 'fragile' || endurance?.band === 'strained') {
    return {
      title: name ? `${name}, Let's Rebuild Your Study Stamina 🔥` : "Let's Rebuild Your Study Stamina 🔥",
      message: "After a year of intense preparation, feeling burnt out is natural. Your preparation endurance needs rebuilding – and that's not a failure, it's just where we need to focus. The key isn't to push harder; it's to study smarter. Many successful NEET qualifiers rebuilt their stamina exactly like this.",
      type: "action" as const,
      tips: [
        "Start with shorter, focused study sessions and gradually build up",
        "Use active recall instead of passive reading – it's more efficient",
        "Prioritize sleep – tired brains don't retain Biology facts well",
        "Include physical activity to refresh your mind and body"
      ]
    };
  }

  return {
    title: name ? `${name}, This Is Your Comeback Year 🎯` : "This Is Your Comeback Year 🎯",
    message: "Let me be honest with you – your profile shows areas that need improvement. But that's exactly why you took this drop year, right? To fill those gaps. Many successful doctors weren't naturally the best – they were the most determined. You now have something first-timers don't: exam experience and self-awareness.",
    type: "insight" as const,
    tips: [
      "Analyze your previous attempt – where did you lose marks?",
      "Focus 60% of your time on weak areas, 40% on maintaining strengths",
      "Set weekly measurable goals, not just monthly targets",
      learning?.band === 'strong' ? "Your learning ability is good – now apply it strategically" : "Try different study techniques until you find what clicks"
    ]
  };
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

      const fetchProfileName = async () => {
        const storedUserId = sessionStorage.getItem('career-simulation-user-id') ||
          sessionStorage.getItem('neet-diagnostic-user-id') ||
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
        message="Analyzing Your Comeback Journey..."
        description="Mapping your resilience to healthcare career possibilities."
        theme="dark"
      />
    );
  }

  if (error || !result) {
    return (
      <div className="min-h-screen bg-[var(--color-background)] flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <AlertCircle className="h-12 w-12 text-[var(--color-error)] mx-auto mb-4" />
          <p className="text-[var(--color-foreground)] mb-6">{error || "No results found"}</p>
          <button
            onClick={() => router.push("/possibility/neet-repeater")}
            className="px-6 py-3 rounded-xl bg-[var(--color-rose)] text-white font-semibold hover:opacity-90 transition-all"
          >
            Start Over
          </button>
        </div>
      </div>
    );
  }

  const domainScores = result.domainScores;
  const builtCards = result.builtCards;
  const elderMessage = getNEETRepeaterElderMessage(domainScores, studentName);
  const dropProfile = result.dropProfile;

  const radarData = Object.entries(domainScores).map(([domainId, score]) => ({
    domain: DOMAIN_CONFIG[domainId as NEETDomainId]?.shortLabel || domainId,
    score: score.score,
    fullScore: 100,
  }));

  const avgScore = Math.round(Object.values(domainScores).reduce((acc, d) => acc + d.score, 0) / Object.keys(domainScores).length);

  const handleViewCategories = () => {
    router.push("/possibility/neet-repeater/categories");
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
              onClick={() => router.push("/possibility/neet-repeater")}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-[var(--color-foreground)]/70 hover:text-[var(--color-rose)] hover:bg-[var(--color-surface)] transition-all"
            >
              <ArrowLeft className="h-5 w-5" />
              <span className="font-medium">Back to Quiz</span>
            </button>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-[var(--color-rose)] text-white">
                <BarChart3 className="h-5 w-5" />
              </div>
              <h1 className="text-xl font-bold text-[var(--color-foreground)]">Your Possibility Analytics</h1>
              <span className="px-2 py-1 bg-amber-500/20 text-amber-300 text-xs font-semibold rounded-full">Repeater</span>
            </div>
            <button
              onClick={handleViewCategories}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--color-surface)] text-[var(--color-foreground)] border border-[var(--color-border)] hover:border-[var(--color-rose)] transition-all"
            >
              <Compass className="h-4 w-4" />
              <span className="font-medium">Explore Categories</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Drop Profile Context */}
        {dropProfile && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <div className="bg-amber-500/10 border-2 border-amber-500/30 rounded-xl p-4 flex items-center gap-3">
              <RefreshCw className="h-5 w-5 text-amber-400 flex-shrink-0" />
              <div>
                <span className="font-semibold text-[var(--color-foreground)]">{dropProfile.label}:</span>
                <span className="text-[var(--color-foreground)]/70 ml-2 text-sm">{dropProfile.preview}</span>
              </div>
            </div>
          </motion.div>
        )}

        {/* Elder Brother/Sister AI Message Block */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`relative overflow-hidden rounded-2xl border-2 p-8 mb-10 ${elderMessage.type === 'celebration' ? 'border-emerald-500/50 bg-emerald-500/10' :
            elderMessage.type === 'encouragement' ? 'border-rose-500/50 bg-rose-500/10' :
              elderMessage.type === 'action' ? 'border-rose-500/50 bg-rose-500/10' :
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
                  elderMessage.type === 'action' ? 'bg-rose-700' :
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
                  <Sparkles className="h-4 w-4 text-[var(--color-rose)]" />
                  <span className="text-sm font-medium text-[var(--color-foreground)]/70">AI Mentor Analysis</span>
                </div>
              </div>
            </div>

            <p className="text-lg leading-relaxed text-[var(--color-foreground)] mb-6">
              {elderMessage.message}
            </p>

            {elderMessage.tips && elderMessage.tips.length > 0 && (
              <div className={`p-5 rounded-xl border ${elderMessage.type === 'celebration' ? 'bg-emerald-500/10 border-emerald-500/30' :
                elderMessage.type === 'encouragement' ? 'bg-rose-500/10 border-rose-500/30' :
                  elderMessage.type === 'action' ? 'bg-rose-500/10 border-rose-500/30' :
                    'bg-amber-500/10 border-amber-500/30'
                }`}>
                <h4 className="font-bold text-[var(--color-foreground)] mb-3 flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  What You Should Do Next
                </h4>
                <ul className="space-y-3">
                  {elderMessage.tips.map((tip, index) => (
                    <li key={index} className="flex items-start gap-3 text-[var(--color-foreground)]/90">
                      <CheckCircle2 className="h-5 w-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span className="font-medium">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </motion.div>

        {/* Overall Score Card - Rose theme */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-rose-700 rounded-2xl p-8 mb-10 text-white shadow-xl"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-xl font-semibold mb-2 opacity-90">Overall Comeback Readiness</h3>
              <div className="text-6xl font-bold mb-4">{avgScore}%</div>
              <p className="text-rose-100 text-lg leading-relaxed">
                This score reflects your overall alignment with medical career paths, factoring in your
                experience as a repeater and your growth areas since your previous attempt.
              </p>
            </div>
            <div className="bg-white/10 rounded-xl p-6 backdrop-blur-sm">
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
            <div className="p-3 rounded-xl bg-rose-700 text-white">
              <Target className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-[var(--color-foreground)]">Detailed Domain Analysis</h3>
              <p className="text-[var(--color-foreground)]/70">Deep dive into your comeback preparation profile</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(domainScores).map(([domainId, score], index) => {
              const config = DOMAIN_CONFIG[domainId as NEETDomainId];
              if (!config) return null;

              const bandConfig = BAND_CONFIG[score.band] || BAND_CONFIG.developing;
              const domainInsight = aiInsights?.domainInsights?.[domainId as NEETDomainId];

              return (
                <motion.div
                  key={domainId}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="bg-[var(--color-surface)]/60 backdrop-blur-sm rounded-2xl border border-[var(--color-border)] overflow-hidden hover:border-[var(--color-rose)]/50 transition-all"
                >
                  <div className={`${config.bgColor} p-5 text-white`}>
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-white/20">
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

                  <div className="p-5">
                    <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-semibold mb-4 ${bandConfig.bgColor} ${bandConfig.textColor}`}>
                      <Shield className="h-4 w-4" />
                      {bandConfig.label}
                    </div>

                    <div className="mb-4">
                      <div className="h-3 bg-[var(--color-foreground)]/20 rounded-full overflow-hidden">
                        <motion.div
                          className={bandConfig.color}
                          initial={{ width: 0 }}
                          animate={{ width: `${score.score}%` }}
                          transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                          style={{ height: '100%', borderRadius: '9999px' }}
                        />
                      </div>
                    </div>

                    <p className="text-[var(--color-foreground)]/70 text-sm leading-relaxed mb-4">
                      {config.description}
                    </p>

                    {loadingAI ? (
                      <div className="flex items-center gap-2 text-[var(--color-foreground)]/50 text-sm">
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Analyzing...</span>
                      </div>
                    ) : domainInsight ? (
                      <div className="space-y-4">
                        <div className="p-3 rounded-lg bg-[var(--color-surface)]/60 border border-[var(--color-border)]">
                          <p className="text-sm text-[var(--color-foreground)]/90 leading-relaxed">
                            {domainInsight.summary}
                          </p>
                        </div>

                        {domainInsight.strengths?.length > 0 && (
                          <div>
                            <h5 className="text-xs font-bold text-emerald-400 uppercase tracking-wide mb-2 flex items-center gap-1">
                              <CheckCircle2 className="h-3 w-3" />
                              Key Assets
                            </h5>
                            <ul className="space-y-1.5">
                              {domainInsight.strengths.slice(0, 2).map((s, i) => (
                                <li key={i} className="text-xs text-[var(--color-foreground)]/80 flex items-start gap-2">
                                  <span className="text-emerald-500 mt-0.5">✓</span>
                                  {s}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {domainInsight.considerations?.length > 0 && (
                          <div>
                            <h5 className="text-xs font-bold text-amber-700 uppercase tracking-wide mb-2 flex items-center gap-1">
                              <Lightbulb className="h-3 w-3" />
                              Growth Areas
                            </h5>
                            <ul className="space-y-1.5">
                              {domainInsight.considerations.slice(0, 2).map((c, i) => (
                                <li key={i} className="text-xs text-[var(--color-foreground)]/80 flex items-start gap-2">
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
                <h3 className="text-2xl font-bold text-[var(--color-foreground)]">Your Built Capabilities</h3>
                <p className="text-[var(--color-foreground)]/70">Skills you&apos;ve developed that support your medical journey</p>
              </div>
            </div>

            {aiInsights?.capabilityInsights && (
              <div className="bg-rose-500/10 border-2 border-rose-500/30 rounded-2xl p-6 mb-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-rose-700 text-white flex-shrink-0">
                    <Sparkles className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-rose-900 mb-2">Your Unique Strengths as a Repeater</h4>
                    <p className="text-rose-800 leading-relaxed mb-4">
                      {aiInsights.capabilityInsights.summary}
                    </p>
                    {aiInsights.capabilityInsights.highlights?.length > 0 && (
                      <ul className="space-y-2">
                        {aiInsights.capabilityInsights.highlights.map((h, i) => (
                          <li key={i} className="flex items-start gap-2 text-[var(--color-rose)]">
                            <Star className="h-5 w-5 text-rose-500 mt-0.5 flex-shrink-0" />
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
                  className="bg-[var(--color-surface)]/60 backdrop-blur-sm rounded-xl border border-[var(--color-border)] p-5 hover:border-[var(--color-rose)]/50 transition-all"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-rose-700 flex items-center justify-center text-white flex-shrink-0 shadow-md">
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

        {/* Detailed Analytics Section - NEW */}
        {result.medicalLearningStyle && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mb-10"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-br from-purple-600 to-purple-700 text-white shadow-lg">
                <Brain className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-[var(--color-foreground)]">Detailed Analytics</h3>
                <p className="text-[var(--color-foreground)]/70">Deep insights into your preparation patterns and readiness</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Medical Learning Style */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.65 }}
                className="bg-[var(--color-surface)]/60 backdrop-blur-sm rounded-xl border border-[var(--color-border)] p-6 hover:border-purple-500/50 transition-all"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-purple-100">
                    <Brain className="h-5 w-5 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-[var(--color-foreground)]">Medical Learning Style</h4>
                    <p className="text-sm text-purple-600 font-semibold">{result.medicalLearningStyle.label}</p>
                  </div>
                </div>
                <p className="text-slate-700 leading-relaxed mb-4 text-sm">
                  {result.medicalLearningStyle.description}
                </p>
                <div className="space-y-3">
                  <div>
                    <h5 className="text-xs font-bold text-emerald-700 uppercase tracking-wide mb-2 flex items-center gap-1">
                      <CheckCircle2 className="h-3 w-3" />
                      Your Strengths
                    </h5>
                    <ul className="space-y-1">
                      {result.medicalLearningStyle.strengths.slice(0, 2).map((s, i) => (
                        <li key={i} className="text-xs text-[var(--color-foreground)]/80 flex items-start gap-2">
                          <span className="text-emerald-500 mt-0.5">✓</span>
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-amber-700 uppercase tracking-wide mb-2 flex items-center gap-1">
                      <Lightbulb className="h-3 w-3" />
                      Study Approach
                    </h5>
                    <p className="text-xs text-[var(--color-foreground)]/80">{result.medicalLearningStyle.study_approach}</p>
                  </div>
                </div>
              </motion.div>

              {/* Preparation Rhythm */}
              {result.preparationRhythm && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  className="bg-[var(--color-surface)]/60 backdrop-blur-sm rounded-xl border border-[var(--color-border)] p-6 hover:border-blue-500/50 transition-all"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-lg bg-blue-100">
                      <Clock className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-[var(--color-foreground)]">Preparation Rhythm</h4>
                      <p className="text-sm text-blue-400 font-semibold">{result.preparationRhythm.label}</p>
                    </div>
                  </div>
                  <p className="text-slate-700 leading-relaxed mb-4 text-sm">
                    {result.preparationRhythm.description}
                  </p>
                  <div className="grid grid-cols-3 gap-3 mb-3">
                    <div className="bg-[var(--color-surface)]/40 rounded-lg p-2 text-center">
                      <p className="text-xs text-[var(--color-foreground)]/70 mb-1">Endurance</p>
                      <p className={`text-sm font-bold ${result.preparationRhythm.endurance_level === 'high' ? 'text-emerald-600' :
                        result.preparationRhythm.endurance_level === 'moderate' ? 'text-blue-600' :
                          'text-amber-600'
                        }`}>
                        {result.preparationRhythm.endurance_level.charAt(0).toUpperCase() + result.preparationRhythm.endurance_level.slice(1)}
                      </p>
                    </div>
                    <div className="bg-[var(--color-surface)]/60 rounded-lg p-2 text-center">
                      <p className="text-xs text-[var(--color-foreground)]/60 mb-1">Burnout Risk</p>
                      <p className={`text-sm font-bold ${result.preparationRhythm.burnout_risk === 'low' ? 'text-emerald-600' :
                        result.preparationRhythm.burnout_risk === 'moderate' ? 'text-amber-600' :
                          'text-red-600'
                        }`}>
                        {result.preparationRhythm.burnout_risk.charAt(0).toUpperCase() + result.preparationRhythm.burnout_risk.slice(1)}
                      </p>
                    </div>
                    <div className="bg-[var(--color-surface)]/60 rounded-lg p-2 text-center">
                      <p className="text-xs text-[var(--color-foreground)]/60 mb-1">Recovery</p>
                      <p className={`text-sm font-bold ${result.preparationRhythm.recovery_speed === 'fast' ? 'text-emerald-600' :
                        result.preparationRhythm.recovery_speed === 'moderate' ? 'text-blue-600' :
                          'text-amber-600'
                        }`}>
                        {result.preparationRhythm.recovery_speed.charAt(0).toUpperCase() + result.preparationRhythm.recovery_speed.slice(1)}
                      </p>
                    </div>
                  </div>
                  <div className="bg-blue-50 rounded-lg p-3">
                    <p className="text-xs font-semibold text-blue-900 mb-1">Optimal Schedule:</p>
                    <p className="text-xs text-blue-700">{result.preparationRhythm.optimal_schedule}</p>
                  </div>
                </motion.div>
              )}

              {/* Pressure Management */}
              {result.pressureManagement && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.75 }}
                  className="bg-[var(--color-surface)]/60 backdrop-blur-sm rounded-xl border border-[var(--color-border)] p-6 hover:border-[var(--color-rose)]/50 transition-all"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-lg bg-rose-500/20">
                      <Heart className="h-5 w-5 text-[var(--color-rose)]" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-[var(--color-foreground)]">Pressure Management</h4>
                      <p className="text-sm text-rose-600 font-semibold">{result.pressureManagement.label}</p>
                    </div>
                  </div>
                  <p className="text-[var(--color-foreground)]/80 leading-relaxed mb-4 text-sm">
                    {result.pressureManagement.description}
                  </p>
                  <div className="space-y-3">
                    {result.pressureManagement.triggers.length > 0 && (
                      <div>
                        <h5 className="text-xs font-bold text-amber-700 uppercase tracking-wide mb-2">Triggers</h5>
                        <ul className="space-y-1">
                          {result.pressureManagement.triggers.slice(0, 2).map((t, i) => (
                            <li key={i} className="text-xs text-[var(--color-foreground)]/80 flex items-start gap-2">
                              <span className="text-amber-500 mt-0.5">⚠</span>
                              {t}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {result.pressureManagement.coping_mechanisms.length > 0 && (
                      <div>
                        <h5 className="text-xs font-bold text-emerald-700 uppercase tracking-wide mb-2">Coping Strategies</h5>
                        <ul className="space-y-1">
                          {result.pressureManagement.coping_mechanisms.slice(0, 2).map((c, i) => (
                            <li key={i} className="text-xs text-[var(--color-foreground)]/80 flex items-start gap-2">
                              <span className="text-emerald-500 mt-0.5">✓</span>
                              {c}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

              {/* Execution Patterns */}
              {result.executionPatterns && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  className="bg-[var(--color-surface)]/60 backdrop-blur-sm rounded-xl border border-[var(--color-border)] p-6 hover:border-emerald-500/50 transition-all"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-lg bg-emerald-500/20">
                      <Target className="h-5 w-5 text-emerald-400" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-[var(--color-foreground)]">Execution & Consistency</h4>
                      <p className="text-sm text-green-600 font-semibold">{result.executionPatterns.label}</p>
                    </div>
                  </div>
                  <p className="text-[var(--color-foreground)]/80 leading-relaxed mb-4 text-sm">
                    {result.executionPatterns.description}
                  </p>
                  <div className="grid grid-cols-2 gap-3 mb-3">
                    <div className="bg-[var(--color-surface)]/60 rounded-lg p-2">
                      <p className="text-xs text-[var(--color-foreground)]/60 mb-1">Consistency</p>
                      <p className={`text-sm font-bold ${result.executionPatterns.consistency_level === 'high' ? 'text-emerald-600' :
                        result.executionPatterns.consistency_level === 'moderate' ? 'text-blue-600' :
                          'text-amber-600'
                        }`}>
                        {result.executionPatterns.consistency_level.charAt(0).toUpperCase() + result.executionPatterns.consistency_level.slice(1)}
                      </p>
                    </div>
                    <div className="bg-[var(--color-surface)]/60 rounded-lg p-2">
                      <p className="text-xs text-[var(--color-foreground)]/60 mb-1">Planning Style</p>
                      <p className="text-sm font-bold text-[var(--color-foreground)]">
                        {result.executionPatterns.planning_style.charAt(0).toUpperCase() + result.executionPatterns.planning_style.slice(1)}
                      </p>
                    </div>
                  </div>
                  {result.executionPatterns.optimization_tips.length > 0 && (
                    <div className="bg-green-50 rounded-lg p-3">
                      <p className="text-xs font-semibold text-green-900 mb-2">Optimization Tips:</p>
                      <ul className="space-y-1">
                        {result.executionPatterns.optimization_tips.slice(0, 2).map((tip, i) => (
                          <li key={i} className="text-xs text-[var(--color-foreground)]/80 flex items-start gap-2">
                            <span className="text-green-500 mt-0.5">→</span>
                            {tip}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </motion.div>
              )}

              {/* Career Motivation */}
              {result.careerMotivation && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.85 }}
                  className="bg-[var(--color-surface)]/60 backdrop-blur-sm rounded-xl border border-[var(--color-border)] p-6 hover:border-indigo-500/50 transition-all"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-lg bg-indigo-500/20">
                      <Compass className="h-5 w-5 text-indigo-400" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-[var(--color-foreground)]">Career Motivation</h4>
                      <p className="text-sm text-indigo-600 font-semibold">{result.careerMotivation.label}</p>
                    </div>
                  </div>
                  <p className="text-[var(--color-foreground)]/80 leading-relaxed mb-4 text-sm">
                    {result.careerMotivation.description}
                  </p>
                  <div className="space-y-3">
                    <div className="bg-[var(--color-surface)]/60 rounded-lg p-3">
                      <p className="text-xs text-[var(--color-foreground)]/60 mb-2">Alignment with Medicine</p>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-[var(--color-foreground)]/20 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full ${result.careerMotivation.alignment_with_medicine === 'strong' ? 'bg-emerald-500 w-full' :
                              result.careerMotivation.alignment_with_medicine === 'moderate' ? 'bg-blue-500 w-2/3' :
                                'bg-amber-500 w-1/3'
                              }`}
                          />
                        </div>
                        <span className={`text-xs font-bold ${result.careerMotivation.alignment_with_medicine === 'strong' ? 'text-emerald-600' :
                          result.careerMotivation.alignment_with_medicine === 'moderate' ? 'text-blue-600' :
                            'text-amber-600'
                          }`}>
                          {result.careerMotivation.alignment_with_medicine.charAt(0).toUpperCase() + result.careerMotivation.alignment_with_medicine.slice(1)}
                        </span>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="bg-indigo-500/10 rounded-lg p-2 text-center border border-indigo-500/20">
                        <p className="text-xs text-indigo-400 mb-1">Intrinsic</p>
                        <p className="text-lg font-bold text-indigo-300">{result.careerMotivation.intrinsic_vs_extrinsic.intrinsic}%</p>
                      </div>
                      <div className="bg-[var(--color-surface)]/60 rounded-lg p-2 text-center">
                        <p className="text-xs text-[var(--color-foreground)]/60 mb-1">Extrinsic</p>
                        <p className="text-lg font-bold text-[var(--color-foreground)]">{result.careerMotivation.intrinsic_vs_extrinsic.extrinsic}%</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Subject Engagement & Academic Readiness - Combined Card */}
              {result.subjectEngagement && result.academicReadiness && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 }}
                  className="bg-[var(--color-surface)]/60 backdrop-blur-sm rounded-xl border border-[var(--color-border)] p-6 hover:border-teal-500/50 transition-all lg:col-span-2"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-lg bg-teal-100">
                      <GraduationCap className="h-5 w-5 text-teal-600" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-[var(--color-foreground)]">Academic Readiness Assessment</h4>
                      <p className="text-sm text-teal-600 font-semibold">
                        Overall Score: {result.academicReadiness.overall_score}% - {
                          result.academicReadiness.band === 'ready_for_exam' ? 'Ready for Exam' :
                            result.academicReadiness.band === 'building_momentum' ? 'Building Momentum' :
                              result.academicReadiness.band === 'needs_focused_effort' ? 'Needs Focused Effort' :
                                'Requires Intervention'
                        }
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    {/* Biology */}
                    <div className="bg-green-50 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h5 className="text-sm font-bold text-green-900">Biology</h5>
                        <span className="text-xs font-semibold text-green-700">{result.subjectEngagement.biology.score}%</span>
                      </div>
                      <div className="bg-green-200 rounded-full h-2 mb-2">
                        <div
                          className="bg-green-600 h-2 rounded-full"
                          style={{ width: `${result.subjectEngagement.biology.score}%` }}
                        />
                      </div>
                      <p className="text-xs text-green-700 mb-2">
                        Interest: {result.subjectEngagement.biology.interest_level.charAt(0).toUpperCase() + result.subjectEngagement.biology.interest_level.slice(1)}
                      </p>
                      {result.academicReadiness.subject_breakdown.biology.priority_actions.length > 0 && (
                        <p className="text-xs text-green-600">
                          → {result.academicReadiness.subject_breakdown.biology.priority_actions[0]}
                        </p>
                      )}
                    </div>

                    {/* Chemistry */}
                    <div className="bg-blue-500/10 rounded-lg p-4 border border-blue-500/20">
                      <div className="flex items-center justify-between mb-2">
                        <h5 className="text-sm font-bold text-blue-900">Chemistry</h5>
                        <span className="text-xs font-semibold text-blue-700">{result.subjectEngagement.chemistry.score}%</span>
                      </div>
                      <div className="bg-blue-200 rounded-full h-2 mb-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full"
                          style={{ width: `${result.subjectEngagement.chemistry.score}%` }}
                        />
                      </div>
                      <p className="text-xs text-blue-700 mb-2">
                        Interest: {result.subjectEngagement.chemistry.interest_level.charAt(0).toUpperCase() + result.subjectEngagement.chemistry.interest_level.slice(1)}
                      </p>
                      {result.academicReadiness.subject_breakdown.chemistry.priority_actions.length > 0 && (
                        <p className="text-xs text-blue-600">
                          → {result.academicReadiness.subject_breakdown.chemistry.priority_actions[0]}
                        </p>
                      )}
                    </div>

                    {/* Physics */}
                    <div className="bg-purple-50 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h5 className="text-sm font-bold text-purple-900">Physics</h5>
                        <span className="text-xs font-semibold text-purple-700">{result.subjectEngagement.physics.score}%</span>
                      </div>
                      <div className="bg-purple-200 rounded-full h-2 mb-2">
                        <div
                          className="bg-purple-600 h-2 rounded-full"
                          style={{ width: `${result.subjectEngagement.physics.score}%` }}
                        />
                      </div>
                      <p className="text-xs text-purple-700 mb-2">
                        Interest: {result.subjectEngagement.physics.interest_level.charAt(0).toUpperCase() + result.subjectEngagement.physics.interest_level.slice(1)}
                      </p>
                      {result.academicReadiness.subject_breakdown.physics.priority_actions.length > 0 && (
                        <p className="text-xs text-purple-600">
                          → {result.academicReadiness.subject_breakdown.physics.priority_actions[0]}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="bg-teal-500/10 rounded-lg p-4 border border-teal-500/20">
                    <p className="text-xs font-semibold text-teal-900 mb-2">Priority Focus:</p>
                    <p className="text-sm text-teal-700 mb-3">{result.subjectEngagement.priority_focus}</p>
                    <p className="text-xs font-semibold text-teal-900 mb-1">Timeline:</p>
                    <p className="text-xs text-teal-600">{result.academicReadiness.timeline_estimate}</p>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}

        {/* CTA Section */}



        {result?.categories && result.categories.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-[var(--color-surface)]/60 backdrop-blur-sm border border-[var(--color-border)] rounded-2xl p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-br from-rose-600 to-rose-700 text-white shadow-md">
                <Target className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-[var(--color-foreground)]">Career Categories Overview</h3>
                <p className="text-[var(--color-foreground)]/80">Deep dive into paths that match your profile</p>
              </div>
            </div>

            <div className="space-y-6">
              {result.categories.slice(0, 6).map((category: any, index: number) => {
                return (
                  <CategoryCard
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
          <div className="bg-rose-700 rounded-2xl p-8 shadow-lg text-white text-center">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-white/20 rounded-lg">
                <Sparkles className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Your Personalized Future Simulation</h3>
                <p className="text-sm text-rose-100">AI-powered career journey visualization</p>
              </div>
            </div>
            <p className="text-lg mb-6 text-rose-100 max-w-2xl mx-auto">
              Experience a detailed simulation of your medical career path over the next 4 years.
              See milestones, challenges, and success probabilities based on YOUR unique profile.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => {
                  const topCategory = result?.categories
                    .filter((c) => !c.blocked && c.alignment !== 'exploratory')
                    .sort((a, b) => b.alignmentScore - a.alignmentScore)[0];
                  if (topCategory) {
                    router.push(`/possibility/neet-repeater/simulation-personalized?category=${topCategory.id}`);
                  } else {
                    router.push('/possibility/neet-repeater/simulation-personalized');
                  }
                }}
                className="px-8 py-4 bg-[var(--color-electric)] text-white rounded-xl font-bold text-lg hover:opacity-90 transition-all inline-flex items-center gap-3"
              >
                <Sparkles className="h-5 w-5" />
                View Top Match Simulation
              </button>
              <button
                onClick={() => router.push('/possibility/neet-repeater/simulation-personalized')}
                className="px-6 py-3 bg-rose-600 text-white rounded-xl font-semibold hover:bg-rose-500 transition-all inline-flex items-center gap-2"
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
