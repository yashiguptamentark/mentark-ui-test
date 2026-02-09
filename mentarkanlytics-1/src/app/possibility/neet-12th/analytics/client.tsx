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
  Lightbulb,
  Heart,
  MessageCircle,
  Star,
  Shield,
  Stethoscope,
  Clock,
  Compass,
  BookOpen,
  GraduationCap,
} from "lucide-react";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";
import type { NEETPossibilityOutput, NEETDomainId, Neet12thPossibilityInsights } from "@/lib/possibility/neet/types";
import { getNeet12thPossibilityInsightsAction } from "./actions";
import SmartLoader from "@/components/ui/SmartLoader";
import { ParticleField, NeuralGrid, DataStream } from "@/components/layout/Backgrounds";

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
    description: "Measures your mental stamina for long-term NEET preparation and ability to handle study fatigue.",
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
    description: "Your ability to handle NEET pressure and manage expectations from family and self.",
  },
  execution_stability: {
    label: "Execution & Life Stability",
    shortLabel: "Execution",
    icon: <Zap className="h-6 w-6" />,
    bgColor: "bg-emerald-600",
    description: "How consistently you can follow through on study plans and maintain balance.",
  },
  human_career_orientation: {
    label: "Medical Career Orientation",
    shortLabel: "Orientation",
    icon: <Brain className="h-6 w-6" />,
    bgColor: "bg-violet-600",
    description: "Your clarity and motivation towards a career in medicine and healthcare.",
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

// Elder brother/sister messages for NEET students
const getNEETElderMessage = (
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
      title: name ? `${name}, You Have What It Takes! 🌟` : "You Have What It Takes! 🌟",
      message: "I can see the doctor in you already. Your Biology concepts are strong, your analytical thinking is developing well, and you have the dedication that medical schools look for. This isn't flattery – it's what your profile shows. Now let's make sure you convert this potential into results.",
      type: "celebration" as const,
      tips: [
        "Your foundation is solid – now focus on NEET-specific patterns",
        "Practice NCERT thoroughly – it's the NEET Bible for Biology",
        "Work on your speed without compromising accuracy",
        "Start solving previous year questions regularly"
      ]
    };
  }

  if (pressure?.band === 'fragile' || pressure?.band === 'strained') {
    return {
      title: name ? `${name}, Your Well-being Matters Too 💚` : "Your Well-being Matters Too 💚",
      message: "NEET preparation is intense, and I can see it's taking a toll. Here's something important: you're preparing to be a healer, and that starts with taking care of yourself. Burnout helps no one – not you, not your future patients. Let's find a sustainable pace that works for you.",
      type: "encouragement" as const,
      tips: [
        "Self-care isn't optional – it's essential for medical aspirants",
        "Connect with fellow NEET aspirants who understand your journey",
        "Your worth is not defined by a rank – many paths lead to medicine",
        "Take breaks to prevent burnout – even 10 minutes helps"
      ]
    };
  }

  if (endurance?.band === 'fragile' || endurance?.band === 'strained') {
    return {
      title: name ? `${name}, Let's Build Sustainable Habits ⚡` : "Let's Build Sustainable Habits ⚡",
      message: "Medical students need to retain massive amounts of information – that requires smart study habits, not just more hours. Your study patterns show room for improvement, and that's exactly what we can work on. Small changes in routine can lead to big improvements in retention.",
      type: "action" as const,
      tips: [
        "Use active recall: test yourself instead of just reading",
        "Create visual mnemonics for Biology – they stick better",
        "Space your revision using the 1-7-30 technique",
        "Study in focused blocks with clear goals for each session"
      ]
    };
  }

  return {
    title: name ? `${name}, Let's Build This Foundation Together 🎯` : "Let's Build This Foundation Together 🎯",
    message: "I want to be honest with you – there are areas that need more attention. But medicine is a marathon, not a sprint. The students who succeed aren't always the smartest at the start – they're the ones who identify weaknesses and work on them systematically. That's exactly what we're going to do.",
    type: "insight" as const,
    tips: [
      "Focus on NCERT first – it covers 90% of NEET Biology",
      "Identify your weakest subject and give it 40% of your time",
      "Practice MCQs daily to build speed and accuracy",
      learning?.band === 'strong' ? "Your learning style suits medical education – leverage it" : "Try different study methods to find what works for you"
    ]
  };
};

export default function NEET12thPossibilityAnalyticsClient() {
  const router = useRouter();
  const [result, setResult] = useState<NEETPossibilityOutput | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [studentName, setStudentName] = useState<string | null>(null);
  const [aiInsights, setAiInsights] = useState<Neet12thPossibilityInsights | null>(null);
  const [loadingAI, setLoadingAI] = useState(false);

  useEffect(() => {
    const stored = sessionStorage.getItem("neet-12th-possibility-result");
    if (!stored) {
      router.push("/possibility/neet-12th");
      return;
    }

    try {
      const parsed = JSON.parse(stored) as NEETPossibilityOutput;
      setResult(parsed);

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

        setLoadingAI(true);
        getNeet12thPossibilityInsightsAction(parsed, name).then(insights => {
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

  if (loading) {
    return (
      <SmartLoader
        message="Analyzing Your Medical Journey..."
        description="Mapping your preparation to healthcare career possibilities."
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
            onClick={() => router.push("/possibility/neet-12th")}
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
  const elderMessage = getNEETElderMessage(domainScores, studentName);

  const radarData = Object.entries(domainScores).map(([domainId, score]) => ({
    domain: DOMAIN_CONFIG[domainId as NEETDomainId]?.shortLabel || domainId,
    score: score.score,
    fullScore: 100,
  }));

  const avgScore = Math.round(Object.values(domainScores).reduce((acc, d) => acc + d.score, 0) / Object.keys(domainScores).length);

  return (
    <div className="min-h-screen bg-[var(--color-background)] relative text-[var(--color-foreground)]">
      {/* Header - Dark themed */}
      <div className="sticky top-0 z-20 bg-[var(--color-background)]/80 backdrop-blur-md border-b border-[var(--color-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push("/possibility/neet-12th")}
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
            </div>
            <div className="w-24" />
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
              elderMessage.type === 'action' ? 'border-[var(--color-rose)]/50 bg-[var(--color-rose)]/10' :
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
                      <CheckCircle2 className="h-5 w-5 text-emerald-600 mt-0.5 flex-shrink-0" />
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
              <h3 className="text-xl font-semibold mb-2 opacity-90">Overall Medical Readiness</h3>
              <div className="text-6xl font-bold mb-4">{avgScore}%</div>
              <p className="text-rose-100 text-lg leading-relaxed">
                This score reflects your overall alignment with medical career paths based on
                preparation endurance, learning style, pressure handling, execution stability, and career orientation.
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
              <p className="text-[var(--color-foreground)]/80">Deep dive into each aspect of your medical preparation profile</p>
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

                    <p className="text-[var(--color-foreground)]/80 text-sm leading-relaxed mb-4">
                      {config.description}
                    </p>

                    {loadingAI ? (
                      <div className="flex items-center gap-2 text-[var(--color-foreground)]/60 text-sm">
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Analyzing...</span>
                      </div>
                    ) : domainInsight ? (
                      <div className="space-y-4">
                        <div className="p-3 rounded-lg bg-[var(--color-surface)]/40 border border-[var(--color-border)]">
                          <p className="text-sm text-[var(--color-foreground)]/90 leading-relaxed">
                            {domainInsight.summary}
                          </p>
                        </div>

                        {domainInsight.strengths?.length > 0 && (
                          <div>
                            <h5 className="text-xs font-bold text-emerald-700 uppercase tracking-wide mb-2 flex items-center gap-1">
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
                <p className="text-[var(--color-foreground)]/80">Skills you&apos;ve developed that support your medical journey</p>
              </div>
            </div>

            {aiInsights?.capabilityInsights && (
              <div className="bg-rose-50 border-2 border-rose-200 rounded-2xl p-6 mb-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-rose-700 text-white flex-shrink-0">
                    <Sparkles className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-rose-900 mb-2">Your Unique Strengths</h4>
                    <p className="text-rose-800 leading-relaxed mb-4">
                      {aiInsights.capabilityInsights.summary}
                    </p>
                    {aiInsights.capabilityInsights.highlights?.length > 0 && (
                      <ul className="space-y-2">
                        {aiInsights.capabilityInsights.highlights.map((h, i) => (
                          <li key={i} className="flex items-start gap-2 text-rose-700">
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
                  className="bg-[var(--color-surface)]/60 backdrop-blur-sm rounded-xl border border-[var(--color-border)] p-5 hover:border-[var(--color-rose)]/50 hover:shadow-lg transition-all"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-rose-700 flex items-center justify-center text-white flex-shrink-0 shadow-md">
                      <Award className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[var(--color-foreground)] text-lg mb-2">{card.title}</h4>
                      <p className="text-[var(--color-foreground)]/80 leading-relaxed">{card.description}</p>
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
          transition={{ delay: 0.7 }}
          className="space-y-5"
        >
          <div className="bg-rose-700 rounded-2xl p-8 text-center text-white shadow-xl">
            <div className="flex items-center gap-3 mb-4 justify-center">
              <div className="p-3 bg-[var(--color-surface)]/30 rounded-lg">
                <Sparkles className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Your Personalized Medical Career Simulation</h3>
                <p className="text-sm text-rose-100">AI-powered healthcare journey visualization</p>
              </div>
            </div>
            <p className="text-lg mb-6 text-rose-100 max-w-2xl mx-auto">
              Experience a detailed simulation of your healthcare career path over the next 5+ years.
              See residency, specialization, and career milestones based on YOUR unique medical profile.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => {
                  const topCategory = result?.categories
                    .filter((c) => !c.blocked && c.alignment !== 'exploratory')
                    .sort((a, b) => b.alignmentScore - a.alignmentScore)[0];
                  if (topCategory) {
                    router.push(`/possibility/neet-12th/simulation-personalized?category=${topCategory.id}`);
                  } else {
                    router.push('/possibility/neet-12th/simulation-personalized');
                  }
                }}
                className="px-8 py-4 bg-[var(--color-rose)] text-white rounded-xl font-bold text-lg hover:opacity-90 transition-all inline-flex items-center gap-3"
              >
                <Sparkles className="h-5 w-5" />
                View Top Match Simulation
              </button>
              <button
                onClick={() => router.push('/possibility/neet-12th/simulation-personalized')}
                className="px-6 py-3 bg-rose-600 text-white rounded-xl font-semibold hover:bg-rose-500 transition-all inline-flex items-center gap-2"
              >
                Explore All Specialties
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Career Categories Overview */}
          {result?.categories && result.categories.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-[var(--color-surface)]/60 backdrop-blur-sm border border-[var(--color-border)] rounded-2xl p-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-rose-700 text-white">
                  <Target className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-[var(--color-foreground)]">Career Categories Overview</h3>
                  <p className="text-[var(--color-foreground)]/80">Your alignment with different medical and healthcare paths</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {result.categories.slice(0, 6).map((category: any, index: number) => {
                  const alignmentColor = category.alignment === 'strong' ? 'from-emerald-500 to-emerald-600' :
                    category.alignment === 'moderate' ? 'from-blue-500 to-blue-600' :
                      'from-slate-400 to-slate-500';

                  return (
                    <motion.div
                      key={category.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.7 + index * 0.1 }}
                      className="bg-[var(--color-surface)]/40 border-2 border-[var(--color-border)] rounded-2xl p-6 hover:border-rose-300 hover:shadow-lg transition-all"
                    >
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${alignmentColor} flex items-center justify-center text-xl mb-4`}>
                        {category.alignment === 'strong' ? '⭐' : category.alignment === 'moderate' ? '✨' : '🔍'}
                      </div>

                      <h4 className="text-lg font-bold text-[var(--color-foreground)] mb-2">
                        {category.label}
                      </h4>

                      <p className="text-[var(--color-foreground)]/80 text-sm mb-4 line-clamp-2">
                        {category.one_liner}
                      </p>

                      <div className="mb-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs text-[var(--color-foreground)]/60">Alignment</span>
                          <span className="text-sm font-semibold text-[var(--color-foreground)]/90">
                            {Math.round(category.alignmentScore)}%
                          </span>
                        </div>
                        <div className="h-2 bg-[var(--color-surface)] rounded-full overflow-hidden">
                          <div
                            className={`h-full bg-gradient-to-r ${alignmentColor} rounded-full`}
                            style={{ width: `${category.alignmentScore}%` }}
                          />
                        </div>
                      </div>

                      <div className="text-xs text-[var(--color-foreground)]/60 capitalize font-medium">
                        {category.alignment} match
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {result.categories.length > 6 && (
                <div className="text-center mt-6">
                  <p className="text-[var(--color-foreground)]/80 text-sm mb-4">
                    Showing top 6 categories. Explore more paths through simulation.
                  </p>
                </div>
              )}
            </motion.div>
          )}

          {/* Detailed Analytics Section */}
          {result?.medicalLearningStyle && (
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
                  <p className="text-[var(--color-foreground)]/80">Deep insights into your learning patterns and readiness</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Medical Learning Style */}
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
                      <h4 className="font-bold text-[var(--color-foreground)] text-lg">Medical Learning Style</h4>
                      <p className="text-purple-600 font-semibold">{result.medicalLearningStyle.label}</p>
                    </div>
                  </div>
                  <p className="text-[var(--color-foreground)]/90 mb-4 leading-relaxed">{result.medicalLearningStyle.description}</p>

                  <div className="space-y-3">
                    <div>
                      <h5 className="font-semibold text-[var(--color-foreground)] mb-2 flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-green-600" />
                        Strengths
                      </h5>
                      <ul className="space-y-1">
                        {result.medicalLearningStyle.strengths.slice(0, 2).map((strength, i) => (
                          <li key={i} className="text-sm text-[var(--color-foreground)]/80 pl-4">• {strength}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="bg-purple-50 rounded-lg p-3">
                      <h5 className="font-semibold text-purple-900 mb-1 text-sm">Study Approach</h5>
                      <p className="text-sm text-purple-700">{result.medicalLearningStyle.study_approach}</p>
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
                        <p className="text-xs text-[var(--color-foreground)]/80 mb-1">Endurance</p>
                        <p className={`font-bold text-sm ${result.preparationRhythm.endurance_level === 'high' ? 'text-green-600' :
                          result.preparationRhythm.endurance_level === 'moderate' ? 'text-blue-600' : 'text-amber-600'
                          }`}>
                          {result.preparationRhythm.endurance_level.toUpperCase()}
                        </p>
                      </div>
                      <div className="bg-[var(--color-surface)]/40 rounded-lg p-3 text-center">
                        <p className="text-xs text-[var(--color-foreground)]/80 mb-1">Burnout Risk</p>
                        <p className={`font-bold text-sm ${result.preparationRhythm.burnout_risk === 'low' ? 'text-green-600' :
                          result.preparationRhythm.burnout_risk === 'moderate' ? 'text-amber-600' : 'text-red-600'
                          }`}>
                          {result.preparationRhythm.burnout_risk.toUpperCase()}
                        </p>
                      </div>
                      <div className="bg-[var(--color-surface)]/40 rounded-lg p-3 text-center">
                        <p className="text-xs text-[var(--color-foreground)]/80 mb-1">Recovery</p>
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
                            <li key={i} className="text-sm text-[var(--color-foreground)]/80 pl-4">• {trigger}</li>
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
                        <p className="text-xs text-[var(--color-foreground)]/80 mb-1">Consistency</p>
                        <p className={`font-bold text-sm ${result.executionPatterns.consistency_level === 'high' ? 'text-green-600' :
                          result.executionPatterns.consistency_level === 'moderate' ? 'text-blue-600' : 'text-amber-600'
                          }`}>
                          {result.executionPatterns.consistency_level.toUpperCase()}
                        </p>
                      </div>
                      <div className="bg-[var(--color-surface)]/40 rounded-lg p-3">
                        <p className="text-xs text-[var(--color-foreground)]/80 mb-1">Planning Style</p>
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
                          <span className="text-sm font-semibold text-[var(--color-foreground)]/90">Alignment with Medicine</span>
                          <span className={`text-sm font-bold ${result.careerMotivation.alignment_with_medicine === 'strong' ? 'text-green-600' :
                            result.careerMotivation.alignment_with_medicine === 'moderate' ? 'text-blue-600' : 'text-amber-600'
                            }`}>
                            {result.careerMotivation.alignment_with_medicine.toUpperCase()}
                          </span>
                        </div>
                        <div className="w-full bg-[var(--color-surface)] rounded-full h-2">
                          <div
                            className={`h-2 rounded-full ${result.careerMotivation.alignment_with_medicine === 'strong' ? 'bg-green-600' :
                              result.careerMotivation.alignment_with_medicine === 'moderate' ? 'bg-blue-600' : 'bg-amber-600'
                              }`}
                            style={{
                              width: result.careerMotivation.alignment_with_medicine === 'strong' ? '85%' :
                                result.careerMotivation.alignment_with_medicine === 'moderate' ? '60%' : '35%'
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
                            className="bg-[var(--color-foreground)]/40 h-2 rounded-r-full"
                            style={{ width: `${result.careerMotivation.intrinsic_vs_extrinsic.extrinsic}%` }}
                          />
                        </div>
                        <div className="flex justify-between mt-1">
                          <span className="text-xs text-indigo-700">{result.careerMotivation.intrinsic_vs_extrinsic.intrinsic}%</span>
                          <span className="text-xs text-[var(--color-foreground)]/80">{result.careerMotivation.intrinsic_vs_extrinsic.extrinsic}%</span>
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
                        <p className="text-xs text-[var(--color-foreground)]/80">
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
                        <p className="text-xs text-[var(--color-foreground)]/80">
                          Interest: <span className="font-semibold capitalize">{result.subjectEngagement.chemistry.interest_level}</span>
                        </p>
                      </div>

                      {/* Biology */}
                      <div className="bg-[var(--color-surface)]/40 rounded-lg p-4">
                        <div className="flex justify-between items-center mb-2">
                          <h5 className="font-semibold text-[var(--color-foreground)]">Biology</h5>
                          <span className={`text-sm font-bold ${result.subjectEngagement.biology.score >= 70 ? 'text-green-600' :
                            result.subjectEngagement.biology.score >= 50 ? 'text-blue-600' : 'text-amber-600'
                            }`}>
                            {result.subjectEngagement.biology.score}%
                          </span>
                        </div>
                        <div className="w-full bg-[var(--color-surface)] rounded-full h-2 mb-2">
                          <div
                            className={`h-2 rounded-full ${result.subjectEngagement.biology.score >= 70 ? 'bg-green-600' :
                              result.subjectEngagement.biology.score >= 50 ? 'bg-blue-600' : 'bg-amber-600'
                              }`}
                            style={{ width: `${result.subjectEngagement.biology.score}%` }}
                          />
                        </div>
                        <p className="text-xs text-[var(--color-foreground)]/80">
                          Interest: <span className="font-semibold capitalize">{result.subjectEngagement.biology.interest_level}</span>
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

          {/* Personalized Simulation CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="mt-10"
          >
            <div className="bg-rose-700 rounded-2xl p-8 shadow-lg text-white text-center">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-[var(--color-surface)]/30 rounded-lg">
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
                      router.push(`/possibility/neet-12th/simulation-personalized?category=${topCategory.id}`);
                    } else {
                      router.push('/possibility/neet-12th/simulation-personalized');
                    }
                  }}
                  className="px-8 py-4 bg-[var(--color-electric)] text-white rounded-xl font-bold text-lg hover:opacity-90 transition-all inline-flex items-center gap-3"
                >
                  <Sparkles className="h-5 w-5" />
                  View Top Match Simulation
                </button>
                <button
                  onClick={() => router.push('/possibility/neet-12th/simulation-personalized')}
                  className="px-6 py-3 bg-rose-600 text-white rounded-xl font-semibold hover:bg-rose-500 transition-all inline-flex items-center gap-2"
                >
                  Explore All Paths
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
