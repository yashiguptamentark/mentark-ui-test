/**
 * JEE REPEATER AI STIMULATION GENERATOR
 * 
 * Generates AI-powered 5-slide stimulation paths for JEE repeaters with:
 * - Psychology-aware content (empathetic, encouraging)
 * - Indian context integration (coaching, parental pressure, social stigma)
 * - Age-appropriate messaging (18-19 years)
 * - Personalized prompts with variable substitution
 * - GPT-4o model (high emotional content, need for empathy)
 */

import { FinalSignals } from '../types/signals';
import { JEERepeaterSignalBands } from './jeeRepeaterSignalEngine';
import { RepeaterPsychologyProfile } from './jeeRepeaterPsychologyAnalyzer';
import { IndianContext } from './jeeRepeaterContextBuilder';
import { RepeaterStudyPattern } from './jeeRepeaterStudyPatternAnalyzer';
import { RepeaterSubjectImprovementPlan } from './jeeRepeaterSubjectImprovementPlan';
import { RepeaterScoreImprovementRoadmap } from './jeeRepeaterScoreRoadmap';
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

export interface JEEStimulationPath {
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

export interface JEERepeaterPathOption {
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
    emotionalRecovery?: string[];
    confidenceLevel?: string[];
    stressLevel?: string[];
    currentScore?: string[];
    supportNeeds?: string[];
  };
}

const JEE_REPEATER_PATHS: PathDefinition[] = [
  {
    pathId: "emotional_recovery_confidence",
    title: "Emotional Recovery & Confidence Path",
    icon: "💚",
    gradient: "from-green-500 to-emerald-600",
    description: "A compassionate approach that prioritizes emotional stability and confidence building. Best for students with fragile emotional recovery, low confidence, or high stress who need to rebuild their foundation first. Focuses on problem-solving confidence and stress management.",
    scoringCriteria: {
      emotionalRecovery: ["fragile"],
      confidenceLevel: ["low", "moderate"],
      stressLevel: ["high", "moderate"],
    },
  },
  {
    pathId: "score_improvement_balanced",
    title: "Balanced Improvement Path",
    icon: "⚖️",
    gradient: "from-blue-500 to-indigo-600",
    description: "A balanced approach that combines emotional support with strategic score improvement. Best for students who are recovering emotionally and ready to work on both confidence and performance. Emphasizes problem-solving practice and balanced preparation.",
    scoringCriteria: {
      emotionalRecovery: ["recovering", "stable"],
      confidenceLevel: ["moderate"],
      stressLevel: ["moderate", "low"],
    },
  },
  {
    pathId: "score_improvement_primary",
    title: "Intensive Score Improvement Path",
    icon: "🚀",
    gradient: "from-purple-500 to-pink-600",
    description: "An intensive, achievement-focused approach for maximum score improvement. Best for students with stable emotional recovery, high confidence, and strong foundation who are ready for high-intensity preparation. Focuses on advanced problem-solving and rank targets.",
    scoringCriteria: {
      emotionalRecovery: ["stable", "strong"],
      confidenceLevel: ["high", "moderate"],
      stressLevel: ["low", "moderate"],
    },
  },
];

// ==============================================================================
// PATH SCORING & SELECTION
// ==============================================================================

function scorePath(
  path: PathDefinition,
  psychology: RepeaterPsychologyProfile,
  roadmap: RepeaterScoreImprovementRoadmap,
  finalSignals: FinalSignals
): { score: number; suitability: string } {
  let score = 0;
  const reasons: string[] = [];

  const signals = finalSignals.signalBands as any as JEERepeaterSignalBands;
  const currentScore = signals.currentMockAverage || roadmap.currentState.score;
  const scoreBand = currentScore >= 200 ? "high" : currentScore >= 150 ? "moderate" : "low";

  // Emotional recovery match (0-35 points)
  const recoveryLevel = psychology.emotionalState.recoveryLevel;
  if (path.scoringCriteria.emotionalRecovery?.includes(recoveryLevel)) {
    score += 35;
    reasons.push(`Emotional recovery (${recoveryLevel}) matches`);
  } else if (path.scoringCriteria.emotionalRecovery) {
    score += 10;
  }

  // Confidence level match (0-25 points)
  const confidenceLevel = psychology.emotionalState.confidenceLevel;
  if (path.scoringCriteria.confidenceLevel?.includes(confidenceLevel)) {
    score += 25;
    reasons.push(`Confidence level (${confidenceLevel}) matches`);
  } else if (path.scoringCriteria.confidenceLevel) {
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

  // Current score match (0-10 points)
  if (path.scoringCriteria.currentScore?.includes(scoreBand)) {
    score += 10;
    reasons.push(`Current score (${scoreBand}) matches`);
  } else if (path.scoringCriteria.currentScore) {
    score += 3;
  }

  // Support needs match (0-10 points)
  const hasEmotionalSupport = psychology.supportNeeds?.emotional?.length > 0;
  if (path.pathId === "emotional_recovery_confidence" && hasEmotionalSupport) {
    score += 10;
    reasons.push("Emotional support needs match");
  } else if (path.pathId !== "emotional_recovery_confidence" && !hasEmotionalSupport) {
    score += 10;
  }

  const suitability = reasons.length > 0
    ? `Best for students with ${reasons.join(", ")}.`
    : "A suitable roadmap based on your current profile.";

  return { score: Math.min(100, score), suitability };
}

/**
 * Get top 3 path options for JEE Repeater (without generating full slides)
 */
export function getJEERepeaterPathOptions(
  psychology: RepeaterPsychologyProfile,
  roadmap: RepeaterScoreImprovementRoadmap,
  finalSignals: FinalSignals
): JEERepeaterPathOption[] {
  const scoredPaths = JEE_REPEATER_PATHS.map((path) => {
    const { score, suitability } = scorePath(path, psychology, roadmap, finalSignals);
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
 * Select stimulation path based on psychology and signals (legacy function)
 */
export function selectRepeaterStimulationPath(
  psychology: RepeaterPsychologyProfile,
  signals: FinalSignals
): string {
  const signals_typed = signals.signalBands as any as JEERepeaterSignalBands;
  
  // Primary path: Score Improvement (for most students)
  if (psychology.emotionalState.recoveryLevel === 'fragile') {
    return 'emotional_recovery_confidence';
  }
  
  if (psychology.emotionalState.recoveryLevel === 'recovering') {
    return 'score_improvement_balanced';
  }
  
  // Check for subject imbalance
  // This would require subject scores - simplified for now
  return 'score_improvement_primary';
}

/**
 * Personalize prompt with variables
 */
function personalizePrompt(
  promptTemplate: string,
  signals: FinalSignals,
  psychology: RepeaterPsychologyProfile,
  indianContext: IndianContext,
  studyPattern: RepeaterStudyPattern,
  subjectPlan: RepeaterSubjectImprovementPlan,
  roadmap: RepeaterScoreImprovementRoadmap,
  age: number = 19
): string {
  const signals_typed = signals.signalBands as any as JEERepeaterSignalBands;
  const currentScore = signals_typed.currentMockAverage || 150;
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
    '{{EMOTIONAL_STATE}}': psychology.emotionalState.recoveryLevel,
    '{{CONFIDENCE_LEVEL}}': psychology.emotionalState.confidenceLevel,
    '{{MOTIVATION_LEVEL}}': psychology.emotionalState.motivationLevel,
    '{{TOP_CHAPTERS}}': subjectPlan.priorityMatrix.critical.slice(0, 3).map(c => c.chapter).join(', '),
    '{{QUICK_WINS}}': subjectPlan.quickWins.slice(0, 2).map(q => q.chapter).join(', '),
    '{{COACHING_CONTEXT}}': indianContext.coachingClassContext.hasCoaching 
      ? `Attending ${indianContext.coachingClassContext.coachingType} coaching classes`
      : 'Self-study approach',
    '{{PARENTAL_PRESSURE}}': indianContext.parentalExpectations.pressureLevel,
    '{{SOCIAL_STIGMA}}': indianContext.socialContext.stigmaLevel,
    '{{STUDY_HOURS}}': studyPattern.studySchedule.hoursPerDay.toString(),
    '{{DAILY_PROBLEMS}}': studyPattern.problemSolvingStrategy.dailyTarget.toString(),
    '{{LEARNING_STYLE}}': studyPattern.learningStyle.preferredApproach,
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
  const baseSlide1 = `You are a compassionate, psychology-aware advisor for JEE repeater students in India. You're talking to an {{AGE}} year old student who attempted JEE once and is now in their drop year.

STUDENT PROFILE:
- Age: {{AGE}} years
- Current JEE Main Score: {{CURRENT_SCORE}}/300
- Current Rank: {{CURRENT_RANK}}
- Target Score: {{TARGET_SCORE}}/300
- Target Rank: {{TARGET_RANK}}
- Emotional State: {{EMOTIONAL_STATE}} ({{CONFIDENCE_LEVEL}} confidence, {{MOTIVATION_LEVEL}} motivation)
- Weakest Subject: {{WEAK_SUBJECT}}
- Strongest Subject: {{STRONG_SUBJECT}}

INDIAN CONTEXT:
- {{COACHING_CONTEXT}}
- Parental pressure: {{PARENTAL_PRESSURE}}
- Social stigma: {{SOCIAL_STIGMA}}

YOUR TASK:
Write Slide 1 content: "Current State & Emotional Recovery"

**Cover:**
1. Acknowledge their repeater journey with empathy
2. Current state assessment (score, rank, emotional state)
3. Emotional recovery status
4. Potential for improvement
5. Rebuilding confidence

**Tone:**
- Empathetic and compassionate
- Psychology-aware
- Encouraging and supportive
- Age-appropriate (18-19 years)
- JEE-specific (rank targets, problem-solving focus)

Write 250-300 words. Return ONLY the content, no markdown, no JSON.`;

  const baseSlide2 = `You are a study strategy advisor for JEE repeater students.

STUDENT CONTEXT:
- Study Hours: {{STUDY_HOURS}}h/day
- Daily Problems: {{DAILY_PROBLEMS}}
- Coaching Context: {{COACHING_CONTEXT}}

YOUR TASK:
Write Slide 2 content: "Personalized Study Pattern & Problem-Solving Strategy"

**Cover:**
1. Learning style explanation
2. Daily study schedule breakdown
3. Problem-solving practice strategy
4. Time allocation per subject
5. Efficiency techniques

**Tone:**
- Practical and actionable
- Problem-solving focused
- Efficiency-aware
- JEE-specific (problem-solving speed, numerical accuracy)

Write 250-300 words. Return ONLY the content, no markdown, no JSON.`;

  const baseSlide3 = `You are a subject improvement advisor for JEE repeater students.

STUDENT CONTEXT:
- Weakest Subject: {{WEAK_SUBJECT}}
- Strongest Subject: {{STRONG_SUBJECT}}
- Top Priority Chapters: {{TOP_CHAPTERS}}
- Quick Wins: {{QUICK_WINS}}

YOUR TASK:
Write Slide 3 content: "Subject-Specific Improvement Strategy"

**Cover:**
1. Subject-specific weaknesses
2. Improvement strategies per subject (Math/Physics/Chemistry)
3. Problem-solving speed enhancement
4. Practice strategies
5. Time allocation per subject

**Tone:**
- Subject-focused
- Improvement-oriented
- Practice-aware
- JEE-specific (Math/Physics/Chemistry strategies, problem-solving)

Write 250-300 words. Return ONLY the content, no markdown, no JSON.`;

  const baseSlide4 = `You are a score improvement advisor for JEE repeater students.

ROADMAP:
- Current Score: {{CURRENT_SCORE}}/300
- Target Score: {{TARGET_SCORE}}/300
- Score Gap: {{SCORE_GAP}} points
- Current Rank: {{CURRENT_RANK}}
- Target Rank: {{TARGET_RANK}}
- Rank Gap: {{RANK_GAP}}
- Success Probability: {{SUCCESS_PROBABILITY}}%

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
- JEE-specific (JEE Main rank targets, score improvement)

Write 250-300 words. Return ONLY the content, no markdown, no JSON.`;

  const baseSlide5 = `You are a motivation and support advisor for JEE repeater students.

STUDENT CONTEXT:
- Emotional Recovery: {{EMOTIONAL_STATE}}
- Confidence: {{CONFIDENCE_LEVEL}}
- Motivation: {{MOTIVATION_LEVEL}}
- Parental Pressure: {{PARENTAL_PRESSURE}}
- Social Stigma: {{SOCIAL_STIGMA}}
- Success Probability: {{SUCCESS_PROBABILITY}}%

YOUR TASK:
Write Slide 5 content: "Motivation & Support Strategy"

**Cover:**
1. Motivation maintenance strategies
2. Handling parental pressure
3. Managing social stigma
4. Building resilience
5. Long-term perspective

**Tone:**
- Supportive and empathetic
- Motivation-focused
- Resilience-aware
- Forward-looking
- JEE-specific (IIT/NIT goals, second chance perspective)

Write 250-300 words. Return ONLY the content, no markdown, no JSON.`;

  if (pathId === "emotional_recovery_confidence") {
    return {
      slide1: baseSlide1.replace("Current State & Emotional Recovery", "Emotional Recovery: Rebuilding Your Foundation").replace("Acknowledge their repeater journey", "Emphasize the importance of emotional stability FIRST - this is a compassionate, patient approach that prioritizes rebuilding confidence and managing stress before intensive preparation"),
      slide2: baseSlide2.replace("Personalized Study Pattern & Problem-Solving Strategy", "Gentle Study Pattern & Confidence Building").replace("Learning style explanation", "How to build study habits gradually while focusing on emotional recovery - gentle approach, confidence-building through small wins, problem-solving practice at comfortable pace"),
      slide3: baseSlide3.replace("Subject-Specific Improvement Strategy", "Confidence-Focused Subject Strategy").replace("Subject-specific weaknesses", "How to improve subjects while maintaining emotional stability - patient approach, focus on confidence-building, avoid overwhelming pressure"),
      slide4: baseSlide4.replace("Score Improvement Roadmap", "Recovery-First Roadmap").replace("Score improvement timeline", "Timeline that prioritizes emotional recovery first, then gradual score improvement - patient approach, confidence milestones, sustainable progress"),
      slide5: baseSlide5.replace("Motivation & Support Strategy", "Emotional Recovery Action Plan").replace("Motivation maintenance strategies", "Start TODAY with emotional recovery focus, build confidence through small wins, manage stress, maintain motivation through self-compassion (recovery-first mindset)"),
    };
  }

  if (pathId === "score_improvement_balanced") {
    return {
      slide1: baseSlide1.replace("Current State & Emotional Recovery", "Balanced Recovery & Improvement").replace("Acknowledge their repeater journey", "Acknowledge their emotional recovery progress and emphasize that they're ready for a balanced approach - combining emotional support with strategic score improvement"),
      slide2: baseSlide2.replace("Personalized Study Pattern & Problem-Solving Strategy", "Balanced Study Pattern").replace("Learning style explanation", "How to balance emotional well-being with intensive preparation - balanced approach, maintain emotional stability while increasing problem-solving practice"),
      slide3: baseSlide3.replace("Subject-Specific Improvement Strategy", "Balanced Subject Improvement").replace("Subject-specific weaknesses", "How to improve subjects while maintaining emotional balance - strategic improvement, avoid burnout, sustainable progress"),
      slide4: baseSlide4.replace("Score Improvement Roadmap", "Balanced Improvement Roadmap").replace("Score improvement timeline", "Timeline that balances emotional support with score improvement - balanced milestones, sustainable progress, avoid overwhelming pressure"),
      slide5: baseSlide5.replace("Motivation & Support Strategy", "Balanced Action Plan").replace("Motivation maintenance strategies", "Start TODAY with balanced approach, maintain emotional stability while improving scores, manage pressure strategically, build resilience through balanced progress"),
    };
  }

  if (pathId === "score_improvement_primary") {
    return {
      slide1: baseSlide1.replace("Current State & Emotional Recovery", "Intensive Score Improvement: Maximizing Your Potential").replace("Acknowledge their repeater journey", "Acknowledge their stable emotional recovery and strong foundation - they're ready for an intensive, achievement-focused approach that maximizes score improvement"),
      slide2: baseSlide2.replace("Personalized Study Pattern & Problem-Solving Strategy", "Intensive Study Pattern").replace("Learning style explanation", "Intensive study pattern: Maximum problem-solving practice, advanced strategies, high-intensity preparation, competitive edge focus"),
      slide3: baseSlide3.replace("Subject-Specific Improvement Strategy", "Intensive Subject Improvement").replace("Subject-specific weaknesses", "Intensive improvement strategies: Target score gaps aggressively, advanced problem-solving, maximum practice, rank-focused preparation"),
      slide4: baseSlide4.replace("Score Improvement Roadmap", "Intensive Score Improvement Roadmap").replace("Score improvement timeline", "Intensive timeline: Aggressive score improvement, rank target strategy, high-intensity milestones, maximum achievement focus"),
      slide5: baseSlide5.replace("Motivation & Support Strategy", "Intensive Action Plan").replace("Motivation maintenance strategies", "Start TODAY with intensive focus, maintain high motivation through progress tracking, achieve rank targets, maximize your second chance opportunity"),
    };
  }

  // Default: emotional_recovery_confidence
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
  const path = JEE_REPEATER_PATHS.find((p) => p.pathId === pathId);
  if (path) {
    return {
      title: path.title,
      icon: path.icon,
      gradient: path.gradient,
    };
  }
  // Default fallback
  return {
    title: "Emotional Recovery & Confidence Path",
    icon: "💚",
    gradient: "from-green-500 to-emerald-600",
  };
}

/**
 * Generate Slide 1: Current State & Emotional Recovery
 */
async function generateSlide1(
  signals: FinalSignals,
  psychology: RepeaterPsychologyProfile,
  indianContext: IndianContext,
  studyPattern: RepeaterStudyPattern,
  subjectPlan: RepeaterSubjectImprovementPlan,
  roadmap: RepeaterScoreImprovementRoadmap,
  age: number
): Promise<StimulationSlide> {
  const promptTemplate = `You are a compassionate, psychology-aware advisor for JEE repeater students in India. You're talking to an {{AGE}} year old student who attempted JEE once and is now in their drop year.

STUDENT PROFILE:
- Age: {{AGE}} years
- Current JEE Main Score: {{CURRENT_SCORE}}/300
- Current Rank: {{CURRENT_RANK}}
- Target Score: {{TARGET_SCORE}}/300
- Target Rank: {{TARGET_RANK}}
- Emotional State: {{EMOTIONAL_STATE}} ({{CONFIDENCE_LEVEL}} confidence, {{MOTIVATION_LEVEL}} motivation)
- Weakest Subject: {{WEAK_SUBJECT}}
- Strongest Subject: {{STRONG_SUBJECT}}

INDIAN CONTEXT:
- {{COACHING_CONTEXT}}
- Parental pressure: {{PARENTAL_PRESSURE}}
- Social stigma: {{SOCIAL_STIGMA}}
- High parental expectations and financial investment
- "Drop year" stigma in Indian society
- Competitive environment with lakhs of aspirants

PSYCHOLOGICAL CONTEXT:
- Already attempted JEE once - dealing with disappointment
- Pressure to prove themselves this time
- May have self-doubt, anxiety, or fear of repeating failure
- Need validation that they can improve
- Need realistic but encouraging expectations

YOUR TASK:
Write Slide 1 content: "Current State & Emotional Recovery"

**Cover:**
1. Acknowledge their journey (they've been through failure, that's okay)
2. Current state assessment (score, rank, emotional state)
3. Emotional recovery status (where they are, where they need to be)
4. Validation message (they're capable, improvement is possible)
5. Realistic expectations (what's achievable, what's challenging)

**Tone:**
- Empathetic and understanding (they've been through failure)
- Encouraging but realistic (don't overpromise)
- Indian context-aware (acknowledge parental pressure, social stigma)
- Age-appropriate (18-19 year old psychology)
- Forward-looking (this time will be different)

Write 250-300 words. Use GPT-4o's empathetic style. Return ONLY the content, no markdown, no JSON.`;

  const prompt = personalizePrompt(promptTemplate, signals, psychology, indianContext, studyPattern, subjectPlan, roadmap, age);
  
  try {
    const response = await aiGateway.callAI({
      role: 'explanation',
      prompt,
      model_preference: 'openai',
      constraints: {
        required_tone: 'practical, actionable, Indian context-aware'
      }
    });
    
    const content = response.success ? response.content : null;
    
    return {
      slideNumber: 1,
      heading: 'Current State & Emotional Recovery',
      subheading: 'Understanding where you are and where you\'re going',
      content: content || 'Analyzing your current state and emotional recovery...',
      stats: [
        { label: 'Current Score', value: `${roadmap.currentState.score}/300`, icon: '📊' },
        { label: 'Current Rank', value: roadmap.currentState.rank, icon: '🎯' },
        { label: 'Target Score', value: `${roadmap.targetState.score}/300`, icon: '🚀' },
        { label: 'Target Rank', value: roadmap.targetState.rank, icon: '⭐' }
      ],
      callout: psychology.emotionalState.recoveryLevel === 'fragile' 
        ? { type: 'warning' as const, text: 'Take care of your mental health. Improvement is possible, but it requires emotional stability first.' }
        : psychology.emotionalState.recoveryLevel === 'recovering'
        ? { type: 'info' as const, text: 'You\'re on the right track. Keep building confidence through small wins.' }
        : { type: 'success' as const, text: 'Great! You have the emotional foundation. Now focus on strategic improvement.' },
      actionItems: [
        'Acknowledge your journey and current state',
        'Focus on emotional recovery if needed',
        'Set realistic expectations for improvement',
        'Build confidence through small wins'
      ]
    };
  } catch (error) {
    logger.error('[JEE Repeater Stimulation] Slide 1 generation failed', { error });
    return {
      slideNumber: 1,
      heading: 'Current State & Emotional Recovery',
      content: psychology.encouragementMessage,
      actionItems: ['Focus on emotional recovery', 'Set realistic goals', 'Build confidence']
    };
  }
}

/**
 * Generate Slide 2: Study Pattern & Schedule
 */
async function generateSlide2(
  signals: FinalSignals,
  psychology: RepeaterPsychologyProfile,
  indianContext: IndianContext,
  studyPattern: RepeaterStudyPattern,
  subjectPlan: RepeaterSubjectImprovementPlan,
  roadmap: RepeaterScoreImprovementRoadmap,
  age: number
): Promise<StimulationSlide> {
  const promptTemplate = `You are a study strategy advisor for JEE repeater students in India.

STUDENT CONTEXT:
- Age: {{AGE}} years
- Study hours per day: {{STUDY_HOURS}} hours
- {{COACHING_CONTEXT}}
- Learning style: {{LEARNING_STYLE}}
- Daily problem target: {{DAILY_PROBLEMS}} problems

INDIAN CONTEXT:
- Coaching class culture (if applicable)
- Need to balance coaching classes with self-study
- 8-10 hour study schedules typical
- Sunday is full study day, Saturday half day

YOUR TASK:
Write Slide 2 content: "Your Personalized Study Pattern"

**Cover:**
1. Learning style explanation (why this approach works for them)
2. Daily study schedule breakdown (coaching + self-study + revision)
3. Weekly plan overview (how to structure the week)
4. Problem-solving strategy (daily targets, difficulty progression)
5. Efficiency tips specific to their profile

**Tone:**
- Practical and actionable
- Indian context-aware (coaching classes, realistic hours)
- Psychology-aware (avoid burnout, build confidence)
- Age-appropriate

Write 250-300 words. Return ONLY the content, no markdown, no JSON.`;

  const prompt = personalizePrompt(promptTemplate, signals, psychology, indianContext, studyPattern, subjectPlan, roadmap, age);
  
  try {
    const response = await aiGateway.callAI({
      role: 'explanation',
      prompt,
      model_preference: 'openai',
      constraints: {
        required_tone: 'practical, actionable, Indian context-aware'
      }
    });
    
    const content = response.success ? response.content : null;
    
    return {
      slideNumber: 2,
      heading: 'Your Personalized Study Pattern',
      subheading: studyPattern.learningStyle.preferredApproach,
      content: content || studyPattern.learningStyle.explanation,
      stats: [
        { label: 'Daily Hours', value: `${studyPattern.studySchedule.hoursPerDay}h`, icon: '⏰' },
        { label: 'Coaching Hours', value: `${studyPattern.studySchedule.coachingClassHours}h`, icon: '📚' },
        { label: 'Self-Study', value: `${studyPattern.studySchedule.selfStudyHours}h`, icon: '💪' },
        { label: 'Daily Problems', value: `${studyPattern.problemSolvingStrategy.dailyTarget}`, icon: '🔢' }
      ],
      actionItems: [
        'Follow the daily study schedule',
        'Balance coaching classes with self-study',
        'Practice problems daily as per target',
        ...studyPattern.efficiencyTips.slice(0, 2)
      ]
    };
  } catch (error) {
    logger.error('[JEE Repeater Stimulation] Slide 2 generation failed', { error });
    return {
      slideNumber: 2,
      heading: 'Your Personalized Study Pattern',
      content: studyPattern.learningStyle.explanation,
      actionItems: studyPattern.efficiencyTips.slice(0, 4)
    };
  }
}

/**
 * Generate Slide 3: Subject Improvement Plan
 */
async function generateSlide3(
  signals: FinalSignals,
  psychology: RepeaterPsychologyProfile,
  indianContext: IndianContext,
  studyPattern: RepeaterStudyPattern,
  subjectPlan: RepeaterSubjectImprovementPlan,
  roadmap: RepeaterScoreImprovementRoadmap,
  age: number
): Promise<StimulationSlide> {
  const promptTemplate = `You are a subject strategy advisor for JEE repeater students.

STUDENT CONTEXT:
- Weakest Subject: {{WEAK_SUBJECT}} (needs significant improvement)
- Strongest Subject: {{STRONG_SUBJECT}} (maintain this strength)
- Top Priority Chapters: {{TOP_CHAPTERS}}
- Quick Wins Available: {{QUICK_WINS}}

PSYCHOLOGY:
- Emotional State: {{EMOTIONAL_STATE}}
- Confidence Level: {{CONFIDENCE_LEVEL}}

YOUR TASK:
Write Slide 3 content: "Subject Improvement Strategy"

**Cover:**
1. Overall strategy (focus on weak subject while maintaining strong)
2. Quick wins explanation (why start with these, confidence building)
3. Priority chapters (why these matter, what to focus on)
4. Subject-specific approach (Math/Physics/Chemistry strategies)
5. Common mistakes to avoid (repeater-specific)

**Tone:**
- Strategic and actionable
- Confidence-building (emphasize quick wins)
- Psychology-aware (if fragile, start easy)
- Subject-specific

Write 250-300 words. Return ONLY the content, no markdown, no JSON.`;

  const prompt = personalizePrompt(promptTemplate, signals, psychology, indianContext, studyPattern, subjectPlan, roadmap, age);
  
  try {
    const response = await aiGateway.callAI({
      role: 'explanation',
      prompt,
      model_preference: 'openai',
      constraints: {
        required_tone: 'practical, actionable, Indian context-aware'
      }
    });
    
    const content = response.success ? response.content : null;
    
    return {
      slideNumber: 3,
      heading: 'Subject Improvement Strategy',
      subheading: `Focus on ${subjectPlan.overallAssessment.weakestSubject} while maintaining ${subjectPlan.overallAssessment.strongestSubject}`,
      content: content || subjectPlan.overallAssessment.overallStrategy,
      stats: [
        { label: 'Quick Wins', value: `${subjectPlan.quickWins.length} chapters`, icon: '⚡' },
        { label: 'Critical Chapters', value: `${subjectPlan.priorityMatrix.critical.length}`, icon: '🔥' },
        { label: 'High Priority', value: `${subjectPlan.priorityMatrix.high.length}`, icon: '📈' }
      ],
      actionItems: [
        `Start with quick wins: ${subjectPlan.quickWins.slice(0, 2).map(q => q.chapter).join(', ')}`,
        `Focus on critical chapters: ${subjectPlan.priorityMatrix.critical.slice(0, 2).map(c => c.chapter).join(', ')}`,
        `Maintain ${subjectPlan.overallAssessment.strongestSubject} strength`,
        'Avoid common repeater mistakes'
      ]
    };
  } catch (error) {
    logger.error('[JEE Repeater Stimulation] Slide 3 generation failed', { error });
    return {
      slideNumber: 3,
      heading: 'Subject Improvement Strategy',
      content: subjectPlan.overallAssessment.overallStrategy,
      actionItems: subjectPlan.quickWins.slice(0, 3).map(q => `Quick win: ${q.chapter}`)
    };
  }
}

/**
 * Generate Slide 4: Timeline & Milestones
 */
async function generateSlide4(
  signals: FinalSignals,
  psychology: RepeaterPsychologyProfile,
  indianContext: IndianContext,
  studyPattern: RepeaterStudyPattern,
  subjectPlan: RepeaterSubjectImprovementPlan,
  roadmap: RepeaterScoreImprovementRoadmap,
  age: number
): Promise<StimulationSlide> {
  const promptTemplate = `You are a timeline advisor for JEE repeater students.

ROADMAP:
- Total Timeline: ${roadmap.timeline.totalMonths} months
- Current Score: {{CURRENT_SCORE}}/300
- Target Score: {{TARGET_SCORE}}/300
- Success Probability: {{SUCCESS_PROBABILITY}}%

PHASES:
${roadmap.timeline.phases.map((p, i) => `${i + 1}. ${p.phase}: ${p.focus} (Emotional Goal: ${p.emotionalGoal})`).join('\n')}

YOUR TASK:
Write Slide 4 content: "Timeline & Milestones"

**Cover:**
1. Overall timeline overview (${roadmap.timeline.totalMonths} months to JEE)
2. Phase-by-phase breakdown (what to focus on in each phase)
3. Key milestones and expected improvements
4. Emotional goals per phase (confidence building, motivation maintenance)
5. Motivation tips for staying on track

**Tone:**
- Timeline-focused and structured
- Motivation-maintaining
- Realistic about timeline
- Encouraging for each phase

Write 250-300 words. Return ONLY the content, no markdown, no JSON.`;

  const prompt = personalizePrompt(promptTemplate, signals, psychology, indianContext, studyPattern, subjectPlan, roadmap, age);
  
  try {
    const response = await aiGateway.callAI({
      role: 'explanation',
      prompt,
      model_preference: 'openai',
      constraints: {
        required_tone: 'practical, actionable, Indian context-aware'
      }
    });
    
    const content = response.success ? response.content : null;
    
    return {
      slideNumber: 4,
      heading: 'Timeline & Milestones',
      subheading: `${roadmap.timeline.totalMonths} months to JEE Main`,
      content: content || `Your ${roadmap.timeline.totalMonths}-month roadmap with ${roadmap.timeline.phases.length} phases.`,
      stats: [
        { label: 'Total Phases', value: `${roadmap.timeline.phases.length}`, icon: '📅' },
        { label: 'Success Probability', value: `${roadmap.successProbability}%`, icon: '🎯' },
        { label: 'Score Improvement', value: `+${roadmap.targetState.score - roadmap.currentState.score}`, icon: '📈' }
      ],
      actionItems: [
        'Follow the phase-by-phase plan',
        'Track milestones and celebrate achievements',
        ...roadmap.timeline.phases[0]?.motivationTips.slice(0, 2) || []
      ]
    };
  } catch (error) {
    logger.error('[JEE Repeater Stimulation] Slide 4 generation failed', { error });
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
  psychology: RepeaterPsychologyProfile,
  indianContext: IndianContext,
  studyPattern: RepeaterStudyPattern,
  subjectPlan: RepeaterSubjectImprovementPlan,
  roadmap: RepeaterScoreImprovementRoadmap,
  age: number
): Promise<StimulationSlide> {
  const promptTemplate = `You are a support advisor for JEE repeater students in India.

IMMEDIATE ACTIONS NEEDED:
- Start with quick wins to build confidence
- Follow the study schedule
- Focus on weak subject improvement
- Maintain strong subject

SUPPORT NEEDS:
- Emotional: ${psychology.supportNeeds.emotional.join(', ')}
- Strategic: ${psychology.supportNeeds.strategic.join(', ')}
- Practical: ${psychology.supportNeeds.practical.join(', ')}

INDIAN CONTEXT:
- Parental pressure: {{PARENTAL_PRESSURE}}
- Social stigma: {{SOCIAL_STIGMA}}
- {{COACHING_CONTEXT}}

WARNING SIGNS:
${roadmap.warningSigns.slice(0, 3).map(s => `- ${s}`).join('\n')}

YOUR TASK:
Write Slide 5 content: "Action Items & Support"

**Cover:**
1. Immediate action items (what to do right now)
2. Support strategies (how to get help when needed)
3. Warning signs to watch for (burnout, demotivation)
4. Indian context guidance (parental communication, social stigma)
5. Final encouragement message

**Tone:**
- Action-oriented
- Supportive and encouraging
- Realistic about challenges
- Indian context-aware
- Forward-looking

Write 250-300 words. Return ONLY the content, no markdown, no JSON.`;

  const prompt = personalizePrompt(promptTemplate, signals, psychology, indianContext, studyPattern, subjectPlan, roadmap, age);
  
  try {
    const response = await aiGateway.callAI({
      role: 'explanation',
      prompt,
      model_preference: 'openai',
      constraints: {
        required_tone: 'practical, actionable, Indian context-aware'
      }
    });
    
    const content = response.success ? response.content : null;
    
    return {
      slideNumber: 5,
      heading: 'Action Items & Support',
      subheading: 'Your next steps and support resources',
      content: content || psychology.encouragementMessage,
      callout: psychology.emotionalState.recoveryLevel === 'fragile'
        ? { type: 'warning' as const, text: 'Watch for warning signs of burnout. Take care of your mental health.' }
        : { type: 'info' as const, text: 'Use support strategies when needed. You don\'t have to do this alone.' },
      actionItems: [
        'Start with quick wins to build confidence',
        'Follow the study schedule consistently',
        'Track progress and celebrate small wins',
        ...roadmap.supportStrategies.slice(0, 2)
      ]
    };
  } catch (error) {
    logger.error('[JEE Repeater Stimulation] Slide 5 generation failed', { error });
    return {
      slideNumber: 5,
      heading: 'Action Items & Support',
      content: psychology.encouragementMessage,
      actionItems: roadmap.supportStrategies.slice(0, 4)
    };
  }
}

/**
 * Generate a single specific stimulation path by path_id
 */
export async function generateSingleJEERepeaterPath(
  pathId: string,
  finalSignals: FinalSignals,
  psychology: RepeaterPsychologyProfile,
  indianContext: IndianContext,
  studyPattern: RepeaterStudyPattern,
  subjectPlan: RepeaterSubjectImprovementPlan,
  roadmap: RepeaterScoreImprovementRoadmap,
  age: number = 19
): Promise<JEEStimulationPath> {
  logger.info('[JEE Repeater Stimulation] Generating single path', { pathId, emotionalState: psychology.emotionalState.recoveryLevel });
  
  try {
    // Generate all slides in parallel
    const [slide1, slide2, slide3, slide4, slide5] = await Promise.allSettled([
      generateSlide1(finalSignals, psychology, indianContext, studyPattern, subjectPlan, roadmap, age),
      generateSlide2(finalSignals, psychology, indianContext, studyPattern, subjectPlan, roadmap, age),
      generateSlide3(finalSignals, psychology, indianContext, studyPattern, subjectPlan, roadmap, age),
      generateSlide4(finalSignals, psychology, indianContext, studyPattern, subjectPlan, roadmap, age),
      generateSlide5(finalSignals, psychology, indianContext, studyPattern, subjectPlan, roadmap, age)
    ]);
    
    const slides: StimulationSlide[] = [
      slide1.status === 'fulfilled' ? slide1.value : {
        slideNumber: 1,
        heading: 'Current State & Emotional Recovery',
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
        heading: 'Subject Improvement Strategy',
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
      title: 'Your JEE Improvement Roadmap',
      icon: '🎯',
      gradient: 'from-blue-500 to-indigo-600',
      slides,
      metadata: {
        generated_at: new Date().toISOString(),
        ai_model_used: 'gpt-4o',
        psychology_profile: psychology.emotionalState.recoveryLevel
      }
    };
  } catch (error) {
    logger.error('[JEE Repeater Stimulation] Single path generation failed', { error, pathId });
    throw error;
  }
}

/**
 * Main function: Generate complete stimulation path
 */
export async function generateRepeaterStimulationPath(
  finalSignals: FinalSignals,
  psychology: RepeaterPsychologyProfile,
  indianContext: IndianContext,
  studyPattern: RepeaterStudyPattern,
  subjectPlan: RepeaterSubjectImprovementPlan,
  roadmap: RepeaterScoreImprovementRoadmap,
  age: number = 19
): Promise<JEEStimulationPath> {
  const pathId = selectRepeaterStimulationPath(psychology, finalSignals);
  
  logger.info('[JEE Repeater Stimulation] Generating path', { pathId, emotionalState: psychology.emotionalState.recoveryLevel });
  
  try {
    // Generate all slides in parallel
    const [slide1, slide2, slide3, slide4, slide5] = await Promise.allSettled([
      generateSlide1(finalSignals, psychology, indianContext, studyPattern, subjectPlan, roadmap, age),
      generateSlide2(finalSignals, psychology, indianContext, studyPattern, subjectPlan, roadmap, age),
      generateSlide3(finalSignals, psychology, indianContext, studyPattern, subjectPlan, roadmap, age),
      generateSlide4(finalSignals, psychology, indianContext, studyPattern, subjectPlan, roadmap, age),
      generateSlide5(finalSignals, psychology, indianContext, studyPattern, subjectPlan, roadmap, age)
    ]);
    
    const slides: StimulationSlide[] = [
      slide1.status === 'fulfilled' ? slide1.value : {
        slideNumber: 1,
        heading: 'Current State & Emotional Recovery',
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
        heading: 'Subject Improvement Strategy',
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
      title: 'Your JEE Improvement Roadmap',
      icon: '🎯',
      gradient: 'from-blue-500 to-indigo-600',
      slides,
      metadata: {
        generated_at: new Date().toISOString(),
        ai_model_used: 'gpt-4o',
        psychology_profile: psychology.emotionalState.recoveryLevel
      }
    };
  } catch (error) {
    logger.error('[JEE Repeater Stimulation] Path generation failed', { error });
    throw error;
  }
}

