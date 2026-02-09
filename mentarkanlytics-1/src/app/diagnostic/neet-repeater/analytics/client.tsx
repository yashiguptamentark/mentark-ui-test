"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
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
  Zap,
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
import { RepeaterAIInsights } from "@/lib/utils/neetRepeaterAILanguageLayer";
import { calculateNEETSubjectScores } from "@/lib/utils/subjectScoreCalculator";
import { RepeaterSignalBands } from "@/lib/utils/neetRepeaterSignalEngine";
import { SmartLoader } from "@/components/ui/SmartLoader";

// Domain labels for display (NEET Repeater Context)
const DOMAIN_LABELS = {
  emotionalRecovery: { label: "Emotional Recovery", icon: <RefreshCw className="h-5 w-5" />, color: "bg-violet-600" },
  strategyEffectiveness: { label: "Strategy Effectiveness", icon: <Target className="h-5 w-5" />, color: "bg-fuchsia-600" },
  mockScoreImprovement: { label: "Score Improvement", icon: <TrendingUp className="h-5 w-5" />, color: "bg-blue-600" },
  revisionEffectiveness: { label: "Revision Quality", icon: <Zap className="h-5 w-5" />, color: "bg-amber-600" },
  confidenceRecovery: { label: "Confidence", icon: <Award className="h-5 w-5" />, color: "bg-emerald-600" },
};

export default function NEETRepeaterAnalyticsClient() {
  const router = useRouter();
  const [signals, setSignals] = useState<FinalSignals | null>(null);
  const [aiInsights, setAiInsights] = useState<RepeaterAIInsights | null>(null);
  const [loading, setLoading] = useState(true);
  const [studentName, setStudentName] = useState<string | null>(null);
  const [subjectBars, setSubjectBars] = useState<any[]>([]);

  useEffect(() => {
    const storedSignals = sessionStorage.getItem('neet-repeater-diagnostic-signals');
    const storedAiInsights = sessionStorage.getItem('neet-repeater-ai-insights');
    
    if (storedSignals) {
      const parsedSignals = JSON.parse(storedSignals) as FinalSignals;
      setSignals(parsedSignals);
      
      const subjectScores = calculateNEETSubjectScores(parsedSignals);
      setSubjectBars([
        { subject: "Biology", value: Math.round(subjectScores.Biology), color: "#8b5cf6" },
        { subject: "Chemistry", value: Math.round(subjectScores.Chemistry), color: "#f59e0b" },
        { subject: "Physics", value: Math.round(subjectScores.Physics), color: "#ec4899" },
      ]);

      if (storedAiInsights) {
        setAiInsights(JSON.parse(storedAiInsights));
      }
      
      setLoading(false);
    } else {
      router.push("/diagnostic/neet-repeater");
    }

    // Fetch user profile name
    const storedUserId = sessionStorage.getItem('neet-diagnostic-user-id');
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
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <SmartLoader 
          message="Generating Your Personalized Analytics..."
          description="Analyzing your recovery, strategy, and improvement as a repeater."
          theme="violet"
        />
      </div>
    );
  }

  const bands = signals.signalBands as any as RepeaterSignalBands;
  const radarData = Object.entries(DOMAIN_LABELS).map(([key, info]) => ({
    domain: info.label,
    score: Math.max(0, bands[key as keyof RepeaterSignalBands] || 50), // Ensure non-negative for display
    fullScore: 100,
  }));

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push("/diagnostic/neet-repeater/results")}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-slate-600 hover:text-violet-600 hover:bg-violet-50 transition-all"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Summary</span>
            </button>
            <div className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-violet-600" />
              <h1 className="text-lg font-bold text-slate-800">Deep Dive Analytics</h1>
            </div>
            <div className="w-20"></div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-800 mb-4">
            {studentName ? `Hi ${studentName.split(' ')[0]},` : "Your"} Improvement Profile
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            A comprehensive analysis of your recovery, strategy, and improvement as a repeater.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Radar Chart */}
          <div className="bg-white rounded-2xl shadow-sm p-6 border border-slate-200">
            <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
              <Target className="h-5 w-5 text-violet-600" />
              Improvement Dimensions
            </h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                  <PolarGrid stroke="#e2e8f0" />
                  <PolarAngleAxis dataKey="domain" tick={{ fill: '#64748b', fontSize: 12 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} />
                  <Radar name="Score" dataKey="score" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.5} />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Subject Scores */}
          <div className="bg-white rounded-2xl shadow-sm p-6 border border-slate-200">
            <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
              <Brain className="h-5 w-5 text-violet-600" />
              Subject Mastery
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
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:border-violet-300 transition-all">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-violet-50 rounded-lg text-violet-600">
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
                  <CheckCircle2 className="h-3 w-3 text-emerald-600 mt-0.5" />
                  <span>{s}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Strategy */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:border-violet-300 transition-all">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-fuchsia-50 rounded-lg text-fuchsia-600">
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
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:border-violet-300 transition-all">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-blue-50 rounded-lg text-blue-600">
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
            <div className="space-y-2 text-sm text-slate-600">
              {aiInsights?.improvementAnalysis.realisticExpectations}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-violet-600 rounded-2xl p-8 text-center text-white shadow-xl">
          <h3 className="text-2xl font-bold mb-4">See Your Comeback Timeline</h3>
          <p className="mb-8 opacity-90 max-w-2xl mx-auto">
            AI has generated a personalized simulation of your recovery and improvement journey till NEET.
          </p>
          <button
            onClick={() => router.push("/diagnostic/neet-repeater/simulation-personalized")}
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


