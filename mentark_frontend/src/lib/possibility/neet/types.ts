/**
 * MENTARK — NEET POSSIBILITY LAYER (TYPES)
 *
 * Deterministic, internal-only logic:
 * - 50 clarity questions (NEET-specific)
 * - Option → Signal (5 domains) → Possibility Categories (6)
 * - Simulations (3-slide, pattern-based)
 *
 * NOTE: This layer is NOT rank prediction and NOT recommendations.
 */

export type NEETAttemptType = '12th' | 'repeater';

export type NEETPossibilityCategoryId =
  | 'clinical_medicine'
  | 'allied_health_clinical'
  | 'biology_research_science'
  | 'pharma_biotech_industry'
  | 'public_health_community'
  | 'flexible_transition_medical';

export type NEETDomainId =
  | 'preparation_endurance'
  | 'medical_learning_alignment'
  | 'pressure_identity_load'
  | 'execution_stability'
  | 'human_career_orientation';

export type NEETDomainBand = 'fragile' | 'strained' | 'developing' | 'stable' | 'strong';

export type Likert4 = 'A' | 'B' | 'C' | 'D' | 'E' | 'F';

export interface NEETPossibilityQuestionOption {
  id: Likert4;
  label: string;
  signalImpacts: Partial<Record<NEETSignalId, number>>;
}

export interface NEETPossibilityQuestion {
  id: string; // "1".."50"
  section:
    | 'Preparation Endurance & Fatigue'
    | 'Medical Learning Alignment'
    | 'Pressure, Identity & Emotional Load'
    | 'Execution & Life Stability'
    | 'Interests & Human Orientation';
  prompt: string;
  options: NEETPossibilityQuestionOption[];
  isMultiSelect?: boolean;
  multiSelectOptions?: string[]; // If multi-select, these are the option IDs that can be selected together
}

export type NEETPossibilityResponses = Record<NEETPossibilityQuestion['id'], Likert4 | Likert4[]>;

export type NEETSignalId =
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
  
  // Domain B: Medical Learning Alignment
  | 'biology_engagement'
  | 'biology_concept_affinity'
  | 'physiology_interest'
  | 'genetics_interest'
  | 'ecology_interest'
  | 'microbiology_interest'
  | 'memory_vs_understanding'
  | 'chemistry_role'
  | 'physics_role'
  | 'learning_style_visual'
  | 'learning_style_conceptual'
  | 'problem_solving_pattern'
  | 'problem_solving_concept'
  // Repeater-specific signals (Domain B)
  | 'preparation_strategy_change'
  | 'learning_depth_progression'
  
  // Domain C: Pressure & Identity Load
  | 'family_expectation_load'
  | 'comparison_sensitivity'
  | 'fear_driven_motivation'
  | 'emotional_recovery'
  | 'identity_fusion'
  | 'pressure_tolerance'
  | 'pressure_sensitivity'
  | 'intrinsic_motivation'
  | 'altruistic_motivation'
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
  
  // Domain E: Human & Career Orientation
  | 'human_facing_level'
  | 'system_facing_level'
  | 'patient_facing_comfort'
  | 'emotional_resilience_suffering'
  | 'teaching_helping_inclination'
  | 'research_vs_practice_pull'
  | 'interests_teaching'
  | 'interests_community'
  | 'interests_research'
  // Repeater-specific signals (Domain E)
  | 'alternative_path_readiness';

export interface DomainScore {
  domainId: NEETDomainId;
  score: number; // 0-100
  band: NEETDomainBand;
  signals: Partial<Record<NEETSignalId, number>>; // Individual signal scores (partial because not all signals belong to each domain)
}

export interface CategoryResult {
  id: NEETPossibilityCategoryId;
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

export interface NEETSimulation {
  categoryId: NEETPossibilityCategoryId;
  attemptType: NEETAttemptType;
  title: string;
  slides: [SimulationSlide, SimulationSlide, SimulationSlide];
}

export interface DropProfile {
  id: 'structured' | 'conditional' | 'high_risk' | 'non_ideal';
  label: string;
  description: string;
  signalIndicators: Record<string, string[]>; // Flexible string array for signal indicator values
  preview: string;
  realityNote: string;
  financialConsideration?: string;
}

export interface AICategoryDiscovery {
  what_this_path_is: string[];
  who_usually_feels_comfortable: string[];
  what_it_typically_demands: string[];
  what_to_be_mindful_of: string[];
  how_it_can_evolve: string[];
}

export interface NEETPossibilityOutput {
  version: 'neet_possibility_v1';
  attemptType: NEETAttemptType;
  domainScores: Record<NEETDomainId, DomainScore>;
  categories: CategoryResult[];
  recommendedCategoryIds: NEETPossibilityCategoryId[];
  builtCards: BuiltCapabilityCard[];
  selectedSimulations: NEETSimulation[];
  dropProfile?: DropProfile;
  aiDiscoveries?: Record<NEETPossibilityCategoryId, AICategoryDiscovery>; // Optional AI-generated content
  metadata: {
    generated_at: string;
    confidence_score: number; // 0-1
  };
}

