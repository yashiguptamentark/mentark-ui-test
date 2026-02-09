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
  Sparkles,
  Users,
  TrendingUp,
  Lightbulb,
  Compass,
} from "lucide-react";
import clsx from "clsx";
import { baY2Questions, BAY2Question, BAY2Responses, Likert4 } from "@/lib/analytics/ba-general-y2";

type SectionInfo = {
  id: string;
  title: string;
  icon: React.ReactNode;
  color: string;
  questions: BAY2Question[];
};

const sections: SectionInfo[] = [
  {
    id: "academic",
    title: "Academic Engagement & Learning Style",
    icon: <Brain className="h-5 w-5" />,
    color: "from-[var(--color-electric)] to-[var(--color-sky)]",
    questions: baY2Questions.filter(q => q.section === "Academic Engagement & Learning Style"),
  },
  {
    id: "exploration",
    title: "Exploration & Curiosity",
    icon: <Sparkles className="h-5 w-5" />,
    color: "from-[var(--color-mint)] to-[var(--color-electric)]",
    questions: baY2Questions.filter(q => q.section === "Exploration & Curiosity"),
  },
  {
    id: "initiative",
    title: "Initiative & Self-Direction",
    icon: <Target className="h-5 w-5" />,
    color: "from-[var(--color-rose)] to-[var(--color-amber)]",
    questions: baY2Questions.filter(q => q.section === "Initiative & Self-Direction"),
  },
  {
    id: "social",
    title: "Social & Real-World Orientation",
    icon: <Users className="h-5 w-5" />,
    color: "from-[var(--color-amber)] to-[var(--color-orange)]",
    questions: baY2Questions.filter(q => q.section === "Social & Real-World Orientation"),
  },
  {
    id: "structure",
    title: "Structure & Discipline",
    icon: <BookOpen className="h-5 w-5" />,
    color: "from-purple-500 to-pink-500",
    questions: baY2Questions.filter(q => q.section === "Structure & Discipline"),
  },
  {
    id: "future",
    title: "Future Orientation & Clarity",
    icon: <TrendingUp className="h-5 w-5" />,
    color: "from-blue-500 to-cyan-500",
    questions: baY2Questions.filter(q => q.section === "Future Orientation & Clarity"),
  },
  {
    id: "interest",
    title: "Interest & Passion Signals",
    icon: <Lightbulb className="h-5 w-5" />,
    color: "from-green-500 to-emerald-500",
    questions: baY2Questions.filter(q => q.section === "Interest & Passion Signals"),
  },
];

export default function BAGeneralY2Page() {
  const router = useRouter();
  const [currentSection, setCurrentSection] = useState(0);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [responses, setResponses] = useState<BAY2Responses>({});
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
      setMultiSelectResponses(prev => ({ ...prev, [questionId]: value as string[] }));
      setResponses(prev => ({ ...prev, [questionId]: value as Likert4[] }));
    } else {
      setResponses(prev => ({ ...prev, [questionId]: value as Likert4 }));
    }
  }, [currentQuestion]);

  const handleMultiSelectToggle = useCallback((questionId: string, optionId: string) => {
    const current = multiSelectResponses[questionId] || [];
    const maxSelections = currentQuestion?.maxSelections || 2;
    
    if (current.includes(optionId)) {
      const updated = current.filter(id => id !== optionId) as Likert4[];
      setMultiSelectResponses(prev => ({ ...prev, [questionId]: updated }));
      setResponses(prev => ({ ...prev, [questionId]: updated }));
    } else {
      if (current.length < maxSelections) {
        const updated = [...current, optionId] as Likert4[];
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
      sessionStorage.setItem("ba-y2-responses", JSON.stringify(responses));

      const response = await fetch("/api/analytics/ba-y2/complete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ responses }),
      });

      if (!response.ok) {
        throw new Error("Analytics computation failed");
      }

      const analytics = await response.json();
      sessionStorage.setItem("ba-y2-analytics", JSON.stringify(analytics));

      router.push("/graduate-analytics/ba-general-y2/results");
    } catch (error) {
      console.error("BA Y2 completion failed:", error);
      router.push("/graduate-analytics/ba-general-y2/results?error=true");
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
              <div className="h-3 bg-slate-200 rounded-full overflow-hidden shadow-inner">
                <motion.div
                  className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 shadow-sm"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.3, ease: "easeOut" as any }}
                />
              </div>
              <p className="text-xs text-slate-500 mt-1.5 text-center font-medium">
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
      <div className="bg-gradient-to-r from-slate-50 to-blue-50 border-b border-slate-200">
        <div className="mx-auto max-w-4xl px-4 py-4">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {sections.map((section, idx) => {
              const sectionQuestions = section.questions;
              const answeredInSection = sectionQuestions.filter(q => responses[q.id] !== undefined).length;
              const isComplete = answeredInSection === sectionQuestions.length;
              const isCurrent = idx === currentSection;
              
              return (
                <motion.div
                  key={section.id}
                  whileHover={{ scale: 1.05 }}
                  className={clsx(
                    "flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition cursor-pointer",
                    isCurrent && "bg-white shadow-md border-2 border-blue-300",
                    isComplete && !isCurrent && "bg-green-50 text-green-700 border border-green-200",
                    !isComplete && !isCurrent && "bg-white text-slate-600 border border-slate-200 hover:border-slate-300"
                  )}
                  onClick={() => {
                    if (isComplete || idx < currentSection) {
                      setCurrentSection(idx);
                      setCurrentQuestionIndex(0);
                    }
                  }}
                >
                  {isComplete && <CheckCircle2 className="h-3.5 w-3.5 text-green-600" />}
                  <span className={isCurrent ? "font-semibold" : ""}>{section.title}</span>
                  <span className={clsx(
                    "text-xs",
                    isCurrent ? "text-blue-600 font-semibold" : "text-slate-400"
                  )}>
                    ({answeredInSection}/{sectionQuestions.length})
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Welcome Message (First Question Only) */}
      {currentSection === 0 && currentQuestionIndex === 0 && Object.keys(responses).length === 0 && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto max-w-4xl px-4 py-6 mb-4"
        >
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-6 border border-blue-200">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-blue-500 rounded-xl text-white">
                <Compass className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 mb-2">Welcome to BA General Year 2 Analytics</h3>
                <p className="text-slate-700 text-sm leading-relaxed">
                  This assessment helps you understand your exploration readiness, foundation building patterns, and clarity development. 
                  There are 40 questions across 7 sections. Take your time and answer honestly.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Question Card */}
      <div className="mx-auto max-w-4xl px-4 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${currentSection}-${currentQuestionIndex}`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="bg-white rounded-3xl p-10 shadow-xl border border-slate-200 hover:shadow-2xl transition-shadow"
          >
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <div className={clsx("p-3 rounded-xl bg-gradient-to-r text-white shadow-md", currentSectionData.color)}>
                  {currentSectionData.icon}
                </div>
                <div>
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">
                    {currentQuestion?.section}
                  </span>
                  <span className="text-xs text-slate-400">
                    Question {currentQuestionIndex + 1} of {currentSectionData.questions.length}
                  </span>
                </div>
              </div>
              <h2 className="text-3xl font-bold text-slate-900 leading-tight">
                {currentQuestion?.prompt}
              </h2>
              {currentQuestion?.type === "multi" && currentQuestion.maxSelections && (
                <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50 border border-blue-200 rounded-lg">
                  <span className="text-sm font-medium text-blue-700">
                    Select up to {currentQuestion.maxSelections}
                  </span>
                  {currentQuestion.type === "multi" && (multiSelectResponses[currentQuestion.id] || []).length > 0 && (
                    <span className="text-xs text-blue-600">
                      ({(multiSelectResponses[currentQuestion.id] || []).length} selected)
                    </span>
                  )}
                </div>
              )}
            </div>

            <div className="space-y-3 mb-8">
              {currentQuestion?.options.map((option, optIdx) => {
                const isSelected = currentQuestion.type === "multi"
                  ? (multiSelectResponses[currentQuestion.id] || []).includes(option.id)
                  : responses[currentQuestion.id] === option.id;
                
                const isDisabled = currentQuestion.type === "multi" && 
                  !isSelected && 
                  (multiSelectResponses[currentQuestion.id] || []).length >= (currentQuestion.maxSelections || 2);

                return (
                  <motion.button
                    key={option.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: optIdx * 0.05 }}
                    onClick={() => {
                      if (currentQuestion.type === "multi") {
                        handleMultiSelectToggle(currentQuestion.id, option.id);
                      } else {
                        handleAnswer(currentQuestion.id, option.id);
                      }
                    }}
                    disabled={isDisabled}
                    whileHover={!isDisabled ? { scale: 1.02, x: 4 } : {}}
                    whileTap={!isDisabled ? { scale: 0.98 } : {}}
                    className={clsx(
                      "w-full text-left p-5 rounded-xl border-2 transition-all relative overflow-hidden",
                      isSelected
                        ? "border-blue-500 bg-gradient-to-r from-blue-50 to-cyan-50 shadow-md"
                        : "border-slate-200 hover:border-blue-300 bg-white hover:bg-slate-50",
                      isDisabled && "opacity-50 cursor-not-allowed hover:scale-100"
                    )}
                  >
                    {isSelected && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute top-0 right-0 w-8 h-8 bg-blue-500 rounded-bl-xl flex items-center justify-center"
                      >
                        <CheckCircle2 className="h-5 w-5 text-white" />
                      </motion.div>
                    )}
                    <div className="flex items-center gap-4">
                      <div className={clsx(
                        "w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all",
                        isSelected
                          ? "border-blue-500 bg-blue-500"
                          : "border-slate-300 bg-white"
                      )}>
                        {isSelected && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                          >
                            <CheckCircle2 className="h-4 w-4 text-white" />
                          </motion.div>
                        )}
                        {!isSelected && (
                          <div className="w-2 h-2 rounded-full bg-slate-300" />
                        )}
                      </div>
                      <span className={clsx(
                        "font-medium text-base",
                        isSelected ? "text-blue-900" : "text-slate-900"
                      )}>
                        {option.label}
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between pt-8 border-t border-slate-200">
              <button
                onClick={handlePrevious}
                disabled={!canGoBack}
                className={clsx(
                  "flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition shadow-sm",
                  canGoBack
                    ? "bg-slate-100 text-slate-700 hover:bg-slate-200 hover:shadow-md"
                    : "bg-slate-50 text-slate-400 cursor-not-allowed"
                )}
              >
                <ArrowLeft className="h-5 w-5" />
                Previous
              </button>

              <div className="text-sm text-slate-500 font-medium">
                Section {currentSection + 1} of {sections.length}
              </div>

              <button
                onClick={handleNext}
                disabled={!canProceed}
                className={clsx(
                  "flex items-center gap-2 px-8 py-3 rounded-xl font-medium text-white transition",
                  canProceed
                    ? "bg-gradient-to-r from-blue-500 to-cyan-500 shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]"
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
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

