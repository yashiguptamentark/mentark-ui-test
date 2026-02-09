"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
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
} from "lucide-react";
import html2canvas from "html2canvas";
import { FinalSignals } from "@/lib/types/signals";
import { Class12thAIInsights } from "@/lib/utils/neet12thAILanguageLayer";
import { RankPrediction } from "@/lib/utils/rankPredictor";
import { analyzeTrends, TrendAnalysis } from "@/lib/utils/historical-tracking";
import { calculateNEETSubjectScores } from "@/lib/utils/subjectScoreCalculator";
import { generateDiagnosticPDF } from "@/lib/utils/results-export";
import { FileText } from "lucide-react";
import { analyze12thChapters, getTopPriorityChapters12th, getQuickWinChapters12th, ChapterAnalysis } from "@/lib/utils/neet12thChapterAnalysis";
import { Class12thSignalBands } from "@/lib/utils/neet12thSignalEngine";
import { TimeOptimization } from "@/lib/utils/neet12thTimeManagement";

export default function NEET12thResultsPage() {
  const router = useRouter();
  const [signals, setSignals] = useState<FinalSignals | null>(null);
  const [class12thInsights, setClass12thInsights] = useState<Class12thAIInsights | null>(null);
  const [rankPrediction, setRankPrediction] = useState<RankPrediction | null>(null);
  const [chapterAnalyses, setChapterAnalyses] = useState<ChapterAnalysis[]>([]);
  const [timeOptimization, setTimeOptimization] = useState<TimeOptimization | null>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [trends, setTrends] = useState<TrendAnalysis | null>(null);
  const [isLoadingStimulation, setIsLoadingStimulation] = useState(false);
  const [stimulationData, setStimulationData] = useState<any>(null);
  const [radarData, setRadarData] = useState([
    { module: "Foundation Strength", score: 0 },
    { module: "Time Efficiency", score: 0 },
    { module: "Gap Awareness", score: 0 },
    { module: "Strategic Planning", score: 0 },
    { module: "First Attempt Confidence", score: 0 },
  ]);
  const [subjectBars, setSubjectBars] = useState([
    { subject: "Biology", value: 0, color: "var(--color-electric)" },
    { subject: "Chemistry", value: 0, color: "var(--color-amber)" },
    { subject: "Physics", value: 0, color: "var(--color-mint)" },
  ]);

  useEffect(() => {
    const storedSignals = sessionStorage.getItem('neet-12th-diagnostic-signals');
    const storedAiInsights = sessionStorage.getItem('neet-12th-ai-insights');
    const storedRankPrediction = sessionStorage.getItem('neet-12th-rank-prediction');
    const storedChapters = sessionStorage.getItem('neet-12th-chapters');
    const storedTimeOptimization = sessionStorage.getItem('neet-12th-time-optimization');
    
    if (storedSignals) {
      try {
        const parsedSignals = JSON.parse(storedSignals) as FinalSignals;
        setSignals(parsedSignals);
        const signalBands = parsedSignals.signalBands as any as Class12thSignalBands;

        // Update chart data from signal bands
        setRadarData([
          { module: "Foundation Strength", score: signalBands.foundationStrength || 50 },
          { module: "Time Efficiency", score: signalBands.timeEfficiency || 50 },
          { module: "Gap Awareness", score: signalBands.gapAwareness || 50 },
          { module: "Strategic Planning", score: signalBands.strategicPlanning || 50 },
          { module: "First Attempt Confidence", score: signalBands.firstAttemptConfidence || 50 },
        ]);

        // Calculate subject-specific scores
        const subjectScores = calculateNEETSubjectScores(parsedSignals);
        setSubjectBars([
          { subject: "Biology", value: Math.round(subjectScores.Biology), color: "var(--color-electric)" },
          { subject: "Chemistry", value: Math.round(subjectScores.Chemistry), color: "var(--color-amber)" },
          { subject: "Physics", value: Math.round(subjectScores.Physics), color: "var(--color-mint)" },
        ]);

        if (storedAiInsights) {
          const parsedInsights = JSON.parse(storedAiInsights) as Class12thAIInsights;
          setClass12thInsights(parsedInsights);
        }

        if (storedRankPrediction) {
          const parsedRankPrediction = JSON.parse(storedRankPrediction) as RankPrediction;
          setRankPrediction(parsedRankPrediction);
        }
        
        // Load chapters
        if (storedChapters) {
          const parsedChapters = JSON.parse(storedChapters) as ChapterAnalysis[];
          setChapterAnalyses(parsedChapters);
        } else {
          const chapters = analyze12thChapters(parsedSignals);
          setChapterAnalyses(chapters);
        }
        
        // Load time optimization
        if (storedTimeOptimization) {
          const parsed = JSON.parse(storedTimeOptimization) as TimeOptimization;
          setTimeOptimization(parsed);
        }

        // Load stimulation data (new AI stimulation)
        const storedStimData = sessionStorage.getItem("neet-12th-stimulation-data");
        if (storedStimData) {
          try {
            setStimulationData(JSON.parse(storedStimData));
          } catch (e) {
            console.warn("Failed to parse stimulation data:", e);
          }
        }
        
        // Load historical trends if available
        const trendData = analyzeTrends();
        setTrends(trendData);
      } catch (error) {
        console.error('Failed to parse diagnostic data:', error);
        router.push('/diagnostic/neet-12th');
      }
    } else {
      router.push('/diagnostic/neet-12th');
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
      link.download = 'mentark-neet-12th-results.png';
      link.href = canvas.toDataURL();
      link.click();
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setIsExporting(false);
    }
  };

  const handleExportPDF = async () => {
    setIsExporting(true);
    try {
      if (!signals || !class12thInsights || !rankPrediction) return;

      generateDiagnosticPDF({
        examType: 'neet',
        attemptType: 'first_time',
        signals: {
          signalBands: signals.signalBands,
          tagExtractions: signals.tagExtractions,
        },
        aiInsights: {
          strengths: class12thInsights.foundationAnalysis.strengths || [],
          weaknesses: class12thInsights.gapAnalysis.identifiedWeaknesses || [],
          recommendations: [
            ...(class12thInsights.timeManagement.recommendations || []),
            ...(class12thInsights.gapAnalysis.quickWins || []),
          ],
          habitInsights: {
            recommendations: timeOptimization?.priorityActions.map(a => a.action) || class12thInsights.timeManagement.priorityActions || [],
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
      console.error('PDF export failed:', error);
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

  const signalBands = signals.signalBands as any as Class12thSignalBands;

  return (
    <div className="min-h-screen bg-[var(--color-background)]">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-[var(--color-border)]">
        <div className="mx-auto max-w-6xl px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push('/diagnostic/neet-12th')}
              className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Diagnostic
            </button>
            <h1 className="text-xl font-bold">Your NEET Class 12 Analysis</h1>
            <div className="flex gap-2">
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
            Your First Attempt Blueprint
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-6">
            Time-aware strategic plan for your NEET preparation. Build a strong foundation,
            optimize your time, and identify gaps early.
          </p>
          
          {/* Key Metrics Dashboard */}
          {rankPrediction && (
            <div className="grid md:grid-cols-4 gap-4 max-w-4xl mx-auto mt-8">
              <div className="bg-white p-6 rounded-2xl shadow-lg border border-[var(--color-border)]">
                <div className="text-3xl font-bold text-[var(--color-electric)] mb-2">
                  {rankPrediction.predictedRankRange || 'TBD'}
                </div>
                <div className="text-sm text-slate-600">Predicted Rank Range</div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-lg border border-[var(--color-border)]">
                <div className="text-3xl font-bold text-[var(--color-rose)] mb-2">
                  {signalBands.currentMockAverage || 400}/720
                </div>
                <div className="text-sm text-slate-600">Current Mock Average</div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-lg border border-[var(--color-border)]">
                <div className="text-3xl font-bold text-[var(--color-amber)] mb-2">
                  {signalBands.foundationStrength || 50}%
                </div>
                <div className="text-sm text-slate-600">Foundation Strength</div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-lg border border-[var(--color-border)]">
                <div className="text-3xl font-bold text-[var(--color-mint)] mb-2">
                  {signalBands.timeEfficiency || 50}%
                </div>
                <div className="text-sm text-slate-600">Time Efficiency</div>
              </div>
            </div>
          )}
        </motion.div>

        {/* Foundation Analysis */}
        {class12thInsights?.foundationAnalysis && (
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
                <h3 className="text-2xl font-bold">Academic Foundation Analysis</h3>
                <p className="text-slate-600">Your current academic state</p>
              </div>
            </div>
            
            <div className="space-y-6">
              <p className="text-lg text-slate-700">{class12thInsights.foundationAnalysis.overallStrength}</p>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-green-700 mb-3">Your Strengths</h4>
                  <ul className="space-y-2">
                    {class12thInsights.foundationAnalysis.strengths.map((strength, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-slate-700">
                        <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>{strength}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-red-700 mb-3">Areas to Improve</h4>
                  <ul className="space-y-2">
                    {class12thInsights.foundationAnalysis.gaps.map((gap, idx) => (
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

        {/* Time Management & Optimization */}
        {timeOptimization && class12thInsights?.timeManagement && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white p-8 rounded-3xl shadow-lg border border-[var(--color-border)]"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-r from-[var(--color-amber)] to-[var(--color-orange)] text-white">
                <Clock className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Time Management & Optimization</h3>
                <p className="text-slate-600">Strategic time allocation for maximum impact</p>
              </div>
            </div>
            
            <div className="space-y-6">
              <p className="text-lg text-slate-700">{class12thInsights.timeManagement.currentEfficiency}</p>
              
              {/* Board-NEET Split */}
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-xl">
                <h4 className="font-semibold mb-4">Recommended Time Split</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-slate-700">NEET Preparation</span>
                      <span className="font-bold text-[var(--color-electric)]">{timeOptimization.boardNEETSplit.neetPercentage}%</span>
                    </div>
                    <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-sky)]"
                        style={{ width: `${timeOptimization.boardNEETSplit.neetPercentage}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-slate-700">Board Exams</span>
                      <span className="font-bold text-[var(--color-amber)]">{timeOptimization.boardNEETSplit.boardPercentage}%</span>
                    </div>
                    <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[var(--color-amber)] to-[var(--color-orange)]"
                        style={{ width: `${timeOptimization.boardNEETSplit.boardPercentage}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Weekly Schedule */}
              <div>
                <h4 className="font-semibold mb-4">Recommended Weekly Schedule</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="font-medium mb-2">Weekdays</div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>NEET Prep:</span>
                        <span className="font-semibold">{timeOptimization.weeklySchedule.weekdays.neetHours} hours</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Board Prep:</span>
                        <span className="font-semibold">{timeOptimization.weeklySchedule.weekdays.boardHours} hours</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Revision:</span>
                        <span className="font-semibold">{timeOptimization.weeklySchedule.weekdays.revisionHours} hours</span>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="font-medium mb-2">Weekends</div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>NEET Prep:</span>
                        <span className="font-semibold">{timeOptimization.weeklySchedule.weekends.neetHours} hours</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Board Prep:</span>
                        <span className="font-semibold">{timeOptimization.weeklySchedule.weekends.boardHours} hours</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Revision:</span>
                        <span className="font-semibold">{timeOptimization.weeklySchedule.weekends.revisionHours} hours</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Priority Actions */}
              <div>
                <h4 className="font-semibold mb-4">Priority Actions</h4>
                <div className="grid md:grid-cols-2 gap-3">
                  {timeOptimization.priorityActions.map((action, idx) => (
                    <div key={idx} className={`p-4 rounded-xl border-2 ${
                      action.priority === 'critical' ? 'border-red-200 bg-red-50' :
                      action.priority === 'high' ? 'border-orange-200 bg-orange-50' :
                      'border-yellow-200 bg-yellow-50'
                    }`}>
                      <div className="font-semibold text-slate-900 mb-1">{action.action}</div>
                      <div className="text-sm text-slate-600">{action.timeRequired} • {action.expectedImpact}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Chapter-Based Analysis */}
        {chapterAnalyses && chapterAnalyses.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white p-8 rounded-3xl shadow-lg border border-[var(--color-border)]"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-sky)] text-white">
                <BookOpen className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">📚 Your Personalized Chapter Roadmap</h3>
                <p className="text-slate-600">We've analyzed all NEET 12th chapters to maximize your score! 🎯</p>
              </div>
            </div>
            
            <div className="space-y-8">
              {(() => {
                const priorityChapters = chapterAnalyses
                  .filter(ch => ch.priority === 'critical' || ch.priority === 'high')
                  .slice(0, 12);
                const quickWins = getQuickWinChapters12th(chapterAnalyses).slice(0, 8);
                const biologyChapters = chapterAnalyses.filter(ch => ch.subject === 'Biology').slice(0, 12);
                const chemistryChapters = chapterAnalyses.filter(ch => ch.subject === 'Chemistry').slice(0, 10);
                const physicsChapters = chapterAnalyses.filter(ch => ch.subject === 'Physics').slice(0, 10);
                
                return (
                  <>
                    {priorityChapters.length > 0 && (
                      <div>
                        <div className="flex items-center gap-2 mb-4">
                          <span className="text-2xl">🔥</span>
                          <h4 className="font-bold text-lg text-slate-900">Focus Chapters - Your Top Priorities!</h4>
                        </div>
                        <p className="text-slate-600 mb-4 text-sm">These chapters will give you the biggest boost in your NEET score. Master these first! 💪</p>
                        <div className="grid md:grid-cols-2 gap-4">
                          {priorityChapters.map((chapter, idx) => (
                            <div key={idx} className="p-5 rounded-xl border-2 border-slate-200 hover:border-[var(--color-electric)] hover:shadow-lg transition-all bg-gradient-to-br from-white to-slate-50">
                              <div className="flex items-start justify-between mb-3">
                                <div className="flex-1">
                                  <h5 className="font-bold text-slate-900 text-base mb-1">{chapter.chapter}</h5>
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
                                  <div className="text-xs text-slate-500 mb-1">NEET Impact</div>
                                  <div className="text-sm font-bold text-blue-600">{chapter.scoreImpact} marks</div>
                                </div>
                                <div className="text-center">
                                  <div className="text-xs text-slate-500 mb-1">Time</div>
                                  <div className="text-sm font-bold text-purple-600">{chapter.timeRequired}</div>
                                </div>
                              </div>
                              <p className="text-sm text-slate-700 mb-2 leading-relaxed">{chapter.strategy}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {/* Subject-wise breakdown */}
                    <div className="grid md:grid-cols-3 gap-6">
                      {biologyChapters.length > 0 && (
                        <div>
                          <div className="flex items-center gap-2 mb-3">
                            <span className="text-xl">🧬</span>
                            <h4 className="font-bold text-base text-slate-900">Biology Chapters</h4>
                          </div>
                          <p className="text-xs text-slate-600 mb-3">Your biology chapters - focus on these for maximum impact! 🎯</p>
                          <div className="space-y-2">
                            {biologyChapters.map((chapter, idx) => (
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
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                      
                      {chemistryChapters.length > 0 && (
                        <div>
                          <div className="flex items-center gap-2 mb-3">
                            <span className="text-xl">⚗️</span>
                            <h4 className="font-bold text-base text-slate-900">Chemistry Chapters</h4>
                          </div>
                          <p className="text-xs text-slate-600 mb-3">Master these chemistry concepts for NEET success! 🚀</p>
                          <div className="space-y-2">
                            {chemistryChapters.map((chapter, idx) => (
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
                          <p className="text-xs text-slate-600 mb-3">Build your physics strength step by step! ⚡</p>
                          <div className="space-y-2">
                            {physicsChapters.map((chapter, idx) => (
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
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                    
                    {quickWins.length > 0 && (
                      <div>
                        <div className="flex items-center gap-2 mb-4">
                          <span className="text-2xl">⚡</span>
                          <h4 className="font-bold text-lg text-slate-900">Quick Wins - Easy Chapters to Master!</h4>
                        </div>
                        <p className="text-slate-600 mb-4 text-sm">These chapters are easier to master and will boost your confidence quickly! Perfect for quick score boosts! 🎉</p>
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3">
                          {quickWins.map((chapter, idx) => (
                            <div key={idx} className="p-4 rounded-lg bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 hover:border-green-400 hover:shadow-md transition-all">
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

        {/* Strategic Plan */}
        {class12thInsights?.strategicPlan && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white p-8 rounded-3xl shadow-lg border border-[var(--color-border)]"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-r from-[var(--color-purple)] to-[var(--color-pink)] text-white">
                <Brain className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Strategic Plan</h3>
                <p className="text-slate-600">Your roadmap for the remaining time</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">Remaining Time Strategy</h4>
                <p className="text-slate-700">{class12thInsights.strategicPlan.remainingTimeStrategy}</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Chapter Prioritization</h4>
                <p className="text-slate-700">{class12thInsights.strategicPlan.chapterPrioritization}</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Realistic Expectations</h4>
                <p className="text-slate-700">{class12thInsights.strategicPlan.realisticExpectations}</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Mindset & Motivation */}
        {class12thInsights?.mindset && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="bg-white p-8 rounded-3xl shadow-lg border border-[var(--color-border)]"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-r from-[var(--color-rose)] to-[var(--color-amber)] text-white">
                <Heart className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Mindset & Motivation</h3>
                <p className="text-slate-600">Building confidence for your first attempt</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <p className="text-lg text-slate-700">{class12thInsights.mindset.encouragement}</p>
              <p className="text-slate-700">{class12thInsights.mindset.confidenceLevel}</p>
              <p className="text-slate-700">{class12thInsights.mindset.stressManagement}</p>
            </div>
          </motion.div>
        )}

        {/* Charts Section */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Radar Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="bg-white p-8 rounded-3xl shadow-lg border border-[var(--color-border)]"
          >
            <h3 className="text-xl font-bold mb-6">Overall Profile</h3>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={radarData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="module" tick={{ fontSize: 12 }} />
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

          {/* Subject Scores */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="bg-white p-8 rounded-3xl shadow-lg border border-[var(--color-border)]"
          >
            <h3 className="text-xl font-bold mb-6">Subject-Wise Performance</h3>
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

        {/* CTA Section - Simulation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="mt-8"
        >
          {/* Future Simulation */}
          <div className="bg-rose-700 rounded-2xl p-8 shadow-lg text-white text-center">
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
              onClick={() => router.push("/diagnostic/neet-12th/simulation-personalized")}
              className="w-full px-6 py-3 bg-white text-teal-600 rounded-xl font-semibold hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
            >
              <Sparkles className="h-5 w-5" />
              View Future Simulation
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

