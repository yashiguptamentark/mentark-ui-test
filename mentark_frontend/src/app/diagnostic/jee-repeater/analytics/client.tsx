"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Target,
  Brain,
  TrendingUp,
  CheckCircle2,
  Loader2,
  BarChart3,
  Award,
  RefreshCw,
  Activity,
  Sparkles,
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
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from "recharts";
import { FinalSignals } from "@/lib/types/signals";
import { JEERepeaterAIInsights } from "@/lib/utils/jeeRepeaterAILanguageLayer";
import { calculateJEESubjectScores } from "@/lib/utils/subjectScoreCalculator";
import { JEERepeaterSignalBands } from "@/lib/utils/jeeRepeaterSignalEngine";
import SmartLoader from "@/components/ui/SmartLoader";

// Domain labels for display (JEE Repeater Context)
const DOMAIN_LABELS = {
  emotionalRecovery: { label: "Emotional Recovery", icon: <RefreshCw className="h-5 w-5" />, color: "text-blue-600" },
  strategyEffectiveness: { label: "Strategy Effectiveness", icon: <Target className="h-5 w-5" />, color: "text-purple-600" },
  mockScoreImprovement: { label: "Score Improvement", icon: <TrendingUp className="h-5 w-5" />, color: "text-rose-600" },
  revisionEffectiveness: { label: "Revision Quality", icon: <Activity className="h-5 w-5" />, color: "text-emerald-600" },
  confidenceRecovery: { label: "Confidence", icon: <Award className="h-5 w-5" />, color: "text-amber-600" },
};

export default function JEERepeaterAnalyticsClient() {
  const router = useRouter();
  const [signals, setSignals] = useState<FinalSignals | null>(null);
  const [aiInsights, setAiInsights] = useState<JEERepeaterAIInsights | null>(null);
  const [loading, setLoading] = useState(true);
  const [studentName, setStudentName] = useState<string | null>(null);
  const [subjectBars, setSubjectBars] = useState<any[]>([]);

  useEffect(() => {
    const storedSignals = sessionStorage.getItem('jee-repeater-diagnostic-signals');
    const storedAiInsights = sessionStorage.getItem('jee-repeater-ai-insights');
    
    if (storedSignals) {
      const parsedSignals = JSON.parse(storedSignals) as FinalSignals;
      setSignals(parsedSignals);
      
      const subjectScores = calculateJEESubjectScores(parsedSignals);
      setSubjectBars([
        { subject: "Mathematics", value: Math.round(subjectScores.Mathematics), color: "#3b82f6" },
        { subject: "Physics", value: Math.round(subjectScores.Physics), color: "#f59e0b" },
        { subject: "Chemistry", value: Math.round(subjectScores.Chemistry), color: "#10b981" },
      ]);

      if (storedAiInsights) {
        setAiInsights(JSON.parse(storedAiInsights));
      }
      
      setLoading(false);
    } else {
      router.push("/diagnostic/jee-repeater");
    }

    // Fetch user profile name
    const storedUserId = sessionStorage.getItem('jee-diagnostic-user-id');
    if (storedUserId) {
      fetch(`/api/profile/get?user_id=${storedUserId}`)
        .then(res => res.ok ? res.json() : null)
        .then(data => {
          if (data?.full_name) setStudentName(data.full_name);
        })
        .catch(console.error);
    }
  }, [router]);

  if (loading || !signals) {
    return (
      <SmartLoader
        message="Generating Your Personalized Analytics..."
        description="Analyzing your recovery trajectory, strategy, and improvement potential to build a comeback roadmap."
        theme="violet"
      />
    );
  }

  const bands = signals.signalBands as any as JEERepeaterSignalBands;
  const radarData = Object.entries(DOMAIN_LABELS).map(([key, info]) => ({
    domain: info.label,
    score: Math.max(0, bands[key as keyof JEERepeaterSignalBands] || 50),
    fullScore: 100,
  }));

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-white/90 backdrop-blur-md border-b border-violet-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push("/diagnostic/jee-repeater/results")}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-slate-600 hover:text-violet-600 transition-all"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Summary</span>
            </button>
            <div className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-violet-600" />
              <h1 className="text-lg font-bold text-slate-800">Recovery Analytics</h1>
            </div>
            <div className="w-20"></div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-800 mb-4">
            {studentName ? `Hi ${studentName.split(' ')[0]},` : "Your"} Comeback Profile
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            A strategic analysis to ensure your drop year counts.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Radar Chart */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
              <Target className="h-5 w-5 text-violet-500" />
              Strategic Dimensions
            </h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="domain" tick={{ fill: '#64748b', fontSize: 12 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} />
                  <Radar name="Score" dataKey="score" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.5} />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Subject Scores */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
              <Brain className="h-5 w-5 text-violet-500" />
              Current Proficiency
            </h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={subjectBars} layout="vertical" margin={{ left: 40 }}>
                  <XAxis type="number" domain={[0, 100]} hide />
                  <YAxis dataKey="subject" type="category" width={80} tick={{ fill: '#475569' }} />
                  <Tooltip cursor={{ fill: 'transparent' }} />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={40}>
                    {subjectBars.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* AI Insights per Domain */}
        <h3 className="text-2xl font-bold text-slate-800 mb-6">Detailed Analysis</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {/* Recovery */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-blue-100 rounded-lg text-blue-600">
                <RefreshCw className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-bold text-slate-800">Recovery</h4>
                <div className="text-sm text-slate-500">{bands.emotionalRecovery}/100</div>
              </div>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed mb-4">
              {aiInsights?.emotionalRecovery.currentState}
            </p>
            <div className="space-y-2">
              {aiInsights?.emotionalRecovery.recommendations.slice(0, 2).map((s, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-slate-600">
                  <CheckCircle2 className="h-3 w-3 text-emerald-500 mt-0.5" />
                  <span>{s}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Strategy */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-violet-100 rounded-lg text-violet-600">
                <Target className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-bold text-slate-800">Strategy</h4>
                <div className="text-sm text-slate-500">{bands.strategyEffectiveness}/100</div>
              </div>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed mb-4">
              {aiInsights?.strategicAnalysis.whatStillNeedsWork?.[0]}
            </p>
            <div className="space-y-2">
              {aiInsights?.strategicAnalysis.strategicRecommendations.slice(0, 2).map((s, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-slate-600">
                  <TrendingUp className="h-3 w-3 text-amber-500 mt-0.5" />
                  <span>{s}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Improvement */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-rose-100 rounded-lg text-rose-600">
                <TrendingUp className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-bold text-slate-800">Improvement</h4>
                <div className="text-sm text-slate-500">
                  {bands.mockScoreImprovement > 0 ? "+" : ""}{bands.mockScoreImprovement}
                </div>
              </div>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed mb-4">
              {aiInsights?.improvementAnalysis.improvementTrajectory}
            </p>
            <div className="space-y-2">
              <p className="text-xs text-slate-500 italic">
                 "{aiInsights?.improvementAnalysis.realisticExpectations}"
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-violet-600 rounded-2xl p-8 text-center text-white shadow-xl">
          <h3 className="text-2xl font-bold mb-4">See Your Comeback Roadmap</h3>
          <p className="mb-8 opacity-90 max-w-2xl mx-auto">
            AI has generated a personalized simulation of how your drop year should progress to maximize your rank.
          </p>
          <button
            onClick={() => router.push("/diagnostic/jee-repeater/simulation-personalized")}
            className="px-8 py-4 bg-white text-violet-600 rounded-xl font-bold text-lg hover:shadow-2xl transition-all flex items-center gap-2 mx-auto"
          >
            <Sparkles className="h-5 w-5" />
            View Future Simulation
          </button>
        </div>
      </div>
    </div>
  );
}
