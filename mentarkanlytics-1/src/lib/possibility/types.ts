/**
 * MENTARK — JEE POSSIBILITY LAYER (TYPES)
 *
 * Deterministic, internal-only logic:
 * - 50 clarity questions (JEE-only)
 * - Option → Signal (9 groups) → Possibility Categories (6)
 * - Simulations (3-slide, pattern-based)
 *
 * NOTE: This layer is NOT rank prediction and NOT recommendations.
 */

export type JEEAttemptType = 'first_time' | 'repeater';

export type PossibilityCategoryId =
  | 'core_engineering_tech'
  | 'applied_sciences_academics'
  | 'industry_practical'
  | 'computing_digital_first'
  | 'govt_technical_services'
  | 'flexible_transition';

export type PossibilitySignalId =
  | 'study_sustainability'
  | 'conceptual_depth'
  | 'problem_solving_orientation'
  | 'execution_routine'
  | 'pressure_stability'
  | 'self_driven_capacity'
  | 'applied_vs_theoretical_bias'
  | 'risk_uncertainty_tolerance'
  | 'financial_urgency';

export type Band = 'low' | 'medium' | 'high';

export type Likert4 = 'A' | 'B' | 'C' | 'D';

export interface PossibilityQuestionOption {
  id: Likert4;
  label: string;
}

export interface PossibilityQuestion {
  id: string; // "1".."50"
  section:
    | 'JEE Preparation Reality'
    | 'Engineering Thinking Style'
    | 'PCM Subject Affinity'
    | 'Pressure, Mindset & Recovery'
    | 'Indian Realities & Constraints'
    | 'Future Direction (JEE Context)';
  prompt: string;
  options: [PossibilityQuestionOption, PossibilityQuestionOption, PossibilityQuestionOption, PossibilityQuestionOption];
}

export type PossibilityResponses = Record<PossibilityQuestion['id'], Likert4>;

export interface SignalScore {
  id: PossibilitySignalId;
  score_0_100: number; // deterministic normalized score
  band: Band;
}

export interface CategoryResult {
  id: PossibilityCategoryId;
  label: string;
  one_liner: string;
  alignment: 'strong' | 'moderate' | 'exploratory';
  blocked: boolean;
  why: string[]; // internal-friendly explanations (can be adapted to student copy)
  what_to_watch: string[]; // internal + parent-safe cautions
}

export interface BuiltCapabilityCard {
  title: string;
  description: string;
}

export interface SimulationSlide {
  title: string; // "Early Phase (0–12 months)" etc.
  bullets: string[];
}

export interface Simulation {
  categoryId: PossibilityCategoryId;
  attemptType: JEEAttemptType;
  title: string;
  slides: [SimulationSlide, SimulationSlide, SimulationSlide];
}

export interface PossibilityOutput {
  version: 'jee_possibility_v1';
  attemptType: JEEAttemptType;
  signals: Record<PossibilitySignalId, SignalScore>;
  categories: CategoryResult[]; // all 6, ordered
  recommendedCategoryIds: PossibilityCategoryId[]; // 2–4, no ranking (just compatible)
  builtCards: BuiltCapabilityCard[]; // 3–4
  selectedSimulations: Simulation[]; // max 2
  metadata: {
    generated_at: string;
  };
}


