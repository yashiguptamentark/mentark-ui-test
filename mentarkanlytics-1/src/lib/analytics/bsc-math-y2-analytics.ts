/**
 * B.Sc Mathematics Year 2 Analytics Engine
 * Computes all analytics for second-year mathematics students
 * Focus: Specialization Discovery, Research Readiness, Computational Skills,
 *        Competitive Positioning, Financial Planning
 */

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface BScMathY2Signals {
  // Core Cognitive Signals (from existing)
  proof_endurance: number;
  complexity_navigation: number;
  abstraction_tolerance_depth: number;
  axiomatic_reasoning_strength: number;
  structural_thinking_entry: number;
  stepwise_proof_processing: number;
  conceptual_derivation_focus: number;
  example_supported_abstraction: number;
  definition_dependency: number;
  revision_based_confidence: number;
  cognitive_fatigue_response: number;
  motivation_drop_pattern: number;
  attention_drift: number;
  definition_load_pressure: number;
  time_stress_sensitivity: number;
  example_scaffold_dependence: number;
  practice_driven_confidence: number;
  procedural_computation_focus: number;
  formula_memory_strategy: number;
  method_recall_dependence: number;
  exam_oriented_revision: number;
  notation_overwhelm: number;
  
  // Specialization Discovery Signals
  pure_math_affinity: number;
  applied_math_affinity: number;
  computational_math_interest: number;
  statistics_data_science_orientation: number;
  abstract_algebra_affinity: number;
  real_analysis_affinity: number;
  complex_analysis_affinity: number;
  linear_algebra_affinity: number;
  topology_affinity: number;
  research_orientation: number;
  industry_orientation: number;
  teaching_interest: number;
  software_development_interest: number;
  data_science_orientation: number;
  physics_interdisciplinary: number;
  cs_interdisciplinary: number;
  economics_interdisciplinary: number;
  biology_interdisciplinary: number;
  finance_interdisciplinary: number;
  pure_math_commitment: number;
  specialization_clarity: number;
  career_uncertainty: number;
  math_commitment: number;
  
  // Research & Academic Path Signals
  research_engagement: number;
  academic_literacy: number;
  research_readiness: number;
  project_enthusiasm: number;
  independent_work_capacity: number;
  research_initiative: number;
  professor_interaction: number;
  mentorship_seeking: number;
  academic_confidence: number;
  masters_intention: number;
  research_career_readiness: number;
  academic_path_commitment: number;
  research_question_formulation: number;
  scientific_writing_affinity: number;
  
  // Skills & Computational Readiness Signals
  coding_proficiency: number;
  computational_readiness: number;
  tech_skill_building: number;
  matlab_proficiency: number;
  python_proficiency: number;
  mathematica_proficiency: number;
  r_proficiency: number;
  latex_proficiency: number;
  computational_tool_awareness: number;
  self_learning_activity: number;
  skill_building_momentum: number;
  autonomous_learning: number;
  portfolio_building: number;
  project_initiative: number;
  practical_application_readiness: number;
  skill_investment_level: number;
  
  // Competitive Positioning Signals
  exam_preparation_intensity: number;
  competitive_readiness: number;
  academic_path_seriousness: number;
  exam_performance: number;
  top_tier_confidence: number;
  stress_resilience: number;
  competition_anxiety: number;
  peer_comparison_handling: number;
  strategic_planning: number;
  
  // Financial & Career Timeline Signals
  financial_pressure_y2: number;
  earnings_urgency: number;
  family_financial_support: number;
  family_job_expectation: number;
  family_education_support: number;
  family_pressure: number;
  stipend_acceptance: number;
  financial_independence_urgency: number;
  research_career_commitment: number;
  career_timeline_patience: number;
  long_term_career_commitment: number;
  quick_return_preference: number;
  loan_burden: number;
  masters_vs_job_preference: number;
}

export interface BScMathY2Indices {
  // Core Cognitive (from existing, carry forward)
  abstraction_readiness: number; // 0-100
  proof_comfort: number; // 0-100
  learning_stability: number; // 0-100
  
  // Specialization Discovery
  specialization_clarity_index: number; // 0-100
  pure_applied_balance: number; // 0-100
  interdisciplinary_readiness: number; // 0-100
  
  // Research Readiness
  research_readiness_index: number; // 0-100
  academic_path_commitment_index: number; // 0-100
  mentorship_seeking_index: number; // 0-100
  
  // Computational Readiness
  computational_readiness_index: number; // 0-100
  skill_building_momentum_index: number; // 0-100
  portfolio_development_index: number; // 0-100
  
  // Competitive Positioning
  competitive_readiness_index: number; // 0-100
  exam_preparation_index: number; // 0-100
  stress_resilience_index: number; // 0-100
  
  // Financial & Career Planning
  financial_pressure_index: number; // 0-100 (carry from Y1, enhance with Y2)
  career_timeline_commitment_index: number; // 0-100
  research_career_financial_feasibility: number; // 0-100
  
  // Bands
  specialization_clarity_band: 'high' | 'moderate' | 'low' | 'uncertain';
  research_readiness_band: 'high' | 'moderate' | 'low';
  computational_readiness_band: 'advanced' | 'intermediate' | 'beginner' | 'none';
  competitive_readiness_band: 'high' | 'moderate' | 'low' | 'none';
  financial_pressure_band: 'low' | 'moderate' | 'high';
}

export interface PrimaryCard {
  title: string;
  score: number;
  band: string;
  summary: string;
  details: {
    what_this_means: string;
    who_typically_shows_this: string;
    what_it_indicates: string;
    what_to_be_mindful_of: string;
    how_it_can_evolve: string;
  };
}

export interface SpecializationProfile {
  top_branches: Array<{ branch: string; affinity: number; rank: number }>;
  pure_applied_orientation: 'pure' | 'applied' | 'balanced' | 'uncertain';
  interdisciplinary_interests: Array<{ field: string; interest: number }>;
  career_orientation: 'research' | 'industry' | 'teaching' | 'mixed' | 'uncertain';
}

export interface ResearchReadinessProfile {
  engagement_level: 'high' | 'moderate' | 'low';
  project_experience: 'extensive' | 'moderate' | 'minimal' | 'none';
  mentorship_activity: 'proactive' | 'moderate' | 'passive' | 'none';
  academic_path_commitment: 'strong' | 'moderate' | 'weak' | 'uncertain';
}

export interface ComputationalProfile {
  coding_proficiency_level: 'advanced' | 'intermediate' | 'beginner' | 'none';
  tools_familiarity: Array<{ tool: string; proficiency: number }>;
  portfolio_status: 'developed' | 'developing' | 'none';
  skill_building_momentum: 'high' | 'moderate' | 'low';
}

export interface CompetitiveProfile {
  preparation_intensity: 'high' | 'moderate' | 'low' | 'none';
  mock_test_performance: 'excellent' | 'good' | 'fair' | 'poor' | 'not_taken';
  confidence_level: 'high' | 'moderate' | 'low' | 'none';
  stress_resilience: 'high' | 'moderate' | 'low';
}

export interface FinancialProfile {
  financial_pressure_level: 'high' | 'moderate' | 'low' | 'none';
  family_support: 'strong' | 'moderate' | 'weak' | 'pressure';
  stipend_acceptance: 'high' | 'moderate' | 'low' | 'none';
  career_timeline_patience: 'long_term' | 'moderate' | 'short_term';
}

export interface CareerRecommendation {
  path: string;
  alignment_score: number;
  feasibility_score: number;
  financial_feasibility: number;
  timeline_fit: number;
  overall_score: number;
  rationale: {
    strengths: string[];
    considerations: string[];
    prerequisites: string[];
    financial_implications: string;
  };
}

export interface FocusArea {
  area: string;
  priority: 'high' | 'medium' | 'low';
  rationale: string;
  action_items: string[];
}

export interface EnhancementData {
  specialization_development_path: {
    current_state: string;
    next_steps: string[];
    exploration_suggestions: string[];
  };
  research_readiness_timeline: {
    current_level: string;
    milestones: Array<{ milestone: string; timeline: string }>;
    action_items: string[];
  };
  skill_building_roadmap: {
    current_skills: string[];
    recommended_skills: string[];
    learning_path: string[];
    project_suggestions: string[];
  };
  competitive_preparation_plan: {
    current_status: string;
    preparation_timeline: string;
    resource_suggestions: string[];
    mock_test_strategy: string[];
  };
  financial_planning_guidance: {
    current_situation: string;
    career_path_options: Array<{ path: string; financial_implications: string }>;
    support_resources: string[];
  };
}

export interface BScMathY2Analytics {
  indices: BScMathY2Indices;
  
  // Primary Cards (8 cards)
  specialization_discovery: PrimaryCard;
  research_readiness: PrimaryCard;
  computational_readiness: PrimaryCard;
  competitive_positioning: PrimaryCard;
  financial_planning: PrimaryCard;
  career_path_clarity: PrimaryCard;
  skill_building_momentum: PrimaryCard;
  mentorship_guidance: PrimaryCard;
  
  // Profiles
  specialization_profile: SpecializationProfile;
  research_readiness_profile: ResearchReadinessProfile;
  computational_profile: ComputationalProfile;
  competitive_profile: CompetitiveProfile;
  financial_profile: FinancialProfile;
  
  // Career Recommendations (Top 3)
  career_recommendations: CareerRecommendation[];
  
  // Focus Areas (Top 3)
  focus_areas: FocusArea[];
  
  // Enhancement Data (for detailed view)
  enhancement_data: EnhancementData;
  
  // Internal
  signals: BScMathY2Signals;
  confidence_score: number;
}

// =====================================================
// HELPER FUNCTIONS
// =====================================================

/**
 * Normalize signal value to 0-1 range
 */
function normalizeSignal(rawScore: number, min: number = -10, max: number = 10): number {
  const normalized = (rawScore - min) / (max - min);
  return Math.max(0, Math.min(1, normalized));
}

/**
 * Clamp value to range
 */
function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

/**
 * Compute band from score
 */
function getBand(score: number, thresholds: { high: number; moderate: number }): 'high' | 'moderate' | 'low' {
  if (score >= thresholds.high) return 'high';
  if (score >= thresholds.moderate) return 'moderate';
  return 'low';
}

// =====================================================
// INDEX COMPUTATION
// =====================================================

/**
 * Compute all indices from signals
 */
export function computeBScMathY2Indices(signals: BScMathY2Signals): BScMathY2Indices {
  // 1. Core Cognitive Indices (enhanced from Year 1)
  const abstraction_readiness = Math.round(
    (normalizeSignal(signals.proof_endurance) * 0.2 +
      normalizeSignal(signals.abstraction_tolerance_depth) * 0.25 +
      normalizeSignal(signals.axiomatic_reasoning_strength) * 0.2 +
      normalizeSignal(signals.structural_thinking_entry) * 0.15 +
      normalizeSignal(signals.stepwise_proof_processing) * 0.2) *
      100
  );
  
  const proof_comfort = Math.round(
    (normalizeSignal(signals.proof_endurance) * 0.35 +
      normalizeSignal(signals.stepwise_proof_processing) * 0.3 +
      normalizeSignal(signals.complexity_navigation) * 0.2 +
      (1 - normalizeSignal(signals.cognitive_fatigue_response)) * 0.15) *
      100
  );
  
  const learning_stability = Math.round(
    (normalizeSignal(signals.practice_driven_confidence) * 0.3 +
      normalizeSignal(signals.proof_endurance) * 0.25 +
      (1 - normalizeSignal(signals.motivation_drop_pattern)) * 0.25 +
      (1 - normalizeSignal(signals.attention_drift)) * 0.2) *
      100
  );
  
  // 2. Specialization Clarity Index
  const specialization_clarity_index = Math.round(
    (normalizeSignal(signals.specialization_clarity) * 0.4 +
      (1 - normalizeSignal(signals.career_uncertainty)) * 0.3 +
      normalizeSignal(signals.math_commitment) * 0.3) *
      100
  );
  
  const specialization_clarity_band: 'high' | 'moderate' | 'low' | 'uncertain' =
    specialization_clarity_index >= 70 ? 'high' :
    specialization_clarity_index >= 50 ? 'moderate' :
    specialization_clarity_index >= 30 ? 'low' : 'uncertain';
  
  // 3. Pure/Applied Balance
  const pure_applied_balance = Math.round(
    Math.abs(normalizeSignal(signals.pure_math_affinity) - normalizeSignal(signals.applied_math_affinity)) * 100
  );
  
  // 4. Interdisciplinary Readiness
  const interdisciplinary_readiness = Math.round(
    ((normalizeSignal(signals.physics_interdisciplinary) +
      normalizeSignal(signals.cs_interdisciplinary) +
      normalizeSignal(signals.economics_interdisciplinary) +
      normalizeSignal(signals.biology_interdisciplinary) +
      normalizeSignal(signals.finance_interdisciplinary)) / 5) * 100
  );
  
  // 5. Research Readiness Index
  const research_readiness_index = Math.round(
    (normalizeSignal(signals.research_engagement) * 0.25 +
      normalizeSignal(signals.academic_literacy) * 0.2 +
      normalizeSignal(signals.project_enthusiasm) * 0.2 +
      normalizeSignal(signals.research_initiative) * 0.15 +
      normalizeSignal(signals.research_question_formulation) * 0.2) *
      100
  );
  
  const research_readiness_band: 'high' | 'moderate' | 'low' =
    research_readiness_index >= 70 ? 'high' :
    research_readiness_index >= 40 ? 'moderate' : 'low';
  
  // 6. Academic Path Commitment Index
  const academic_path_commitment_index = Math.round(
    (normalizeSignal(signals.masters_intention) * 0.35 +
      normalizeSignal(signals.academic_path_commitment) * 0.3 +
      normalizeSignal(signals.research_career_readiness) * 0.35) *
      100
  );
  
  // 7. Mentorship Seeking Index
  const mentorship_seeking_index = Math.round(
    (normalizeSignal(signals.professor_interaction) * 0.4 +
      normalizeSignal(signals.mentorship_seeking) * 0.35 +
      normalizeSignal(signals.academic_confidence) * 0.25) *
      100
  );
  
  // 8. Computational Readiness Index
  const computational_readiness_index = Math.round(
    (normalizeSignal(signals.coding_proficiency) * 0.3 +
      normalizeSignal(signals.computational_tool_awareness) * 0.25 +
      normalizeSignal(signals.python_proficiency + signals.matlab_proficiency + signals.mathematica_proficiency) * 0.2 +
      normalizeSignal(signals.practical_application_readiness) * 0.25) *
      100
  );
  
  const computational_readiness_band: 'advanced' | 'intermediate' | 'beginner' | 'none' =
    computational_readiness_index >= 70 ? 'advanced' :
    computational_readiness_index >= 40 ? 'intermediate' :
    computational_readiness_index >= 20 ? 'beginner' : 'none';
  
  // 9. Skill Building Momentum Index
  const skill_building_momentum_index = Math.round(
    (normalizeSignal(signals.self_learning_activity) * 0.3 +
      normalizeSignal(signals.skill_investment_level) * 0.3 +
      normalizeSignal(signals.autonomous_learning) * 0.2 +
      normalizeSignal(signals.tech_skill_building) * 0.2) *
      100
  );
  
  // 10. Portfolio Development Index
  const portfolio_development_index = Math.round(
    (normalizeSignal(signals.portfolio_building) * 0.5 +
      normalizeSignal(signals.project_initiative) * 0.5) *
      100
  );
  
  // 11. Competitive Readiness Index
  const competitive_readiness_index = Math.round(
    (normalizeSignal(signals.exam_preparation_intensity) * 0.35 +
      normalizeSignal(signals.exam_performance) * 0.3 +
      normalizeSignal(signals.competitive_readiness) * 0.2 +
      normalizeSignal(signals.top_tier_confidence) * 0.15) *
      100
  );
  
  const competitive_readiness_band: 'high' | 'moderate' | 'low' | 'none' =
    competitive_readiness_index >= 70 ? 'high' :
    competitive_readiness_index >= 40 ? 'moderate' :
    competitive_readiness_index >= 20 ? 'low' : 'none';
  
  // 12. Exam Preparation Index
  const exam_preparation_index = Math.round(
    normalizeSignal(signals.exam_preparation_intensity) * 100
  );
  
  // 13. Stress Resilience Index
  const stress_resilience_index = Math.round(
    (normalizeSignal(signals.stress_resilience) * 0.5 +
      (1 - normalizeSignal(signals.competition_anxiety)) * 0.3 +
      normalizeSignal(signals.peer_comparison_handling) * 0.2) *
      100
  );
  
  // 14. Financial Pressure Index (enhanced from Year 1)
  const financial_pressure_raw = signals.financial_pressure_y2 ?? 0.5;
  const family_support_raw = signals.family_financial_support ?? 0.7;
  const family_job_expectation_raw = signals.family_job_expectation ?? 0.3;
  const earnings_urgency_raw = signals.earnings_urgency ?? 0.5;
  
  const financial_pressure_index = Math.round(
    (financial_pressure_raw * 0.35 +
      (1 - family_support_raw) * 0.25 +
      family_job_expectation_raw * 0.2 +
      earnings_urgency_raw * 0.2) *
      100
  );
  
  const financial_pressure_band: 'low' | 'moderate' | 'high' =
    financial_pressure_index < 30 ? 'low' :
    financial_pressure_index < 60 ? 'moderate' : 'high';
  
  // 15. Career Timeline Commitment Index
  const career_timeline_commitment_index = Math.round(
    (normalizeSignal(signals.career_timeline_patience) * 0.4 +
      normalizeSignal(signals.long_term_career_commitment) * 0.35 +
      (1 - normalizeSignal(signals.quick_return_preference)) * 0.25) *
      100
  );
  
  // 16. Research Career Financial Feasibility
  const stipend_acceptance_raw = normalizeSignal(signals.stipend_acceptance);
  const research_career_commitment_raw = normalizeSignal(signals.research_career_commitment);
  
  const research_career_financial_feasibility = Math.round(
    ((1 - financial_pressure_index / 100) * 0.4 +
      stipend_acceptance_raw * 0.3 +
      research_career_commitment_raw * 0.3) *
      100
  );
  
  return {
    abstraction_readiness,
    proof_comfort,
    learning_stability,
    specialization_clarity_index,
    pure_applied_balance,
    interdisciplinary_readiness,
    research_readiness_index,
    academic_path_commitment_index,
    mentorship_seeking_index,
    computational_readiness_index,
    skill_building_momentum_index,
    portfolio_development_index,
    competitive_readiness_index,
    exam_preparation_index,
    stress_resilience_index,
    financial_pressure_index,
    career_timeline_commitment_index,
    research_career_financial_feasibility,
    specialization_clarity_band,
    research_readiness_band,
    computational_readiness_band,
    competitive_readiness_band,
    financial_pressure_band,
  };
}

// =====================================================
// PROFILE COMPUTATION
// =====================================================

/**
 * Compute Specialization Profile
 */
export function computeSpecializationProfile(signals: BScMathY2Signals): SpecializationProfile {
  // Top Branches
  const branchAffinities = [
    { branch: 'Abstract Algebra', affinity: normalizeSignal(signals.abstract_algebra_affinity) },
    { branch: 'Real Analysis', affinity: normalizeSignal(signals.real_analysis_affinity) },
    { branch: 'Complex Analysis', affinity: normalizeSignal(signals.complex_analysis_affinity) },
    { branch: 'Linear Algebra', affinity: normalizeSignal(signals.linear_algebra_affinity) },
    { branch: 'Topology', affinity: normalizeSignal(signals.topology_affinity) },
  ];
  
  branchAffinities.sort((a, b) => b.affinity - a.affinity);
  const top_branches = branchAffinities.slice(0, 3).map((b, idx) => ({
    branch: b.branch,
    affinity: Math.round(b.affinity * 100),
    rank: idx + 1,
  }));
  
  // Pure/Applied Orientation
  const pure_score = normalizeSignal(signals.pure_math_affinity);
  const applied_score = normalizeSignal(signals.applied_math_affinity);
  const diff = Math.abs(pure_score - applied_score);
  
  let pure_applied_orientation: 'pure' | 'applied' | 'balanced' | 'uncertain';
  if (diff < 0.2) {
    pure_applied_orientation = 'balanced';
  } else if (pure_score > applied_score) {
    pure_applied_orientation = 'pure';
  } else {
    pure_applied_orientation = 'applied';
  }
  
  // Interdisciplinary Interests
  const interdisciplinary_interests = [
    { field: 'Physics', interest: normalizeSignal(signals.physics_interdisciplinary) },
    { field: 'Computer Science', interest: normalizeSignal(signals.cs_interdisciplinary) },
    { field: 'Economics', interest: normalizeSignal(signals.economics_interdisciplinary) },
    { field: 'Biology', interest: normalizeSignal(signals.biology_interdisciplinary) },
    { field: 'Finance', interest: normalizeSignal(signals.finance_interdisciplinary) },
  ].filter(interest => interest.interest > 0.2); // Only include if interest > 20%
  
  // Career Orientation
  const research_score = normalizeSignal(signals.research_orientation);
  const industry_score = normalizeSignal(signals.industry_orientation);
  const teaching_score = normalizeSignal(signals.teaching_interest);
  
  const max_career_score = Math.max(research_score, industry_score, teaching_score);
  let career_orientation: 'research' | 'industry' | 'teaching' | 'mixed' | 'uncertain';
  
  if (max_career_score < 0.3) {
    career_orientation = 'uncertain';
  } else if (Math.abs(research_score - industry_score) < 0.15 && Math.abs(research_score - teaching_score) < 0.15) {
    career_orientation = 'mixed';
  } else if (research_score === max_career_score) {
    career_orientation = 'research';
  } else if (industry_score === max_career_score) {
    career_orientation = 'industry';
  } else {
    career_orientation = 'teaching';
  }
  
  return {
    top_branches,
    pure_applied_orientation,
    interdisciplinary_interests: interdisciplinary_interests.map(i => ({
      field: i.field,
      interest: Math.round(i.interest * 100),
    })),
    career_orientation,
  };
}

/**
 * Compute Research Readiness Profile
 */
export function computeResearchReadinessProfile(signals: BScMathY2Signals): ResearchReadinessProfile {
  const engagement_raw = normalizeSignal(signals.research_engagement);
  const engagement_level: 'high' | 'moderate' | 'low' =
    engagement_raw >= 0.6 ? 'high' : engagement_raw >= 0.3 ? 'moderate' : 'low';
  
  const project_raw = normalizeSignal(signals.project_enthusiasm);
  const project_experience: 'extensive' | 'moderate' | 'minimal' | 'none' =
    project_raw >= 0.7 ? 'extensive' :
    project_raw >= 0.4 ? 'moderate' :
    project_raw >= 0.2 ? 'minimal' : 'none';
  
  const mentorship_raw = normalizeSignal(signals.professor_interaction) + normalizeSignal(signals.mentorship_seeking);
  const mentorship_activity: 'proactive' | 'moderate' | 'passive' | 'none' =
    mentorship_raw >= 1.4 ? 'proactive' :
    mentorship_raw >= 0.8 ? 'moderate' :
    mentorship_raw >= 0.3 ? 'passive' : 'none';
  
  const commitment_raw = normalizeSignal(signals.academic_path_commitment);
  const academic_path_commitment: 'strong' | 'moderate' | 'weak' | 'uncertain' =
    commitment_raw >= 0.7 ? 'strong' :
    commitment_raw >= 0.4 ? 'moderate' :
    commitment_raw >= 0.2 ? 'weak' : 'uncertain';
  
  return {
    engagement_level,
    project_experience,
    mentorship_activity,
    academic_path_commitment,
  };
}

/**
 * Compute Computational Profile
 */
export function computeComputationalProfile(signals: BScMathY2Signals): ComputationalProfile {
  const coding_raw = normalizeSignal(signals.coding_proficiency);
  const coding_proficiency_level: 'advanced' | 'intermediate' | 'beginner' | 'none' =
    coding_raw >= 0.7 ? 'advanced' :
    coding_raw >= 0.4 ? 'intermediate' :
    coding_raw >= 0.2 ? 'beginner' : 'none';
  
  const tools_familiarity = [
    { tool: 'MATLAB', proficiency: normalizeSignal(signals.matlab_proficiency) },
    { tool: 'Python', proficiency: normalizeSignal(signals.python_proficiency) },
    { tool: 'Mathematica', proficiency: normalizeSignal(signals.mathematica_proficiency) },
    { tool: 'R', proficiency: normalizeSignal(signals.r_proficiency) },
    { tool: 'LaTeX', proficiency: normalizeSignal(signals.latex_proficiency) },
  ].filter(tool => tool.proficiency > 0.1); // Only include if proficiency > 10%
  
  const portfolio_raw = normalizeSignal(signals.portfolio_building);
  const portfolio_status: 'developed' | 'developing' | 'none' =
    portfolio_raw >= 0.6 ? 'developed' :
    portfolio_raw >= 0.3 ? 'developing' : 'none';
  
  const momentum_raw = normalizeSignal(signals.skill_building_momentum);
  const skill_building_momentum: 'high' | 'moderate' | 'low' =
    momentum_raw >= 0.6 ? 'high' :
    momentum_raw >= 0.3 ? 'moderate' : 'low';
  
  return {
    coding_proficiency_level,
    tools_familiarity: tools_familiarity.map(t => ({
      tool: t.tool,
      proficiency: Math.round(t.proficiency * 100),
    })),
    portfolio_status,
    skill_building_momentum,
  };
}

/**
 * Compute Competitive Profile
 */
export function computeCompetitiveProfile(signals: BScMathY2Signals, indices: BScMathY2Indices): CompetitiveProfile {
  const prep_raw = normalizeSignal(signals.exam_preparation_intensity);
  const preparation_intensity: 'high' | 'moderate' | 'low' | 'none' =
    prep_raw >= 0.7 ? 'high' :
    prep_raw >= 0.4 ? 'moderate' :
    prep_raw >= 0.2 ? 'low' : 'none';
  
  const performance_raw = normalizeSignal(signals.exam_performance);
  const mock_test_performance: 'excellent' | 'good' | 'fair' | 'poor' | 'not_taken' =
    performance_raw === 0 ? 'not_taken' :
    performance_raw >= 0.7 ? 'excellent' :
    performance_raw >= 0.5 ? 'good' :
    performance_raw >= 0.3 ? 'fair' : 'poor';
  
  const confidence_raw = normalizeSignal(signals.top_tier_confidence);
  const confidence_level: 'high' | 'moderate' | 'low' | 'none' =
    confidence_raw >= 0.6 ? 'high' :
    confidence_raw >= 0.3 ? 'moderate' :
    confidence_raw >= 0.1 ? 'low' : 'none';
  
  const resilience_raw = indices.stress_resilience_index / 100;
  const stress_resilience: 'high' | 'moderate' | 'low' =
    resilience_raw >= 0.6 ? 'high' :
    resilience_raw >= 0.3 ? 'moderate' : 'low';
  
  return {
    preparation_intensity,
    mock_test_performance,
    confidence_level,
    stress_resilience,
  };
}

/**
 * Compute Financial Profile
 */
export function computeFinancialProfile(signals: BScMathY2Signals, indices: BScMathY2Indices): FinancialProfile {
  const pressure_level = indices.financial_pressure_band;
  
  const support_raw = normalizeSignal(signals.family_financial_support) - normalizeSignal(signals.family_pressure);
  const family_support: 'strong' | 'moderate' | 'weak' | 'pressure' =
    support_raw >= 0.4 ? 'strong' :
    support_raw >= 0 ? 'moderate' :
    support_raw >= -0.3 ? 'weak' : 'pressure';
  
  const stipend_raw = normalizeSignal(signals.stipend_acceptance);
  const stipend_acceptance: 'high' | 'moderate' | 'low' | 'none' =
    stipend_raw >= 0.7 ? 'high' :
    stipend_raw >= 0.4 ? 'moderate' :
    stipend_raw >= 0.2 ? 'low' : 'none';
  
  const patience_raw = indices.career_timeline_commitment_index / 100;
  const career_timeline_patience: 'long_term' | 'moderate' | 'short_term' =
    patience_raw >= 0.6 ? 'long_term' :
    patience_raw >= 0.3 ? 'moderate' : 'short_term';
  
  return {
    financial_pressure_level: pressure_level,
    family_support,
    stipend_acceptance,
    career_timeline_patience,
  };
}

// =====================================================
// PRIMARY CARD GENERATION (Stub - Full implementation in AI layer)
// =====================================================

function generatePrimaryCard(
  title: string,
  score: number,
  band: string,
  summary: string
): PrimaryCard {
  return {
    title,
    score,
    band,
    summary,
    details: {
      what_this_means: '',
      who_typically_shows_this: '',
      what_it_indicates: '',
      what_to_be_mindful_of: '',
      how_it_can_evolve: '',
    },
  };
}

// =====================================================
// CAREER RECOMMENDATIONS
// =====================================================

/**
 * Compute Career Recommendations
 */
export function computeCareerRecommendations(
  signals: BScMathY2Signals,
  indices: BScMathY2Indices,
  profiles: {
    specialization: SpecializationProfile;
    research: ResearchReadinessProfile;
    computational: ComputationalProfile;
    financial: FinancialProfile;
  }
): CareerRecommendation[] {
  const recommendations: CareerRecommendation[] = [];
  
  // 1. Pure Mathematics Research Path
  const pure_research_alignment =
    (normalizeSignal(signals.pure_math_affinity) * 0.3 +
      normalizeSignal(signals.research_orientation) * 0.3 +
      normalizeSignal(signals.academic_path_commitment) * 0.2 +
      indices.research_readiness_index / 100 * 0.2);
  
  const pure_research_feasibility =
    (indices.research_readiness_index / 100 * 0.5 +
      indices.academic_path_commitment_index / 100 * 0.3 +
      indices.competitive_readiness_index / 100 * 0.2);
  
  const pure_research_financial_feasibility = indices.research_career_financial_feasibility / 100;
  
  const pure_research_timeline_fit =
    indices.career_timeline_commitment_index >= 60 ? 0.9 :
    indices.career_timeline_commitment_index >= 40 ? 0.6 : 0.3;
  
  recommendations.push({
    path: 'Pure Mathematics Research',
    alignment_score: Math.round(pure_research_alignment * 100),
    feasibility_score: Math.round(pure_research_feasibility * 100),
    financial_feasibility: Math.round(pure_research_financial_feasibility * 100),
    timeline_fit: Math.round(pure_research_timeline_fit * 100),
    overall_score: Math.round(
      (pure_research_alignment * 0.3 +
        pure_research_feasibility * 0.3 +
        pure_research_financial_feasibility * 0.25 +
        pure_research_timeline_fit * 0.15) * 100
    ),
    rationale: {
      strengths: [],
      considerations: [],
      prerequisites: [],
      financial_implications: '',
    },
  });
  
  // 2. Applied Mathematics & Industry Path
  const applied_industry_alignment =
    (normalizeSignal(signals.applied_math_affinity) * 0.3 +
      normalizeSignal(signals.industry_orientation) * 0.3 +
      normalizeSignal(signals.computational_math_interest) * 0.2 +
      indices.computational_readiness_index / 100 * 0.2);
  
  const applied_industry_feasibility =
    (indices.computational_readiness_index / 100 * 0.4 +
      normalizeSignal(signals.portfolio_building) * 0.3 +
      normalizeSignal(signals.project_initiative) * 0.3);
  
  const applied_industry_financial_feasibility =
    indices.financial_pressure_index < 50 ? 0.9 :
    indices.financial_pressure_index < 70 ? 0.7 : 0.5;
  
  const applied_industry_timeline_fit = 0.8; // Industry paths generally faster
  
  recommendations.push({
    path: 'Applied Mathematics & Industry',
    alignment_score: Math.round(applied_industry_alignment * 100),
    feasibility_score: Math.round(applied_industry_feasibility * 100),
    financial_feasibility: Math.round(applied_industry_financial_feasibility * 100),
    timeline_fit: Math.round(applied_industry_timeline_fit * 100),
    overall_score: Math.round(
      (applied_industry_alignment * 0.3 +
        applied_industry_feasibility * 0.3 +
        applied_industry_financial_feasibility * 0.25 +
        applied_industry_timeline_fit * 0.15) * 100
    ),
    rationale: {
      strengths: [],
      considerations: [],
      prerequisites: [],
      financial_implications: '',
    },
  });
  
  // 3. Data Science & Tech Path
  const data_science_alignment =
    (normalizeSignal(signals.data_science_orientation) * 0.3 +
      normalizeSignal(signals.statistics_data_science_orientation) * 0.25 +
      normalizeSignal(signals.cs_interdisciplinary) * 0.25 +
      indices.computational_readiness_index / 100 * 0.2);
  
  const data_science_feasibility =
    (indices.computational_readiness_index / 100 * 0.5 +
      indices.skill_building_momentum_index / 100 * 0.3 +
      indices.portfolio_development_index / 100 * 0.2);
  
  const data_science_financial_feasibility =
    indices.financial_pressure_index < 60 ? 0.9 :
    indices.financial_pressure_index < 80 ? 0.7 : 0.5;
  
  const data_science_timeline_fit = 0.85; // Tech paths offer faster returns
  
  recommendations.push({
    path: 'Data Science & Tech',
    alignment_score: Math.round(data_science_alignment * 100),
    feasibility_score: Math.round(data_science_feasibility * 100),
    financial_feasibility: Math.round(data_science_financial_feasibility * 100),
    timeline_fit: Math.round(data_science_timeline_fit * 100),
    overall_score: Math.round(
      (data_science_alignment * 0.3 +
        data_science_feasibility * 0.3 +
        data_science_financial_feasibility * 0.25 +
        data_science_timeline_fit * 0.15) * 100
    ),
    rationale: {
      strengths: [],
      considerations: [],
      prerequisites: [],
      financial_implications: '',
    },
  });
  
  // 4. Quantitative Finance Path
  const quant_finance_alignment =
    (normalizeSignal(signals.finance_interdisciplinary) * 0.3 +
      normalizeSignal(signals.applied_math_affinity) * 0.25 +
      normalizeSignal(signals.computational_math_interest) * 0.25 +
      indices.computational_readiness_index / 100 * 0.2);
  
  const quant_finance_feasibility =
    (indices.computational_readiness_index / 100 * 0.4 +
      indices.competitive_readiness_index / 100 * 0.3 +
      normalizeSignal(signals.portfolio_building) * 0.3);
  
  const quant_finance_financial_feasibility =
    indices.financial_pressure_index < 70 ? 0.95 :
    indices.financial_pressure_index < 85 ? 0.8 : 0.6;
  
  const quant_finance_timeline_fit = 0.75; // Requires some preparation but high earning potential
  
  recommendations.push({
    path: 'Quantitative Finance',
    alignment_score: Math.round(quant_finance_alignment * 100),
    feasibility_score: Math.round(quant_finance_feasibility * 100),
    financial_feasibility: Math.round(quant_finance_financial_feasibility * 100),
    timeline_fit: Math.round(quant_finance_timeline_fit * 100),
    overall_score: Math.round(
      (quant_finance_alignment * 0.3 +
        quant_finance_feasibility * 0.3 +
        quant_finance_financial_feasibility * 0.25 +
        quant_finance_timeline_fit * 0.15) * 100
    ),
    rationale: {
      strengths: [],
      considerations: [],
      prerequisites: [],
      financial_implications: '',
    },
  });
  
  // 5. Teaching & Academia Path
  const teaching_academia_alignment =
    (normalizeSignal(signals.teaching_interest) * 0.4 +
      normalizeSignal(signals.research_orientation) * 0.3 +
      normalizeSignal(signals.academic_path_commitment) * 0.3);
  
  const teaching_academia_feasibility =
    (indices.research_readiness_index / 100 * 0.4 +
      indices.academic_path_commitment_index / 100 * 0.3 +
      indices.competitive_readiness_index / 100 * 0.3);
  
  const teaching_academia_financial_feasibility =
    indices.research_career_financial_feasibility / 100;
  
  const teaching_academia_timeline_fit =
    indices.career_timeline_commitment_index >= 50 ? 0.8 :
    indices.career_timeline_commitment_index >= 30 ? 0.5 : 0.3;
  
  recommendations.push({
    path: 'Teaching & Academia',
    alignment_score: Math.round(teaching_academia_alignment * 100),
    feasibility_score: Math.round(teaching_academia_feasibility * 100),
    financial_feasibility: Math.round(teaching_academia_financial_feasibility * 100),
    timeline_fit: Math.round(teaching_academia_timeline_fit * 100),
    overall_score: Math.round(
      (teaching_academia_alignment * 0.3 +
        teaching_academia_feasibility * 0.3 +
        teaching_academia_financial_feasibility * 0.25 +
        teaching_academia_timeline_fit * 0.15) * 100
    ),
    rationale: {
      strengths: [],
      considerations: [],
      prerequisites: [],
      financial_implications: '',
    },
  });
  
  // Sort by overall score and return top 3
  recommendations.sort((a, b) => b.overall_score - a.overall_score);
  return recommendations.slice(0, 3);
}

// =====================================================
// FOCUS AREAS
// =====================================================

/**
 * Compute Focus Areas
 */
export function computeFocusAreas(
  signals: BScMathY2Signals,
  indices: BScMathY2Indices
): FocusArea[] {
  const focusAreas: FocusArea[] = [];
  
  // Check specialization clarity
  if (indices.specialization_clarity_index < 50) {
    focusAreas.push({
      area: 'Specialization Discovery',
      priority: indices.specialization_clarity_index < 30 ? 'high' : 'medium',
      rationale: 'Low clarity about specialization direction. Need to explore different branches.',
      action_items: [
        'Explore different mathematics branches through courses and reading',
        'Talk to professors about various specializations',
        'Attend seminars and talks in different areas',
      ],
    });
  }
  
  // Check research readiness
  if (indices.research_readiness_index < 50) {
    focusAreas.push({
      area: 'Research Readiness',
      priority: indices.research_readiness_index < 30 ? 'high' : 'medium',
      rationale: 'Need to build research skills and engagement.',
      action_items: [
        'Start reading research papers in your area of interest',
        'Get involved in projects or mini-thesis work',
        'Approach professors for mentorship opportunities',
      ],
    });
  }
  
  // Check computational readiness
  if (indices.computational_readiness_index < 50) {
    focusAreas.push({
      area: 'Computational Skills',
      priority: indices.computational_readiness_index < 30 ? 'high' : 'medium',
      rationale: 'Computational skills need improvement for modern mathematics careers.',
      action_items: [
        'Learn Python or MATLAB for mathematical computations',
        'Build projects that demonstrate computational skills',
        'Take online courses (Coursera, edX) in programming',
      ],
    });
  }
  
  // Check competitive preparation
  if (indices.exam_preparation_index < 50 && indices.academic_path_commitment_index >= 60) {
    focusAreas.push({
      area: 'Competitive Exam Preparation',
      priority: indices.exam_preparation_index < 30 ? 'high' : 'medium',
      rationale: 'Planning for M.Sc but preparation needs to start now.',
      action_items: [
        'Start daily preparation for JAM/NET/GATE',
        'Take mock tests regularly to assess progress',
        'Focus on strengthening weak areas',
      ],
    });
  }
  
  // Check financial planning
  if (indices.financial_pressure_index >= 60 && indices.research_career_financial_feasibility < 50) {
    focusAreas.push({
      area: 'Financial Planning',
      priority: 'high',
      rationale: 'High financial pressure may conflict with research career path.',
      action_items: [
        'Explore scholarship and funding opportunities',
        'Consider industry paths that offer better financial returns',
        'Discuss financial situation with family and advisors',
      ],
    });
  }
  
  // Sort by priority (high > medium > low) and return top 3
  const priorityOrder = { high: 3, medium: 2, low: 1 };
  focusAreas.sort((a, b) => priorityOrder[b.priority] - priorityOrder[a.priority]);
  return focusAreas.slice(0, 3);
}

// =====================================================
// ENHANCEMENT DATA GENERATION (Stub - Full implementation later)
// =====================================================

function generateEnhancementData(
  signals: BScMathY2Signals,
  indices: BScMathY2Indices,
  profiles: {
    specialization: SpecializationProfile;
    research: ResearchReadinessProfile;
    computational: ComputationalProfile;
    competitive: CompetitiveProfile;
    financial: FinancialProfile;
  }
): EnhancementData {
  return {
    specialization_development_path: {
      current_state: '',
      next_steps: [],
      exploration_suggestions: [],
    },
    research_readiness_timeline: {
      current_level: '',
      milestones: [],
      action_items: [],
    },
    skill_building_roadmap: {
      current_skills: [],
      recommended_skills: [],
      learning_path: [],
      project_suggestions: [],
    },
    competitive_preparation_plan: {
      current_status: '',
      preparation_timeline: '',
      resource_suggestions: [],
      mock_test_strategy: [],
    },
    financial_planning_guidance: {
      current_situation: '',
      career_path_options: [],
      support_resources: [],
    },
  };
}

// =====================================================
// MAIN ANALYTICS FUNCTION
// =====================================================

/**
 * Main analytics computation function for Year 2
 */
export function computeBScMathY2Analytics(
  signals: BScMathY2Signals,
  userResponses?: Record<string, string | string[]>
): BScMathY2Analytics {
  // 1. Compute indices
  const indices = computeBScMathY2Indices(signals);
  
  // 2. Compute profiles
  const specialization_profile = computeSpecializationProfile(signals);
  const research_readiness_profile = computeResearchReadinessProfile(signals);
  const computational_profile = computeComputationalProfile(signals);
  const competitive_profile = computeCompetitiveProfile(signals, indices);
  const financial_profile = computeFinancialProfile(signals, indices);
  
  // 3. Compute career recommendations
  const career_recommendations = computeCareerRecommendations(signals, indices, {
    specialization: specialization_profile,
    research: research_readiness_profile,
    computational: computational_profile,
    financial: financial_profile,
  });
  
  // 4. Compute focus areas
  const focus_areas = computeFocusAreas(signals, indices);
  
  // 5. Generate enhancement data
  const enhancement_data = generateEnhancementData(signals, indices, {
    specialization: specialization_profile,
    research: research_readiness_profile,
    computational: computational_profile,
    competitive: competitive_profile,
    financial: financial_profile,
  });
  
  // 6. Generate primary cards (stubs - will be filled by AI layer)
  const specialization_discovery = generatePrimaryCard(
    'Specialization Discovery',
    indices.specialization_clarity_index,
    indices.specialization_clarity_band,
    `Your specialization clarity is ${indices.specialization_clarity_band}`
  );
  
  const research_readiness = generatePrimaryCard(
    'Research Readiness',
    indices.research_readiness_index,
    indices.research_readiness_band,
    `Your research readiness is ${indices.research_readiness_band}`
  );
  
  const computational_readiness = generatePrimaryCard(
    'Computational Readiness',
    indices.computational_readiness_index,
    indices.computational_readiness_band,
    `Your computational skills are ${indices.computational_readiness_band}`
  );
  
  const competitive_positioning = generatePrimaryCard(
    'Competitive Positioning',
    indices.competitive_readiness_index,
    indices.competitive_readiness_band,
    `Your competitive readiness is ${indices.competitive_readiness_band}`
  );
  
  const financial_planning = generatePrimaryCard(
    'Financial Planning',
    100 - indices.financial_pressure_index, // Invert for display (lower pressure = higher planning score)
    indices.financial_pressure_band,
    `Your financial situation is ${indices.financial_pressure_band}`
  );
  
  const career_path_clarity = generatePrimaryCard(
    'Career Path Clarity',
    Math.round((indices.specialization_clarity_index + indices.academic_path_commitment_index) / 2),
    indices.specialization_clarity_band,
    `Your career clarity is ${indices.specialization_clarity_band}`
  );
  
  const skill_building_momentum = generatePrimaryCard(
    'Skill Building Momentum',
    indices.skill_building_momentum_index,
    getBand(indices.skill_building_momentum_index / 100, { high: 0.6, moderate: 0.3 }),
    `Your skill building momentum is ${getBand(indices.skill_building_momentum_index / 100, { high: 0.6, moderate: 0.3 })}`
  );
  
  const mentorship_guidance = generatePrimaryCard(
    'Mentorship & Guidance',
    indices.mentorship_seeking_index,
    getBand(indices.mentorship_seeking_index / 100, { high: 0.6, moderate: 0.3 }),
    `Your mentorship seeking is ${getBand(indices.mentorship_seeking_index / 100, { high: 0.6, moderate: 0.3 })}`
  );
  
  // 7. Compute confidence score
  const confidence_score = Math.round(
    (indices.abstraction_readiness * 0.15 +
      indices.proof_comfort * 0.15 +
      indices.learning_stability * 0.15 +
      indices.specialization_clarity_index * 0.15 +
      indices.research_readiness_index * 0.15 +
      indices.computational_readiness_index * 0.15 +
      indices.competitive_readiness_index * 0.1) / 100 * 100
  );
  
  return {
    indices,
    specialization_discovery,
    research_readiness,
    computational_readiness,
    competitive_positioning,
    financial_planning,
    career_path_clarity,
    skill_building_momentum,
    mentorship_guidance,
    specialization_profile,
    research_readiness_profile,
    computational_profile,
    competitive_profile,
    financial_profile,
    career_recommendations,
    focus_areas,
    enhancement_data,
    signals,
    confidence_score,
  };
}

