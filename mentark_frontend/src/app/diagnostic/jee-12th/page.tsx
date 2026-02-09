"use client";

import { useState, useMemo, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { diagnosticEvents } from "@/lib/posthog/analytics";
import {
  ArrowLeft,
  ArrowRight,
  Heart,
  BookOpen,
  TrendingUp,
  Sparkles,
  Target,
  Clock,
  Brain,
  Zap,
  Loader2
} from "lucide-react";
import clsx from "clsx";
import { Question, jee12thDiagnosticQuestions } from "@/lib/data/jee-12th-diagnostic-questions";
import { saveDiagnosticResult } from "@/lib/utils/historical-tracking";
import { aggregateJEE12thSignals } from "@/lib/utils/jee12thSignalEngine";
import { predictRank } from "@/lib/utils/rankPredictor";
import { analyzeJEE12thChapters } from "@/lib/utils/jee12thChapterAnalysis";
import { optimizeJEE12thTime } from "@/lib/utils/jee12thTimeManagement";
import { generateJEE12thSmartStudyStrategy } from "@/lib/utils/jee12thSmartStudy";
import { generateJEE12thStimulationRoadmap } from "@/lib/utils/jee12thStimulation";
import DiagnosticLoading from "@/components/DiagnosticLoading";
import { JeeLayout } from "@/components/jee/JeeLayout";
import { JeeQuestionCard } from "@/components/jee/JeeQuestionCard";
import { CompletionModal } from "@/components/jee/CompletionModal";
import { useJeeTheme } from "@/hooks/useJeeTheme";

type SectionInfo = {
  id: string;
  title: string;
  icon: React.ReactNode;
  questions: Question[];
};

const sectionConfig: Omit<SectionInfo, "questions">[] = [
  {
    id: "foundation",
    title: "Foundation & Syllabus Status",
    icon: <BookOpen className="h-5 w-5" />,
  },
  {
    id: "time_management",
    title: "Time Management & Board-JEE Balance",
    icon: <Clock className="h-5 w-5" />,
  },
  {
    id: "problem_solving",
    title: "Problem-Solving & Practice Strategy",
    icon: <Zap className="h-5 w-5" />,
  },
  {
    id: "prioritization",
    title: "Chapter Prioritization & Weightage",
    icon: <Target className="h-5 w-5" />,
  },
  {
    id: "smart_study",
    title: "Smart Study & Revision Strategy",
    icon: <Brain className="h-5 w-5" />,
  },
  {
    id: "motivation",
    title: "Rank Improvement & Motivation",
    icon: <Heart className="h-5 w-5" />,
  },
];

export default function JEE12thDiagnosticPage() {
  const router = useRouter();
  const theme = useJeeTheme();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [isLoadingQuestions, setIsLoadingQuestions] = useState(true);
  const [currentSection, setCurrentSection] = useState(0);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [responses, setResponses] = useState<Record<string, string | string[]>>({});
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showCompletionModal, setShowCompletionModal] = useState(false);

  // Load questions from database via API, fallback to local data
  useEffect(() => {
    const loadQuestions = async () => {
      try {
        const response = await fetch("/api/diagnostics/questions?examType=jee-12th");
        if (response.ok) {
          const data = await response.json();
          if (data.questions && data.questions.length > 0) {
            setQuestions(data.questions);
            // Track diagnostic started
            diagnosticEvents.started('jee', 'first_time', '12th');
            return;
          }
        }
        console.warn("API load failed or empty, falling back to local data");
        // Fallback to local data
        setQuestions(jee12thDiagnosticQuestions);
        diagnosticEvents.started('jee', 'first_time', '12th');
      } catch (error) {
        console.error("Error loading questions from database, using fallback:", error);
        // Fallback to local data
        setQuestions(jee12thDiagnosticQuestions);
        diagnosticEvents.started('jee', 'first_time', '12th');
      } finally {
        setIsLoadingQuestions(false);
      }
    };
    loadQuestions();
  }, []);

  // Build sections from loaded questions
  const sections: SectionInfo[] = useMemo(() => {
    return sectionConfig.map(config => ({
      ...config,
      questions: questions.filter(q => q.module === config.id),
    }));
  }, [questions]);

  const currentSectionData = sections[currentSection];
  const currentQuestion = currentSectionData?.questions?.[currentQuestionIndex];
  const isLastQuestion = currentSection === sections.length - 1 &&
    currentQuestionIndex === (currentSectionData?.questions?.length || 0) - 1;

  const progress = useMemo(() => {
    const totalQuestions = sections.reduce((acc, section) => acc + section.questions.length, 0);
    const answeredQuestions = Object.keys(responses).filter(id => {
      const response = responses[id];
      if (Array.isArray(response)) {
        return response.length > 0;
      }
      return response !== undefined && response !== '';
    }).length;
    return Math.round((answeredQuestions / totalQuestions) * 100);
  }, [responses, sections]);

  const handleAnswer = useCallback((questionId: string, value: string) => {
    const question = questions.find(q => q.id === questionId);
    if (question?.type === 'multi') {
      setResponses(prev => {
        const currentResponse = prev[questionId];
        const currentArray = Array.isArray(currentResponse) ? currentResponse : [];
        const newArray = currentArray.includes(value)
          ? currentArray.filter(v => v !== value)
          : [...currentArray, value];
        return { ...prev, [questionId]: newArray };
      });
    } else {
      setResponses(prev => ({ ...prev, [questionId]: value }));
    }

    // Track question answered
    diagnosticEvents.questionAnswered('jee-12th', questionId, value);
  }, [questions]);

  const handleNext = () => {
    if (currentQuestionIndex < currentSectionData.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else if (currentSection < sections.length - 1) {
      setCurrentSection(prev => prev + 1);
      setCurrentQuestionIndex(0);
    } else {
      // All questions answered, trigger modal
      setShowCompletionModal(true);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    } else if (currentSection > 0) {
      setCurrentSection(prev => prev - 1);
      setCurrentQuestionIndex(sections[currentSection - 1].questions.length - 1);
    }
  };

  const handleAnalysisStart = async () => {
    setShowCompletionModal(false);
    setIsAnalyzing(true);
    const startTime = Date.now();
    try {
      // 1) Aggregate JEE 12th-specific signals
      const finalSignals = aggregateJEE12thSignals(
        responses as Record<string, string>,
        questions,
        { examType: "jee", timestamp: new Date().toISOString() }
      );

      // 2) Predict rank
      const rankPrediction = predictRank(
        finalSignals.signalBands,
        "jee",
        finalSignals.tagExtractions,
        false // Not a repeater
      );

      // 3) Generate time-aware, urgency-focused AI insights via API
      let class12thInsights = null;
      try {
        const aiResponse = await fetch("/api/diagnostics/generate-insights", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            examType: "jee",
            classLevel: "12th",
            attemptType: "first_time",
            finalSignals,
          }),
        });
        if (aiResponse.ok) {
          const aiData = await aiResponse.json();
          class12thInsights = aiData.insights;
        } else {
          console.warn("AI insights generation failed:", await aiResponse.text());
        }
      } catch (aiError) {
        console.warn("AI insights generation failed:", aiError);
      }

      // 4) Analyze chapters
      const chapters = analyzeJEE12thChapters(finalSignals);

      // 5) Optimize time management
      const timeOptimization = optimizeJEE12thTime(finalSignals, chapters, 6);

      // 6) Generate smart study strategy
      const smartStudyStrategy = generateJEE12thSmartStudyStrategy(finalSignals, chapters);

      // 7) Generate 6-month stimulation roadmap
      const stimulationRoadmap = generateJEE12thStimulationRoadmap(finalSignals, chapters);

      // 8) Store everything in sessionStorage
      sessionStorage.setItem("jee-12th-diagnostic-signals", JSON.stringify(finalSignals));
      sessionStorage.setItem("jee-12th-diagnostic-responses", JSON.stringify(responses));
      sessionStorage.setItem("jee-12th-rank-prediction", JSON.stringify(rankPrediction));
      sessionStorage.setItem("jee-12th-chapters", JSON.stringify(chapters));
      sessionStorage.setItem("jee-12th-time-optimization", JSON.stringify(timeOptimization));
      sessionStorage.setItem("jee-12th-smart-study", JSON.stringify(smartStudyStrategy));
      if (class12thInsights) {
        sessionStorage.setItem("jee-12th-ai-insights", JSON.stringify(class12thInsights));
      }
      if (stimulationRoadmap) {
        sessionStorage.setItem("jee-12th-stimulation-roadmap", JSON.stringify(stimulationRoadmap));
      }

      // 9) Persist to Supabase backend
      try {
        await fetch("/api/diagnostics/complete", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            examType: "jee",
            attemptType: "first_time",
            classLevel: "12th",
            responses,
            finalSignals,
            rankPrediction,
            class12thInsights,
            timeOptimization,
            smartStudyStrategy,
            stimulationRoadmap
          }),
        });
      } catch (persistError) {
        console.warn("Supabase persistence skipped/failed:", persistError);
      }

      // 10) Save to historical tracking
      saveDiagnosticResult(finalSignals, rankPrediction, responses as Record<string, string>, undefined);

      router.push('/diagnostic/jee-12th/results');
    } catch (error) {
      console.error('Analysis failed:', error);
      router.push('/diagnostic/jee-12th/results?error=true');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const canProceed = useMemo(() => {
    if (!currentQuestion) return false;
    const response = responses[currentQuestion.id];
    if (currentQuestion.type === 'multi') {
      return Array.isArray(response) && response.length > 0;
    }
    return response !== undefined && response !== '';
  }, [currentQuestion, responses]);
  const canGoBack = currentSection > 0 || currentQuestionIndex > 0;

  if (isLoadingQuestions) {
    return (
      <JeeLayout className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <Loader2 className={`h-8 w-8 animate-spin text-${theme.colors.accent}-500 mx-auto mb-4`} />
          <p className="text-slate-400">Initializing Commander Protocols...</p>
        </div>
      </JeeLayout>
    );
  }

  if (isAnalyzing) {
    return <DiagnosticLoading examType="jee-12th" />;
  }

  if (questions.length === 0) {
    return (
      <JeeLayout className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="text-slate-400 mb-4">Failed to load questions. Please try again.</p>
          <button
            onClick={() => window.location.reload()}
            className={`px-4 py-2 bg-${theme.colors.accent}-600 text-white rounded-lg hover:opacity-90`}
          >
            Retry Connection
          </button>
        </div>
      </JeeLayout>
    );
  }

  return (
    <JeeLayout className="min-h-screen">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-[#0f172a]/80 backdrop-blur-md border-b border-white/5 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push('/jee/diagnostic')}
              className="flex items-center gap-2 text-slate-400 hover:text-white transition"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="text-sm font-medium uppercase tracking-wider">Abort</span>
            </button>
            <div className="text-center hidden md:block">
              <h1 className="text-lg font-semibold text-white">The Commander Protocol</h1>
              <p className={`text-xs text-${theme.colors.accent}-400 uppercase tracking-widest mt-1`}>
                Class 12 Diagnostic
              </p>
            </div>
            <div className="w-20" /> {/* Spacer for centering */}
          </div>

          {/* Progress Bar */}
          <div className="mt-4">
            <div className="flex items-center justify-between text-xs text-slate-500 mb-2 font-mono">
              <span>PROGRESS</span>
              <span>{progress}%</span>
            </div>
            <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
              <motion.div
                className={`h-full bg-${theme.colors.accent}-500 shadow-[0_0_10px_rgba(var(--color-${theme.colors.accent}),0.5)]`}
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Question Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${currentSection}-${currentQuestionIndex}`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {/* Section Header */}
            <div className="mb-8 flex items-center gap-4">
              <div className={`p-3 rounded-xl bg-${theme.colors.accent}-500/10 text-${theme.colors.accent}-400 border border-${theme.colors.accent}-500/20`}>
                {currentSectionData.icon}
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white tracking-wide">
                  {currentSectionData.title}
                </h2>
                <p className="text-sm text-slate-400 mt-1 font-mono">
                  Sector {currentQuestionIndex + 1} / {currentSectionData.questions.length}
                </p>
              </div>
            </div>

            {/* Question */}
            {currentQuestion && (
              <JeeQuestionCard
                question={currentQuestion.question}
                options={currentQuestion.options.map(opt => ({ id: opt.value, text: opt.label }))}
                onSelect={(val) => handleAnswer(currentQuestion.id, val)}
                selectedOption={responses[currentQuestion.id] as string}
                isCorrect={null}
              />
            )}

            {/* Navigation */}
            <div className="flex items-center justify-between mt-12">
              <button
                onClick={handlePrevious}
                disabled={!canGoBack}
                className={clsx(
                  "flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition",
                  canGoBack
                    ? "bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white"
                    : "bg-slate-900 text-slate-700 cursor-not-allowed"
                )}
              >
                <ArrowLeft className="h-4 w-4" />
                Previous
              </button>

              <button
                onClick={handleNext}
                disabled={!canProceed}
                className={clsx(
                  "flex items-center gap-2 px-8 py-3 rounded-xl font-bold transition shadow-lg",
                  canProceed
                    ? `bg-${theme.colors.accent}-600 text-white hover:bg-${theme.colors.accent}-500 shadow-${theme.colors.accent}-500/20`
                    : "bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700"
                )}
              >
                {isLastQuestion ? "Complete Protocol" : "Next Sector"}
                {!isLastQuestion && <ArrowRight className="h-4 w-4" />}
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <CompletionModal
        isOpen={showCompletionModal}
        onClose={handleAnalysisStart}
        resultsLink="#"
      />
    </JeeLayout>
  );
}

