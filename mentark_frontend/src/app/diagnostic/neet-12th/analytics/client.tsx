"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Brain,
  Clock,
  AlertCircle,
  Compass,
  Award,
  BarChart3,
  CheckCircle2,
  TrendingUp,
  Sparkles,
  Target,
  Zap,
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
import { Class12thAIInsights } from "@/lib/utils/neet12thAILanguageLayer";
import { calculateNEETSubjectScores } from "@/lib/utils/subjectScoreCalculator";
import { Class12thSignalBands } from "@/lib/utils/neet12thSignalEngine";
import { SmartLoader } from "@/components/ui/SmartLoader";

// Domain labels for display
const DOMAIN_LABELS = {
  foundationStrength: { label: "Foundation Strength", icon: <Brain className="h-5 w-5" />, color: "bg-blue-600" },
  timeEfficiency: { label: "Time Efficiency", icon: <Clock className="h-5 w-5" />, color: "bg-emerald-600" },
  gapAwareness: { label: "Gap Awareness", icon: <AlertCircle className="h-5 w-5" />, color: "bg-amber-600" },
  strategicPlanning: { label: "Strategic Planning", icon: <Compass className="h-5 w-5" />, color: "bg-violet-600" },
  firstAttemptConfidence: { label: "First Attempt Confidence", icon: <Award className="h-5 w-5" />, color: "bg-rose-600" },
};

export default function NEET12thAnalyticsClient() {
  const router = useRouter();
  const [signals, setSignals] = useState<FinalSignals | null>(null);
  const [aiInsights, setAiInsights] = useState<Class12thAIInsights | null>(null);
  const [loading, setLoading] = useState(true);
  const [studentName, setStudentName] = useState<string | null>(null);
  const [subjectBars, setSubjectBars] = useState<any[]>([]);

  useEffect(() => {
    const storedSignals = sessionStorage.getItem('neet-12th-diagnostic-signals');
    const storedAiInsights = sessionStorage.getItem('neet-12th-ai-insights');
    
    if (storedSignals) {
      const parsedSignals = JSON.parse(storedSignals) as FinalSignals;
      setSignals(parsedSignals);
      
      const subjectScores = calculateNEETSubjectScores(parsedSignals);
      setSubjectBars([
        { subject: "Biology", value: Math.round(subjectScores.Biology), color: "#3b82f6" },
        { subject: "Chemistry", value: Math.round(subjectScores.Chemistry), color: "#f59e0b" },
        { subject: "Physics", value: Math.round(subjectScores.Physics), color: "#10b981" },
      ]);

      if (storedAiInsights) {
        setAiInsights(JSON.parse(storedAiInsights));
      }
      
      setLoading(false);
    } else {
      router.push("/diagnostic/neet-12th");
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
          description="Analyzing your foundation strength, critical thinking, and study habits to build a custom roadmap."
          theme="rose"
        />
      </div>
    );
  }

  const bands = signals.signalBands as any as Class12thSignalBands;
  const radarData = Object.entries(DOMAIN_LABELS).map(([key, info]) => ({
    domain: info.label,
    score: bands[key as keyof Class12thSignalBands] || 50,
    fullScore: 100,
  }));

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push("/diagnostic/neet-12th/results")}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-slate-600 hover:text-rose-600 hover:bg-rose-50 transition-all"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Summary</span>
            </button>
            <div className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-rose-600" />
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
            {studentName ? `Hi ${studentName.split(' ')[0]},` : "Your"} Preparation Profile
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            A comprehensive breakdown of your readiness for NEET alongside Class 12 Boards.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Radar Chart */}
          <div className="bg-white rounded-2xl shadow-sm p-6 border border-slate-200">
            <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
              <Target className="h-5 w-5 text-rose-600" />
              Preparation Dimensions
            </h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                  <PolarGrid stroke="#e2e8f0" />
                  <PolarAngleAxis dataKey="domain" tick={{ fill: '#64748b', fontSize: 12 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} />
                  <Radar name="Score" dataKey="score" stroke="#e11d48" fill="#e11d48" fillOpacity={0.5} />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Subject Scores */}
          <div className="bg-white rounded-2xl shadow-sm p-6 border border-slate-200">
            <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
              <Brain className="h-5 w-5 text-rose-600" />
              Subject Proficiency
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
          {/* Foundation */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:border-rose-200 transition-all">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-blue-50 rounded-lg text-blue-600">
                <Brain className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-bold text-slate-800">Foundation</h4>
                <div className="text-sm text-slate-500">{bands.foundationStrength}/100</div>
              </div>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed mb-4">
              {aiInsights?.foundationAnalysis.overallStrength}
            </p>
            <div className="space-y-2">
              {aiInsights?.foundationAnalysis.strengths.slice(0, 2).map((s, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-slate-600">
                  <CheckCircle2 className="h-3 w-3 text-emerald-600 mt-0.5" />
                  <span>{s}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Time Efficiency */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:border-rose-200 transition-all">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-emerald-50 rounded-lg text-emerald-600">
                <Clock className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-bold text-slate-800">Time Efficiency</h4>
                <div className="text-sm text-slate-500">{bands.timeEfficiency}/100</div>
              </div>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed mb-4">
              {aiInsights?.timeManagement.currentEfficiency}
            </p>
            <div className="space-y-2">
              {aiInsights?.timeManagement.priorityActions.slice(0, 2).map((s, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-slate-600">
                  <Zap className="h-3 w-3 text-amber-500 mt-0.5" />
                  <span>{s}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Strategic Planning */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:border-rose-200 transition-all">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-violet-50 rounded-lg text-violet-600">
                <Compass className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-bold text-slate-800">Strategy</h4>
                <div className="text-sm text-slate-500">{bands.strategicPlanning}/100</div>
              </div>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed mb-4">
              {aiInsights?.strategicPlan.remainingTimeStrategy}
            </p>
            <div className="space-y-2">
              {aiInsights?.gapAnalysis.quickWins.slice(0, 2).map((s, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-slate-600">
                  <TrendingUp className="h-3 w-3 text-rose-600 mt-0.5" />
                  <span>{s}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-rose-600 rounded-2xl p-8 text-center text-white shadow-xl">
          <h3 className="text-2xl font-bold mb-4">See Your Preparation Timeline</h3>
          <p className="mb-8 opacity-90 max-w-2xl mx-auto">
            AI has generated a personalized simulation of how your next few months could look if you optimize your strategy now.
          </p>
          <button
            onClick={() => router.push("/diagnostic/neet-12th/simulation-personalized")}
            className="px-8 py-4 bg-white text-rose-600 rounded-xl font-bold text-lg hover:shadow-2xl transition-all flex items-center gap-2 mx-auto"
          >
            <Sparkles className="h-5 w-5" />
            View Future Simulation
          </button>
        </div>
      </div>
    </div>
  );
}


