"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Loader2, CheckCircle2, Check, Sparkles, Brain, BookOpen } from "lucide-react";
import clsx from "clsx";
import { GraduateContext, Stream } from "@/lib/types/graduate";
import { getDegreeConfig, getStreamLabel } from "@/lib/data/graduate-data";
import { mapStreamToBranch, mapStreamToBranchCode, isStreamSupported } from "@/lib/utils/streamMapper";
import {
  isMultiSelectQuestion,
  getMaxSelections,
  toggleMultiSelectOption,
  formatMultiSelectResponse,
  parseMultiSelectResponse
} from "@/lib/utils/multiSelectHandler";
import { v4 as uuidv4 } from "uuid";
import { logger } from "@/lib/utils/logger";

// Question structure matching database
interface Question {
  question_id: string;
  text: string;
  category: string;
  domain?: string | null;
  branch?: string | null;
  year?: number | null;
  options: QuestionOption[];
}

interface QuestionOption {
  option_id: string;
  label: string;
  text: string;
  display_order: number;
}

export default function QuestionsClient() {
  const router = useRouter();
  const renderCount = useRef(0);
  const isMounted = useRef(false);

  // CRITICAL: Only render after client-side mount to prevent hydration mismatches
  const [isClient, setIsClient] = useState(false);

  const [context, setContext] = useState<GraduateContext | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [options, setOptions] = useState<QuestionOption[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [responses, setResponses] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Set isClient to true only after mount
  useEffect(() => {
    setIsClient(true);
    isMounted.current = true;
    console.log('[HYDRATION DEBUG] QuestionsClient mounted on CLIENT');
  }, []);

  // Log every render to track hydration
  renderCount.current += 1;
  const isServer = typeof window === 'undefined';

  console.log('[HYDRATION DEBUG] QuestionsClient rendering', {
    renderCount: renderCount.current,
    isServer,
    isMounted: isMounted.current,
    loading,
    hasContext: !!context,
    questionsCount: questions.length,
    timestamp: new Date().toISOString(),
  });

  if (typeof window !== 'undefined' && !isMounted.current) {
    isMounted.current = true;
    console.log('[HYDRATION DEBUG] QuestionsClient mounted on CLIENT');
  }

  // Load context and questions - ONLY AFTER CLIENT MOUNT
  useEffect(() => {
    // CRITICAL: Only run this effect after client-side mount
    if (!isClient) return;

    const stored = sessionStorage.getItem('graduate-context');
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as GraduateContext;
        setContext(parsed);

        // Check if stream is supported
        if (!isStreamSupported(parsed.stream)) {
          setError('Career Stimulation Engine is currently only available for Engineering streams (CSE, Mechanical, Electrical, Electronics), Commerce streams (B.Com, BBA, BA Economics), BA Sociology, BA Psychology, BA Political Science, B.Sc. Computer Science, B.Sc. Biotechnology / Life Sciences, and B.Sc. Mathematics.');
          setLoading(false);
          return;
        }

        // Validate context has required fields
        if (!parsed.stream || !parsed.year) {
          setError('Missing context information: stream or year not set');
          setLoading(false);
          return;
        }

        // Load questions from database using parsed context directly
        const loadQuestions = async () => {
          try {
            // Map stream to branch code for database query
            const branchCode = mapStreamToBranchCode(parsed.stream);
            if (!branchCode) {
              setError('Invalid stream selected');
              setLoading(false);
              return;
            }

            // Fetch questions from API
            const streamParam =
              (branchCode === 'BA' ||
                parsed.stream === 'computer_science' ||
                parsed.stream === 'biotechnology')
                ? `&stream=${parsed.stream}`
                : '';
            const response = await fetch(
              `/api/career-stimulation/questions?branch=${branchCode}&year=${parsed.year}${streamParam}`
            );

            if (!response.ok) {
              let errorData: any = {};
              try {
                const text = await response.text();
                if (text) {
                  errorData = JSON.parse(text);
                }
              } catch (parseError) {
                errorData = { error: `HTTP ${response.status}: ${response.statusText}` };
              }

              if (errorData.error === 'Database not configured') {
                const setupMsg = errorData.setup_instructions
                  ? `\n\nSetup Instructions:\n1. ${errorData.setup_instructions.step1}\n2. ${errorData.setup_instructions.step2}\n   - ${errorData.setup_instructions.variables.SUPABASE_URL}\n   - ${errorData.setup_instructions.variables.SUPABASE_SERVICE_ROLE_KEY}`
                  : '';
                throw new Error(`${errorData.error}: ${errorData.details || 'Missing Supabase configuration'}${setupMsg}`);
              }

              throw new Error(errorData.error || `Failed to fetch questions (HTTP ${response.status})`);
            }

            let data: any;
            try {
              const text = await response.text();
              if (!text) {
                throw new Error('Empty response from questions API');
              }
              data = JSON.parse(text);
            } catch (parseError) {
              logger.error('Failed to parse questions response JSON', parseError instanceof Error ? parseError : new Error(String(parseError)));
              throw new Error('Invalid response format from questions API');
            }

            if (!data.success || !data.questions) {
              throw new Error('Invalid response from questions API');
            }

            // Validate questions array
            if (!Array.isArray(data.questions)) {
              throw new Error('Questions must be an array');
            }

            // Log question structure for debugging
            console.log('[Questions Loaded]', {
              totalQuestions: data.questions.length,
              questionIds: data.questions.map((q: any) => q.question_id),
              question8: data.questions[7] ? {
                question_id: data.questions[7].question_id,
                text: data.questions[7].text?.substring(0, 50),
                optionsCount: data.questions[7].options?.length,
              } : 'Question 8 not found',
            });

            setQuestions(data.questions);
            setLoading(false);
          } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to load questions');
            setLoading(false);
          }
        };

        loadQuestions();
      } catch {
        setError('Failed to load context');
        setLoading(false);
      }
    } else {
      setError('No context found. Please start from the Graduate Analytics page.');
      setLoading(false);
    }
  }, [isClient, router]); // Added isClient to dependencies

  const handleOptionSelect = (questionId: string, optionId: string) => {
    console.log('[handleOptionSelect] Called', { questionId, optionId });
    const currentQuestion = questions.find(q => q.question_id === questionId);
    if (!currentQuestion) {
      console.warn('[handleOptionSelect] Question not found:', questionId);
      return;
    }

    if (isMultiSelectQuestion(currentQuestion)) {
      console.log('[handleOptionSelect] Multi-select question');
      const currentSelections = parseMultiSelectResponse(responses[questionId] || '[]');
      const maxSelections = getMaxSelections(currentQuestion);

      if (currentSelections.includes(optionId)) {
        const newSelections = toggleMultiSelectOption(currentSelections, optionId);
        setResponses(prev => {
          const updated = {
            ...prev,
            [questionId]: formatMultiSelectResponse(questionId, newSelections),
          };
          console.log('[handleOptionSelect] Updated responses (multi-select toggle):', updated[questionId]);
          return updated;
        });
      }
      else if (!maxSelections || currentSelections.length < maxSelections) {
        const newSelections = toggleMultiSelectOption(currentSelections, optionId);
        setResponses(prev => {
          const updated = {
            ...prev,
            [questionId]: formatMultiSelectResponse(questionId, newSelections),
          };
          console.log('[handleOptionSelect] Updated responses (multi-select add):', updated[questionId]);
          return updated;
        });
      }
    } else {
      console.log('[handleOptionSelect] Single-select question');
      setResponses(prev => {
        const updated = {
          ...prev,
          [questionId]: optionId,
        };
        console.log('[handleOptionSelect] Updated responses (single-select):', updated[questionId]);
        return updated;
      });
    }
  };

  const handleNext = () => {
    console.log('[handleNext] Called', {
      currentQuestionIndex,
      questionsLength: questions.length,
      canAdvance: currentQuestionIndex < questions.length - 1,
      currentQuestionId: questions[currentQuestionIndex]?.question_id,
    });

    if (currentQuestionIndex < questions.length - 1) {
      const nextIndex = currentQuestionIndex + 1;
      console.log('[handleNext] Advancing from', currentQuestionIndex, 'to', nextIndex);
      setCurrentQuestionIndex(prev => {
        const newIndex = prev + 1;
        console.log('[handleNext] State update: prev =', prev, 'newIndex =', newIndex);
        return newIndex;
      });
    } else {
      console.log('[handleNext] Already on last question, cannot advance');
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const handleSubmit = useCallback(async () => {
    if (!context || !context.stream || !context.year) {
      setError('Missing required context information');
      return;
    }

    const branch = mapStreamToBranch(context.stream);
    if (!branch) {
      setError('Invalid stream selected');
      return;
    }

    const unansweredQuestions = questions.filter(q => {
      const response = responses[q.question_id];
      if (!response) return true;
      if (isMultiSelectQuestion(q)) {
        const selections = parseMultiSelectResponse(response);
        return selections.length === 0;
      }
      return false;
    });

    if (unansweredQuestions.length > 0) {
      setError(`Please answer all questions. ${unansweredQuestions.length} remaining.`);
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const userId = uuidv4();
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3 * 60 * 1000);

      let response: Response;
      try {
        response = await fetch('/api/career-stimulation/execute', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            user_id: userId,
            branch: branch,
            stream: context.stream,
            year: context.year,
            responses: responses,
            user_context: { consent_given: true },
          }),
          signal: controller.signal,
        });
      } catch (fetchError) {
        clearTimeout(timeoutId);
        if (fetchError instanceof Error && fetchError.name === 'AbortError') {
          throw new Error('Request timed out after 3 minutes. Please try again.');
        }
        throw fetchError;
      }
      clearTimeout(timeoutId);

      if (!response.ok) {
        let errorData: any = {};
        try {
          const text = await response.text();
          if (text) errorData = JSON.parse(text);
        } catch {
          errorData = { error: `HTTP ${response.status}: ${response.statusText}` };
        }
        throw new Error(errorData.error || `Failed to execute career simulation (HTTP ${response.status})`);
      }

      let result: any;
      try {
        const text = await response.text();
        if (!text) throw new Error('Empty response from server');
        result = JSON.parse(text);
      } catch (parseError) {
        logger.error('Failed to parse response JSON', parseError instanceof Error ? parseError : new Error(String(parseError)));
        throw new Error('Invalid response format from server');
      }

      try {
        // Store user ID using hybrid approach (cookie + sessionStorage)
        const { setUserId } = await import('@/lib/utils/user-storage');
        setUserId(userId);
        if (result.composed_output) sessionStorage.setItem('career-simulation-composed-output', JSON.stringify(result.composed_output));
        if (result.execution_id) sessionStorage.setItem('career-simulation-execution-id', result.execution_id);

        const stream = context?.stream;
        const year = context?.year || 1;

        // Store year in sessionStorage for results pages
        sessionStorage.setItem('career-simulation-academic-year', year.toString());

        if (stream === ('bba' as Stream)) {
          // Route to deep dive path-selection for superior AI-generated career simulations
          if (year === 1) router.push('/graduate-analytics/bba-y1/path-selection');
          else if (year === 2) router.push('/graduate-analytics/bba-y2/path-selection');
          else if (year === 3) router.push('/graduate-analytics/bba-y3/path-selection');
          else router.push('/graduate-analytics/results/bba');
        } else if (stream === ('bcom' as Stream)) {
          // Route to deep dive path-selection for superior AI-generated career simulations
          if (year === 1) router.push('/graduate-analytics/commerce-y1/path-selection');
          else if (year === 2) router.push('/graduate-analytics/commerce-y2/path-selection');
          else if (year === 3) router.push('/graduate-analytics/commerce-y3/path-selection');
          else router.push('/graduate-analytics/results/commerce');
        } else if (stream === ('physics' as Stream)) {
          // Route to deep dive path-selection for superior AI-generated career simulations
          if (year === 1) router.push('/graduate-analytics/bsc-physics-y1/path-selection');
          else if (year === 2) router.push('/graduate-analytics/bsc-physics-y2/path-selection');
          else if (year === 3) router.push('/graduate-analytics/bsc-physics-y3/path-selection');
          else router.push('/graduate-analytics/results/bsc-physics');
        } else if (stream === ('mathematics' as Stream)) {
          // Route to deep dive path-selection for superior AI-generated career simulations
          if (year === 1) router.push('/graduate-analytics/bsc-math-y1/path-selection');
          else if (year === 2) router.push('/graduate-analytics/bsc-math-y2/path-selection');
          else if (year === 3) router.push('/graduate-analytics/bsc-math-y3/path-selection');
          else router.push('/graduate-analytics/results/bsc-math-y1');
        } else if (stream === ('biotechnology' as Stream)) {
          // Route to deep dive path-selection for superior AI-generated career simulations
          if (year === 1) router.push('/graduate-analytics/bsc-bio-y1/path-selection');
          else if (year === 2) router.push('/graduate-analytics/bsc-bio-y2/path-selection');
          else if (year === 3) router.push('/graduate-analytics/bsc-bio-y3/path-selection');
          else router.push('/graduate-analytics/results/bsc-bio-y1');
        } else if (stream === ('computer_science' as Stream)) {
          // Route to deep dive path-selection for superior AI-generated career simulations
          if (year === 1) router.push('/graduate-analytics/bsc-cs-y1/path-selection');
          else if (year === 2) router.push('/graduate-analytics/bsc-cs-y2/path-selection');
          else if (year === 3) router.push('/graduate-analytics/bsc-cs-y3/path-selection');
          else router.push('/graduate-analytics/results/bsc-cs-y1');
        } else if (stream === ('chemistry' as Stream)) {
          // Route to deep dive path-selection for superior AI-generated career simulations
          if (year === 1) router.push('/graduate-analytics/bsc-chemistry-y1/path-selection');
          else if (year === 2) router.push('/graduate-analytics/bsc-chemistry-y2/path-selection');
          else if (year === 3) router.push('/graduate-analytics/bsc-chemistry-y3/path-selection');
          else router.push('/graduate-analytics/results/bsc-chemistry');
        } else if (stream === ('biology' as Stream)) {
          // Route to deep dive path-selection for superior AI-generated career simulations
          if (year === 1) router.push('/graduate-analytics/bsc-biology-y1/path-selection');
          else if (year === 2) router.push('/graduate-analytics/bsc-biology-y2/path-selection');
          else if (year === 3) router.push('/graduate-analytics/bsc-biology-y3/path-selection');
          else router.push('/graduate-analytics/results/bsc-biology');
        } else if (stream === ('mass_communication' as Stream)) {
          // JMC has a dedicated results page for all years
          router.push('/graduate-analytics/results/jmc');
        } else if (stream === ('pharmacy' as Stream) || stream === ('bpharm' as Stream)) {
          // B.Pharm has deep dive path-selection for all years with AI career simulations
          if (year === 1) router.push('/graduate-analytics/bpharm-y1/path-selection');
          else if (year === 2) router.push('/graduate-analytics/bpharm-y2/path-selection');
          else if (year === 3) router.push('/graduate-analytics/bpharm-y3/path-selection');
          else if (year === 4) router.push('/graduate-analytics/bpharm/path-selection');
          else router.push('/graduate-analytics/results/bpharm');
        } else if (stream === ('cs_it' as Stream)) {
          // CSE has deep dive path-selection for year 3, results for others
          if (year === 3) router.push('/graduate-analytics/engineering-y3/path-selection?branch=CSE');
          else if (year === 1) router.push('/graduate-analytics/results/engineering-cse-y1');
          else if (year === 2) router.push('/graduate-analytics/results/engineering-cse-y2');
          else if (year === 4) router.push('/graduate-analytics/results/engineering-cse-y4');
          else router.push('/graduate-analytics/results');
        } else if (stream === ('mechanical' as Stream)) {
          // Mechanical Engineering has deep dive path-selection for year 3, results for others
          if (year === 3) router.push('/graduate-analytics/engineering-y3/path-selection?branch=ME');
          else if (year === 1) router.push('/graduate-analytics/results/engineering-me-y1');
          else if (year === 2) router.push('/graduate-analytics/results/engineering-me-y2');
          else if (year === 4) router.push('/graduate-analytics/results/engineering-me-y4');
          else router.push('/graduate-analytics/results');
        } else if (stream === ('electrical' as Stream)) {
          // Electrical Engineering has deep dive path-selection for year 3, results for others
          if (year === 3) router.push('/graduate-analytics/engineering-y3/path-selection?branch=EE');
          else if (year === 1) router.push('/graduate-analytics/results/engineering-ee-y1');
          else if (year === 2) router.push('/graduate-analytics/results/engineering-ee-y2');
          else if (year === 4) router.push('/graduate-analytics/results/engineering-ee-y4');
          else router.push('/graduate-analytics/results');
        } else if (stream === ('electronics' as Stream)) {
          // Electronics Engineering has deep dive path-selection for year 3, results for others
          if (year === 3) router.push('/graduate-analytics/engineering-y3/path-selection?branch=ECE');
          else if (year === 1) router.push('/graduate-analytics/results/engineering-ece-y1');
          else if (year === 2) router.push('/graduate-analytics/results/engineering-ece-y2');
          else if (year === 4) router.push('/graduate-analytics/results/engineering-ece-y4');
          else router.push('/graduate-analytics/results');
        } else if (stream === ('ba_general' as Stream)) {
          // BA General has dedicated year-specific flows
          if (year === 1) router.push('/graduate-analytics/ba-general-y1');
          else if (year === 2) router.push('/graduate-analytics/ba-general-y2');
          else if (year === 3) router.push('/graduate-analytics/ba-general-y3');
          else router.push('/graduate-analytics/ba-general-y1');
        } else if (stream === ('political_science' as Stream)) {
          // BA Political Science has deep dive path-selection for Year 1, results for other years
          if (year === 1) router.push('/graduate-analytics/ba-political-science-y1/path-selection');
          else router.push('/graduate-analytics/results');
        } else if (stream === ('psychology' as Stream)) {
          // BA Psychology has deep dive path-selection for Year 1, results for other years
          if (year === 1) router.push('/graduate-analytics/ba-psychology-y1/path-selection');
          else router.push('/graduate-analytics/results');
        } else if (stream === ('sociology' as Stream)) {
          // BA Sociology has deep dive path-selection for Year 1, results for other years
          if (year === 1) router.push('/graduate-analytics/ba-sociology-y1/path-selection');
          else router.push('/graduate-analytics/results');
        } else {
          router.push('/graduate-analytics/results');
        }
      } catch (storageError) {
        logger.error('Failed to store simulation results', storageError instanceof Error ? storageError : new Error(String(storageError)));
        throw new Error('Failed to save simulation results locally');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to submit responses');
      setSubmitting(false);
    }
  }, [context, responses, questions, router]);

  // Calculate derived state needed for rendering and hooks
  // MOVED UP to fix hook ordering violation (hooks after early returns)
  const currentQuestion = questions.length > 0 ? questions[currentQuestionIndex] : null;
  const progress = questions.length > 0 ? ((currentQuestionIndex + 1) / questions.length) * 100 : 0;
  const isMultiSelect = currentQuestion ? isMultiSelectQuestion(currentQuestion) : false;
  const currentAnswer = currentQuestion
    ? (isMultiSelect
      ? parseMultiSelectResponse(responses[currentQuestion.question_id] || '[]')
      : responses[currentQuestion.question_id])
    : null;
  const maxSelections = currentQuestion ? getMaxSelections(currentQuestion) : undefined;

  const psychologicalCount = questions.filter(q => q.domain !== 'academic').length;
  const isAcademicSection = currentQuestion && currentQuestion.domain === 'academic';

  // Debug logging for question 8 specifically - only run after client mount
  // MOVED UP to fix hook ordering violation
  useEffect(() => {
    if (!isClient) return;
    if (currentQuestionIndex === 7 && currentQuestion) { // Question 8 (0-indexed = 7)
      console.log('[Question 8 Debug]', {
        questionId: currentQuestion.question_id,
        questionIndex: currentQuestionIndex,
        currentAnswer,
        response: responses[currentQuestion.question_id],
        isMultiSelect,
        questionsLength: questions.length,
        canAdvance: currentQuestionIndex < questions.length - 1,
        nextQuestionExists: questions[currentQuestionIndex + 1] ? {
          question_id: questions[currentQuestionIndex + 1].question_id,
        } : 'No next question',
      });
    }
  }, [isClient, currentQuestionIndex, currentQuestion, currentAnswer, responses, isMultiSelect, questions.length, questions]);

  // Monitor state changes - only run after client mount
  // MOVED UP to fix hook ordering violation
  useEffect(() => {
    if (!isClient) return;
    console.log('[State Change]', {
      currentQuestionIndex,
      questionsLength: questions.length,
      currentQuestionId: currentQuestion?.question_id,
      hasAnswer: currentQuestion ? !!responses[currentQuestion.question_id] : false,
    });
  }, [isClient, currentQuestionIndex, questions.length, currentQuestion, responses]);

  const totalAnswered = questions.filter(q => {
    const response = responses[q.question_id];
    if (!response) return false;
    if (isMultiSelectQuestion(q)) {
      const selections = parseMultiSelectResponse(response);
      return selections.length > 0;
    }
    return true;
  }).length;
  const isComplete = questions.length > 0 && totalAnswered === questions.length;

  if (loading || !context) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--color-background)]">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-[var(--color-electric)] mx-auto mb-4" />
          <p className="text-slate-600">Loading questions...</p>
        </div>
      </div>
    );
  }

  if (error && !context) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--color-background)]">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <button
            onClick={() => router.push('/graduate-analytics')}
            className="px-6 py-3 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition font-medium"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  if (!loading && questions.length === 0 && !error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--color-background)]">
        <div className="text-center max-w-md mx-auto px-4">
          <p className="text-red-600 mb-4">No questions found. Please check your branch and year selection.</p>
          <button
            onClick={() => router.push('/graduate-analytics')}
            className="px-6 py-3 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition font-medium"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  // Don't render until client-side mount
  if (!isClient) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--color-background)]">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-[var(--color-electric)] mx-auto mb-4" />
          <p className="text-slate-600">Loading questions...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--color-background)]" suppressHydrationWarning>
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-[var(--color-border)] shadow-sm">
        <div className="mx-auto max-w-4xl px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push('/graduate-analytics')}
              className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition font-medium"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Back</span>
            </button>
            <div className="text-center flex-1">
              <h1 className="text-lg font-bold bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-sky)] bg-clip-text text-transparent">
                Career Stimulation Questions
              </h1>
              <p className="text-sm text-slate-600 mt-0.5">
                Question {currentQuestionIndex + 1} of {questions.length}
                {context?.stream === 'bcom' && context?.year === 3 && questions.length !== 40 && (
                  <span className="text-red-600 ml-2">⚠️ Expected 40</span>
                )}
                {context?.stream === 'mathematics' && context?.year === 1 && questions.length !== 40 && (
                  <span className="text-red-600 ml-2">⚠️ Expected 40</span>
                )}
                {context?.stream === 'mathematics' && context?.year === 2 && questions.length !== 40 && (
                  <span className="text-red-600 ml-2">⚠️ Expected 40</span>
                )}
                {context?.stream === 'mathematics' && context?.year === 3 && questions.length !== 50 && (
                  <span className="text-red-600 ml-2">⚠️ Expected 50</span>
                )}
                {context?.stream === 'physics' && context?.year === 1 && questions.length !== 40 && (
                  <span className="text-red-600 ml-2">⚠️ Expected 40</span>
                )}
                {context?.stream === 'physics' && context?.year === 2 && questions.length !== 40 && (
                  <span className="text-red-600 ml-2">⚠️ Expected 40</span>
                )}
                {context?.stream === 'physics' && context?.year === 3 && questions.length !== 50 && (
                  <span className="text-red-600 ml-2">⚠️ Expected 50</span>
                )}
              </p>
            </div>
            <div className="text-right">
              <div className="text-sm font-semibold text-slate-700">{Math.round(progress)}%</div>
              <div className="w-24 h-2.5 bg-slate-200 rounded-full overflow-hidden shadow-inner">
                <motion.div
                  className="h-full rounded-full transition-all bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-sky)] shadow-sm"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Question Content */}
      <div className="mx-auto max-w-4xl px-4 py-8">
        {error && <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700">{error}</div>}

        {currentQuestion ? (
          <motion.div
            key={currentQuestion.question_id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="bg-white rounded-3xl p-8 shadow-lg border border-[var(--color-border)] relative overflow-hidden"
          >
            {/* Subtle background gradient */}
            <div className={clsx(
              "absolute top-0 right-0 w-64 h-64 bg-gradient-to-br opacity-5 rounded-bl-full pointer-events-none",
              isAcademicSection
                ? "from-blue-500 to-cyan-500"
                : "from-purple-500 to-pink-500"
            )} />

            <div className="space-y-6 relative z-10">
              {/* Section Header - Only show if there were psychological questions */}
              {isAcademicSection && currentQuestionIndex === psychologicalCount && psychologicalCount > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-4 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 border-2 border-blue-200 rounded-xl shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 text-white">
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-blue-900">
                        Psychological Questions Complete
                      </p>
                      <p className="text-xs text-blue-700 mt-0.5">
                        Now answering academic questions specific to your branch and year
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              <div className="mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <div className={clsx(
                    "p-2 rounded-xl bg-gradient-to-r text-white shadow-md",
                    isAcademicSection
                      ? "from-blue-500 to-cyan-500"
                      : "from-purple-500 to-pink-500"
                  )}>
                    {isAcademicSection ? (
                      <BookOpen className="h-5 w-5" />
                    ) : (
                      <Brain className="h-5 w-5" />
                    )}
                  </div>
                  <div>
                    <span className={clsx(
                      "text-sm font-medium uppercase tracking-wide block",
                      isAcademicSection ? "text-blue-600" : "text-purple-600"
                    )}>
                      {isAcademicSection ? "Academic" : "Psychological"}
                    </span>
                    <span className="text-xs text-slate-500">{currentQuestion.category}</span>
                  </div>
                </div>
                <h2 className="text-2xl font-bold leading-tight text-slate-900">
                  {currentQuestion.text}
                </h2>
              </div>

              {isMultiSelect && (
                <div className="mb-4 p-3 bg-purple-50 border border-purple-200 rounded-lg">
                  <p className="text-sm text-purple-700">
                    {maxSelections ? `Select up to ${maxSelections} option${maxSelections > 1 ? 's' : ''}` : 'Select all that apply'}
                    {Array.isArray(currentAnswer) && currentAnswer.length > 0 && (
                      <span className="ml-2 font-medium">({currentAnswer.length} selected)</span>
                    )}
                  </p>
                </div>
              )}

              <div className="space-y-3">
                {currentQuestion.options && currentQuestion.options.length > 0 ? (
                  currentQuestion.options.map((option) => {
                    const isSelected = isMultiSelect
                      ? Array.isArray(currentAnswer) && currentAnswer.includes(option.option_id)
                      : currentAnswer === option.option_id;

                    const isDisabled = isMultiSelect && !isSelected && maxSelections !== undefined && Array.isArray(currentAnswer) && currentAnswer.length >= maxSelections;

                    return (
                      <motion.button
                        key={option.option_id}
                        onClick={() => handleOptionSelect(currentQuestion.question_id, option.option_id)}
                        disabled={isDisabled}
                        whileHover={!isDisabled ? { scale: 1.01 } : {}}
                        whileTap={!isDisabled ? { scale: 0.99 } : {}}
                        className={clsx(
                          "w-full p-4 rounded-xl text-left border-2 transition-all duration-200",
                          isSelected
                            ? "border-[var(--color-electric)] bg-[var(--color-electric)]/5 shadow-md"
                            : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm",
                          isDisabled && "opacity-50 cursor-not-allowed"
                        )}
                      >
                        <div className="flex items-start gap-3">
                          {isMultiSelect ? (
                            <div className={clsx("flex items-center justify-center w-6 h-6 rounded border-2 mt-0.5 flex-shrink-0 transition-colors", isSelected ? "border-[var(--color-electric)] bg-[var(--color-electric)]" : "border-slate-300 bg-white")}>
                              {isSelected && <Check className="h-4 w-4 text-white stroke-[3]" />}
                            </div>
                          ) : (
                            <div className={clsx("flex items-center justify-center w-8 h-8 rounded-full font-semibold text-sm", isSelected ? "bg-[var(--color-electric)] text-white" : "bg-slate-100 text-slate-700")}>
                              {option.label}
                            </div>
                          )}
                          <div className="flex-1">
                            {!isMultiSelect && <span className="font-semibold text-slate-700 mr-2">{option.label}:</span>}
                            <p className={clsx("inline", isSelected ? "text-[var(--color-electric)]" : "text-slate-900")}>{option.text}</p>
                          </div>
                          {isSelected && !isMultiSelect && <CheckCircle2 className="h-5 w-5 text-[var(--color-electric)] flex-shrink-0" />}
                        </div>
                      </motion.button>
                    );
                  })
                ) : (
                  <p className="text-slate-500 text-sm">No options available for this question</p>
                )}
              </div>
            </div>
          </motion.div>
        ) : (
          <div className="bg-white rounded-3xl p-8 shadow-lg border border-[var(--color-border)] text-center">
            <p className="text-slate-600">No question available. Please try refreshing the page.</p>
          </div>
        )}

        {/* Footer navigation - optimized for mobile */}
        <div className="mt-8 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
          {/* Progress dots */}
          <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-2">
            {questions.map((_, idx) => (
              <div
                key={idx}
                className={clsx(
                  "w-2 h-2 rounded-full transition-all",
                  idx === currentQuestionIndex
                    ? "bg-[var(--color-electric)] w-8"
                    : idx < currentQuestionIndex
                      ? "bg-green-500"
                      : "bg-slate-300"
                )}
              />
            ))}
          </div>

          {/* Previous / Next / Complete buttons */}
          <div className="flex w-full items-center justify-between gap-3 sm:w-auto">
            <button
              onClick={handlePrevious}
              disabled={currentQuestionIndex === 0}
              className={clsx(
                "flex w-full items-center justify-center gap-2 px-6 py-3 rounded-xl font-medium transition sm:w-auto sm:justify-start",
                currentQuestionIndex === 0
                  ? "bg-slate-50 text-slate-400 cursor-not-allowed"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              )}
            >
              <ArrowLeft className="h-4 w-4" />
              Previous
            </button>

            {currentQuestionIndex < questions.length - 1 ? (
              <button
                onClick={(e) => {
                  console.log('[Next Button] Clicked', {
                    currentQuestionIndex,
                    currentQuestionId: currentQuestion?.question_id,
                    currentAnswer,
                    isDisabled: !currentAnswer || (Array.isArray(currentAnswer) && currentAnswer.length === 0),
                    responses: responses[currentQuestion?.question_id || ''],
                  });
                  e.preventDefault();
                  e.stopPropagation();
                  handleNext();
                }}
                disabled={!currentAnswer || (Array.isArray(currentAnswer) && currentAnswer.length === 0)}
                className={clsx(
                  "flex w-full items-center justify-center gap-2 px-8 py-3 rounded-xl font-medium transition sm:w-auto sm:justify-end",
                  (currentAnswer && (!Array.isArray(currentAnswer) || currentAnswer.length > 0))
                    ? "bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-sky)] text-white shadow-lg hover:shadow-xl"
                    : "bg-slate-100 text-slate-400 cursor-not-allowed"
                )}
              >
                Next
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={!isComplete || submitting}
                className={clsx(
                  "flex w-full items-center justify-center gap-2 px-8 py-3 rounded-xl font-medium transition sm:w-auto sm:justify-end",
                  "bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-sky)] text-white shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                )}
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    Complete Assessment
                    <Sparkles className="h-4 w-4" />
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
