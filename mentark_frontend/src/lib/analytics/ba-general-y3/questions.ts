/**
 * MENTARK — BA GENERAL YEAR 3 (QUESTIONS)
 * 
 * 45 questions covering 7 domains + enhancement questions
 * Each option maps to specific signal impacts
 */

import { BAY3Question } from './types';

export const baY3Questions: BAY3Question[] = [
  // ============================================================================
  // DOMAIN A: THINKING & EXPRESSION (6 Questions)
  // ============================================================================
  
  {
    id: "BA_Y3_Q1",
    section: "Thinking & Expression",
    prompt: "When you understand something deeply, you usually express it best through:",
    type: "single",
    options: [
      { id: "A", label: "Writing (essays, notes, explanations)", signalImpacts: { writing_expression: 3 } },
      { id: "B", label: "Speaking / discussion", signalImpacts: { verbal_expression: 3 } },
      { id: "C", label: "Teaching someone else", signalImpacts: { structured_explanation: 3 } },
      { id: "D", label: "Internal thinking, not expression", signalImpacts: { internal_processing: 2 } }
    ]
  },
  
  {
    id: "BA_Y3_Q2",
    section: "Thinking & Expression",
    prompt: "While studying, what keeps you engaged longer?",
    type: "single",
    options: [
      { id: "A", label: "Reading & interpreting ideas", signalImpacts: { interpretive_thinking: 3, deep_reading: 2 } },
      { id: "B", label: "Applying ideas to real situations", signalImpacts: { applied_thinking: 3 } },
      { id: "C", label: "Debating perspectives", signalImpacts: { analytical_dialogue: 3, verbal_expression: 1 } },
      { id: "D", label: "Memorizing facts", signalImpacts: { rote_preference: 2 } }
    ]
  },
  
  {
    id: "BA_Y3_Q3",
    section: "Thinking & Expression",
    prompt: "Which subjects consistently held your attention? (Select up to 2)",
    type: "multi",
    maxSelections: 2,
    options: [
      { id: "A", label: "History / Polity / Society", signalImpacts: { social_science_affinity: 3 } },
      { id: "B", label: "Literature / Language", signalImpacts: { language_affinity: 3 } },
      { id: "C", label: "Philosophy / Theory", signalImpacts: { theoretical_affinity: 3, abstract_comfort: 2 } },
      { id: "D", label: "Economics / Data", signalImpacts: { structured_analysis: 3 } }
    ]
  },
  
  {
    id: "BA_Y3_Q4",
    section: "Thinking & Expression",
    prompt: "You feel intellectually satisfied when:",
    type: "single",
    options: [
      { id: "A", label: "You discover new perspectives", signalImpacts: { curiosity_driven: 3 } },
      { id: "B", label: "You explain something clearly", signalImpacts: { clarity_driven: 3, structured_explanation: 1 } },
      { id: "C", label: "You solve a defined problem", signalImpacts: { problem_resolution: 3 } },
      { id: "D", label: "You complete tasks efficiently", signalImpacts: { execution_focus: 3 } }
    ]
  },
  
  {
    id: "BA_Y3_Q5",
    section: "Thinking & Expression",
    prompt: "Your comfort with abstract ideas is:",
    type: "single",
    options: [
      { id: "A", label: "Very high", signalImpacts: { abstract_comfort: 3 } },
      { id: "B", label: "Moderate", signalImpacts: { abstract_comfort: 1 } },
      { id: "C", label: "Low", signalImpacts: { concrete_preference: 2 } },
      { id: "D", label: "I avoid abstract topics", signalImpacts: { practical_only: 3 } }
    ]
  },
  
  {
    id: "BA_Y3_Q6",
    section: "Thinking & Expression",
    prompt: "Long-form reading feels:",
    type: "single",
    options: [
      { id: "A", label: "Natural and engaging", signalImpacts: { deep_reading: 3 } },
      { id: "B", label: "Manageable with effort", signalImpacts: { deep_reading: 1 } },
      { id: "C", label: "Draining", signalImpacts: { reading_fatigue: 2 } },
      { id: "D", label: "Very difficult", signalImpacts: { reading_avoidance: 3 } }
    ]
  },
  
  // ============================================================================
  // DOMAIN B: STRUCTURE & DISCIPLINE (6 Questions)
  // ============================================================================
  
  {
    id: "BA_Y3_Q7",
    section: "Structure & Discipline",
    prompt: "Your study/work routine is best described as:",
    type: "single",
    options: [
      { id: "A", label: "Consistent and planned", signalImpacts: { routine_stability: 3 } },
      { id: "B", label: "Semi-structured", signalImpacts: { routine_stability: 1 } },
      { id: "C", label: "Irregular", signalImpacts: { routine_instability: 2 } },
      { id: "D", label: "Very inconsistent", signalImpacts: { high_instability: 3 } }
    ]
  },
  
  {
    id: "BA_Y3_Q8",
    section: "Structure & Discipline",
    prompt: "You perform best when:",
    type: "single",
    options: [
      { id: "A", label: "Deadlines are fixed", signalImpacts: { external_structure: 3 } },
      { id: "B", label: "You set your own goals", signalImpacts: { self_structure: 3 } },
      { id: "C", label: "Someone monitors progress", signalImpacts: { guided_execution: 3 } },
      { id: "D", label: "There is flexibility", signalImpacts: { low_structure_preference: 2 } }
    ]
  },
  
  {
    id: "BA_Y3_Q9",
    section: "Structure & Discipline",
    prompt: "Preparing for exams feels:",
    type: "single",
    options: [
      { id: "A", label: "Mentally comfortable", signalImpacts: { exam_tolerance: 3 } },
      { id: "B", label: "Stressful but doable", signalImpacts: { exam_tolerance: 1 } },
      { id: "C", label: "Highly stressful", signalImpacts: { exam_aversion: 2 } },
      { id: "D", label: "Avoidable", signalImpacts: { exam_avoidance: 3 } }
    ]
  },
  
  {
    id: "BA_Y3_Q10",
    section: "Structure & Discipline",
    prompt: "When plans fail, you usually:",
    type: "single",
    options: [
      { id: "A", label: "Re-plan calmly", signalImpacts: { adaptive_structure: 3 } },
      { id: "B", label: "Adjust slightly", signalImpacts: { adaptive_structure: 1 } },
      { id: "C", label: "Get stuck", signalImpacts: { rigidity: 2 } },
      { id: "D", label: "Avoid planning again", signalImpacts: { structure_avoidance: 3 } }
    ]
  },
  
  {
    id: "BA_Y3_Q11",
    section: "Structure & Discipline",
    prompt: "Following a long-term goal feels:",
    type: "single",
    options: [
      { id: "A", label: "Natural", signalImpacts: { long_term_orientation: 3 } },
      { id: "B", label: "Possible with reminders", signalImpacts: { long_term_orientation: 1 } },
      { id: "C", label: "Difficult", signalImpacts: { short_term_bias: 2 } },
      { id: "D", label: "Very hard", signalImpacts: { avoidance_pattern: 3 } }
    ]
  },
  
  {
    id: "BA_Y3_Q12",
    section: "Structure & Discipline",
    prompt: "External accountability helps you:",
    type: "single",
    options: [
      { id: "A", label: "A lot", signalImpacts: { accountability_dependence: 3 } },
      { id: "B", label: "Somewhat", signalImpacts: { accountability_preference: 2 } },
      { id: "C", label: "Little", signalImpacts: { self_regulation: 2 } },
      { id: "D", label: "Not at all", signalImpacts: { autonomy_high: 3 } }
    ]
  },
  
  // ============================================================================
  // DOMAIN C: UNCERTAINTY & RISK (6 Questions)
  // ============================================================================
  
  {
    id: "BA_Y3_Q13",
    section: "Uncertainty & Risk",
    prompt: "Thinking about life after graduation makes you feel:",
    type: "single",
    options: [
      { id: "A", label: "Curious", signalImpacts: { uncertainty_comfort: 3 } },
      { id: "B", label: "Neutral", signalImpacts: { uncertainty_tolerance: 2 } },
      { id: "C", label: "Anxious", signalImpacts: { uncertainty_anxiety: 2 } },
      { id: "D", label: "Overwhelmed", signalImpacts: { high_uncertainty_stress: 3 } }
    ]
  },
  
  {
    id: "BA_Y3_Q14",
    section: "Uncertainty & Risk",
    prompt: "You prefer a future that is:",
    type: "single",
    options: [
      { id: "A", label: "Predictable", signalImpacts: { stability_preference: 3 } },
      { id: "B", label: "Balanced", signalImpacts: { balanced_preference: 2 } },
      { id: "C", label: "Flexible", signalImpacts: { exploration_preference: 2 } },
      { id: "D", label: "Open-ended", signalImpacts: { high_exploration_bias: 3 } }
    ]
  },
  
  {
    id: "BA_Y3_Q15",
    section: "Uncertainty & Risk",
    prompt: "If a path has unclear outcomes but growth potential, you feel:",
    type: "single",
    options: [
      { id: "A", label: "Interested", signalImpacts: { risk_openness: 3 } },
      { id: "B", label: "Cautious", signalImpacts: { risk_moderation: 2 } },
      { id: "C", label: "Uncomfortable", signalImpacts: { risk_aversion: 2 } },
      { id: "D", label: "Avoidant", signalImpacts: { risk_rejection: 3 } }
    ]
  },
  
  {
    id: "BA_Y3_Q16",
    section: "Uncertainty & Risk",
    prompt: "Parental expectations feel:",
    type: "single",
    options: [
      { id: "A", label: "Supportive", signalImpacts: { emotional_support: 3, parent_conversation_readiness: 2 } },
      { id: "B", label: "Neutral", signalImpacts: { low_external_pressure: 2 } },
      { id: "C", label: "Pressuring", signalImpacts: { external_pressure: 2 } },
      { id: "D", label: "Overwhelming", signalImpacts: { high_external_pressure: 3 } }
    ]
  },
  
  {
    id: "BA_Y3_Q17",
    section: "Uncertainty & Risk",
    prompt: "Financial uncertainty makes you:",
    type: "single",
    options: [
      { id: "A", label: "Calm and planning-oriented", signalImpacts: { financial_resilience: 3 } },
      { id: "B", label: "Slightly anxious", signalImpacts: { financial_sensitivity: 2 } },
      { id: "C", label: "Very anxious", signalImpacts: { financial_pressure_high: 2 } },
      { id: "D", label: "Panicked", signalImpacts: { financial_instability_risk: 3 } }
    ]
  },
  
  {
    id: "BA_Y3_Q18",
    section: "Uncertainty & Risk",
    prompt: "You would rather:",
    type: "single",
    options: [
      { id: "A", label: "Secure stability early", signalImpacts: { early_stability_bias: 3, stability_preference: 1 } },
      { id: "B", label: "Take time to build clarity", signalImpacts: { delayed_stability_acceptance: 2 } },
      { id: "C", label: "Explore freely", signalImpacts: { exploration_preference: 3 } },
      { id: "D", label: "Avoid deciding now", signalImpacts: { decision_avoidance: 3 } }
    ]
  },
  
  // ============================================================================
  // DOMAIN D: SOCIAL & REAL-WORLD ORIENTATION (6 Questions)
  // ============================================================================
  
  {
    id: "BA_Y3_Q19",
    section: "Social & Real-World Orientation",
    prompt: "You feel more energized by:",
    type: "single",
    options: [
      { id: "A", label: "Working with people", signalImpacts: { people_orientation: 3 } },
      { id: "B", label: "Working independently", signalImpacts: { solo_orientation: 3 } },
      { id: "C", label: "A mix", signalImpacts: { balanced_social_style: 2 } },
      { id: "D", label: "Minimal interaction", signalImpacts: { low_social_need: 2 } }
    ]
  },
  
  {
    id: "BA_Y3_Q20",
    section: "Social & Real-World Orientation",
    prompt: "Field exposure (ground work, visits, interaction) feels:",
    type: "single",
    options: [
      { id: "A", label: "Engaging", signalImpacts: { field_comfort: 3 } },
      { id: "B", label: "Acceptable", signalImpacts: { field_tolerance: 2 } },
      { id: "C", label: "Draining", signalImpacts: { field_aversion: 2 } },
      { id: "D", label: "Avoidable", signalImpacts: { desk_preference: 3 } }
    ]
  },
  
  {
    id: "BA_Y3_Q21",
    section: "Social & Real-World Orientation",
    prompt: "You care most about work that:",
    type: "single",
    options: [
      { id: "A", label: "Helps society", signalImpacts: { impact_orientation: 3, mission_alignment: 1 } },
      { id: "B", label: "Builds expertise", signalImpacts: { expertise_focus: 3 } },
      { id: "C", label: "Provides stability", signalImpacts: { security_focus: 3, stability_preference: 1 } },
      { id: "D", label: "Offers recognition", signalImpacts: { recognition_focus: 3 } }
    ]
  },
  
  {
    id: "BA_Y3_Q22",
    section: "Social & Real-World Orientation",
    prompt: "Group discussions usually make you:",
    type: "single",
    options: [
      { id: "A", label: "More engaged", signalImpacts: { collaborative_energy: 3 } },
      { id: "B", label: "Neutral", signalImpacts: { group_tolerance: 2 } },
      { id: "C", label: "Quiet", signalImpacts: { low_group_assertion: 2 } },
      { id: "D", label: "Withdrawn", signalImpacts: { group_avoidance: 3 } }
    ]
  },
  
  {
    id: "BA_Y3_Q23",
    section: "Social & Real-World Orientation",
    prompt: "You prefer work environments that are:",
    type: "single",
    options: [
      { id: "A", label: "Mission-driven", signalImpacts: { mission_alignment: 3 } },
      { id: "B", label: "Structured", signalImpacts: { institutional_fit: 3 } },
      { id: "C", label: "Flexible", signalImpacts: { adaptive_environment: 2 } },
      { id: "D", label: "Independent", signalImpacts: { autonomy_environment: 3 } }
    ]
  },
  
  {
    id: "BA_Y3_Q24",
    section: "Social & Real-World Orientation",
    prompt: "Authority and hierarchy feel:",
    type: "single",
    options: [
      { id: "A", label: "Comfortable", signalImpacts: { hierarchy_comfort: 3 } },
      { id: "B", label: "Acceptable", signalImpacts: { hierarchy_tolerance: 2 } },
      { id: "C", label: "Restrictive", signalImpacts: { hierarchy_resistance: 2 } },
      { id: "D", label: "Unacceptable", signalImpacts: { hierarchy_rejection: 3 } }
    ]
  },
  
  // ============================================================================
  // DOMAIN E: SELF-DIRECTION & INITIATIVE (6 Questions)
  // ============================================================================
  
  {
    id: "BA_Y3_Q25",
    section: "Self-Direction & Initiative",
    prompt: "Without external pressure, you:",
    type: "single",
    options: [
      { id: "A", label: "Take initiative", signalImpacts: { self_starter: 3 } },
      { id: "B", label: "Act when needed", signalImpacts: { situational_initiative: 2 } },
      { id: "C", label: "Delay action", signalImpacts: { procrastination_pattern: 2 } },
      { id: "D", label: "Avoid action", signalImpacts: { initiative_low: 3 } }
    ]
  },
  
  {
    id: "BA_Y3_Q26",
    section: "Self-Direction & Initiative",
    prompt: "You have actively done any of the following: (Select up to 2)",
    type: "multi",
    maxSelections: 2,
    options: [
      { id: "A", label: "Writing / blogging", signalImpacts: { output_orientation: 3, content_interest: 2 } },
      { id: "B", label: "Research beyond syllabus", signalImpacts: { research_initiative: 3 } },
      { id: "C", label: "Volunteering / internships", signalImpacts: { real_world_action: 3 } },
      { id: "D", label: "Skill learning", signalImpacts: { skill_building: 3 } }
    ]
  },
  
  {
    id: "BA_Y3_Q27",
    section: "Self-Direction & Initiative",
    prompt: "You usually learn skills:",
    type: "single",
    options: [
      { id: "A", label: "Independently", signalImpacts: { self_learning: 3 } },
      { id: "B", label: "With guidance", signalImpacts: { guided_learning: 2 } },
      { id: "C", label: "Only when required", signalImpacts: { compliance_learning: 2 } },
      { id: "D", label: "Avoid skill learning", signalImpacts: { skill_avoidance: 3 } }
    ]
  },
  
  {
    id: "BA_Y3_Q28",
    section: "Self-Direction & Initiative",
    prompt: "You complete tasks when:",
    type: "single",
    options: [
      { id: "A", label: "Purpose is clear", signalImpacts: { purpose_driven_action: 3 } },
      { id: "B", label: "Deadline exists", signalImpacts: { deadline_driven_action: 2 } },
      { id: "C", label: "Someone checks", signalImpacts: { external_push_needed: 2 } },
      { id: "D", label: "Rarely complete", signalImpacts: { completion_difficulty: 3 } }
    ]
  },
  
  {
    id: "BA_Y3_Q29",
    section: "Self-Direction & Initiative",
    prompt: "Long-term self-improvement feels:",
    type: "single",
    options: [
      { id: "A", label: "Motivating", signalImpacts: { growth_orientation: 3 } },
      { id: "B", label: "Necessary", signalImpacts: { pragmatic_growth: 2 } },
      { id: "C", label: "Burdensome", signalImpacts: { growth_fatigue: 2 } },
      { id: "D", label: "Overwhelming", signalImpacts: { burnout_risk: 3 } }
    ]
  },
  
  {
    id: "BA_Y3_Q30",
    section: "Self-Direction & Initiative",
    prompt: "You prefer paths where:",
    type: "single",
    options: [
      { id: "A", label: "Progress is visible", signalImpacts: { feedback_need: 3 } },
      { id: "B", label: "Growth is gradual", signalImpacts: { patience_capacity: 3 } },
      { id: "C", label: "Results are quick", signalImpacts: { immediate_reward_bias: 2 } },
      { id: "D", label: "Pressure is low", signalImpacts: { low_pressure_preference: 2 } }
    ]
  },
  
  // ============================================================================
  // DOMAIN F: INTEREST & PASSION SIGNALS (6 Questions)
  // ============================================================================
  
  {
    id: "BA_Y3_Q31",
    section: "Interest & Passion",
    prompt: "Topics you naturally explore: (Select up to 2)",
    type: "multi",
    maxSelections: 2,
    options: [
      { id: "A", label: "Society & governance", signalImpacts: { policy_interest: 3 } },
      { id: "B", label: "Writing & ideas", signalImpacts: { content_interest: 3 } },
      { id: "C", label: "Teaching & mentoring", signalImpacts: { education_interest: 3 } },
      { id: "D", label: "Management & leadership", signalImpacts: { management_interest: 3 } }
    ]
  },
  
  {
    id: "BA_Y3_Q32",
    section: "Interest & Passion",
    prompt: "Creative engagement for you is:",
    type: "single",
    options: [
      { id: "A", label: "Regular", signalImpacts: { creative_consistency: 3 } },
      { id: "B", label: "Occasional", signalImpacts: { creative_presence: 2 } },
      { id: "C", label: "Rare", signalImpacts: { creative_low: 2 } },
      { id: "D", label: "Absent", signalImpacts: { creative_absent: 3 } }
    ]
  },
  
  {
    id: "BA_Y3_Q33",
    section: "Interest & Passion",
    prompt: "When learning something new, you enjoy:",
    type: "single",
    options: [
      { id: "A", label: "Understanding deeply", signalImpacts: { depth_learning: 3 } },
      { id: "B", label: "Applying practically", signalImpacts: { application_learning: 3 } },
      { id: "C", label: "Sharing insights", signalImpacts: { sharing_learning: 3 } },
      { id: "D", label: "Just finishing", signalImpacts: { completion_learning: 2 } }
    ]
  },
  
  {
    id: "BA_Y3_Q34",
    section: "Interest & Passion",
    prompt: "You feel most 'yourself' when:",
    type: "single",
    options: [
      { id: "A", label: "Thinking quietly", signalImpacts: { introspective_identity: 3 } },
      { id: "B", label: "Communicating", signalImpacts: { expressive_identity: 3 } },
      { id: "C", label: "Organizing", signalImpacts: { organizer_identity: 3 } },
      { id: "D", label: "Executing tasks", signalImpacts: { executor_identity: 3 } }
    ]
  },
  
  {
    id: "BA_Y3_Q35",
    section: "Interest & Passion",
    prompt: "Recognition matters to you:",
    type: "single",
    options: [
      { id: "A", label: "Very little", signalImpacts: { intrinsic_motivation: 3 } },
      { id: "B", label: "Somewhat", signalImpacts: { balanced_motivation: 2 } },
      { id: "C", label: "A lot", signalImpacts: { external_validation_need: 2 } },
      { id: "D", label: "Extremely", signalImpacts: { high_validation_dependence: 3 } }
    ]
  },
  
  {
    id: "BA_Y3_Q36",
    section: "Interest & Passion",
    prompt: "Passion for you means:",
    type: "single",
    options: [
      { id: "A", label: "Meaningful work", signalImpacts: { meaning_priority: 3, intrinsic_motivation: 1 } },
      { id: "B", label: "Stability", signalImpacts: { security_priority: 3, stability_preference: 1 } },
      { id: "C", label: "Growth", signalImpacts: { growth_priority: 3 } },
      { id: "D", label: "Enjoyment", signalImpacts: { enjoyment_priority: 3 } }
    ]
  },
  
  // ============================================================================
  // DOMAIN G: STABILITY vs EXPLORATION (6 Questions)
  // ============================================================================
  
  {
    id: "BA_Y3_Q37",
    section: "Stability vs Exploration",
    prompt: "If given a safe but slow path, you would:",
    type: "single",
    options: [
      { id: "A", label: "Accept", signalImpacts: { stability_acceptance: 3 } },
      { id: "B", label: "Consider", signalImpacts: { balanced_acceptance: 2 } },
      { id: "C", label: "Hesitate", signalImpacts: { exploration_tension: 2 } },
      { id: "D", label: "Reject", signalImpacts: { exploration_bias: 3 } }
    ]
  },
  
  {
    id: "BA_Y3_Q38",
    section: "Stability vs Exploration",
    prompt: "You feel time pressure to 'settle':",
    type: "single",
    options: [
      { id: "A", label: "Strongly", signalImpacts: { settlement_pressure_high: 3, time_sensitivity_high: 2 } },
      { id: "B", label: "Moderately", signalImpacts: { settlement_pressure: 2, time_sensitivity_moderate: 2 } },
      { id: "C", label: "Slightly", signalImpacts: { low_settlement_pressure: 2 } },
      { id: "D", label: "Not at all", signalImpacts: { no_settlement_pressure: 3 } }
    ]
  },
  
  {
    id: "BA_Y3_Q39",
    section: "Stability vs Exploration",
    prompt: "You would rather delay success than:",
    type: "single",
    options: [
      { id: "A", label: "Lose clarity", signalImpacts: { clarity_priority: 3 } },
      { id: "B", label: "Lose stability", signalImpacts: { stability_preference: 3 } },
      { id: "C", label: "Lose interest", signalImpacts: { interest_priority: 3 } },
      { id: "D", label: "Lose freedom", signalImpacts: { freedom_priority: 3 } }
    ]
  },
  
  {
    id: "BA_Y3_Q40",
    section: "Stability vs Exploration",
    prompt: "Risk-taking for you is:",
    type: "single",
    options: [
      { id: "A", label: "Strategic", signalImpacts: { calculated_risk: 3, risk_openness: 1 } },
      { id: "B", label: "Limited", signalImpacts: { low_risk: 2 } },
      { id: "C", label: "Stressful", signalImpacts: { risk_stress: 2 } },
      { id: "D", label: "Avoided", signalImpacts: { risk_aversion: 3 } }
    ]
  },
  
  {
    id: "BA_Y3_Q41",
    section: "Stability vs Exploration",
    prompt: "At this stage, your biggest concern is:",
    type: "single",
    options: [
      { id: "A", label: "Respect & dignity", signalImpacts: { identity_concern: 3 } },
      { id: "B", label: "Financial stability", signalImpacts: { financial_concern: 3, financial_sensitivity: 1 } },
      { id: "C", label: "Direction clarity", signalImpacts: { clarity_concern: 3 } },
      { id: "D", label: "Not falling behind", signalImpacts: { comparison_concern: 3, comparison_stress_level: 2 } }
    ]
  },
  
  {
    id: "BA_Y3_Q42",
    section: "Stability vs Exploration",
    prompt: "Right now, you feel most ready for:",
    type: "single",
    options: [
      { id: "A", label: "Structured next step", signalImpacts: { structure_readiness: 3, decision_readiness: 2 } },
      { id: "B", label: "Skill building", signalImpacts: { skill_readiness: 3 } },
      { id: "C", label: "Exploration", signalImpacts: { exploration_readiness: 3 } },
      { id: "D", label: "Time to think", signalImpacts: { pause_readiness: 3 } }
    ]
  },
  
  // ============================================================================
  // ENHANCEMENT QUESTIONS: OUTCOME ORIENTATION (3 Questions)
  // ============================================================================
  
  {
    id: "BA_Y3_Q43",
    section: "Outcome Orientation",
    prompt: "Which outcomes matter most to you right now? (Select up to 2)",
    type: "multi",
    maxSelections: 2,
    options: [
      { id: "A", label: "Financial independence", signalImpacts: { financial_concern: 2, security_focus: 2 } },
      { id: "B", label: "Family expectations & stability", signalImpacts: { external_pressure: 1, stability_preference: 2, parent_conversation_readiness: 1 } },
      { id: "C", label: "Not wasting time", signalImpacts: { time_sensitivity_high: 2, decision_urgency: 2 } },
      { id: "D", label: "Choosing a direction I won't regret", signalImpacts: { clarity_priority: 2 } }
    ]
  },
  
  {
    id: "BA_Y3_Q44",
    section: "Outcome Orientation",
    prompt: "How soon do you want your next step to start making sense in real life?",
    type: "single",
    options: [
      { id: "A", label: "Within 1 year", signalImpacts: { time_sensitivity_high: 3, decision_urgency: 3 } },
      { id: "B", label: "2-3 years is acceptable", signalImpacts: { time_sensitivity_moderate: 2, patience_capacity: 1 } },
      { id: "C", label: "I'm okay with a longer horizon if meaningful", signalImpacts: { patience_capacity: 3, meaning_priority: 1 } },
      { id: "D", label: "I'm not sure", signalImpacts: { clarity_concern: 2 } }
    ]
  },
  
  {
    id: "BA_Y3_Q45",
    section: "Outcome Orientation",
    prompt: "Right now, which feels more important?",
    type: "single",
    options: [
      { id: "A", label: "Predictability & security", signalImpacts: { stability_preference: 3, security_focus: 2 } },
      { id: "B", label: "Growth with some uncertainty", signalImpacts: { growth_priority: 2, risk_moderation: 2 } },
      { id: "C", label: "Keeping options open", signalImpacts: { exploration_preference: 2, freedom_priority: 1 } },
      { id: "D", label: "Finding meaning first", signalImpacts: { meaning_priority: 3 } }
    ]
  }
];

// Multi-select question IDs for handler
export const BA_Y3_MULTI_SELECT_IDS = [
  'BA_Y3_Q3',   // Subject affinity
  'BA_Y3_Q26',  // Active initiatives
  'BA_Y3_Q31',  // Topics explored
  'BA_Y3_Q43',  // Outcome priorities
];


