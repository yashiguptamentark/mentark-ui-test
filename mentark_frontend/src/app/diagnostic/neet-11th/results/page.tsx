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
  Calendar,
  Lightbulb,
} from "lucide-react";
import html2canvas from "html2canvas";
import { FinalSignals } from "@/lib/types/signals";
import { Class11thAIInsights } from "@/lib/utils/neet11thAILanguageLayer";
import { RankPrediction } from "@/lib/utils/rankPredictor";
import { analyzeTrends, TrendAnalysis } from "@/lib/utils/historical-tracking";
import { calculateNEETSubjectScores } from "@/lib/utils/subjectScoreCalculator";
import { generateDiagnosticPDF } from "@/lib/utils/results-export";
import { FileText } from "lucide-react";
import { analyze11thChapters, getTopPriorityChapters11th, getFoundationChapters11th, getQuickWinChapters11th, ChapterAnalysis11th } from "@/lib/utils/neet11thChapterAnalysis";
import { Class11thSignalBands } from "@/lib/utils/neet11thSignalEngine";
import { SmartStudyStrategy } from "@/lib/utils/neet11thSmartStudy";
export default function NEET11thResultsPage() {
  const router = useRouter();
  const [signals, setSignals] = useState<FinalSignals | null>(null);
  const [class11thInsights, setClass11thInsights] = useState<Class11thAIInsights | null>(null);
  const [rankPrediction, setRankPrediction] = useState<RankPrediction | null>(null);
  const [chapterAnalyses, setChapterAnalyses] = useState<ChapterAnalysis11th[]>([]);
  const [smartStudyStrategy, setSmartStudyStrategy] = useState<SmartStudyStrategy | null>(null);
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
    { subject: "Biology", value: 0, color: "var(--color-electric)" },
    { subject: "Chemistry", value: 0, color: "var(--color-amber)" },
    { subject: "Physics", value: 0, color: "var(--color-mint)" },
  ]);

  useEffect(() => {
    const storedSignals = sessionStorage.getItem('neet-11th-diagnostic-signals');
    const storedAiInsights = sessionStorage.getItem('neet-11th-ai-insights');
    const storedRankPrediction = sessionStorage.getItem('neet-11th-rank-prediction');
    const storedChapters = sessionStorage.getItem('neet-11th-chapters');
    const storedSmartStudy = sessionStorage.getItem('neet-11th-smart-study');
    
    if (storedSignals) {
      try {
        const parsedSignals = JSON.parse(storedSignals) as FinalSignals;
        setSignals(parsedSignals);
        const signalBands = parsedSignals.signalBands as any as Class11thSignalBands;

        // Update chart data from signal bands
        setRadarData([
          { module: "10th Foundation", score: signalBands.tenthFoundationStrength || 50 },
          { module: "Critical Thinking", score: signalBands.criticalThinkingAbility || 50 },
          { module: "Dedication", score: signalBands.dedicationLevel || 50 },
          { module: "Smart Study", score: signalBands.studyStrategyQuality || 50 },
          { module: "Early Advantage", score: signalBands.advancementDesire || 50 },
        ]);

        // Calculate subject-specific scores
        const subjectScores = calculateNEETSubjectScores(parsedSignals);
        setSubjectBars([
          { subject: "Biology", value: Math.round(subjectScores.Biology), color: "var(--color-electric)" },
          { subject: "Chemistry", value: Math.round(subjectScores.Chemistry), color: "var(--color-amber)" },
          { subject: "Physics", value: Math.round(subjectScores.Physics), color: "var(--color-mint)" },
        ]);

        if (storedAiInsights) {
          const parsedInsights = JSON.parse(storedAiInsights) as Class11thAIInsights;
          setClass11thInsights(parsedInsights);
        }

        if (storedRankPrediction) {
          const parsedRankPrediction = JSON.parse(storedRankPrediction) as RankPrediction;
          setRankPrediction(parsedRankPrediction);
        }
        
        // Load chapters
        if (storedChapters) {
          const parsedChapters = JSON.parse(storedChapters) as ChapterAnalysis11th[];
          setChapterAnalyses(parsedChapters);
        } else {
          const chapters = analyze11thChapters(parsedSignals);
          setChapterAnalyses(chapters);
        }
        
        // Load smart study strategy
        if (storedSmartStudy) {
          const parsed = JSON.parse(storedSmartStudy) as SmartStudyStrategy;
          setSmartStudyStrategy(parsed);
        }
        
        // Load historical trends if available
        const trendData = analyzeTrends();
        setTrends(trendData);
      } catch (error) {
        console.error('Failed to parse diagnostic data:', error);
        router.push('/diagnostic/neet-11th');
      }
    } else {
      router.push('/diagnostic/neet-11th');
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
      link.download = 'mentark-neet-11th-results.png';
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
      if (!signals || !class11thInsights || !rankPrediction) return;

      generateDiagnosticPDF({
        examType: 'neet',
        attemptType: 'first_time',
        signals: {
          signalBands: signals.signalBands,
          tagExtractions: signals.tagExtractions,
        },
        aiInsights: {
          strengths: class11thInsights.foundationAnalysis.foundationStrengths || [],
          weaknesses: class11thInsights.foundationAnalysis.foundationGaps || [],
          recommendations: [
            ...(class11thInsights.smartStudy.recommendedStrategies || []),
            ...(class11thInsights.subjectUnderstanding.simplificationStrategies || []),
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

  const signalBands = signals.signalBands as any as Class11thSignalBands;

  return (
    <div className="min-h-screen bg-[var(--color-background)]">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-[var(--color-border)]">
        <div className="mx-auto max-w-6xl px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push('/diagnostic/neet-11th')}
              className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Diagnostic
            </button>
            <h1 className="text-xl font-bold">Your NEET Class 11 Analysis</h1>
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
            Your Foundation Building Blueprint
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-6">
            Early advantage roadmap for your 2-year NEET journey. Build a strong foundation,
            develop critical thinking, and get ahead in the race.
          </p>
          
          {/* Key Metrics Dashboard */}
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
                {signalBands.advancementDesire || 50}%
              </div>
              <div className="text-sm text-slate-600">Early Advantage</div>
            </div>
          </div>
        </motion.div>

        {/* Foundation Analysis */}
        {class11thInsights?.foundationAnalysis && (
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
                <p className="text-slate-600">Your base for building NEET preparation</p>
              </div>
            </div>
            
            <div className="space-y-6">
              <p className="text-lg text-slate-700">{class11thInsights.foundationAnalysis.tenthBaseStrength}</p>
              <p className="text-slate-700">{class11thInsights.foundationAnalysis.buildingStrategy}</p>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-green-700 mb-3">Foundation Strengths</h4>
                  <ul className="space-y-2">
                    {class11thInsights.foundationAnalysis.foundationStrengths.map((strength, idx) => (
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
                    {class11thInsights.foundationAnalysis.foundationGaps.map((gap, idx) => (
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
        {class11thInsights?.criticalThinking && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white p-8 rounded-3xl shadow-lg border border-[var(--color-border)]"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-r from-[var(--color-mint)] to-[var(--color-electric)] text-white">
                <Brain className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Critical Thinking & Problem Solving</h3>
                <p className="text-slate-600">Your analytical ability and thinking style</p>
              </div>
            </div>
            
            <div className="space-y-6">
              <p className="text-lg text-slate-700">{class11thInsights.criticalThinking.currentAbility}</p>
              <p className="text-slate-700">{class11thInsights.criticalThinking.thinkingStyle}</p>
              
              <div>
                <h4 className="font-semibold mb-3">Development Areas</h4>
                <div className="grid md:grid-cols-2 gap-3">
                  {class11thInsights.criticalThinking.developmentAreas.map((area, idx) => (
                    <div key={idx} className="p-3 rounded-lg bg-blue-50 border border-blue-200">
                      <span className="text-slate-700">{area}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold mb-3">Improvement Strategies</h4>
                <ul className="space-y-2">
                  {class11thInsights.criticalThinking.improvementStrategies.map((strategy, idx) => (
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

        {/* Psychology & Dedication */}
        {class11thInsights?.psychology && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white p-8 rounded-3xl shadow-lg border border-[var(--color-border)]"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-r from-[var(--color-rose)] to-[var(--color-amber)] text-white">
                <Heart className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Psychology, Seriousness & Dedication</h3>
                <p className="text-slate-600">Your mindset and commitment level</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <p className="text-lg text-slate-700">{class11thInsights.psychology.seriousnessAssessment}</p>
              <p className="text-slate-700">{class11thInsights.psychology.dedicationLevel}</p>
              <p className="text-slate-700">{class11thInsights.psychology.motivationAnalysis}</p>
              <p className="text-slate-700">{class11thInsights.psychology.resilienceBuilding}</p>
              <p className="text-slate-700">{class11thInsights.psychology.competitiveness}</p>
            </div>
          </motion.div>
        )}

        {/* Subject Understanding */}
        {class11thInsights?.subjectUnderstanding && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white p-8 rounded-3xl shadow-lg border border-[var(--color-border)]"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-r from-[var(--color-purple)] to-[var(--color-pink)] text-white">
                <Target className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Current Subject Understanding (11th)</h3>
                <p className="text-slate-600">How to simplify and master each subject</p>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-blue-50 border border-blue-200">
                  <h4 className="font-semibold mb-2">Biology</h4>
                  <p className="text-sm text-slate-700">{class11thInsights.subjectUnderstanding.biologyStatus}</p>
                </div>
                <div className="p-4 rounded-xl bg-amber-50 border border-amber-200">
                  <h4 className="font-semibold mb-2">Chemistry</h4>
                  <p className="text-sm text-slate-700">{class11thInsights.subjectUnderstanding.chemistryStatus}</p>
                </div>
                <div className="p-4 rounded-xl bg-green-50 border border-green-200">
                  <h4 className="font-semibold mb-2">Physics</h4>
                  <p className="text-sm text-slate-700">{class11thInsights.subjectUnderstanding.physicsStatus}</p>
                </div>
              </div>
              
              <p className="text-slate-700">{class11thInsights.subjectUnderstanding.overallProgress}</p>
              
              <div>
                <h4 className="font-semibold mb-3">Simplification Strategies</h4>
                <ul className="space-y-2">
                  {class11thInsights.subjectUnderstanding.simplificationStrategies.map((strategy, idx) => (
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

        {/* Smart Study Strategies */}
        {smartStudyStrategy && class11thInsights?.smartStudy && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white p-8 rounded-3xl shadow-lg border border-[var(--color-border)]"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-r from-[var(--color-amber)] to-[var(--color-orange)] text-white">
                <Sparkles className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Smart Study Strategies</h3>
                <p className="text-slate-600">Strategic approaches for maximum efficiency</p>
              </div>
            </div>
            
            <div className="space-y-6">
              <p className="text-lg text-slate-700">{class11thInsights.smartStudy.currentApproach}</p>
              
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
              
              {/* Learning Methods */}
              <div>
                <h4 className="font-semibold mb-4">Subject-Specific Learning Methods</h4>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl bg-blue-50 border border-blue-200">
                    <h5 className="font-semibold mb-2">Biology</h5>
                    <p className="text-sm text-slate-700">{smartStudyStrategy.learningMethods.forBiology}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-amber-50 border border-amber-200">
                    <h5 className="font-semibold mb-2">Chemistry</h5>
                    <p className="text-sm text-slate-700">{smartStudyStrategy.learningMethods.forChemistry}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-green-50 border border-green-200">
                    <h5 className="font-semibold mb-2">Physics</h5>
                    <p className="text-sm text-slate-700">{smartStudyStrategy.learningMethods.forPhysics}</p>
                  </div>
                </div>
              </div>
              
              {/* Revision Plan */}
              <div>
                <h4 className="font-semibold mb-4">Revision Plan</h4>
                <div className="p-4 rounded-xl bg-purple-50 border border-purple-200">
                  <div className="space-y-2 text-sm">
                    <div><strong>Daily:</strong> {smartStudyStrategy.revisionPlan.dailyRevision}</div>
                    <div><strong>Weekly:</strong> {smartStudyStrategy.revisionPlan.weeklyRevision}</div>
                    <div><strong>Monthly:</strong> {smartStudyStrategy.revisionPlan.monthlyRevision}</div>
                  </div>
                </div>
              </div>
              
              {/* Time Optimization */}
              <div>
                <h4 className="font-semibold mb-4">Time Optimization</h4>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <p className="text-slate-700 mb-3">{smartStudyStrategy.timeOptimization.dailySchedule}</p>
                  <p className="text-slate-700 mb-3">{smartStudyStrategy.timeOptimization.weeklyPlan}</p>
                  <div>
                    <strong className="text-slate-900">Efficiency Tips:</strong>
                    <ul className="mt-2 space-y-1">
                      {smartStudyStrategy.timeOptimization.efficiencyTips.map((tip, idx) => (
                        <li key={idx} className="text-sm text-slate-700">• {tip}</li>
                      ))}
                    </ul>
                  </div>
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
            transition={{ delay: 0.7 }}
            className="bg-white p-8 rounded-3xl shadow-lg border border-[var(--color-border)]"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-sky)] text-white">
                <BookOpen className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">📚 Your Personalized Chapter Roadmap</h3>
                <p className="text-slate-600">We've analyzed all NEET 11th chapters to maximize your foundation! 🎯</p>
              </div>
            </div>
            
            <div className="space-y-8">
              {(() => {
                const priorityChapters = chapterAnalyses
                  .filter(ch => ch.priority === 'critical' || ch.priority === 'high')
                  .slice(0, 12);
                const foundationChapters = getFoundationChapters11th(chapterAnalyses).slice(0, 10);
                const quickWins = getQuickWinChapters11th(chapterAnalyses).slice(0, 8);
                const biologyChapters = chapterAnalyses.filter(ch => ch.subject === 'Biology').slice(0, 10);
                const chemistryChapters = chapterAnalyses.filter(ch => ch.subject === 'Chemistry').slice(0, 8);
                const physicsChapters = chapterAnalyses.filter(ch => ch.subject === 'Physics').slice(0, 8);
                
                return (
                  <>
                    {priorityChapters.length > 0 && (
                      <div>
                        <div className="flex items-center gap-2 mb-4">
                          <span className="text-2xl">🔥</span>
                          <h4 className="font-bold text-lg text-slate-900">Focus Chapters - Your Top Priorities!</h4>
                        </div>
                        <p className="text-slate-600 mb-4 text-sm">These chapters will give you the biggest boost in building your NEET foundation. Master these first! 💪</p>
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
                              <div className="p-2 bg-blue-50 rounded-lg border border-blue-100">
                                <p className="text-xs text-blue-700 font-medium">💡 {chapter.simplificationTip}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {foundationChapters.length > 0 && (
                      <div>
                        <div className="flex items-center gap-2 mb-4">
                          <span className="text-2xl">🏗️</span>
                          <h4 className="font-bold text-lg text-slate-900">Foundation Chapters - Build Your Strong Base!</h4>
                        </div>
                        <p className="text-slate-600 mb-4 text-sm">These chapters are the building blocks for your NEET journey. Master these to excel in advanced topics! 🌟</p>
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3">
                          {foundationChapters.map((chapter, idx) => (
                            <div key={idx} className="p-3 rounded-lg bg-blue-50 border border-blue-200 hover:bg-blue-100 transition-colors">
                              <div className="flex items-start justify-between mb-1">
                                <h5 className="font-semibold text-sm text-slate-900">{chapter.chapter}</h5>
                                <span className="text-xs font-bold text-blue-600">{chapter.scoreImpact}m</span>
                              </div>
                              <p className="text-xs text-slate-600 mb-2">{chapter.subject}</p>
                              <div className="flex items-center justify-between text-xs">
                                <span className="text-slate-600">Ready: <strong className={chapter.currentReadiness >= 60 ? 'text-green-600' : 'text-orange-600'}>{chapter.currentReadiness}%</strong></span>
                                <span className="text-blue-600 font-semibold">{chapter.timeRequired}</span>
                              </div>
                              <p className="text-xs text-blue-700 mt-2 italic">💡 {chapter.simplificationTip}</p>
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
                          <p className="text-xs text-slate-600 mb-3">Your biology foundation - build this strong! 🎯</p>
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
                                {chapter.isFoundationChapter && (
                                  <span className="inline-block mt-1 px-1.5 py-0.5 rounded text-xs bg-blue-200 text-blue-800 font-medium">Foundation</span>
                                )}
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
                                {chapter.isFoundationChapter && (
                                  <span className="inline-block mt-1 px-1.5 py-0.5 rounded text-xs bg-amber-200 text-amber-800 font-medium">Foundation</span>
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
                                {chapter.isFoundationChapter && (
                                  <span className="inline-block mt-1 px-1.5 py-0.5 rounded text-xs bg-green-200 text-green-800 font-medium">Foundation</span>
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
                        <p className="text-slate-600 mb-4 text-sm">These chapters are easier to master and will boost your confidence quickly! Perfect for building momentum! 🎉</p>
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

        {/* Getting Ahead Early */}
        {class11thInsights?.earlyAdvantage && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="bg-white p-8 rounded-3xl shadow-lg border border-[var(--color-border)]"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-r from-[var(--color-mint)] to-[var(--color-rose)] text-white">
                <TrendingUp className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Getting Ahead Early</h3>
                <p className="text-slate-600">How to build competitive advantage</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <p className="text-lg text-slate-700">{class11thInsights.earlyAdvantage.currentPosition}</p>
              <p className="text-slate-700">{class11thInsights.earlyAdvantage.advancementPlan}</p>
              <p className="text-slate-700">{class11thInsights.earlyAdvantage.earlyPreparationBenefits}</p>
              <p className="text-slate-700">{class11thInsights.earlyAdvantage.competitiveEdge}</p>
              <p className="text-slate-700">{class11thInsights.earlyAdvantage.roadmap}</p>
            </div>
          </motion.div>
        )}

        {/* Charts Section */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Radar Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0 }}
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
            transition={{ delay: 1.1 }}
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

        {/* CTA Section - Analytics & Simulation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="grid md:grid-cols-2 gap-6 mt-8"
        >
          {/* Deep Dive Analytics */}
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-200 hover:shadow-xl transition-all">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-teal-100 rounded-lg text-teal-600">
                <Target className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-800">Deep Dive Analytics</h3>
                <p className="text-sm text-slate-600">Detailed breakdown of your preparation profile</p>
              </div>
            </div>
            <p className="text-slate-700 mb-6">
              Get a comprehensive analysis of your foundation strength, critical thinking, and study habits with actionable insights.
            </p>
            <button
              onClick={() => router.push("/diagnostic/neet-11th/analytics")}
              className="w-full px-6 py-3 bg-teal-600 text-white rounded-xl font-semibold hover:bg-teal-700 transition-all flex items-center justify-center gap-2"
            >
              <Target className="h-5 w-5" />
              View Analytics
            </button>
          </div>

          {/* Future Simulation */}
          <div className="bg-gradient-to-br from-teal-600 to-teal-700 rounded-2xl p-8 shadow-lg text-white">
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
              onClick={() => router.push("/diagnostic/neet-11th/simulation-personalized")}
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

