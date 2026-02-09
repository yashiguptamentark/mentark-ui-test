/**
 * JEE 11TH AI STIMULATION GENERATOR
 * 
 * Generates AI-powered 5-slide stimulation paths for JEE 11th students with:
 * - Foundation-building focus
 * - Long-term perspective (2 years)
 * - Age-appropriate messaging (16-17 years)
 * - Habit formation support
 * - Early advantage strategies
 * - Career exploration guidance
 * - Personalized prompts with variable substitution
 * - GPT-4o model (foundation-focused, encouraging)
 */

import { FinalSignals } from '../types/signals';
import { Class11thJEESignalBands } from './jee11thSignalEngine';
import { JEE11thPsychologyProfile } from './jee11thPsychologyAnalyzer';
import { JEE11thContext } from './jee11thContextBuilder';
import { JEE11thStudyPattern } from './jee11thStudyPatternAnalyzer';
import { JEE11thFoundationPlan } from './jee11thFoundationImprovementPlan';
import { JEE11thLongTermRoadmap } from './jee11thLongTermRoadmap';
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

export interface JEE11thStimulationPath {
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

export interface JEE11thPathOption {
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
    foundationStrength?: string[];
    motivationLevel?: string[];
    dedicationConsistency?: string[];
    earlyAdvantage?: string[];
    progressPace?: string[];
    problemSolvingSpeed?: string[];
  };
}

const JEE11TH_PATHS: PathDefinition[] = [
  {
    pathId: "foundation_building_primary",
    title: "Foundation-First Building Path",
    icon: "🏗️",
    gradient: "from-blue-500 to-indigo-600",
    description: "A patient, step-by-step approach that prioritizes building a strong 10th foundation first, then gradually building 11th concepts. Best for students with weak 10th foundation who need a solid base before advancing. Focuses on problem-solving basics and numerical accuracy.",
    scoringCriteria: {
      foundationStrength: ["weak"],
      motivationLevel: ["low", "moderate", "high"],
      dedicationConsistency: ["low", "moderate"],
      progressPace: ["behind", "on_track"],
    },
  },
  {
    pathId: "motivation_habit_formation",
    title: "Motivation & Habit Formation Path",
    icon: "🔥",
    gradient: "from-orange-500 to-red-600",
    description: "A habit-focused approach that builds daily study routines and maintains motivation over the 2-year journey. Best for students with low motivation or consistency challenges who need to form sustainable study habits. Emphasizes problem-solving practice and daily consistency.",
    scoringCriteria: {
      foundationStrength: ["weak", "moderate", "strong"],
      motivationLevel: ["low"],
      dedicationConsistency: ["low"],
      progressPace: ["behind", "on_track"],
    },
  },
  {
    pathId: "early_advantage_focused",
    title: "Early Advantage Accelerated Path",
    icon: "⚡",
    gradient: "from-purple-500 to-pink-600",
    description: "An accelerated approach for students with strong foundation and high motivation who can complete 11th early and start 12th concepts ahead of schedule. Best for advanced students ready to maximize their time advantage. Focuses on advanced problem-solving and competitive edge.",
    scoringCriteria: {
      foundationStrength: ["strong", "moderate"],
      motivationLevel: ["high", "moderate"],
      dedicationConsistency: ["high", "moderate"],
      earlyAdvantage: ["high"],
      progressPace: ["ahead", "on_track"],
    },
  },
];

// ==============================================================================
// PATH SCORING & SELECTION
// ==============================================================================

function scorePath(
  path: PathDefinition,
  psychology: JEE11thPsychologyProfile,
  context: JEE11thContext,
  roadmap: JEE11thLongTermRoadmap,
  finalSignals: FinalSignals
): { score: number; suitability: string } {
  let score = 0;
  const reasons: string[] = [];

  const signals = finalSignals.signalBands as any as Class11thJEESignalBands;
  const foundationStrength = context.foundationContext.tenthBaseStrength;
  const motivationLevel = psychology.motivationProfile.level;
  const dedicationConsistency = psychology.dedicationAssessment.consistency;
  const earlyAdvantage = context.earlyAdvantageContext.advancementOpportunity;
  const progressPace = context.progressContext.pace;

  // Foundation strength match (0-30 points)
  if (path.scoringCriteria.foundationStrength?.includes(foundationStrength)) {
    score += 30;
    reasons.push(`Foundation strength (${foundationStrength}) matches`);
  } else if (path.scoringCriteria.foundationStrength) {
    score += 10;
  }

  // Motivation level match (0-25 points)
  if (path.scoringCriteria.motivationLevel?.includes(motivationLevel)) {
    score += 25;
    reasons.push(`Motivation level (${motivationLevel}) matches`);
  } else if (path.scoringCriteria.motivationLevel) {
    score += 8;
  }

  // Dedication consistency match (0-20 points)
  if (path.scoringCriteria.dedicationConsistency?.includes(dedicationConsistency)) {
    score += 20;
    reasons.push(`Dedication consistency (${dedicationConsistency}) matches`);
  } else if (path.scoringCriteria.dedicationConsistency) {
    score += 6;
  }

  // Early advantage match (0-15 points)
  if (path.scoringCriteria.earlyAdvantage?.includes(earlyAdvantage)) {
    score += 15;
    reasons.push(`Early advantage opportunity (${earlyAdvantage}) matches`);
  } else if (path.scoringCriteria.earlyAdvantage) {
    score += 5;
  }

  // Progress pace match (0-10 points)
  if (path.scoringCriteria.progressPace?.includes(progressPace)) {
    score += 10;
    reasons.push(`Progress pace (${progressPace}) matches`);
  } else if (path.scoringCriteria.progressPace) {
    score += 3;
  }

  const suitability = reasons.length > 0
    ? `Best fit because: ${reasons.join(", ")}.`
    : "A suitable path based on your profile.";

  return { score, suitability };
}

/**
 * Get top 3 path options for JEE 11th (without generating full slides)
 */
export function getJEE11thPathOptions(
  psychology: JEE11thPsychologyProfile,
  context: JEE11thContext,
  roadmap: JEE11thLongTermRoadmap,
  finalSignals: FinalSignals
): JEE11thPathOption[] {
  const scoredPaths = JEE11TH_PATHS.map((path) => {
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
export function selectJEE11thStimulationPath(
  psychology: JEE11thPsychologyProfile,
  context: JEE11thContext
): string {
  if (context.foundationContext.tenthBaseStrength === 'weak') {
    return 'foundation_building_primary';
  }
  
  if (psychology.motivationProfile.level === 'low') {
    return 'motivation_habit_formation';
  }
  
  if (context.earlyAdvantageContext.advancementOpportunity === 'high') {
    return 'early_advantage_focused';
  }
  
  return 'foundation_building_primary'; // Default to foundation-first
}

/**
 * Personalize prompt with variables
 */
function personalizePrompt(
  promptTemplate: string,
  signals: FinalSignals,
  psychology: JEE11thPsychologyProfile,
  context: JEE11thContext,
  studyPattern: JEE11thStudyPattern,
  foundationPlan: JEE11thFoundationPlan,
  roadmap: JEE11thLongTermRoadmap,
  age: number = 17
): string {
  const signals_typed = signals.signalBands as any as Class11thJEESignalBands;
  
  // Build replacements
  const replacements: Record<string, string> = {
    '{{AGE}}': age.toString(),
    '{{FOUNDATION_STRENGTH}}': roadmap.currentState.foundationStrength.toString(),
    '{{ELEVENTH_PROGRESS}}': roadmap.currentState.eleventhProgress.toString(),
    '{{OVERALL_READINESS}}': roadmap.currentState.overallReadiness.toString(),
    '{{TARGET_FOUNDATION}}': roadmap.targetState.foundationStrength.toString(),
    '{{TARGET_READINESS}}': roadmap.targetState.jeeReadiness.toString(),
    '{{FOUNDATION_LEVEL}}': context.foundationContext.tenthBaseStrength,
    '{{MOTIVATION_TYPE}}': psychology.motivationProfile.type,
    '{{MOTIVATION_LEVEL}}': psychology.motivationProfile.level,
    '{{DEDICATION_CONSISTENCY}}': psychology.dedicationAssessment.consistency,
    '{{DAILY_HOURS}}': studyPattern.studySchedule.hoursPerDay.toString(),
    '{{FOUNDATION_HOURS}}': studyPattern.studySchedule.foundationHours.toString(),
    '{{ELEVENTH_HOURS}}': studyPattern.studySchedule.eleventhHours.toString(),
    '{{MONTHS_UNTIL_JEE}}': context.timeContext.monthsUntilJEE.toString(),
    '{{TIME_ADVANTAGE}}': context.timeContext.advantage,
    '{{PROGRESS_PACE}}': context.progressContext.pace,
    '{{EARLY_ADVANTAGE_OPPORTUNITY}}': context.earlyAdvantageContext.advancementOpportunity,
    '{{CAREER_CLARITY}}': context.careerContext.clarityLevel,
    '{{QUICK_WINS}}': foundationPlan.quickWins.slice(0, 2).map(q => q.area).join(', '),
    '{{FOUNDATION_GAPS}}': foundationPlan.tenthFoundation.gaps.slice(0, 3).map(g => g.area).join(', '),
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
  const baseSlide1 = `You are a supportive, foundation-focused advisor for JEE 11th students in India. You're talking to an {{AGE}} year old student in their first year of JEE preparation.

STUDENT PROFILE:
- Age: {{AGE}} years
- Current Foundation Strength: {{FOUNDATION_STRENGTH}}/100
- Current 11th Progress: {{ELEVENTH_PROGRESS}}%
- Overall Readiness: {{OVERALL_READINESS}}/100
- Foundation Level: {{FOUNDATION_LEVEL}}
- Motivation: {{MOTIVATION_TYPE}} ({{MOTIVATION_LEVEL}})
- Dedication: {{DEDICATION_CONSISTENCY}}
- Months until JEE: {{MONTHS_UNTIL_JEE}}
- Time Advantage: {{TIME_ADVANTAGE}}

CONTEXT:
- Foundation-building phase (first year of JEE prep)
- 2 years until JEE (time available)
- No immediate exam pressure
- Forming study habits
- Early career exploration (IIT/NIT goals)

YOUR TASK:
Write Slide 1 content: "Current Foundation & Potential"

**Cover:**
1. Acknowledge their foundation-building phase
2. Current state assessment (foundation, 11th progress)
3. Time advantage (2 years available)
4. Potential for improvement
5. Long-term perspective (JEE Main/Advanced preparation)

**Tone:**
- Encouraging and supportive
- Foundation-focused
- Long-term perspective
- Age-appropriate (16-17 years)
- Forward-looking
- JEE-specific (Math/Physics/Chemistry, problem-solving, rank targets)

Write 250-300 words. Return ONLY the content, no markdown, no JSON.`;

  const baseSlide2 = `You are a foundation-building advisor for JEE 11th students.

STUDENT CONTEXT:
- Foundation Level: {{FOUNDATION_LEVEL}}
- Foundation Gaps: {{FOUNDATION_GAPS}}
- Foundation Hours: {{FOUNDATION_HOURS}}h/day

YOUR TASK:
Write Slide 2 content: "Foundation Building Strategy"

**Cover:**
1. Why foundation matters for JEE (base for 11th learning, problem-solving basics)
2. Foundation building approach
3. How to integrate with 11th learning
4. Priority areas (Math/Physics/Chemistry fundamentals)
5. Time allocation

**Tone:**
- Educational and practical
- Foundation-focused
- Integration-aware
- JEE-specific (problem-solving speed, numerical accuracy)

Write 250-300 words. Return ONLY the content, no markdown, no JSON.`;

  const baseSlide3 = `You are a study strategy advisor for JEE 11th students.

STUDENT CONTEXT:
- Daily Hours: {{DAILY_HOURS}}h
- 11th Hours: {{ELEVENTH_HOURS}}h
- Foundation Hours: {{FOUNDATION_HOURS}}h
- 11th Progress: {{ELEVENTH_PROGRESS}}%
- Progress Pace: {{PROGRESS_PACE}}

YOUR TASK:
Write Slide 3 content: "11th Concept Mastery & Study Pattern"

**Cover:**
1. Learning style explanation
2. Daily study schedule breakdown
3. 11th concept clarity approach
4. Subject distribution (Math/Physics/Chemistry balance)
5. Habit formation tips

**Tone:**
- Practical and actionable
- Concept-focused
- Habit-aware
- JEE-specific (problem-solving practice, numerical accuracy)

Write 250-300 words. Return ONLY the content, no markdown, no JSON.`;

  const baseSlide4 = `You are a long-term planning advisor for JEE 11th students.

ROADMAP:
- Total Timeline: {{MONTHS_UNTIL_JEE}} months (2 years)
- Current Foundation: {{FOUNDATION_STRENGTH}}/100
- Target Foundation: {{TARGET_FOUNDATION}}/100
- Current Readiness: {{OVERALL_READINESS}}/100
- Target Readiness: {{TARGET_READINESS}}/100
- Success Probability: {{SUCCESS_PROBABILITY}}%

YOUR TASK:
Write Slide 4 content: "Long-Term Roadmap (2-Year Timeline)"

**Cover:**
1. Overall 2-year timeline overview
2. Phase-by-phase breakdown
3. Foundation building milestones
4. 11th completion goals
5. Early advantage opportunities

**Tone:**
- Timeline-focused and structured
- Long-term perspective
- Phase-aware
- JEE-specific (rank targets, problem-solving progression)

Write 250-300 words. Return ONLY the content, no markdown, no JSON.`;

  const baseSlide5 = `You are a career and advantage advisor for JEE 11th students.

EARLY ADVANTAGE:
- Opportunity: {{EARLY_ADVANTAGE_OPPORTUNITY}}
- Career Clarity: {{CAREER_CLARITY}}

YOUR TASK:
Write Slide 5 content: "Early Advantage & Career Clarity"

**Cover:**
1. Early advantage opportunities
2. How to get ahead (starting 12th topics early)
3. Career exploration guidance (IIT/NIT branches)
4. Long-term benefits
5. Action items

**Tone:**
- Opportunity-focused
- Career-exploratory
- Forward-looking
- JEE-specific (IIT/NIT goals, branch selection)

Write 250-300 words. Return ONLY the content, no markdown, no JSON.`;

  if (pathId === "foundation_building_primary") {
    return {
      slide1: baseSlide1.replace("Current Foundation & Potential", "Foundation-First: Building Your Base").replace("Acknowledge their foundation-building phase", "Emphasize the importance of building a strong 10th foundation FIRST before advancing. This is a patient, step-by-step journey focused on problem-solving basics."),
      slide2: baseSlide2.replace("Foundation Building Strategy", "Foundation-First Building Strategy").replace("Why foundation matters for JEE", "Why building 10th foundation FIRST is critical (patient approach, no rushing, solid base before 11th concepts, problem-solving basics)"),
      slide3: baseSlide3.replace("11th Concept Mastery & Study Pattern", "Balanced Foundation & 11th Learning").replace("Learning style explanation", "How to balance foundation building (60%) with 11th learning (40%) - patient, step-by-step approach with problem-solving practice"),
      slide4: baseSlide4.replace("Long-Term Roadmap (2-Year Timeline)", "Patient 2-Year Foundation Roadmap").replace("Overall 2-year timeline overview", "Patient 2-year timeline: Foundation phase (longer), then 11th completion, then 12th - no rushing, focus on problem-solving speed"),
      slide5: baseSlide5.replace("Early Advantage & Career Clarity", "Foundation-First Action Plan").replace("Early advantage opportunities", "Start with foundation revision TODAY, build patience, maintain consistency over 2 years (foundation-first mindset, problem-solving basics)"),
    };
  }

  if (pathId === "motivation_habit_formation") {
    return {
      slide1: baseSlide1.replace("Current Foundation & Potential", "Building Motivation & Study Habits").replace("Acknowledge their foundation-building phase", "Acknowledge their motivation challenges and emphasize that building daily habits is the key to long-term success (2-year journey, problem-solving practice)"),
      slide2: baseSlide2.replace("Foundation Building Strategy", "Habit-Based Foundation Building").replace("Why foundation matters for JEE", "How to build foundation through daily habits (small wins, consistency, habit formation over perfection, problem-solving practice)"),
      slide3: baseSlide3.replace("11th Concept Mastery & Study Pattern", "Habit Formation Study Pattern").replace("Learning style explanation", "Daily habit formation: Start small (2-3 hours), build gradually, maintain consistency, form sustainable routines with problem-solving practice"),
      slide4: baseSlide4.replace("Long-Term Roadmap (2-Year Timeline)", "Habit-Building 2-Year Roadmap").replace("Overall 2-year timeline overview", "2-year habit-building roadmap: Month 1-3 (habit formation), Month 4-12 (habit strengthening), Year 2 (habit mastery with problem-solving speed)"),
      slide5: baseSlide5.replace("Early Advantage & Career Clarity", "Habit Formation Action Plan").replace("Early advantage opportunities", "Start TODAY with one small habit (e.g., 2 hours daily), build motivation through consistency, maintain for 2 years (problem-solving practice daily)"),
    };
  }

  if (pathId === "early_advantage_focused") {
    return {
      slide1: baseSlide1.replace("Current Foundation & Potential", "Early Advantage: Maximizing Your Potential").replace("Acknowledge their foundation-building phase", "Acknowledge their strong foundation and high motivation - they're ready for an accelerated path that maximizes their 2-year time advantage (advanced problem-solving)"),
      slide2: baseSlide2.replace("Foundation Building Strategy", "Accelerated Foundation & Advancement").replace("Why foundation matters for JEE", "How to quickly strengthen foundation (efficient approach) and start 11th concepts early to maximize time advantage (advanced problem-solving)"),
      slide3: baseSlide3.replace("11th Concept Mastery & Study Pattern", "Accelerated 11th Mastery Pattern").replace("Learning style explanation", "Accelerated study pattern: Complete 11th early (8-10 months), start 12th concepts ahead of schedule, maximize time advantage (advanced problem-solving, competitive edge)"),
      slide4: baseSlide4.replace("Long-Term Roadmap (2-Year Timeline)", "Early Advantage Accelerated Roadmap").replace("Overall 2-year timeline overview", "Accelerated 2-year roadmap: Complete 11th early (Month 1-10), start 12th early (Month 11-18), JEE prep sprint (Month 19-24) with advanced problem-solving"),
      slide5: baseSlide5.replace("Early Advantage & Career Clarity", "Early Advantage Action Plan").replace("Early advantage opportunities", "Start TODAY with accelerated pace, complete 11th early, begin 12th concepts ahead of schedule, maximize your 2-year advantage (IIT/NIT targeting)"),
    };
  }

  // Default: foundation_building_primary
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
  const path = JEE11TH_PATHS.find((p) => p.pathId === pathId);
  if (path) {
    return {
      title: path.title,
      icon: path.icon,
      gradient: path.gradient,
    };
  }
  // Default fallback
  return {
    title: "Foundation-First Building Path",
    icon: "🏗️",
    gradient: "from-blue-500 to-indigo-600",
  };
}

/**
 * Generate Slide 1: Current Foundation & Potential
 */
async function generateSlide1(
  signals: FinalSignals,
  psychology: JEE11thPsychologyProfile,
  context: JEE11thContext,
  studyPattern: JEE11thStudyPattern,
  foundationPlan: JEE11thFoundationPlan,
  roadmap: JEE11thLongTermRoadmap,
  age: number
): Promise<StimulationSlide> {
  const promptTemplate = `You are a supportive, foundation-focused advisor for JEE 11th students in India. You're talking to an {{AGE}} year old student in their first year of JEE preparation.

STUDENT PROFILE:
- Age: {{AGE}} years
- Current Foundation Strength: {{FOUNDATION_STRENGTH}}/100
- Current 11th Progress: {{ELEVENTH_PROGRESS}}%
- Overall Readiness: {{OVERALL_READINESS}}/100
- Foundation Level: {{FOUNDATION_LEVEL}}
- Motivation: {{MOTIVATION_TYPE}} ({{MOTIVATION_LEVEL}})
- Dedication: {{DEDICATION_CONSISTENCY}}
- Months until JEE: {{MONTHS_UNTIL_JEE}}
- Time Advantage: {{TIME_ADVANTAGE}}

CONTEXT:
- Foundation-building phase (first year of JEE prep)
- 2 years until JEE (time available)
- No immediate exam pressure
- Forming study habits
- Early career exploration

YOUR TASK:
Write Slide 1 content: "Current Foundation & Potential"

**Cover:**
1. Acknowledge their foundation-building phase
2. Current state assessment (foundation, 11th progress)
3. Time advantage (2 years available)
4. Potential for improvement
5. Long-term perspective

**Tone:**
- Encouraging and supportive
- Foundation-focused
- Long-term perspective
- Age-appropriate (16-17 years)
- Forward-looking

Write 250-300 words. Return ONLY the content, no markdown, no JSON.`;

  const prompt = personalizePrompt(promptTemplate, signals, psychology, context, studyPattern, foundationPlan, roadmap, age);
  
  try {
    const response = await aiGateway.callAI({
      role: 'explanation',
      prompt,
      model_preference: 'openai',
      constraints: {
        required_tone: 'encouraging, foundation-focused, long-term perspective'
      }
    });
    
    const content = response.success ? response.content : null;
    
    return {
      slideNumber: 1,
      heading: 'Current Foundation & Potential',
      subheading: 'Understanding where you stand and your potential',
      content: content || psychology.encouragementMessage,
      stats: [
        { label: 'Foundation Strength', value: `${roadmap.currentState.foundationStrength}/100`, icon: '🏗️' },
        { label: '11th Progress', value: `${roadmap.currentState.eleventhProgress}%`, icon: '📚' },
        { label: 'Time Available', value: `${context.timeContext.monthsUntilJEE} months`, icon: '⏰' },
        { label: 'Success Probability', value: `${roadmap.successProbability}%`, icon: '🎯' }
      ],
      callout: context.timeContext.advantage === 'high'
        ? { type: 'success' as const, text: 'You have 2 years - use this time wisely to build a strong foundation.' }
        : { type: 'info' as const, text: 'Focus on building a strong foundation - it\'s the base for everything.' },
      actionItems: [
        'Assess your 10th foundation strength',
        'Evaluate your 11th progress',
        'Set realistic long-term goals',
        'Plan your 2-year journey'
      ]
    };
  } catch (error) {
    logger.error('[JEE 11th Stimulation] Slide 1 generation failed', { error });
    return {
      slideNumber: 1,
      heading: 'Current Foundation & Potential',
      content: psychology.encouragementMessage,
      actionItems: ['Assess foundation', 'Set goals', 'Plan journey']
    };
  }
}

/**
 * Generate Slide 2: Foundation Building Strategy
 */
async function generateSlide2(
  signals: FinalSignals,
  psychology: JEE11thPsychologyProfile,
  context: JEE11thContext,
  studyPattern: JEE11thStudyPattern,
  foundationPlan: JEE11thFoundationPlan,
  roadmap: JEE11thLongTermRoadmap,
  age: number
): Promise<StimulationSlide> {
  const promptTemplate = `You are a foundation-building advisor for JEE 11th students.

STUDENT CONTEXT:
- Foundation Level: {{FOUNDATION_LEVEL}}
- Foundation Gaps: {{FOUNDATION_GAPS}}
- Foundation Hours: {{FOUNDATION_HOURS}}h/day
- Building Strategy: ${foundationPlan.tenthFoundation.buildingStrategy}
- Time Allocation: ${foundationPlan.tenthFoundation.timeAllocation}

YOUR TASK:
Write Slide 2 content: "Foundation Building Strategy"

**Cover:**
1. Why foundation matters (base for 11th learning)
2. Foundation building approach
3. How to integrate with 11th learning
4. Priority areas
5. Time allocation

**Tone:**
- Educational and practical
- Foundation-focused
- Integration-aware

Write 250-300 words. Return ONLY the content, no markdown, no JSON.`;

  const prompt = personalizePrompt(promptTemplate, signals, psychology, context, studyPattern, foundationPlan, roadmap, age);
  
  try {
    const response = await aiGateway.callAI({
      role: 'explanation',
      prompt,
      model_preference: 'openai',
      constraints: {
        required_tone: 'educational, practical, foundation-focused'
      }
    });
    
    const content = response.success ? response.content : null;
    
    return {
      slideNumber: 2,
      heading: 'Foundation Building Strategy',
      subheading: studyPattern.foundationBuildingStrategy.approach,
      content: content || studyPattern.foundationBuildingStrategy.approach,
      stats: [
        { label: 'Foundation Hours', value: `${studyPattern.studySchedule.foundationHours}h/day`, icon: '⏰' },
        { label: 'Priority Areas', value: `${foundationPlan.tenthFoundation.gaps.length}`, icon: '🎯' },
        { label: 'Time Allocation', value: foundationPlan.tenthFoundation.timeAllocation, icon: '📊' }
      ],
      actionItems: [
        'Identify foundation gaps',
        'Allocate time for foundation building',
        'Integrate with 11th learning',
        ...studyPattern.foundationBuildingStrategy.methods.slice(0, 2)
      ]
    };
  } catch (error) {
    logger.error('[JEE 11th Stimulation] Slide 2 generation failed', { error });
    return {
      slideNumber: 2,
      heading: 'Foundation Building Strategy',
      content: studyPattern.foundationBuildingStrategy.approach,
      actionItems: studyPattern.foundationBuildingStrategy.methods.slice(0, 4)
    };
  }
}

/**
 * Generate Slide 3: 11th Concept Mastery & Study Pattern
 */
async function generateSlide3(
  signals: FinalSignals,
  psychology: JEE11thPsychologyProfile,
  context: JEE11thContext,
  studyPattern: JEE11thStudyPattern,
  foundationPlan: JEE11thFoundationPlan,
  roadmap: JEE11thLongTermRoadmap,
  age: number
): Promise<StimulationSlide> {
  const promptTemplate = `You are a study strategy advisor for JEE 11th students.

STUDENT CONTEXT:
- Learning Style: ${studyPattern.learningStyle.preferredApproach}
- Daily Hours: {{DAILY_HOURS}}h
- 11th Hours: {{ELEVENTH_HOURS}}h
- Foundation Hours: {{FOUNDATION_HOURS}}h
- 11th Progress: {{ELEVENTH_PROGRESS}}%
- Progress Pace: {{PROGRESS_PACE}}

YOUR TASK:
Write Slide 3 content: "11th Concept Mastery & Study Pattern"

**Cover:**
1. Learning style explanation
2. Daily study schedule breakdown
3. 11th concept clarity approach
4. Subject distribution
5. Habit formation tips

**Tone:**
- Practical and actionable
- Concept-focused
- Habit-aware

Write 250-300 words. Return ONLY the content, no markdown, no JSON.`;

  const prompt = personalizePrompt(promptTemplate, signals, psychology, context, studyPattern, foundationPlan, roadmap, age);
  
  try {
    const response = await aiGateway.callAI({
      role: 'explanation',
      prompt,
      model_preference: 'openai',
      constraints: {
        required_tone: 'practical, concept-focused, habit-aware'
      }
    });
    
    const content = response.success ? response.content : null;
    
    return {
      slideNumber: 3,
      heading: '11th Concept Mastery & Study Pattern',
      subheading: studyPattern.learningStyle.preferredApproach,
      content: content || studyPattern.learningStyle.explanation,
      stats: [
        { label: 'Total Hours', value: `${studyPattern.studySchedule.hoursPerDay}h`, icon: '⏰' },
        { label: '11th Focus', value: `${studyPattern.studySchedule.eleventhHours}h`, icon: '📚' },
        { label: 'Foundation', value: `${studyPattern.studySchedule.foundationHours}h`, icon: '🏗️' },
        { label: 'Revision', value: `${studyPattern.studySchedule.revisionHours}h`, icon: '🔄' }
      ],
      actionItems: [
        'Follow the daily study schedule',
        'Focus on concept clarity over speed',
        'Form sustainable study habits',
        ...studyPattern.habitFormationTips.slice(0, 2)
      ]
    };
  } catch (error) {
    logger.error('[JEE 11th Stimulation] Slide 3 generation failed', { error });
    return {
      slideNumber: 3,
      heading: '11th Concept Mastery & Study Pattern',
      content: studyPattern.learningStyle.explanation,
      actionItems: studyPattern.habitFormationTips.slice(0, 4)
    };
  }
}

/**
 * Generate Slide 4: Long-Term Roadmap (2-Year Timeline)
 */
async function generateSlide4(
  signals: FinalSignals,
  psychology: JEE11thPsychologyProfile,
  context: JEE11thContext,
  studyPattern: JEE11thStudyPattern,
  foundationPlan: JEE11thFoundationPlan,
  roadmap: JEE11thLongTermRoadmap,
  age: number
): Promise<StimulationSlide> {
  const promptTemplate = `You are a long-term planning advisor for JEE 11th students.

ROADMAP:
- Total Timeline: {{MONTHS_UNTIL_JEE}} months (2 years)
- Current Foundation: {{FOUNDATION_STRENGTH}}/100
- Target Foundation: {{TARGET_FOUNDATION}}/100
- Current Readiness: {{OVERALL_READINESS}}/100
- Target Readiness: {{TARGET_READINESS}}/100
- Success Probability: {{SUCCESS_PROBABILITY}}%

PHASES:
${roadmap.phases.map((p, i) => `${i + 1}. ${p.phase} (${p.timeframe}): ${p.focus}`).join('\n')}

YOUR TASK:
Write Slide 4 content: "Long-Term Roadmap (2-Year Timeline)"

**Cover:**
1. Overall 2-year timeline overview
2. Phase-by-phase breakdown
3. Foundation building milestones
4. 11th completion goals
5. Early advantage opportunities

**Tone:**
- Timeline-focused and structured
- Long-term perspective
- Phase-aware

Write 250-300 words. Return ONLY the content, no markdown, no JSON.`;

  const prompt = personalizePrompt(promptTemplate, signals, psychology, context, studyPattern, foundationPlan, roadmap, age);
  
  try {
    const response = await aiGateway.callAI({
      role: 'explanation',
      prompt,
      model_preference: 'openai',
      constraints: {
        required_tone: 'timeline-focused, long-term perspective, phase-aware'
      }
    });
    
    const content = response.success ? response.content : null;
    
    return {
      slideNumber: 4,
      heading: 'Long-Term Roadmap',
      subheading: `${roadmap.phases.length} phases over ${context.timeContext.monthsUntilJEE} months`,
      content: content || `Your ${context.timeContext.monthsUntilJEE}-month roadmap with foundation building and JEE preparation.`,
      stats: [
        { label: 'Total Phases', value: `${roadmap.phases.length}`, icon: '📅' },
        { label: 'Success Probability', value: `${roadmap.successProbability}%`, icon: '🎯' },
        { label: 'Foundation Target', value: `${roadmap.targetState.foundationStrength}/100`, icon: '🏗️' }
      ],
      actionItems: [
        'Follow the phase-by-phase plan',
        'Track milestones and progress',
        'Adjust plan as needed',
        ...roadmap.phases[0]?.milestones.slice(0, 2) || []
      ]
    };
  } catch (error) {
    logger.error('[JEE 11th Stimulation] Slide 4 generation failed', { error });
    return {
      slideNumber: 4,
      heading: 'Long-Term Roadmap',
      content: `Your ${context.timeContext.monthsUntilJEE}-month improvement roadmap.`,
      actionItems: roadmap.phases[0]?.milestones.slice(0, 4) || []
    };
  }
}

/**
 * Generate Slide 5: Early Advantage & Career Clarity
 */
async function generateSlide5(
  signals: FinalSignals,
  psychology: JEE11thPsychologyProfile,
  context: JEE11thContext,
  studyPattern: JEE11thStudyPattern,
  foundationPlan: JEE11thFoundationPlan,
  roadmap: JEE11thLongTermRoadmap,
  age: number
): Promise<StimulationSlide> {
  const promptTemplate = `You are a career and advantage advisor for JEE 11th students.

EARLY ADVANTAGE:
- Opportunity: {{EARLY_ADVANTAGE_OPPORTUNITY}}
- Strategies: ${context.earlyAdvantageContext.strategies.join(', ')}
- Timeline: ${context.earlyAdvantageContext.timeline}
- Benefits: ${context.earlyAdvantageContext.benefits.join(', ')}

CAREER CLARITY:
- Clarity Level: {{CAREER_CLARITY}}
- College Targeting: ${context.careerContext.collegeTargeting}
- Exploration Needs: ${context.careerContext.explorationNeeds.join(', ')}

YOUR TASK:
Write Slide 5 content: "Early Advantage & Career Clarity"

**Cover:**
1. Early advantage opportunities
2. How to get ahead
3. Career exploration guidance
4. Long-term benefits
5. Action items

**Tone:**
- Opportunity-focused
- Career-exploratory
- Forward-looking

Write 250-300 words. Return ONLY the content, no markdown, no JSON.`;

  const prompt = personalizePrompt(promptTemplate, signals, psychology, context, studyPattern, foundationPlan, roadmap, age);
  
  try {
    const response = await aiGateway.callAI({
      role: 'explanation',
      prompt,
      model_preference: 'openai',
      constraints: {
        required_tone: 'opportunity-focused, career-exploratory, forward-looking'
      }
    });
    
    const content = response.success ? response.content : null;
    
    return {
      slideNumber: 5,
      heading: 'Early Advantage & Career Clarity',
      subheading: 'Getting ahead and exploring your future',
      content: content || psychology.encouragementMessage,
      callout: context.earlyAdvantageContext.advancementOpportunity === 'high'
        ? { type: 'success' as const, text: 'You have high potential for early advantage - plan strategically.' }
        : { type: 'info' as const, text: 'Focus on building foundation first, then plan advancement.' },
      actionItems: [
        'Explore early advantage opportunities',
        'Research different branches and colleges',
        'Set long-term career goals',
        ...roadmap.earlyAdvantagePath.opportunities.slice(0, 2)
      ]
    };
  } catch (error) {
    logger.error('[JEE 11th Stimulation] Slide 5 generation failed', { error });
    return {
      slideNumber: 5,
      heading: 'Early Advantage & Career Clarity',
      content: psychology.encouragementMessage,
      actionItems: roadmap.earlyAdvantagePath.opportunities.slice(0, 4)
    };
  }
}

// ==============================================================================
// SINGLE PATH GENERATION
// ==============================================================================

/**
 * Generate a single JEE 11th path with path-specific templates
 */
export async function generateSingleJEE11thPath(
  pathId: string,
  finalSignals: FinalSignals,
  psychology: JEE11thPsychologyProfile,
  context: JEE11thContext,
  studyPattern: JEE11thStudyPattern,
  foundationPlan: JEE11thFoundationPlan,
  roadmap: JEE11thLongTermRoadmap,
  age: number = 17
): Promise<JEE11thStimulationPath> {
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
    const prompt = personalizePrompt(promptTemplate, finalSignals, psychology, context, studyPattern, foundationPlan, roadmap, age);
    
    const aiCall = aiGateway.callAI({
      role: 'explanation',
      prompt,
      model_preference: 'openai',
      constraints: {
        required_tone: 'encouraging, foundation-focused, long-term perspective'
      }
    });

    const timeoutPromise = new Promise<StimulationSlide>((resolve) => {
      setTimeout(() => {
        logger.warn(`[JEE 11th Stimulation] Slide ${slideNumber} generation timed out after 30s`);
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
      logger.error(`[JEE 11th Stimulation] Slide ${slideNumber} generation failed`, { error });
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
      'Current Foundation & Potential',
      'Understanding where you stand and your potential',
      templates.slide1,
      psychology.encouragementMessage,
      ['Assess your 10th foundation strength', 'Evaluate your 11th progress', 'Set realistic long-term goals', 'Plan your 2-year journey'],
      [
        { label: 'Foundation Strength', value: `${roadmap.currentState.foundationStrength}/100`, icon: '🏗️' },
        { label: '11th Progress', value: `${roadmap.currentState.eleventhProgress}%`, icon: '📚' },
        { label: 'Time Available', value: `${context.timeContext.monthsUntilJEE} months`, icon: '⏰' },
        { label: 'Success Probability', value: `${roadmap.successProbability}%`, icon: '🎯' }
      ],
      context.timeContext.advantage === 'high'
        ? { type: 'success' as const, text: 'You have 2 years - use this time wisely to build a strong foundation.' }
        : { type: 'info' as const, text: 'Focus on building a strong foundation - it\'s the base for everything.' }
    ),
    generateSlideWithTimeout(
      2,
      'Foundation Building Strategy',
      studyPattern.foundationBuildingStrategy.approach,
      templates.slide2,
      studyPattern.foundationBuildingStrategy.approach,
      ['Identify foundation gaps', 'Allocate time for foundation building', 'Integrate with 11th learning', ...studyPattern.foundationBuildingStrategy.methods.slice(0, 2)],
      [
        { label: 'Foundation Hours', value: `${studyPattern.studySchedule.foundationHours}h/day`, icon: '⏰' },
        { label: 'Priority Areas', value: `${foundationPlan.tenthFoundation.gaps.length}`, icon: '🎯' },
        { label: 'Time Allocation', value: foundationPlan.tenthFoundation.timeAllocation, icon: '📊' }
      ]
    ),
    generateSlideWithTimeout(
      3,
      '11th Concept Mastery & Study Pattern',
      studyPattern.learningStyle.preferredApproach,
      templates.slide3,
      studyPattern.learningStyle.explanation,
      ['Follow the daily study schedule', 'Focus on concept clarity over speed', 'Form sustainable study habits', ...studyPattern.habitFormationTips.slice(0, 2)],
      [
        { label: 'Total Hours', value: `${studyPattern.studySchedule.hoursPerDay}h`, icon: '⏰' },
        { label: '11th Focus', value: `${studyPattern.studySchedule.eleventhHours}h`, icon: '📚' },
        { label: 'Foundation', value: `${studyPattern.studySchedule.foundationHours}h`, icon: '🏗️' },
        { label: 'Revision', value: `${studyPattern.studySchedule.revisionHours}h`, icon: '🔄' }
      ]
    ),
    generateSlideWithTimeout(
      4,
      'Long-Term Roadmap',
      `${roadmap.phases.length} phases over ${context.timeContext.monthsUntilJEE} months`,
      templates.slide4,
      `Your ${context.timeContext.monthsUntilJEE}-month roadmap with foundation building and JEE preparation.`,
      ['Follow the phase-by-phase plan', 'Track milestones and progress', 'Adjust plan as needed', ...roadmap.phases[0]?.milestones.slice(0, 2) || []],
      [
        { label: 'Total Phases', value: `${roadmap.phases.length}`, icon: '📅' },
        { label: 'Success Probability', value: `${roadmap.successProbability}%`, icon: '🎯' },
        { label: 'Foundation Target', value: `${roadmap.targetState.foundationStrength}/100`, icon: '🏗️' }
      ]
    ),
    generateSlideWithTimeout(
      5,
      'Early Advantage & Career Clarity',
      'Getting ahead and exploring your future',
      templates.slide5,
      psychology.encouragementMessage,
      ['Explore early advantage opportunities', 'Research different branches and colleges', 'Set long-term career goals', ...roadmap.earlyAdvantagePath.opportunities.slice(0, 2)],
      undefined,
      context.earlyAdvantageContext.advancementOpportunity === 'high'
        ? { type: 'success' as const, text: 'You have high potential for early advantage - plan strategically.' }
        : { type: 'info' as const, text: 'Focus on building foundation first, then plan advancement.' }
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
      psychology_profile: psychology.motivationProfile.level
    }
  };
}

/**
 * Main function: Generate complete stimulation path
 */
export async function generateJEE11thStimulationPath(
  finalSignals: FinalSignals,
  psychology: JEE11thPsychologyProfile,
  context: JEE11thContext,
  studyPattern: JEE11thStudyPattern,
  foundationPlan: JEE11thFoundationPlan,
  roadmap: JEE11thLongTermRoadmap,
  age: number = 17
): Promise<JEE11thStimulationPath> {
  const pathId = selectJEE11thStimulationPath(psychology, context);
  
  logger.info('[JEE 11th Stimulation] Generating path', { pathId, foundationLevel: context.foundationContext.tenthBaseStrength });
  
  try {
    // Generate all slides in parallel
    const [slide1, slide2, slide3, slide4, slide5] = await Promise.allSettled([
      generateSlide1(finalSignals, psychology, context, studyPattern, foundationPlan, roadmap, age),
      generateSlide2(finalSignals, psychology, context, studyPattern, foundationPlan, roadmap, age),
      generateSlide3(finalSignals, psychology, context, studyPattern, foundationPlan, roadmap, age),
      generateSlide4(finalSignals, psychology, context, studyPattern, foundationPlan, roadmap, age),
      generateSlide5(finalSignals, psychology, context, studyPattern, foundationPlan, roadmap, age)
    ]);
    
    const slides: StimulationSlide[] = [
      slide1.status === 'fulfilled' ? slide1.value : {
        slideNumber: 1,
        heading: 'Current Foundation & Potential',
        content: psychology.encouragementMessage,
        actionItems: []
      },
      slide2.status === 'fulfilled' ? slide2.value : {
        slideNumber: 2,
        heading: 'Foundation Building Strategy',
        content: studyPattern.foundationBuildingStrategy.approach,
        actionItems: []
      },
      slide3.status === 'fulfilled' ? slide3.value : {
        slideNumber: 3,
        heading: '11th Concept Mastery & Study Pattern',
        content: studyPattern.learningStyle.explanation,
        actionItems: []
      },
      slide4.status === 'fulfilled' ? slide4.value : {
        slideNumber: 4,
        heading: 'Long-Term Roadmap',
        content: `Your ${context.timeContext.monthsUntilJEE}-month roadmap.`,
        actionItems: []
      },
      slide5.status === 'fulfilled' ? slide5.value : {
        slideNumber: 5,
        heading: 'Early Advantage & Career Clarity',
        content: psychology.encouragementMessage,
        actionItems: []
      }
    ];
    
    return {
      pathId,
      title: 'Your JEE 11th Foundation Building Roadmap',
      icon: '🏗️',
      gradient: 'from-green-500 to-emerald-600',
      slides,
      metadata: {
        generated_at: new Date().toISOString(),
        ai_model_used: 'gpt-4o',
        psychology_profile: psychology.motivationProfile.level
      }
    };
  } catch (error) {
    logger.error('[JEE 11th Stimulation] Path generation failed', { error });
    throw error;
  }
}


