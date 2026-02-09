"use client";

import { useState, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Brain,
  BookOpen,
  Heart,
  Target,
  Users,
  TrendingUp,
  Lightbulb,
  Sparkles
} from "lucide-react";
import clsx from "clsx";
import { baY3Questions, BAY3Question, BAY3Responses, Likert4 } from "@/lib/analytics/ba-general-y3";
import { isMultiSelectQuestion, parseMultiSelectResponse } from "@/lib/utils/multiSelectHandler";

type SectionInfo = {
  id: string;
  title: string;
  icon: React.ReactNode;
  color: string;
  questions: BAY3Question[];
};

const sections: SectionInfo[] = [
  {
    id: "thinking",
    title: "Thinking & Expression",
    icon: <Brain className="h-5 w-5" />,
    color: "from-[var(--color-electric)] to-[var(--color-sky)]",
    questions: baY3Questions.filter(q => q.section === "Thinking & Expression"),
  },
  {
    id: "structure",
    title: "Structure & Discipline",
    icon: <BookOpen className="h-5 w-5" />,
    color: "from-[var(--color-mint)] to-[var(--color-electric)]",
    questions: baY3Questions.filter(q => q.section === "Structure & Discipline"),
  },
  {
    id: "uncertainty",
    title: "Uncertainty & Risk",
    icon: <Heart className="h-5 w-5" />,
    color: "from-[var(--color-rose)] to-[var(--color-amber)]",
    questions: baY3Questions.filter(q => q.section === "Uncertainty & Risk"),
  },
  {
    id: "social",
    title: "Social & Real-World Orientation",
    icon: <Users className="h-5 w-5" />,
    color: "from-[var(--color-amber)] to-[var(--color-orange)]",
    questions: baY3Questions.filter(q => q.section === "Social & Real-World Orientation"),
  },
  {
    id: "initiative",
    title: "Self-Direction & Initiative",
    icon: <Target className="h-5 w-5" />,
    color: "from-purple-500 to-pink-500",
    questions: baY3Questions.filter(q => q.section === "Self-Direction & Initiative"),
  },
  {
    id: "interest",
    title: "Interest & Passion",
    icon: <Lightbulb className="h-5 w-5" />,
    color: "from-blue-500 to-cyan-500",
    questions: baY3Questions.filter(q => q.section === "Interest & Passion"),
  },
  {
    id: "stability",
    title: "Stability vs Exploration",
    icon: <TrendingUp className="h-5 w-5" />,
    color: "from-green-500 to-emerald-500",
    questions: baY3Questions.filter(q => q.section === "Stability vs Exploration"),
  },
  {
    id: "outcome",
    title: "Outcome Orientation",
    icon: <Sparkles className="h-5 w-5" />,
    color: "from-indigo-500 to-purple-500",
    questions: baY3Questions.filter(q => q.section === "Outcome Orientation"),
  },
];

export default function BAGeneralY3Page() {
  const router = useRouter();
  const [currentSection, setCurrentSection] = useState(0);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [responses, setResponses] = useState<BAY3Responses>({});
  const [multiSelectResponses, setMultiSelectResponses] = useState<Record<string, string[]>>({});
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const currentSectionData = sections[currentSection];
  const currentQuestion = currentSectionData?.questions?.[currentQuestionIndex];
  const isLastQuestion = currentSection === sections.length - 1 && 
    currentQuestionIndex === (currentSectionData?.questions?.length || 0) - 1;

  const progress = useMemo(() => {
    const totalQuestions = sections.reduce((acc, section) => acc + section.questions.length, 0);
    const answeredQuestions = Object.keys(responses).length;
    return Math.round((answeredQuestions / totalQuestions) * 100);
  }, [responses]);

  const handleAnswer = useCallback((questionId: string, value: string | string[]) => {
    if (currentQuestion?.type === "multi") {
      // Handle multi-select - cast to Likert4[] since option IDs are Likert4 values
      const multiSelectValue = value as Likert4[];
      setMultiSelectResponses(prev => ({ ...prev, [questionId]: multiSelectValue }));
      setResponses(prev => ({ ...prev, [questionId]: multiSelectValue }));
    } else {
      // Handle single-select - cast to Likert4 since option IDs are Likert4 values
      setResponses(prev => ({ ...prev, [questionId]: value as Likert4 }));
    }
  }, [currentQuestion]);

  const handleMultiSelectToggle = useCallback((questionId: string, optionId: string) => {
    const current = multiSelectResponses[questionId] || [];
    const maxSelections = currentQuestion?.maxSelections || 2;
    
    if (current.includes(optionId)) {
      // Remove selection
      const updated = current.filter(id => id !== optionId) as Likert4[];
      setMultiSelectResponses(prev => ({ ...prev, [questionId]: updated }));
      setResponses(prev => ({ ...prev, [questionId]: updated }));
    } else {
      // Add selection (if under max)
      if (current.length < maxSelections) {
        const updated = [...current, optionId as Likert4] as Likert4[];
        setMultiSelectResponses(prev => ({ ...prev, [questionId]: updated }));
        setResponses(prev => ({ ...prev, [questionId]: updated }));
      }
    }
  }, [currentQuestion, multiSelectResponses]);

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
      // Store responses in sessionStorage
      sessionStorage.setItem("ba-y3-responses", JSON.stringify(responses));

      // Call analytics API
      const response = await fetch("/api/analytics/ba-y3/complete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ responses }),
      });

      if (!response.ok) {
        throw new Error("Analytics computation failed");
      }

      const analytics = await response.json();
      
      // Store analytics in sessionStorage
      sessionStorage.setItem("ba-y3-analytics", JSON.stringify(analytics));

      router.push("/graduate-analytics/ba-general-y3/results");
    } catch (error) {
      console.error("BA Y3 completion failed:", error);
      router.push("/graduate-analytics/ba-general-y3/results?error=true");
    } finally {
      setIsAnalyzing(false);
    }
  }, [responses, router]);

  const canProceed = useMemo(() => {
    if (!currentQuestion) return false;
    const response = responses[currentQuestion.id];
    if (currentQuestion.type === "multi") {
      return Array.isArray(response) && response.length > 0;
    }
    return response !== undefined;
  }, [currentQuestion, responses]);

  const canGoBack = currentSection > 0 || currentQuestionIndex > 0;

  if (isAnalyzing) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-[var(--color-electric)] mx-auto mb-4"></div>
          <p className="text-slate-600 text-lg">Analyzing your responses...</p>
          <p className="text-slate-400 text-sm mt-2">This may take a few moments</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--color-background)]">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-[var(--color-border)] shadow-sm">
        <div className="mx-auto max-w-4xl px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push('/graduate-analytics')}
              className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Back</span>
            </button>
            
            <div className="flex-1 mx-6">
              <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-sky)]"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
              <p className="text-xs text-slate-500 mt-1 text-center">
                {progress}% Complete
              </p>
            </div>

            <div className="text-sm text-slate-600">
              {Object.keys(responses).length} / {sections.reduce((acc, s) => acc + s.questions.length, 0)}
            </div>
          </div>
        </div>
      </div>

      {/* Progress Sections */}
      <div className="bg-slate-50 border-b border-slate-200">
        <div className="mx-auto max-w-4xl px-4 py-3">
          <div className="flex gap-2 overflow-x-auto">
            {sections.map((section, idx) => {
              const sectionQuestions = section.questions;
              const answeredInSection = sectionQuestions.filter(q => responses[q.id] !== undefined).length;
              const isComplete = answeredInSection === sectionQuestions.length;
              const isCurrent = idx === currentSection;
              
              return (
                <div
                  key={section.id}
                  className={clsx(
                    "flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition",
                    isCurrent && "bg-white shadow-sm",
                    isComplete && !isCurrent && "bg-green-50 text-green-700",
                    !isComplete && !isCurrent && "bg-slate-100 text-slate-600"
                  )}
                >
                  {isComplete && <CheckCircle2 className="h-3 w-3" />}
                  <span>{section.title}</span>
                  <span className="text-slate-400">
                    ({answeredInSection}/{sectionQuestions.length})
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Question Card */}
      <div className="mx-auto max-w-4xl px-4 py-8">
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
                  {currentQuestion?.section}
                </span>
              </div>
              <h2 className="text-2xl font-bold leading-tight">{currentQuestion?.prompt}</h2>
              {currentQuestion?.type === "multi" && currentQuestion.maxSelections && (
                <p className="text-sm text-slate-500 mt-2">
                  Select up to {currentQuestion.maxSelections} options
                </p>
              )}
            </div>

            <div className="space-y-3">
              {currentQuestion?.options.map((option) => {
                const isMultiSelect = currentQuestion.type === "multi";
                const currentSelections = isMultiSelect 
                  ? (multiSelectResponses[currentQuestion.id] || [])
                  : [];
                const isSelected = isMultiSelect
                  ? currentSelections.includes(option.id)
                  : responses[currentQuestion.id] === option.id;
                const isMaxReached = isMultiSelect && 
                  currentSelections.length >= (currentQuestion.maxSelections || 2) &&
                  !isSelected;

                return (
                  <button
                    key={option.id}
                    onClick={() => {
                      if (isMultiSelect) {
                        handleMultiSelectToggle(currentQuestion.id, option.id);
                      } else {
                        handleAnswer(currentQuestion.id, option.id);
                      }
                    }}
                    disabled={isMaxReached}
                    className={clsx(
                      "w-full p-4 rounded-xl border-2 text-left transition-all duration-200",
                      isSelected
                        ? "border-[var(--color-electric)] bg-[var(--color-electric)]/5 shadow-md"
                        : isMaxReached
                        ? "border-slate-100 bg-slate-50 opacity-50 cursor-not-allowed"
                        : "border-slate-200 hover:border-slate-300 hover:shadow-sm"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <div className={clsx(
                        "w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0",
                        isSelected
                          ? "border-[var(--color-electric)] bg-[var(--color-electric)]"
                          : "border-slate-300"
                      )}>
                        {isSelected && (
                          <CheckCircle2 className="h-4 w-4 text-white" />
                        )}
                      </div>
                      <span className="font-medium text-slate-900">{option.label}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex justify-between mt-6">
          <button
            onClick={handlePrevious}
            disabled={!canGoBack}
            className={clsx(
              "flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition",
              canGoBack
                ? "bg-white border-2 border-slate-200 hover:border-slate-300 text-slate-700"
                : "bg-slate-100 text-slate-400 cursor-not-allowed"
            )}
          >
            <ArrowLeft className="h-5 w-5" />
            Previous
          </button>

          <button
            onClick={handleNext}
            disabled={!canProceed}
            className={clsx(
              "flex items-center gap-2 px-8 py-3 rounded-xl font-medium transition",
              canProceed
                ? "bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-sky)] text-white shadow-lg hover:shadow-xl"
                : "bg-slate-100 text-slate-400 cursor-not-allowed"
            )}
          >
            {isLastQuestion ? (
              <>
                Complete Assessment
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

