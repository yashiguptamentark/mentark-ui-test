"use client";

import { useEffect, useState, useCallback } from "react";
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
} from "lucide-react";
import html2canvas from "html2canvas";
import { FinalSignals } from "@/lib/types/signals";
import { AIInsights } from "@/lib/utils/aiLanguageLayer";
import { RankPrediction } from "@/lib/utils/rankPredictor";
import { analyzeTrends, TrendAnalysis } from "@/lib/utils/historical-tracking";
import { calculateJEESubjectScores } from "@/lib/utils/subjectScoreCalculator";
import { FileText } from "lucide-react";
import { analyzeJEERepeaterChapters, getTopPriorityJEERepeaterChapters, getQuickWinJEERepeaterChapters, JEEChapterAnalysis } from "@/lib/utils/jeeRepeaterChapterAnalysis";

export default function JEERepeaterResultsPage() {
  const router = useRouter();
  const [signals, setSignals] = useState<FinalSignals | null>(null);
  const [aiInsights, setAiInsights] = useState<AIInsights | null>(null);
  const [rankPrediction, setRankPrediction] = useState<RankPrediction | null>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  const [isLoadingStimulation, setIsLoadingStimulation] = useState(false);
  const [stimulationData, setStimulationData] = useState<any>(null);
  const [trends, setTrends] = useState<TrendAnalysis | null>(null);
  const [chapterAnalyses, setChapterAnalyses] = useState<JEEChapterAnalysis[]>([]);
  const [studentName, setStudentName] = useState<string | null>(null);
  const [branch, setBranch] = useState<string | null>(null);
  const [studentYear, setStudentYear] = useState<number | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [radarData, setRadarData] = useState([
    { module: "Academic Strength", score: 0 },
    { module: "Cognitive Power", score: 0 },
    { module: "Exam Mindset", score: 0 },
    { module: "Study Habits", score: 0 },
    { module: "Performance Potential", score: 0 },
  ]);
  const [subjectBars, setSubjectBars] = useState([
    { subject: "Mathematics", value: 0, color: "var(--color-electric)" },
    { subject: "Physics", value: 0, color: "var(--color-amber)" },
    { subject: "Chemistry", value: 0, color: "var(--color-mint)" },
  ]);

  const handleOpenStimulationRoadmap = useCallback(async () => {
    if (!signals) return;

    setIsLoadingStimulation(true);
    try {
      // Check if we already have stimulation data
      const stored = sessionStorage.getItem("jee-repeater-stimulation-data");
      if (stored) {
        router.push("/diagnostic/jee-repeater/stimulation");
        return;
      }

      // Fetch from API
      const storedResponses = sessionStorage.getItem('jee-repeater-diagnostic-responses') || '{}';
      const responses = JSON.parse(storedResponses);
      
      const response = await fetch('/api/diagnostics/jee-repeater/stimulation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id: userId || 'anonymous',
          finalSignals: signals,
          responses
        })
      });

      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          sessionStorage.setItem("jee-repeater-stimulation-data", JSON.stringify(data.data));
          setStimulationData(data.data);
          router.push("/diagnostic/jee-repeater/stimulation");
        } else {
          console.error('Stimulation generation failed:', data.error);
          alert('Failed to generate stimulation roadmap. Please try again.');
        }
      } else {
        throw new Error('API request failed');
      }
    } catch (e) {
      console.error("Failed to prepare stimulation roadmap:", e);
      alert('Failed to generate stimulation roadmap. Please try again.');
    } finally {
      setIsLoadingStimulation(false);
    }
  }, [router, signals, userId]);

  useEffect(() => {
    const storedSignals = sessionStorage.getItem('jee-repeater-diagnostic-signals');
    const storedAiInsights = sessionStorage.getItem('jee-repeater-ai-insights');
    const storedRankPrediction = sessionStorage.getItem('jee-repeater-rank-prediction');
    
    if (storedSignals) {
      try {
        const parsedSignals = JSON.parse(storedSignals) as FinalSignals;
        setSignals(parsedSignals);

        // Update chart data from signal bands
        setRadarData([
          { module: "Academic Strength", score: parsedSignals.signalBands.academic },
          { module: "Cognitive Power", score: parsedSignals.signalBands.cognitive },
          { module: "Exam Mindset", score: parsedSignals.signalBands.mindset },
          { module: "Study Habits", score: parsedSignals.signalBands.habits },
          { module: "Performance Potential", score: parsedSignals.signalBands.rank },
        ]);

        // Calculate subject-specific scores
        const subjectScores = calculateJEESubjectScores(parsedSignals);
        setSubjectBars([
          { subject: "Mathematics", value: Math.round(subjectScores.Mathematics), color: "var(--color-electric)" },
          { subject: "Physics", value: Math.round(subjectScores.Physics), color: "var(--color-amber)" },
          { subject: "Chemistry", value: Math.round(subjectScores.Chemistry), color: "var(--color-mint)" },
        ]);

        if (storedAiInsights) {
          const parsedAiInsights = JSON.parse(storedAiInsights) as AIInsights;
          setAiInsights(parsedAiInsights);
        }

        if (storedRankPrediction) {
          const parsedRankPrediction = JSON.parse(storedRankPrediction) as RankPrediction;
          setRankPrediction(parsedRankPrediction);
        }
        
        // Analyze chapters
        const chapters = analyzeJEERepeaterChapters(parsedSignals);
        setChapterAnalyses(chapters);
        
        // Load historical trends if available
        const trendData = analyzeTrends();
        setTrends(trendData);
      } catch (error) {
        console.error('Failed to parse diagnostic data:', error);
        router.push('/diagnostic/jee-repeater');
      }
    } else {
      router.push('/diagnostic/jee-repeater');
    }

    // Fetch student data for PDF header
    const fetchStudentData = async () => {
      const storedUserId = sessionStorage.getItem('career-simulation-user-id') || 
                          sessionStorage.getItem('jee-diagnostic-user-id') ||
                          sessionStorage.getItem('user-id');
      
      if (storedUserId) {
        setUserId(storedUserId);
        
        try {
          const profileResponse = await fetch(`/api/profile/get?user_id=${storedUserId}`);
          if (profileResponse.ok) {
            const profileData = await profileResponse.json();
            setStudentName(profileData.full_name || null);
          }

          const contextResponse = await fetch(`/api/context/get?user_id=${storedUserId}`);
          if (contextResponse.ok) {
            const contextData = await contextResponse.json();
            setBranch(contextData.stream || 'Science');
            setStudentYear(contextData.year || contextData.class || null);
          } else {
            setBranch('Science');
            setStudentYear(12);
          }
        } catch (err) {
          console.error('Failed to fetch student data:', err);
          setBranch('Science');
          setStudentYear(12);
        }
      } else {
        setBranch('Science');
        setStudentYear(12);
      }
    };

    fetchStudentData();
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
      link.download = 'mentark-jee-repeater-results.png';
      link.href = canvas.toDataURL();
      link.click();
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setIsExporting(false);
    }
  };


  const handleShare = async () => {
    setIsSharing(true);
    try {
      const url = window.location.href;
      const title = 'My JEE Repeater Diagnostic Results - Mentark Analytics';
      const text = rankPrediction 
        ? `Check out my JEE repeater diagnostic results! Predicted Rank: ${rankPrediction.predictedRankRange}`
        : 'Check out my JEE repeater diagnostic results from Mentark Analytics!';

      // Try Web Share API first (works on mobile and some desktop browsers)
      if (navigator.share) {
        try {
          await navigator.share({
            title,
            text,
            url,
          });
          return;
        } catch (err) {
          // User cancelled or error occurred, fall through to clipboard
          if ((err as Error).name !== 'AbortError') {
            console.error('Share failed:', err);
          }
        }
      }

      // Fallback to clipboard
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(`${title}\n${text}\n${url}`);
        // Show a simple notification
        alert('Link copied to clipboard!');
      } else {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = `${title}\n${text}\n${url}`;
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        alert('Link copied to clipboard!');
      }
    } catch (error) {
      console.error('Share failed:', error);
      alert('Failed to share. Please copy the URL manually.');
    } finally {
      setIsSharing(false);
    }
  };

  if (!signals) {
    return (
      <div className="min-h-screen bg-[var(--color-background)] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold mb-2">Loading your results...</h2>
          <p className="text-slate-600">Please wait while we prepare your personalized comeback analysis.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--color-background)]">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-[var(--color-border)] no-print">
        <div className="mx-auto max-w-6xl px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push('/diagnostic/jee-repeater')}
              className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Diagnostic
            </button>
            <h1 className="text-xl font-bold">Your JEE Repeater Analysis</h1>
            <div className="flex gap-2">
              <button
                onClick={handleOpenStimulationRoadmap}
                className="flex items-center gap-2 px-4 py-2 bg-[var(--color-electric)] text-white rounded-lg hover:bg-[var(--color-electric)]/90 transition"
              >
                <Sparkles className="h-4 w-4" />
                View Roadmap
              </button>
              <button
                onClick={() => {
                  if (!userId) {
                    alert('User ID not found. Please refresh the page.');
                    return;
                  }
                  const url = `/api/export-report?studentId=${userId}&pageType=diagnostic&examType=jee-repeater`;
                  window.open(url, '_blank');
                }}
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
              <button
                onClick={handleShare}
                disabled={isSharing}
                className="flex items-center gap-2 px-4 py-2 bg-[var(--color-orange)] text-white rounded-lg hover:bg-[var(--color-orange)]/90 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSharing ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Share2 className="h-4 w-4" />
                )}
                Share
              </button>
            </div>
          </div>
        </div>
      </div>

      <div id="results-content" className="mx-auto max-w-6xl px-4 py-8 space-y-8">
        {/* Print-only Student Header */}
        <div className="print-only mb-6 pb-4 border-b">
          <h1 className="text-2xl font-bold mb-2">Mentark Diagnostics</h1>
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div><strong>Student Name:</strong> {studentName || 'N/A'}</div>
            <div><strong>Branch:</strong> {branch || 'N/A'}</div>
            <div><strong>Year:</strong> {studentYear || 'N/A'}</div>
          </div>
        </div>
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-8"
        >
          <h1 className="text-4xl font-bold mb-4">Your Mentark JEE Repeater Blueprint</h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Based on your responses, here&apos;s your personalized comeback analysis: gap-filling priorities,
            recovery scores, rebound predictions, and your personalized comeback roadmap.
          </p>
          <div className="mt-6 flex items-center justify-center">
            <button
              onClick={() => router.push('/possibility/jee-repeater')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-sky)] text-white shadow-lg hover:shadow-xl transition"
            >
              <Compass className="h-5 w-5" />
              Explore Possible Paths
            </button>
          </div>
          <div className="mt-2 text-xs text-slate-500 italic">
            Not a recommendation. Just a calm map of what exists.
          </div>
        </motion.div>

        {/* Charts Section */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Radar Chart */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white p-6 rounded-3xl shadow-lg border border-[var(--color-border)]"
          >
            <div className="mb-4 flex items-center gap-2">
              <div className="p-2 rounded-xl bg-gradient-to-r from-[var(--color-orange)] to-[var(--color-rose)] text-white">
                <TrendingUp className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold">Recovery DNA Radar</h3>
            </div>
            <div className="h-64 w-full min-h-[256px]">
              <ResponsiveContainer width="100%" height={256} minHeight={256}>
                <RadarChart data={radarData}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="module" tick={{ fill: "#0f172a", fontSize: 12 }} />
                  <Radar
                    name="Score"
                    dataKey="score"
                    stroke="var(--color-orange)"
                    fill="var(--color-orange)"
                    fillOpacity={0.25}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Subject Bar Chart */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white p-6 rounded-3xl shadow-lg border border-[var(--color-border)]"
          >
            <div className="mb-4 flex items-center gap-2">
              <div className="p-2 rounded-xl bg-gradient-to-r from-[var(--color-amber)] to-[var(--color-orange)] text-white">
                <BookOpen className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold">Subject Recovery Status</h3>
            </div>
            <div className="h-64 w-full min-h-[256px]">
              <ResponsiveContainer width="100%" height={256} minHeight={256}>
                <BarChart data={subjectBars} barSize={24} margin={{ left: -18, right: 8 }}>
                  <XAxis dataKey="subject" tick={{ fill: "#0f172a", fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis hide domain={[0, 100]} />
                  <Tooltip
                    cursor={{ fill: "rgba(0,0,0,0.04)" }}
                    contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0" }}
                  />
                  <Bar dataKey="value" radius={[6, 6, 6, 6]} fill="var(--color-orange)">
                    {subjectBars.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>

        {/* Analysis Sections - Same structure as JEE results but with repeater context */}
        <div className="space-y-6">
          {/* Academic Mastery Profile */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white p-8 rounded-3xl shadow-lg border border-[var(--color-border)]"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-sky)] text-white">
                <BookOpen className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Academic Repair Status</h3>
                <p className="text-slate-600">Math/Physics/Chemistry recovery + gap analysis</p>
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {signals && (() => {
                const subjectScores = calculateJEESubjectScores(signals);
                return (
                  <>
                    <div className="text-center p-4 rounded-xl bg-slate-50">
                      <div className="text-3xl font-bold text-[var(--color-electric)] mb-2">
                        {Math.round(subjectScores.Mathematics)}%
                      </div>
                      <div className="text-sm font-medium">Mathematics Recovery</div>
                    </div>
                    <div className="text-center p-4 rounded-xl bg-slate-50">
                      <div className="text-3xl font-bold text-[var(--color-amber)] mb-2">
                        {Math.round(subjectScores.Physics)}%
                      </div>
                      <div className="text-sm font-medium">Physics Recovery</div>
                    </div>
                    <div className="text-center p-4 rounded-xl bg-slate-50">
                      <div className="text-3xl font-bold text-[var(--color-mint)] mb-2">
                        {Math.round(subjectScores.Chemistry)}%
                      </div>
                      <div className="text-sm font-medium">Chemistry Recovery</div>
                    </div>
                  </>
                );
              })()}
            </div>
            {signals?.conflictFlags.hasConflicts && (
              <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-orange-50 to-rose-50 border border-orange-200">
                <div className="flex items-center gap-2 text-orange-800 font-medium mb-2">
                  <Target className="h-4 w-4" />
                  Conflicts Detected: {signals.conflictFlags.conflicts.length}
                </div>
                <p className="text-orange-700 text-sm">
                  {signals.conflictFlags.conflicts[0]?.description || 'Some conflicting signals detected'}
                </p>
              </div>
            )}
          </motion.div>

          {/* Cognitive Brain Type */}
          {aiInsights?.cognitiveInsights ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white p-8 rounded-3xl shadow-lg border border-[var(--color-border)]"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-gradient-to-r from-[var(--color-mint)] to-[var(--color-electric)] text-white">
                  <Brain className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">{aiInsights.cognitiveInsights.profile}</h3>
                  <p className="text-slate-600">Your cognitive learning profile</p>
                </div>
              </div>
              <p className="text-lg mb-6">{aiInsights.cognitiveInsights.description}</p>
              <div className="mt-6">
                <h4 className="font-semibold text-blue-700 mb-3">Learning Recommendations</h4>
                <div className="grid md:grid-cols-2 gap-3">
                  {aiInsights.cognitiveInsights.learningRecommendations.map((rec, index) => (
                    <div key={index} className="flex items-start gap-2 p-3 rounded-lg bg-blue-50 text-blue-800 text-sm">
                      <Brain className="h-4 w-4 mt-0.5 flex-shrink-0" />
                      {rec}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white p-8 rounded-3xl shadow-lg border border-[var(--color-border)]"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-gradient-to-r from-[var(--color-mint)] to-[var(--color-electric)] text-white">
                  <Brain className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Cognitive Profile</h3>
                  <p className="text-slate-600">Your cognitive learning profile</p>
                </div>
              </div>
              <p className="text-lg mb-6 text-slate-600">
                Your cognitive strength score is {signals?.signalBands.cognitive || 0}%. 
                This indicates your ability to process complex concepts, retain information, and apply logical reasoning.
              </p>
            </motion.div>
          )}

          {/* Exam Temperament */}
          {aiInsights?.mindsetInsights ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-white p-8 rounded-3xl shadow-lg border border-[var(--color-border)]"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-gradient-to-r from-[var(--color-rose)] to-[var(--color-amber)] text-white">
                  <Heart className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">{aiInsights.mindsetInsights.profile}</h3>
                  <p className="text-slate-600">Your exam stress profile</p>
                </div>
              </div>
              <p className="text-lg mb-6">{aiInsights.mindsetInsights.description}</p>
              <div className="mb-6 p-4 rounded-xl bg-slate-50">
                <p className="text-sm text-slate-700">{aiInsights.mindsetInsights.stressAnalysis}</p>
              </div>
              <div>
                <h4 className="font-semibold text-purple-700 mb-3">Mindset Recommendations</h4>
                <div className="grid md:grid-cols-2 gap-3">
                  {aiInsights.mindsetInsights.recommendations.map((rec, index) => (
                    <div key={index} className="flex items-start gap-2 p-3 rounded-lg bg-purple-50 text-purple-800 text-sm">
                      <Heart className="h-4 w-4 mt-0.5 flex-shrink-0" />
                      {rec}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-white p-8 rounded-3xl shadow-lg border border-[var(--color-border)]"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-gradient-to-r from-[var(--color-rose)] to-[var(--color-amber)] text-white">
                  <Heart className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Exam Mindset</h3>
                  <p className="text-slate-600">Your exam stress profile</p>
                </div>
              </div>
              <p className="text-lg mb-6 text-slate-600">
                Your mindset score is {signals?.signalBands.mindset || 0}%. 
                This reflects how well you handle exam pressure, time constraints, and stress during competitive exams.
              </p>
            </motion.div>
          )}

          {/* Study Habit Persona */}
          {aiInsights?.habitInsights ? (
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
                  <h3 className="text-2xl font-bold">{aiInsights.habitInsights.profile}</h3>
                  <p className="text-slate-600">Your study routine analysis</p>
                </div>
              </div>
              <p className="text-lg mb-6">{aiInsights.habitInsights.description}</p>
              <div>
                <h4 className="font-semibold text-indigo-700 mb-3">Habit Recommendations</h4>
                <div className="grid md:grid-cols-2 gap-3">
                  {aiInsights.habitInsights.recommendations.map((rec, index) => (
                    <div key={index} className="flex items-start gap-2 p-3 rounded-lg bg-indigo-50 text-indigo-800 text-sm">
                      <Sparkles className="h-4 w-4 mt-0.5 flex-shrink-0" />
                      {rec}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : (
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
                  <h3 className="text-2xl font-bold">Study Habits</h3>
                  <p className="text-slate-600">Your study routine analysis</p>
                </div>
              </div>
              <p className="text-lg mb-6 text-slate-600">
                Your study habits score is {signals?.signalBands.habits || 0}%. 
                This measures the effectiveness of your current study routine, consistency, and time management.
              </p>
            </motion.div>
          )}

          {/* Rank Rebound Prediction */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="bg-gradient-to-r from-[var(--color-orange)] to-[var(--color-rose)] p-8 rounded-3xl text-white shadow-lg"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-white/20 text-white">
                <Award className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Rank Rebound Prediction</h3>
                <p className="text-white/80">Based on your comeback trajectory</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="bg-white/10 p-6 rounded-xl backdrop-blur-sm">
                  <div className="text-4xl font-bold mb-2">{rankPrediction?.estimatedScore || 0}</div>
                  <div className="text-white/80">Estimated Score ({rankPrediction?.scoreRangeLow || 0}-{rankPrediction?.scoreRangeHigh || 0})</div>
                </div>
                <div className="bg-white/10 p-6 rounded-xl backdrop-blur-sm">
                  <div className="text-2xl font-bold mb-2">{rankPrediction?.predictedRankRange || 'N/A'}</div>
                  <div className="text-white/80">Predicted Rank Range</div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="bg-white/10 p-6 rounded-xl backdrop-blur-sm">
                  <div className="text-2xl font-bold mb-2">{rankPrediction?.stabilityIndex || 0}%</div>
                  <div className="text-white/80">Score Stability</div>
                </div>
                <div className="bg-white/10 p-6 rounded-xl backdrop-blur-sm">
                  <div className="text-2xl font-bold mb-2">{rankPrediction?.improvementPotential || 0}%</div>
                  <div className="text-white/80">Rebound Potential</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Chapter-Based Analysis */}
          {chapterAnalyses && chapterAnalyses.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75 }}
              className="bg-white p-8 rounded-3xl shadow-lg border border-[var(--color-border)]"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-sky)] text-white">
                  <BookOpen className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">📚 Your Comeback Chapter Roadmap</h3>
                  <p className="text-slate-600">We've analyzed all JEE chapters to help you make the strongest comeback! 🎯</p>
                </div>
              </div>
              
              <div className="space-y-8">
                {(() => {
                  const priorityChapters = chapterAnalyses
                    .filter(ch => ch.priority === 'critical' || ch.priority === 'high')
                    .slice(0, 12);
                  const quickWins = getQuickWinJEERepeaterChapters(chapterAnalyses).slice(0, 8);
                  const mathChapters = chapterAnalyses.filter(ch => ch.subject === 'Mathematics').slice(0, 8);
                  const physicsChapters = chapterAnalyses.filter(ch => ch.subject === 'Physics').slice(0, 8);
                  const chemistryChapters = chapterAnalyses.filter(ch => ch.subject === 'Chemistry').slice(0, 8);
                  
                  return (
                    <>
                      {priorityChapters.length > 0 && (
                        <div>
                          <div className="flex items-center gap-2 mb-4">
                            <span className="text-2xl">🔥</span>
                            <h4 className="font-bold text-lg text-slate-900">Focus Chapters - Your Top Priorities for Comeback!</h4>
                          </div>
                          <p className="text-slate-600 mb-4 text-sm">These chapters will give you the biggest boost in your comeback journey. Master these first! 💪</p>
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
                                    <div className="text-xs text-slate-500 mb-1">JEE Impact</div>
                                    <div className="text-sm font-bold text-blue-600">{chapter.scoreImpact} marks</div>
                                  </div>
                                  <div className="text-center">
                                    <div className="text-xs text-slate-500 mb-1">Time</div>
                                    <div className="text-sm font-bold text-purple-600">{chapter.timeRequired}</div>
                                  </div>
                                </div>
                                <p className="text-sm text-slate-700 mb-2 leading-relaxed">{chapter.strategy}</p>
                                <div className="p-2 bg-orange-50 rounded-lg border border-orange-100">
                                  <p className="text-xs text-orange-700 font-medium">💪 Comeback Tip: You have experience now - use it to master this faster!</p>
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
                            <p className="text-xs text-slate-600 mb-3">Your math comeback chapters - rebuild these strong! 🎯</p>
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
                            <p className="text-xs text-slate-600 mb-3">Master these physics concepts for your comeback! 🚀</p>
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
                            <p className="text-xs text-slate-600 mb-3">Rebuild your chemistry strength step by step! ⚗️</p>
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
                          <p className="text-slate-600 mb-4 text-sm">These chapters are easier to master and will boost your confidence quickly! Perfect for building comeback momentum! 🎉</p>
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

          {/* Improvement Roadmap - Repeater Version */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="bg-white p-8 rounded-3xl shadow-lg border border-[var(--color-border)]"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-r from-[var(--color-orange)] to-[var(--color-rose)] text-white">
                <Clock className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Comeback Roadmap</h3>
                <p className="text-slate-600">Your personalized gap-filling and recovery plan</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="font-semibold text-orange-700 mb-3 flex items-center gap-2">
                  <Target className="h-4 w-4" />
                  Immediate Actions (Next 7 days)
                </h4>
                <div className="grid md:grid-cols-2 gap-3">
                  {aiInsights?.improvementRoadmap?.immediateActions && aiInsights.improvementRoadmap.immediateActions.length > 0 ? (
                    aiInsights.improvementRoadmap.immediateActions.map((action, index) => (
                      <div key={index} className="flex items-start gap-2 p-3 rounded-lg bg-orange-50 text-orange-800 text-sm">
                        <CheckCircle2 className="h-4 w-4 mt-0.5 flex-shrink-0" />
                        {action}
                      </div>
                    ))
                  ) : (
                    <div className="col-span-2 p-4 rounded-lg bg-orange-50 text-orange-800 text-sm">
                      <p>• Identify and focus on weak topics using targeted practice sessions</p>
                      <p>• Incorporate daily revision of key concepts</p>
                      <p>• Schedule weekly mock exams to track progress</p>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-blue-700 mb-3">Weekly Plan</h4>
                <div className="grid md:grid-cols-2 gap-3">
                  {aiInsights?.improvementRoadmap?.weeklyPlan && aiInsights.improvementRoadmap.weeklyPlan.length > 0 ? (
                    aiInsights.improvementRoadmap.weeklyPlan.map((plan, index) => (
                      <div key={index} className="flex items-start gap-2 p-3 rounded-lg bg-blue-50 text-blue-800 text-sm">
                        <Clock className="h-4 w-4 mt-0.5 flex-shrink-0" />
                        {plan}
                      </div>
                    ))
                  ) : (
                    <div className="col-span-2 p-4 rounded-lg bg-blue-50 text-blue-800 text-sm">
                      <p>• Allocate specific days for each subject to ensure comprehensive coverage</p>
                      <p>• Review previous mock exam results to identify patterns in errors</p>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-green-700 mb-3">Monthly Milestones</h4>
                <div className="grid md:grid-cols-2 gap-3">
                  {aiInsights?.improvementRoadmap?.monthlyMilestones && aiInsights.improvementRoadmap.monthlyMilestones.length > 0 ? (
                    aiInsights.improvementRoadmap.monthlyMilestones.map((milestone, index) => (
                      <div key={index} className="flex items-start gap-2 p-3 rounded-lg bg-green-50 text-green-800 text-sm">
                        <Award className="h-4 w-4 mt-0.5 flex-shrink-0" />
                        {milestone}
                      </div>
                    ))
                  ) : (
                    <div className="col-span-2 p-4 rounded-lg bg-green-50 text-green-800 text-sm">
                      <p>• Achieve a 10% improvement in mock test scores</p>
                      <p>• Complete revision of the entire syllabus with emphasis on weak areas</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-8 p-6 rounded-xl bg-gradient-to-r from-orange-50 to-rose-50 border border-orange-200">
                <h4 className="font-semibold text-orange-800 mb-3">Overall Timeline</h4>
                <p className="text-orange-700">
                  {aiInsights?.improvementRoadmap?.timeline || 
                    'A structured plan over the next three months to enhance preparedness and confidence for the JEE.'}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Academic Insights */}
          {aiInsights?.academicInsights ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="bg-white p-8 rounded-3xl shadow-lg border border-[var(--color-border)]"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-gradient-to-r from-red-500 to-orange-500 text-white">
                  <Target className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Academic Insights</h3>
                  <p className="text-slate-600">Strengths, weaknesses, and recommendations</p>
                </div>
              </div>
              <p className="text-lg mb-6">{aiInsights.academicInsights.summary}</p>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-green-700 mb-3 flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4" />
                    Strengths
                  </h4>
                  <ul className="space-y-2">
                    {aiInsights.academicInsights.strengths.map((strength, index) => (
                      <li key={index} className="flex items-center gap-2 text-sm">
                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                        {strength}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-orange-700 mb-3 flex items-center gap-2">
                    <Target className="h-4 w-4" />
                    Areas to Improve
                  </h4>
                  <ul className="space-y-2">
                    {aiInsights.academicInsights.weaknesses.map((weakness, index) => (
                      <li key={index} className="flex items-center gap-2 text-sm">
                        <div className="w-1.5 h-1.5 bg-orange-500 rounded-full" />
                        {weakness}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="mt-6">
                <h4 className="font-semibold text-blue-700 mb-3">Recommendations</h4>
                <div className="grid md:grid-cols-2 gap-3">
                  {aiInsights.academicInsights.recommendations.map((rec, index) => (
                    <div key={index} className="flex items-start gap-2 p-3 rounded-lg bg-blue-50 text-blue-800 text-sm">
                      <BookOpen className="h-4 w-4 mt-0.5 flex-shrink-0" />
                      {rec}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : null}

          {/* Conflict Explanations */}
          {signals?.conflictFlags.hasConflicts && aiInsights?.conflictExplanations && aiInsights.conflictExplanations.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0 }}
              className="bg-white p-8 rounded-3xl shadow-lg border border-[var(--color-border)]"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-gradient-to-r from-yellow-500 to-orange-500 text-white">
                  <Target className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Conflict Analysis</h3>
                  <p className="text-slate-600">Conflicting signals explained</p>
                </div>
              </div>
              <div className="space-y-4">
                {aiInsights.conflictExplanations.map((conflict, index) => (
                  <div key={index} className="p-4 rounded-lg bg-yellow-50 border border-yellow-200">
                    <h4 className="font-semibold text-yellow-800 mb-2">{conflict.conflict}</h4>
                    <p className="text-sm text-yellow-700 mb-3">{conflict.explanation}</p>
                    {conflict.actionItems.length > 0 && (
                      <div>
                        <h5 className="font-medium text-yellow-800 mb-2">Action Items:</h5>
                        <ul className="space-y-1">
                          {conflict.actionItems.map((action, idx) => (
                            <li key={idx} className="text-sm text-yellow-700 flex items-center gap-2">
                              <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full" />
                              {action}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Historical Trend Analysis */}
          {trends && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
              className="bg-white p-8 rounded-3xl shadow-lg border border-[var(--color-border)]"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 text-white">
                  <TrendingUp className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Historical Trend Analysis</h3>
                  <p className="text-slate-600">Your progress over {trends.timeline.testsCompleted} diagnostic{trends.timeline.testsCompleted > 1 ? 's' : ''}</p>
                </div>
              </div>
              <div className="mb-6 p-6 rounded-xl bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200">
                <div className="grid md:grid-cols-4 gap-4 text-center">
                  <div>
                    <div className="text-sm text-slate-600 mb-1">First Score</div>
                    <div className="text-2xl font-bold text-blue-600">{trends.scoreProgression.firstScore}%</div>
                  </div>
                  <div>
                    <div className="text-sm text-slate-600 mb-1">Latest Score</div>
                    <div className="text-2xl font-bold text-purple-600">{trends.scoreProgression.latestScore}%</div>
                  </div>
                  <div>
                    <div className="text-sm text-slate-600 mb-1">Improvement</div>
                    <div className={`text-2xl font-bold ${trends.scoreProgression.improvement >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {trends.scoreProgression.improvement >= 0 ? '+' : ''}{trends.scoreProgression.improvement.toFixed(1)}%
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-slate-600 mb-1">Trend</div>
                    <div className={`text-lg font-bold ${
                      trends.scoreProgression.trend === 'improving' ? 'text-green-600' :
                      trends.scoreProgression.trend === 'declining' ? 'text-red-600' :
                      'text-yellow-600'
                    }`}>
                      {trends.scoreProgression.trend.charAt(0).toUpperCase() + trends.scoreProgression.trend.slice(1)}
                    </div>
                  </div>
                </div>
              </div>
              {trends.subjectImprovements && Object.keys(trends.subjectImprovements).length > 0 && (
                <div className="mb-6">
                  <h4 className="font-semibold text-lg mb-3">Subject Improvements</h4>
                  <div className="grid md:grid-cols-3 gap-4">
                    {Object.entries(trends.subjectImprovements).map(([subject, data]) => (
                      <div key={subject} className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                        <div className="font-medium capitalize mb-2">{subject}</div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-slate-600">{data.first}% → {data.latest}%</span>
                          <span className={`font-bold ${data.improvement >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {data.improvement >= 0 ? '+' : ''}{data.improvement.toFixed(1)}%
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {trends.insights && trends.insights.length > 0 && (
                <div className="p-4 rounded-xl bg-gradient-to-r from-slate-50 to-slate-100 border border-slate-200">
                  <h4 className="font-semibold text-slate-800 mb-3">Key Insights</h4>
                  <div className="space-y-2">
                    {trends.insights.map((insight, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                        <Sparkles className="h-4 w-4 mt-0.5 flex-shrink-0 text-[var(--color-electric)]" />
                        {insight}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

