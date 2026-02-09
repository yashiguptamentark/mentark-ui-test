/**
 * MENTARK — BA GENERAL YEAR 2 ANALYTICS (TYPES)
 * 
 * Analytics engine for BA General Year 2 students.
 * Focus: Exploration support, foundation building, clarity development, dignity preservation.
 * All logic is deterministic - no AI inference in core analytics.
 */

// =====================================================
// DOMAIN DEFINITIONS
// =====================================================

export type BAY2DomainId =
  | 'academic_engagement'
  | 'exploration_curiosity'
  | 'initiative_self_direction'
  | 'social_orientation'
  | 'structure_discipline'
  | 'future_orientation'
  | 'interest_affinity';

export type BAY2DomainBand = 'fragile' | 'strained' | 'developing' | 'stable' | 'strong';

export interface BAY2DomainScore {
  domainId: BAY2DomainId;
  score: number; // 0-100
  band: BAY2DomainBand;
  signals: Partial<Record<BAY2SignalId, number>>;
}

// =====================================================
// SIGNAL DEFINITIONS
// =====================================================

export type BAY2SignalId =
  // Domain A: Academic Engagement & Learning Style
  | 'subject_affinity_strong'
  | 'subject_affinity_moderate'
  | 'subject_clarity_low'
  | 'learning_engagement_high'
  | 'learning_engagement_moderate'
  | 'learning_fatigue'
  | 'theoretical_comfort'
  | 'practical_comfort'
  | 'balanced_learning'
  | 'academic_pressure_comfort'
  | 'academic_pressure_moderate'
  | 'academic_pressure_high'
  | 'exam_comfort'
  | 'exam_stress'
  | 'assignment_comfort'
  | 'assignment_avoidance'
  
  // Domain B: Exploration & Curiosity
  | 'high_exploration'
  | 'moderate_exploration'
  | 'focused_exploration'
  | 'low_exploration'
  | 'curiosity_driven'
  | 'curiosity_moderate'
  | 'curiosity_low'
  | 'breadth_preference'
  | 'depth_preference'
  | 'balanced_exploration'
  | 'uncertainty_comfort'
  | 'uncertainty_moderate'
  | 'uncertainty_anxiety'
  | 'trying_new_things'
  | 'sticking_to_known'
  | 'extracurricular_engagement'
  | 'extracurricular_low'
  
  // Domain C: Initiative & Self-Direction
  | 'self_starter_strong'
  | 'self_starter_moderate'
  | 'situational_initiative'
  | 'initiative_low'
  | 'writing_initiative'
  | 'research_initiative'
  | 'volunteering_initiative'
  | 'skill_learning_initiative'
  | 'low_initiative_history'
  | 'self_learning_preference'
  | 'guided_learning_preference'
  | 'compliance_learning'
  | 'skill_building_active'
  | 'skill_building_passive'
  | 'skill_avoidance'
  | 'long_term_project_comfort'
  | 'long_term_project_stress'
  | 'external_guidance_preference'
  | 'self_direction_preference'
  
  // Domain D: Social & Real-World Orientation
  | 'people_orientation_high'
  | 'people_orientation_moderate'
  | 'solo_orientation'
  | 'balanced_social'
  | 'group_work_comfort'
  | 'group_work_moderate'
  | 'group_work_stress'
  | 'field_exposure_interest'
  | 'field_exposure_tolerance'
  | 'field_exposure_aversion'
  | 'desk_preference'
  | 'impact_orientation'
  | 'expertise_focus'
  | 'security_focus'
  | 'recognition_focus'
  | 'hierarchy_comfort'
  | 'hierarchy_tolerance'
  | 'hierarchy_resistance'
  
  // Domain E: Structure & Discipline
  | 'routine_stability_high'
  | 'routine_stability_moderate'
  | 'routine_instability'
  | 'high_instability'
  | 'external_structure_preference'
  | 'self_structure_preference'
  | 'guided_execution'
  | 'low_structure_preference'
  | 'adaptive_planning'
  | 'rigid_planning'
  | 'planning_avoidance'
  | 'long_term_goal_comfort'
  | 'long_term_goal_stress'
  | 'accountability_helpful'
  | 'accountability_moderate'
  | 'self_regulation'
  
  // Domain F: Future Orientation & Clarity
  | 'future_curiosity'
  | 'future_neutral'
  | 'future_anxiety'
  | 'future_overwhelm'
  | 'stability_preference'
  | 'flexibility_preference'
  | 'open_ended_preference'
  | 'clarity_high'
  | 'clarity_moderate'
  | 'clarity_low'
  | 'clarity_very_low'
  | 'early_stability_bias'
  | 'exploration_bias'
  | 'decision_avoidance'
  | 'calculated_risk'
  | 'risk_moderation'
  | 'risk_aversion'
  | 'identity_concern'
  | 'financial_concern'
  | 'clarity_concern'
  | 'comparison_concern'
  
  // Domain G: Interest & Passion Signals
  | 'policy_interest'
  | 'content_interest'
  | 'education_interest'
  | 'management_interest'
  | 'interest_diffusion'
  | 'creative_consistency'
  | 'creative_presence'
  | 'creative_low'
  | 'depth_learning_preference'
  | 'application_learning_preference'
  | 'sharing_learning_preference'
  | 'completion_learning'
  | 'introspective_identity'
  | 'expressive_identity'
  | 'organizer_identity'
  | 'executor_identity'
  | 'meaning_priority'
  | 'security_priority'
  | 'growth_priority'
  | 'enjoyment_priority';

// =====================================================
// POSSIBILITY CATEGORIES (Same as Y3)
// =====================================================

export type BAY2CategoryId =
  | 'government_public_service'
  | 'postgraduation_academia'
  | 'content_writing_communication'
  | 'policy_ngo_development'
  | 'management_transition';

export interface BAY2CategoryResult {
  id: BAY2CategoryId;
  label: string;
  one_liner: string;
  alignment: 'strong' | 'moderate' | 'exploratory';
  alignmentScore: number;
  why_fit: string[];
  what_demands: string[];
  what_to_watch: string[];
  parent_conversation_points?: string[];
}

// =====================================================
// QUESTION TYPES
// =====================================================

export type Likert4 = 'A' | 'B' | 'C' | 'D';

export interface BAY2QuestionOption {
  id: Likert4;
  label: string;
  signalImpacts: Partial<Record<BAY2SignalId, number>>;
}

export interface BAY2Question {
  id: string;
  section: string;
  prompt: string;
  options: [BAY2QuestionOption, BAY2QuestionOption, BAY2QuestionOption, BAY2QuestionOption];
  type: 'single' | 'multi';
  maxSelections?: number;
}

export type BAY2Responses = Record<BAY2Question['id'], Likert4 | Likert4[]>;

// =====================================================
// ANALYTICS OUTPUT
// =====================================================

export interface BAY2InsightCard {
  title: string;
  insight: string;
  descriptor: string;
}

export interface BAY2InterestSnapshot {
  academic_interests: string;
  exploration_activities: string;
  value_driven_interests: string;
  skill_building_interests: string;
}

export interface BAY2ReadinessIndicators {
  exploration_readiness: 'High Explorer' | 'Moderate Explorer' | 'Focused' | 'Unclear';
  foundation_building: 'Strong Momentum' | 'Building' | 'Slow Start' | 'Drifting';
  clarity_development: 'Clear' | 'Forming' | 'Mixed' | 'Unclear';
}

export interface BAY2ParentSummary {
  summary_bullets: string[];
  foundation_building_status: string;
  exploration_value: string;
  clarity_timeline: string;
}

export interface BAY2Analytics {
  insight_cards: BAY2InsightCard[];
  interest_snapshot: BAY2InterestSnapshot;
  synthesis: { title: string; bullets: string[]; };
  readiness_indicators: BAY2ReadinessIndicators;
  domain_scores: Record<BAY2DomainId, BAY2DomainScore>;
  categories: BAY2CategoryResult[];
  parent_summary?: BAY2ParentSummary;
  exploration_timeline?: {
    next_6_months: string;
    months_6_12: string;
    months_12_18: string;
    months_18_24: string;
  };
  foundation_building_checklist?: {
    skills_to_explore: string[];
    activities_to_try: string[];
    experiences_to_gain: string[];
    knowledge_to_build: string[];
  };
  clarity_development_path?: {
    current_clarity: string;
    how_clarity_develops: string[];
    actions_to_increase_clarity: string[];
    timeline_expectations: string;
  };
  metadata: { generated_at: string; confidence_score: number; };
}

// =====================================================
// STIMULATION TYPES
// =====================================================

export interface BAY2SimulationSlide {
  title: string;
  content: string;
  year_range?: string;
}

export interface BAY2Simulation {
  categoryId: BAY2CategoryId;
  title: string;
  slides: BAY2SimulationSlide[];
  exploration_phase?: {
    title: string;
    what_exploration_looks_like: string[];
    how_to_explore_effectively: string[];
    when_to_start_narrowing: string;
    exploration_success_indicators: string[];
  };
  foundation_building_phase?: {
    title: string;
    skills_to_build: string[];
    experiences_to_gain: string[];
    knowledge_to_develop: string[];
    portfolio_building: string[];
  };
  clarity_development_phase?: {
    title: string;
    how_clarity_emerges: string[];
    signs_of_clarity: string[];
    actions_to_increase_clarity: string[];
    when_clarity_typically_forms: string;
  };
  transition_readiness?: {
    title: string;
    when_to_start_deciding: string;
    how_to_transition: string[];
    decision_support_resources: string[];
    timeline_expectations: string;
  };
  pivot_points?: { title: string; common_pivots: string[]; };
  parent_conversation?: { title: string; key_points: string[]; };
  reality_check?: { ideal_scenario: string[]; reality_check: string[]; };
  common_concerns?: Array<{ question: string; answer: string; }>;
  success_redefined?: { title: string; definition: string[]; timeline: string; };
}


