/**
 * MENTARK — BA GENERAL YEAR 2 (QUESTIONS)
 * 
 * ~40 questions covering 7 domains
 * Focus: Exploration, foundation building, clarity development
 * Each option maps to specific signal impacts
 */

import { BAY2Question } from './types';

export const baY2Questions: BAY2Question[] = [
  // ============================================================================
  // DOMAIN A: ACADEMIC ENGAGEMENT & LEARNING STYLE (6 Questions)
  // ============================================================================
  
  {
    id: "BA_Y2_Q1",
    section: "Academic Engagement & Learning Style",
    prompt: "Which subjects feel most natural to you? (Select up to 2)",
    type: "multi",
    maxSelections: 2,
    options: [
      { id: "A", label: "History / Polity / Society", signalImpacts: { subject_affinity_strong: 3 } },
      { id: "B", label: "Literature / Language", signalImpacts: { subject_affinity_strong: 3 } },
      { id: "C", label: "Philosophy / Theory", signalImpacts: { subject_affinity_strong: 3, theoretical_comfort: 2 } },
      { id: "D", label: "Economics / Data", signalImpacts: { subject_affinity_strong: 3, practical_comfort: 2 } }
    ]
  },
  
  {
    id: "BA_Y2_Q2",
    section: "Academic Engagement & Learning Style",
    prompt: "When studying, what keeps you engaged longer?",
    type: "single",
    options: [
      { id: "A", label: "Reading & interpreting ideas", signalImpacts: { learning_engagement_high: 3, theoretical_comfort: 2 } },
      { id: "B", label: "Applying ideas to real situations", signalImpacts: { learning_engagement_high: 3, practical_comfort: 2 } },
      { id: "C", label: "Debating perspectives", signalImpacts: { learning_engagement_moderate: 2 } },
      { id: "D", label: "Memorizing facts", signalImpacts: { learning_engagement_moderate: 1 } }
    ]
  },
  
  {
    id: "BA_Y2_Q3",
    section: "Academic Engagement & Learning Style",
    prompt: "Your comfort with theoretical vs practical learning is:",
    type: "single",
    options: [
      { id: "A", label: "More theoretical", signalImpacts: { theoretical_comfort: 3 } },
      { id: "B", label: "More practical", signalImpacts: { practical_comfort: 3 } },
      { id: "C", label: "Balanced", signalImpacts: { balanced_learning: 3 } },
      { id: "D", label: "Unclear", signalImpacts: { subject_clarity_low: 2 } }
    ]
  },
  
  {
    id: "BA_Y2_Q4",
    section: "Academic Engagement & Learning Style",
    prompt: "Academic performance pressure feels:",
    type: "single",
    options: [
      { id: "A", label: "Comfortable", signalImpacts: { academic_pressure_comfort: 3 } },
      { id: "B", label: "Manageable", signalImpacts: { academic_pressure_moderate: 2 } },
      { id: "C", label: "Stressful", signalImpacts: { academic_pressure_high: 2 } },
      { id: "D", label: "Overwhelming", signalImpacts: { academic_pressure_high: 3 } }
    ]
  },
  
  {
    id: "BA_Y2_Q5",
    section: "Academic Engagement & Learning Style",
    prompt: "Your relationship with exams/assignments is:",
    type: "single",
    options: [
      { id: "A", label: "Comfortable with both", signalImpacts: { exam_comfort: 2, assignment_comfort: 2 } },
      { id: "B", label: "Better with exams", signalImpacts: { exam_comfort: 3 } },
      { id: "C", label: "Better with assignments", signalImpacts: { assignment_comfort: 3 } },
      { id: "D", label: "Stressful with both", signalImpacts: { exam_stress: 2, assignment_avoidance: 2 } }
    ]
  },
  
  {
    id: "BA_Y2_Q6",
    section: "Academic Engagement & Learning Style",
    prompt: "Long-form reading feels:",
    type: "single",
    options: [
      { id: "A", label: "Natural and engaging", signalImpacts: { learning_engagement_high: 3 } },
      { id: "B", label: "Manageable with effort", signalImpacts: { learning_engagement_moderate: 2 } },
      { id: "C", label: "Draining", signalImpacts: { learning_fatigue: 2 } },
      { id: "D", label: "Very difficult", signalImpacts: { learning_fatigue: 3 } }
    ]
  },
  
  // ============================================================================
  // DOMAIN B: EXPLORATION & CURIOSITY (6 Questions)
  // ============================================================================
  
  {
    id: "BA_Y2_Q7",
    section: "Exploration & Curiosity",
    prompt: "You naturally explore topics: (Select up to 2)",
    type: "multi",
    maxSelections: 2,
    options: [
      { id: "A", label: "Society & governance", signalImpacts: { high_exploration: 3, policy_interest: 2 } },
      { id: "B", label: "Writing & ideas", signalImpacts: { high_exploration: 3, content_interest: 2 } },
      { id: "C", label: "Teaching & mentoring", signalImpacts: { high_exploration: 3, education_interest: 2 } },
      { id: "D", label: "Management & leadership", signalImpacts: { high_exploration: 3, management_interest: 2 } }
    ]
  },
  
  {
    id: "BA_Y2_Q8",
    section: "Exploration & Curiosity",
    prompt: "When you discover something new, you usually:",
    type: "single",
    options: [
      { id: "A", label: "Dive deep immediately", signalImpacts: { curiosity_driven: 3, depth_preference: 2 } },
      { id: "B", label: "Explore broadly first", signalImpacts: { curiosity_driven: 3, breadth_preference: 2 } },
      { id: "C", label: "Note it for later", signalImpacts: { curiosity_moderate: 2 } },
      { id: "D", label: "Move on quickly", signalImpacts: { curiosity_low: 2 } }
    ]
  },
  
  {
    id: "BA_Y2_Q9",
    section: "Exploration & Curiosity",
    prompt: "Your comfort with trying new things is:",
    type: "single",
    options: [
      { id: "A", label: "Very high", signalImpacts: { trying_new_things: 3, uncertainty_comfort: 2 } },
      { id: "B", label: "Moderate", signalImpacts: { trying_new_things: 2, uncertainty_moderate: 1 } },
      { id: "C", label: "Low", signalImpacts: { sticking_to_known: 2, uncertainty_anxiety: 1 } },
      { id: "D", label: "Very low", signalImpacts: { sticking_to_known: 3, uncertainty_anxiety: 2 } }
    ]
  },
  
  {
    id: "BA_Y2_Q10",
    section: "Exploration & Curiosity",
    prompt: "You prefer depth or breadth in learning:",
    type: "single",
    options: [
      { id: "A", label: "Depth - understand one thing well", signalImpacts: { depth_preference: 3 } },
      { id: "B", label: "Breadth - explore many things", signalImpacts: { breadth_preference: 3 } },
      { id: "C", label: "Balanced", signalImpacts: { balanced_exploration: 3 } },
      { id: "D", label: "Unclear", signalImpacts: { low_exploration: 1 } }
    ]
  },
  
  {
    id: "BA_Y2_Q11",
    section: "Exploration & Curiosity",
    prompt: "Uncertainty in learning feels:",
    type: "single",
    options: [
      { id: "A", label: "Exciting", signalImpacts: { uncertainty_comfort: 3, curiosity_driven: 2 } },
      { id: "B", label: "Acceptable", signalImpacts: { uncertainty_moderate: 2 } },
      { id: "C", label: "Uncomfortable", signalImpacts: { uncertainty_anxiety: 2 } },
      { id: "D", label: "Stressful", signalImpacts: { uncertainty_anxiety: 3 } }
    ]
  },
  
  {
    id: "BA_Y2_Q12",
    section: "Exploration & Curiosity",
    prompt: "Your approach to extracurricular activities is:",
    type: "single",
    options: [
      { id: "A", label: "Very active - try many things", signalImpacts: { extracurricular_engagement: 3, high_exploration: 2 } },
      { id: "B", label: "Moderate - a few activities", signalImpacts: { extracurricular_engagement: 2, moderate_exploration: 1 } },
      { id: "C", label: "Limited - focus on studies", signalImpacts: { extracurricular_low: 2, focused_exploration: 1 } },
      { id: "D", label: "Minimal - avoid activities", signalImpacts: { extracurricular_low: 3, low_exploration: 2 } }
    ]
  },
  
  // ============================================================================
  // DOMAIN C: INITIATIVE & SELF-DIRECTION (6 Questions)
  // ============================================================================
  
  {
    id: "BA_Y2_Q13",
    section: "Initiative & Self-Direction",
    prompt: "Without external deadlines, you usually:",
    type: "single",
    options: [
      { id: "A", label: "Take initiative", signalImpacts: { self_starter_strong: 3 } },
      { id: "B", label: "Act when needed", signalImpacts: { self_starter_moderate: 2 } },
      { id: "C", label: "Delay action", signalImpacts: { situational_initiative: 2 } },
      { id: "D", label: "Avoid action", signalImpacts: { initiative_low: 3 } }
    ]
  },
  
  {
    id: "BA_Y2_Q14",
    section: "Initiative & Self-Direction",
    prompt: "You have actively done: (Select up to 2)",
    type: "multi",
    maxSelections: 2,
    options: [
      { id: "A", label: "Writing / blogging", signalImpacts: { writing_initiative: 3, skill_building_active: 2 } },
      { id: "B", label: "Research beyond syllabus", signalImpacts: { research_initiative: 3, skill_building_active: 2 } },
      { id: "C", label: "Volunteering / internships", signalImpacts: { volunteering_initiative: 3, skill_building_active: 2 } },
      { id: "D", label: "Skill learning", signalImpacts: { skill_learning_initiative: 3, skill_building_active: 2 } }
    ]
  },
  
  {
    id: "BA_Y2_Q15",
    section: "Initiative & Self-Direction",
    prompt: "When you want to learn something new, you:",
    type: "single",
    options: [
      { id: "A", label: "Start independently", signalImpacts: { self_learning_preference: 3, self_starter_strong: 2 } },
      { id: "B", label: "Look for guidance", signalImpacts: { guided_learning_preference: 2 } },
      { id: "C", label: "Wait for requirement", signalImpacts: { compliance_learning: 2 } },
      { id: "D", label: "Avoid learning", signalImpacts: { skill_avoidance: 3 } }
    ]
  },
  
  {
    id: "BA_Y2_Q16",
    section: "Initiative & Self-Direction",
    prompt: "Your approach to skill-building is:",
    type: "single",
    options: [
      { id: "A", label: "Active - regularly learn new skills", signalImpacts: { skill_building_active: 3 } },
      { id: "B", label: "Occasional - when needed", signalImpacts: { skill_building_passive: 2 } },
      { id: "C", label: "Rare - only when required", signalImpacts: { skill_building_passive: 1 } },
      { id: "D", label: "Avoid skill learning", signalImpacts: { skill_avoidance: 3 } }
    ]
  },
  
  {
    id: "BA_Y2_Q17",
    section: "Initiative & Self-Direction",
    prompt: "Long-term projects feel:",
    type: "single",
    options: [
      { id: "A", label: "Motivating", signalImpacts: { long_term_project_comfort: 3 } },
      { id: "B", label: "Manageable", signalImpacts: { long_term_project_comfort: 1 } },
      { id: "C", label: "Overwhelming", signalImpacts: { long_term_project_stress: 2 } },
      { id: "D", label: "Avoidable", signalImpacts: { long_term_project_stress: 3 } }
    ]
  },
  
  {
    id: "BA_Y2_Q18",
    section: "Initiative & Self-Direction",
    prompt: "You prefer:",
    type: "single",
    options: [
      { id: "A", label: "External guidance", signalImpacts: { external_guidance_preference: 3 } },
      { id: "B", label: "Self-direction", signalImpacts: { self_direction_preference: 3 } },
      { id: "C", label: "A mix", signalImpacts: { external_guidance_preference: 1, self_direction_preference: 1 } },
      { id: "D", label: "Unclear", signalImpacts: { initiative_low: 1 } }
    ]
  },
  
  // ============================================================================
  // DOMAIN D: SOCIAL & REAL-WORLD ORIENTATION (6 Questions)
  // ============================================================================
  
  {
    id: "BA_Y2_Q19",
    section: "Social & Real-World Orientation",
    prompt: "You feel energized by:",
    type: "single",
    options: [
      { id: "A", label: "Working with people", signalImpacts: { people_orientation_high: 3 } },
      { id: "B", label: "Working independently", signalImpacts: { solo_orientation: 3 } },
      { id: "C", label: "A mix", signalImpacts: { balanced_social: 3 } },
      { id: "D", label: "Minimal interaction", signalImpacts: { solo_orientation: 2 } }
    ]
  },
  
  {
    id: "BA_Y2_Q20",
    section: "Social & Real-World Orientation",
    prompt: "Group work feels:",
    type: "single",
    options: [
      { id: "A", label: "Comfortable and engaging", signalImpacts: { group_work_comfort: 3, people_orientation_high: 2 } },
      { id: "B", label: "Acceptable", signalImpacts: { group_work_moderate: 2 } },
      { id: "C", label: "Stressful", signalImpacts: { group_work_stress: 2 } },
      { id: "D", label: "Avoidable", signalImpacts: { group_work_stress: 3 } }
    ]
  },
  
  {
    id: "BA_Y2_Q21",
    section: "Social & Real-World Orientation",
    prompt: "Field exposure (ground work, visits, interaction) feels:",
    type: "single",
    options: [
      { id: "A", label: "Engaging", signalImpacts: { field_exposure_interest: 3 } },
      { id: "B", label: "Acceptable", signalImpacts: { field_exposure_tolerance: 2 } },
      { id: "C", label: "Draining", signalImpacts: { field_exposure_aversion: 2 } },
      { id: "D", label: "Avoidable", signalImpacts: { desk_preference: 3 } }
    ]
  },
  
  {
    id: "BA_Y2_Q22",
    section: "Social & Real-World Orientation",
    prompt: "You care most about work that:",
    type: "single",
    options: [
      { id: "A", label: "Helps society", signalImpacts: { impact_orientation: 3 } },
      { id: "B", label: "Builds expertise", signalImpacts: { expertise_focus: 3 } },
      { id: "C", label: "Provides stability", signalImpacts: { security_focus: 3 } },
      { id: "D", label: "Offers recognition", signalImpacts: { recognition_focus: 3 } }
    ]
  },
  
  {
    id: "BA_Y2_Q23",
    section: "Social & Real-World Orientation",
    prompt: "Authority and hierarchy feel:",
    type: "single",
    options: [
      { id: "A", label: "Comfortable", signalImpacts: { hierarchy_comfort: 3 } },
      { id: "B", label: "Acceptable", signalImpacts: { hierarchy_tolerance: 2 } },
      { id: "C", label: "Restrictive", signalImpacts: { hierarchy_resistance: 2 } },
      { id: "D", label: "Unacceptable", signalImpacts: { hierarchy_resistance: 3 } }
    ]
  },
  
  {
    id: "BA_Y2_Q24",
    section: "Social & Real-World Orientation",
    prompt: "Recognition and validation matter:",
    type: "single",
    options: [
      { id: "A", label: "Very little", signalImpacts: { meaning_priority: 3 } },
      { id: "B", label: "Somewhat", signalImpacts: { growth_priority: 2 } },
      { id: "C", label: "A lot", signalImpacts: { recognition_focus: 3 } },
      { id: "D", label: "Extremely", signalImpacts: { recognition_focus: 3 } }
    ]
  },
  
  // ============================================================================
  // DOMAIN E: STRUCTURE & DISCIPLINE (5 Questions)
  // ============================================================================
  
  {
    id: "BA_Y2_Q25",
    section: "Structure & Discipline",
    prompt: "Your study routine is best described as:",
    type: "single",
    options: [
      { id: "A", label: "Consistent and planned", signalImpacts: { routine_stability_high: 3 } },
      { id: "B", label: "Semi-structured", signalImpacts: { routine_stability_moderate: 2 } },
      { id: "C", label: "Irregular", signalImpacts: { routine_instability: 2 } },
      { id: "D", label: "Very inconsistent", signalImpacts: { high_instability: 3 } }
    ]
  },
  
  {
    id: "BA_Y2_Q26",
    section: "Structure & Discipline",
    prompt: "You perform best when:",
    type: "single",
    options: [
      { id: "A", label: "Deadlines are fixed", signalImpacts: { external_structure_preference: 3 } },
      { id: "B", label: "You set your own goals", signalImpacts: { self_structure_preference: 3 } },
      { id: "C", label: "Someone monitors progress", signalImpacts: { guided_execution: 3 } },
      { id: "D", label: "There is flexibility", signalImpacts: { low_structure_preference: 2 } }
    ]
  },
  
  {
    id: "BA_Y2_Q27",
    section: "Structure & Discipline",
    prompt: "When plans fail, you usually:",
    type: "single",
    options: [
      { id: "A", label: "Re-plan calmly", signalImpacts: { adaptive_planning: 3 } },
      { id: "B", label: "Adjust slightly", signalImpacts: { adaptive_planning: 1 } },
      { id: "C", label: "Get stuck", signalImpacts: { rigid_planning: 2 } },
      { id: "D", label: "Avoid planning again", signalImpacts: { planning_avoidance: 3 } }
    ]
  },
  
  {
    id: "BA_Y2_Q28",
    section: "Structure & Discipline",
    prompt: "Following long-term goals feels:",
    type: "single",
    options: [
      { id: "A", label: "Natural", signalImpacts: { long_term_goal_comfort: 3 } },
      { id: "B", label: "Possible with reminders", signalImpacts: { long_term_goal_comfort: 1 } },
      { id: "C", label: "Difficult", signalImpacts: { long_term_goal_stress: 2 } },
      { id: "D", label: "Very hard", signalImpacts: { long_term_goal_stress: 3 } }
    ]
  },
  
  {
    id: "BA_Y2_Q29",
    section: "Structure & Discipline",
    prompt: "External accountability helps you:",
    type: "single",
    options: [
      { id: "A", label: "A lot", signalImpacts: { accountability_helpful: 3 } },
      { id: "B", label: "Somewhat", signalImpacts: { accountability_moderate: 2 } },
      { id: "C", label: "Little", signalImpacts: { self_regulation: 2 } },
      { id: "D", label: "Not at all", signalImpacts: { self_regulation: 3 } }
    ]
  },
  
  // ============================================================================
  // DOMAIN F: FUTURE ORIENTATION & CLARITY (6 Questions)
  // ============================================================================
  
  {
    id: "BA_Y2_Q30",
    section: "Future Orientation & Clarity",
    prompt: "Thinking about life after graduation makes you feel:",
    type: "single",
    options: [
      { id: "A", label: "Curious", signalImpacts: { future_curiosity: 3 } },
      { id: "B", label: "Neutral", signalImpacts: { future_neutral: 2 } },
      { id: "C", label: "Anxious", signalImpacts: { future_anxiety: 2 } },
      { id: "D", label: "Overwhelmed", signalImpacts: { future_overwhelm: 3 } }
    ]
  },
  
  {
    id: "BA_Y2_Q31",
    section: "Future Orientation & Clarity",
    prompt: "You prefer a future that is:",
    type: "single",
    options: [
      { id: "A", label: "Predictable", signalImpacts: { stability_preference: 3 } },
      { id: "B", label: "Flexible", signalImpacts: { flexibility_preference: 3 } },
      { id: "C", label: "Open-ended", signalImpacts: { open_ended_preference: 3 } },
      { id: "D", label: "Unclear", signalImpacts: { clarity_very_low: 2 } }
    ]
  },
  
  {
    id: "BA_Y2_Q32",
    section: "Future Orientation & Clarity",
    prompt: "Your current clarity about post-graduation is:",
    type: "single",
    options: [
      { id: "A", label: "Clear", signalImpacts: { clarity_high: 3 } },
      { id: "B", label: "Somewhat clear", signalImpacts: { clarity_moderate: 2 } },
      { id: "C", label: "Unclear", signalImpacts: { clarity_low: 2 } },
      { id: "D", label: "Very unclear", signalImpacts: { clarity_very_low: 3 } }
    ]
  },
  
  {
    id: "BA_Y2_Q33",
    section: "Future Orientation & Clarity",
    prompt: "You would rather:",
    type: "single",
    options: [
      { id: "A", label: "Secure stability early", signalImpacts: { early_stability_bias: 3 } },
      { id: "B", label: "Take time to explore", signalImpacts: { exploration_bias: 3 } },
      { id: "C", label: "Keep options open", signalImpacts: { exploration_bias: 2 } },
      { id: "D", label: "Avoid thinking about it", signalImpacts: { decision_avoidance: 3 } }
    ]
  },
  
  {
    id: "BA_Y2_Q34",
    section: "Future Orientation & Clarity",
    prompt: "Risk-taking for you is:",
    type: "single",
    options: [
      { id: "A", label: "Strategic", signalImpacts: { calculated_risk: 3 } },
      { id: "B", label: "Moderate", signalImpacts: { risk_moderation: 2 } },
      { id: "C", label: "Stressful", signalImpacts: { risk_aversion: 2 } },
      { id: "D", label: "Avoided", signalImpacts: { risk_aversion: 3 } }
    ]
  },
  
  {
    id: "BA_Y2_Q35",
    section: "Future Orientation & Clarity",
    prompt: "At this stage, your biggest concern is:",
    type: "single",
    options: [
      { id: "A", label: "Identity & self-understanding", signalImpacts: { identity_concern: 3 } },
      { id: "B", label: "Financial stability", signalImpacts: { financial_concern: 3 } },
      { id: "C", label: "Direction clarity", signalImpacts: { clarity_concern: 3 } },
      { id: "D", label: "Not falling behind peers", signalImpacts: { comparison_concern: 3 } }
    ]
  },
  
  // ============================================================================
  // DOMAIN G: INTEREST & PASSION SIGNALS (5 Questions)
  // ============================================================================
  
  {
    id: "BA_Y2_Q36",
    section: "Interest & Passion Signals",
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
    id: "BA_Y2_Q37",
    section: "Interest & Passion Signals",
    prompt: "Creative engagement for you is:",
    type: "single",
    options: [
      { id: "A", label: "Regular", signalImpacts: { creative_consistency: 3 } },
      { id: "B", label: "Occasional", signalImpacts: { creative_presence: 2 } },
      { id: "C", label: "Rare", signalImpacts: { creative_low: 2 } },
      { id: "D", label: "Absent", signalImpacts: { creative_low: 3 } }
    ]
  },
  
  {
    id: "BA_Y2_Q38",
    section: "Interest & Passion Signals",
    prompt: "When learning something new, you enjoy:",
    type: "single",
    options: [
      { id: "A", label: "Understanding deeply", signalImpacts: { depth_learning_preference: 3 } },
      { id: "B", label: "Applying practically", signalImpacts: { application_learning_preference: 3 } },
      { id: "C", label: "Sharing insights", signalImpacts: { sharing_learning_preference: 3 } },
      { id: "D", label: "Just finishing", signalImpacts: { completion_learning: 2 } }
    ]
  },
  
  {
    id: "BA_Y2_Q39",
    section: "Interest & Passion Signals",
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
    id: "BA_Y2_Q40",
    section: "Interest & Passion Signals",
    prompt: "Passion for you means:",
    type: "single",
    options: [
      { id: "A", label: "Meaningful work", signalImpacts: { meaning_priority: 3 } },
      { id: "B", label: "Stability", signalImpacts: { security_priority: 3 } },
      { id: "C", label: "Growth", signalImpacts: { growth_priority: 3 } },
      { id: "D", label: "Enjoyment", signalImpacts: { enjoyment_priority: 3 } }
    ]
  },
];

// Multi-select question IDs for handler
export const BA_Y2_MULTI_SELECT_IDS = ['BA_Y2_Q1', 'BA_Y2_Q7', 'BA_Y2_Q14', 'BA_Y2_Q36'];


