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
  TrendingUp,
  Sparkles,
  Target
} from "lucide-react";
import clsx from "clsx";
import { Question, neetRepeaterDiagnosticQuestions } from "@/lib/data/neet-repeater-diagnostic-questions";
import { saveDiagnosticResult } from "@/lib/utils/historical-tracking";
import { aggregateSignalsFromResponses } from "@/lib/utils/signalAggregationEngine";
import { predictRank } from "@/lib/utils/rankPredictor";
import { AIInsights } from "@/lib/utils/aiLanguageLayer";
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
    id: "repeater_reality",
    title: "Last Attempt Reality Check",
    icon: <Target className="h-5 w-5" />,
    color: "from-[var(--color-orange)] to-[var(--color-rose)]",
  },
  {
    id: "academic_repair",
    title: "Academic Repair Status",
    icon: <BookOpen className="h-5 w-5" />,
    color: "from-[var(--color-electric)] to-[var(--color-sky)]",
  },
  {
    id: "repeater_mindset",
    title: "Repeater Mindset & Emotional Load",
    icon: <Heart className="h-5 w-5" />,
    color: "from-[var(--color-rose)] to-[var(--color-amber)]",
  },
  {
    id: "repeater_habits",
    title: "Study Habits (Repeater)",
    icon: <Sparkles className="h-5 w-5" />,
    color: "from-[var(--color-amber)] to-[var(--color-orange)]",
  },
  {
    id: "rank_rebound",
    title: "Rank Rebound Predictor",
    icon: <TrendingUp className="h-5 w-5" />,
    color: "from-[var(--color-electric)] to-[var(--color-mint)]",
  },
];

export default function NEETRepeaterDiagnosticPage() {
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
        const response = await fetch("/api/diagnostics/questions?examType=neet-repeater");
        if (response.ok) {
          const data = await response.json();
          if (data.questions && data.questions.length > 0) {
            setQuestions(data.questions);
            return;
          }
        }
        console.warn("API load failed or empty, falling back to local data");
        // Fallback to local data
        setQuestions(neetRepeaterDiagnosticQuestions);
      } catch (error) {
        console.error("Error loading questions from database, using fallback:", error);
        // Fallback to local data
        setQuestions(neetRepeaterDiagnosticQuestions);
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

  // Show loading while questions are being fetched
  if (isLoadingQuestions) {
    return <DiagnosticLoading examType="neet-repeater" />;
  }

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

        // Handle max selection limit (e.g., r27 asks for up to 3)
        const maxSelections = questionId === 'r27' ? 3 : undefined;

        if (currentArray.includes(value)) {
          // Deselect
          return { ...prev, [questionId]: currentArray.filter(v => v !== value) };
        } else {
          // Select (check max limit)
          if (maxSelections && currentArray.length >= maxSelections) {
            return prev; // Don't allow more selections
          }
          return { ...prev, [questionId]: [...currentArray, value] };
        }
      });
    } else {
      setResponses(prev => ({ ...prev, [questionId]: value }));
    }
  }, []);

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
      // 1) Aggregate signals (rules-based) - returns FinalSignals with all fields
      const finalSignals = aggregateSignalsFromResponses(
        responses,
        questions,
        { examType: "neet", timestamp: new Date().toISOString() }
      );

      // 4) Predict rank
      const rankPrediction = predictRank(
        finalSignals.signalBands,
        "neet",
        finalSignals.tagExtractions,
        false
      );

      // 5) Generate AI insights (AI only receives signals)
      let aiInsights: AIInsights | null = null;
      try {
        // Call server-side API route to avoid CORS and protect API keys
        const response = await fetch('/api/ai/generate-insights', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ signals: finalSignals }),
        });

        if (response.ok) {
          const data = await response.json();
          aiInsights = data.insights;
        } else {
          console.warn("AI insights generation failed:", await response.text());
        }
      } catch (aiError) {
        console.warn("AI insights generation failed:", aiError);
        // Continue without AI insights - signals are sufficient
      }

      // 6) Store everything in sessionStorage for results page
      sessionStorage.setItem("neet-repeater-diagnostic-signals", JSON.stringify(finalSignals));
      sessionStorage.setItem("neet-repeater-diagnostic-responses", JSON.stringify(responses));
      sessionStorage.setItem("neet-repeater-rank-prediction", JSON.stringify(rankPrediction));
      if (aiInsights) {
        sessionStorage.setItem("neet-repeater-ai-insights", JSON.stringify(aiInsights));
      }

      // 7) Persist to Supabase backend
      try {
        await fetch("/api/diagnostics/complete", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            examType: "neet",
            responses, // Store raw answers
            finalSignals, // Store processed signals
            rankPrediction,
            aiInsights
          }),
        });
      } catch (persistError) {
        console.warn("Supabase persistence skipped/failed:", persistError);
      }

      // 8) Save to historical tracking
      saveDiagnosticResult(finalSignals, rankPrediction, responses as Record<string, string>, aiInsights || undefined);

      router.push('/diagnostic/neet-repeater/results');
    } catch (error) {
      console.error('Analysis failed:', error);
      // Fallback - redirect with error state
      router.push('/diagnostic/neet-repeater/results?error=true');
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

  if (isAnalyzing) {
    return <DiagnosticLoading examType="neet-repeater" />;
  }

  return (
    <div className="min-h-screen bg-[var(--color-background)]">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-[var(--color-border)]">
        <div className="mx-auto max-w-4xl px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push('/')}
              className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </button>
            <div className="text-center">
              <h1 className="text-lg font-semibold">NEET Repeater Diagnostic</h1>
              <p className="text-sm text-slate-600">
                Question {currentQuestionIndex + 1} of {currentSectionData.questions.length} • Section {currentSection + 1} of {sections.length}
              </p>
            </div>
            <div className="text-right">
              <div className="text-sm font-medium">{progress}%</div>
              <div className="w-20 h-2 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[var(--color-orange)] to-[var(--color-rose)] transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 py-8">
        {/* Section Progress */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            {sections.map((section, index) => (
              <div key={section.id} className="flex items-center gap-2 flex-1">
                <div
                  className={clsx(
                    "flex items-center justify-center w-8 h-8 rounded-full border-2 transition",
                    index < currentSection
                      ? "bg-[var(--color-orange)] border-[var(--color-orange)] text-white"
                      : index === currentSection
                        ? "border-[var(--color-orange)] text-[var(--color-orange)]"
                        : "border-slate-300 text-slate-400"
                  )}
                >
                  {index < currentSection ? (
                    <CheckCircle2 className="h-4 w-4" />
                  ) : (
                    section.icon
                  )}
                </div>
                <div className="flex-1">
                  <div className={clsx(
                    "text-sm font-medium transition",
                    index <= currentSection ? "text-slate-900" : "text-slate-400"
                  )}>
                    {section.title}
                  </div>
                  <div className="text-xs text-slate-500">
                    {section.questions.length} questions
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Question Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${currentSection}-${currentQuestionIndex}`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="bg-white rounded-3xl p-8 shadow-lg border border-[var(--color-border)]"
          >
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-2">
                <div className={clsx("p-2 rounded-xl bg-gradient-to-r text-white", currentSectionData.color)}>
                  {currentSectionData.icon}
                </div>
                <span className="text-sm font-medium text-slate-600 uppercase tracking-wide">
                  {currentQuestion.section}
                </span>
              </div>
              <h2 className="text-2xl font-bold leading-tight">{currentQuestion.question}</h2>
              {currentQuestion.type === 'multi' && currentQuestion.id === 'r27' && (
                <p className="text-sm text-slate-500 mt-2">
                  Selected: {Array.isArray(responses[currentQuestion.id]) ? responses[currentQuestion.id].length : 0} / 3
                </p>
              )}
            </div>

            <DiagnosticQuestionCard
              question={currentQuestion}
              response={responses[currentQuestion.id]}
              onAnswer={(id, val) => handleAnswer(id, val)}
              sectionColor={currentSectionData.color}
              isOptionDisabled={(val) => {
                const response = responses[currentQuestion.id];
                const isSelected = Array.isArray(response) && response.includes(val);
                return (
                  currentQuestion.type === 'multi' &&
                  currentQuestion.id === 'r27' &&
                  !isSelected &&
                  Array.isArray(response) &&
                  response.length >= 3
                );
              }}
            />
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-8">
          <button
            onClick={handlePrevious}
            disabled={!canGoBack}
            className={clsx(
              "flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition",
              canGoBack
                ? "bg-slate-100 text-slate-700 hover:bg-slate-200"
                : "bg-slate-50 text-slate-400 cursor-not-allowed"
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
              "flex items-center gap-2 px-8 py-3 rounded-xl font-medium transition",
              canProceed
                ? "bg-gradient-to-r from-[var(--color-orange)] to-[var(--color-rose)] text-white shadow-lg hover:shadow-xl"
                : "bg-slate-100 text-slate-400 cursor-not-allowed"
            )}
          >
            {isLastQuestion ? (
              <>
                Complete Diagnostic
                <Sparkles className="h-4 w-4" />
              </>
            ) : (
              <>
                Next
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

