/**
 * NEET 11TH AI STIMULATION GENERATOR
 * 
 * Generates AI-powered 5-slide stimulation paths for NEET 11th students with:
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
import { Class11thSignalBands } from './neet11thSignalEngine';
import { NEET11thPsychologyProfile } from './neet11thPsychologyAnalyzer';
import { NEET11thContext } from './neet11thContextBuilder';
import { NEET11thStudyPattern } from './neet11thStudyPatternAnalyzer';
import { NEET11thFoundationPlan } from './neet11thFoundationImprovementPlan';
import { NEET11thLongTermRoadmap } from './neet11thLongTermRoadmap';
import { AIGateway } from '../orchestration/aiGateway';
import { logger } from './logger';

export interface NEETStimulationSlide {
  slideNumber: number;
  heading: string;
  subheading?: string;
  content: string; // AI-generated
  stats?: Array<{ label: string; value: string; icon?: string }>;
  callout?: { type: 'warning' | 'info' | 'success'; text: string };
  actionItems: string[];
}

export interface NEET11thStimulationPath {
  pathId: string;
  title: string;
  icon: string;
  gradient: string;
  slides: NEETStimulationSlide[];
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

export interface NEET11thPathOption {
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
  };
}

const NEET11TH_PATHS: PathDefinition[] = [
  {
    pathId: "foundation_building_primary",
    title: "Foundation-First Building Path",
    icon: "🏗️",
    gradient: "from-blue-500 to-indigo-600",
    description: "A patient, step-by-step approach that prioritizes building a strong 10th foundation first, then gradually building 11th concepts. Best for students with weak 10th foundation who need a solid base before advancing.",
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
    description: "A habit-focused approach that builds daily study routines and maintains motivation over the 2-year journey. Best for students with low motivation or consistency challenges who need to form sustainable study habits.",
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
    description: "An accelerated approach for students with strong foundation and high motivation who can complete 11th early and start 12th concepts ahead of schedule. Best for advanced students ready to maximize their time advantage.",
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
  psychology: NEET11thPsychologyProfile,
  context: NEET11thContext,
  roadmap: NEET11thLongTermRoadmap,
  finalSignals: FinalSignals
): { score: number; suitability: string } {
  let score = 0;
  const reasons: string[] = [];

  const signals = finalSignals.signalBands as any as Class11thSignalBands;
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
 * Get top 3 path options for NEET 11th (without generating full slides)
 */
export function getNEET11thPathOptions(
  psychology: NEET11thPsychologyProfile,
  context: NEET11thContext,
  roadmap: NEET11thLongTermRoadmap,
  finalSignals: FinalSignals
): NEET11thPathOption[] {
  const scoredPaths = NEET11TH_PATHS.map((path) => {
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
export function selectNEET11thStimulationPath(
  psychology: NEET11thPsychologyProfile,
  context: NEET11thContext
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
  psychology: NEET11thPsychologyProfile,
  context: NEET11thContext,
  studyPattern: NEET11thStudyPattern,
  foundationPlan: NEET11thFoundationPlan,
  roadmap: NEET11thLongTermRoadmap,
  age: number = 17
): string {
  const signals_typed = signals.signalBands as any as Class11thSignalBands;
  
  // Build replacements
  const replacements: Record<string, string> = {
    '{{AGE}}': age.toString(),
    '{{FOUNDATION_STRENGTH}}': roadmap.currentState.foundationStrength.toString(),
    '{{ELEVENTH_PROGRESS}}': roadmap.currentState.eleventhProgress.toString(),
    '{{OVERALL_READINESS}}': roadmap.currentState.overallReadiness.toString(),
    '{{TARGET_FOUNDATION}}': roadmap.targetState.foundationStrength.toString(),
    '{{TARGET_READINESS}}': roadmap.targetState.neetReadiness.toString(),
    '{{FOUNDATION_LEVEL}}': context.foundationContext.tenthBaseStrength,
    '{{MOTIVATION_TYPE}}': psychology.motivationProfile.type,
    '{{MOTIVATION_LEVEL}}': psychology.motivationProfile.level,
    '{{DEDICATION_CONSISTENCY}}': psychology.dedicationAssessment.consistency,
    '{{DAILY_HOURS}}': studyPattern.studySchedule.hoursPerDay.toString(),
    '{{FOUNDATION_HOURS}}': studyPattern.studySchedule.foundationHours.toString(),
    '{{ELEVENTH_HOURS}}': studyPattern.studySchedule.eleventhHours.toString(),
    '{{MONTHS_UNTIL_NEET}}': context.timeContext.monthsUntilNEET.toString(),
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
  const baseSlide1 = `You are a supportive, foundation-focused advisor for NEET 11th students in India. You're talking to an {{AGE}} year old student in their first year of NEET preparation.

STUDENT PROFILE:
- Age: {{AGE}} years
- Current Foundation Strength: {{FOUNDATION_STRENGTH}}/100
- Current 11th Progress: {{ELEVENTH_PROGRESS}}%
- Overall Readiness: {{OVERALL_READINESS}}/100
- Foundation Level: {{FOUNDATION_LEVEL}}
- Motivation: {{MOTIVATION_TYPE}} ({{MOTIVATION_LEVEL}})
- Dedication: {{DEDICATION_CONSISTENCY}}
- Months until NEET: {{MONTHS_UNTIL_NEET}}
- Time Advantage: {{TIME_ADVANTAGE}}

CONTEXT:
- Foundation-building phase (first year of NEET prep)
- 2 years until NEET (time available)
- No immediate exam pressure
- Forming study habits
- Early career exploration (medical fields)

YOUR TASK:
Write Slide 1 content: "Current Foundation & Potential"

**Cover:**
1. Acknowledge their foundation-building phase
2. Current state assessment (foundation, 11th progress)
3. Time advantage (2 years available)
4. Potential for improvement
5. Long-term perspective (NEET preparation)

**Tone:**
- Encouraging and supportive
- Foundation-focused
- Long-term perspective
- Age-appropriate (16-17 years)
- Forward-looking
- NEET-specific (Biology/Chemistry/Physics, 720 marks)

Write 250-300 words. Return ONLY the content, no markdown, no JSON.`;

  const baseSlide2 = `You are a foundation-building advisor for NEET 11th students.

STUDENT CONTEXT:
- Foundation Level: {{FOUNDATION_LEVEL}}
- Foundation Gaps: {{FOUNDATION_GAPS}}
- Foundation Hours: {{FOUNDATION_HOURS}}h/day

YOUR TASK:
Write Slide 2 content: "Foundation Building Strategy"

**Cover:**
1. Why foundation matters for NEET (base for 11th learning, especially Biology)
2. Foundation building approach
3. How to integrate with 11th learning (NCERT-first)
4. Priority areas (Biology/Chemistry/Physics)
5. Time allocation

**Tone:**
- Educational and practical
- Foundation-focused
- Integration-aware
- NEET-specific (Biology priority, NCERT emphasis)

Write 250-300 words. Return ONLY the content, no markdown, no JSON.`;

  const baseSlide3 = `You are a study strategy advisor for NEET 11th students.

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
3. 11th concept clarity approach (NCERT-first, especially Biology)
4. Subject distribution (Biology-heavy for NEET)
5. Habit formation tips

**Tone:**
- Practical and actionable
- Concept-focused
- Habit-aware
- NEET-specific (Biology priority, NCERT mastery)

Write 250-300 words. Return ONLY the content, no markdown, no JSON.`;

  const baseSlide4 = `You are a long-term planning advisor for NEET 11th students.

ROADMAP:
- Total Timeline: {{MONTHS_UNTIL_NEET}} months (2 years)
- Current Foundation: {{FOUNDATION_STRENGTH}}/100
- Target Foundation: {{TARGET_FOUNDATION}}/100
- Current Readiness: {{OVERALL_READINESS}}/100
- Target Readiness: {{TARGET_READINESS}}/100
- Early Advantage Opportunity: {{EARLY_ADVANTAGE_OPPORTUNITY}}

YOUR TASK:
Write Slide 4 content: "Long-Term Roadmap (2-Year Timeline)"

**Cover:**
1. 2-year timeline overview (4 phases)
2. Phase-by-phase approach
3. Foundation building milestones
4. 11th completion goals
5. Early advantage opportunities (starting 12th early)

**Tone:**
- Strategic and long-term
- Phase-aware
- Milestone-focused
- NEET-specific (NEET preparation timeline)

Write 250-300 words. Return ONLY the content, no markdown, no JSON.`;

  const baseSlide5 = `You are a discipline and habit-building advisor for NEET 11th students.

STUDENT CONTEXT:
- Dedication Consistency: {{DEDICATION_CONSISTENCY}}
- Motivation Level: {{MOTIVATION_LEVEL}}
- Success Probability: {{SUCCESS_PROBABILITY}}%
- Quick Wins: {{QUICK_WINS}}

YOUR TASK:
Write Slide 5 content: "Action Items & Discipline"

**Cover:**
1. Immediate action items (what to start today)
2. Habit formation strategies (building daily routine)
3. Discipline building techniques (maintaining consistency over 2 years)
4. Long-term motivation maintenance (keeping enthusiasm high)
5. Support strategies (seeking help when needed)

**Tone:**
- Actionable and practical
- Discipline-focused
- Habit-aware
- Long-term perspective
- Age-appropriate (16-17 years)

Write 250-300 words. Return ONLY the content, no markdown, no JSON.`;

  if (pathId === "foundation_building_primary") {
    return {
      slide1: baseSlide1.replace(
        "Current Foundation & Potential",
        "Foundation-First: Building Your Base"
      ).replace(
        "Acknowledge their foundation-building phase",
        "Emphasize the importance of building a strong 10th foundation FIRST before advancing. This is a patient, step-by-step journey."
      ),
      slide2: baseSlide2.replace(
        "Foundation Building Strategy",
        "Foundation-First Building Strategy"
      ).replace(
        "Why foundation matters for NEET",
        "Why building 10th foundation FIRST is critical (patient approach, no rushing, solid base before 11th concepts)"
      ),
      slide3: baseSlide3.replace(
        "11th Concept Mastery & Study Pattern",
        "Balanced Foundation & 11th Learning"
      ).replace(
        "Learning style explanation",
        "How to balance foundation building (60%) with 11th learning (40%) - patient, step-by-step approach"
      ),
      slide4: baseSlide4.replace(
        "Long-Term Roadmap (2-Year Timeline)",
        "Patient 2-Year Foundation Roadmap"
      ).replace(
        "2-year timeline overview",
        "Patient 2-year timeline: Foundation phase (longer), then 11th completion, then 12th - no rushing"
      ),
      slide5: baseSlide5.replace(
        "Action Items & Discipline",
        "Foundation-First Action Plan"
      ).replace(
        "Immediate action items",
        "Start with foundation revision TODAY, build patience, maintain consistency over 2 years (foundation-first mindset)"
      ),
    };
  }

  if (pathId === "motivation_habit_formation") {
    return {
      slide1: baseSlide1.replace(
        "Current Foundation & Potential",
        "Building Motivation & Study Habits"
      ).replace(
        "Acknowledge their foundation-building phase",
        "Acknowledge their motivation challenges and emphasize that building daily habits is the key to long-term success (2-year journey)"
      ),
      slide2: baseSlide2.replace(
        "Foundation Building Strategy",
        "Habit-Based Foundation Building"
      ).replace(
        "Why foundation matters for NEET",
        "How to build foundation through daily habits (small wins, consistency, habit formation over perfection)"
      ),
      slide3: baseSlide3.replace(
        "11th Concept Mastery & Study Pattern",
        "Habit Formation Study Pattern"
      ).replace(
        "Learning style explanation",
        "Daily habit formation: Start small (2-3 hours), build gradually, maintain consistency, form sustainable routines"
      ),
      slide4: baseSlide4.replace(
        "Long-Term Roadmap (2-Year Timeline)",
        "Habit-Building 2-Year Roadmap"
      ).replace(
        "2-year timeline overview",
        "2-year habit-building roadmap: Month 1-3 (habit formation), Month 4-12 (habit strengthening), Year 2 (habit mastery)"
      ),
      slide5: baseSlide5.replace(
        "Action Items & Discipline",
        "Habit Formation Action Plan"
      ).replace(
        "Immediate action items",
        "Start TODAY with one small habit (e.g., 2 hours daily), build motivation through consistency, maintain for 2 years"
      ),
    };
  }

  if (pathId === "early_advantage_focused") {
    return {
      slide1: baseSlide1.replace(
        "Current Foundation & Potential",
        "Early Advantage: Maximizing Your Potential"
      ).replace(
        "Acknowledge their foundation-building phase",
        "Acknowledge their strong foundation and high motivation - they're ready for an accelerated path that maximizes their 2-year time advantage"
      ),
      slide2: baseSlide2.replace(
        "Foundation Building Strategy",
        "Accelerated Foundation & Advancement"
      ).replace(
        "Why foundation matters for NEET",
        "How to quickly strengthen foundation (efficient approach) and start 11th concepts early to maximize time advantage"
      ),
      slide3: baseSlide3.replace(
        "11th Concept Mastery & Study Pattern",
        "Accelerated 11th Mastery Pattern"
      ).replace(
        "Learning style explanation",
        "Accelerated study pattern: Complete 11th early (8-10 months), start 12th concepts ahead of schedule, maximize time advantage"
      ),
      slide4: baseSlide4.replace(
        "Long-Term Roadmap (2-Year Timeline)",
        "Early Advantage Accelerated Roadmap"
      ).replace(
        "2-year timeline overview",
        "Accelerated 2-year roadmap: Complete 11th early (Month 1-10), start 12th early (Month 11-18), NEET prep sprint (Month 19-24)"
      ),
      slide5: baseSlide5.replace(
        "Action Items & Discipline",
        "Early Advantage Action Plan"
      ).replace(
        "Immediate action items",
        "Start TODAY with accelerated pace, complete 11th early, begin 12th concepts ahead of schedule, maximize your 2-year advantage"
      ),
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
  const path = NEET11TH_PATHS.find((p) => p.pathId === pathId);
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

// ==============================================================================
// SINGLE PATH GENERATION
// ==============================================================================

/**
 * Generate a single NEET 11th path with path-specific templates
 */
export async function generateSingleNEET11thPath(
  pathId: string,
  finalSignals: FinalSignals,
  psychology: NEET11thPsychologyProfile,
  context: NEET11thContext,
  studyPattern: NEET11thStudyPattern,
  foundationPlan: NEET11thFoundationPlan,
  roadmap: NEET11thLongTermRoadmap,
  age: number = 17
): Promise<NEET11thStimulationPath> {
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
    stats?: NEETStimulationSlide["stats"],
    callout?: NEETStimulationSlide["callout"]
  ): Promise<NEETStimulationSlide> => {
    const prompt = personalizePrompt(promptTemplate, finalSignals, psychology, context, studyPattern, foundationPlan, roadmap, age);
    
    const aiCall = aiGateway.callAI({
      role: 'explanation',
      prompt,
      model_preference: 'openai',
      constraints: {
        required_tone: 'encouraging, foundation-focused, long-term perspective'
      }
    });

    const timeoutPromise = new Promise<NEETStimulationSlide>((resolve) => {
      setTimeout(() => {
        logger.warn(`[NEET 11th Stimulation] Slide ${slideNumber} generation timed out after 30s`);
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
      logger.error(`[NEET 11th Stimulation] Slide ${slideNumber} generation failed`, { error });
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
      [
        'Assess your 10th foundation strength (Biology, Chemistry, Physics)',
        'Evaluate your 11th progress',
        'Set realistic long-term goals for NEET',
        'Plan your 2-year journey to NEET'
      ],
      [
        { label: 'Foundation Strength', value: `${roadmap.currentState.foundationStrength}/100`, icon: '🏗️' },
        { label: '11th Progress', value: `${roadmap.currentState.eleventhProgress}%`, icon: '📚' },
        { label: 'Time Available', value: `${context.timeContext.monthsUntilNEET} months`, icon: '⏰' },
        { label: 'Success Probability', value: `${roadmap.successProbability}%`, icon: '🎯' }
      ],
      context.timeContext.advantage === 'high'
        ? { type: 'success' as const, text: 'You have 2 years - use this time wisely to build a strong foundation for NEET.' }
        : { type: 'info' as const, text: 'Focus on building a strong foundation - it\'s the base for NEET success.' }
    ),
    generateSlideWithTimeout(
      2,
      'Foundation Building Strategy',
      studyPattern.foundationBuildingStrategy.approach,
      templates.slide2,
      studyPattern.foundationBuildingStrategy.approach,
      [
        'Identify foundation gaps (Biology, Chemistry, Physics)',
        'Allocate time for foundation building',
        'Integrate with 11th learning (NCERT-first)',
        ...studyPattern.foundationBuildingStrategy.methods.slice(0, 2)
      ],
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
      [
        'Follow the daily study schedule',
        'Focus on concept clarity over speed (NCERT-first)',
        'Form sustainable study habits',
        ...studyPattern.habitFormationTips.slice(0, 2)
      ],
      [
        { label: 'Total Hours', value: `${studyPattern.studySchedule.hoursPerDay}h`, icon: '⏰' },
        { label: '11th Focus', value: `${studyPattern.studySchedule.eleventhHours}h`, icon: '📚' },
        { label: 'Foundation', value: `${studyPattern.studySchedule.foundationHours}h`, icon: '🏗️' },
        { label: 'Revision', value: `${studyPattern.studySchedule.revisionHours}h`, icon: '🔄' }
      ]
    ),
    generateSlideWithTimeout(
      4,
      'Long-Term Roadmap (2-Year Timeline)',
      `4 phases over ${context.timeContext.monthsUntilNEET} months`,
      templates.slide4,
      `Your 2-year NEET preparation journey is divided into 4 phases: ${roadmap.phases.map(p => `${p.phase} (${p.timeframe})`).join(', ')}. Each phase builds on the previous one, ensuring a strong foundation and systematic progress toward NEET success.`,
      [
        'Understand the 4-phase roadmap',
        'Set milestones for each phase',
        'Plan early advantage strategies',
        'Track progress regularly'
      ],
      [
        { label: 'Timeline', value: `${context.timeContext.monthsUntilNEET} months`, icon: '📅' },
        { label: 'Phases', value: '4', icon: '📊' },
        { label: 'Target Readiness', value: `${roadmap.targetState.neetReadiness}/100`, icon: '🎯' },
        { label: 'Success Probability', value: `${roadmap.successProbability}%`, icon: '✅' }
      ],
      context.earlyAdvantageContext.advancementOpportunity === 'high'
        ? { type: 'success' as const, text: 'High early advantage opportunity - plan to start 12th early after completing 11th.' }
        : { type: 'info' as const, text: 'Focus on completing 11th thoroughly first, then plan advancement.' }
    ),
    generateSlideWithTimeout(
      5,
      'Action Items & Discipline',
      'Start today, build habits, maintain consistency',
      templates.slide5,
      psychology.encouragementMessage,
      [
        'Start foundation revision today',
        'Set up daily study schedule',
        'Begin with quick wins: ' + foundationPlan.quickWins.slice(0, 2).map(q => q.area).join(', '),
        ...studyPattern.habitFormationTips.slice(0, 2),
        ...roadmap.supportStrategies.slice(0, 2)
      ],
      [
        { label: 'Daily Hours', value: `${studyPattern.studySchedule.hoursPerDay}h`, icon: '⏰' },
        { label: 'Consistency', value: psychology.dedicationAssessment.consistency, icon: '📊' },
        { label: 'Motivation', value: psychology.motivationProfile.level, icon: '🔥' },
        { label: 'Success Probability', value: `${roadmap.successProbability}%`, icon: '🎯' }
      ],
      psychology.dedicationAssessment.consistency === 'low'
        ? { type: 'warning' as const, text: 'Building daily study habits is critical - start small and be consistent.' }
        : { type: 'success' as const, text: 'Maintain your consistent study habits - they are key to NEET success.' }
    ),
  ]);

  return {
    pathId,
    title: metadata.title,
    icon: metadata.icon,
    gradient: metadata.gradient,
    slides: [slide1, slide2, slide3, slide4, slide5],
    metadata: {
      generated_at: new Date().toISOString(),
      ai_model_used: 'openai',
      psychology_profile: `${psychology.motivationProfile.type}_${psychology.motivationProfile.level}`
    }
  };
}

/**
 * Generate Slide 1: Current Foundation & Potential
 */
async function generateSlide1(
  signals: FinalSignals,
  psychology: NEET11thPsychologyProfile,
  context: NEET11thContext,
  studyPattern: NEET11thStudyPattern,
  foundationPlan: NEET11thFoundationPlan,
  roadmap: NEET11thLongTermRoadmap,
  age: number
): Promise<NEETStimulationSlide> {
  const promptTemplate = `You are a supportive, foundation-focused advisor for NEET 11th students in India. You're talking to an {{AGE}} year old student in their first year of NEET preparation.

STUDENT PROFILE:
- Age: {{AGE}} years
- Current Foundation Strength: {{FOUNDATION_STRENGTH}}/100
- Current 11th Progress: {{ELEVENTH_PROGRESS}}%
- Overall Readiness: {{OVERALL_READINESS}}/100
- Foundation Level: {{FOUNDATION_LEVEL}}
- Motivation: {{MOTIVATION_TYPE}} ({{MOTIVATION_LEVEL}})
- Dedication: {{DEDICATION_CONSISTENCY}}
- Months until NEET: {{MONTHS_UNTIL_NEET}}
- Time Advantage: {{TIME_ADVANTAGE}}

CONTEXT:
- Foundation-building phase (first year of NEET prep)
- 2 years until NEET (time available)
- No immediate exam pressure
- Forming study habits
- Early career exploration (medical fields)

YOUR TASK:
Write Slide 1 content: "Current Foundation & Potential"

**Cover:**
1. Acknowledge their foundation-building phase
2. Current state assessment (foundation, 11th progress)
3. Time advantage (2 years available)
4. Potential for improvement
5. Long-term perspective (NEET preparation)

**Tone:**
- Encouraging and supportive
- Foundation-focused
- Long-term perspective
- Age-appropriate (16-17 years)
- Forward-looking
- NEET-specific (Biology/Chemistry/Physics, 720 marks)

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
        { label: 'Time Available', value: `${context.timeContext.monthsUntilNEET} months`, icon: '⏰' },
        { label: 'Success Probability', value: `${roadmap.successProbability}%`, icon: '🎯' }
      ],
      callout: context.timeContext.advantage === 'high'
        ? { type: 'success' as const, text: 'You have 2 years - use this time wisely to build a strong foundation for NEET.' }
        : { type: 'info' as const, text: 'Focus on building a strong foundation - it\'s the base for NEET success.' },
      actionItems: [
        'Assess your 10th foundation strength (Biology, Chemistry, Physics)',
        'Evaluate your 11th progress',
        'Set realistic long-term goals for NEET',
        'Plan your 2-year journey to NEET'
      ]
    };
  } catch (error) {
    logger.error('[NEET 11th Stimulation] Slide 1 generation failed', { error });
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
  psychology: NEET11thPsychologyProfile,
  context: NEET11thContext,
  studyPattern: NEET11thStudyPattern,
  foundationPlan: NEET11thFoundationPlan,
  roadmap: NEET11thLongTermRoadmap,
  age: number
): Promise<NEETStimulationSlide> {
  const promptTemplate = `You are a foundation-building advisor for NEET 11th students.

STUDENT CONTEXT:
- Foundation Level: {{FOUNDATION_LEVEL}}
- Foundation Gaps: {{FOUNDATION_GAPS}}
- Foundation Hours: {{FOUNDATION_HOURS}}h/day
- Building Strategy: ${foundationPlan.tenthFoundation.buildingStrategy}
- Time Allocation: ${foundationPlan.tenthFoundation.timeAllocation}

YOUR TASK:
Write Slide 2 content: "Foundation Building Strategy"

**Cover:**
1. Why foundation matters for NEET (base for 11th learning, especially Biology)
2. Foundation building approach
3. How to integrate with 11th learning (NCERT-first)
4. Priority areas (Biology/Chemistry/Physics)
5. Time allocation

**Tone:**
- Educational and practical
- Foundation-focused
- Integration-aware
- NEET-specific (Biology priority, NCERT emphasis)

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
        'Identify foundation gaps (Biology, Chemistry, Physics)',
        'Allocate time for foundation building',
        'Integrate with 11th learning (NCERT-first)',
        ...studyPattern.foundationBuildingStrategy.methods.slice(0, 2)
      ]
    };
  } catch (error) {
    logger.error('[NEET 11th Stimulation] Slide 2 generation failed', { error });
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
  psychology: NEET11thPsychologyProfile,
  context: NEET11thContext,
  studyPattern: NEET11thStudyPattern,
  foundationPlan: NEET11thFoundationPlan,
  roadmap: NEET11thLongTermRoadmap,
  age: number
): Promise<NEETStimulationSlide> {
  const promptTemplate = `You are a study strategy advisor for NEET 11th students.

STUDENT CONTEXT:
- Learning Style: ${studyPattern.learningStyle.preferredApproach}
- Daily Hours: {{DAILY_HOURS}}h
- 11th Hours: {{ELEVENTH_HOURS}}h
- Foundation Hours: {{FOUNDATION_HOURS}}h
- 11th Progress: {{ELEVENTH_PROGRESS}}%
- Progress Pace: {{PROGRESS_PACE}}
- Subject Distribution: Biology 50%, Chemistry 25%, Physics 25%

YOUR TASK:
Write Slide 3 content: "11th Concept Mastery & Study Pattern"

**Cover:**
1. Learning style explanation
2. Daily study schedule breakdown
3. 11th concept clarity approach (NCERT-first, especially Biology)
4. Subject distribution (Biology-heavy for NEET)
5. Habit formation tips

**Tone:**
- Practical and actionable
- Concept-focused
- Habit-aware
- NEET-specific (Biology priority, NCERT mastery)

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
        'Focus on concept clarity over speed (NCERT-first)',
        'Form sustainable study habits',
        ...studyPattern.habitFormationTips.slice(0, 2)
      ]
    };
  } catch (error) {
    logger.error('[NEET 11th Stimulation] Slide 3 generation failed', { error });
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
  psychology: NEET11thPsychologyProfile,
  context: NEET11thContext,
  studyPattern: NEET11thStudyPattern,
  foundationPlan: NEET11thFoundationPlan,
  roadmap: NEET11thLongTermRoadmap,
  age: number
): Promise<NEETStimulationSlide> {
  const promptTemplate = `You are a long-term planning advisor for NEET 11th students.

ROADMAP:
- Total Timeline: {{MONTHS_UNTIL_NEET}} months (2 years)
- Current Foundation: {{FOUNDATION_STRENGTH}}/100
- Target Foundation: {{TARGET_FOUNDATION}}/100
- Current Readiness: {{OVERALL_READINESS}}/100
- Target Readiness: {{TARGET_READINESS}}/100
- Early Advantage Opportunity: {{EARLY_ADVANTAGE_OPPORTUNITY}}

YOUR TASK:
Write Slide 4 content: "Long-Term Roadmap (2-Year Timeline)"

**Cover:**
1. 2-year timeline overview (4 phases)
2. Phase-by-phase approach
3. Foundation building milestones
4. 11th completion goals
5. Early advantage opportunities (starting 12th early)

**Tone:**
- Strategic and long-term
- Phase-aware
- Milestone-focused
- NEET-specific (NEET preparation timeline)

Write 250-300 words. Return ONLY the content, no markdown, no JSON.`;

  const prompt = personalizePrompt(promptTemplate, signals, psychology, context, studyPattern, foundationPlan, roadmap, age);
  
  try {
    const response = await aiGateway.callAI({
      role: 'explanation',
      prompt,
      model_preference: 'openai',
      constraints: {
        required_tone: 'strategic, long-term, milestone-focused'
      }
    });
    
    const content = response.success ? response.content : null;
    
    const phaseSummary = roadmap.phases.map(p => `${p.phase} (${p.timeframe})`).join(', ');
    
    return {
      slideNumber: 4,
      heading: 'Long-Term Roadmap (2-Year Timeline)',
      subheading: `4 phases over ${context.timeContext.monthsUntilNEET} months`,
      content: content || `Your 2-year NEET preparation journey is divided into 4 phases: ${phaseSummary}. Each phase builds on the previous one, ensuring a strong foundation and systematic progress toward NEET success.`,
      stats: [
        { label: 'Timeline', value: `${context.timeContext.monthsUntilNEET} months`, icon: '📅' },
        { label: 'Phases', value: '4', icon: '📊' },
        { label: 'Target Readiness', value: `${roadmap.targetState.neetReadiness}/100`, icon: '🎯' },
        { label: 'Success Probability', value: `${roadmap.successProbability}%`, icon: '✅' }
      ],
      callout: context.earlyAdvantageContext.advancementOpportunity === 'high'
        ? { type: 'success' as const, text: 'High early advantage opportunity - plan to start 12th early after completing 11th.' }
        : { type: 'info' as const, text: 'Focus on completing 11th thoroughly first, then plan advancement.' },
      actionItems: [
        'Understand the 4-phase roadmap',
        'Set milestones for each phase',
        'Plan early advantage strategies',
        'Track progress regularly'
      ]
    };
  } catch (error) {
    logger.error('[NEET 11th Stimulation] Slide 4 generation failed', { error });
    return {
      slideNumber: 4,
      heading: 'Long-Term Roadmap (2-Year Timeline)',
      content: roadmap.keyInsights.join(' '),
      actionItems: roadmap.supportStrategies.slice(0, 4)
    };
  }
}

/**
 * Generate Slide 5: Action Items & Discipline
 */
async function generateSlide5(
  signals: FinalSignals,
  psychology: NEET11thPsychologyProfile,
  context: NEET11thContext,
  studyPattern: NEET11thStudyPattern,
  foundationPlan: NEET11thFoundationPlan,
  roadmap: NEET11thLongTermRoadmap,
  age: number
): Promise<NEETStimulationSlide> {
  const promptTemplate = `You are a discipline and habit-building advisor for NEET 11th students.

STUDENT CONTEXT:
- Dedication Consistency: {{DEDICATION_CONSISTENCY}}
- Motivation Level: {{MOTIVATION_LEVEL}}
- Success Probability: {{SUCCESS_PROBABILITY}}%
- Quick Wins: {{QUICK_WINS}}

YOUR TASK:
Write Slide 5 content: "Action Items & Discipline"

**Cover:**
1. Immediate action items (what to start today)
2. Habit formation strategies (building daily routine)
3. Discipline building techniques (maintaining consistency over 2 years)
4. Long-term motivation maintenance (keeping enthusiasm high)
5. Support strategies (seeking help when needed)

**Tone:**
- Actionable and practical
- Discipline-focused
- Habit-aware
- Long-term perspective
- Age-appropriate (16-17 years)

Write 250-300 words. Return ONLY the content, no markdown, no JSON.`;

  const prompt = personalizePrompt(promptTemplate, signals, psychology, context, studyPattern, foundationPlan, roadmap, age);
  
  try {
    const response = await aiGateway.callAI({
      role: 'explanation',
      prompt,
      model_preference: 'openai',
      constraints: {
        required_tone: 'actionable, discipline-focused, habit-aware'
      }
    });
    
    const content = response.success ? response.content : null;
    
    // Combine immediate actions
    const immediateActions = [
      'Start foundation revision today',
      'Set up daily study schedule',
      'Begin with quick wins: ' + foundationPlan.quickWins.slice(0, 2).map(q => q.area).join(', ')
    ];
    
    return {
      slideNumber: 5,
      heading: 'Action Items & Discipline',
      subheading: 'Start today, build habits, maintain consistency',
      content: content || psychology.encouragementMessage,
      stats: [
        { label: 'Daily Hours', value: `${studyPattern.studySchedule.hoursPerDay}h`, icon: '⏰' },
        { label: 'Consistency', value: psychology.dedicationAssessment.consistency, icon: '📊' },
        { label: 'Motivation', value: psychology.motivationProfile.level, icon: '🔥' },
        { label: 'Success Probability', value: `${roadmap.successProbability}%`, icon: '🎯' }
      ],
      callout: psychology.dedicationAssessment.consistency === 'low'
        ? { type: 'warning' as const, text: 'Building daily study habits is critical - start small and be consistent.' }
        : { type: 'success' as const, text: 'Maintain your consistent study habits - they are key to NEET success.' },
      actionItems: [
        ...immediateActions,
        ...studyPattern.habitFormationTips.slice(0, 2),
        ...roadmap.supportStrategies.slice(0, 2)
      ]
    };
  } catch (error) {
    logger.error('[NEET 11th Stimulation] Slide 5 generation failed', { error });
    return {
      slideNumber: 5,
      heading: 'Action Items & Discipline',
      content: psychology.encouragementMessage,
      actionItems: studyPattern.habitFormationTips.slice(0, 6)
    };
  }
}

/**
 * Main function: Generate NEET 11th stimulation path
 */
export async function generateNEET11thStimulationPath(
  finalSignals: FinalSignals,
  psychology: NEET11thPsychologyProfile,
  context: NEET11thContext,
  studyPattern: NEET11thStudyPattern,
  foundationPlan: NEET11thFoundationPlan,
  roadmap: NEET11thLongTermRoadmap,
  age: number = 17
): Promise<NEET11thStimulationPath> {
  // Select path
  const pathId = selectNEET11thStimulationPath(psychology, context);
  
  // Generate all 5 slides
  const slides = await Promise.all([
    generateSlide1(finalSignals, psychology, context, studyPattern, foundationPlan, roadmap, age),
    generateSlide2(finalSignals, psychology, context, studyPattern, foundationPlan, roadmap, age),
    generateSlide3(finalSignals, psychology, context, studyPattern, foundationPlan, roadmap, age),
    generateSlide4(finalSignals, psychology, context, studyPattern, foundationPlan, roadmap, age),
    generateSlide5(finalSignals, psychology, context, studyPattern, foundationPlan, roadmap, age)
  ]);
  
  // Determine path metadata
  const pathConfig = {
    'foundation_building_primary': { title: 'Foundation-First Path', icon: '🏗️', gradient: 'from-blue-500 to-indigo-600' },
    'motivation_habit_formation': { title: 'Habit Formation Path', icon: '🔥', gradient: 'from-orange-500 to-red-600' },
    'early_advantage_focused': { title: 'Early Advantage Path', icon: '⚡', gradient: 'from-purple-500 to-pink-600' },
    'foundation_progress_balanced': { title: 'Balanced Progress Path', icon: '📊', gradient: 'from-green-500 to-teal-600' }
  }[pathId] || { title: 'Foundation-First Path', icon: '🏗️', gradient: 'from-blue-500 to-indigo-600' };
  
  return {
    pathId,
    title: pathConfig.title,
    icon: pathConfig.icon,
    gradient: pathConfig.gradient,
    slides,
    metadata: {
      generated_at: new Date().toISOString(),
      ai_model_used: 'openai',
      psychology_profile: `${psychology.motivationProfile.type}_${psychology.motivationProfile.level}`
    }
  };
}


