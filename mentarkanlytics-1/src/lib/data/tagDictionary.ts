/**
 * MENTARK DIAGNOSTICS - TAG DICTIONARY
 * 
 * This is the MASTER tag list. All tags used in questions MUST exist here.
 * 
 * Rules:
 * - All tags must be lowercase, snake_case
 * - Tags must be meaningful (not "option_a", "option_b")
 * - Each tag must have a clear definition
 * - Tags are categorized by their primary impact area
 */

export type TagCategory = 'academic' | 'cognitive' | 'mindset' | 'habits' | 'rank';

export interface TagDefinition {
  tag: string;              // lowercase, snake_case
  category: TagCategory;
  description: string;
  positiveImpact: boolean;  // true = increases score, false = decreases
  defaultWeight: number;    // -10 to +10 (impact on relevant score buckets)
  affectedModules: string[]; // which score buckets this affects: 'academic', 'cognitive', 'mindset', 'habits', 'rank'
}

/**
 * TAG DICTIONARY
 * 
 * All tags that can be used in question options.
 * This is the single source of truth for tag definitions.
 */
export const TAG_DICTIONARY: Record<string, TagDefinition> = {
  // =====================================================
  // ACADEMIC TAGS
  // =====================================================
  
  // Subject Strengths
  'strong_math': {
    tag: 'strong_math',
    category: 'academic',
    description: 'Strong mathematics skills and confidence',
    positiveImpact: true,
    defaultWeight: +8,
    affectedModules: ['academic']
  },
  'weak_math': {
    tag: 'weak_math',
    category: 'academic',
    description: 'Weak mathematics skills or lack of confidence',
    positiveImpact: false,
    defaultWeight: -8,
    affectedModules: ['academic']
  },
  'strong_physics': {
    tag: 'strong_physics',
    category: 'academic',
    description: 'Strong physics understanding and problem-solving',
    positiveImpact: true,
    defaultWeight: +8,
    affectedModules: ['academic']
  },
  'weak_physics': {
    tag: 'weak_physics',
    category: 'academic',
    description: 'Weak physics understanding or problem-solving',
    positiveImpact: false,
    defaultWeight: -8,
    affectedModules: ['academic']
  },
  'strong_chemistry': {
    tag: 'strong_chemistry',
    category: 'academic',
    description: 'Strong chemistry knowledge across all branches',
    positiveImpact: true,
    defaultWeight: +8,
    affectedModules: ['academic']
  },
  'weak_chemistry': {
    tag: 'weak_chemistry',
    category: 'academic',
    description: 'Weak chemistry knowledge or understanding',
    positiveImpact: false,
    defaultWeight: -8,
    affectedModules: ['academic']
  },
  'strong_biology': {
    tag: 'strong_biology',
    category: 'academic',
    description: 'Strong biology knowledge and retention',
    positiveImpact: true,
    defaultWeight: +8,
    affectedModules: ['academic']
  },
  'weak_biology': {
    tag: 'weak_biology',
    category: 'academic',
    description: 'Weak biology knowledge or retention',
    positiveImpact: false,
    defaultWeight: -8,
    affectedModules: ['academic']
  },
  
  // Subject-Specific Tags
  'strong_organic_chemistry': {
    tag: 'strong_organic_chemistry',
    category: 'academic',
    description: 'Strong organic chemistry understanding',
    positiveImpact: true,
    defaultWeight: +6,
    affectedModules: ['academic']
  },
  'weak_organic_chemistry': {
    tag: 'weak_organic_chemistry',
    category: 'academic',
    description: 'Weak organic chemistry understanding',
    positiveImpact: false,
    defaultWeight: -6,
    affectedModules: ['academic']
  },
  'strong_inorganic_chemistry': {
    tag: 'strong_inorganic_chemistry',
    category: 'academic',
    description: 'Strong inorganic chemistry knowledge',
    positiveImpact: true,
    defaultWeight: +6,
    affectedModules: ['academic']
  },
  'weak_inorganic_chemistry': {
    tag: 'weak_inorganic_chemistry',
    category: 'academic',
    description: 'Weak inorganic chemistry knowledge',
    positiveImpact: false,
    defaultWeight: -6,
    affectedModules: ['academic']
  },
  'strong_physical_chemistry': {
    tag: 'strong_physical_chemistry',
    category: 'academic',
    description: 'Strong physical chemistry understanding',
    positiveImpact: true,
    defaultWeight: +6,
    affectedModules: ['academic']
  },
  'weak_physical_chemistry': {
    tag: 'weak_physical_chemistry',
    category: 'academic',
    description: 'Weak physical chemistry understanding',
    positiveImpact: false,
    defaultWeight: -6,
    affectedModules: ['academic']
  },
  
  // Concept Clarity
  'concept_clear': {
    tag: 'concept_clear',
    category: 'academic',
    description: 'Clear understanding of concepts',
    positiveImpact: true,
    defaultWeight: +6,
    affectedModules: ['academic']
  },
  'concept_weak': {
    tag: 'concept_weak',
    category: 'academic',
    description: 'Weak or unclear concept understanding',
    positiveImpact: false,
    defaultWeight: -6,
    affectedModules: ['academic']
  },
  
  // Error Patterns
  'calculation_error': {
    tag: 'calculation_error',
    category: 'academic',
    description: 'Prone to calculation errors',
    positiveImpact: false,
    defaultWeight: -5,
    affectedModules: ['academic']
  },
  'memory_slip': {
    tag: 'memory_slip',
    category: 'academic',
    description: 'Tendency to forget formulas or facts',
    positiveImpact: false,
    defaultWeight: -4,
    affectedModules: ['academic', 'cognitive']
  },
  'time_pressure_issue': {
    tag: 'time_pressure_issue',
    category: 'academic',
    description: 'Struggles with time management under pressure',
    positiveImpact: false,
    defaultWeight: -5,
    affectedModules: ['academic', 'mindset']
  },
  
  // Retention
  'good_retention': {
    tag: 'good_retention',
    category: 'academic',
    description: 'Good retention of learned material',
    positiveImpact: true,
    defaultWeight: +5,
    affectedModules: ['academic', 'habits']
  },
  'poor_retention': {
    tag: 'poor_retention',
    category: 'academic',
    description: 'Poor retention of learned material',
    positiveImpact: false,
    defaultWeight: -5,
    affectedModules: ['academic', 'habits']
  },
  'retention_11th_strong': {
    tag: 'retention_11th_strong',
    category: 'academic',
    description: 'Strong retention of 11th grade concepts',
    positiveImpact: true,
    defaultWeight: +4,
    affectedModules: ['academic']
  },
  'retention_11th_weak': {
    tag: 'retention_11th_weak',
    category: 'academic',
    description: 'Weak retention of 11th grade concepts',
    positiveImpact: false,
    defaultWeight: -4,
    affectedModules: ['academic']
  },
  'retention_12th_strong': {
    tag: 'retention_12th_strong',
    category: 'academic',
    description: 'Strong control over 12th grade syllabus',
    positiveImpact: true,
    defaultWeight: +4,
    affectedModules: ['academic']
  },
  'retention_12th_weak': {
    tag: 'retention_12th_weak',
    category: 'academic',
    description: 'Weak control over 12th grade syllabus',
    positiveImpact: false,
    defaultWeight: -4,
    affectedModules: ['academic']
  },
  
  // Speed & Accuracy
  'fast_problem_solving': {
    tag: 'fast_problem_solving',
    category: 'academic',
    description: 'Fast problem-solving speed',
    positiveImpact: true,
    defaultWeight: +4,
    affectedModules: ['academic', 'cognitive']
  },
  'slow_problem_solving': {
    tag: 'slow_problem_solving',
    category: 'academic',
    description: 'Slow problem-solving speed',
    positiveImpact: false,
    defaultWeight: -4,
    affectedModules: ['academic', 'cognitive']
  },
  'high_accuracy': {
    tag: 'high_accuracy',
    category: 'academic',
    description: 'High accuracy in problem-solving',
    positiveImpact: true,
    defaultWeight: +5,
    affectedModules: ['academic', 'rank']
  },
  'low_accuracy': {
    tag: 'low_accuracy',
    category: 'academic',
    description: 'Low accuracy in problem-solving',
    positiveImpact: false,
    defaultWeight: -5,
    affectedModules: ['academic', 'rank']
  },
  
  // Multi-Concept & Application
  'strong_multi_concept': {
    tag: 'strong_multi_concept',
    category: 'academic',
    description: 'Strong at multi-concept integration problems',
    positiveImpact: true,
    defaultWeight: +5,
    affectedModules: ['academic', 'cognitive']
  },
  'weak_multi_concept': {
    tag: 'weak_multi_concept',
    category: 'academic',
    description: 'Weak at multi-concept integration problems',
    positiveImpact: false,
    defaultWeight: -5,
    affectedModules: ['academic', 'cognitive']
  },
  'strong_application': {
    tag: 'strong_application',
    category: 'academic',
    description: 'Strong at applying concepts to real problems',
    positiveImpact: true,
    defaultWeight: +5,
    affectedModules: ['academic', 'cognitive']
  },
  'weak_application': {
    tag: 'weak_application',
    category: 'academic',
    description: 'Weak at applying concepts to real problems',
    positiveImpact: false,
    defaultWeight: -5,
    affectedModules: ['academic', 'cognitive']
  },
  
  // Guessing
  'low_guessing': {
    tag: 'low_guessing',
    category: 'academic',
    description: 'Rarely guesses, high confidence in answers',
    positiveImpact: true,
    defaultWeight: +3,
    affectedModules: ['academic', 'rank']
  },
  'high_guessing': {
    tag: 'high_guessing',
    category: 'academic',
    description: 'Frequently guesses, low confidence',
    positiveImpact: false,
    defaultWeight: -3,
    affectedModules: ['academic', 'rank']
  },
  
  // =====================================================
  // COGNITIVE TAGS
  // =====================================================
  
  'logical_thinker': {
    tag: 'logical_thinker',
    category: 'cognitive',
    description: 'Strong logical reasoning abilities',
    positiveImpact: true,
    defaultWeight: +7,
    affectedModules: ['cognitive', 'academic']
  },
  'memory_based': {
    tag: 'memory_based',
    category: 'cognitive',
    description: 'Relies heavily on memory for problem-solving',
    positiveImpact: false,
    defaultWeight: -3,
    affectedModules: ['cognitive']
  },
  'visual_learner': {
    tag: 'visual_learner',
    category: 'cognitive',
    description: 'Learns best through visual methods',
    positiveImpact: true,
    defaultWeight: +4,
    affectedModules: ['cognitive']
  },
  'pattern_recognizer': {
    tag: 'pattern_recognizer',
    category: 'cognitive',
    description: 'Strong pattern recognition skills',
    positiveImpact: true,
    defaultWeight: +6,
    affectedModules: ['cognitive', 'academic']
  },
  'weak_pattern_recognition': {
    tag: 'weak_pattern_recognition',
    category: 'cognitive',
    description: 'Weak pattern recognition skills',
    positiveImpact: false,
    defaultWeight: -6,
    affectedModules: ['cognitive', 'academic']
  },
  'slow_processor': {
    tag: 'slow_processor',
    category: 'cognitive',
    description: 'Slow information processing speed',
    positiveImpact: false,
    defaultWeight: -5,
    affectedModules: ['cognitive', 'academic']
  },
  'fast_recaller': {
    tag: 'fast_recaller',
    category: 'cognitive',
    description: 'Fast recall of information',
    positiveImpact: true,
    defaultWeight: +5,
    affectedModules: ['cognitive', 'academic']
  },
  'analytical_approach': {
    tag: 'analytical_approach',
    category: 'cognitive',
    description: 'Uses analytical approach to break down problems',
    positiveImpact: true,
    defaultWeight: +6,
    affectedModules: ['cognitive', 'academic']
  },
  'iterative_solver': {
    tag: 'iterative_solver',
    category: 'cognitive',
    description: 'Uses trial-and-error iterative approach',
    positiveImpact: false,
    defaultWeight: -2,
    affectedModules: ['cognitive']
  },
  'strong_visualization': {
    tag: 'strong_visualization',
    category: 'cognitive',
    description: 'Strong spatial visualization abilities',
    positiveImpact: true,
    defaultWeight: +5,
    affectedModules: ['cognitive', 'academic']
  },
  'weak_visualization': {
    tag: 'weak_visualization',
    category: 'cognitive',
    description: 'Weak spatial visualization abilities',
    positiveImpact: false,
    defaultWeight: -5,
    affectedModules: ['cognitive', 'academic']
  },
  'strong_multi_step_reasoning': {
    tag: 'strong_multi_step_reasoning',
    category: 'cognitive',
    description: 'Strong at multi-step logical reasoning',
    positiveImpact: true,
    defaultWeight: +6,
    affectedModules: ['cognitive', 'academic']
  },
  'weak_multi_step_reasoning': {
    tag: 'weak_multi_step_reasoning',
    category: 'cognitive',
    description: 'Weak at multi-step logical reasoning',
    positiveImpact: false,
    defaultWeight: -6,
    affectedModules: ['cognitive', 'academic']
  },
  'high_first_instinct_accuracy': {
    tag: 'high_first_instinct_accuracy',
    category: 'cognitive',
    description: 'High accuracy with first instinct answers',
    positiveImpact: true,
    defaultWeight: +4,
    affectedModules: ['cognitive', 'rank']
  },
  'low_first_instinct_accuracy': {
    tag: 'low_first_instinct_accuracy',
    category: 'cognitive',
    description: 'Low accuracy with first instinct answers',
    positiveImpact: false,
    defaultWeight: -4,
    affectedModules: ['cognitive', 'rank']
  },
  'strong_under_pressure': {
    tag: 'strong_under_pressure',
    category: 'cognitive',
    description: 'Performs well under time pressure',
    positiveImpact: true,
    defaultWeight: +5,
    affectedModules: ['cognitive', 'mindset']
  },
  'weak_under_pressure': {
    tag: 'weak_under_pressure',
    category: 'cognitive',
    description: 'Performs poorly under time pressure',
    positiveImpact: false,
    defaultWeight: -5,
    affectedModules: ['cognitive', 'mindset']
  },
  
  // =====================================================
  // MINDSET TAGS
  // =====================================================
  
  'low_stress': {
    tag: 'low_stress',
    category: 'mindset',
    description: 'Low stress levels during exams',
    positiveImpact: true,
    defaultWeight: +6,
    affectedModules: ['mindset', 'rank']
  },
  'high_stress': {
    tag: 'high_stress',
    category: 'mindset',
    description: 'High stress levels during exams',
    positiveImpact: false,
    defaultWeight: -6,
    affectedModules: ['mindset', 'rank']
  },
  'panic_prone': {
    tag: 'panic_prone',
    category: 'mindset',
    description: 'Prone to panic in difficult situations',
    positiveImpact: false,
    defaultWeight: -7,
    affectedModules: ['mindset', 'rank']
  },
  'emotionally_stable': {
    tag: 'emotionally_stable',
    category: 'mindset',
    description: 'Emotionally stable during exams',
    positiveImpact: true,
    defaultWeight: +6,
    affectedModules: ['mindset']
  },
  'confidence_fluctuating': {
    tag: 'confidence_fluctuating',
    category: 'mindset',
    description: 'Confidence fluctuates during exams',
    positiveImpact: false,
    defaultWeight: -4,
    affectedModules: ['mindset']
  },
  'resilient': {
    tag: 'resilient',
    category: 'mindset',
    description: 'Resilient, recovers quickly from mistakes',
    positiveImpact: true,
    defaultWeight: +7,
    affectedModules: ['mindset', 'rank']
  },
  'quick_recovery': {
    tag: 'quick_recovery',
    category: 'mindset',
    description: 'Quick recovery from mistakes',
    positiveImpact: true,
    defaultWeight: +5,
    affectedModules: ['mindset']
  },
  'slow_recovery': {
    tag: 'slow_recovery',
    category: 'mindset',
    description: 'Slow recovery from mistakes',
    positiveImpact: false,
    defaultWeight: -5,
    affectedModules: ['mindset']
  },
  'stable_confidence': {
    tag: 'stable_confidence',
    category: 'mindset',
    description: 'Stable confidence throughout exam',
    positiveImpact: true,
    defaultWeight: +5,
    affectedModules: ['mindset']
  },
  'high_anxiety': {
    tag: 'high_anxiety',
    category: 'mindset',
    description: 'High pre-exam anxiety',
    positiveImpact: false,
    defaultWeight: -5,
    affectedModules: ['mindset']
  },
  'low_anxiety': {
    tag: 'low_anxiety',
    category: 'mindset',
    description: 'Low pre-exam anxiety',
    positiveImpact: true,
    defaultWeight: +5,
    affectedModules: ['mindset']
  },
  'strong_stamina': {
    tag: 'strong_stamina',
    category: 'mindset',
    description: 'Strong emotional stamina during long exams',
    positiveImpact: true,
    defaultWeight: +5,
    affectedModules: ['mindset', 'rank']
  },
  'weak_stamina': {
    tag: 'weak_stamina',
    category: 'mindset',
    description: 'Weak emotional stamina during long exams',
    positiveImpact: false,
    defaultWeight: -5,
    affectedModules: ['mindset', 'rank']
  },
  
  // =====================================================
  // HABIT TAGS
  // =====================================================
  
  'high_consistency': {
    tag: 'high_consistency',
    category: 'habits',
    description: 'High consistency in study routine',
    positiveImpact: true,
    defaultWeight: +6,
    affectedModules: ['habits', 'rank']
  },
  'low_consistency': {
    tag: 'low_consistency',
    category: 'habits',
    description: 'Low consistency in study routine',
    positiveImpact: false,
    defaultWeight: -6,
    affectedModules: ['habits', 'rank']
  },
  'good_revision': {
    tag: 'good_revision',
    category: 'habits',
    description: 'Good revision frequency and quality',
    positiveImpact: true,
    defaultWeight: +5,
    affectedModules: ['habits', 'academic']
  },
  'poor_revision': {
    tag: 'poor_revision',
    category: 'habits',
    description: 'Poor revision frequency or quality',
    positiveImpact: false,
    defaultWeight: -5,
    affectedModules: ['habits', 'academic']
  },
  'high_distraction': {
    tag: 'high_distraction',
    category: 'habits',
    description: 'High distraction levels during study',
    positiveImpact: false,
    defaultWeight: -5,
    affectedModules: ['habits']
  },
  'good_focus': {
    tag: 'good_focus',
    category: 'habits',
    description: 'Good focus duration and quality',
    positiveImpact: true,
    defaultWeight: +5,
    affectedModules: ['habits']
  },
  'poor_focus': {
    tag: 'poor_focus',
    category: 'habits',
    description: 'Poor focus duration or quality',
    positiveImpact: false,
    defaultWeight: -5,
    affectedModules: ['habits']
  },
  'good_sleep': {
    tag: 'good_sleep',
    category: 'habits',
    description: 'Good sleep schedule and quality',
    positiveImpact: true,
    defaultWeight: +4,
    affectedModules: ['habits', 'mindset']
  },
  'poor_sleep': {
    tag: 'poor_sleep',
    category: 'habits',
    description: 'Poor sleep schedule or quality',
    positiveImpact: false,
    defaultWeight: -4,
    affectedModules: ['habits', 'mindset']
  },
  
  // =====================================================
  // RANK PREDICTOR TAGS
  // =====================================================
  
  'high_mock_score': {
    tag: 'high_mock_score',
    category: 'rank',
    description: 'High mock test scores',
    positiveImpact: true,
    defaultWeight: +8,
    affectedModules: ['rank']
  },
  'low_mock_score': {
    tag: 'low_mock_score',
    category: 'rank',
    description: 'Low mock test scores',
    positiveImpact: false,
    defaultWeight: -8,
    affectedModules: ['rank']
  },
  'stable_scores': {
    tag: 'stable_scores',
    category: 'rank',
    description: 'Stable scores across multiple tests',
    positiveImpact: true,
    defaultWeight: +5,
    affectedModules: ['rank']
  },
  'volatile_scores': {
    tag: 'volatile_scores',
    category: 'rank',
    description: 'Volatile scores across multiple tests',
    positiveImpact: false,
    defaultWeight: -5,
    affectedModules: ['rank']
  },
  'strategic_guessing': {
    tag: 'strategic_guessing',
    category: 'rank',
    description: 'Uses strategic guessing approach',
    positiveImpact: true,
    defaultWeight: +2,
    affectedModules: ['rank']
  },
  'improving_trend': {
    tag: 'improving_trend',
    category: 'rank',
    description: 'Showing improving trend in scores',
    positiveImpact: true,
    defaultWeight: +4,
    affectedModules: ['rank']
  },
  'declining_trend': {
    tag: 'declining_trend',
    category: 'rank',
    description: 'Showing declining trend in scores',
    positiveImpact: false,
    defaultWeight: -4,
    affectedModules: ['rank']
  },
};

/**
 * Get all tags in a category
 */
export function getTagsByCategory(category: TagCategory): TagDefinition[] {
  return Object.values(TAG_DICTIONARY).filter(tag => tag.category === category);
}

/**
 * Get all tags that affect a specific module
 */
export function getTagsByModule(module: string): TagDefinition[] {
  return Object.values(TAG_DICTIONARY).filter(tag => 
    tag.affectedModules.includes(module)
  );
}

/**
 * Validate if a tag exists in dictionary
 */
export function isValidTag(tag: string): boolean {
  return tag in TAG_DICTIONARY;
}

/**
 * Get tag definition
 */
export function getTagDefinition(tag: string): TagDefinition | undefined {
  return TAG_DICTIONARY[tag];
}

/**
 * Get all tag names
 */
export function getAllTagNames(): string[] {
  return Object.keys(TAG_DICTIONARY);
}

