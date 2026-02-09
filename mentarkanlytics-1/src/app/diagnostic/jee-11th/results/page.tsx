"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { motion } from "framer-motion";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import {
  ArrowLeft,
  Download,
  BookOpen,
  Brain,
  Heart,
  Sparkles,
  TrendingUp,
  CheckCircle2,
  Target,
  Clock,
  Award,
  Calendar,
  Lightbulb,
} from "lucide-react";
import html2canvas from "html2canvas";
import { FinalSignals } from "@/lib/types/signals";
import { Class11thJEEAIInsights } from "@/lib/utils/jee11thAILanguageLayer";
import { RankPrediction } from "@/lib/utils/rankPredictor";
import { analyzeTrends, TrendAnalysis } from "@/lib/utils/historical-tracking";
import { calculateJEESubjectScores } from "@/lib/utils/subjectScoreCalculator";
import { generateDiagnosticPDF } from "@/lib/utils/results-export";
import { FileText } from "lucide-react";
import { analyzeJEE11thChapters, getTopPriorityChaptersJEE11th, getFoundationChaptersJEE11th, getQuickWinChaptersJEE11th, ChapterAnalysisJEE11th } from "@/lib/utils/jee11thChapterAnalysis";
import { Class11thJEESignalBands } from "@/lib/utils/jee11thSignalEngine";
import { SmartStudyStrategyJEE } from "@/lib/utils/jee11thSmartStudy";
import { StimulationRoadmapJEE11th } from "@/lib/utils/jee11thStimulation";
import { logger } from "@/lib/utils/logger";

export default function JEE11thResultsPage() {
  const router = useRouter();
  const [signals, setSignals] = useState<FinalSignals | null>(null);
  const [class11thJEEInsights, setClass11thJEEInsights] = useState<Class11thJEEAIInsights | null>(null);
  const [rankPrediction, setRankPrediction] = useState<RankPrediction | null>(null);
  const [chapterAnalyses, setChapterAnalyses] = useState<ChapterAnalysisJEE11th[]>([]);
  const [smartStudyStrategy, setSmartStudyStrategy] = useState<SmartStudyStrategyJEE | null>(null);
  const [stimulationRoadmap, setStimulationRoadmap] = useState<StimulationRoadmapJEE11th | null>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [trends, setTrends] = useState<TrendAnalysis | null>(null);
  const [radarData, setRadarData] = useState([
    { module: "10th Foundation", score: 0 },
    { module: "Critical Thinking", score: 0 },
    { module: "Dedication", score: 0 },
    { module: "Smart Study", score: 0 },
    { module: "Early Advantage", score: 0 },
  ]);
  const [subjectBars, setSubjectBars] = useState([
    { subject: "Mathematics", value: 0, color: "var(--color-electric)" },
    { subject: "Physics", value: 0, color: "var(--color-amber)" },
    { subject: "Chemistry", value: 0, color: "var(--color-mint)" },
  ]);

  useEffect(() => {
    const storedSignals = sessionStorage.getItem('jee-11th-diagnostic-signals');
    const storedAiInsights = sessionStorage.getItem('jee-11th-ai-insights');
    const storedRankPrediction = sessionStorage.getItem('jee-11th-rank-prediction');
    const storedChapters = sessionStorage.getItem('jee-11th-chapters');
    const storedSmartStudy = sessionStorage.getItem('jee-11th-smart-study');
    const storedStimulation = sessionStorage.getItem('jee-11th-stimulation-roadmap');
    
    if (storedSignals) {
      try {
        const parsedSignals = JSON.parse(storedSignals) as FinalSignals;
        setSignals(parsedSignals);
        const signalBands = parsedSignals.signalBands as any as Class11thJEESignalBands;

        // Update chart data from signal bands
        setRadarData([
          { module: "10th Foundation", score: signalBands.tenthFoundationStrength || 50 },
          { module: "Critical Thinking", score: signalBands.criticalThinkingAbility || 50 },
          { module: "Dedication", score: signalBands.dedicationLevel || 50 },
          { module: "Smart Study", score: signalBands.studyStrategyQuality || 50 },
          { module: "Early Advantage", score: signalBands.advancementDesire || 50 },
        ]);

        // Calculate subject-specific scores for JEE
        const subjectScores = calculateJEESubjectScores(parsedSignals);
        setSubjectBars([
          { subject: "Mathematics", value: Math.round(subjectScores.Mathematics), color: "var(--color-electric)" },
          { subject: "Physics", value: Math.round(subjectScores.Physics), color: "var(--color-amber)" },
          { subject: "Chemistry", value: Math.round(subjectScores.Chemistry), color: "var(--color-mint)" },
        ]);

        if (storedAiInsights) {
          const parsedInsights = JSON.parse(storedAiInsights) as Class11thJEEAIInsights;
          setClass11thJEEInsights(parsedInsights);
        }

        if (storedRankPrediction) {
          const parsedRankPrediction = JSON.parse(storedRankPrediction) as RankPrediction;
          setRankPrediction(parsedRankPrediction);
        }
        
        // Load chapters
        if (storedChapters) {
          const parsedChapters = JSON.parse(storedChapters) as ChapterAnalysisJEE11th[];
          setChapterAnalyses(parsedChapters);
        } else {
          const chapters = analyzeJEE11thChapters(parsedSignals);
          setChapterAnalyses(chapters);
        }
        
        // Load smart study strategy
        if (storedSmartStudy) {
          const parsed = JSON.parse(storedSmartStudy) as SmartStudyStrategyJEE;
          setSmartStudyStrategy(parsed);
        }
        
        // Load stimulation roadmap
        if (storedStimulation) {
          try {
            const parsed = JSON.parse(storedStimulation) as StimulationRoadmapJEE11th;
            setStimulationRoadmap(parsed);
          } catch (e) {
            logger.warn('Failed to parse stimulation roadmap', { error: e });
          }
        }
        
        // Load historical trends if available
        const trendData = analyzeTrends();
        setTrends(trendData);
      } catch (error) {
        logger.error('Failed to parse diagnostic data', { error });
        router.push('/diagnostic/jee-11th');
      }
    } else {
      router.push('/diagnostic/jee-11th');
    }
  }, [router]);

  const handleExportPNG = async () => {
    setIsExporting(true);
    try {
      const element = document.getElementById('results-content');
      if (!element) return;

      const canvas = await html2canvas(element, {
        backgroundColor: '#ffffff',
        scale: 2,
        useCORS: true,
      });

      const link = document.createElement('a');
      link.download = 'mentark-jee-11th-results.png';
      link.href = canvas.toDataURL();
      link.click();
    } catch (error) {
      logger.error('Export failed', { error });
    } finally {
      setIsExporting(false);
    }
  };

  const handleExportPDF = async () => {
    setIsExporting(true);
    try {
      if (!signals || !class11thJEEInsights || !rankPrediction) return;

      generateDiagnosticPDF({
        examType: 'jee',
        attemptType: 'first_time',
        signals: {
          signalBands: signals.signalBands,
          tagExtractions: signals.tagExtractions,
        },
        aiInsights: {
          strengths: class11thJEEInsights.foundationAnalysis.foundationStrengths || [],
          weaknesses: class11thJEEInsights.foundationAnalysis.foundationGaps || [],
          recommendations: [
            ...(class11thJEEInsights.smartStudy.recommendedStrategies || []),
            ...(class11thJEEInsights.subjectUnderstanding.simplificationStrategies || []),
          ],
          habitInsights: {
            recommendations: smartStudyStrategy?.timeOptimization.efficiencyTips || [],
          },
        },
        rankPrediction: {
          predictedRankRange: rankPrediction.predictedRankRange,
          estimatedScore: rankPrediction.estimatedScore,
          confidenceLevel: rankPrediction.confidenceLevel,
        },
        subjectScores: subjectBars.map(s => ({ subject: s.subject, value: s.value })),
      });
    } catch (error) {
      logger.error('PDF export failed', { error });
    } finally {
      setIsExporting(false);
    }
  };

  if (!signals) {
    return (
      <div className="min-h-screen bg-[var(--color-background)] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold mb-2">Loading your results...</h2>
          <p className="text-slate-600">Please wait while we prepare your personalized analysis.</p>
        </div>
      </div>
    );
  }

  const signalBands = signals.signalBands as any as Class11thJEESignalBands;

  return (
    <ErrorBoundary>
    <div className="min-h-screen bg-[var(--color-background)]">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-[var(--color-border)]">
        <div className="mx-auto max-w-6xl px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push('/diagnostic/jee-11th')}
              className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Diagnostic
            </button>
            <h1 className="text-xl font-bold">Your JEE Class 11 Analysis</h1>
            <div className="flex gap-2">
              <button
                onClick={async () => {
                  if (!stimulationRoadmap) {
                    try {
                      const storedSignals = sessionStorage.getItem('jee-11th-diagnostic-signals');
                      const storedResponses = sessionStorage.getItem('jee-11th-diagnostic-responses');
                      if (storedSignals) {
                        const response = await fetch("/api/diagnostics/jee-11th/stimulation", {
                          method: "POST",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({
                            finalSignals: storedSignals,
                            responses: storedResponses ? JSON.parse(storedResponses) : {},
                          }),
                        });
                        if (response.ok) {
                          const result = await response.json();
                          if (result.success && result.data?.roadmap) {
                            const roadmap = result.data.roadmap;
                            setStimulationRoadmap(roadmap);
                            sessionStorage.setItem('jee-11th-stimulation-roadmap', JSON.stringify(roadmap));
                            setTimeout(() => {
                              document.getElementById('roadmap-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                            }, 100);
                            return;
                          }
                        }
                      }
                    } catch (error) {
                      logger.warn('Failed to load roadmap', { error });
                    }
                  }
                  router.push("/diagnostic/jee-11th/simulation-personalized");
                }}
                className="flex items-center gap-2 px-4 py-2 bg-[var(--color-electric)] text-white rounded-lg hover:bg-[var(--color-electric)]/90 transition hover:shadow-lg"
              >
                <Sparkles className="h-4 w-4" />
                View Roadmap
              </button>
              <button
                onClick={handleExportPDF}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                <FileText className="h-4 w-4" />
                Export PDF
              </button>
              <button
                onClick={handleExportPNG}
                disabled={isExporting}
                className="flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition"
              >
                {isExporting ? (
                  <div className="w-4 h-4 border-2 border-slate-400 border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Download className="h-4 w-4" />
                )}
                Export PNG
              </button>
            </div>
          </div>
        </div>
      </div>

      <div id="results-content" className="mx-auto max-w-6xl px-4 py-8 space-y-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-8"
        >
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-rose)] bg-clip-text text-transparent">
            Your Foundation Building Blueprint for JEE
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-6">
            Early advantage roadmap for your 2-year JEE journey. Build a strong foundation,
            develop critical thinking for problem-solving, and get ahead in the race for JEE Main and Advanced.
          </p>
          
          {/* Key Metrics Dashboard */}
          {stimulationRoadmap && (
            <div className="grid md:grid-cols-4 gap-4 max-w-4xl mx-auto mt-8">
              <div className="bg-white p-6 rounded-2xl shadow-lg border border-[var(--color-border)]">
                <div className="text-3xl font-bold text-[var(--color-electric)] mb-2">
                  {signalBands.tenthFoundationStrength || 50}%
                </div>
                <div className="text-sm text-slate-600">10th Foundation</div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-lg border border-[var(--color-border)]">
                <div className="text-3xl font-bold text-[var(--color-mint)] mb-2">
                  {signalBands.criticalThinkingAbility || 50}%
                </div>
                <div className="text-sm text-slate-600">Critical Thinking</div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-lg border border-[var(--color-border)]">
                <div className="text-3xl font-bold text-[var(--color-rose)] mb-2">
                  {signalBands.dedicationLevel || 50}%
                </div>
                <div className="text-sm text-slate-600">Dedication</div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-lg border border-[var(--color-border)]">
                <div className="text-3xl font-bold text-[var(--color-amber)] mb-2">
                  {stimulationRoadmap.successProbability ?? 0}%
                </div>
                <div className="text-sm text-slate-600">Success Probability</div>
              </div>
            </div>
          )}
        </motion.div>

        {/* Charts Section */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Radar Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white p-6 rounded-2xl shadow-lg border border-[var(--color-border)]"
          >
            <h3 className="text-lg font-semibold mb-4">Your Foundation Profile</h3>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={radarData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="module" />
                <Radar
                  name="Score"
                  dataKey="score"
                  stroke="var(--color-electric)"
                  fill="var(--color-electric)"
                  fillOpacity={0.6}
                />
              </RadarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Subject Bar Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="bg-white p-6 rounded-2xl shadow-lg border border-[var(--color-border)]"
          >
            <h3 className="text-lg font-semibold mb-4">Subject Strength (JEE)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={subjectBars}>
                <XAxis dataKey="subject" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                  {subjectBars.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Foundation Analysis */}
        {class11thJEEInsights?.foundationAnalysis && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white p-8 rounded-3xl shadow-lg border border-[var(--color-border)]"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-sky)] text-white">
                <BookOpen className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">10th Foundation Analysis</h3>
                <p className="text-slate-600">Your base for building JEE preparation</p>
              </div>
            </div>
            
            <div className="space-y-6">
              <p className="text-lg text-slate-700">{class11thJEEInsights.foundationAnalysis.tenthBaseStrength}</p>
              <p className="text-slate-700">{class11thJEEInsights.foundationAnalysis.buildingStrategy}</p>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-green-700 mb-3">Foundation Strengths</h4>
                  <ul className="space-y-2">
                    {class11thJEEInsights.foundationAnalysis.foundationStrengths.map((strength, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-slate-700">
                        <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>{strength}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-red-700 mb-3">Foundation Gaps</h4>
                  <ul className="space-y-2">
                    {class11thJEEInsights.foundationAnalysis.foundationGaps.map((gap, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-slate-700">
                        <Target className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
                        <span>{gap}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Critical Thinking */}
        {class11thJEEInsights?.criticalThinking && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white p-8 rounded-3xl shadow-lg border border-[var(--color-border)]"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-blue-700 text-white">
                <Brain className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Critical Thinking & Problem Solving</h3>
                <p className="text-slate-600">Your analytical ability for JEE problem-solving</p>
              </div>
            </div>
            
            <div className="space-y-6">
              <p className="text-lg text-slate-700">{class11thJEEInsights.criticalThinking.currentAbility}</p>
              <p className="text-slate-700">{class11thJEEInsights.criticalThinking.thinkingStyle}</p>
              
              <div>
                <h4 className="font-semibold mb-3">Development Areas</h4>
                <div className="grid md:grid-cols-2 gap-3">
                  {class11thJEEInsights.criticalThinking.developmentAreas.map((area, idx) => (
                    <div key={idx} className="p-3 rounded-lg bg-blue-50 border border-blue-200">
                      <span className="text-slate-700">{area}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold mb-3">Improvement Strategies</h4>
                <ul className="space-y-2">
                  {class11thJEEInsights.criticalThinking.improvementStrategies.map((strategy, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-slate-700">
                      <Lightbulb className="h-4 w-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                      <span>{strategy}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        )}

        {/* Subject Understanding - JEE (Math, Physics, Chemistry) */}
        {class11thJEEInsights?.subjectUnderstanding && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white p-8 rounded-3xl shadow-lg border border-[var(--color-border)]"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-blue-700 text-white">
                <Target className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Current Subject Understanding (11th)</h3>
                <p className="text-slate-600">How to simplify and master each JEE subject</p>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-blue-50 border border-blue-200">
                  <h4 className="font-semibold mb-2">Mathematics</h4>
                  <p className="text-sm text-slate-700">{class11thJEEInsights.subjectUnderstanding.mathStatus}</p>
                </div>
                <div className="p-4 rounded-xl bg-amber-50 border border-amber-200">
                  <h4 className="font-semibold mb-2">Physics</h4>
                  <p className="text-sm text-slate-700">{class11thJEEInsights.subjectUnderstanding.physicsStatus}</p>
                </div>
                <div className="p-4 rounded-xl bg-green-50 border border-green-200">
                  <h4 className="font-semibold mb-2">Chemistry</h4>
                  <p className="text-sm text-slate-700">{class11thJEEInsights.subjectUnderstanding.chemistryStatus}</p>
                </div>
              </div>
              
              <p className="text-slate-700">{class11thJEEInsights.subjectUnderstanding.overallProgress}</p>
              
              <div>
                <h4 className="font-semibold mb-3">Simplification Strategies</h4>
                <ul className="space-y-2">
                  {class11thJEEInsights.subjectUnderstanding.simplificationStrategies.map((strategy, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-slate-700">
                      <Sparkles className="h-4 w-4 text-purple-500 mt-0.5 flex-shrink-0" />
                      <span>{strategy}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        )}

        {/* Chapter-Based Analysis */}
        {chapterAnalyses && chapterAnalyses.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
            className="bg-white p-8 rounded-3xl shadow-lg border border-[var(--color-border)]"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-blue-700 text-white">
                <BookOpen className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">📚 Your Personalized Chapter Roadmap</h3>
                <p className="text-slate-600">We've analyzed all JEE 11th chapters to help you focus on what matters most! 🎯</p>
              </div>
            </div>
            
            <div className="space-y-8">
              {/* Priority Chapters */}
              {(() => {
                const priorityChapters = chapterAnalyses
                  .filter(ch => ch.priority === 'critical' || ch.priority === 'high')
                  .slice(0, 12);
                const foundationChapters = chapterAnalyses.filter(ch => ch.isFoundationChapter).slice(0, 12);
                const quickWins = chapterAnalyses.filter(ch => ch.isQuickWin).slice(0, 8);
                const mathChapters = chapterAnalyses.filter(ch => ch.subject === 'Mathematics').slice(0, 8);
                const physicsChapters = chapterAnalyses.filter(ch => ch.subject === 'Physics').slice(0, 8);
                const chemistryChapters = chapterAnalyses.filter(ch => ch.subject === 'Chemistry').slice(0, 8);
                
                return (
                  <>
                    {priorityChapters.length > 0 && (
                      <div>
                        <div className="flex items-center gap-2 mb-4">
                          <span className="text-2xl">🔥</span>
                          <h4 className="font-bold text-lg text-slate-900">Focus Chapters - Your Top Priorities!</h4>
                        </div>
                        <p className="text-slate-600 mb-4 text-sm">These chapters will give you the biggest boost in your JEE preparation. Master these first! 💪</p>
                        <div className="grid md:grid-cols-2 gap-4">
                          {priorityChapters.map((chapter, idx) => (
                            <div key={idx} className="p-5 rounded-xl border-2 border-slate-200 hover:border-[#1d4ed8] hover:shadow-lg transition-all bg-white">
                              <div className="flex items-start justify-between mb-3">
                                <div className="flex-1">
                                  <div className="flex items-center gap-2 mb-1">
                                    <h5 className="font-bold text-slate-900 text-base">{chapter.chapter}</h5>
                                    {chapter.isFoundationChapter && (
                                      <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">Foundation</span>
                                    )}
                                  </div>
                                  <p className="text-xs text-slate-500 mb-2 font-medium">{chapter.subject}</p>
                                </div>
                                <span className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                                  chapter.priority === 'critical' ? 'bg-red-100 text-red-700 border border-red-300' :
                                  chapter.priority === 'high' ? 'bg-orange-100 text-orange-700 border border-orange-300' :
                                  'bg-yellow-100 text-yellow-700 border border-yellow-300'
                                }`}>
                                  {chapter.priority === 'critical' ? '🚨 Critical' : '⭐ High Priority'}
                                </span>
                              </div>
                              <div className="grid grid-cols-3 gap-2 mb-3 p-2 bg-slate-50 rounded-lg">
                                <div className="text-center">
                                  <div className="text-xs text-slate-500 mb-1">Readiness</div>
                                  <div className={`text-sm font-bold ${
                                    chapter.currentReadiness >= 70 ? 'text-green-600' :
                                    chapter.currentReadiness >= 50 ? 'text-yellow-600' :
                                    'text-red-600'
                                  }`}>
                                    {chapter.currentReadiness}%
                                  </div>
                                </div>
                                <div className="text-center">
                                  <div className="text-xs text-slate-500 mb-1">JEE Impact</div>
                                  <div className="text-sm font-bold text-blue-600">{chapter.scoreImpact} marks</div>
                                </div>
                                <div className="text-center">
                                  <div className="text-xs text-slate-500 mb-1">Time</div>
                                  <div className="text-sm font-bold text-purple-600">{chapter.timeRequired}</div>
                                </div>
                              </div>
                              <p className="text-sm text-slate-700 mb-2 leading-relaxed">{chapter.strategy}</p>
                              <div className="p-2 bg-blue-50 rounded-lg border border-blue-100">
                                <p className="text-xs text-blue-700 font-medium">💡 Pro Tip: {chapter.simplificationTip}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {/* Subject-wise breakdown */}
                    <div className="grid md:grid-cols-3 gap-6">
                      {mathChapters.length > 0 && (
                        <div>
                          <div className="flex items-center gap-2 mb-3">
                            <span className="text-xl">📐</span>
                            <h4 className="font-bold text-base text-slate-900">Mathematics Chapters</h4>
                          </div>
                          <p className="text-xs text-slate-600 mb-3">Your math foundation chapters - build these strong! 🎯</p>
                          <div className="space-y-2">
                            {mathChapters.map((chapter, idx) => (
                              <div key={idx} className="p-3 rounded-lg bg-blue-50 border border-blue-200 hover:bg-blue-100 transition-colors">
                                <div className="flex items-start justify-between mb-1">
                                  <h5 className="font-semibold text-sm text-slate-900">{chapter.chapter}</h5>
                                  <span className="text-xs font-bold text-blue-600">{chapter.scoreImpact}m</span>
                                </div>
                                <div className="flex items-center gap-3 text-xs text-slate-600">
                                  <span>Ready: <strong className={chapter.currentReadiness >= 60 ? 'text-green-600' : 'text-orange-600'}>{chapter.currentReadiness}%</strong></span>
                                  <span>•</span>
                                  <span>{chapter.timeRequired}</span>
                                </div>
                                {chapter.isFoundationChapter && (
                                  <span className="inline-block mt-1 px-1.5 py-0.5 rounded text-xs bg-blue-200 text-blue-800 font-medium">Foundation</span>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                      
                      {physicsChapters.length > 0 && (
                        <div>
                          <div className="flex items-center gap-2 mb-3">
                            <span className="text-xl">⚛️</span>
                            <h4 className="font-bold text-base text-slate-900">Physics Chapters</h4>
                          </div>
                          <p className="text-xs text-slate-600 mb-3">Master these physics concepts for JEE success! 🚀</p>
                          <div className="space-y-2">
                            {physicsChapters.map((chapter, idx) => (
                              <div key={idx} className="p-3 rounded-lg bg-amber-50 border border-amber-200 hover:bg-amber-100 transition-colors">
                                <div className="flex items-start justify-between mb-1">
                                  <h5 className="font-semibold text-sm text-slate-900">{chapter.chapter}</h5>
                                  <span className="text-xs font-bold text-amber-600">{chapter.scoreImpact}m</span>
                                </div>
                                <div className="flex items-center gap-3 text-xs text-slate-600">
                                  <span>Ready: <strong className={chapter.currentReadiness >= 60 ? 'text-green-600' : 'text-orange-600'}>{chapter.currentReadiness}%</strong></span>
                                  <span>•</span>
                                  <span>{chapter.timeRequired}</span>
                                </div>
                                {chapter.isFoundationChapter && (
                                  <span className="inline-block mt-1 px-1.5 py-0.5 rounded text-xs bg-amber-200 text-amber-800 font-medium">Foundation</span>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                      
                      {chemistryChapters.length > 0 && (
                        <div>
                          <div className="flex items-center gap-2 mb-3">
                            <span className="text-xl">🧪</span>
                            <h4 className="font-bold text-base text-slate-900">Chemistry Chapters</h4>
                          </div>
                          <p className="text-xs text-slate-600 mb-3">Build your chemistry foundation step by step! ⚗️</p>
                          <div className="space-y-2">
                            {chemistryChapters.map((chapter, idx) => (
                              <div key={idx} className="p-3 rounded-lg bg-green-50 border border-green-200 hover:bg-green-100 transition-colors">
                                <div className="flex items-start justify-between mb-1">
                                  <h5 className="font-semibold text-sm text-slate-900">{chapter.chapter}</h5>
                                  <span className="text-xs font-bold text-green-600">{chapter.scoreImpact}m</span>
                                </div>
                                <div className="flex items-center gap-3 text-xs text-slate-600">
                                  <span>Ready: <strong className={chapter.currentReadiness >= 60 ? 'text-green-600' : 'text-orange-600'}>{chapter.currentReadiness}%</strong></span>
                                  <span>•</span>
                                  <span>{chapter.timeRequired}</span>
                                </div>
                                {chapter.isFoundationChapter && (
                                  <span className="inline-block mt-1 px-1.5 py-0.5 rounded text-xs bg-green-200 text-green-800 font-medium">Foundation</span>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                    
                    {foundationChapters.length > 0 && (
                      <div>
                        <div className="flex items-center gap-2 mb-4">
                          <span className="text-2xl">🏗️</span>
                          <h4 className="font-bold text-lg text-slate-900">Foundation Chapters - Build Your Strong Base!</h4>
                        </div>
                        <p className="text-slate-600 mb-4 text-sm">These chapters form the foundation for everything else. Master these well, and you'll find advanced topics much easier! 🌟</p>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
                          {foundationChapters.map((chapter, idx) => (
                            <div key={idx} className="p-4 rounded-lg bg-blue-50 border-2 border-blue-200 hover:border-blue-400 hover:shadow-md transition-all">
                              <div className="flex items-start justify-between mb-2">
                                <div className="flex-1">
                                  <h5 className="font-bold text-sm text-slate-900 mb-1">{chapter.chapter}</h5>
                                  <p className="text-xs text-slate-600 font-medium mb-2">{chapter.subject}</p>
                                </div>
                                <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-blue-200 text-blue-800">Base</span>
                              </div>
                              <div className="flex items-center justify-between text-xs mb-2">
                                <span className="text-slate-600">Readiness: <strong className={chapter.currentReadiness >= 60 ? 'text-green-600' : 'text-orange-600'}>{chapter.currentReadiness}%</strong></span>
                                <span className="text-blue-600 font-bold">{chapter.scoreImpact} marks in JEE</span>
                              </div>
                              <p className="text-xs text-blue-700 italic">💡 {chapter.simplificationTip}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {quickWins.length > 0 && (
                      <div>
                        <div className="flex items-center gap-2 mb-4">
                          <span className="text-2xl">⚡</span>
                          <h4 className="font-bold text-lg text-slate-900">Quick Wins - Easy Chapters to Master!</h4>
                        </div>
                        <p className="text-slate-600 mb-4 text-sm">These chapters are easier to master and will boost your confidence quickly! Perfect for building momentum! 🎉</p>
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3">
                          {quickWins.map((chapter, idx) => (
                            <div key={idx} className="p-4 rounded-lg bg-green-50 border-2 border-green-200 hover:border-green-400 hover:shadow-md transition-all">
                              <div className="flex items-start justify-between mb-2">
                                <div className="flex-1">
                                  <h5 className="font-bold text-sm text-slate-900 mb-1">{chapter.chapter}</h5>
                                  <p className="text-xs text-slate-600 font-medium mb-2">{chapter.subject}</p>
                                </div>
                                <span className="text-lg">✨</span>
                              </div>
                              <div className="text-xs mb-2">
                                <div className="text-slate-600 mb-1">Readiness: <strong className={chapter.currentReadiness >= 60 ? 'text-green-600' : 'text-orange-600'}>{chapter.currentReadiness}%</strong></div>
                                <div className="text-green-700 font-bold">⏱️ {chapter.timeRequired} to master</div>
                                <div className="text-green-600 font-semibold mt-1">🎯 {chapter.scoreImpact} marks impact</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                );
              })()}
            </div>
          </motion.div>
        )}

        {/* Smart Study Strategies */}
        {smartStudyStrategy && class11thJEEInsights?.smartStudy && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white p-8 rounded-3xl shadow-lg border border-[var(--color-border)]"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-blue-700 text-white">
                <Sparkles className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Smart Study Strategies</h3>
                <p className="text-slate-600">Strategic approaches for maximum efficiency in JEE</p>
              </div>
            </div>
            
            <div className="space-y-6">
              <p className="text-lg text-slate-700">{class11thJEEInsights.smartStudy.currentApproach}</p>
              
              {/* Chapter Prioritization */}
              <div>
                <h4 className="font-semibold mb-4">Chapter Prioritization</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-red-50 border border-red-200">
                    <h5 className="font-semibold text-red-700 mb-2">Foundation First</h5>
                    <ul className="text-sm space-y-1">
                      {smartStudyStrategy.chapterPrioritization.foundationFirst.slice(0, 5).map((ch, idx) => (
                        <li key={idx} className="text-slate-700">• {ch}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="p-4 rounded-xl bg-green-50 border border-green-200">
                    <h5 className="font-semibold text-green-700 mb-2">Quick Wins</h5>
                    <ul className="text-sm space-y-1">
                      {smartStudyStrategy.chapterPrioritization.quickWins.map((ch, idx) => (
                        <li key={idx} className="text-slate-700">• {ch}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
              
              {/* Learning Methods - JEE subjects */}
              <div>
                <h4 className="font-semibold mb-4">Subject-Specific Learning Methods</h4>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl bg-blue-50 border border-blue-200">
                    <h5 className="font-semibold mb-2">Mathematics</h5>
                    <p className="text-sm text-slate-700">{smartStudyStrategy.learningMethods.forMath}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-amber-50 border border-amber-200">
                    <h5 className="font-semibold mb-2">Physics</h5>
                    <p className="text-sm text-slate-700">{smartStudyStrategy.learningMethods.forPhysics}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-green-50 border border-green-200">
                    <h5 className="font-semibold mb-2">Chemistry</h5>
                    <p className="text-sm text-slate-700">{smartStudyStrategy.learningMethods.forChemistry}</p>
                  </div>
                </div>
              </div>
              
              {/* Revision Plan */}
              <div>
                <h4 className="font-semibold mb-4">Revision Plan</h4>
                <div className="p-4 rounded-xl bg-purple-50 border border-purple-200">
                  <div className="space-y-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Clock className="h-4 w-4 text-purple-600" />
                        <span className="font-semibold">Daily</span>
                      </div>
                      <p className="text-sm text-slate-700">{smartStudyStrategy.revisionPlan.dailyRevision}</p>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Calendar className="h-4 w-4 text-purple-600" />
                        <span className="font-semibold">Weekly</span>
                      </div>
                      <p className="text-sm text-slate-700">{smartStudyStrategy.revisionPlan.weeklyRevision}</p>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Award className="h-4 w-4 text-purple-600" />
                        <span className="font-semibold">Monthly</span>
                      </div>
                      <p className="text-sm text-slate-700">{smartStudyStrategy.revisionPlan.monthlyRevision}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* 2-Year Roadmap */}
        {stimulationRoadmap && (
          <motion.div
            id="roadmap-section"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="bg-white p-8 rounded-3xl shadow-lg border border-[var(--color-border)]"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-blue-700 text-white">
                <TrendingUp className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Your 2-Year JEE Roadmap</h3>
                <p className="text-slate-600">Strategic progression from 11th to 12th</p>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {stimulationRoadmap.years?.map((year: any, idx: number) => (
                  <div key={idx} className="p-6 rounded-2xl bg-blue-50 border border-blue-200">
                    <div className="flex items-center gap-2 mb-4">
                      <Award className="h-5 w-5 text-blue-600" />
                      <h4 className="text-xl font-bold">{year.year} Year</h4>
                    </div>
                    <p className="text-sm font-semibold text-blue-700 mb-2">{year.phase}</p>
                    <p className="text-slate-700 mb-4">{year.focus}</p>
                    <div className="mb-4">
                      <p className="text-sm font-semibold mb-2">Target Score: {year.targetScore}/300 (JEE Main)</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold mb-2">Key Actions:</p>
                      <ul className="space-y-1">
                        {year.keyActions?.slice(0, 4).map((action: any, actionIdx: number) => (
                          <li key={actionIdx} className="text-sm text-slate-700 flex items-start gap-2">
                            <CheckCircle2 className="h-3 w-3 text-green-500 mt-1 flex-shrink-0" />
                            <span>{action}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="p-4 rounded-xl bg-green-50 border border-green-200">
                <p className="text-sm text-slate-700">
                  <span className="font-semibold">Success Probability: </span>
                  {stimulationRoadmap.successProbability ?? 0}% - {(stimulationRoadmap.successProbability ?? 0) >= 70 ? 'High' : (stimulationRoadmap.successProbability ?? 0) >= 50 ? 'Moderate' : 'Needs Improvement'}
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Rank Prediction */}
        {rankPrediction && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="bg-white p-8 rounded-3xl shadow-lg border border-[var(--color-border)]"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-blue-700 text-white">
                <Target className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">JEE Rank Prediction</h3>
                <p className="text-slate-600">Based on your current foundation and dedication</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="p-6 rounded-2xl bg-blue-50 border border-blue-200">
                <p className="text-2xl font-bold text-blue-700 mb-2">
                  Predicted Rank: {rankPrediction.predictedRankRange}
                </p>
                <p className="text-slate-600">
                  Estimated Score: {rankPrediction.estimatedScore || 'N/A'} / 300 (JEE Main)
                </p>
                <p className="text-sm text-slate-500 mt-2">
                  Confidence: {rankPrediction.confidenceLevel || 'Medium'}
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* CTA Section - Simulation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="mt-8"
        >
          {/* Future Simulation */}
          <div className="bg-blue-700 rounded-2xl p-8 shadow-lg text-white text-center">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-white/20 rounded-lg">
                <Sparkles className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Your Future Simulation</h3>
                <p className="text-sm text-white/90">See your 2-year journey ahead</p>
              </div>
            </div>
            <p className="text-white/90 mb-6">
              AI has generated a personalized simulation of your preparation journey over the next 2 years based on your foundation strength and current profile.
            </p>
            <button
              onClick={() => router.push("/diagnostic/jee-11th/simulation-personalized")}
              className="w-full px-6 py-3 bg-white text-blue-600 rounded-xl font-semibold hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
            >
              <Sparkles className="h-5 w-5" />
              View Future Simulation
            </button>
          </div>
        </motion.div>
      </div>
    </div>
    </ErrorBoundary>
  );
}

