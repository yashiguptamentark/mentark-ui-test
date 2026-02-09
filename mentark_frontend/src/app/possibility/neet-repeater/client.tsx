"use client";

import { useMemo, useState, useCallback, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import { ArrowLeft, ArrowRight, CheckCircle2, Sparkles, Heart, Brain, Target, Clock, AlertCircle } from "lucide-react";
import { neetPossibilityQuestionsRepeater } from "@/lib/possibility/neet";
import type { NEETPossibilityResponses, Likert4 } from "@/lib/possibility/neet/types";
import { validatePossibilityResponses, getValidationMessage } from "@/lib/utils/validation";
import { 
  saveProgress, 
  loadProgress, 
  clearProgress, 
  trackSectionTime, 
  calculateTotalTime, 
  formatTime,
  type ProgressData 
} from "@/lib/utils/progress-tracking";
import { retryWithBackoff, isOnline, addToOfflineQueue } from "@/lib/utils/offline-handler";
import { generateSessionId, trackSession, isDuplicateSubmission } from "@/lib/utils/session-tracking";

const sectionIcons: Record<string, React.ReactNode> = {
  "Preparation Endurance & Fatigue": <Target className="h-5 w-5" />,
  "Medical Learning Alignment": <Brain className="h-5 w-5" />,
  "Pressure, Identity & Emotional Load": <Heart className="h-5 w-5" />,
  "Execution & Life Stability": <Sparkles className="h-5 w-5" />,
  "Interests & Human Orientation": <Heart className="h-5 w-5" />,
};

const sectionColors: Record<string, string> = {
  "Preparation Endurance & Fatigue": "from-orange-400 to-red-500",
  "Medical Learning Alignment": "from-[var(--color-rose)] to-pink-500",
  "Pressure, Identity & Emotional Load": "from-purple-400 to-pink-500",
  "Execution & Life Stability": "from-blue-400 to-cyan-500",
  "Interests & Human Orientation": "from-emerald-400 to-teal-500",
};

export default function NEETRepeaterPossibilityQuestionsClient() {
  const router = useRouter();
  const isDev = process.env.NODE_ENV !== "production";

  const allQuestions = neetPossibilityQuestionsRepeater;
  const attemptType = 'repeater';
  
  // Load saved progress on mount
  const savedProgress = useMemo(() => loadProgress('neet-repeater' as any, attemptType), []);
  const startTimeRef = useRef((savedProgress as any)?.startTime || Date.now());
  const sectionTimesRef = useRef<Record<string, number>>((savedProgress as any)?.sectionTimes || {});
  const lastSectionRef = useRef<string>('');
  const lastSectionTimeRef = useRef<number>(Date.now());
  
  const [idx, setIdx] = useState((savedProgress as any)?.currentIndex || 0);
  const questions = allQuestions;
  const [responses, setResponses] = useState<NEETPossibilityResponses>((savedProgress as any)?.responses || {});
  const [selectedMultiOptions, setSelectedMultiOptions] = useState<Record<string, Likert4[]>>((savedProgress as any)?.multiSelectResponses || {});
  const [validationError, setValidationError] = useState<string>('');
  const [timeSpent, setTimeSpent] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const current = questions[idx];
  const isLast = idx === questions.length - 1;
  const progress = Math.round(((idx + 1) / questions.length) * 100);

  // Save progress periodically
  useEffect(() => {
    const interval = setInterval(() => {
      const progressData: ProgressData = {
        currentIndex: idx,
        responses,
        multiSelectResponses: selectedMultiOptions,
        startTime: startTimeRef.current,
        sectionTimes: sectionTimesRef.current,
        lastSavedAt: Date.now(),
      };
      saveProgress('neet-repeater' as any, attemptType, progressData);
    }, 5000);

    return () => clearInterval(interval);
  }, [idx, responses, selectedMultiOptions, attemptType]);

  // Track section time
  useEffect(() => {
    if (current?.section && current.section !== lastSectionRef.current) {
      if (lastSectionRef.current) {
        const timeInSection = Date.now() - lastSectionTimeRef.current;
        trackSectionTime(
          sectionTimesRef.current,
          lastSectionRef.current,
          Math.round(timeInSection / 1000)
        );
      }
      lastSectionRef.current = current.section;
      lastSectionTimeRef.current = Date.now();
    }
  }, [current?.section]);

  const handleAnswer = useCallback((optId: Likert4) => {
    if (current.isMultiSelect) {
      setSelectedMultiOptions(prev => {
        const current = prev[questions[idx].id] || [];
        const updated = current.includes(optId)
          ? current.filter(id => id !== optId)
          : [...current, optId];
        return { ...prev, [questions[idx].id]: updated };
      });
    } else {
      setResponses(prev => ({ ...prev, [questions[idx].id]: optId }));
    }
  }, [current, idx, questions]);

  const canNext = useMemo(() => {
    if (current.isMultiSelect) {
      const selected = selectedMultiOptions[current.id] || [];
      return selected.length > 0;
    }
    return !!responses[current.id];
  }, [current, responses, selectedMultiOptions]);

  const onNext = useCallback(async () => {
    if (!canNext && !isLast) {
      setValidationError('Please select an answer before continuing.');
      return;
    }

    const i = idx;
    const isLastQuestion = i === questions.length - 1;
    
    // Track time spent
    if (lastSectionRef.current) {
      const timeInSection = Date.now() - lastSectionTimeRef.current;
      trackSectionTime(
        sectionTimesRef.current,
        lastSectionRef.current,
        Math.round(timeInSection / 1000)
      );
    }
    
    if (!isLastQuestion) {
      setIdx((i: number) => Math.min(questions.length - 1, i + 1));
      lastSectionTimeRef.current = Date.now();
      setValidationError('');
      return;
    }

    // Finalize multi-select responses
    const finalResponses: NEETPossibilityResponses = { ...responses };
    Object.entries(selectedMultiOptions).forEach(([qid, opts]) => {
      if (opts.length > 0) {
        finalResponses[qid] = opts;
      }
    });

    // Validate all questions are answered
    const questionIds = questions.map(q => q.id);
    const validation = validatePossibilityResponses(finalResponses, questionIds);
    
    if (!validation.isValid) {
      setValidationError(getValidationMessage(validation));
      const firstMissing = questions.findIndex(q => validation.missingQuestions.includes(q.id));
      if (firstMissing >= 0) {
        setIdx(firstMissing);
      }
      return;
    }

    setIsSubmitting(true);
    setValidationError('');

    try {
      // Check for duplicate submission
      const duplicateCheck = isDuplicateSubmission('neet', 'possibility', attemptType, finalResponses);
      if (duplicateCheck.isDuplicate) {
        setValidationError('This submission appears to be a duplicate. Please wait a moment and try again.');
        setIsSubmitting(false);
        return;
      }
      
      // Generate session ID
      const sessionId = generateSessionId('neet', 'possibility', attemptType);
      sessionStorage.setItem('neet-repeater-possibility-session-id', sessionId);
      
      // Store responses
      sessionStorage.setItem("neet-repeater-possibility-responses", JSON.stringify(finalResponses));
      
      // Track session
      trackSession(sessionId, 'neet', 'possibility', attemptType, finalResponses);
      
      // Clear progress after successful submission
      clearProgress('neet-repeater' as any, attemptType);
      
      // Get anonymous ID
      let anonymousId = sessionStorage.getItem("anonymous_id");
      if (!anonymousId) {
        anonymousId = `anon_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        sessionStorage.setItem("anonymous_id", anonymousId);
      }
      
      // Process results via API
      if (isOnline()) {
        try {
          await retryWithBackoff(async () => {
            const response = await fetch("/api/possibility/neet-repeater/process", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                responses: finalResponses,
              }),
            });
            
            if (!response.ok) {
              throw new Error(`HTTP ${response.status}`);
            }

            const result = await response.json();
            sessionStorage.setItem("neet-repeater-possibility-result", JSON.stringify(result));
          }, 3, 2000);
        } catch (persistError) {
          console.warn("API call failed, adding to offline queue:", persistError);
          addToOfflineQueue({
            url: "/api/possibility/neet-repeater/process",
            method: "POST",
            body: {
              responses: finalResponses,
            },
          });
        }
      }
      
      router.push(`/possibility/neet-repeater/analytics`);
    } catch (error) {
      console.error("Error processing responses:", error);
      setValidationError("An error occurred. Please try again.");
      setIsSubmitting(false);
    }
  }, [canNext, isLast, questions, responses, selectedMultiOptions, router, attemptType]);

  const onPrev = useCallback(() => {
    setIdx((i: number) => Math.max(0, i - 1));
  }, []);

  const sectionColor = sectionColors[current?.section] || "from-[var(--color-rose)] to-pink-500";
  const isMultiSelected = (optId: Likert4) => 
    current.isMultiSelect && (selectedMultiOptions[current.id] || []).includes(optId);
  const isSingleSelected = (optId: Likert4) => 
    !current.isMultiSelect && responses[current.id] === optId;

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-amber-50">
      {/* Header */}
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-rose-100 shadow-sm"
      >
        <div className="mx-auto max-w-4xl px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.back()}
              className="flex items-center gap-2 text-slate-600 hover:text-[var(--color-rose)] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="text-sm font-medium">Back</span>
            </button>
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-[var(--color-rose)]" />
              <h1 className="text-lg font-bold text-slate-800">NEET Repeater Possibility</h1>
            </div>
            <div className="text-sm text-slate-500 font-medium">
              {idx + 1} / {questions.length}
            </div>
          </div>
        </div>
      </motion.header>

      {/* Progress Bar */}
      <div className="mx-auto max-w-4xl px-4 py-2">
        <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
          <motion.div
            className={`h-full bg-gradient-to-r ${sectionColor} rounded-full`}
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-4xl px-4 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl shadow-lg p-8"
          >
            {/* Section Header */}
            <div className="flex items-center gap-3 mb-6">
              <div className={`p-2 rounded-lg bg-gradient-to-br ${sectionColor} text-white`}>
                {sectionIcons[current.section]}
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">{current.section}</p>
                <p className="text-xs text-slate-400">Question {idx + 1} of {questions.length}</p>
              </div>
            </div>

            {/* Question */}
            <h2 className="text-2xl font-bold text-slate-800 mb-6 leading-tight">
              {current.prompt}
            </h2>

            {/* Options */}
            <div className="space-y-3 mb-6">
              {current.options.map((opt) => {
                const isSelected = current.isMultiSelect ? isMultiSelected(opt.id) : isSingleSelected(opt.id);
                return (
                  <motion.button
                    key={opt.id}
                    onClick={() => handleAnswer(opt.id)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={clsx(
                      "w-full text-left p-4 rounded-xl border-2 transition-all",
                      isSelected
                        ? `border-[var(--color-rose)] bg-rose-50`
                        : "border-slate-200 hover:border-slate-300 bg-white"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      {current.isMultiSelect ? (
                        <div className={clsx(
                          "w-5 h-5 rounded border-2 flex items-center justify-center",
                          isSelected ? "border-[var(--color-rose)] bg-[var(--color-rose)]" : "border-slate-300"
                        )}>
                          {isSelected && <CheckCircle2 className="h-4 w-4 text-white" />}
                        </div>
                      ) : (
                        <div className={clsx(
                          "w-5 h-5 rounded-full border-2 flex items-center justify-center",
                          isSelected ? "border-[var(--color-rose)]" : "border-slate-300"
                        )}>
                          {isSelected && <div className="w-3 h-3 rounded-full bg-[var(--color-rose)]" />}
                        </div>
                      )}
                      <span className={clsx(
                        "font-medium",
                        isSelected ? "text-slate-800" : "text-slate-600"
                      )}>
                        {opt.label}
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* Validation Error */}
            {validationError && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-4 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center gap-2"
              >
                <AlertCircle className="h-5 w-5 text-red-500" />
                <p className="text-sm text-red-700">{validationError}</p>
              </motion.div>
            )}

            {/* Navigation */}
            <div className="flex items-center justify-between pt-6 border-t border-slate-200">
              <button
                onClick={onPrev}
                disabled={idx === 0}
                className={clsx(
                  "flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all",
                  idx === 0
                    ? "text-slate-400 cursor-not-allowed"
                    : "text-slate-600 hover:bg-slate-100"
                )}
              >
                <ArrowLeft className="h-4 w-4" />
                Previous
              </button>

              <button
                onClick={onNext}
                disabled={!canNext || isSubmitting}
                className={clsx(
                  "flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-white transition-all",
                  !canNext || isSubmitting
                    ? "bg-slate-400 cursor-not-allowed"
                    : `bg-gradient-to-r ${sectionColor} hover:shadow-lg`
                )}
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Processing...
                  </>
                ) : isLast ? (
                  <>
                    Submit
                    <CheckCircle2 className="h-4 w-4" />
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





