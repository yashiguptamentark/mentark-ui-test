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
  Share2,
  BookOpen,
  Brain,
  Heart,
  Sparkles,
  TrendingUp,
  CheckCircle2,
  Target,
  Award,
  Compass,
} from "lucide-react";
import html2canvas from "html2canvas";
import { FinalSignals } from "@/lib/types/signals";
import { AIInsights } from "@/lib/utils/aiLanguageLayer";
import { RankPrediction } from "@/lib/utils/rankPredictor";
import { analyzeTrends, TrendAnalysis } from "@/lib/utils/historical-tracking";
import { calculateNEETSubjectScores } from "@/lib/utils/subjectScoreCalculator";
import { FileText, Clock } from "lucide-react";
import { analyzeRepeaterChapters, getTopPriorityChapters, getQuickWinChapters, ChapterAnalysis } from "@/lib/utils/neetRepeaterChapterAnalysis";

export default function NEETRepeaterResultsPage() {
  const router = useRouter();
  const [signals, setSignals] = useState<FinalSignals | null>(null);
  const [aiInsights, setAiInsights] = useState<AIInsights | null>(null);
  const [rankPrediction, setRankPrediction] = useState<RankPrediction | null>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  const [trends, setTrends] = useState<TrendAnalysis | null>(null);
  const [chapterAnalyses, setChapterAnalyses] = useState<ChapterAnalysis[]>([]);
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
    { subject: "Biology", value: 0, color: "var(--color-electric)" },
    { subject: "Chemistry", value: 0, color: "var(--color-amber)" },
    { subject: "Physics", value: 0, color: "var(--color-mint)" },
  ]);

  useEffect(() => {
    const storedSignals = sessionStorage.getItem('neet-repeater-diagnostic-signals');
    const storedAiInsights = sessionStorage.getItem('neet-repeater-ai-insights');
    const storedRankPrediction = sessionStorage.getItem('neet-repeater-rank-prediction');
    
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
        const subjectScores = calculateNEETSubjectScores(parsedSignals);
        setSubjectBars([
          { subject: "Biology", value: Math.round(subjectScores.Biology), color: "var(--color-electric)" },
          { subject: "Chemistry", value: Math.round(subjectScores.Chemistry), color: "var(--color-amber)" },
          { subject: "Physics", value: Math.round(subjectScores.Physics), color: "var(--color-mint)" },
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
        const chapters = analyzeRepeaterChapters(parsedSignals);
        setChapterAnalyses(chapters);
        
        // Load historical trends if available
        const trendData = analyzeTrends();
        setTrends(trendData);
      } catch (error) {
        console.error('Failed to parse diagnostic data:', error);
        router.push('/diagnostic/neet-repeater');
      }
    } else {
      router.push('/diagnostic/neet-repeater');
    }

    // Fetch student data for PDF header
    const fetchStudentData = async () => {
      const storedUserId = sessionStorage.getItem('career-simulation-user-id') || 
                          sessionStorage.getItem('neet-diagnostic-user-id') ||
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
      link.download = 'mentark-neet-repeater-results.png';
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
      const title = 'My NEET Repeater Diagnostic Results - Mentark Analytics';
      const text = rankPrediction 
        ? `Check out my NEET repeater diagnostic results! Predicted Rank: ${rankPrediction.predictedRankRange}`
        : 'Check out my NEET repeater diagnostic results from Mentark Analytics!';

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
          <p className="text-slate-600">Please wait while we prepare your personalized analysis.</p>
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
              onClick={() => router.push('/diagnostic/neet-repeater')}
              className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Diagnostic
            </button>
            <h1 className="text-xl font-bold">Your NEET Repeater Analysis</h1>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  if (!userId) {
                    alert('User ID not found. Please refresh the page.');
                    return;
                  }
                  const url = `/api/export-report?studentId=${userId}&pageType=diagnostic&examType=neet-repeater`;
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
                className="flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSharing ? (
                  <div className="w-4 h-4 border-2 border-slate-400 border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Share2 className="h-4 w-4" />
                )}
                Share
              </button>
              <button
                onClick={() => router.push('/neet/possibility')}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[var(--color-rose)] to-pink-500 text-white rounded-lg hover:shadow-lg transition-all"
              >
                <Compass className="h-4 w-4" />
                Explore Possible Paths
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
          <h1 className="text-4xl font-bold mb-4">Your Mentark NEET Repeater Comeback Blueprint</h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Based on your responses, here&apos;s your personalized academic profile, cognitive strengths,
            exam temperament, and improvement roadmap.
          </p>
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
              <div className="p-2 rounded-xl bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-sky)] text-white">
                <TrendingUp className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold">Prep DNA Radar</h3>
            </div>
            <div className="h-64 w-full min-h-[256px]">
              <ResponsiveContainer width="100%" height={256} minHeight={256}>
                <RadarChart data={radarData}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="module" tick={{ fill: "#0f172a", fontSize: 12 }} />
                  <Radar
                    name="Score"
                    dataKey="score"
                    stroke="var(--color-electric)"
                    fill="var(--color-electric)"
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
              <h3 className="text-lg font-bold">Subject Strength</h3>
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
                  <Bar dataKey="value" radius={[6, 6, 6, 6]} fill="var(--color-electric)">
                    {subjectBars.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>

        {/* Analysis Sections */}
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
                <h3 className="text-2xl font-bold">Academic Mastery Profile</h3>
                <p className="text-slate-600">Bio/Chem/Phys readiness + 11th–12th gap analysis</p>
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {signals && (() => {
                const subjectScores = calculateNEETSubjectScores(signals);
                return (
                  <>
                    <div className="text-center p-4 rounded-xl bg-slate-50">
                      <div className="text-3xl font-bold text-[var(--color-electric)] mb-2">
                        {Math.round(subjectScores.Biology)}%
                      </div>
                      <div className="text-sm font-medium">Biology Recovery</div>
                    </div>
                    <div className="text-center p-4 rounded-xl bg-slate-50">
                      <div className="text-3xl font-bold text-[var(--color-amber)] mb-2">
                        {Math.round(subjectScores.Chemistry)}%
                      </div>
                      <div className="text-sm font-medium">Chemistry Recovery</div>
                    </div>
                    <div className="text-center p-4 rounded-xl bg-slate-50">
                      <div className="text-3xl font-bold text-[var(--color-mint)] mb-2">
                        {Math.round(subjectScores.Physics)}%
                      </div>
                      <div className="text-sm font-medium">Physics Recovery</div>
                    </div>
                  </>
                );
              })()}
            </div>
            {signals?.conflictFlags.hasConflicts && (
              <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-red-50 to-orange-50 border border-red-200">
                <div className="flex items-center gap-2 text-red-800 font-medium mb-2">
                  <Target className="h-4 w-4" />
                  Conflicts Detected: {signals.conflictFlags.conflicts.length}
                </div>
                <p className="text-red-700 text-sm">
                  {signals.conflictFlags.conflicts[0]?.description || 'Some conflicting signals detected'}
                </p>
              </div>
            )}
          </motion.div>

          {/* Cognitive Brain Type */}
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
                <h3 className="text-2xl font-bold">{aiInsights?.cognitiveInsights.profile || 'Cognitive Profile'}</h3>
                <p className="text-slate-600">Your cognitive learning profile</p>
              </div>
            </div>
            <p className="text-lg mb-6">
              {aiInsights?.cognitiveInsights?.description || 
                `Your cognitive strength score is ${signals?.signalBands.cognitive || 0}%. This indicates your ability to process complex concepts, retain information, and apply logical reasoning.`}
            </p>

            {aiInsights?.cognitiveInsights?.learningRecommendations && aiInsights.cognitiveInsights.learningRecommendations.length > 0 ? (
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
            ) : null}
          </motion.div>

          {/* Exam Temperament */}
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
                <h3 className="text-2xl font-bold">{aiInsights?.mindsetInsights.profile || 'Exam Temperament'}</h3>
                <p className="text-slate-600">Your exam stress profile</p>
              </div>
            </div>
            <p className="text-lg mb-6">
              {aiInsights?.mindsetInsights?.description || 
                `Your mindset score is ${signals?.signalBands.mindset || 0}%. This reflects how well you handle exam pressure, time constraints, and stress during competitive exams.`}
            </p>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="text-center p-4 rounded-xl bg-red-50">
                <div className="text-2xl font-bold text-red-600 mb-2">
                  {100 - (signals?.signalBands.mindset || 0)}%
                </div>
                <div className="text-sm font-medium text-red-700">Stress Level</div>
              </div>
              <div className="text-center p-4 rounded-xl bg-green-50">
                <div className="text-2xl font-bold text-green-600 mb-2">
                  {signals?.signalBands.mindset || 0}%
                </div>
                <div className="text-sm font-medium text-green-700">Resilience Score</div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-purple-700 mb-3">Mindset Recommendations</h4>
              <div className="grid md:grid-cols-2 gap-3">
                {aiInsights?.mindsetInsights.recommendations.map((rec, index) => (
                  <div key={index} className="flex items-start gap-2 p-3 rounded-lg bg-purple-50 text-purple-800 text-sm">
                    <Heart className="h-4 w-4 mt-0.5 flex-shrink-0" />
                    {rec}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Study Habit Persona */}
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
                <h3 className="text-2xl font-bold">{aiInsights?.habitInsights.profile || 'Study Habit Persona'}</h3>
                <p className="text-slate-600">Your study routine analysis</p>
              </div>
            </div>
            <p className="text-lg mb-6">
              {aiInsights?.habitInsights?.description || 
                `Your study habits score is ${signals?.signalBands.habits || 0}%. This measures the effectiveness of your current study routine, consistency, and time management.`}
            </p>

            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <div className="text-center p-4 rounded-xl bg-blue-50">
                <div className="text-2xl font-bold text-blue-600 mb-2">
                  {signals?.signalBands.habits || 0}%
                </div>
                <div className="text-sm font-medium text-blue-700">Consistency</div>
              </div>
              <div className="text-center p-4 rounded-xl bg-green-50">
                <div className="text-2xl font-bold text-green-600 mb-2">
                  {signals?.signalBands.habits || 0}%
                </div>
                <div className="text-sm font-medium text-green-700">Focus</div>
              </div>
              <div className="text-center p-4 rounded-xl bg-purple-50">
                <div className="text-2xl font-bold text-purple-600 mb-2">
                  {signals?.signalBands.habits || 0}%
                </div>
                <div className="text-sm font-medium text-purple-700">Retention</div>
              </div>
            </div>

            {aiInsights?.habitInsights?.recommendations && aiInsights.habitInsights.recommendations.length > 0 ? (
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
            ) : null}
          </motion.div>

          {/* Rank Prediction */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-sky)] p-8 rounded-3xl text-white shadow-lg"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-white/20 text-white">
                <Award className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Rank Prediction</h3>
                <p className="text-white/80">Based on your current profile</p>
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
                  <div className="text-white/80">Improvement Potential</div>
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
                  <p className="text-slate-600">We've analyzed all NEET chapters to help you make the strongest comeback! 🎯</p>
                </div>
              </div>
              
              <div className="space-y-8">
                {(() => {
                  const priorityChapters = chapterAnalyses
                    .filter(ch => ch.priority === 'critical' || ch.priority === 'high')
                    .slice(0, 12);
                  const quickWins = getQuickWinChapters(chapterAnalyses).slice(0, 8);
                  const biologyChapters = chapterAnalyses.filter(ch => ch.subject === 'Biology').slice(0, 12);
                  const chemistryChapters = chapterAnalyses.filter(ch => ch.subject === 'Chemistry').slice(0, 10);
                  const physicsChapters = chapterAnalyses.filter(ch => ch.subject === 'Physics').slice(0, 10);
                  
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
                                    <div className="text-xs text-slate-500 mb-1">NEET Impact</div>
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
                        {biologyChapters.length > 0 && (
                          <div>
                            <div className="flex items-center gap-2 mb-3">
                              <span className="text-xl">🧬</span>
                              <h4 className="font-bold text-base text-slate-900">Biology Chapters</h4>
                            </div>
                            <p className="text-xs text-slate-600 mb-3">Your biology comeback chapters - rebuild these strong! 🎯</p>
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
                            <p className="text-xs text-slate-600 mb-3">Master these chemistry concepts for your comeback! 🚀</p>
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
                            <p className="text-xs text-slate-600 mb-3">Rebuild your physics strength step by step! ⚡</p>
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

          {/* Improvement Roadmap */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="bg-white p-8 rounded-3xl shadow-lg border border-[var(--color-border)]"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-mint)] text-white">
                <Clock className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Improvement Roadmap</h3>
                <p className="text-slate-600">Your personalized 3-month plan</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="font-semibold text-red-700 mb-3 flex items-center gap-2">
                  <Target className="h-4 w-4" />
                  Immediate Actions (Next 7 days)
                </h4>
                <div className="grid md:grid-cols-2 gap-3">
                  {aiInsights?.improvementRoadmap.immediateActions.map((action, index) => (
                    <div key={index} className="flex items-start gap-2 p-3 rounded-lg bg-red-50 text-red-800 text-sm">
                      <CheckCircle2 className="h-4 w-4 mt-0.5 flex-shrink-0" />
                      {action}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-blue-700 mb-3">Weekly Plan</h4>
                <div className="grid md:grid-cols-2 gap-3">
                  {aiInsights?.improvementRoadmap.weeklyPlan.map((plan, index) => (
                    <div key={index} className="flex items-start gap-2 p-3 rounded-lg bg-blue-50 text-blue-800 text-sm">
                      <Clock className="h-4 w-4 mt-0.5 flex-shrink-0" />
                      {plan}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-green-700 mb-3">Monthly Milestones</h4>
                <div className="grid md:grid-cols-2 gap-3">
                  {aiInsights?.improvementRoadmap.monthlyMilestones.map((milestone, index) => (
                    <div key={index} className="flex items-start gap-2 p-3 rounded-lg bg-green-50 text-green-800 text-sm">
                      <Award className="h-4 w-4 mt-0.5 flex-shrink-0" />
                      {milestone}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 p-6 rounded-xl bg-gradient-to-r from-slate-50 to-slate-100 border border-slate-200">
                <h4 className="font-semibold text-slate-800 mb-3">Overall Timeline</h4>
                <p className="text-slate-700">{aiInsights?.improvementRoadmap.timeline || ''}</p>
              </div>
            </div>
          </motion.div>

          {/* Detailed Weakness Breakdown - Commented out: references non-existent 'result' variable */}
          {/* {result.detailedWeaknessBreakdown && (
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
                  <h3 className="text-2xl font-bold">Detailed Weakness Breakdown</h3>
                  <p className="text-slate-600">Chapter-level and topic-specific gaps identified</p>
                </div>
              </div>

              <div className="space-y-6">
                {Object.entries(result.detailedWeaknessBreakdown.subjectWeaknesses).map(([subject, data]) => {
                  const subjectData = data as DetailedWeaknessBreakdown['subjectWeaknesses'][keyof DetailedWeaknessBreakdown['subjectWeaknesses']];
                  return (
                  <div key={subject} className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <h4 className="font-semibold text-lg mb-3 capitalize">{subject} Weaknesses</h4>
                    <div className="grid md:grid-cols-2 gap-4 mb-4">
                      <div className="text-center p-3 rounded-lg bg-white">
                        <div className="text-2xl font-bold text-red-600">{subjectData.overallReadiness}%</div>
                        <div className="text-sm text-slate-600">Overall Readiness</div>
                      </div>
                      <div className="text-center p-3 rounded-lg bg-white">
                        <div className="text-2xl font-bold text-green-600">{subjectData.improvementPotential}%</div>
                        <div className="text-sm text-slate-600">Improvement Potential</div>
                      </div>
                    </div>
                    {subjectData.weakChapters && subjectData.weakChapters.length > 0 && (
                      <div>
                        <h5 className="font-medium mb-2">Weak Chapters:</h5>
                        <div className="space-y-2">
                          {subjectData.weakChapters.map((chapter, idx: number) => (
                            <div key={idx} className="p-2 rounded-lg bg-red-50 border border-red-200">
                              <div className="flex justify-between items-center">
                                <span className="font-medium text-red-800">{chapter.chapter}</span>
                                <span className="text-sm text-red-600">
                                  {chapter.currentScore}% (Gap: {chapter.gap}%)
                                </span>
                              </div>
                              <div className="text-xs text-red-700 mt-1">
                                Priority: {chapter.priority} • Time to improve: {chapter.timeToImprove}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                  );
                })}
              </div>
            </motion.div>
          )} */}

          {/* Predictive Modeling - Commented out: references non-existent 'result' variable */}
          {/* {false && rankPrediction && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0 }}
              className="bg-gradient-to-r from-blue-500 to-purple-500 p-8 rounded-3xl text-white shadow-lg"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-white/20 text-white">
                  <TrendingUp className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Predictive Modeling</h3>
                  <p className="text-white/80">Score and rank predictions with scenarios</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white/10 p-6 rounded-xl backdrop-blur-sm">
                  <h4 className="font-semibold mb-4">Current Trajectory</h4>
                  <div className="text-3xl font-bold mb-2">{result.predictiveModeling.scorePredictions.currentTrajectory.estimatedScore}</div>
                  <div className="text-white/80 text-sm">
                    Range: {result.predictiveModeling.scorePredictions.currentTrajectory.range[0]}-{result.predictiveModeling.scorePredictions.currentTrajectory.range[1]}
                  </div>
                  <div className="text-white/80 text-sm mt-2">
                    Timeline: {result.predictiveModeling.scorePredictions.currentTrajectory.timeline}
                  </div>
                </div>

                <div className="bg-white/10 p-6 rounded-xl backdrop-blur-sm">
                  <h4 className="font-semibold mb-4">Optimized Trajectory</h4>
                  <div className="text-3xl font-bold mb-2">{result.predictiveModeling.scorePredictions.optimizedTrajectory.estimatedScore}</div>
                  <div className="text-white/80 text-sm">
                    Range: {result.predictiveModeling.scorePredictions.optimizedTrajectory.range[0]}-{result.predictiveModeling.scorePredictions.optimizedTrajectory.range[1]}
                  </div>
                  <div className="text-white/80 text-sm mt-2">
                    Timeline: {result.predictiveModeling.scorePredictions.optimizedTrajectory.timeline}
                  </div>
                </div>

                <div className="bg-white/10 p-6 rounded-xl backdrop-blur-sm">
                  <h4 className="font-semibold mb-4">Rank Prediction</h4>
                  <div className="text-2xl font-bold mb-2">{result.predictiveModeling.rankPredictions.currentPath.estimatedRank}</div>
                  <div className="text-white/80 text-sm">
                    With improvements: {result.predictiveModeling.rankPredictions.withImprovements.estimatedRank}
                  </div>
                </div>

                <div className="bg-white/10 p-6 rounded-xl backdrop-blur-sm">
                  <h4 className="font-semibold mb-4">Timeline to Readiness</h4>
                  <div className="text-xl font-bold mb-2">{result.predictiveModeling.timelinePredictions.currentPace.monthsToReadiness} months</div>
                  <div className="text-white/80 text-sm">
                    Optimized: {result.predictiveModeling.timelinePredictions.optimizedPace.monthsToReadiness} months
                  </div>
                </div>
              </div>
            </motion.div>
          )} */}

          {/* Risk Factor Analysis - Commented out: references non-existent 'result' variable */}
          {/* {false && signals?.conflictFlags.hasConflicts && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 }}
              className="bg-white p-8 rounded-3xl shadow-lg border border-[var(--color-border)]"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 text-white">
                  <Target className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Risk Factor Analysis</h3>
                  <p className="text-slate-600">Critical risks identified with mitigation strategies</p>
                </div>
              </div>

              <div className="mb-6 p-4 rounded-xl bg-gradient-to-r from-red-50 to-orange-50 border border-red-200">
                <div className="text-center">
                  <div className="text-4xl font-bold text-red-600 mb-2">{result.riskFactorAnalysis.overallRiskScore}%</div>
                  <div className="text-sm font-medium text-red-700">Overall Risk Score</div>
                </div>
              </div>

              {result.riskFactorAnalysis.topRisks && result.riskFactorAnalysis.topRisks.length > 0 && (
                <div className="mb-6">
                  <h4 className="font-semibold text-lg mb-3">Top Risks</h4>
                  <div className="space-y-3">
                    {result.riskFactorAnalysis.topRisks.map((risk, index: number) => (
                      <div key={index} className="p-4 rounded-lg border-2 border-red-200 bg-red-50">
                        <div className="flex justify-between items-start mb-2">
                          <span className="font-semibold text-red-800">{risk.risk}</span>
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            risk.severity === 'critical' ? 'bg-red-600 text-white' :
                            risk.severity === 'high' ? 'bg-orange-500 text-white' :
                            'bg-yellow-400 text-yellow-900'
                          }`}>
                            {risk.severity.toUpperCase()}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="grid md:grid-cols-2 gap-4">
                {result.riskFactorAnalysis.academicRisks && result.riskFactorAnalysis.academicRisks.length > 0 && (
                  <div>
                    <h4 className="font-semibold mb-2">Academic Risks</h4>
                    <div className="space-y-2">
                      {result.riskFactorAnalysis.academicRisks.slice(0, 3).map((risk, idx: number) => (
                        <div key={idx} className="p-3 rounded-lg bg-orange-50 border border-orange-200">
                          <div className="font-medium text-orange-800">{risk.risk}</div>
                          <div className="text-xs text-orange-700 mt-1">{risk.impact}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {result.riskFactorAnalysis.mindsetRisks && result.riskFactorAnalysis.mindsetRisks.length > 0 && (
                  <div>
                    <h4 className="font-semibold mb-2">Mindset Risks</h4>
                    <div className="space-y-2">
                      {result.riskFactorAnalysis.mindsetRisks.slice(0, 3).map((risk, idx: number) => (
                        <div key={idx} className="p-3 rounded-lg bg-red-50 border border-red-200">
                          <div className="font-medium text-red-800">{risk.risk}</div>
                          <div className="text-xs text-red-700 mt-1">{risk.impact}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )} */}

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

              {/* Score Progression */}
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

              {/* Subject Improvements */}
              <div className="mb-6">
                <h4 className="font-semibold text-lg mb-3">Subject Improvements</h4>
                <div className="grid md:grid-cols-3 gap-4">
                  {trends.subjectImprovements && Object.entries(trends.subjectImprovements).map(([subject, data]) => (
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

              {/* Weakness Evolution */}
              {trends.weaknessEvolution && (trends.weaknessEvolution.fixedWeaknesses.length > 0 || trends.weaknessEvolution.persistentWeaknesses.length > 0) && (
                <div className="mb-6">
                  <h4 className="font-semibold text-lg mb-3">Weakness Evolution</h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    {trends.weaknessEvolution.fixedWeaknesses.length > 0 && (
                      <div>
                        <h5 className="font-medium text-green-700 mb-2">Fixed Weaknesses ({trends.weaknessEvolution.fixedWeaknesses.length})</h5>
                        <div className="space-y-1">
                          {trends.weaknessEvolution.fixedWeaknesses.slice(0, 5).map((weakness, idx) => (
                            <div key={idx} className="text-sm text-green-700 flex items-center gap-2">
                              <CheckCircle2 className="h-3 w-3" />
                              {weakness}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    {trends.weaknessEvolution.persistentWeaknesses.length > 0 && (
                      <div>
                        <h5 className="font-medium text-orange-700 mb-2">Still Need Work ({trends.weaknessEvolution.persistentWeaknesses.length})</h5>
                        <div className="space-y-1">
                          {trends.weaknessEvolution.persistentWeaknesses.slice(0, 5).map((weakness, idx) => (
                            <div key={idx} className="text-sm text-orange-700 flex items-center gap-2">
                              <Target className="h-3 w-3" />
                              {weakness}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Insights */}
              {trends.insights.length > 0 && (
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
                onClick={() => router.push("/diagnostic/neet-repeater/simulation-personalized")}
                className="w-full px-6 py-3 bg-white text-teal-600 rounded-xl font-semibold hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
              >
                <Sparkles className="h-5 w-5" />
                View Future Simulation
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
