/**
 * MENTARK — BA GENERAL YEAR 1 (QUESTIONS)
 * 
 * 36 questions covering 8 domains
 * Focus: Orientation, interest discovery, passion identification, skills focus, foundation building
 * Each option maps to specific signal impacts
 */

import { BAY1Question } from './types';

export const baY1Questions: BAY1Question[] = [
  // ============================================================================
  // DOMAIN A: INTEREST DISCOVERY & ORIENTATION (5 Questions)
  // ============================================================================
  
  {
    id: "BA_Y1_Q1",
    section: "Interest Discovery & Orientation",
    prompt: "What drew you to BA General?",
    type: "single",
    options: [
      { id: "A", label: "Active choice - interested in multiple subjects", signalImpacts: { ba_understanding_high: 3, exploration_comfort_high: 2 } },
      { id: "B", label: "Default option - wasn't sure what else to choose", signalImpacts: { ba_understanding_moderate: 2, exploration_comfort_moderate: 1 } },
      { id: "C", label: "Exploration - want to discover my interests", signalImpacts: { exploration_comfort_high: 3, ba_understanding_moderate: 1 } },
      { id: "D", label: "Unsure - still questioning my choice", signalImpacts: { ba_understanding_low: 2, future_anxiety_high: 2 } }
    ]
  },
  
  {
    id: "BA_Y1_Q2",
    section: "Interest Discovery & Orientation",
    prompt: "Which subjects feel most natural to you so far? (Select up to 2)",
    type: "multi",
    maxSelections: 2,
    options: [
      { id: "A", label: "History / Polity / Society", signalImpacts: { subject_affinity_early: 3 } },
      { id: "B", label: "Literature / Language", signalImpacts: { subject_affinity_early: 3 } },
      { id: "C", label: "Philosophy / Theory", signalImpacts: { subject_affinity_early: 3, theoretical_comfort: 2 } },
      { id: "D", label: "Economics / Data", signalImpacts: { subject_affinity_early: 3, practical_comfort: 2 } }
    ]
  },
  
  {
    id: "BA_Y1_Q3",
    section: "Interest Discovery & Orientation",
    prompt: "What do you think BA General prepares you for?",
    type: "single",
    options: [
      { id: "A", label: "Multiple career paths - I understand the options", signalImpacts: { career_awareness_high: 3, ba_understanding_high: 2 } },
      { id: "B", label: "Some paths - I have a general idea", signalImpacts: { career_awareness_moderate: 2, ba_understanding_moderate: 1 } },
      { id: "C", label: "Unclear - I'm not sure yet", signalImpacts: { career_awareness_low: 2, ba_understanding_low: 1 } },
      { id: "D", label: "Nothing specific - I'm worried", signalImpacts: { career_awareness_low: 3, future_anxiety_high: 3 } }
    ]
  },
  
  {
    id: "BA_Y1_Q4",
    section: "Interest Discovery & Orientation",
    prompt: "Your comfort with 'general' vs 'specialized' is:",
    type: "single",
    options: [
      { id: "A", label: "Prefer general - like exploring multiple areas", signalImpacts: { general_vs_specialized_preference: 3, breadth_preference: 2 } },
      { id: "B", label: "Prefer specialized - want to focus deeply", signalImpacts: { depth_preference: 3, general_vs_specialized_preference: 1 } },
      { id: "C", label: "Balanced - both have value", signalImpacts: { balanced_learning: 2, general_vs_specialized_preference: 1 } },
      { id: "D", label: "Unclear - still figuring it out", signalImpacts: { subject_clarity_low: 2, exploration_comfort_moderate: 1 } }
    ]
  },
  
  {
    id: "BA_Y1_Q5",
    section: "Interest Discovery & Orientation",
    prompt: "When you think about your future, you feel:",
    type: "single",
    options: [
      { id: "A", label: "Excited about possibilities", signalImpacts: { future_confidence: 3, exploration_comfort_high: 2 } },
      { id: "B", label: "Curious but uncertain", signalImpacts: { future_anxiety_moderate: 2, curiosity_level_high: 1 } },
      { id: "C", label: "Anxious about decisions", signalImpacts: { future_anxiety_high: 3, uncertainty_anxiety: 2 } },
      { id: "D", label: "Overwhelmed and worried", signalImpacts: { future_anxiety_high: 3, uncertainty_paralyzing: 2 } }
    ]
  },
  
  // ============================================================================
  // DOMAIN B: LEARNING STYLE & ACADEMIC ENGAGEMENT (5 Questions)
  // ============================================================================
  
  {
    id: "BA_Y1_Q6",
    section: "Learning Style & Academic Engagement",
    prompt: "When studying, what keeps you engaged longer?",
    type: "single",
    options: [
      { id: "A", label: "Reading & interpreting ideas", signalImpacts: { learning_engagement_high: 3, theoretical_comfort: 2, reading_comfort_high: 1 } },
      { id: "B", label: "Applying ideas to real situations", signalImpacts: { learning_engagement_high: 3, practical_comfort: 2, real_world_connection_high: 1 } },
      { id: "C", label: "Debating perspectives", signalImpacts: { learning_engagement_moderate: 2, discussion_comfort_high: 2 } },
      { id: "D", label: "Memorizing facts", signalImpacts: { learning_engagement_moderate: 1 } }
    ]
  },
  
  {
    id: "BA_Y1_Q7",
    section: "Learning Style & Academic Engagement",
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
    id: "BA_Y1_Q8",
    section: "Learning Style & Academic Engagement",
    prompt: "Long-form reading feels:",
    type: "single",
    options: [
      { id: "A", label: "Natural and engaging", signalImpacts: { reading_comfort_high: 3, learning_engagement_high: 2 } },
      { id: "B", label: "Manageable with effort", signalImpacts: { reading_comfort_moderate: 2, learning_engagement_moderate: 1 } },
      { id: "C", label: "Draining", signalImpacts: { reading_fatigue: 2, learning_fatigue: 1 } },
      { id: "D", label: "Very difficult", signalImpacts: { reading_avoidance: 3, learning_fatigue: 2 } }
    ]
  },
  
  {
    id: "BA_Y1_Q9",
    section: "Learning Style & Academic Engagement",
    prompt: "You prefer learning through:",
    type: "single",
    options: [
      { id: "A", label: "Lectures", signalImpacts: { lecture_preference: 3, structure_preference_high: 1 } },
      { id: "B", label: "Discussions", signalImpacts: { discussion_preference: 3, social_interest_high: 1 } },
      { id: "C", label: "Self-study", signalImpacts: { self_study_preference: 3, self_direction_high: 1 } },
      { id: "D", label: "Projects", signalImpacts: { project_preference: 3, practical_comfort: 1 } }
    ]
  },
  
  {
    id: "BA_Y1_Q10",
    section: "Learning Style & Academic Engagement",
    prompt: "Academic performance pressure feels:",
    type: "single",
    options: [
      { id: "A", label: "Comfortable", signalImpacts: { academic_pressure_comfort: 3 } },
      { id: "B", label: "Manageable", signalImpacts: { academic_pressure_moderate: 2 } },
      { id: "C", label: "Stressful", signalImpacts: { academic_pressure_high: 2 } },
      { id: "D", label: "Overwhelming", signalImpacts: { academic_pressure_overwhelming: 3 } }
    ]
  },
  
  // ============================================================================
  // DOMAIN C: TRANSITION & ADAPTATION (5 Questions)
  // ============================================================================
  
  {
    id: "BA_Y1_Q11",
    section: "Transition & Adaptation",
    prompt: "Your transition from school to college feels:",
    type: "single",
    options: [
      { id: "A", label: "Smooth", signalImpacts: { transition_smooth: 3, academic_confidence_high: 1 } },
      { id: "B", label: "Manageable", signalImpacts: { transition_manageable: 2, academic_confidence_moderate: 1 } },
      { id: "C", label: "Challenging", signalImpacts: { transition_challenging: 2, academic_confidence_low: 1 } },
      { id: "D", label: "Overwhelming", signalImpacts: { transition_overwhelming: 3, academic_confidence_very_low: 2 } }
    ]
  },
  
  {
    id: "BA_Y1_Q12",
    section: "Transition & Adaptation",
    prompt: "College-level academic work feels:",
    type: "single",
    options: [
      { id: "A", label: "Comfortable", signalImpacts: { academic_confidence_high: 3 } },
      { id: "B", label: "Manageable", signalImpacts: { academic_confidence_moderate: 2 } },
      { id: "C", label: "Difficult", signalImpacts: { academic_confidence_low: 2 } },
      { id: "D", label: "Overwhelming", signalImpacts: { academic_confidence_very_low: 3 } }
    ]
  },
  
  {
    id: "BA_Y1_Q13",
    section: "Transition & Adaptation",
    prompt: "Your comfort with independent learning is:",
    type: "single",
    options: [
      { id: "A", label: "Very high", signalImpacts: { independence_level_high: 3, self_direction_very_high: 2 } },
      { id: "B", label: "Moderate", signalImpacts: { independence_level_moderate: 2, self_direction_moderate: 1 } },
      { id: "C", label: "Low", signalImpacts: { independence_level_low: 2, structure_preference_high: 1 } },
      { id: "D", label: "Very low", signalImpacts: { independence_level_very_low: 3, structure_preference_high: 2 } }
    ]
  },
  
  {
    id: "BA_Y1_Q14",
    section: "Transition & Adaptation",
    prompt: "Social integration in college feels:",
    type: "single",
    options: [
      { id: "A", label: "Easy", signalImpacts: { social_integration_easy: 3, social_interest_high: 1 } },
      { id: "B", label: "Manageable", signalImpacts: { social_integration_manageable: 2, social_interest_moderate: 1 } },
      { id: "C", label: "Difficult", signalImpacts: { social_integration_difficult: 2, social_interest_low: 1 } },
      { id: "D", label: "Isolating", signalImpacts: { social_integration_isolating: 3, social_interest_low: 2 } }
    ]
  },
  
  {
    id: "BA_Y1_Q15",
    section: "Transition & Adaptation",
    prompt: "You prefer:",
    type: "single",
    options: [
      { id: "A", label: "Structured guidance", signalImpacts: { structure_preference_high: 3 } },
      { id: "B", label: "Flexible exploration", signalImpacts: { flexible_exploration_preference: 3, exploration_comfort_high: 1 } },
      { id: "C", label: "Mix of both", signalImpacts: { structure_preference_moderate: 1, exploration_comfort_moderate: 1 } },
      { id: "D", label: "Unclear", signalImpacts: { subject_clarity_low: 1 } }
    ]
  },
  
  // ============================================================================
  // DOMAIN D: EXPLORATION & CURIOSITY (5 Questions)
  // ============================================================================
  
  {
    id: "BA_Y1_Q16",
    section: "Exploration & Curiosity",
    prompt: "Your comfort with exploring multiple subjects is:",
    type: "single",
    options: [
      { id: "A", label: "Very high", signalImpacts: { exploration_comfort_very_high: 3, breadth_preference: 2 } },
      { id: "B", label: "Moderate", signalImpacts: { exploration_comfort_moderate: 2 } },
      { id: "C", label: "Low", signalImpacts: { focused_exploration_preference: 2, depth_preference: 1 } },
      { id: "D", label: "Prefer focus", signalImpacts: { focused_exploration_preference: 3, depth_preference: 2 } }
    ]
  },
  
  {
    id: "BA_Y1_Q17",
    section: "Exploration & Curiosity",
    prompt: "When you discover something new, you usually:",
    type: "single",
    options: [
      { id: "A", label: "Dive deep immediately", signalImpacts: { dive_deep_on_discovery: 3, curiosity_level_very_high: 2 } },
      { id: "B", label: "Explore broadly first", signalImpacts: { explore_broadly_on_discovery: 3, curiosity_level_high: 2 } },
      { id: "C", label: "Note it for later", signalImpacts: { note_and_move_on: 2, curiosity_level_moderate: 1 } },
      { id: "D", label: "Move on quickly", signalImpacts: { curiosity_level_low: 2 } }
    ]
  },
  
  {
    id: "BA_Y1_Q18",
    section: "Exploration & Curiosity",
    prompt: "Your curiosity about different career paths is:",
    type: "single",
    options: [
      { id: "A", label: "Very high", signalImpacts: { curiosity_level_very_high: 3, discovery_drive_high: 2 } },
      { id: "B", label: "Moderate", signalImpacts: { curiosity_level_moderate: 2, discovery_drive_moderate: 1 } },
      { id: "C", label: "Low", signalImpacts: { curiosity_level_low: 2, focused_exploration_preference: 1 } },
      { id: "D", label: "Prefer clarity", signalImpacts: { focused_exploration_preference: 2, uncertainty_anxiety: 1 } }
    ]
  },
  
  {
    id: "BA_Y1_Q19",
    section: "Exploration & Curiosity",
    prompt: "You prefer:",
    type: "single",
    options: [
      { id: "A", label: "Exploring many options", signalImpacts: { exploration_comfort_high: 3, breadth_preference: 2 } },
      { id: "B", label: "Focusing on one", signalImpacts: { focused_exploration_preference: 3, depth_preference: 2 } },
      { id: "C", label: "Mix of both", signalImpacts: { exploration_comfort_moderate: 2 } },
      { id: "D", label: "Unsure", signalImpacts: { subject_clarity_low: 2 } }
    ]
  },
  
  {
    id: "BA_Y1_Q20",
    section: "Exploration & Curiosity",
    prompt: "Uncertainty about the future feels:",
    type: "single",
    options: [
      { id: "A", label: "Exciting", signalImpacts: { uncertainty_tolerance_high: 3, exploration_comfort_high: 2 } },
      { id: "B", label: "Manageable", signalImpacts: { uncertainty_tolerance_moderate: 2, exploration_comfort_moderate: 1 } },
      { id: "C", label: "Stressful", signalImpacts: { uncertainty_anxiety: 2, future_anxiety_high: 1 } },
      { id: "D", label: "Paralyzing", signalImpacts: { uncertainty_paralyzing: 3, future_anxiety_high: 2 } }
    ]
  },
  
  // ============================================================================
  // DOMAIN E: INITIATIVE & SELF-DIRECTION (4 Questions)
  // ============================================================================
  
  {
    id: "BA_Y1_Q21",
    section: "Initiative & Self-Direction",
    prompt: "When you're interested in something, you usually:",
    type: "single",
    options: [
      { id: "A", label: "Research deeply", signalImpacts: { research_initiative: 3, initiative_level_high: 2 } },
      { id: "B", label: "Try it out", signalImpacts: { try_it_out_initiative: 3, initiative_level_moderate: 2 } },
      { id: "C", label: "Ask others", signalImpacts: { ask_others_initiative: 2, initiative_level_moderate: 1 } },
      { id: "D", label: "Wait for guidance", signalImpacts: { wait_for_guidance: 2, initiative_level_low: 2 } }
    ]
  },
  
  {
    id: "BA_Y1_Q22",
    section: "Initiative & Self-Direction",
    prompt: "Your comfort with self-directed learning is:",
    type: "single",
    options: [
      { id: "A", label: "Very high", signalImpacts: { self_direction_very_high: 3, autonomy_comfort_high: 2 } },
      { id: "B", label: "Moderate", signalImpacts: { self_direction_moderate: 2, autonomy_comfort_moderate: 1 } },
      { id: "C", label: "Low", signalImpacts: { self_direction_low: 2, structure_preference_high: 1 } },
      { id: "D", label: "Very low", signalImpacts: { self_direction_low: 3, structure_preference_high: 2 } }
    ]
  },
  
  {
    id: "BA_Y1_Q23",
    section: "Initiative & Self-Direction",
    prompt: "When you face academic challenges, you usually:",
    type: "single",
    options: [
      { id: "A", label: "Figure it out yourself", signalImpacts: { problem_solving_strong: 3, initiative_level_high: 2 } },
      { id: "B", label: "Ask for help", signalImpacts: { problem_solving_moderate: 2, social_interest_moderate: 1 } },
      { id: "C", label: "Avoid it", signalImpacts: { problem_solving_avoidance: 2, initiative_level_low: 1 } },
      { id: "D", label: "Get stressed", signalImpacts: { problem_solving_stress: 2, academic_pressure_high: 1 } }
    ]
  },
  
  {
    id: "BA_Y1_Q24",
    section: "Initiative & Self-Direction",
    prompt: "Your motivation comes from:",
    type: "single",
    options: [
      { id: "A", label: "Internal interest", signalImpacts: { motivation_internal: 3, initiative_level_high: 1 } },
      { id: "B", label: "External validation", signalImpacts: { motivation_external: 3, structure_preference_high: 1 } },
      { id: "C", label: "Both", signalImpacts: { motivation_mixed: 2 } },
      { id: "D", label: "Unclear", signalImpacts: { motivation_unclear: 2 } }
    ]
  },
  
  // ============================================================================
  // DOMAIN F: SOCIAL & REAL-WORLD ORIENTATION (4 Questions)
  // ============================================================================
  
  {
    id: "BA_Y1_Q25",
    section: "Social & Real-World Orientation",
    prompt: "Your interest in social issues and current affairs is:",
    type: "single",
    options: [
      { id: "A", label: "Very high", signalImpacts: { social_interest_very_high: 3, impact_orientation_high: 2 } },
      { id: "B", label: "Moderate", signalImpacts: { social_interest_moderate: 2, impact_orientation_moderate: 1 } },
      { id: "C", label: "Low", signalImpacts: { social_interest_low: 2, impact_orientation_low: 1 } },
      { id: "D", label: "Minimal", signalImpacts: { social_interest_low: 3 } }
    ]
  },
  
  {
    id: "BA_Y1_Q26",
    section: "Social & Real-World Orientation",
    prompt: "You prefer learning that:",
    type: "single",
    options: [
      { id: "A", label: "Connects to real world", signalImpacts: { real_world_connection_high: 3, practical_comfort: 1 } },
      { id: "B", label: "Stays theoretical", signalImpacts: { theoretical_comfort: 3, real_world_connection_low: 1 } },
      { id: "C", label: "Both", signalImpacts: { balanced_learning: 2, real_world_connection_moderate: 1 } },
      { id: "D", label: "Unclear", signalImpacts: { subject_clarity_low: 1 } }
    ]
  },
  
  {
    id: "BA_Y1_Q27",
    section: "Social & Real-World Orientation",
    prompt: "Your comfort with discussing/debating ideas is:",
    type: "single",
    options: [
      { id: "A", label: "Very high", signalImpacts: { discussion_comfort_very_high: 3, social_interest_high: 1 } },
      { id: "B", label: "Moderate", signalImpacts: { discussion_comfort_moderate: 2, social_interest_moderate: 1 } },
      { id: "C", label: "Low", signalImpacts: { discussion_avoidance: 2, social_interest_low: 1 } },
      { id: "D", label: "Avoid", signalImpacts: { discussion_avoidance: 3, social_interest_low: 2 } }
    ]
  },
  
  {
    id: "BA_Y1_Q28",
    section: "Social & Real-World Orientation",
    prompt: "When you think about your future career, you value:",
    type: "single",
    options: [
      { id: "A", label: "Impact on society", signalImpacts: { impact_value: 3, impact_orientation_high: 2 } },
      { id: "B", label: "Stability and security", signalImpacts: { stability_value: 3, structure_comfort_high: 1 } },
      { id: "C", label: "Growth and learning", signalImpacts: { growth_value: 3, curiosity_level_high: 1 } },
      { id: "D", label: "Unclear", signalImpacts: { unclear_values: 2, value_clarity_low: 1 } }
    ]
  },
  
  // ============================================================================
  // DOMAIN G: STRUCTURE & DISCIPLINE (4 Questions)
  // ============================================================================
  
  {
    id: "BA_Y1_Q29",
    section: "Structure & Discipline",
    prompt: "Your comfort with structured routines is:",
    type: "single",
    options: [
      { id: "A", label: "Very high", signalImpacts: { structure_comfort_very_high: 3, routine_preference_high: 2 } },
      { id: "B", label: "Moderate", signalImpacts: { structure_comfort_moderate: 2, routine_preference_moderate: 1 } },
      { id: "C", label: "Low", signalImpacts: { structure_comfort_low: 2, flexible_schedule_preference: 1 } },
      { id: "D", label: "Prefer flexibility", signalImpacts: { flexible_schedule_preference: 3, structure_comfort_low: 2 } }
    ]
  },
  
  {
    id: "BA_Y1_Q30",
    section: "Structure & Discipline",
    prompt: "You prefer:",
    type: "single",
    options: [
      { id: "A", label: "Consistent daily routine", signalImpacts: { routine_preference_high: 3, structure_comfort_high: 2 } },
      { id: "B", label: "Flexible schedule", signalImpacts: { flexible_schedule_preference: 3, structure_comfort_low: 1 } },
      { id: "C", label: "Mix of both", signalImpacts: { routine_preference_moderate: 1, structure_comfort_moderate: 1 } },
      { id: "D", label: "Unclear", signalImpacts: { subject_clarity_low: 1 } }
    ]
  },
  
  {
    id: "BA_Y1_Q31",
    section: "Structure & Discipline",
    prompt: "Your ability to stick to commitments is:",
    type: "single",
    options: [
      { id: "A", label: "Very high", signalImpacts: { commitment_ability_very_high: 3, discipline_level_high: 2 } },
      { id: "B", label: "Moderate", signalImpacts: { commitment_ability_moderate: 2, discipline_level_moderate: 1 } },
      { id: "C", label: "Low", signalImpacts: { commitment_ability_low: 2, discipline_level_low: 1 } },
      { id: "D", label: "Struggle", signalImpacts: { commitment_ability_low: 3, discipline_level_low: 2 } }
    ]
  },
  
  {
    id: "BA_Y1_Q32",
    section: "Structure & Discipline",
    prompt: "When you have deadlines, you usually:",
    type: "single",
    options: [
      { id: "A", label: "Plan ahead", signalImpacts: { planning_style_ahead: 3, discipline_level_high: 2 } },
      { id: "B", label: "Work consistently", signalImpacts: { planning_style_consistent: 2, discipline_level_moderate: 1 } },
      { id: "C", label: "Procrastinate", signalImpacts: { planning_style_procrastination: 2, discipline_level_low: 1 } },
      { id: "D", label: "Get stressed", signalImpacts: { planning_style_stress: 2, academic_pressure_high: 1 } }
    ]
  },
  
  // ============================================================================
  // DOMAIN H: PASSION, INTERESTS & SKILLS FOCUS (8 Questions) - ENHANCED
  // ============================================================================
  
  {
    id: "BA_Y1_Q33",
    section: "Passion, Interests & Skills Focus",
    prompt: "Do you have a clear passion or strong interest?",
    type: "single",
    options: [
      { id: "A", label: "Yes, very clear", signalImpacts: { passion_identification_clear: 3, interest_clarity_high: 2 } },
      { id: "B", label: "Somewhat clear", signalImpacts: { passion_identification_moderate: 2, interest_clarity_moderate: 1 } },
      { id: "C", label: "Unclear", signalImpacts: { passion_identification_unclear: 2, interest_clarity_low: 1 } },
      { id: "D", label: "Not really", signalImpacts: { passion_identification_absent: 2, interest_clarity_very_low: 1 } }
    ]
  },
  
  {
    id: "BA_Y1_Q34",
    section: "Passion, Interests & Skills Focus",
    prompt: "What activities energize you most? (Select up to 2)",
    type: "multi",
    maxSelections: 2,
    options: [
      { id: "A", label: "Writing / Creating content", signalImpacts: { writing_passion: 3, creative_expression_high: 2, content_creation_passion: 2 } },
      { id: "B", label: "Reading / Research", signalImpacts: { reading_passion: 3, research_passion: 2, analytical_expression_high: 1 } },
      { id: "C", label: "Debating / Discussing", signalImpacts: { debating_passion: 3, discussion_comfort_high: 2, social_interest_high: 1 } },
      { id: "D", label: "Organizing / Leading", signalImpacts: { organizing_passion: 3, leadership_skills_interest: 2, organizational_skills_interest: 1 } }
    ]
  },
  
  {
    id: "BA_Y1_Q35",
    section: "Passion, Interests & Skills Focus",
    prompt: "What skills do you want to focus on building? (Select up to 2)",
    type: "multi",
    maxSelections: 2,
    options: [
      { id: "A", label: "Writing & Communication", signalImpacts: { communication_skills_interest: 3, writing_passion: 2, skills_focus_clear: 2 } },
      { id: "B", label: "Research & Analysis", signalImpacts: { research_skills_interest: 3, analytical_expression_high: 2, skills_focus_clear: 2 } },
      { id: "C", label: "Leadership & Organization", signalImpacts: { leadership_skills_interest: 3, organizational_skills_interest: 2, skills_focus_clear: 2 } },
      { id: "D", label: "Practical Application", signalImpacts: { practical_skills_interest: 3, practical_comfort: 2, skills_focus_clear: 2 } }
    ]
  },
  
  {
    id: "BA_Y1_Q36",
    section: "Passion, Interests & Skills Focus",
    prompt: "Your approach to building skills is:",
    type: "single",
    options: [
      { id: "A", label: "Very active - I actively seek opportunities", signalImpacts: { skill_building_active: 3, initiative_level_high: 2 } },
      { id: "B", label: "Moderate - I take opportunities when they come", signalImpacts: { skill_building_moderate: 2, initiative_level_moderate: 1 } },
      { id: "C", label: "Passive - I wait for guidance", signalImpacts: { skill_building_passive: 2, initiative_level_low: 1 } },
      { id: "D", label: "Avoid - I don't focus on skills", signalImpacts: { skill_building_avoidance: 2, skills_focus_absent: 2 } }
    ]
  }
];

