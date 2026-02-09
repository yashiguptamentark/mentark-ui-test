
import { BAY1Question } from './ba-general-y1/types';

export const genericQuestions: BAY1Question[] = [
    // ============================================================================
    // DOMAIN A: INTEREST DISCOVERY & ORIENTATION
    // ============================================================================

    {
        id: "GEN_Y1_Q1",
        section: "Interest Discovery & Orientation",
        prompt: "What primarily drew you to this course?",
        type: "single",
        options: [
            { id: "A", label: "Genuine interest in the subject matter", signalImpacts: { subject_affinity_early: 3 } },
            { id: "B", label: "Career prospects and stability", signalImpacts: { stability_value: 3 } },
            { id: "C", label: "Recommended by family/teachers", signalImpacts: { motivation_external: 3 } },
            { id: "D", label: "Not sure / Default option", signalImpacts: { subject_clarity_low: 2 } }
        ]
    },

    {
        id: "GEN_Y1_Q2",
        section: "Interest Discovery & Orientation",
        prompt: "How confident do you feel about your choice?",
        type: "single",
        options: [
            { id: "A", label: "Very confident", signalImpacts: { academic_confidence_high: 3 } },
            { id: "B", label: "Mostly confident", signalImpacts: { academic_confidence_moderate: 2 } },
            { id: "C", label: "Somewhat doubtful", signalImpacts: { academic_confidence_low: 2 } },
            { id: "D", label: "Very uncertain", signalImpacts: { academic_confidence_very_low: 3 } }
        ]
    },

    // ============================================================================
    // DOMAIN B: LEARNING STYLE
    // ============================================================================

    {
        id: "GEN_Y1_Q3",
        section: "Learning Style & Academic Engagement",
        prompt: "Which learning method works best for you?",
        type: "single",
        options: [
            { id: "A", label: "Understanding concepts & theory", signalImpacts: { theoretical_comfort: 3 } },
            { id: "B", label: "Practical application & examples", signalImpacts: { practical_comfort: 3 } },
            { id: "C", label: "Visual aids & diagrams", signalImpacts: { balanced_learning: 2 } },
            { id: "D", label: "Memorization & repetition", signalImpacts: { learning_engagement_moderate: 1 } }
        ]
    },

    {
        id: "GEN_Y1_Q4",
        section: "Learning Style & Academic Engagement",
        prompt: "How do you handle complex topics?",
        type: "single",
        options: [
            { id: "A", label: "Break them down step-by-step", signalImpacts: { problem_solving_strong: 3 } },
            { id: "B", label: "Look for real-world examples", signalImpacts: { real_world_connection_high: 3 } },
            { id: "C", label: "Discuss with peers/teachers", signalImpacts: { social_interest_high: 2 } },
            { id: "D", label: "Struggle / Avoid them", signalImpacts: { problem_solving_avoidance: 3 } }
        ]
    },

    // ============================================================================
    // DOMAIN C: TRANSITION & ADAPTATION
    // ============================================================================

    {
        id: "GEN_Y1_Q5",
        section: "Transition & Adaptation",
        prompt: "How are you finding the academic workload?",
        type: "single",
        options: [
            { id: "A", label: "Comfortable / Easy", signalImpacts: { academic_pressure_comfort: 3 } },
            { id: "B", label: "Manageable with effort", signalImpacts: { academic_pressure_moderate: 2 } },
            { id: "C", label: "Heavy / Stressful", signalImpacts: { academic_pressure_high: 2 } },
            { id: "D", label: "Overwhelming", signalImpacts: { academic_pressure_overwhelming: 3 } }
        ]
    },

    {
        id: "GEN_Y1_Q6",
        section: "Transition & Adaptation",
        prompt: "Your study routine is:",
        type: "single",
        options: [
            { id: "A", label: "Consistent and disciplined", signalImpacts: { routine_preference_high: 3 } },
            { id: "B", label: "Flexible but effective", signalImpacts: { flexible_schedule_preference: 2 } },
            { id: "C", label: "Inconsistent / Last minute", signalImpacts: { planning_style_procrastination: 2 } },
            { id: "D", label: "Non-existent", signalImpacts: { discipline_level_low: 3 } }
        ]
    },

    // ============================================================================
    // DOMAIN D: EXPLORATION & CURIOSITY
    // ============================================================================

    {
        id: "GEN_Y1_Q7",
        section: "Exploration & Curiosity",
        prompt: "When you encounter a new topic in your field:",
        type: "single",
        options: [
            { id: "A", label: "I explore it deeply immediately", signalImpacts: { curiosity_level_very_high: 3 } },
            { id: "B", label: "I note it down to check later", signalImpacts: { curiosity_level_moderate: 2 } },
            { id: "C", label: "I only learn what's required for exams", signalImpacts: { learning_engagement_moderate: 2 } },
            { id: "D", label: "I usually ignore it", signalImpacts: { curiosity_level_low: 3 } }
        ]
    },

    // ============================================================================
    // DOMAIN F: SOCIAL & REAL-WORLD ORIENTATION
    // ============================================================================

    {
        id: "GEN_Y1_Q8",
        section: "Social & Real-World Orientation",
        prompt: "How important is the real-world impact of your field to you?",
        type: "single",
        options: [
            { id: "A", label: "Very important - it drives me", signalImpacts: { impact_orientation_high: 3 } },
            { id: "B", label: "Important, but secondary to stability", signalImpacts: { impact_orientation_moderate: 2 } },
            { id: "C", label: "Not a major factor", signalImpacts: { impact_orientation_low: 2 } },
            { id: "D", label: "I haven't thought about it", signalImpacts: { value_clarity_low: 2 } }
        ]
    },

    // ============================================================================
    // DOMAIN G: STRUCTURE & DISCIPLINE
    // ============================================================================

    {
        id: "GEN_Y1_Q9",
        section: "Structure & Discipline",
        prompt: "How do you handle deadlines?",
        type: "single",
        options: [
            { id: "A", label: "I plan ahead and finish early", signalImpacts: { planning_style_ahead: 3 } },
            { id: "B", label: "I work consistently and finish on time", signalImpacts: { planning_style_consistent: 3 } },
            { id: "C", label: "I often rush at the last minute", signalImpacts: { planning_style_procrastination: 2 } },
            { id: "D", label: "I frequently miss them", signalImpacts: { discipline_level_low: 3 } }
        ]
    },

    // ============================================================================
    // DOMAIN H: PASSION & SKILLS
    // ============================================================================

    {
        id: "GEN_Y1_Q10",
        section: "Passion, Interests & Skills Focus",
        prompt: "Do you feel you are developing valuable skills?",
        type: "single",
        options: [
            { id: "A", label: "Yes, definitely", signalImpacts: { skills_focus_clear: 3 } },
            { id: "B", label: "Somewhat / Sometimes", signalImpacts: { skills_focus_moderate: 2 } },
            { id: "C", label: "Not really", signalImpacts: { skills_focus_unclear: 2 } },
            { id: "D", label: "I don't know what skills to focus on", signalImpacts: { skills_focus_absent: 3 } }
        ]
    }
];
