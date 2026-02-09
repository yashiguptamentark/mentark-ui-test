/**
 * MENTARK — JEE POSSIBILITY LAYER (TYPES)
 *
 * Deterministic, internal-only logic:
 * - 50 clarity questions (JEE-specific)
 * - Option → Signal (5 domains) → Possibility Categories (6)
 * - Simulations (3-slide, pattern-based)
 *
 * NOTE: This layer is NOT rank prediction and NOT recommendations.
 */

export type JEEAttemptType = 'first_time' | '12th' | 'repeater';

export type JEEPossibilityCategoryId =
  | 'core_engineering_tech'
  | 'applied_sciences_academics'
  | 'industry_practical'
  | 'computing_digital_first'
  | 'govt_technical_services'
  | 'flexible_transition';

export type JEEDomainId =
  | 'preparation_endurance'
  | 'engineering_learning_alignment'
  | 'pressure_identity_load'
  | 'execution_stability'
  | 'career_technical_orientation';

export type JEEDomainBand = 'fragile' | 'strained' | 'developing' | 'stable' | 'strong';

export type Likert4 = 'A' | 'B' | 'C' | 'D' | 'E' | 'F';

export interface JEEPossibilityQuestionOption {
  id: Likert4;
  label: string;
  signalImpacts: Partial<Record<JEESignalId, number>>;
}

export interface JEEPossibilityQuestion {
  id: string; // "1".."50"
  section:
    | 'Preparation Endurance & Fatigue'
    | 'Engineering Learning Alignment'
    | 'Pressure, Identity & Emotional Load'
    | 'Execution & Life Stability'
    | 'Career & Technical Orientation';
  prompt: string;
  options: JEEPossibilityQuestionOption[];
  isMultiSelect?: boolean;
  multiSelectOptions?: string[]; // If multi-select, these are the option IDs that can be selected together
}

export type JEEPossibilityResponses = Record<JEEPossibilityQuestion['id'], Likert4 | Likert4[]>;

export type JEESignalId =
  // Domain A: Preparation Endurance
  | 'study_duration_tolerance'
  | 'fatigue_accumulation'
  | 'recovery_speed'
  | 'burnout_sensitivity'
  | 'long_term_stamina'
  | 'endurance_base'
  // Repeater-specific signals (Domain A)
  | 'repetition_fatigue'
  | 'comparison_with_first_attempt'
  | 'drop_year_recovery'
  
  // Domain B: Engineering Learning Alignment
  | 'physics_engagement'
  | 'chemistry_engagement'
  | 'mathematics_engagement'
  | 'concept_vs_problem_solving'
  | 'theoretical_vs_applied_preference'
  | 'problem_solving_pattern'
  | 'learning_style_visual'
  | 'learning_style_conceptual'
  | 'pcm_balance'
  | 'innovation_interest'
  | 'systems_thinking'
  // Repeater-specific signals (Domain B)
  | 'preparation_strategy_change'
  | 'learning_depth_progression'
  | 'subject_mastery_growth'
  
  // Domain C: Pressure & Identity Load
  | 'family_expectation_load'
  | 'comparison_sensitivity'
  | 'fear_driven_motivation'
  | 'emotional_recovery'
  | 'identity_fusion'
  | 'pressure_tolerance'
  | 'pressure_sensitivity'
  | 'intrinsic_motivation'
  | 'external_pressure_motivation'
  // Repeater-specific signals (Domain C)
  | 'repeater_identity_stigma'
  | 'family_drop_reaction'
  | 'social_comparison_sensitivity'
  | 'second_attempt_pressure'
  | 'acceptance_of_alternatives'
  
  // Domain D: Execution Stability
  | 'routine_reliability'
  | 'self_driven_capacity'
  | 'adaptability'
  | 'consistency_under_stress'
  | 'distraction_control'
  | 'execution_base'
  // Repeater-specific signals (Domain D)
  | 'routine_improvement'
  | 'self_direction_change'
  | 'environment_adaptation'
  
  // Domain E: Career & Technical Orientation
  | 'hands_on_preference'
  | 'research_academic_preference'
  | 'industry_orientation'
  | 'entrepreneurship_interest'
  | 'technical_depth_preference'
  | 'practical_application_interest'
  | 'teaching_helping_inclination'
  | 'innovation_building_preference'
  // Repeater-specific signals (Domain E)
  | 'alternative_path_readiness';

export interface DomainScore {
  domainId: JEEDomainId;
  score: number; // 0-100
  band: JEEDomainBand;
  signals: Partial<Record<JEESignalId, number>>; // Individual signal scores (partial because not all signals belong to each domain)
}

export interface CategoryResult {
  id: JEEPossibilityCategoryId;
  label: string;
  one_liner: string;
  alignment: 'strong' | 'moderate' | 'exploratory';
  blocked: boolean;
  alignmentScore: number; // 0-100
  why: string[];
  what_to_watch: string[];
}

export interface BuiltCapabilityCard {
  title: string;
  description: string;
}

export interface SimulationSlide {
  title: string; // "Early Phase (0–18 months)" etc.
  bullets: string[];
}

export interface Simulation {
  categoryId: JEEPossibilityCategoryId;
  attemptType: JEEAttemptType;
  title: string;
  slides: [SimulationSlide, SimulationSlide, SimulationSlide];
}

// Type alias for consistency with naming convention
export type JEESimulation = Simulation;

export interface DropProfile {
  id: string;
  label: string;
  description: string;
  preview: string;
  realityNote: string;
  signalIndicators?: Record<string, string[]>; // Optional for backward compatibility
}

export interface JEEPossibilityOutput {
  version: 'jee_possibility_v2';
  attemptType: JEEAttemptType;
  signals: Record<JEESignalId, number>; // Raw signal scores
  domainScores: Record<JEEDomainId, DomainScore>;
  categories: CategoryResult[]; // all 6, ordered
  recommendedCategoryIds: JEEPossibilityCategoryId[]; // 2–4, no ranking (just compatible)
  builtCards: BuiltCapabilityCard[]; // 3–4
  selectedSimulations: Simulation[]; // max 2
  dropProfile?: DropProfile; // Only for repeaters
  metadata: {
    generated_at: string;
  };
}

