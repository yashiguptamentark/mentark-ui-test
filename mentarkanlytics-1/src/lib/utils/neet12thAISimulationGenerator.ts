/**
 * NEET 12TH AI STIMULATION GENERATOR
 *
 * Produces a 5-slide AI stimulation path using AIGateway.callAI,
 * with deterministic fallbacks from computed analyzers/roadmap.
 */

import { FinalSignals } from "../types/signals";
import { AIGateway } from "../orchestration/aiGateway";
import { logger } from "./logger";
import { NEET12thContext } from "./neet12thContextBuilder";
import { NEET12thPsychologyProfile } from "./neet12thPsychologyAnalyzer";
import { NEET12thStudyPattern } from "./neet12thStudyPatternAnalyzer";
import { NEET12thSubjectImprovementPlan } from "./neet12thSubjectImprovementPlan";
import { NEET12thScoreRoadmap } from "./neet12thScoreRoadmap";

export interface StimulationSlide {
  slideNumber: number;
  heading: string;
  subheading?: string;
  content: string;
  stats?: Array<{ label: string; value: string; icon?: string }>;
  callout?: { type: "warning" | "info" | "success"; text: string };
  actionItems: string[];
}

export interface NEET12thStimulationPath {
  pathId: string;
  title: string;
  icon: string;
  gradient: string;
  slides: StimulationSlide[];
  metadata: {
    generated_at: string;
    ai_model_used: string;
    psychology_profile: string;
  };
}

const aiGateway = new AIGateway();

// ==============================================================================
// PATH TYPE DEFINITIONS
// ==============================================================================

export interface NEET12thPathOption {
  pathId: string;
  title: string;
  icon: string;
  gradient: string;
  description: string;
  score: number;
  suitability: string;
}

interface PathDefinition {
  pathId: string;
  title: string;
  icon: string;
  gradient: string;
  description: string;
  scoringCriteria: {
    timeUrgency?: string[];
    boardNEETBalance?: string[];
    stressLevel?: string[];
    foundationStrength?: string[];
    currentScore?: string[];
  };
}

const NEET12TH_PATHS: PathDefinition[] = [
  {
    pathId: "neet12th_time_aware_roadmap",
    title: "Time-Aware Balanced Roadmap",
    icon: "⚖️",
    gradient: "from-blue-500 to-indigo-600",
    description: "A balanced approach that manages both board exams and NEET preparation efficiently. Best for students with moderate time and a balanced split between board and NEET focus.",
    scoringCriteria: {
      timeUrgency: ["moderate", "low"],
      boardNEETBalance: ["balanced"],
      stressLevel: ["moderate", "low"],
      foundationStrength: ["moderate", "strong"],
    },
  },
  {
    pathId: "neet12th_neet_focused_intensive",
    title: "NEET-Focused Intensive Roadmap",
    icon: "🚀",
    gradient: "from-purple-500 to-pink-600",
    description: "An intensive NEET-focused strategy that maximizes score improvement. Best for students with strong foundation, high NEET focus (80%+), and clear NEET priority.",
    scoringCriteria: {
      timeUrgency: ["high", "moderate"],
      boardNEETBalance: ["neet_heavy"],
      stressLevel: ["moderate", "low"],
      foundationStrength: ["strong", "moderate"],
    },
  },
  {
    pathId: "neet12th_board_stability_recovery",
    title: "Board-Stability Recovery Roadmap",
    icon: "🛡️",
    gradient: "from-orange-500 to-red-600",
    description: "A recovery-focused approach that stabilizes board performance first, then builds NEET momentum. Best for students with board-heavy focus, high stress, or weak foundation.",
    scoringCriteria: {
      timeUrgency: ["high", "moderate"],
      boardNEETBalance: ["board_heavy"],
      stressLevel: ["high", "moderate"],
      foundationStrength: ["weak", "moderate"],
    },
  },
];

// ==============================================================================
// PATH SCORING & SELECTION
// ==============================================================================

function scorePath(
  path: PathDefinition,
  psychology: NEET12thPsychologyProfile,
  context: NEET12thContext,
  roadmap: NEET12thScoreRoadmap,
  finalSignals: FinalSignals
): { score: number; suitability: string } {
  let score = 0;
  const reasons: string[] = [];

  const signals = finalSignals.signalBands as any;
  const currentScore = roadmap.currentState.score;
  const foundationStrength = signals.foundationStrength || 50;
  const foundationBand = foundationStrength >= 60 ? "strong" : foundationStrength >= 40 ? "moderate" : "weak";

  // Time urgency match (0-30 points)
  const urgency = context.timeConstraints.urgency;
  if (path.scoringCriteria.timeUrgency?.includes(urgency)) {
    score += 30;
    reasons.push(`Time urgency (${urgency}) matches`);
  } else if (path.scoringCriteria.timeUrgency) {
    score += 10;
  }

  // Board-NEET balance match (0-25 points)
  const balance = context.boardNEETBalance.currentSplit.balance;
  if (path.scoringCriteria.boardNEETBalance?.includes(balance)) {
    score += 25;
    reasons.push(`Board-NEET balance (${balance}) matches`);
  } else if (path.scoringCriteria.boardNEETBalance) {
    score += 8;
  }

  // Stress level match (0-20 points)
  const stressLevel = psychology.emotionalState.stressLevel;
  if (path.scoringCriteria.stressLevel?.includes(stressLevel)) {
    score += 20;
    reasons.push(`Stress level (${stressLevel}) matches`);
  } else if (path.scoringCriteria.stressLevel) {
    score += 5;
  }

  // Foundation strength match (0-15 points)
  if (path.scoringCriteria.foundationStrength?.includes(foundationBand)) {
    score += 15;
    reasons.push(`Foundation strength (${foundationBand}) matches`);
  } else if (path.scoringCriteria.foundationStrength) {
    score += 5;
  }

  // Current score match (0-10 points)
  const scoreBand = currentScore >= 550 ? "high" : currentScore >= 400 ? "moderate" : "low";
  if (path.scoringCriteria.currentScore?.includes(scoreBand)) {
    score += 10;
    reasons.push(`Current score (${scoreBand}) matches`);
  } else if (path.scoringCriteria.currentScore) {
    score += 3;
  }

  const suitability = reasons.length > 0
    ? `Best for students with ${reasons.join(", ")}.`
    : "A suitable roadmap based on your current profile.";

  return { score: Math.min(100, score), suitability };
}

export function getNEET12thPathOptions(
  psychology: NEET12thPsychologyProfile,
  context: NEET12thContext,
  roadmap: NEET12thScoreRoadmap,
  finalSignals: FinalSignals
): NEET12thPathOption[] {
  const scoredPaths = NEET12TH_PATHS.map((path) => {
    const { score, suitability } = scorePath(path, psychology, context, roadmap, finalSignals);
    return {
      pathId: path.pathId,
      title: path.title,
      icon: path.icon,
      gradient: path.gradient,
      description: path.description,
      score,
      suitability,
    };
  });

  // Sort by score descending and return top 3
  scoredPaths.sort((a, b) => b.score - a.score);
  return scoredPaths.slice(0, 3);
}

function personalizePrompt(
  promptTemplate: string,
  psychology: NEET12thPsychologyProfile,
  context: NEET12thContext,
  studyPattern: NEET12thStudyPattern,
  subjectPlan: NEET12thSubjectImprovementPlan,
  roadmap: NEET12thScoreRoadmap,
  age: number
): string {
  const replacements: Record<string, string> = {
    "{{AGE}}": age.toString(),
    "{{CURRENT_SCORE}}": roadmap.currentState.score.toString(),
    "{{TARGET_SCORE}}": roadmap.targetState.score.toString(),
    "{{CURRENT_RANK}}": roadmap.currentState.rank,
    "{{TARGET_RANK}}": roadmap.targetState.rank,
    "{{SCORE_GAP}}": (roadmap.targetState.score - roadmap.currentState.score).toString(),
    "{{WEAK_SUBJECT}}": subjectPlan.overallAssessment.weakestSubject,
    "{{STRONG_SUBJECT}}": subjectPlan.overallAssessment.strongestSubject,
    "{{STRESS_LEVEL}}": psychology.emotionalState.stressLevel,
    "{{CONFIDENCE_LEVEL}}": psychology.emotionalState.confidenceLevel,
    "{{CLARITY_LEVEL}}": psychology.emotionalState.clarityLevel,
    "{{MOTIVATION_LEVEL}}": psychology.emotionalState.motivationLevel,
    "{{BOARD_HOURS}}": studyPattern.studySchedule.boardHours.toString(),
    "{{NEET_HOURS}}": studyPattern.studySchedule.neetHours.toString(),
    "{{TOTAL_HOURS}}": studyPattern.studySchedule.totalHours.toString(),
    "{{DAILY_QUESTIONS}}": studyPattern.problemSolvingStrategy.dailyTarget.toString(),
    "{{BOARD_QUESTIONS}}": studyPattern.problemSolvingStrategy.boardJEESplit.boardProblems.toString(),
    "{{NEET_QUESTIONS}}": studyPattern.problemSolvingStrategy.boardJEESplit.neetProblems.toString(),
    "{{MONTHS_UNTIL_BOARD}}": context.timeConstraints.monthsUntilBoard.toString(),
    "{{MONTHS_UNTIL_NEET}}": context.timeConstraints.monthsUntilNEET.toString(),
    "{{BOARD_NEET_BALANCE}}": context.boardNEETBalance.currentSplit.balance,
    "{{QUICK_WINS}}": subjectPlan.quickWins.slice(0, 2).map((q) => q.chapter).join(", "),
    "{{TOP_CHAPTERS}}": subjectPlan.priorityChapters.slice(0, 3).map((c) => c.chapter).join(", "),
    "{{SUCCESS_PROBABILITY}}": roadmap.successProbability.toString(),
  };

  let prompt = promptTemplate;
  for (const [k, v] of Object.entries(replacements)) {
    prompt = prompt.replace(new RegExp(k, "g"), v);
  }
  return prompt;
}

async function generateSlide(
  slideNumber: number,
  heading: string,
  subheading: string | undefined,
  promptTemplate: string,
  fallbackContent: string,
  fallbackActions: string[],
  psychology: NEET12thPsychologyProfile,
  context: NEET12thContext,
  studyPattern: NEET12thStudyPattern,
  subjectPlan: NEET12thSubjectImprovementPlan,
  roadmap: NEET12thScoreRoadmap,
  age: number,
  stats?: StimulationSlide["stats"],
  callout?: StimulationSlide["callout"]
): Promise<StimulationSlide> {
  const prompt = personalizePrompt(promptTemplate, psychology, context, studyPattern, subjectPlan, roadmap, age);
  try {
    const response = await aiGateway.callAI({
      role: "explanation",
      prompt,
      model_preference: "openai",
      constraints: { required_tone: "practical, time-aware, encouraging" },
    });
    return {
      slideNumber,
      heading,
      subheading,
      content: (response.success && response.content) ? response.content : fallbackContent,
      stats,
      callout,
      actionItems: fallbackActions,
    };
  } catch (error) {
    logger.error("[NEET 12th Stimulation] Slide generation failed", { slideNumber, error });
    return { slideNumber, heading, subheading, content: fallbackContent, stats, callout, actionItems: fallbackActions };
  }
}

// ==============================================================================
// PATH-SPECIFIC SLIDE TEMPLATES
// ==============================================================================

function getPathSlideTemplates(pathId: string): {
  slide1: string;
  slide2: string;
  slide3: string;
  slide4: string;
  slide5: string;
} {
  const baseSlide1 = `You are a calm, strategic coach for a NEET Class 12 student in India preparing for their first attempt.

STUDENT SNAPSHOT:
- Age: {{AGE}}
- Current score: {{CURRENT_SCORE}}/720 (rank {{CURRENT_RANK}})
- Target score: {{TARGET_SCORE}}/720 (rank {{TARGET_RANK}})
- Stress: {{STRESS_LEVEL}} | Confidence: {{CONFIDENCE_LEVEL}} | Clarity: {{CLARITY_LEVEL}}
- Board vs NEET: {{BOARD_NEET_BALANCE}} (Board in {{MONTHS_UNTIL_BOARD}} months, NEET in {{MONTHS_UNTIL_NEET}} months)

TASK:
Write Slide 1: "Current State & Board-NEET Balance".
Explain their current situation, what matters most next, and how to stay calm and consistent.
Write 250-300 words. Return ONLY the content, no markdown, no JSON.`;

  const baseSlide2 = `You are a study schedule coach for a NEET Class 12 student.

STUDENT CONTEXT:
- Total hours/day: {{TOTAL_HOURS}} (Board {{BOARD_HOURS}}h, NEET {{NEET_HOURS}}h)
- Daily questions: {{DAILY_QUESTIONS}} (Board {{BOARD_QUESTIONS}}, NEET {{NEET_QUESTIONS}})
- Weak subject: {{WEAK_SUBJECT}} | Strong subject: {{STRONG_SUBJECT}}

TASK:
Write Slide 2: "Your Personalized Study Pattern & Time Optimization".
Give a practical daily routine, a weekly routine, and 3 efficiency rules that raise score.
Write 250-300 words. Return ONLY the content, no markdown, no JSON.`;

  const baseSlide3 = `You are a subject strategy coach for NEET.

CONTEXT:
- Quick wins: {{QUICK_WINS}}
- Top priority chapters: {{TOP_CHAPTERS}}
- Weak subject: {{WEAK_SUBJECT}}

TASK:
Write Slide 3: "Subject Focus & Quick Wins".
Give a subject-wise focus strategy and how to convert quick wins into marks. Keep it realistic.
Write 250-300 words. Return ONLY the content, no markdown, no JSON.`;

  const baseSlide4 = `You are a timeline planner for NEET Class 12.

ROADMAP:
- Score gap: {{SCORE_GAP}} marks
- Timeline: {{MONTHS_UNTIL_NEET}} months
- Success probability: {{SUCCESS_PROBABILITY}}%

TASK:
Write Slide 4: "Timeline Roadmap".
Describe the phases from now → boards → post-boards → NEET, with milestones and mock strategy.
Write 250-300 words. Return ONLY the content, no markdown, no JSON.`;

  const baseSlide5 = `You are a mindset + execution coach for NEET first attempt students.

PROFILE:
- Stress: {{STRESS_LEVEL}} | Confidence: {{CONFIDENCE_LEVEL}} | Motivation: {{MOTIVATION_LEVEL}}

TASK:
Write Slide 5: "Execution System & Mindset".
Give a simple system to avoid burnout, improve confidence, and keep mocks + revision consistent.
Write 250-300 words. Return ONLY the content, no markdown, no JSON.`;

  if (pathId === "neet12th_neet_focused_intensive") {
    return {
      slide1: baseSlide1.replace(
        "Current State & Board-NEET Balance",
        "NEET-First Strategy & Current State"
      ).replace(
        "Explain their current situation, what matters most next, and how to stay calm and consistent.",
        "Explain their current NEET-focused position, why NEET priority matters now, and how to maximize NEET score while maintaining board minimums."
      ),
      slide2: baseSlide2.replace(
        "Your Personalized Study Pattern & Time Optimization",
        "Intensive NEET Study Pattern"
      ).replace(
        "Give a practical daily routine, a weekly routine, and 3 efficiency rules that raise score.",
        "Give an intensive NEET-focused daily routine (80%+ NEET time), weekly plan, and 3 rules to maximize NEET score improvement."
      ),
      slide3: baseSlide3.replace(
        "Subject Focus & Quick Wins",
        "NEET Subject Mastery Strategy"
      ).replace(
        "Give a subject-wise focus strategy and how to convert quick wins into marks. Keep it realistic.",
        "Give a NEET-focused subject strategy prioritizing high-weightage chapters, and how to convert quick wins into maximum NEET marks."
      ),
      slide4: baseSlide4.replace(
        "Timeline Roadmap",
        "NEET-Intensive Timeline"
      ).replace(
        "Describe the phases from now → boards → post-boards → NEET, with milestones and mock strategy.",
        "Describe the NEET-intensive phases: pre-boards (NEET focus), boards (minimal board prep), post-boards (NEET sprint), with aggressive mock strategy."
      ),
      slide5: baseSlide5.replace(
        "Execution System & Mindset",
        "NEET-Focused Execution & Confidence"
      ).replace(
        "Give a simple system to avoid burnout, improve confidence, and keep mocks + revision consistent.",
        "Give a NEET-focused execution system: intensive mock schedule, targeted revision, confidence building through NEET score improvement, and avoiding burnout."
      ),
    };
  }

  if (pathId === "neet12th_board_stability_recovery") {
    return {
      slide1: baseSlide1.replace(
        "Current State & Board-NEET Balance",
        "Recovery Strategy & Current State"
      ).replace(
        "Explain their current situation, what matters most next, and how to stay calm and consistent.",
        "Explain their current recovery position, why stabilizing boards first matters, and how to build NEET momentum gradually without overwhelming stress."
      ),
      slide2: baseSlide2.replace(
        "Your Personalized Study Pattern & Time Optimization",
        "Board-Stability Study Pattern"
      ).replace(
        "Give a practical daily routine, a weekly routine, and 3 efficiency rules that raise score.",
        "Give a board-stability focused daily routine (board priority), weekly plan, and 3 rules to stabilize board performance while keeping NEET alive."
      ),
      slide3: baseSlide3.replace(
        "Subject Focus & Quick Wins",
        "Foundation Recovery & Quick Wins"
      ).replace(
        "Give a subject-wise focus strategy and how to convert quick wins into marks. Keep it realistic.",
        "Give a foundation-recovery strategy: stabilize weak subjects first, build confidence through quick wins, then gradually shift to NEET focus."
      ),
      slide4: baseSlide4.replace(
        "Timeline Roadmap",
        "Recovery Timeline Roadmap"
      ).replace(
        "Describe the phases from now → boards → post-boards → NEET, with milestones and mock strategy.",
        "Describe the recovery phases: board stabilization (now), board exam (secure minimum), post-boards (NEET recovery sprint), with gradual mock intensity increase."
      ),
      slide5: baseSlide5.replace(
        "Execution System & Mindset",
        "Recovery Execution & Stress Management"
      ).replace(
        "Give a simple system to avoid burnout, improve confidence, and keep mocks + revision consistent.",
        "Give a recovery-focused execution system: stress management, confidence building through small wins, gradual intensity increase, and sustainable routine."
      ),
    };
  }

  // Default: time_aware_roadmap
  return {
    slide1: baseSlide1,
    slide2: baseSlide2,
    slide3: baseSlide3,
    slide4: baseSlide4,
    slide5: baseSlide5,
  };
}

function getPathMetadata(pathId: string): {
  title: string;
  icon: string;
  gradient: string;
} {
  const path = NEET12TH_PATHS.find((p) => p.pathId === pathId);
  if (path) {
    return {
      title: path.title,
      icon: path.icon,
      gradient: path.gradient,
    };
  }
  // Default fallback
  return {
    title: "Your NEET Class 12 Score Improvement Roadmap",
    icon: "🧬",
    gradient: "from-[var(--color-electric)] to-[var(--color-sky)]",
  };
}

// ==============================================================================
// SINGLE PATH GENERATION
// ==============================================================================

export async function generateSingleNEET12thPath(
  pathId: string,
  finalSignals: FinalSignals,
  psychology: NEET12thPsychologyProfile,
  context: NEET12thContext,
  studyPattern: NEET12thStudyPattern,
  subjectPlan: NEET12thSubjectImprovementPlan,
  roadmap: NEET12thScoreRoadmap,
  age: number = 17
): Promise<NEET12thStimulationPath> {
  const templates = getPathSlideTemplates(pathId);
  const metadata = getPathMetadata(pathId);

  // Add timeout wrapper for individual AI calls
  const generateSlideWithTimeout = async (
    slideNumber: number,
    heading: string,
    subheading: string | undefined,
    promptTemplate: string,
    fallbackContent: string,
    fallbackActions: string[],
    stats?: StimulationSlide["stats"],
    callout?: StimulationSlide["callout"]
  ): Promise<StimulationSlide> => {
    const timeoutPromise = new Promise<StimulationSlide>((_, reject) =>
      setTimeout(() => reject(new Error(`Slide ${slideNumber} timeout after 30s`)), 30000)
    );

    const slidePromise = generateSlide(
      slideNumber,
      heading,
      subheading,
      promptTemplate,
      fallbackContent,
      fallbackActions,
      psychology,
      context,
      studyPattern,
      subjectPlan,
      roadmap,
      age,
      stats,
      callout
    );

    try {
      return await Promise.race([slidePromise, timeoutPromise]);
    } catch (error) {
      logger.error(`[NEET 12th Stimulation] Slide ${slideNumber} failed or timed out`, { error });
      return {
        slideNumber,
        heading,
        subheading,
        content: fallbackContent,
        stats,
        callout,
        actionItems: fallbackActions,
      };
    }
  };

  // Generate slides in parallel with timeouts
  const slidesSettled = await Promise.all([
    generateSlideWithTimeout(
      1,
      pathId === "neet12th_neet_focused_intensive"
        ? "NEET-First Strategy & Current State"
        : pathId === "neet12th_board_stability_recovery"
          ? "Recovery Strategy & Current State"
          : "Current State & Board-NEET Balance",
      context.guidance.focusMessage,
      templates.slide1,
      psychology.encouragementMessage,
      ["Decide your board/NEET split for this week", "Protect daily NCERT Bio", "Plan your next mock + analysis"],
      [
        { label: "Current", value: `${roadmap.currentState.score}/720`, icon: "📍" },
        { label: "Target", value: `${roadmap.targetState.score}/720`, icon: "🎯" },
        { label: "Time", value: `${context.timeConstraints.monthsUntilNEET} months`, icon: "⏳" },
        { label: "Success", value: `${roadmap.successProbability}%`, icon: "📈" },
      ],
      context.timeConstraints.urgency === "high"
        ? { type: "warning", text: "Time is tight. Keep the plan simple and repeat it every day." }
        : { type: "info", text: "Consistency beats intensity. Build a repeatable routine." }
    ),
    generateSlideWithTimeout(
      2,
      pathId === "neet12th_neet_focused_intensive"
        ? "Intensive NEET Study Pattern"
        : pathId === "neet12th_board_stability_recovery"
          ? "Board-Stability Study Pattern"
          : "Your Personalized Study Pattern",
      studyPattern.problemSolvingStrategy.focusRule,
      templates.slide2,
      studyPattern.problemSolvingStrategy.focusRule,
      ["Follow the daily schedule", "Hit daily question target", "Do 20% revision daily"],
      [
        { label: "Total Hours", value: `${studyPattern.studySchedule.totalHours}h`, icon: "⏰" },
        { label: "NEET", value: `${studyPattern.studySchedule.neetHours}h`, icon: "🧬" },
        { label: "Boards", value: `${studyPattern.studySchedule.boardHours}h`, icon: "📝" },
        { label: "Questions", value: `${studyPattern.problemSolvingStrategy.dailyTarget}/day`, icon: "✅" },
      ]
    ),
    generateSlideWithTimeout(
      3,
      pathId === "neet12th_neet_focused_intensive"
        ? "NEET Subject Mastery Strategy"
        : pathId === "neet12th_board_stability_recovery"
          ? "Foundation Recovery & Quick Wins"
          : "Subject Focus & Quick Wins",
      `Weakest: ${subjectPlan.overallAssessment.weakestSubject}`,
      templates.slide3,
      `Start with quick wins: ${subjectPlan.quickWins.slice(0, 3).map((q) => q.chapter).join(", ") || "2 easy high-yield chapters"}.`,
      ["Finish 2 quick-win chapters this week", "Add 1 weak-subject block daily", "Revise strong subject lightly to retain"]
    ),
    generateSlideWithTimeout(
      4,
      pathId === "neet12th_neet_focused_intensive"
        ? "NEET-Intensive Timeline"
        : pathId === "neet12th_board_stability_recovery"
          ? "Recovery Timeline Roadmap"
          : "Timeline Roadmap",
      `Plan: boards → NEET sprint`,
      templates.slide4,
      roadmap.keyMilestones.join(" "),
      ["Weekly mock + analysis", "Fix error notebook weekly", "Revise NCERT daily"]
    ),
    generateSlideWithTimeout(
      5,
      pathId === "neet12th_neet_focused_intensive"
        ? "NEET-Focused Execution & Confidence"
        : pathId === "neet12th_board_stability_recovery"
          ? "Recovery Execution & Stress Management"
          : "Execution System & Mindset",
      `Keep calm, repeat the system`,
      templates.slide5,
      "Your score improves when your system is stable: daily NCERT, daily questions, weekly mocks, and honest analysis. Keep it simple and consistent.",
      ["Sleep and food are part of prep", "Track mistakes, not hours", "Ask for help early on weak topics"]
    ),
  ]);

  const slides: StimulationSlide[] = slidesSettled.map((slide, idx) =>
    slide || {
      slideNumber: idx + 1,
      heading: "Slide",
      content: psychology.encouragementMessage,
      actionItems: [],
    }
  );

  return {
    pathId,
    title: metadata.title,
    icon: metadata.icon,
    gradient: metadata.gradient,
    slides,
    metadata: {
      generated_at: new Date().toISOString(),
      ai_model_used: "gpt-4o",
      psychology_profile: psychology.emotionalState.stressLevel,
    },
  };
}

// ==============================================================================
// LEGACY FUNCTION (for backward compatibility)
// ==============================================================================

export async function generateNEET12thStimulationPath(
  finalSignals: FinalSignals,
  psychology: NEET12thPsychologyProfile,
  context: NEET12thContext,
  studyPattern: NEET12thStudyPattern,
  subjectPlan: NEET12thSubjectImprovementPlan,
  roadmap: NEET12thScoreRoadmap,
  age: number = 17
): Promise<NEET12thStimulationPath> {
  const pathId = "neet12th_time_aware_roadmap";
  return generateSingleNEET12thPath(
    pathId,
    finalSignals,
    psychology,
    context,
    studyPattern,
    subjectPlan,
    roadmap,
    age
  );

  const slide1Template = `You are a calm, strategic coach for a NEET Class 12 student in India preparing for their first attempt.

STUDENT SNAPSHOT:
- Age: {{AGE}}
- Current score: {{CURRENT_SCORE}}/720 (rank {{CURRENT_RANK}})
- Target score: {{TARGET_SCORE}}/720 (rank {{TARGET_RANK}})
- Stress: {{STRESS_LEVEL}} | Confidence: {{CONFIDENCE_LEVEL}} | Clarity: {{CLARITY_LEVEL}}
- Board vs NEET: {{BOARD_NEET_BALANCE}} (Board in {{MONTHS_UNTIL_BOARD}} months, NEET in {{MONTHS_UNTIL_NEET}} months)

TASK:
Write Slide 1: “Current State & Board-NEET Balance”.
Explain their current situation, what matters most next, and how to stay calm and consistent.
Write 250-300 words. Return ONLY the content, no markdown, no JSON.`;

  const slide2Template = `You are a study schedule coach for a NEET Class 12 student.

STUDENT CONTEXT:
- Total hours/day: {{TOTAL_HOURS}} (Board {{BOARD_HOURS}}h, NEET {{NEET_HOURS}}h)
- Daily questions: {{DAILY_QUESTIONS}} (Board {{BOARD_QUESTIONS}}, NEET {{NEET_QUESTIONS}})
- Weak subject: {{WEAK_SUBJECT}} | Strong subject: {{STRONG_SUBJECT}}

TASK:
Write Slide 2: “Your Personalized Study Pattern & Time Optimization”.
Give a practical daily routine, a weekly routine, and 3 efficiency rules that raise score.
Write 250-300 words. Return ONLY the content, no markdown, no JSON.`;

  const slide3Template = `You are a subject strategy coach for NEET.

CONTEXT:
- Quick wins: {{QUICK_WINS}}
- Top priority chapters: {{TOP_CHAPTERS}}
- Weak subject: {{WEAK_SUBJECT}}

TASK:
Write Slide 3: “Subject Focus & Quick Wins”.
Give a subject-wise focus strategy and how to convert quick wins into marks. Keep it realistic.
Write 250-300 words. Return ONLY the content, no markdown, no JSON.`;

  const slide4Template = `You are a timeline planner for NEET Class 12.

ROADMAP:
- Score gap: {{SCORE_GAP}} marks
- Timeline: {{MONTHS_UNTIL_NEET}} months
- Success probability: {{SUCCESS_PROBABILITY}}%

TASK:
Write Slide 4: “Timeline Roadmap”.
Describe the phases from now → boards → post-boards → NEET, with milestones and mock strategy.
Write 250-300 words. Return ONLY the content, no markdown, no JSON.`;

  const slide5Template = `You are a mindset + execution coach for NEET first attempt students.

PROFILE:
- Stress: {{STRESS_LEVEL}} | Confidence: {{CONFIDENCE_LEVEL}} | Motivation: {{MOTIVATION_LEVEL}}

TASK:
Write Slide 5: “Execution System & Mindset”.
Give a simple system to avoid burnout, improve confidence, and keep mocks + revision consistent.
Write 250-300 words. Return ONLY the content, no markdown, no JSON.`;

  const slidesSettled = await Promise.allSettled([
    generateSlide(
      1,
      "Current State & Board-NEET Balance",
      context.guidance.focusMessage,
      slide1Template,
      psychology.encouragementMessage,
      ["Decide your board/NEET split for this week", "Protect daily NCERT Bio", "Plan your next mock + analysis"],
      psychology,
      context,
      studyPattern,
      subjectPlan,
      roadmap,
      age,
      [
        { label: "Current", value: `${roadmap.currentState.score}/720`, icon: "📍" },
        { label: "Target", value: `${roadmap.targetState.score}/720`, icon: "🎯" },
        { label: "Time", value: `${context.timeConstraints.monthsUntilNEET} months`, icon: "⏳" },
        { label: "Success", value: `${roadmap.successProbability}%`, icon: "📈" },
      ],
      context.timeConstraints.urgency === "high"
        ? { type: "warning", text: "Time is tight. Keep the plan simple and repeat it every day." }
        : { type: "info", text: "Consistency beats intensity. Build a repeatable routine." }
    ),
    generateSlide(
      2,
      "Your Personalized Study Pattern",
      studyPattern.problemSolvingStrategy.focusRule,
      slide2Template,
      studyPattern.problemSolvingStrategy.focusRule,
      ["Follow the daily schedule", "Hit daily question target", "Do 20% revision daily"],
      psychology,
      context,
      studyPattern,
      subjectPlan,
      roadmap,
      age,
      [
        { label: "Total Hours", value: `${studyPattern.studySchedule.totalHours}h`, icon: "⏰" },
        { label: "NEET", value: `${studyPattern.studySchedule.neetHours}h`, icon: "🧬" },
        { label: "Boards", value: `${studyPattern.studySchedule.boardHours}h`, icon: "📝" },
        { label: "Questions", value: `${studyPattern.problemSolvingStrategy.dailyTarget}/day`, icon: "✅" },
      ]
    ),
    generateSlide(
      3,
      "Subject Focus & Quick Wins",
      `Weakest: ${subjectPlan.overallAssessment.weakestSubject}`,
      slide3Template,
      `Start with quick wins: ${subjectPlan.quickWins.slice(0, 3).map((q) => q.chapter).join(", ") || "2 easy high-yield chapters"}.`,
      ["Finish 2 quick-win chapters this week", "Add 1 weak-subject block daily", "Revise strong subject lightly to retain"],
      psychology,
      context,
      studyPattern,
      subjectPlan,
      roadmap,
      age
    ),
    generateSlide(
      4,
      "Timeline Roadmap",
      `Plan: boards → NEET sprint`,
      slide4Template,
      roadmap.keyMilestones.join(" "),
      ["Weekly mock + analysis", "Fix error notebook weekly", "Revise NCERT daily"],
      psychology,
      context,
      studyPattern,
      subjectPlan,
      roadmap,
      age
    ),
    generateSlide(
      5,
      "Execution System & Mindset",
      `Keep calm, repeat the system`,
      slide5Template,
      "Your score improves when your system is stable: daily NCERT, daily questions, weekly mocks, and honest analysis. Keep it simple and consistent.",
      ["Sleep and food are part of prep", "Track mistakes, not hours", "Ask for help early on weak topics"],
      psychology,
      context,
      studyPattern,
      subjectPlan,
      roadmap,
      age
    ),
  ]);

  const slides: StimulationSlide[] = slidesSettled.map((s, idx) =>
    s.status === "fulfilled"
      ? s.value
      : { slideNumber: idx + 1, heading: "Slide", content: psychology.encouragementMessage, actionItems: [] }
  );

  return {
    pathId,
    title: "Your NEET Class 12 Score Improvement Roadmap",
    icon: "🧬",
    gradient: "from-[var(--color-electric)] to-[var(--color-sky)]",
    slides,
    metadata: {
      generated_at: new Date().toISOString(),
      ai_model_used: "gpt-4o",
      psychology_profile: psychology.emotionalState.stressLevel,
    },
  };
}



