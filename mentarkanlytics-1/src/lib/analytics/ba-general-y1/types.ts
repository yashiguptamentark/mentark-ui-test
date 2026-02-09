/**
 * MENTARK — BA GENERAL YEAR 1 ANALYTICS (TYPES)
 * 
 * Analytics engine for BA General Year 1 students.
 * Focus: Orientation, interest discovery, passion identification, skills focus, foundation building.
 * All logic is deterministic - no AI inference in core analytics.
 */

// =====================================================
// DOMAIN DEFINITIONS
// =====================================================

export type BAY1DomainId =
  | 'interest_discovery'
  | 'learning_style'
  | 'transition_adaptation'
  | 'exploration_curiosity'
  | 'initiative_self_direction'
  | 'social_orientation'
  | 'structure_discipline'
  | 'passion_skills_focus';

export type BAY1DomainBand = 'fragile' | 'strained' | 'developing' | 'stable' | 'strong';

export interface BAY1DomainScore {
  domainId: BAY1DomainId;
  score: number; // 0-100
  band: BAY1DomainBand;
  signals: Partial<Record<BAY1SignalId, number>>;
}

// =====================================================
// SIGNAL DEFINITIONS
// =====================================================

export type BAY1SignalId =
  // Domain A: Interest Discovery & Orientation
  | 'subject_affinity_early'
  | 'subject_affinity_moderate'
  | 'subject_clarity_low'
  | 'ba_understanding_high'
  | 'ba_understanding_moderate'
  | 'ba_understanding_low'
  | 'career_awareness_high'
  | 'career_awareness_moderate'
  | 'career_awareness_low'
  | 'future_anxiety_high'
  | 'future_anxiety_moderate'
  | 'future_confidence'
  | 'exploration_comfort_high'
  | 'exploration_comfort_moderate'
  | 'exploration_anxiety'
  | 'general_vs_specialized_preference'
  | 'breadth_preference'
  | 'depth_preference'
  
  // Domain B: Learning Style & Academic Engagement
  | 'learning_engagement_high'
  | 'learning_engagement_moderate'
  | 'learning_fatigue'
  | 'theoretical_comfort'
  | 'practical_comfort'
  | 'balanced_learning'
  | 'reading_comfort_high'
  | 'reading_comfort_moderate'
  | 'reading_fatigue'
  | 'reading_avoidance'
  | 'lecture_preference'
  | 'discussion_preference'
  | 'self_study_preference'
  | 'project_preference'
  | 'academic_pressure_comfort'
  | 'academic_pressure_moderate'
  | 'academic_pressure_high'
  | 'academic_pressure_overwhelming'
  
  // Domain C: Transition & Adaptation
  | 'transition_smooth'
  | 'transition_manageable'
  | 'transition_challenging'
  | 'transition_overwhelming'
  | 'academic_confidence_high'
  | 'academic_confidence_moderate'
  | 'academic_confidence_low'
  | 'academic_confidence_very_low'
  | 'independence_level_high'
  | 'independence_level_moderate'
  | 'independence_level_low'
  | 'independence_level_very_low'
  | 'social_integration_easy'
  | 'social_integration_manageable'
  | 'social_integration_difficult'
  | 'social_integration_isolating'
  | 'structure_preference_high'
  | 'structure_preference_moderate'
  | 'structure_preference_low'
  | 'flexible_exploration_preference'
  
  // Domain D: Exploration & Curiosity
  | 'exploration_comfort_very_high'
  | 'exploration_comfort_high'
  | 'exploration_comfort_moderate'
  | 'exploration_comfort_low'
  | 'focused_exploration_preference'
  | 'curiosity_level_very_high'
  | 'curiosity_level_high'
  | 'curiosity_level_moderate'
  | 'curiosity_level_low'
  | 'breadth_vs_depth_preference'
  | 'uncertainty_tolerance_high'
  | 'uncertainty_tolerance_moderate'
  | 'uncertainty_anxiety'
  | 'uncertainty_paralyzing'
  | 'discovery_drive_high'
  | 'discovery_drive_moderate'
  | 'discovery_drive_low'
  | 'dive_deep_on_discovery'
  | 'explore_broadly_on_discovery'
  | 'note_and_move_on'
  
  // Domain E: Initiative & Self-Direction
  | 'initiative_level_very_high'
  | 'initiative_level_high'
  | 'initiative_level_moderate'
  | 'initiative_level_low'
  | 'self_direction_very_high'
  | 'self_direction_high'
  | 'self_direction_moderate'
  | 'self_direction_low'
  | 'research_initiative'
  | 'try_it_out_initiative'
  | 'ask_others_initiative'
  | 'wait_for_guidance'
  | 'problem_solving_strong'
  | 'problem_solving_moderate'
  | 'problem_solving_avoidance'
  | 'problem_solving_stress'
  | 'motivation_internal'
  | 'motivation_external'
  | 'motivation_mixed'
  | 'motivation_unclear'
  | 'autonomy_comfort_high'
  | 'autonomy_comfort_moderate'
  | 'autonomy_comfort_low'
  
  // Domain F: Social & Real-World Orientation
  | 'social_interest_very_high'
  | 'social_interest_high'
  | 'social_interest_moderate'
  | 'social_interest_low'
  | 'real_world_connection_high'
  | 'real_world_connection_moderate'
  | 'real_world_connection_low'
  | 'discussion_comfort_very_high'
  | 'discussion_comfort_high'
  | 'discussion_comfort_moderate'
  | 'discussion_avoidance'
  | 'impact_orientation_high'
  | 'impact_orientation_moderate'
  | 'impact_orientation_low'
  | 'value_clarity_high'
  | 'value_clarity_moderate'
  | 'value_clarity_low'
  | 'stability_value'
  | 'growth_value'
  | 'impact_value'
  | 'unclear_values'
  
  // Domain G: Structure & Discipline
  | 'structure_comfort_very_high'
  | 'structure_comfort_high'
  | 'structure_comfort_moderate'
  | 'structure_comfort_low'
  | 'routine_preference_high'
  | 'routine_preference_moderate'
  | 'routine_preference_low'
  | 'flexible_schedule_preference'
  | 'commitment_ability_very_high'
  | 'commitment_ability_high'
  | 'commitment_ability_moderate'
  | 'commitment_ability_low'
  | 'planning_style_ahead'
  | 'planning_style_consistent'
  | 'planning_style_procrastination'
  | 'planning_style_stress'
  | 'discipline_level_high'
  | 'discipline_level_moderate'
  | 'discipline_level_low'
  
  // Domain H: Passion, Interests & Skills Focus
  | 'passion_identification_clear'
  | 'passion_identification_moderate'
  | 'passion_identification_unclear'
  | 'passion_identification_absent'
  | 'interest_clarity_high'
  | 'interest_clarity_moderate'
  | 'interest_clarity_low'
  | 'interest_clarity_very_low'
  | 'skills_focus_clear'
  | 'skills_focus_moderate'
  | 'skills_focus_unclear'
  | 'skills_focus_absent'
  | 'writing_passion'
  | 'reading_passion'
  | 'debating_passion'
  | 'organizing_passion'
  | 'creating_passion'
  | 'research_passion'
  | 'teaching_passion'
  | 'social_impact_passion'
  | 'policy_passion'
  | 'content_creation_passion'
  | 'academic_depth_passion'
  | 'skill_building_active'
  | 'skill_building_moderate'
  | 'skill_building_passive'
  | 'skill_building_avoidance'
  | 'creative_expression_high'
  | 'creative_expression_moderate'
  | 'creative_expression_low'
  | 'analytical_expression_high'
  | 'analytical_expression_moderate'
  | 'analytical_expression_low'
  | 'practical_skills_interest'
  | 'theoretical_skills_interest'
  | 'communication_skills_interest'
  | 'research_skills_interest'
  | 'leadership_skills_interest'
  | 'organizational_skills_interest';

// =====================================================
// POSSIBILITY CATEGORIES (Same as Y2/Y3)
// =====================================================

export type BAY1CategoryId =
  | 'government_public_service'
  | 'postgraduation_academia'
  | 'content_writing_communication'
  | 'policy_ngo_development'
  | 'management_transition';

export interface BAY1CategoryResult {
  id: BAY1CategoryId;
  label: string;
  one_liner: string;
  alignment: 'strong' | 'moderate' | 'exploratory';
  alignmentScore: number;
  why_fit: string[];
  what_demands: string[];
  what_to_watch: string[];
  passion_skills_alignment?: string[];
  exploration_activities?: string[];
  parent_conversation_points?: string[];
}

// =====================================================
// QUESTION TYPES
// =====================================================

export type Likert4 = 'A' | 'B' | 'C' | 'D';

export interface BAY1QuestionOption {
  id: Likert4;
  label: string;
  signalImpacts: Partial<Record<BAY1SignalId, number>>;
}

export interface BAY1Question {
  id: string;
  section: string;
  prompt: string;
  options: [BAY1QuestionOption, BAY1QuestionOption, BAY1QuestionOption, BAY1QuestionOption];
  type: 'single' | 'multi';
  maxSelections?: number;
}

export type BAY1Responses = Record<BAY1Question['id'], Likert4 | Likert4[]>;

// =====================================================
// ANALYTICS OUTPUT
// =====================================================

export interface BAY1InsightCard {
  title: string;
  insight: string;
  descriptor: string;
}

export interface BAY1InterestSnapshot {
  academic_interests: string;
  passion_areas: string;
  skills_focus: string;
  expression_preferences: string;
  real_world_connection: string;
  exploration_activities: string;
}

export interface BAY1ReadinessIndicators {
  transition_readiness: 'Smooth Transition' | 'Managing Well' | 'Challenging' | 'Struggling';
  exploration_readiness: 'High Explorer' | 'Moderate Explorer' | 'Focused' | 'Unclear';
  foundation_building: 'Strong Momentum' | 'Building' | 'Slow Start' | 'Drifting';
  passion_skills_clarity: 'Clear Focus' | 'Forming' | 'Mixed' | 'Unclear';
}

export interface BAY1ParentSummary {
  summary_bullets: string[];
  passion_skills_identified: string[];
  foundation_building_status: string;
  exploration_value: string;
  clarity_timeline: string;
}

export interface BAY1Analytics {
  insight_cards: BAY1InsightCard[];
  interest_snapshot: BAY1InterestSnapshot;
  synthesis: { title: string; bullets: string[]; };
  readiness_indicators: BAY1ReadinessIndicators;
  domain_scores: Record<BAY1DomainId, BAY1DomainScore>;
  categories: BAY1CategoryResult[];
  parent_summary?: BAY1ParentSummary;
  passion_skills_focus?: {
    identified_passions: string[];
    skills_to_explore: string[];
    activities_to_try: string[];
    how_to_build: string[];
  };
  exploration_roadmap?: {
    year_1_exploration: string[];
    how_to_explore_effectively: string[];
    what_not_to_worry_about: string[];
    when_to_start_narrowing: string;
  };
  foundation_building_checklist?: {
    study_habits_to_develop: string[];
    skills_to_build: string[];
    resources_to_leverage: string[];
    academic_confidence_building: string[];
  };
  transition_support?: {
    school_vs_college: string[];
    common_challenges: string[];
    adaptation_timeline: string;
  };
  metadata: { generated_at: string; confidence_score: number; };
}

// =====================================================
// STIMULATION TYPES
// =====================================================

export interface BAY1SimulationSlide {
  title: string;
  content: string;
  year_range?: string;
}

export interface BAY1Simulation {
  categoryId: BAY1CategoryId;
  title: string;
  slides: BAY1SimulationSlide[];
  orientation_phase?: {
    title: string;
    what_orientation_looks_like: string[];
    understanding_ba_general: string[];
    building_basic_habits: string[];
    exploring_subjects: string[];
  };
  exploration_phase?: {
    title: string;
    what_exploration_looks_like: string[];
    trying_different_activities: string[];
    discovering_interests: string[];
    building_connections: string[];
    passion_skills_exploration: string[];
  };
  foundation_building_phase?: {
    title: string;
    what_foundation_building_looks_like: string[];
    developing_skills: string[];
    building_habits: string[];
    creating_structure: string[];
    passion_skills_development: string[];
  };
  transition_to_year2?: {
    title: string;
    what_transition_looks_like: string[];
    carrying_forward_learnings: string[];
    preparing_for_year2: string[];
    maintaining_exploration_mindset: string[];
  };
  year1_exploration_activities?: string[];
  foundation_building?: string[];
  interest_testing?: string[];
  passion_skills_alignment?: string[];
  parent_conversation?: { title: string; key_points: string[]; };
  reality_check?: { ideal_scenario: string[]; reality_check: string[]; };
  pivot_points?: { title: string; common_pivots: string[]; };
  common_concerns?: Array<{ question: string; answer: string; }>;
  success_redefined?: { title: string; definition: string[]; timeline: string; };
  success_indicators?: string[];
}


