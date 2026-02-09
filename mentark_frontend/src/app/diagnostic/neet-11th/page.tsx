"use client";

import { useState, useMemo, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Heart,
  BookOpen,
  Brain,
  Target,
  Sparkles,
  TrendingUp,
  Loader2,
} from "lucide-react";
import clsx from "clsx";
import { Question, neet11thDiagnosticQuestions } from "@/lib/data/neet-11th-diagnostic-questions";
import { saveDiagnosticResult } from "@/lib/utils/historical-tracking";
import { aggregate11thSignals } from "@/lib/utils/neet11thSignalEngine";
import { predictRank } from "@/lib/utils/rankPredictor";
// AI insights will be generated via API route
import { analyze11thChapters } from "@/lib/utils/neet11thChapterAnalysis";
import { generateSmartStudyStrategy } from "@/lib/utils/neet11thSmartStudy";
import { generate11thStimulationRoadmap } from "@/lib/utils/neet11thStimulation";
import DiagnosticLoading from "@/components/DiagnosticLoading";
import DiagnosticQuestionCard from "@/components/DiagnosticQuestionCard";

type SectionInfo = {
  id: string;
  title: string;
  icon: React.ReactNode;
  color: string;
  questions: Question[];
};

const sectionConfig: Omit<SectionInfo, "questions">[] = [
  {
    id: "foundation",
    title: "10th Foundation Assessment",
    icon: <BookOpen className="h-5 w-5" />,
    color: "from-[var(--color-electric)] to-[var(--color-sky)]",
  },
  {
    id: "critical_thinking",
    title: "Critical Thinking & Problem Solving",
    icon: <Brain className="h-5 w-5" />,
    color: "from-[var(--color-mint)] to-[var(--color-electric)]",
  },
  {
    id: "psychology",
    title: "Psychology, Seriousness & Dedication",
    icon: <Heart className="h-5 w-5" />,
    color: "from-[var(--color-rose)] to-[var(--color-amber)]",
  },
  {
    id: "subject_understanding",
    title: "Current Subject Understanding (11th)",
    icon: <Target className="h-5 w-5" />,
    color: "from-[var(--color-purple)] to-[var(--color-pink)]",
  },
  {
    id: "smart_study",
    title: "Smart Study Strategies",
    icon: <Sparkles className="h-5 w-5" />,
    color: "from-[var(--color-amber)] to-[var(--color-orange)]",
  },
  {
    id: "early_advantage",
    title: "Getting Ahead Early",
    icon: <TrendingUp className="h-5 w-5" />,
    color: "from-[var(--color-mint)] to-[var(--color-rose)]",
  },
];

export default function NEET11thDiagnosticPage() {
  const router = useRouter();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [isLoadingQuestions, setIsLoadingQuestions] = useState(true);
  const [currentSection, setCurrentSection] = useState(0);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [responses, setResponses] = useState<Record<string, string | string[]>>({});
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Load questions from database via API, fallback to local data
  useEffect(() => {
    const loadQuestions = async () => {
      try {
        const response = await fetch("/api/diagnostics/questions?examType=neet-11th");
        if (response.ok) {
          const data = await response.json();
          if (data.questions && data.questions.length > 0) {
            setQuestions(data.questions);
            return;
          }
        }
        console.warn("API load failed or empty, falling back to local data");
        // Fallback to local data
        setQuestions(neet11thDiagnosticQuestions);
      } catch (error) {
        console.error("Error loading questions from database, using fallback:", error);
        // Fallback to local data
        setQuestions(neet11thDiagnosticQuestions);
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
  }, [questions]);

  const handleNext = () => {
    if (currentQuestionIndex < currentSectionData.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else if (currentSection < sections.length - 1) {
      setCurrentSection(prev => prev + 1);
      setCurrentQuestionIndex(0);
    } else {
      // All questions answered, start analysis
      handleComplete();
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

  const handleComplete = useCallback(async () => {
    setIsAnalyzing(true);
    try {
      // 1) Aggregate 11th-specific signals
      const finalSignals = aggregate11thSignals(
        responses,
        questions,
        { examType: "neet", timestamp: new Date().toISOString() }
      );

      // 2) Predict rank
      const rankPrediction = predictRank(
        finalSignals.signalBands,
        "neet",
        finalSignals.tagExtractions,
        false // Not a repeater
      );

      // 3) Generate foundation-building AI insights
      let class11thInsights = null;
      try {
        const aiResponse = await fetch("/api/diagnostics/generate-insights", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            examType: "neet",
            classLevel: "11th",
            attemptType: "first_time",
            finalSignals,
          }),
        });
        if (aiResponse.ok) {
          const aiData = await aiResponse.json();
          class11thInsights = aiData.insights;
        } else {
          console.warn("AI insights generation failed:", await aiResponse.text());
        }
      } catch (aiError) {
        console.warn("AI insights generation failed:", aiError);
      }

      // 4) Analyze chapters
      const chapters = analyze11thChapters(finalSignals);

      // 5) Generate smart study strategy
      const smartStudyStrategy = generateSmartStudyStrategy(finalSignals, chapters);

      // 6) Generate 2-year stimulation roadmap
      const stimulationRoadmap = generate11thStimulationRoadmap(
        finalSignals,
        chapters,
        smartStudyStrategy
      );

      // 7) Store everything in sessionStorage
      sessionStorage.setItem("neet-11th-diagnostic-signals", JSON.stringify(finalSignals));
      sessionStorage.setItem("neet-11th-diagnostic-responses", JSON.stringify(responses));
      sessionStorage.setItem("neet-11th-rank-prediction", JSON.stringify(rankPrediction));
      sessionStorage.setItem("neet-11th-chapters", JSON.stringify(chapters));
      sessionStorage.setItem("neet-11th-smart-study", JSON.stringify(smartStudyStrategy));
      if (class11thInsights) {
        sessionStorage.setItem("neet-11th-ai-insights", JSON.stringify(class11thInsights));
      }
      if (stimulationRoadmap) {
        sessionStorage.setItem("neet-11th-stimulation-roadmap", JSON.stringify(stimulationRoadmap));
      }

      // 8) Persist to Supabase backend
      try {
        await fetch("/api/diagnostics/complete", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            examType: "neet",
            attemptType: "first_time",
            classLevel: "11th",
            responses,
            finalSignals,
            rankPrediction,
            class11thInsights,
            smartStudyStrategy,
            stimulationRoadmap
          }),
        });
      } catch (persistError) {
        console.warn("Supabase persistence skipped/failed:", persistError);
      }

      // 9) Save to historical tracking
      saveDiagnosticResult(finalSignals, rankPrediction, responses as Record<string, string>, undefined);

      router.push('/diagnostic/neet-11th/results');
    } catch (error) {
      console.error('Analysis failed:', error);
      router.push('/diagnostic/neet-11th/results?error=true');
    } finally {
      setIsAnalyzing(false);
    }
  }, [responses, router]);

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
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-[var(--color-electric)] mx-auto mb-4" />
          <p className="text-slate-600">Loading questions...</p>
        </div>
      </div>
    );
  }

  if (isAnalyzing) {
    return <DiagnosticLoading examType="neet-11th" />;
  }

  if (questions.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-slate-600 mb-4">Failed to load questions. Please try again.</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-[var(--color-electric)] text-white rounded-lg hover:opacity-90"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200/50 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push('/neet/diagnostic')}
              className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="text-sm font-medium">Back</span>
            </button>
            <div className="text-center">
              <h1 className="text-lg font-semibold">NEET Class 11 Diagnostic</h1>
              <p className="text-xs text-slate-500 mt-1">Foundation Building & Early Advantage</p>
            </div>
            <div className="w-20" /> {/* Spacer for centering */}
          </div>

          {/* Progress Bar */}
          <div className="mt-4">
            <div className="flex items-center justify-between text-xs text-slate-600 mb-2">
              <span>Progress</span>
              <span>{progress}%</span>
            </div>
            <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-sky)]"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Question Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${currentSection}-${currentQuestionIndex}`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {/* Section Header */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <div className={`p-3 rounded-xl bg-gradient-to-r ${currentSectionData.color} text-white`}>
                  {currentSectionData.icon}
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">
                    {currentSectionData.title}
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    Question {currentQuestionIndex + 1} of {currentSectionData.questions.length}
                  </p>
                </div>
              </div>
            </div>

            {/* Question */}
            <DiagnosticQuestionCard
              question={currentQuestion}
              response={responses[currentQuestion.id]}
              onAnswer={(id, val) => handleAnswer(id, val)}
              sectionColor={currentSectionData.color}
            />

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8">
              <button
                onClick={handlePrevious}
                disabled={!canGoBack}
                className={clsx(
                  "flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition",
                  canGoBack
                    ? "bg-white text-slate-700 hover:bg-slate-50 border border-slate-300"
                    : "bg-slate-100 text-slate-400 cursor-not-allowed"
                )}
              >
                <ArrowLeft className="h-4 w-4" />
                Previous
              </button>

              <div className="flex gap-2">
                {sections.map((section, idx) => (
                  <div
                    key={idx}
                    className={clsx(
                      "w-2 h-2 rounded-full",
                      idx === currentSection
                        ? "bg-[var(--color-electric)] w-8"
                        : idx < currentSection
                          ? "bg-green-500"
                          : "bg-slate-300"
                    )}
                  />
                ))}
              </div>

              <button
                onClick={handleNext}
                disabled={!canProceed}
                className={clsx(
                  "flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition",
                  canProceed
                    ? isLastQuestion
                      ? "bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-sky)] text-white hover:shadow-lg"
                      : "bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-sky)] text-white hover:shadow-lg"
                    : "bg-slate-200 text-slate-400 cursor-not-allowed"
                )}
              >
                {isLastQuestion ? "Complete" : "Next"}
                {!isLastQuestion && <ArrowRight className="h-4 w-4" />}
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

