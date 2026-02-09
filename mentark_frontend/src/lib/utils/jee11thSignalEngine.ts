/**
 * JEE 11TH STUDENTS SIGNAL AGGREGATION ENGINE
 * 
 * Foundation-building signal mapping specifically for Class 11 JEE students.
 * Focuses on 10th foundation, critical thinking, psychology/dedication,
 * subject understanding (Math/Physics/Chemistry), smart study strategies, and early advantage potential.
 */

import { FinalSignals, SignalBands, TagExtraction, UserContext } from '../types/signals';

// NOTE: jee-11th-diagnostic-questions data file is planned for future implementation
// Temporary Question interface until the data file is created
interface Question {
  id: string;
  question: string;
  type: string;
  options?: Array<{ label: string; value: string; tags?: string[] }>;
  tags?: string[];
};

/**
 * JEE 11th-specific signal bands
 */
export interface Class11thJEESignalBands extends SignalBands {
  // Foundation signals (10th base)
  tenthFoundationStrength: number; // 0-100: Overall 10th foundation
  tenthMathRetention: number; // 0-100: 10th Math retention
  tenthPhysicsRetention: number; // 0-100: 10th Physics retention
  tenthChemistryRetention: number; // 0-100: 10th Chemistry retention
  earlyPreparationLevel: number; // 0-100: How early they started
  
  // Critical thinking signals
  criticalThinkingAbility: number; // 0-100: Problem-solving and analysis
  multiConceptIntegration: number; // 0-100: Connecting multiple concepts
  analyticalSkill: number; // 0-100: Breaking down complex problems
  conceptualClarity: number; // 0-100: Understanding depth
  questionAnalysisSpeed: number; // 0-100: Quick problem identification
  
  // Psychology & dedication signals
  seriousnessLevel: number; // 0-100: How serious about JEE
  dedicationLevel: number; // 0-100: Daily study consistency
  motivationType: number; // 0-100: Intrinsic vs extrinsic (higher = intrinsic)
  resilienceLevel: number; // 0-100: Handling setbacks
  competitiveness: number; // 0-100: Desire to get ahead
  
  // Subject understanding signals (11th) - JEE subjects
  eleventhMathProgress: number; // 0-100: 11th Math completion
  eleventhMathClarity: number; // 0-100: 11th Math understanding
  eleventhPhysicsProgress: number; // 0-100: 11th Physics completion
  eleventhPhysicsClarity: number; // 0-100: 11th Physics understanding
  eleventhChemistryProgress: number; // 0-100: 11th Chemistry completion
  eleventhChemistryClarity: number; // 0-100: 11th Chemistry understanding
  overallEleventhConfidence: number; // 0-100: Overall 11th confidence
  
  // Smart study signals
  studyStrategyQuality: number; // 0-100: How smart their study approach is
  chapterPrioritization: number; // 0-100: Strategic chapter selection
  revisionStrategy: number; // 0-100: Revision effectiveness
  learningMethod: number; // 0-100: Conceptual vs memorization
  timeEfficiency: number; // 0-100: Efficient use of study time
  
  // Early advantage signals
  advancementDesire: number; // 0-100: Want to get ahead
  earlyPreparationStatus: number; // 0-100: Already started beyond 11th
  advancementStrategy: number; // 0-100: Plan to get ahead
  earlyPrepAttitude: number; // 0-100: Positive about early prep
  ambitiousGoal: number; // 0-100: High goals for 11th
}

/**
 * Extract tags from JEE 11th student responses
 */
export function extractJEE11thTags(
  responses: Record<string, string | string[]>,
  questions: Question[]
): TagExtraction[] {
  const allTags: string[] = [];
  const tagToQuestions: Record<string, string[]> = {};

  for (const [questionId, selectedValue] of Object.entries(responses)) {
    const question = questions.find(q => q.id === questionId);
    if (!question || !question.options) continue;

    // Handle both single and multi-select responses
    const selectedValues = Array.isArray(selectedValue) ? selectedValue : [selectedValue];
    
    for (const value of selectedValues) {
      const selectedOption = question.options.find(opt => opt.value === value);
      if (!selectedOption || !selectedOption.tags) continue;

      for (const tag of selectedOption.tags) {
        allTags.push(tag);
        
        if (!tagToQuestions[tag]) {
          tagToQuestions[tag] = [];
        }
        if (!tagToQuestions[tag].includes(questionId)) {
          tagToQuestions[tag].push(questionId);
        }
      }
    }
  }

  // Count tag occurrences
  const tagCounts: Record<string, number> = {};
  for (const tag of allTags) {
    tagCounts[tag] = (tagCounts[tag] || 0) + 1;
  }

  // Build tag extractions
  const extractions: TagExtraction[] = [];
  for (const [tag, count] of Object.entries(tagCounts)) {
    extractions.push({
      tag,
      count,
      sourceQuestionIds: tagToQuestions[tag] || []
    });
  }

  return extractions;
}

/**
 * Calculate 10th foundation strength
 */
function calculateTenthFoundation(tagExtractions: TagExtraction[]): number {
  let score = 50;
  
  const positiveTags = [
    'strong_10th_foundation', 'excellent_base', 'good_10th_foundation', 'solid_base',
    'strong_math_10th', 'strong_physics_10th', 'strong_chemistry_10th',
    'good_retention', 'good_understanding', 'excellent_physics_base'
  ];
  
  const negativeTags = [
    'weak_10th_foundation', 'poor_base', 'very_weak_math_10th', 'very_weak_physics_10th',
    'very_weak_chemistry_10th', 'poor_retention', 'poor_understanding', 'poor_physics_base'
  ];
  
  for (const extraction of tagExtractions) {
    if (positiveTags.includes(extraction.tag)) {
      score += 8 * extraction.count;
    }
    if (negativeTags.includes(extraction.tag)) {
      score -= 8 * extraction.count;
    }
  }
  
  return Math.max(0, Math.min(100, score));
}

/**
 * Calculate critical thinking ability
 */
function calculateCriticalThinking(tagExtractions: TagExtraction[]): number {
  let score = 50;
  
  const positiveTags = [
    'strong_critical_thinking', 'logical_thinker', 'strong_multi_concept',
    'excellent_integration', 'strong_analytical_skill', 'systematic_thinker',
    'strong_conceptual_clarity', 'deep_understanding', 'strong_question_analysis',
    'quick_thinker', 'strong_problem_solving', 'enjoys_challenge'
  ];
  
  const negativeTags = [
    'weak_critical_thinking', 'poor_problem_solving', 'very_weak_critical_thinking',
    'weak_multi_concept', 'poor_integration', 'weak_analytical_skill',
    'very_weak_conceptual_clarity', 'very_poor_understanding', 'very_weak_question_analysis',
    'very_slow_thinker', 'very_weak_problem_solving', 'very_low_persistence'
  ];
  
  for (const extraction of tagExtractions) {
    if (positiveTags.includes(extraction.tag)) {
      score += 7 * extraction.count;
    }
    if (negativeTags.includes(extraction.tag)) {
      score -= 7 * extraction.count;
    }
  }
  
  return Math.max(0, Math.min(100, score));
}

/**
 * Calculate seriousness and dedication
 */
function calculateSeriousnessDedication(tagExtractions: TagExtraction[]): number {
  let score = 50;
  
  const positiveTags = [
    'very_high_seriousness', 'top_priority', 'high_seriousness', 'high_priority',
    'very_high_dedication', 'daily_consistency', 'high_dedication', 'regular_consistency',
    'intrinsic_motivation', 'goal_oriented', 'resilient', 'growth_mindset',
    'high_competitiveness', 'ambitious', 'very_high_priority', 'focused'
  ];
  
  const negativeTags = [
    'low_seriousness', 'low_priority', 'very_low_seriousness',
    'low_dedication', 'very_irregular_consistency', 'very_low_dedication',
    'low_motivation', 'uncertain', 'very_low_resilience', 'defeatist_mindset',
    'very_low_competitiveness', 'low_ambition', 'low_priority', 'very_distracted'
  ];
  
  for (const extraction of tagExtractions) {
    if (positiveTags.includes(extraction.tag)) {
      score += 8 * extraction.count;
    }
    if (negativeTags.includes(extraction.tag)) {
      score -= 8 * extraction.count;
    }
  }
  
  return Math.max(0, Math.min(100, score));
}

/**
 * Calculate 11th subject understanding (Math/Physics/Chemistry)
 */
function calculateEleventhUnderstanding(tagExtractions: TagExtraction[]): number {
  let score = 50;
  
  const positiveTags = [
    'high_math_progress', 'ahead_math', 'strong_math_understanding', 'deep_math',
    'high_physics_progress', 'ahead_physics', 'strong_physics_numericals', 'enjoys_physics',
    'high_chemistry_progress', 'ahead_chemistry', 'strong_chemistry_understanding', 'deep_chemistry',
    'high_confidence_11th', 'on_track'
  ];
  
  const negativeTags = [
    'very_low_math_progress', 'significantly_behind_math', 'very_weak_math_understanding',
    'very_low_physics_progress', 'significantly_behind_physics', 'very_weak_physics_numericals',
    'very_low_chemistry_progress', 'significantly_behind_chemistry', 'very_weak_chemistry_understanding',
    'very_low_confidence_11th', 'very_behind'
  ];
  
  for (const extraction of tagExtractions) {
    if (positiveTags.includes(extraction.tag)) {
      score += 6 * extraction.count;
    }
    if (negativeTags.includes(extraction.tag)) {
      score -= 6 * extraction.count;
    }
  }
  
  return Math.max(0, Math.min(100, score));
}

/**
 * Calculate smart study strategy
 */
function calculateSmartStudy(tagExtractions: TagExtraction[]): number {
  let score = 50;
  
  const positiveTags = [
    'smart_study', 'strategic_learner', 'strategic_prioritization', 'efficiency_focused',
    'good_revision_strategy', 'consistent_revision', 'smart_learning', 'conceptual_approach',
    'high_time_efficiency', 'excellent_planning'
  ];
  
  const negativeTags = [
    'poor_smart_study', 'random_learner', 'no_prioritization', 'poor_strategy',
    'very_poor_revision_strategy', 'no_revision', 'very_poor_smart_learning', 'no_method',
    'very_low_time_efficiency', 'very_poor_planning'
  ];
  
  for (const extraction of tagExtractions) {
    if (positiveTags.includes(extraction.tag)) {
      score += 9 * extraction.count;
    }
    if (negativeTags.includes(extraction.tag)) {
      score -= 9 * extraction.count;
    }
  }
  
  return Math.max(0, Math.min(100, score));
}

/**
 * Calculate early advantage potential
 */
function calculateEarlyAdvantage(tagExtractions: TagExtraction[]): number {
  let score = 50;
  
  const positiveTags = [
    'high_advancement_desire', 'ambitious', 'very_early_preparation', 'highly_advanced',
    'strategic_advancement', 'early_completion', 'high_early_prep_attitude', 'advantage_seeker',
    'very_ambitious_goal', 'highly_advanced'
  ];
  
  const negativeTags = [
    'very_low_advancement_desire', 'low_ambition', 'late_preparation', 'behind',
    'no_advancement_plan', 'unplanned', 'very_low_early_prep_attitude', 'late_starter',
    'low_goal', 'minimal'
  ];
  
  for (const extraction of tagExtractions) {
    if (positiveTags.includes(extraction.tag)) {
      score += 10 * extraction.count;
    }
    if (negativeTags.includes(extraction.tag)) {
      score -= 10 * extraction.count;
    }
  }
  
  return Math.max(0, Math.min(100, score));
}

/**
 * Aggregate signals for JEE 11th students
 */
export function aggregateJEE11thSignals(
  responses: Record<string, string>,
  questions: Question[],
  context: UserContext
): FinalSignals {
  // Extract tags
  const tagExtractions = extractJEE11thTags(responses, questions);
  
  // Calculate JEE 11th-specific signals
  const tenthFoundationStrength = calculateTenthFoundation(tagExtractions);
  const criticalThinkingAbility = calculateCriticalThinking(tagExtractions);
  const seriousnessDedication = calculateSeriousnessDedication(tagExtractions);
  const eleventhUnderstanding = calculateEleventhUnderstanding(tagExtractions);
  const smartStudy = calculateSmartStudy(tagExtractions);
  const earlyAdvantage = calculateEarlyAdvantage(tagExtractions);
  
  // Calculate standard signal bands (map to standard format)
  const standardBands: SignalBands = {
    academic: Math.round((tenthFoundationStrength + eleventhUnderstanding) / 2),
    cognitive: Math.round((criticalThinkingAbility + smartStudy) / 2),
    mindset: Math.round(seriousnessDedication),
    habits: Math.round(smartStudy),
    rank: Math.round((eleventhUnderstanding + earlyAdvantage) / 2),
  };
  
  // Build JEE 11th-specific signal bands
  const class11thJEEBands: Class11thJEESignalBands = {
    ...standardBands,
    tenthFoundationStrength,
    tenthMathRetention: tenthFoundationStrength,
    tenthPhysicsRetention: tenthFoundationStrength,
    tenthChemistryRetention: tenthFoundationStrength,
    earlyPreparationLevel: earlyAdvantage,
    criticalThinkingAbility,
    multiConceptIntegration: criticalThinkingAbility,
    analyticalSkill: criticalThinkingAbility,
    conceptualClarity: criticalThinkingAbility,
    questionAnalysisSpeed: criticalThinkingAbility,
    seriousnessLevel: seriousnessDedication,
    dedicationLevel: seriousnessDedication,
    motivationType: seriousnessDedication,
    resilienceLevel: seriousnessDedication,
    competitiveness: seriousnessDedication,
    eleventhMathProgress: eleventhUnderstanding,
    eleventhMathClarity: eleventhUnderstanding,
    eleventhPhysicsProgress: eleventhUnderstanding,
    eleventhPhysicsClarity: eleventhUnderstanding,
    eleventhChemistryProgress: eleventhUnderstanding,
    eleventhChemistryClarity: eleventhUnderstanding,
    overallEleventhConfidence: eleventhUnderstanding,
    studyStrategyQuality: smartStudy,
    chapterPrioritization: smartStudy,
    revisionStrategy: smartStudy,
    learningMethod: smartStudy,
    timeEfficiency: smartStudy,
    advancementDesire: earlyAdvantage,
    earlyPreparationStatus: earlyAdvantage,
    advancementStrategy: earlyAdvantage,
    earlyPrepAttitude: earlyAdvantage,
    ambitiousGoal: earlyAdvantage,
  };
  
  return {
    signalBands: class11thJEEBands as any,
    tagExtractions,
    userContext: context,
    calculationDetails: {
      version: '1.0',
      tagWeightsUsed: {} as Record<string, number>,
      formula: 'jee_11th_students_specific',
      normalization: 'standard',
    },
    conflictFlags: {
      hasConflicts: false,
      conflicts: [],
    },
  };
}

