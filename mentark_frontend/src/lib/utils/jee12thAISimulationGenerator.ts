/**
 * JEE 12TH AI STIMULATION GENERATOR
 * 
 * Generates AI-powered 5-slide stimulation paths for JEE 12th students with:
 * - Board-JEE balance awareness
 * - Time constraint considerations
 * - Career clarity integration
 * - Age-appropriate messaging (17-18 years)
 * - Personalized prompts with variable substitution
 * - GPT-4o model (high emotional content, need for empathy)
 */

import { FinalSignals } from '../types/signals';
import { JEE12thPsychologyProfile } from './jee12thPsychologyAnalyzer';
import { JEE12thContext } from './jee12thContextBuilder';
import { JEE12thStudyPattern } from './jee12thStudyPatternAnalyzer';
import { JEE12thSubjectImprovementPlan } from './jee12thSubjectImprovementPlan';
import { JEE12thScoreImprovementRoadmap } from './jee12thScoreRoadmap';
import { AIGateway } from '../orchestration/aiGateway';
import { logger } from './logger';

export interface StimulationSlide {
  slideNumber: number;
  heading: string;
  subheading?: string;
  content: string; // AI-generated
  stats?: Array<{ label: string; value: string; icon?: string }>;
  callout?: { type: 'warning' | 'info' | 'success'; text: string };
  actionItems: string[];
}

export interface JEE12thStimulationPath {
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

export interface JEE12thPathOption {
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
    boardJEEBalanceConfusion?: boolean;
    timePressure?: string[];
    careerClarityLack?: boolean;
    problemSolvingSpeed?: string[];
    studyEfficiency?: string[];
    scoreGap?: string[];
  };
}

const JEE12TH_PATHS: PathDefinition[] = [
  {
    pathId: "board_jee_balance_primary",
    title: "Board-JEE Balance Path",
    icon: "⚖️",
    gradient: "from-blue-500 to-indigo-600",
    description: "A balanced approach that helps you manage both Board exams and JEE prep simultaneously. Best for students struggling to balance Board syllabus with JEE preparation. Focuses on time allocation, priority management, and strategic planning.",
    scoringCriteria: {
      boardJEEBalanceConfusion: true,
      timePressure: ["high", "moderate"],
    },
  },
  {
    pathId: "time_optimization_primary",
    title: "Time Optimization Path",
    icon: "⏰",
    gradient: "from-orange-500 to-red-600",
    description: "An efficiency-focused approach that maximizes your limited time before JEE. Best for students with high time pressure who need quick wins and efficient strategies. Emphasizes time management, efficiency techniques, and strategic focus.",
    scoringCriteria: {
      timePressure: ["high"],
      studyEfficiency: ["low", "moderate"],
      problemSolvingSpeed: ["low", "moderate"],
    },
  },
  {
    pathId: "score_improvement_primary",
    title: "Score Improvement Path",
    icon: "📈",
    gradient: "from-purple-500 to-pink-600",
    description: "A goal-oriented approach focused on improving your JEE score and rank. Best for students with clear career goals who need targeted improvement strategies. Focuses on score/rank targets, subject-specific strategies, and problem-solving speed.",
    scoringCriteria: {
      careerClarityLack: false,
      scoreGap: ["high", "moderate"],
      problemSolvingSpeed: ["low", "moderate", "high"],
    },
  },
];

// ==============================================================================
// PATH SCORING & SELECTION
// ==============================================================================

function scorePath(
  path: PathDefinition,
  psychology: JEE12thPsychologyProfile,
  context: JEE12thContext,
  roadmap: JEE12thScoreImprovementRoadmap,
  finalSignals: FinalSignals
): { score: number; suitability: string } {
  let score = 0;
  const reasons: string[] = [];

  const boardJEEBalanceConfusion = psychology.psychologicalBarriers.boardJEEBalanceConfusion;
  const timePressure = context.timeConstraints.timePressure;
  const careerClarityLack = psychology.psychologicalBarriers.careerClarityLack;
  const scoreGap = roadmap.targetState.score - roadmap.currentState.score;
  const scoreGapLevel = scoreGap > 100 ? 'high' : scoreGap > 50 ? 'moderate' : 'low';

  // Board-JEE balance match (0-35 points)
  if (path.scoringCriteria.boardJEEBalanceConfusion === true && boardJEEBalanceConfusion) {
    score += 35;
    reasons.push("Board-JEE balance confusion matches");
  } else if (path.scoringCriteria.boardJEEBalanceConfusion === true) {
    score += 5;
  }

  // Time pressure match (0-30 points)
  if (path.scoringCriteria.timePressure?.includes(timePressure)) {
    score += 30;
    reasons.push(`Time pressure (${timePressure}) matches`);
  } else if (path.scoringCriteria.timePressure) {
    score += 10;
  }

  // Career clarity match (0-20 points)
  if (path.scoringCriteria.careerClarityLack === false && !careerClarityLack) {
    score += 20;
    reasons.push("Career clarity matches");
  } else if (path.scoringCriteria.careerClarityLack === false) {
    score += 5;
  }

  // Score gap match (0-15 points)
  if (path.scoringCriteria.scoreGap?.includes(scoreGapLevel)) {
    score += 15;
    reasons.push(`Score gap (${scoreGapLevel}) matches`);
  } else if (path.scoringCriteria.scoreGap) {
    score += 5;
  }

  const suitability = reasons.length > 0
    ? `Best fit because: ${reasons.join(", ")}.`
    : "A suitable path based on your profile.";

  return { score, suitability };
}

/**
 * Get top 3 path options for JEE 12th (without generating full slides)
 */
export function getJEE12thPathOptions(
  psychology: JEE12thPsychologyProfile,
  context: JEE12thContext,
  roadmap: JEE12thScoreImprovementRoadmap,
  finalSignals: FinalSignals
): JEE12thPathOption[] {
  const scoredPaths = JEE12TH_PATHS.map((path) => {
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

/**
 * Select stimulation path based on psychology and context (legacy function)
 */
export function selectJEE12thStimulationPath(
  psychology: JEE12thPsychologyProfile,
  context: JEE12thContext
): string {
  if (psychology.psychologicalBarriers.boardJEEBalanceConfusion) {
    return 'board_jee_balance_primary';
  }
  
  if (psychology.psychologicalBarriers.careerClarityLack) {
    return 'career_clarity_focused';
  }
  
  if (context.timeConstraints.timePressure === 'high') {
    return 'time_optimization_primary';
  }
  
  return 'score_improvement_primary'; // Default to score improvement
}

/**
 * Personalize prompt with variables
 */
function personalizePrompt(
  promptTemplate: string,
  signals: FinalSignals,
  psychology: JEE12thPsychologyProfile,
  context: JEE12thContext,
  studyPattern: JEE12thStudyPattern,
  subjectPlan: JEE12thSubjectImprovementPlan,
  roadmap: JEE12thScoreImprovementRoadmap,
  age: number = 18
): string {
  const currentScore = roadmap.currentState.score;
  const targetScore = roadmap.targetState.score;
  const currentRank = roadmap.currentState.rank;
  const targetRank = roadmap.targetState.rank;
  
  // Build replacements
  const replacements: Record<string, string> = {
    '{{AGE}}': age.toString(),
    '{{CURRENT_SCORE}}': currentScore.toString(),
    '{{TARGET_SCORE}}': targetScore.toString(),
    '{{CURRENT_RANK}}': currentRank,
    '{{TARGET_RANK}}': targetRank,
    '{{SCORE_GAP}}': (targetScore - currentScore).toString(),
    '{{RANK_GAP}}': `${currentRank} → ${targetRank}`,
    '{{WEAK_SUBJECT}}': subjectPlan.overallAssessment.weakestSubject,
    '{{STRONG_SUBJECT}}': subjectPlan.overallAssessment.strongestSubject,
    '{{STRESS_LEVEL}}': psychology.emotionalState.stressLevel,
    '{{CLARITY_LEVEL}}': psychology.emotionalState.clarityLevel,
    '{{BOARD_HOURS}}': studyPattern.studySchedule.boardHours.toString(),
    '{{JEE_HOURS}}': studyPattern.studySchedule.jeeHours.toString(),
    '{{TOTAL_HOURS}}': studyPattern.studySchedule.totalHours.toString(),
    '{{DAILY_PROBLEMS}}': studyPattern.problemSolvingStrategy.dailyTarget.toString(),
    '{{BOARD_PROBLEMS}}': studyPattern.problemSolvingStrategy.boardJEESplit.boardProblems.toString(),
    '{{JEE_PROBLEMS}}': studyPattern.problemSolvingStrategy.boardJEESplit.jeeProblems.toString(),
    '{{MONTHS_UNTIL_BOARD}}': context.timeConstraints.monthsUntilBoard.toString(),
    '{{MONTHS_UNTIL_JEE}}': context.timeConstraints.monthsUntilJEE.toString(),
    '{{BOARD_JEE_BALANCE}}': context.boardJEEBalance.currentSplit.balance,
    '{{QUICK_WINS}}': subjectPlan.quickWins.slice(0, 2).map(q => q.chapter).join(', '),
    '{{HIGH_OVERLAP_CHAPTERS}}': context.boardJEEBalance.syllabusOverlap.highOverlapChapters.slice(0, 3).join(', '),
    '{{SUCCESS_PROBABILITY}}': roadmap.successProbability.toString()
  };
  
  // Replace variables
  let prompt = promptTemplate;
  for (const [key, value] of Object.entries(replacements)) {
    prompt = prompt.replace(new RegExp(key, 'g'), value);
  }
  
  return prompt;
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
  const baseSlide1 = `You are a supportive, time-aware advisor for JEE 12th students in India. You're talking to an {{AGE}} year old student preparing for both Board exams and JEE.

STUDENT PROFILE:
- Age: {{AGE}} years
- Current Score: {{CURRENT_SCORE}}/300
- Target Score: {{TARGET_SCORE}}/300
- Current Rank: {{CURRENT_RANK}}
- Target Rank: {{TARGET_RANK}}
- Score Gap: {{SCORE_GAP}} points
- Stress Level: {{STRESS_LEVEL}}
- Clarity Level: {{CLARITY_LEVEL}}
- Time Pressure: {{TIME_PRESSURE}}
- Board Hours: {{BOARD_HOURS}}h/day
- JEE Hours: {{JEE_HOURS}}h/day

CONTEXT:
- Final year of school (12th grade)
- Less than 1 year until JEE Main
- Balancing Board exams with JEE prep
- High time pressure
- Career decisions ahead (IIT/NIT branch selection)

YOUR TASK:
Write Slide 1 content: "Current State & Board-JEE Balance"

**Cover:**
1. Acknowledge their current state (score, rank)
2. Board-JEE balance challenge
3. Time pressure awareness
4. Potential for improvement
5. Strategic approach needed

**Tone:**
- Empathetic and supportive
- Time-aware and realistic
- Strategic and focused
- Age-appropriate (17-18 years)
- JEE-specific (rank targets, score improvement)

Write 250-300 words. Return ONLY the content, no markdown, no JSON.`;

  const baseSlide2 = `You are a time management advisor for JEE 12th students.

STUDENT CONTEXT:
- Time Pressure: {{TIME_PRESSURE}}
- Board Hours: {{BOARD_HOURS}}h/day
- JEE Hours: {{JEE_HOURS}}h/day
- Weak Subject: {{WEAK_SUBJECT}}
- Strong Subject: {{STRONG_SUBJECT}}

YOUR TASK:
Write Slide 2 content: "Time Allocation & Strategic Focus"

**Cover:**
1. Time allocation strategy (Board vs JEE)
2. Priority management
3. Strategic focus areas
4. Efficiency techniques
5. Quick wins

**Tone:**
- Practical and actionable
- Time-focused
- Efficiency-aware
- JEE-specific (problem-solving speed, time management)

Write 250-300 words. Return ONLY the content, no markdown, no JSON.`;

  const baseSlide3 = `You are a subject improvement advisor for JEE 12th students.

STUDENT CONTEXT:
- Weak Subject: {{WEAK_SUBJECT}}
- Strong Subject: {{STRONG_SUBJECT}}
- Problem-Solving Speed: {{PROBLEM_SOLVING_SPEED}}
- Study Efficiency: {{STUDY_EFFICIENCY}}

YOUR TASK:
Write Slide 3 content: "Subject-Specific Improvement Strategy"

**Cover:**
1. Subject-specific weaknesses
2. Improvement strategies per subject
3. Problem-solving speed enhancement
4. Practice strategies
5. Time allocation per subject

**Tone:**
- Subject-focused
- Improvement-oriented
- Practice-aware
- JEE-specific (Math/Physics/Chemistry strategies)

Write 250-300 words. Return ONLY the content, no markdown, no JSON.`;

  const baseSlide4 = `You are a score improvement advisor for JEE 12th students.

ROADMAP:
- Current Score: {{CURRENT_SCORE}}/300
- Target Score: {{TARGET_SCORE}}/300
- Score Gap: {{SCORE_GAP}} points
- Current Rank: {{CURRENT_RANK}}
- Target Rank: {{TARGET_RANK}}
- Rank Gap: {{RANK_GAP}}

YOUR TASK:
Write Slide 4 content: "Score Improvement Roadmap"

**Cover:**
1. Score improvement timeline
2. Milestone-based approach
3. Rank target strategy
4. Phase-by-phase improvement
5. Success probability

**Tone:**
- Goal-oriented
- Milestone-focused
- Rank-aware
- JEE-specific (JEE Main rank targets)

Write 250-300 words. Return ONLY the content, no markdown, no JSON.`;

  const baseSlide5 = `You are a career and motivation advisor for JEE 12th students.

STUDENT CONTEXT:
- Career Clarity: {{CAREER_CLARITY}}
- Stress Level: {{STRESS_LEVEL}}
- Motivation: {{MOTIVATION_LEVEL}}
- Success Probability: {{SUCCESS_PROBABILITY}}%

YOUR TASK:
Write Slide 5 content: "Career Clarity & Motivation"

**Cover:**
1. Career exploration (IIT/NIT branches)
2. Motivation maintenance
3. Stress management
4. Long-term goals
5. Action items

**Tone:**
- Career-exploratory
- Motivation-focused
- Stress-aware
- Forward-looking
- JEE-specific (IIT/NIT goals, branch selection)

Write 250-300 words. Return ONLY the content, no markdown, no JSON.`;

  if (pathId === "board_jee_balance_primary") {
    return {
      slide1: baseSlide1.replace("Current State & Board-JEE Balance", "Balancing Board & JEE: Your Strategic Path").replace("Acknowledge their current state", "Emphasize the importance of balancing Board exams with JEE prep - this is a strategic challenge that requires careful time allocation"),
      slide2: baseSlide2.replace("Time Allocation & Strategic Focus", "Board-JEE Time Balance Strategy").replace("Time allocation strategy", "How to balance Board syllabus (40%) with JEE prep (60%) - strategic time allocation, priority management"),
      slide3: baseSlide3.replace("Subject-Specific Improvement Strategy", "Balanced Subject Strategy").replace("Subject-specific weaknesses", "How to improve subjects while balancing Board and JEE requirements - integrated approach"),
      slide4: baseSlide4.replace("Score Improvement Roadmap", "Balanced Improvement Roadmap").replace("Score improvement timeline", "Timeline that balances Board exam preparation with JEE score improvement - dual focus strategy"),
      slide5: baseSlide5.replace("Career Clarity & Motivation", "Balance-Focused Action Plan").replace("Career exploration", "Maintain motivation while balancing both exams, manage stress, focus on long-term goals (Board + JEE success)"),
    };
  }

  if (pathId === "time_optimization_primary") {
    return {
      slide1: baseSlide1.replace("Current State & Board-JEE Balance", "Time Optimization: Maximizing Efficiency").replace("Acknowledge their current state", "Acknowledge their high time pressure and emphasize that efficiency is key - every minute counts, strategic focus is critical"),
      slide2: baseSlide2.replace("Time Allocation & Strategic Focus", "Efficiency-First Time Strategy").replace("Time allocation strategy", "Efficiency techniques: Quick wins, time-saving strategies, eliminate time wasters, maximize study efficiency"),
      slide3: baseSlide3.replace("Subject-Specific Improvement Strategy", "Efficient Subject Improvement").replace("Subject-specific weaknesses", "Efficient improvement strategies: Focus on high-impact areas, quick improvement techniques, time-efficient practice"),
      slide4: baseSlide4.replace("Score Improvement Roadmap", "Efficient Score Improvement").replace("Score improvement timeline", "Efficient timeline: Quick wins first, then sustained improvement, maximize score gain per hour invested"),
      slide5: baseSlide5.replace("Career Clarity & Motivation", "Efficiency-Focused Action Plan").replace("Career exploration", "Start TODAY with efficiency techniques, maintain high motivation through quick wins, manage time pressure strategically"),
    };
  }

  if (pathId === "score_improvement_primary") {
    return {
      slide1: baseSlide1.replace("Current State & Board-JEE Balance", "Score Improvement: Reaching Your Target").replace("Acknowledge their current state", "Acknowledge their clear goals and current score - focus on the gap to target, strategic improvement approach"),
      slide2: baseSlide2.replace("Time Allocation & Strategic Focus", "Score-Focused Time Strategy").replace("Time allocation strategy", "Time allocation focused on score improvement: Target weak areas, maximize score gain, strategic practice"),
      slide3: baseSlide3.replace("Subject-Specific Improvement Strategy", "Score Improvement Strategy").replace("Subject-specific weaknesses", "Subject-specific improvement: Target score gaps, problem-solving speed enhancement, practice strategies for score gain"),
      slide4: baseSlide4.replace("Score Improvement Roadmap", "Score Improvement Roadmap").replace("Score improvement timeline", "Score improvement timeline: Milestone-based approach, rank target strategy, phase-by-phase score gain"),
      slide5: baseSlide5.replace("Career Clarity & Motivation", "Score Improvement Action Plan").replace("Career exploration", "Start TODAY with score improvement focus, maintain motivation through progress tracking, achieve rank targets"),
    };
  }

  // Default: board_jee_balance_primary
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
  const path = JEE12TH_PATHS.find((p) => p.pathId === pathId);
  if (path) {
    return {
      title: path.title,
      icon: path.icon,
      gradient: path.gradient,
    };
  }
  // Default fallback
  return {
    title: "Board-JEE Balance Path",
    icon: "⚖️",
    gradient: "from-blue-500 to-indigo-600",
  };
}

/**
 * Generate Slide 1: Current State & Board-JEE Balance
 */
async function generateSlide1(
  signals: FinalSignals,
  psychology: JEE12thPsychologyProfile,
  context: JEE12thContext,
  studyPattern: JEE12thStudyPattern,
  subjectPlan: JEE12thSubjectImprovementPlan,
  roadmap: JEE12thScoreImprovementRoadmap,
  age: number
): Promise<StimulationSlide> {
  const promptTemplate = `You are a compassionate, context-aware advisor for JEE 12th students in India. You're talking to an {{AGE}} year old student balancing board exams and JEE preparation.

STUDENT PROFILE:
- Age: {{AGE}} years
- Current JEE Main Score: {{CURRENT_SCORE}}/300
- Current Rank: {{CURRENT_RANK}}
- Target Score: {{TARGET_SCORE}}/300
- Target Rank: {{TARGET_RANK}}
- Stress Level: {{STRESS_LEVEL}}
- Clarity Level: {{CLARITY_LEVEL}}
- Board-JEE Balance: {{BOARD_JEE_BALANCE}}
- Months until Board: {{MONTHS_UNTIL_BOARD}}
- Months until JEE: {{MONTHS_UNTIL_JEE}}

CONTEXT:
- Balancing board exams and JEE preparation (dual preparation)
- Time constraints: Limited hours per day
- Syllabus overlap exists - can be leveraged
- First attempt - no failure baggage, but high expectations
- Parental expectations and peer comparison

YOUR TASK:
Write Slide 1 content: "Current State & Board-JEE Balance"

**Cover:**
1. Acknowledge their dual preparation challenge
2. Current state assessment (score, rank, balance)
3. Board-JEE balance status (where they are, where they need to be)
4. Time constraint awareness
5. Realistic expectations for improvement

**Tone:**
- Understanding and supportive (dual preparation is challenging)
- Practical and actionable (focus on what works)
- Age-appropriate (17-18 year old psychology)
- Forward-looking (this is achievable)

Write 250-300 words. Return ONLY the content, no markdown, no JSON.`;

  const prompt = personalizePrompt(promptTemplate, signals, psychology, context, studyPattern, subjectPlan, roadmap, age);
  
  try {
    const response = await aiGateway.callAI({
      role: 'explanation',
      prompt,
      model_preference: 'openai',
      constraints: {
        required_tone: 'understanding, supportive, practical'
      }
    });
    
    const content = response.success ? response.content : null;
    
    return {
      slideNumber: 1,
      heading: 'Current State & Board-JEE Balance',
      subheading: 'Understanding your dual preparation challenge',
      content: content || psychology.encouragementMessage,
      stats: [
        { label: 'Current Score', value: `${roadmap.currentState.score}/300`, icon: '📊' },
        { label: 'Current Rank', value: roadmap.currentState.rank, icon: '🎯' },
        { label: 'Board Hours', value: `${studyPattern.studySchedule.boardHours}h/day`, icon: '📚' },
        { label: 'JEE Hours', value: `${studyPattern.studySchedule.jeeHours}h/day`, icon: '⚡' }
      ],
      callout: context.timeConstraints.timePressure === 'high'
        ? { type: 'warning' as const, text: 'Time is limited. Focus on high-overlap chapters and efficient strategies.' }
        : { type: 'info' as const, text: 'Maintain balance between board and JEE preparation. Both matter.' },
      actionItems: [
        'Assess your current board-JEE balance',
        'Adjust time allocation based on approaching exams',
        'Leverage syllabus overlap for efficiency',
        'Set realistic expectations for improvement'
      ]
    };
  } catch (error) {
    logger.error('[JEE 12th Stimulation] Slide 1 generation failed', { error });
    return {
      slideNumber: 1,
      heading: 'Current State & Board-JEE Balance',
      content: psychology.encouragementMessage,
      actionItems: ['Assess balance', 'Set realistic goals', 'Leverage overlap']
    };
  }
}

/**
 * Generate Slide 2: Study Pattern & Time Optimization
 */
async function generateSlide2(
  signals: FinalSignals,
  psychology: JEE12thPsychologyProfile,
  context: JEE12thContext,
  studyPattern: JEE12thStudyPattern,
  subjectPlan: JEE12thSubjectImprovementPlan,
  roadmap: JEE12thScoreImprovementRoadmap,
  age: number
): Promise<StimulationSlide> {
  const promptTemplate = `You are a study strategy advisor for JEE 12th students balancing board and JEE.

STUDENT CONTEXT:
- Total study hours: {{TOTAL_HOURS}} hours/day
- Board hours: {{BOARD_HOURS}}h | JEE hours: {{JEE_HOURS}}h
- Daily problems: {{DAILY_PROBLEMS}} (Board: {{BOARD_PROBLEMS}}, JEE: {{JEE_PROBLEMS}})
- Learning style: ${studyPattern.learningStyle.preferredApproach}
- Months until Board: {{MONTHS_UNTIL_BOARD}}
- Months until JEE: {{MONTHS_UNTIL_JEE}}

YOUR TASK:
Write Slide 2 content: "Your Personalized Study Pattern & Time Optimization"

**Cover:**
1. Learning style explanation (why this approach works)
2. Daily schedule breakdown (board + JEE + revision)
3. Weekly plan overview
4. Time optimization strategies
5. Board-JEE balance tips

**Tone:**
- Practical and actionable
- Time-aware (acknowledge constraints)
- Balance-focused

Write 250-300 words. Return ONLY the content, no markdown, no JSON.`;

  const prompt = personalizePrompt(promptTemplate, signals, psychology, context, studyPattern, subjectPlan, roadmap, age);
  
  try {
    const response = await aiGateway.callAI({
      role: 'explanation',
      prompt,
      model_preference: 'openai',
      constraints: {
        required_tone: 'practical, actionable, time-aware'
      }
    });
    
    const content = response.success ? response.content : null;
    
    return {
      slideNumber: 2,
      heading: 'Your Personalized Study Pattern',
      subheading: studyPattern.learningStyle.preferredApproach,
      content: content || studyPattern.learningStyle.explanation,
      stats: [
        { label: 'Total Hours', value: `${studyPattern.studySchedule.totalHours}h`, icon: '⏰' },
        { label: 'Board Focus', value: `${studyPattern.studySchedule.boardHours}h`, icon: '📚' },
        { label: 'JEE Focus', value: `${studyPattern.studySchedule.jeeHours}h`, icon: '⚡' },
        { label: 'Daily Problems', value: `${studyPattern.problemSolvingStrategy.dailyTarget}`, icon: '🔢' }
      ],
      actionItems: [
        'Follow the daily study schedule',
        'Maintain board-JEE balance',
        'Practice problems daily as per target',
        ...studyPattern.efficiencyTips.slice(0, 2)
      ]
    };
  } catch (error) {
    logger.error('[JEE 12th Stimulation] Slide 2 generation failed', { error });
    return {
      slideNumber: 2,
      heading: 'Your Personalized Study Pattern',
      content: studyPattern.learningStyle.explanation,
      actionItems: studyPattern.efficiencyTips.slice(0, 4)
    };
  }
}

/**
 * Generate Slide 3: Subject Improvement & Board-JEE Integration
 */
async function generateSlide3(
  signals: FinalSignals,
  psychology: JEE12thPsychologyProfile,
  context: JEE12thContext,
  studyPattern: JEE12thStudyPattern,
  subjectPlan: JEE12thSubjectImprovementPlan,
  roadmap: JEE12thScoreImprovementRoadmap,
  age: number
): Promise<StimulationSlide> {
  const promptTemplate = `You are a subject strategy advisor for JEE 12th students.

STUDENT CONTEXT:
- Weakest Subject: {{WEAK_SUBJECT}} (needs improvement)
- Strongest Subject: {{STRONG_SUBJECT}} (maintain this)
- Quick Wins: {{QUICK_WINS}}
- High Overlap Chapters: {{HIGH_OVERLAP_CHAPTERS}}

BOARD-JEE INTEGRATION:
- High overlap chapters can be studied once for both
- Board preparation strengthens JEE fundamentals
- JEE practice improves board problem-solving

YOUR TASK:
Write Slide 3 content: "Subject Improvement & Board-JEE Integration"

**Cover:**
1. Overall strategy (focus on weak subject while maintaining strong)
2. Quick wins explanation (why start with these)
3. Board-JEE integration strategy (leverage overlap)
4. Subject-specific approach
5. Time-efficient improvements

**Tone:**
- Strategic and actionable
- Integration-focused (board + JEE)
- Efficiency-aware

Write 250-300 words. Return ONLY the content, no markdown, no JSON.`;

  const prompt = personalizePrompt(promptTemplate, signals, psychology, context, studyPattern, subjectPlan, roadmap, age);
  
  try {
    const response = await aiGateway.callAI({
      role: 'explanation',
      prompt,
      model_preference: 'openai',
      constraints: {
        required_tone: 'strategic, integration-focused, efficiency-aware'
      }
    });
    
    const content = response.success ? response.content : null;
    
    return {
      slideNumber: 3,
      heading: 'Subject Improvement & Board-JEE Integration',
      subheading: `Focus on ${subjectPlan.overallAssessment.weakestSubject} while maintaining ${subjectPlan.overallAssessment.strongestSubject}`,
      content: content || subjectPlan.overallAssessment.overallStrategy,
      stats: [
        { label: 'Quick Wins', value: `${subjectPlan.quickWins.length} chapters`, icon: '⚡' },
        { label: 'High Overlap', value: `${context.boardJEEBalance.syllabusOverlap.highOverlapChapters.length} chapters`, icon: '🔄' }
      ],
      actionItems: [
        `Start with quick wins: ${subjectPlan.quickWins.slice(0, 2).map(q => q.chapter).join(', ')}`,
        `Focus on high-overlap chapters: ${context.boardJEEBalance.syllabusOverlap.highOverlapChapters.slice(0, 2).join(', ')}`,
        `Maintain ${subjectPlan.overallAssessment.strongestSubject} strength`,
        'Leverage board preparation for JEE fundamentals'
      ]
    };
  } catch (error) {
    logger.error('[JEE 12th Stimulation] Slide 3 generation failed', { error });
    return {
      slideNumber: 3,
      heading: 'Subject Improvement & Board-JEE Integration',
      content: subjectPlan.overallAssessment.overallStrategy,
      actionItems: subjectPlan.quickWins.slice(0, 3).map(q => `Quick win: ${q.chapter}`)
    };
  }
}

/**
 * Generate Slide 4: Timeline & Milestones (Pre-Board & Post-Board)
 */
async function generateSlide4(
  signals: FinalSignals,
  psychology: JEE12thPsychologyProfile,
  context: JEE12thContext,
  studyPattern: JEE12thStudyPattern,
  subjectPlan: JEE12thSubjectImprovementPlan,
  roadmap: JEE12thScoreImprovementRoadmap,
  age: number
): Promise<StimulationSlide> {
  const promptTemplate = `You are a timeline advisor for JEE 12th students.

ROADMAP:
- Total Timeline: ${roadmap.timeline.totalMonths} months
- Pre-Board: ${context.timeConstraints.monthsUntilBoard} months
- Post-Board: ${roadmap.timeline.totalMonths - context.timeConstraints.monthsUntilBoard} months
- Current Score: {{CURRENT_SCORE}}/300
- Target Score: {{TARGET_SCORE}}/300
- Success Probability: {{SUCCESS_PROBABILITY}}%

PHASES:
${roadmap.timeline.phases.map((p, i) => `${i + 1}. ${p.phase}: ${p.focus} (Balance: ${p.boardJEEBalance})`).join('\n')}

YOUR TASK:
Write Slide 4 content: "Timeline & Milestones"

**Cover:**
1. Overall timeline overview
2. Pre-board phase strategy (board focus + JEE practice)
3. Post-board phase strategy (intensive JEE preparation)
4. Key milestones and expected improvements
5. Motivation tips for each phase

**Tone:**
- Timeline-focused and structured
- Phase-aware (pre-board vs post-board)
- Motivation-maintaining

Write 250-300 words. Return ONLY the content, no markdown, no JSON.`;

  const prompt = personalizePrompt(promptTemplate, signals, psychology, context, studyPattern, subjectPlan, roadmap, age);
  
  try {
    const response = await aiGateway.callAI({
      role: 'explanation',
      prompt,
      model_preference: 'openai',
      constraints: {
        required_tone: 'timeline-focused, phase-aware, motivation-maintaining'
      }
    });
    
    const content = response.success ? response.content : null;
    
    return {
      slideNumber: 4,
      heading: 'Timeline & Milestones',
      subheading: `${roadmap.timeline.totalMonths} months to JEE Main (${context.timeConstraints.monthsUntilBoard} months until board)`,
      content: content || `Your ${roadmap.timeline.totalMonths}-month roadmap with pre-board and post-board phases.`,
      stats: [
        { label: 'Total Phases', value: `${roadmap.timeline.phases.length}`, icon: '📅' },
        { label: 'Success Probability', value: `${roadmap.successProbability}%`, icon: '🎯' },
        { label: 'Score Improvement', value: `+${roadmap.targetState.score - roadmap.currentState.score}`, icon: '📈' }
      ],
      actionItems: [
        'Follow the phase-by-phase plan',
        'Adjust focus as board exams approach',
        'Track milestones and celebrate achievements',
        ...roadmap.timeline.phases[0]?.motivationTips.slice(0, 2) || []
      ]
    };
  } catch (error) {
    logger.error('[JEE 12th Stimulation] Slide 4 generation failed', { error });
    return {
      slideNumber: 4,
      heading: 'Timeline & Milestones',
      content: `Your ${roadmap.timeline.totalMonths}-month improvement roadmap.`,
      actionItems: roadmap.timeline.phases[0]?.motivationTips.slice(0, 4) || []
    };
  }
}

/**
 * Generate Slide 5: Action Items & Support
 */
async function generateSlide5(
  signals: FinalSignals,
  psychology: JEE12thPsychologyProfile,
  context: JEE12thContext,
  studyPattern: JEE12thStudyPattern,
  subjectPlan: JEE12thSubjectImprovementPlan,
  roadmap: JEE12thScoreImprovementRoadmap,
  age: number
): Promise<StimulationSlide> {
  const promptTemplate = `You are a support advisor for JEE 12th students in India.

IMMEDIATE ACTIONS:
- Start with quick wins to build confidence
- Follow the study schedule
- Focus on board-JEE balance
- Leverage syllabus overlap

SUPPORT NEEDS:
- Strategic: ${psychology.supportNeeds.strategic.join(', ')}
- Emotional: ${psychology.supportNeeds.emotional.join(', ')}
- Practical: ${psychology.supportNeeds.practical.join(', ')}
- Clarity: ${psychology.supportNeeds.clarity.join(', ')}

CONTEXT:
- Board exam pressure: ${psychology.indianContextAwareness.boardExamPressure}
- Career clarity: ${psychology.indianContextAwareness.careerClarity}
- Time pressure: ${context.timeConstraints.timePressure}

YOUR TASK:
Write Slide 5 content: "Action Items & Support"

**Cover:**
1. Immediate action items
2. Support strategies (how to get help)
3. Board-JEE balance guidance
4. Career clarity guidance (if needed)
5. Final encouragement message

**Tone:**
- Action-oriented
- Supportive and encouraging
- Context-aware (board-JEE, time constraints)
- Forward-looking

Write 250-300 words. Return ONLY the content, no markdown, no JSON.`;

  const prompt = personalizePrompt(promptTemplate, signals, psychology, context, studyPattern, subjectPlan, roadmap, age);
  
  try {
    const response = await aiGateway.callAI({
      role: 'explanation',
      prompt,
      model_preference: 'openai',
      constraints: {
        required_tone: 'action-oriented, supportive, context-aware'
      }
    });
    
    const content = response.success ? response.content : null;
    
    return {
      slideNumber: 5,
      heading: 'Action Items & Support',
      subheading: 'Your next steps and support resources',
      content: content || psychology.encouragementMessage,
      callout: context.timeConstraints.timePressure === 'high'
        ? { type: 'warning' as const, text: 'Time is limited. Focus on high-overlap chapters and efficient strategies.' }
        : { type: 'info' as const, text: 'Maintain board-JEE balance. Both exams matter for your future.' },
      actionItems: [
        'Start with quick wins to build confidence',
        'Follow the study schedule consistently',
        'Leverage syllabus overlap for efficiency',
        ...roadmap.supportStrategies.slice(0, 2)
      ]
    };
  } catch (error) {
    logger.error('[JEE 12th Stimulation] Slide 5 generation failed', { error });
    return {
      slideNumber: 5,
      heading: 'Action Items & Support',
      content: psychology.encouragementMessage,
      actionItems: roadmap.supportStrategies.slice(0, 4)
    };
  }
}

// ==============================================================================
// SINGLE PATH GENERATION
// ==============================================================================

/**
 * Generate a single JEE 12th path with path-specific templates
 */
export async function generateSingleJEE12thPath(
  pathId: string,
  finalSignals: FinalSignals,
  psychology: JEE12thPsychologyProfile,
  context: JEE12thContext,
  studyPattern: JEE12thStudyPattern,
  subjectPlan: JEE12thSubjectImprovementPlan,
  roadmap: JEE12thScoreImprovementRoadmap,
  age: number = 18
): Promise<JEE12thStimulationPath> {
  const templates = getPathSlideTemplates(pathId);
  const metadata = getPathMetadata(pathId);

  // Add timeout wrapper for individual AI calls (30 seconds per slide)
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
    const prompt = personalizePrompt(promptTemplate, finalSignals, psychology, context, studyPattern, subjectPlan, roadmap, age);
    
    const aiCall = aiGateway.callAI({
      role: 'explanation',
      prompt,
      model_preference: 'openai',
      constraints: {
        required_tone: 'empathetic, time-aware, strategic'
      }
    });

    const timeoutPromise = new Promise<StimulationSlide>((resolve) => {
      setTimeout(() => {
        logger.warn(`[JEE 12th Stimulation] Slide ${slideNumber} generation timed out after 30s`);
        resolve({
          slideNumber,
          heading,
          subheading,
          content: fallbackContent,
          stats,
          callout,
          actionItems: fallbackActions,
        });
      }, 30000); // 30 second timeout
    });

    try {
      const response = await Promise.race([aiCall, timeoutPromise]);
      if ('success' in response && response.success) {
        return {
          slideNumber,
          heading,
          subheading,
          content: response.content || fallbackContent,
          stats,
          callout,
          actionItems: fallbackActions,
        };
      }
      return {
        slideNumber,
        heading,
        subheading,
        content: fallbackContent,
        stats,
        callout,
        actionItems: fallbackActions,
      };
    } catch (error) {
      logger.error(`[JEE 12th Stimulation] Slide ${slideNumber} generation failed`, { error });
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

  // Generate all 5 slides in parallel with individual timeouts
  const [slide1, slide2, slide3, slide4, slide5] = await Promise.all([
    generateSlideWithTimeout(
      1,
      'Current State & Board-JEE Balance',
      'Understanding where you stand and your strategic path',
      templates.slide1,
      psychology.encouragementMessage || 'Your current state assessment and strategic approach.',
      ['Assess your current score and rank', 'Evaluate Board-JEE balance', 'Set realistic targets', 'Plan your strategic approach'],
      [
        { label: 'Current Score', value: `${roadmap.currentState.score}/300`, icon: '📊' },
        { label: 'Target Score', value: `${roadmap.targetState.score}/300`, icon: '🎯' },
        { label: 'Time Pressure', value: context.timeConstraints.timePressure, icon: '⏰' },
        { label: 'Success Probability', value: `${roadmap.successProbability}%`, icon: '📈' }
      ],
      context.timeConstraints.timePressure === 'high'
        ? { type: 'warning' as const, text: 'High time pressure - focus on efficiency and strategic priorities.' }
        : { type: 'info' as const, text: 'Balance Board exams with JEE prep strategically.' }
    ),
    generateSlideWithTimeout(
      2,
      'Time Allocation & Strategic Focus',
      studyPattern.studySchedule.dailyStructure,
      templates.slide2,
      'Strategic time allocation between Board and JEE preparation',
      ['Allocate time between Board and JEE', 'Set strategic priorities', 'Focus on efficiency'],
      [
        { label: 'Board Hours', value: `${studyPattern.studySchedule.boardHours}h`, icon: '📚' },
        { label: 'JEE Hours', value: `${studyPattern.studySchedule.jeeHours}h`, icon: '🎯' },
        { label: 'Total Hours', value: `${studyPattern.studySchedule.totalHours}h`, icon: '⏰' }
      ]
    ),
    generateSlideWithTimeout(
      3,
      'Subject-Specific Improvement Strategy',
      subjectPlan.overallAssessment.weakestSubject,
      templates.slide3,
      `Focus on improving ${subjectPlan.overallAssessment.weakestSubject} while maintaining ${subjectPlan.overallAssessment.strongestSubject}.`,
      ['Identify subject weaknesses', 'Focus on improvement areas', 'Maintain strong subjects', ...subjectPlan.quickWins.slice(0, 2).map(q => q.chapter)],
      [
        { label: 'Weak Subject', value: subjectPlan.overallAssessment.weakestSubject, icon: '⚠️' },
        { label: 'Strong Subject', value: subjectPlan.overallAssessment.strongestSubject, icon: '✅' },
        { label: 'Quick Wins', value: `${subjectPlan.quickWins.length}`, icon: '⚡' }
      ]
    ),
    generateSlideWithTimeout(
      4,
      'Score Improvement Roadmap',
      `${roadmap.currentState.score} → ${roadmap.targetState.score} (${roadmap.targetState.score - roadmap.currentState.score} points)`,
      templates.slide4,
      `Your score improvement roadmap from ${roadmap.currentState.score} to ${roadmap.targetState.score}.`,
      ['Follow the improvement timeline', 'Track milestones', 'Adjust strategy as needed', ...roadmap.timeline.phases[0]?.milestones.slice(0, 2).map(m => m.milestone) || []],
      [
        { label: 'Score Gap', value: `${roadmap.targetState.score - roadmap.currentState.score}`, icon: '📊' },
        { label: 'Success Probability', value: `${roadmap.successProbability}%`, icon: '🎯' },
        { label: 'Target Rank', value: roadmap.targetState.rank, icon: '🏆' }
      ]
    ),
    generateSlideWithTimeout(
      5,
      'Career Clarity & Motivation',
      'Exploring your future and maintaining motivation',
      templates.slide5,
      psychology.encouragementMessage || 'Maintain motivation and explore your career options.',
      ['Explore IIT/NIT branches', 'Set career goals', 'Maintain motivation', 'Manage stress'],
      undefined,
      psychology.psychologicalBarriers.careerClarityLack
        ? { type: 'warning' as const, text: 'Focus on career exploration to clarify your goals.' }
        : { type: 'success' as const, text: 'You have clear career goals - use them to stay motivated.' }
    )
  ]);

  return {
    pathId,
    title: metadata.title,
    icon: metadata.icon,
    gradient: metadata.gradient,
    slides: [slide1, slide2, slide3, slide4, slide5],
    metadata: {
      generated_at: new Date().toISOString(),
      ai_model_used: 'gpt-4o',
      psychology_profile: psychology.emotionalState.stressLevel
    }
  };
}

/**
 * Main function: Generate complete stimulation path
 */
export async function generateJEE12thStimulationPath(
  finalSignals: FinalSignals,
  psychology: JEE12thPsychologyProfile,
  context: JEE12thContext,
  studyPattern: JEE12thStudyPattern,
  subjectPlan: JEE12thSubjectImprovementPlan,
  roadmap: JEE12thScoreImprovementRoadmap,
  age: number = 18
): Promise<JEE12thStimulationPath> {
  const pathId = selectJEE12thStimulationPath(psychology, context);
  
  logger.info('[JEE 12th Stimulation] Generating path', { pathId, stressLevel: psychology.emotionalState.stressLevel });
  
  try {
    // Generate all slides in parallel
    const [slide1, slide2, slide3, slide4, slide5] = await Promise.allSettled([
      generateSlide1(finalSignals, psychology, context, studyPattern, subjectPlan, roadmap, age),
      generateSlide2(finalSignals, psychology, context, studyPattern, subjectPlan, roadmap, age),
      generateSlide3(finalSignals, psychology, context, studyPattern, subjectPlan, roadmap, age),
      generateSlide4(finalSignals, psychology, context, studyPattern, subjectPlan, roadmap, age),
      generateSlide5(finalSignals, psychology, context, studyPattern, subjectPlan, roadmap, age)
    ]);
    
    const slides: StimulationSlide[] = [
      slide1.status === 'fulfilled' ? slide1.value : {
        slideNumber: 1,
        heading: 'Current State & Board-JEE Balance',
        content: psychology.encouragementMessage,
        actionItems: []
      },
      slide2.status === 'fulfilled' ? slide2.value : {
        slideNumber: 2,
        heading: 'Your Personalized Study Pattern',
        content: studyPattern.learningStyle.explanation,
        actionItems: []
      },
      slide3.status === 'fulfilled' ? slide3.value : {
        slideNumber: 3,
        heading: 'Subject Improvement & Board-JEE Integration',
        content: subjectPlan.overallAssessment.overallStrategy,
        actionItems: []
      },
      slide4.status === 'fulfilled' ? slide4.value : {
        slideNumber: 4,
        heading: 'Timeline & Milestones',
        content: `Your ${roadmap.timeline.totalMonths}-month improvement roadmap.`,
        actionItems: []
      },
      slide5.status === 'fulfilled' ? slide5.value : {
        slideNumber: 5,
        heading: 'Action Items & Support',
        content: psychology.encouragementMessage,
        actionItems: []
      }
    ];
    
    return {
      pathId,
      title: 'Your JEE 12th Improvement Roadmap',
      icon: '🎯',
      gradient: 'from-blue-500 to-indigo-600',
      slides,
      metadata: {
        generated_at: new Date().toISOString(),
        ai_model_used: 'gpt-4o',
        psychology_profile: psychology.emotionalState.stressLevel
      }
    };
  } catch (error) {
    logger.error('[JEE 12th Stimulation] Path generation failed', { error });
    throw error;
  }
}


