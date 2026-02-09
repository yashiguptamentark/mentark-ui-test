"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { diagnosticEvents, exportEvents } from "@/lib/posthog/analytics";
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
  Share2,
  BookOpen,
  Brain,
  Heart,
  Sparkles,
  TrendingUp,
  CheckCircle2,
  Target,
  Clock,
  Award,
  Compass,
  Calendar,
  Zap,
} from "lucide-react";
import html2canvas from "html2canvas";
import { FinalSignals } from "@/lib/types/signals";
import { JEE12thAIInsights } from "@/lib/utils/jee12thAILanguageLayer";
import { RankPrediction } from "@/lib/utils/rankPredictor";
import { analyzeTrends, TrendAnalysis } from "@/lib/utils/historical-tracking";
import { calculateJEESubjectScores } from "@/lib/utils/subjectScoreCalculator";
import { generateDiagnosticPDF } from "@/lib/utils/results-export";
import { FileText } from "lucide-react";
import { analyzeJEE12thChapters, getTopPriorityJEE12thChapters, getQuickWinJEE12thChapters, JEE12thChapterAnalysis } from "@/lib/utils/jee12thChapterAnalysis";
import { JEE12thSignalBands } from "@/lib/utils/jee12thSignalEngine";
import { JEE12thTimeOptimization } from "@/lib/utils/jee12thTimeManagement";
import { JEE12thSmartStudyStrategy } from "@/lib/utils/jee12thSmartStudy";
import { logger } from "@/lib/utils/logger";

export default function JEE12thResultsPage() {
  const router = useRouter();
  const [signals, setSignals] = useState<FinalSignals | null>(null);
  const [class12thInsights, setClass12thInsights] = useState<JEE12thAIInsights | null>(null);
  const [rankPrediction, setRankPrediction] = useState<RankPrediction | null>(null);
  const [chapterAnalyses, setChapterAnalyses] = useState<JEE12thChapterAnalysis[]>([]);
  const [timeOptimization, setTimeOptimization] = useState<JEE12thTimeOptimization | null>(null);
  const [smartStudyStrategy, setSmartStudyStrategy] = useState<JEE12thSmartStudyStrategy | null>(null);
  const [stimulationRoadmap, setStimulationRoadmap] = useState<any>(null);
  const [stimulationData, setStimulationData] = useState<any>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [trends, setTrends] = useState<TrendAnalysis | null>(null);
  const [radarData, setRadarData] = useState([
    { module: "Foundation Strength", score: 0 },
    { module: "Problem-Solving Speed", score: 0 },
    { module: "Time Efficiency", score: 0 },
    { module: "Strategic Focus", score: 0 },
    { module: "Study Efficiency", score: 0 },
  ]);
  const [subjectBars, setSubjectBars] = useState([
    { subject: "Mathematics", value: 0, color: "var(--color-electric)" },
    { subject: "Physics", value: 0, color: "var(--color-amber)" },
    { subject: "Chemistry", value: 0, color: "var(--color-mint)" },
  ]);

  useEffect(() => {
    // Track results page viewed
    diagnosticEvents.resultsViewed('jee-12th');
    
    const storedSignals = sessionStorage.getItem('jee-12th-diagnostic-signals');
    const storedAiInsights = sessionStorage.getItem('jee-12th-ai-insights');
    const storedRankPrediction = sessionStorage.getItem('jee-12th-rank-prediction');
    const storedChapters = sessionStorage.getItem('jee-12th-chapters');
    const storedTimeOptimization = sessionStorage.getItem('jee-12th-time-optimization');
    const storedSmartStudy = sessionStorage.getItem('jee-12th-smart-study');
    const storedStimulation = sessionStorage.getItem('jee-12th-stimulation-roadmap');
    
    if (storedSignals) {
      try {
        const parsedSignals = JSON.parse(storedSignals) as FinalSignals;
        setSignals(parsedSignals);
        const signalBands = parsedSignals.signalBands as any as JEE12thSignalBands;

        // Update chart data from signal bands
        setRadarData([
          { module: "Foundation Strength", score: signalBands.eleventhFoundationStrength || 50 },
          { module: "Problem-Solving Speed", score: signalBands.problemSolvingSpeed || 50 },
          { module: "Time Efficiency", score: signalBands.timeEfficiency || 50 },
          { module: "Strategic Focus", score: signalBands.strategicFocus || 50 },
          { module: "Study Efficiency", score: signalBands.studyEfficiency || 50 },
        ]);

        // Calculate subject-specific scores
        const subjectScores = calculateJEESubjectScores(parsedSignals);
        setSubjectBars([
          { subject: "Mathematics", value: Math.round(subjectScores.Mathematics), color: "var(--color-electric)" },
          { subject: "Physics", value: Math.round(subjectScores.Physics), color: "var(--color-amber)" },
          { subject: "Chemistry", value: Math.round(subjectScores.Chemistry), color: "var(--color-mint)" },
        ]);

        if (storedAiInsights) {
          const parsedInsights = JSON.parse(storedAiInsights) as JEE12thAIInsights;
          setClass12thInsights(parsedInsights);
        }

        if (storedRankPrediction) {
          const parsedRankPrediction = JSON.parse(storedRankPrediction) as RankPrediction;
          setRankPrediction(parsedRankPrediction);
        }
        
        // Load chapters
        if (storedChapters) {
          const parsedChapters = JSON.parse(storedChapters) as JEE12thChapterAnalysis[];
          setChapterAnalyses(parsedChapters);
        }
        
        // Load time optimization
        if (storedTimeOptimization) {
          const parsed = JSON.parse(storedTimeOptimization) as JEE12thTimeOptimization;
          setTimeOptimization(parsed);
        }
        
        // Load smart study strategy
        if (storedSmartStudy) {
          const parsed = JSON.parse(storedSmartStudy) as JEE12thSmartStudyStrategy;
          setSmartStudyStrategy(parsed);
        }
        
        // Load stimulation data if available
        const storedStimulationData = sessionStorage.getItem('jee-12th-stimulation-data');
        if (storedStimulationData) {
          try {
            const parsed = JSON.parse(storedStimulationData);
            setStimulationData(parsed);
          } catch (e) {
            logger.warn('Failed to parse stimulation data', { error: e });
          }
        }
        
        // Load stimulation roadmap if available
        if (storedStimulation) {
          try {
            const parsed = JSON.parse(storedStimulation);
            setStimulationRoadmap(parsed);
          } catch (e) {
            logger.warn('Failed to parse stimulation roadmap', { error: e });
          }
        }
        
        // Load historical trends if available
        const trendData = analyzeTrends();
        setTrends(trendData);
      } catch (error) {
        logger.error('Failed to parse diagnostic data', error instanceof Error ? error : new Error(String(error)));
        router.push('/diagnostic/jee-12th');
      }
    } else {
      router.push('/diagnostic/jee-12th');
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
      link.download = 'mentark-jee-12th-results.png';
      link.href = canvas.toDataURL();
      link.click();
    } catch (error) {
      logger.error('Export failed', error instanceof Error ? error : new Error(String(error)));
    } finally {
      setIsExporting(false);
    }
  };

  const handleExportPDF = async () => {
    setIsExporting(true);
    try {
      if (!signals || !class12thInsights || !rankPrediction) return;

      // Track PDF export
      exportEvents.pdfExported('diagnostic_jee_12th');

      generateDiagnosticPDF({
        examType: 'jee',
        attemptType: 'first_time',
        signals: {
          signalBands: signals.signalBands,
          tagExtractions: signals.tagExtractions,
        },
        aiInsights: {
          strengths: class12thInsights.foundationAnalysis.strengths || [],
          weaknesses: class12thInsights.foundationAnalysis.gaps || [],
          recommendations: [
            ...(class12thInsights.timeManagement.recommendations || []),
            ...(class12thInsights.problemSolvingStrategy.recommendations || []),
            ...(class12thInsights.smartStudyStrategy.recommendations || []),
          ],
          habitInsights: {
            recommendations: timeOptimization?.priorityActions.map(a => a.action) || [],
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
      logger.error('PDF export failed', error instanceof Error ? error : new Error(String(error)));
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

  const signalBands = signals.signalBands as any as JEE12thSignalBands;

  return (
    <div className="min-h-screen bg-[var(--color-background)]">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-[var(--color-border)]">
        <div className="mx-auto max-w-6xl px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push('/diagnostic/jee-12th')}
              className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Diagnostic
            </button>
            <h1 className="text-xl font-bold">Your JEE Class 12 Analysis</h1>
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
            Your JEE First Attempt Blueprint
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-6">
            Time-aware strategic plan for your JEE Main preparation. Optimize problem-solving speed,
            balance boards and JEE, and improve your rank strategically.
          </p>
          
          {/* Key Metrics Dashboard */}
          {rankPrediction && (
            <div className="grid md:grid-cols-5 gap-4 max-w-5xl mx-auto mt-8">
              <div className="bg-white p-6 rounded-2xl shadow-lg border border-[var(--color-border)]">
                <div className="text-3xl font-bold text-[var(--color-electric)] mb-2">
                  {rankPrediction.predictedRankRange || 'TBD'}
                </div>
                <div className="text-sm text-slate-600">Predicted Rank</div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-lg border border-[var(--color-border)]">
                <div className="text-3xl font-bold text-[var(--color-amber)] mb-2">
                  {signalBands.dailyProblemCount || 30}
                </div>
                <div className="text-sm text-slate-600">Daily Problems</div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-lg border border-[var(--color-border)]">
                <div className="text-3xl font-bold text-[var(--color-rose)] mb-2">
                  {signalBands.problemSolvingSpeed || 50}%
                </div>
                <div className="text-sm text-slate-600">Problem Speed</div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-lg border border-[var(--color-border)]">
                <div className="text-3xl font-bold text-[var(--color-mint)] mb-2">
                  {signalBands.timeEfficiency || 50}%
                </div>
                <div className="text-sm text-slate-600">Time Efficiency</div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-lg border border-[var(--color-border)]">
                <div className="text-3xl font-bold text-[var(--color-violet)] mb-2">
                  {signalBands.accuracyRate || 70}%
                </div>
                <div className="text-sm text-slate-600">Accuracy Rate</div>
              </div>
            </div>
          )}
        </motion.div>

        {/* Foundation Analysis */}
        {class12thInsights?.foundationAnalysis && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white p-8 rounded-3xl shadow-lg border border-[var(--color-border)]"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-sky)] text-white">
                <BookOpen className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Your Academic Foundation</h3>
                <p className="text-slate-600">Current state and problem-solving capabilities</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <p className="text-lg text-slate-700">{class12thInsights.foundationAnalysis.overallStrength}</p>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold mb-2">Problem-Solving Speed</h4>
                  <p className="text-slate-700">{class12thInsights.foundationAnalysis.problemSolvingSpeed}</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Numerical Accuracy</h4>
                  <p className="text-slate-700">{class12thInsights.foundationAnalysis.numericalAccuracy}</p>
                </div>
              </div>
              
              {class12thInsights.foundationAnalysis.strengths.length > 0 && (
                <div>
                  <h4 className="font-semibold text-green-700 mb-2">Strengths</h4>
                  <ul className="list-disc list-inside space-y-1 text-slate-700">
                    {class12thInsights.foundationAnalysis.strengths.map((strength, idx) => (
                      <li key={idx}>{strength}</li>
                    ))}
                  </ul>
                </div>
              )}
              
              {class12thInsights.foundationAnalysis.gaps.length > 0 && (
                <div>
                  <h4 className="font-semibold text-red-700 mb-2">Gaps to Address</h4>
                  <ul className="list-disc list-inside space-y-1 text-slate-700">
                    {class12thInsights.foundationAnalysis.gaps.map((gap, idx) => (
                      <li key={idx}>{gap}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* Time Management & Board-JEE Balance */}
        {class12thInsights?.timeManagement && timeOptimization && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white p-8 rounded-3xl shadow-lg border border-[var(--color-border)]"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-r from-[var(--color-amber)] to-[var(--color-orange)] text-white">
                <Clock className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Time Management & Board-JEE Balance</h3>
                <p className="text-slate-600">Optimize your time for maximum efficiency</p>
              </div>
            </div>
            
            <div className="space-y-6">
              <div>
                <p className="text-lg text-slate-700 mb-4">{class12thInsights.timeManagement.currentEfficiency}</p>
                <p className="text-slate-700 mb-4">{class12thInsights.timeManagement.boardJEEBalance}</p>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 text-orange-800 text-sm font-semibold">
                  Urgency Level: {class12thInsights.timeManagement.urgencyLevel}
                </div>
              </div>
              
              {/* Board-JEE Split */}
              <div>
                <h4 className="font-semibold mb-3">Recommended Time Split</h4>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm mb-1">
                    <span>JEE Preparation</span>
                    <span className="font-semibold">{timeOptimization.boardJEESplit.jeePercentage}%</span>
                  </div>
                  <div className="w-full h-4 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-sky)]"
                      style={{ width: `${timeOptimization.boardJEESplit.jeePercentage}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-sm mb-1 mt-2">
                    <span>Board Preparation</span>
                    <span className="font-semibold">{timeOptimization.boardJEESplit.boardPercentage}%</span>
                  </div>
                  <div className="w-full h-4 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[var(--color-amber)] to-[var(--color-orange)]"
                      style={{ width: `${timeOptimization.boardJEESplit.boardPercentage}%` }}
                    />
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
                        <span>JEE Prep:</span>
                        <span className="font-semibold">{timeOptimization.weeklySchedule.weekdays.jeeHours} hours</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Problem-Solving:</span>
                        <span className="font-semibold">{timeOptimization.weeklySchedule.weekdays.problemSolvingHours} hours</span>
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
                        <span>JEE Prep:</span>
                        <span className="font-semibold">{timeOptimization.weeklySchedule.weekends.jeeHours} hours</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Problem-Solving:</span>
                        <span className="font-semibold">{timeOptimization.weeklySchedule.weekends.problemSolvingHours} hours</span>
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
              
              {/* Problem-Solving Target */}
              {timeOptimization.problemSolvingTarget && (
                <div>
                  <h4 className="font-semibold mb-3">Problem-Solving Targets</h4>
                  <div className="grid md:grid-cols-4 gap-4">
                    <div className="p-4 rounded-xl bg-blue-50 border border-blue-200">
                      <div className="text-2xl font-bold text-blue-700 mb-1">
                        {timeOptimization.problemSolvingTarget.dailyProblemCount}
                      </div>
                      <div className="text-sm text-blue-600">Problems/Day</div>
                    </div>
                    <div className="p-4 rounded-xl bg-green-50 border border-green-200">
                      <div className="text-2xl font-bold text-green-700 mb-1">
                        {timeOptimization.problemSolvingTarget.weeklyProblemCount}
                      </div>
                      <div className="text-sm text-green-600">Problems/Week</div>
                    </div>
                    <div className="p-4 rounded-xl bg-purple-50 border border-purple-200">
                      <div className="text-2xl font-bold text-purple-700 mb-1">
                        {timeOptimization.problemSolvingTarget.subjectDistribution.mathematics}
                      </div>
                      <div className="text-sm text-purple-600">Math/Day</div>
                    </div>
                    <div className="p-4 rounded-xl bg-orange-50 border border-orange-200">
                      <div className="text-2xl font-bold text-orange-700 mb-1">
                        {timeOptimization.problemSolvingTarget.subjectDistribution.physics + timeOptimization.problemSolvingTarget.subjectDistribution.chemistry}
                      </div>
                      <div className="text-sm text-orange-600">Phy+Chem/Day</div>
                    </div>
                  </div>
                </div>
              )}
              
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

        {/* Problem-Solving Strategy */}
        {class12thInsights?.problemSolvingStrategy && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white p-8 rounded-3xl shadow-lg border border-[var(--color-border)]"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-r from-[var(--color-purple)] to-[var(--color-pink)] text-white">
                <Zap className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Problem-Solving Strategy</h3>
                <p className="text-slate-600">Optimize your practice for JEE success</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <p className="text-lg text-slate-700">{class12thInsights.problemSolvingStrategy.currentPracticeLevel}</p>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold mb-2">Daily Target</h4>
                  <p className="text-slate-700">{class12thInsights.problemSolvingStrategy.dailyProblemTarget}</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Difficulty Progression</h4>
                  <p className="text-slate-700">{class12thInsights.problemSolvingStrategy.difficultyProgression}</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Speed Optimization</h4>
                  <p className="text-slate-700">{class12thInsights.problemSolvingStrategy.speedOptimization}</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Accuracy Improvement</h4>
                  <p className="text-slate-700">{class12thInsights.problemSolvingStrategy.accuracyImprovement}</p>
                </div>
              </div>
              
              {class12thInsights.problemSolvingStrategy.recommendations.length > 0 && (
                <div>
                  <h4 className="font-semibold mb-3">Recommendations</h4>
                  <ul className="list-disc list-inside space-y-2 text-slate-700">
                    {class12thInsights.problemSolvingStrategy.recommendations.map((rec, idx) => (
                      <li key={idx}>{rec}</li>
                    ))}
                  </ul>
                </div>
              )}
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
                <p className="text-slate-600">We've analyzed all JEE 12th chapters to maximize your score! 🎯</p>
              </div>
            </div>
            
            <div className="space-y-8">
              {(() => {
                const priorityChapters = chapterAnalyses
                  .filter(ch => ch.priority === 'critical' || ch.priority === 'high')
                  .slice(0, 12);
                const quickWins = getQuickWinJEE12thChapters(chapterAnalyses).slice(0, 8);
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
                        <p className="text-slate-600 mb-4 text-sm">These chapters will give you the biggest boost in your JEE score. Master these first! 💪</p>
                        <div className="grid md:grid-cols-2 gap-4">
                          {priorityChapters.map((chapter, idx) => (
                            <div key={idx} className="p-5 rounded-xl border-2 border-slate-200 hover:border-[var(--color-electric)] hover:shadow-lg transition-all bg-gradient-to-br from-white to-slate-50">
                              <div className="flex items-start justify-between mb-3">
                                <div className="flex-1">
                                  <div className="flex items-center gap-2 mb-1">
                                    <h5 className="font-bold text-slate-900 text-base">{chapter.chapter}</h5>
                                    {chapter.boardOverlap === 'high' && (
                                      <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">Board+JEE</span>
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
                              {chapter.boardOverlap === 'high' && (
                                <div className="p-2 bg-blue-50 rounded-lg border border-blue-100">
                                  <p className="text-xs text-blue-700 font-medium">🎓 Bonus: High board overlap - study once, score in both!</p>
                                </div>
                              )}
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
                          <p className="text-xs text-slate-600 mb-3">Your math chapters - focus on these for maximum impact! 🎯</p>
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
                                {chapter.boardOverlap === 'high' && (
                                  <span className="inline-block mt-1 px-1.5 py-0.5 rounded text-xs bg-blue-200 text-blue-800 font-medium">Board+JEE</span>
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
                                {chapter.boardOverlap === 'high' && (
                                  <span className="inline-block mt-1 px-1.5 py-0.5 rounded text-xs bg-amber-200 text-amber-800 font-medium">Board+JEE</span>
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
                          <p className="text-xs text-slate-600 mb-3">Build your chemistry strength step by step! ⚗️</p>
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
                                {chapter.boardOverlap === 'high' && (
                                  <span className="inline-block mt-1 px-1.5 py-0.5 rounded text-xs bg-green-200 text-green-800 font-medium">Board+JEE</span>
                                )}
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
                        <p className="text-slate-600 mb-4 text-sm">These chapters have high board overlap and are easier to master - perfect for quick score boosts! 🎉</p>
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
                              {chapter.boardOverlap === 'high' && (
                                <div className="text-xs text-blue-700 font-medium mt-2">🎓 High board overlap!</div>
                              )}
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

        {/* Smart Study Strategy */}
        {smartStudyStrategy && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white p-8 rounded-3xl shadow-lg border border-[var(--color-border)]"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-r from-[var(--color-mint)] to-[var(--color-electric)] text-white">
                <Brain className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Smart Study Strategies</h3>
                <p className="text-slate-600">Efficient learning methods for JEE</p>
              </div>
            </div>
            
            <div className="space-y-6">
              <p className="text-lg text-slate-700">{smartStudyStrategy.overallApproach}</p>
              
              {/* Revision Strategy */}
              <div>
                <h4 className="font-semibold mb-3">Revision Strategy</h4>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl bg-blue-50 border border-blue-200">
                    <div className="font-medium mb-2">Daily</div>
                    <p className="text-sm text-slate-700">{smartStudyStrategy.revisionStrategy.dailyRevision}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-green-50 border border-green-200">
                    <div className="font-medium mb-2">Weekly</div>
                    <p className="text-sm text-slate-700">{smartStudyStrategy.revisionStrategy.weeklyRevision}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-purple-50 border border-purple-200">
                    <div className="font-medium mb-2">Monthly</div>
                    <p className="text-sm text-slate-700">{smartStudyStrategy.revisionStrategy.monthlyRevision}</p>
                  </div>
                </div>
              </div>
              
              {/* Mock Test Strategy */}
              <div>
                <h4 className="font-semibold mb-3">Mock Test Strategy</h4>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <p className="text-slate-700 mb-2">{smartStudyStrategy.mockTestStrategy.frequency}</p>
                  <p className="text-slate-700 mb-2">{smartStudyStrategy.mockTestStrategy.analysisMethod}</p>
                  <ul className="list-disc list-inside space-y-1 text-sm text-slate-700">
                    {smartStudyStrategy.mockTestStrategy.recommendations.map((rec, idx) => (
                      <li key={idx}>{rec}</li>
                    ))}
                  </ul>
                </div>
              </div>
              
              {/* Efficiency Tips */}
              <div>
                <h4 className="font-semibold mb-3">Efficiency Tips</h4>
                <div className="grid md:grid-cols-2 gap-3">
                  {smartStudyStrategy.efficiencyTips.map((tip, idx) => (
                    <div key={idx} className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-700">
                      {tip}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Personalized Study Plan Preview */}
        {stimulationData && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75 }}
            className="bg-gradient-to-r from-blue-50 to-indigo-50 p-8 rounded-3xl shadow-lg border border-blue-200"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 text-white">
                  <Target className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Your Personalized Study Plan</h3>
                  <p className="text-slate-600">Board-JEE balance, study pattern, and improvement roadmap</p>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {/* Psychology Profile Preview */}
              <div className="bg-white p-6 rounded-xl border border-blue-100">
                <div className="flex items-center gap-2 mb-4">
                  <Heart className="h-5 w-5 text-rose-500" />
                  <h4 className="font-bold text-slate-800">Emotional State</h4>
                </div>
                <div className="space-y-2">
                  <div className="text-sm">
                    <span className="text-slate-600">Stress Level: </span>
                    <span className="font-semibold capitalize">{stimulationData.psychologyProfile?.emotionalState?.stressLevel || 'N/A'}</span>
                  </div>
                  <div className="text-sm">
                    <span className="text-slate-600">Confidence: </span>
                    <span className="font-semibold capitalize">{stimulationData.psychologyProfile?.emotionalState?.confidenceLevel || 'N/A'}</span>
                  </div>
                  <div className="text-sm">
                    <span className="text-slate-600">Clarity: </span>
                    <span className="font-semibold capitalize">{stimulationData.psychologyProfile?.emotionalState?.clarityLevel || 'N/A'}</span>
                  </div>
                </div>
              </div>

              {/* Study Pattern Preview */}
              <div className="bg-white p-6 rounded-xl border border-blue-100">
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="h-5 w-5 text-blue-500" />
                  <h4 className="font-bold text-slate-800">Study Schedule</h4>
                </div>
                <div className="space-y-2">
                  <div className="text-sm">
                    <span className="text-slate-600">Total Hours: </span>
                    <span className="font-semibold">{stimulationData.studyPattern?.studySchedule?.totalHours || 0}h</span>
                  </div>
                  <div className="text-sm">
                    <span className="text-slate-600">Board: </span>
                    <span className="font-semibold">{stimulationData.studyPattern?.studySchedule?.boardHours || 0}h</span>
                  </div>
                  <div className="text-sm">
                    <span className="text-slate-600">JEE: </span>
                    <span className="font-semibold">{stimulationData.studyPattern?.studySchedule?.jeeHours || 0}h</span>
                  </div>
                  <div className="text-sm">
                    <span className="text-slate-600">Daily Problems: </span>
                    <span className="font-semibold">{stimulationData.studyPattern?.problemSolvingStrategy?.dailyTarget || 0}</span>
                  </div>
                </div>
              </div>

              {/* Subject Improvement Preview */}
              <div className="bg-white p-6 rounded-xl border border-blue-100">
                <div className="flex items-center gap-2 mb-4">
                  <BookOpen className="h-5 w-5 text-amber-500" />
                  <h4 className="font-bold text-slate-800">Subject Focus</h4>
                </div>
                <div className="space-y-2">
                  <div className="text-sm">
                    <span className="text-slate-600">Strongest: </span>
                    <span className="font-semibold">{stimulationData.subjectPlan?.overallAssessment?.strongestSubject || 'N/A'}</span>
                  </div>
                  <div className="text-sm">
                    <span className="text-slate-600">Weakest: </span>
                    <span className="font-semibold">{stimulationData.subjectPlan?.overallAssessment?.weakestSubject || 'N/A'}</span>
                  </div>
                  <div className="text-sm">
                    <span className="text-slate-600">Quick Wins: </span>
                    <span className="font-semibold">{stimulationData.subjectPlan?.quickWins?.length || 0} chapters</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* 6-Month Strategic Roadmap */}
        {stimulationRoadmap && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-sky)] p-8 rounded-3xl shadow-lg text-white"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-r from-[var(--color-purple)] to-[var(--color-rose)] text-white">
                <Calendar className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Your 6-Month Strategic Roadmap</h3>
                <p className="text-slate-600">Monthly milestones for rank improvement</p>
              </div>
            </div>
            
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm">
                <div className="text-sm text-white/80 mb-1">Current Score</div>
                <div className="text-2xl font-bold">{stimulationRoadmap.currentState.score}/300</div>
                <div className="text-xs text-white/70 mt-1">Rank: {stimulationRoadmap.currentState.rank}</div>
              </div>
              <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm">
                <div className="text-sm text-white/80 mb-1">Target Score</div>
                <div className="text-2xl font-bold">{stimulationRoadmap.targetState.score}/300</div>
                <div className="text-xs text-white/70 mt-1">Rank: {stimulationRoadmap.targetState.rank}</div>
              </div>
              <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm">
                <div className="text-sm text-white/80 mb-1">Success Probability</div>
                <div className="text-2xl font-bold">{stimulationRoadmap.successProbability}%</div>
                <div className="text-xs text-white/70 mt-1">Timeline: {stimulationRoadmap.overallTimeline}</div>
              </div>
            </div>
            
            {/* Monthly Milestones */}
            <div className="space-y-4">
              {stimulationRoadmap.slides.map((slide: any, idx: number) => (
                <div key={idx} className="bg-white/10 p-6 rounded-xl backdrop-blur-sm">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="text-lg font-bold mb-1">{slide.title}</div>
                      <div className="text-sm text-white/80">{slide.timeframe}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold">+{slide.scoreImprovement}</div>
                      <div className="text-xs text-white/70">Score Improvement</div>
                    </div>
                  </div>
                  <div className="grid md:grid-cols-4 gap-4 mb-4">
                    <div>
                      <div className="text-sm text-white/80 mb-1">Cumulative Score</div>
                      <div className="text-lg font-semibold">{slide.cumulativeScore}/300</div>
                    </div>
                    <div>
                      <div className="text-sm text-white/80 mb-1">Cumulative Rank</div>
                      <div className="text-lg font-semibold">{slide.cumulativeRank}</div>
                    </div>
                    <div>
                      <div className="text-sm text-white/80 mb-1">Problems This Month</div>
                      <div className="text-lg font-semibold">{slide.problemCountTarget}</div>
                    </div>
                    <div>
                      <div className="text-sm text-white/80 mb-1">Mock Tests</div>
                      <div className="text-lg font-semibold">{slide.mockTestTarget}</div>
                    </div>
                  </div>
                  <div className="mb-4">
                    <div className="text-sm font-semibold mb-2">Focus Chapters:</div>
                    <div className="grid md:grid-cols-3 gap-2">
                      {slide.milestones.map((milestone: any, mIdx: number) => (
                        <div key={mIdx} className="p-2 rounded-lg bg-white/10 text-sm">
                          <div className="font-medium">{milestone.chapter}</div>
                          <div className="text-xs text-white/70">{milestone.subject} • +{milestone.expectedScoreImprovement} marks</div>
                        </div>
                      ))}
                    </div>
                  </div>
                  {slide.keyInsight && (
                    <div className="p-3 rounded-lg bg-white/5 text-sm text-white/90">
                      <strong>Key Insight:</strong> {slide.keyInsight}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Rank Improvement */}
        {class12thInsights?.rankImprovement && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="bg-white p-8 rounded-3xl shadow-lg border border-[var(--color-border)]"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-r from-[var(--color-rose)] to-[var(--color-amber)] text-white">
                <TrendingUp className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Rank Improvement Path</h3>
                <p className="text-slate-600">Realistic scenarios for rank improvement</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <p className="text-lg text-slate-700">{class12thInsights.rankImprovement.improvementPath}</p>
              <p className="text-slate-700">{class12thInsights.rankImprovement.realisticExpectations}</p>
              
              {class12thInsights.rankImprovement.scenarios.length > 0 && (
                <div className="grid md:grid-cols-3 gap-4">
                  {class12thInsights.rankImprovement.scenarios.map((scenario, idx) => (
                    <div key={idx} className="p-4 rounded-xl border-2 border-slate-200">
                      <div className="font-semibold mb-2">{scenario.name}</div>
                      <p className="text-sm text-slate-700 mb-3">{scenario.description}</p>
                      <div className="space-y-1 text-sm">
                        <div>Score Improvement: +{scenario.scoreImprovement}</div>
                        <div>Rank: {scenario.rankImprovement}</div>
                        <div>Probability: {scenario.probability}%</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* Mindset & Motivation */}
        {class12thInsights?.mindset && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="bg-white p-8 rounded-3xl shadow-lg border border-[var(--color-border)]"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-r from-[var(--color-rose)] to-[var(--color-amber)] text-white">
                <Heart className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Mindset & Motivation</h3>
                <p className="text-slate-600">Building confidence for your first JEE attempt</p>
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
            transition={{ delay: 0.9 }}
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
            transition={{ delay: 1.0 }}
            className="bg-white p-8 rounded-3xl shadow-lg border border-[var(--color-border)]"
          >
            <h3 className="text-xl font-bold mb-6">Subject Performance</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={subjectBars}>
                <XAxis dataKey="subject" />
                <YAxis />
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
              onClick={() => router.push("/diagnostic/jee-12th/simulation-personalized")}
              className="w-full px-6 py-3 bg-white text-blue-600 rounded-xl font-semibold hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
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

