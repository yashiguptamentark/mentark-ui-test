/**
 * NEET 11TH STUDENTS DIAGNOSTIC QUESTIONS
 * 
 * Foundation-building, early advantage questions specifically designed for Class 11 students.
 * Focus: 10th foundation, critical thinking, psychology/dedication, subject understanding,
 * smart study strategies, and getting ahead early.
 * 
 * Total: 40 questions across 6 sections
 */

export type QuestionType = "single" | "multi";

export type QuestionOption = {
  label: string;
  value: string;
  tags: string[];
};

export type Question = {
  id: string;
  question: string;
  type: QuestionType;
  options: QuestionOption[];
  category: string;
  module: string;
  section: string;
};

export const neet11thDiagnosticQuestions: Question[] = [
  // SECTION 1 — 10th Foundation Assessment (8 Questions)
  {
    id: "f1",
    question: "How strong was your foundation in 10th grade Science?",
    type: "single",
    options: [
      { label: "Very strong - Scored 90%+", value: "very_strong", tags: ["strong_10th_foundation", "excellent_base"] },
      { label: "Strong - Scored 80-90%", value: "strong", tags: ["good_10th_foundation", "solid_base"] },
      { label: "Moderate - Scored 70-80%", value: "moderate", tags: ["moderate_10th_foundation", "average_base"] },
      { label: "Weak - Scored below 70%", value: "weak", tags: ["weak_10th_foundation", "poor_base"] },
    ],
    category: "10th Science Foundation",
    module: "foundation",
    section: "10th Foundation Assessment",
  },
  {
    id: "f2",
    question: "How well do you remember 10th grade Biology concepts?",
    type: "single",
    options: [
      { label: "Very well - Most concepts clear", value: "very_well", tags: ["strong_biology_10th", "good_retention"] },
      { label: "Moderately - Some concepts clear", value: "moderately", tags: ["moderate_biology_10th", "partial_retention"] },
      { label: "Poorly - Most concepts forgotten", value: "poorly", tags: ["weak_biology_10th", "poor_retention"] },
      { label: "Hardly remember anything", value: "hardly", tags: ["very_weak_biology_10th", "very_poor_retention"] },
    ],
    category: "10th Biology Retention",
    module: "foundation",
    section: "10th Foundation Assessment",
  },
  {
    id: "f3",
    question: "How comfortable are you with 10th grade Chemistry concepts?",
    type: "single",
    options: [
      { label: "Very comfortable", value: "very_comfortable", tags: ["strong_chemistry_10th", "good_understanding"] },
      { label: "Comfortable", value: "comfortable", tags: ["moderate_chemistry_10th", "decent_understanding"] },
      { label: "Uncomfortable", value: "uncomfortable", tags: ["weak_chemistry_10th", "poor_understanding"] },
      { label: "Very uncomfortable", value: "very_uncomfortable", tags: ["very_weak_chemistry_10th", "very_poor_understanding"] },
    ],
    category: "10th Chemistry Comfort",
    module: "foundation",
    section: "10th Foundation Assessment",
  },
  {
    id: "f4",
    question: "How strong was your 10th grade Physics foundation?",
    type: "single",
    options: [
      { label: "Very strong - Loved Physics", value: "very_strong", tags: ["strong_physics_10th", "excellent_physics_base"] },
      { label: "Strong - Understood most concepts", value: "strong", tags: ["good_physics_10th", "solid_physics_base"] },
      { label: "Moderate - Some concepts unclear", value: "moderate", tags: ["moderate_physics_10th", "average_physics_base"] },
      { label: "Weak - Struggled with Physics", value: "weak", tags: ["weak_physics_10th", "poor_physics_base"] },
    ],
    category: "10th Physics Foundation",
    module: "foundation",
    section: "10th Foundation Assessment",
  },
  {
    id: "f5",
    question: "Did you take 10th grade seriously for NEET preparation?",
    type: "single",
    options: [
      { label: "Yes, very seriously - Prepared from 10th", value: "very_seriously", tags: ["early_preparation", "high_dedication"] },
      { label: "Moderately - Focused on boards", value: "moderately", tags: ["moderate_preparation", "moderate_dedication"] },
      { label: "Not really - Just focused on passing", value: "not_really", tags: ["late_preparation", "low_dedication"] },
      { label: "No - Didn't think about NEET", value: "no", tags: ["very_late_preparation", "very_low_dedication"] },
    ],
    category: "10th Preparation Seriousness",
    module: "foundation",
    section: "10th Foundation Assessment",
  },
  {
    id: "f6",
    question: "How many hours per day did you study in 10th grade?",
    type: "single",
    options: [
      { label: "4+ hours daily", value: "four_plus", tags: ["high_study_hours_10th", "disciplined_10th"] },
      { label: "2-4 hours daily", value: "two_four", tags: ["moderate_study_hours_10th", "regular_10th"] },
      { label: "1-2 hours daily", value: "one_two", tags: ["low_study_hours_10th", "irregular_10th"] },
      { label: "Less than 1 hour or rarely", value: "under_one", tags: ["very_low_study_hours_10th", "very_irregular_10th"] },
    ],
    category: "10th Study Hours",
    module: "foundation",
    section: "10th Foundation Assessment",
  },
  {
    id: "f7",
    question: "What was your approach to learning in 10th grade?",
    type: "single",
    options: [
      { label: "Deep understanding - Focused on concepts", value: "deep", tags: ["conceptual_learner", "deep_understanding"] },
      { label: "Memorization - Focused on scoring", value: "memorization", tags: ["memory_learner", "surface_understanding"] },
      { label: "Mixed - Both understanding and memorization", value: "mixed", tags: ["balanced_learner", "moderate_understanding"] },
      { label: "Minimal - Just enough to pass", value: "minimal", tags: ["minimal_learner", "poor_understanding"] },
    ],
    category: "10th Learning Approach",
    module: "foundation",
    section: "10th Foundation Assessment",
  },
  {
    id: "f8",
    question: "How confident do you feel about your 10th foundation for NEET?",
    type: "single",
    options: [
      { label: "Very confident - Strong base", value: "very_confident", tags: ["high_confidence_10th", "strong_base"] },
      { label: "Confident - Good base", value: "confident", tags: ["moderate_confidence_10th", "decent_base"] },
      { label: "Somewhat confident - Need to strengthen", value: "somewhat_confident", tags: ["low_confidence_10th", "weak_base"] },
      { label: "Not confident - Weak base", value: "not_confident", tags: ["very_low_confidence_10th", "very_weak_base"] },
    ],
    category: "10th Foundation Confidence",
    module: "foundation",
    section: "10th Foundation Assessment",
  },

  // SECTION 2 — Critical Thinking & Problem Solving (7 Questions)
  {
    id: "ct1",
    question: "When you see a new problem, what's your first approach?",
    type: "single",
    options: [
      { label: "Analyze the concept and think logically", value: "analyze", tags: ["strong_critical_thinking", "logical_thinker"] },
      { label: "Try to recall similar problems", value: "recall", tags: ["moderate_critical_thinking", "pattern_recognizer"] },
      { label: "Guess or try random methods", value: "guess", tags: ["weak_critical_thinking", "poor_problem_solving"] },
      { label: "Feel stuck and give up quickly", value: "give_up", tags: ["very_weak_critical_thinking", "very_poor_problem_solving"] },
    ],
    category: "Problem-Solving Approach",
    module: "critical_thinking",
    section: "Critical Thinking & Problem Solving",
  },
  {
    id: "ct2",
    question: "How do you handle questions that require connecting multiple concepts?",
    type: "single",
    options: [
      { label: "Easily - I can connect concepts well", value: "easily", tags: ["strong_multi_concept", "excellent_integration"] },
      { label: "With effort - Can do with practice", value: "with_effort", tags: ["moderate_multi_concept", "decent_integration"] },
      { label: "Struggle - Find it difficult", value: "struggle", tags: ["weak_multi_concept", "poor_integration"] },
      { label: "Can't do - Too complex", value: "cant_do", tags: ["very_weak_multi_concept", "very_poor_integration"] },
    ],
    category: "Multi-Concept Integration",
    module: "critical_thinking",
    section: "Critical Thinking & Problem Solving",
  },
  {
    id: "ct3",
    question: "When you don't understand a concept, what do you do?",
    type: "single",
    options: [
      { label: "Break it down into smaller parts and analyze", value: "break_down", tags: ["strong_analytical_skill", "systematic_thinker"] },
      { label: "Ask teacher or search online", value: "ask_help", tags: ["moderate_analytical_skill", "seeks_help"] },
      { label: "Skip it and move on", value: "skip", tags: ["weak_analytical_skill", "avoidance"] },
      { label: "Memorize it without understanding", value: "memorize", tags: ["very_weak_analytical_skill", "surface_learning"] },
    ],
    category: "Concept Understanding Strategy",
    module: "critical_thinking",
    section: "Critical Thinking & Problem Solving",
  },
  {
    id: "ct4",
    question: "How do you approach Physics numerical problems?",
    type: "single",
    options: [
      { label: "Understand the concept first, then solve", value: "understand_first", tags: ["strong_physics_thinking", "conceptual_approach"] },
      { label: "Try to remember similar solved problems", value: "remember", tags: ["moderate_physics_thinking", "pattern_based"] },
      { label: "Plug in formulas randomly", value: "random_formulas", tags: ["weak_physics_thinking", "formula_dependent"] },
      { label: "Avoid numericals - Too difficult", value: "avoid", tags: ["very_weak_physics_thinking", "numerical_phobia"] },
    ],
    category: "Physics Numerical Approach",
    module: "critical_thinking",
    section: "Critical Thinking & Problem Solving",
  },
  {
    id: "ct5",
    question: "Can you explain a concept to someone else after learning it?",
    type: "single",
    options: [
      { label: "Yes, very clearly and confidently", value: "very_clearly", tags: ["strong_conceptual_clarity", "deep_understanding"] },
      { label: "Yes, but with some difficulty", value: "with_difficulty", tags: ["moderate_conceptual_clarity", "partial_understanding"] },
      { label: "No, I can solve but can't explain", value: "cant_explain", tags: ["weak_conceptual_clarity", "surface_understanding"] },
      { label: "No, I don't understand it myself", value: "dont_understand", tags: ["very_weak_conceptual_clarity", "very_poor_understanding"] },
    ],
    category: "Conceptual Clarity",
    module: "critical_thinking",
    section: "Critical Thinking & Problem Solving",
  },
  {
    id: "ct6",
    question: "How do you handle questions that seem tricky or confusing?",
    type: "single",
    options: [
      { label: "Enjoy the challenge - Love solving them", value: "enjoy", tags: ["strong_problem_solving", "enjoys_challenge"] },
      { label: "Try hard until I solve it", value: "try_hard", tags: ["moderate_problem_solving", "persistent"] },
      { label: "Get frustrated and skip", value: "frustrated", tags: ["weak_problem_solving", "low_persistence"] },
      { label: "Avoid such questions completely", value: "avoid", tags: ["very_weak_problem_solving", "very_low_persistence"] },
    ],
    category: "Tricky Question Handling",
    module: "critical_thinking",
    section: "Critical Thinking & Problem Solving",
  },
  {
    id: "ct7",
    question: "How quickly can you identify what a question is really asking?",
    type: "single",
    options: [
      { label: "Very quickly - Almost instantly", value: "very_quickly", tags: ["strong_question_analysis", "quick_thinker"] },
      { label: "Quickly - Within a few seconds", value: "quickly", tags: ["moderate_question_analysis", "decent_thinker"] },
      { label: "Slowly - Takes time to understand", value: "slowly", tags: ["weak_question_analysis", "slow_thinker"] },
      { label: "Very slowly - Often misread questions", value: "very_slowly", tags: ["very_weak_question_analysis", "very_slow_thinker"] },
    ],
    category: "Question Analysis Speed",
    module: "critical_thinking",
    section: "Critical Thinking & Problem Solving",
  },

  // SECTION 3 — Psychology, Seriousness & Dedication (7 Questions)
  {
    id: "p1",
    question: "How serious are you about NEET preparation right now?",
    type: "single",
    options: [
      { label: "Extremely serious - It's my top priority", value: "extremely", tags: ["very_high_seriousness", "top_priority"] },
      { label: "Very serious - Very important to me", value: "very", tags: ["high_seriousness", "high_priority"] },
      { label: "Moderately serious - Important but not urgent", value: "moderately", tags: ["moderate_seriousness", "moderate_priority"] },
      { label: "Not very serious - Just exploring", value: "not_very", tags: ["low_seriousness", "low_priority"] },
    ],
    category: "Current Seriousness",
    module: "psychology",
    section: "Psychology, Seriousness & Dedication",
  },
  {
    id: "p2",
    question: "How dedicated are you to studying daily?",
    type: "single",
    options: [
      { label: "Highly dedicated - Study every day without fail", value: "highly", tags: ["very_high_dedication", "daily_consistency"] },
      { label: "Dedicated - Study most days", value: "dedicated", tags: ["high_dedication", "regular_consistency"] },
      { label: "Moderately dedicated - Study when I feel like", value: "moderately", tags: ["moderate_dedication", "irregular_consistency"] },
      { label: "Not dedicated - Rarely study", value: "not_dedicated", tags: ["low_dedication", "very_irregular_consistency"] },
    ],
    category: "Study Dedication",
    module: "psychology",
    section: "Psychology, Seriousness & Dedication",
  },
  {
    id: "p3",
    question: "What motivates you to prepare for NEET?",
    type: "single",
    options: [
      { label: "Dream of becoming a doctor", value: "dream", tags: ["intrinsic_motivation", "goal_oriented"] },
      { label: "Family expectations", value: "family", tags: ["external_motivation", "family_pressure"] },
      { label: "Peer competition", value: "peer", tags: ["external_motivation", "social_pressure"] },
      { label: "Not sure yet - Still exploring", value: "not_sure", tags: ["low_motivation", "uncertain"] },
    ],
    category: "Motivation Source",
    module: "psychology",
    section: "Psychology, Seriousness & Dedication",
  },
  {
    id: "p4",
    question: "How do you feel when you see others preparing more than you?",
    type: "single",
    options: [
      { label: "Motivated to work harder", value: "motivated", tags: ["positive_peer_comparison", "growth_mindset"] },
      { label: "Pressured but manage it", value: "pressured_managed", tags: ["moderate_peer_pressure", "managed_stress"] },
      { label: "Stressed and anxious", value: "stressed", tags: ["high_peer_pressure", "anxiety"] },
      { label: "Don't care - Focus on myself", value: "dont_care", tags: ["independent_mindset", "self_focused"] },
    ],
    category: "Peer Comparison Response",
    module: "psychology",
    section: "Psychology, Seriousness & Dedication",
  },
  {
    id: "p5",
    question: "How do you handle setbacks in your preparation?",
    type: "single",
    options: [
      { label: "Learn from it and improve", value: "learn", tags: ["resilient", "growth_mindset"] },
      { label: "Feel disappointed but continue", value: "disappointed_continue", tags: ["moderate_resilience", "persistent"] },
      { label: "Feel demotivated", value: "demotivated", tags: ["low_resilience", "fragile_mindset"] },
      { label: "Give up temporarily", value: "give_up", tags: ["very_low_resilience", "defeatist_mindset"] },
    ],
    category: "Setback Handling",
    module: "psychology",
    section: "Psychology, Seriousness & Dedication",
  },
  {
    id: "p6",
    question: "How important is it for you to get ahead of your peers?",
    type: "single",
    options: [
      { label: "Very important - I want to be ahead", value: "very_important", tags: ["high_competitiveness", "ambitious"] },
      { label: "Important - Want to stay competitive", value: "important", tags: ["moderate_competitiveness", "competitive"] },
      { label: "Not very important - Just want to do well", value: "not_very", tags: ["low_competitiveness", "moderate_ambition"] },
      { label: "Not important - Just want to pass", value: "not_important", tags: ["very_low_competitiveness", "low_ambition"] },
    ],
    category: "Competitiveness",
    module: "psychology",
    section: "Psychology, Seriousness & Dedication",
  },
  {
    id: "p7",
    question: "How do you prioritize NEET prep vs other activities?",
    type: "single",
    options: [
      { label: "NEET is top priority - Everything else secondary", value: "top_priority", tags: ["very_high_priority", "focused"] },
      { label: "NEET is important - Balance with other activities", value: "important", tags: ["high_priority", "balanced"] },
      { label: "NEET is one of many priorities", value: "one_of_many", tags: ["moderate_priority", "distracted"] },
      { label: "Other activities are more important", value: "other_important", tags: ["low_priority", "very_distracted"] },
    ],
    category: "Priority Management",
    module: "psychology",
    section: "Psychology, Seriousness & Dedication",
  },

  // SECTION 4 — Current Subject Understanding (11th) (8 Questions)
  {
    id: "s1",
    question: "How much of 11th Biology have you completed so far?",
    type: "single",
    options: [
      { label: "80-100%", value: "eighty_hundred", tags: ["high_biology_progress", "ahead_biology"] },
      { label: "60-80%", value: "sixty_eighty", tags: ["moderate_biology_progress", "on_track_biology"] },
      { label: "40-60%", value: "forty_sixty", tags: ["low_biology_progress", "behind_biology"] },
      { label: "Less than 40%", value: "under_forty", tags: ["very_low_biology_progress", "significantly_behind_biology"] },
    ],
    category: "11th Biology Progress",
    module: "subject_understanding",
    section: "Current Subject Understanding (11th)",
  },
  {
    id: "s2",
    question: "How clear are 11th Biology concepts for you?",
    type: "single",
    options: [
      { label: "Very clear - I understand deeply", value: "very_clear", tags: ["strong_biology_understanding", "deep_biology"] },
      { label: "Mostly clear - Some confusion", value: "mostly_clear", tags: ["moderate_biology_understanding", "partial_biology"] },
      { label: "Confusing - Hard to understand", value: "confusing", tags: ["weak_biology_understanding", "poor_biology"] },
      { label: "Very confusing - Don't understand", value: "very_confusing", tags: ["very_weak_biology_understanding", "very_poor_biology"] },
    ],
    category: "11th Biology Clarity",
    module: "subject_understanding",
    section: "Current Subject Understanding (11th)",
  },
  {
    id: "s3",
    question: "How much of 11th Chemistry have you completed so far?",
    type: "single",
    options: [
      { label: "80-100%", value: "eighty_hundred", tags: ["high_chemistry_progress", "ahead_chemistry"] },
      { label: "60-80%", value: "sixty_eighty", tags: ["moderate_chemistry_progress", "on_track_chemistry"] },
      { label: "40-60%", value: "forty_sixty", tags: ["low_chemistry_progress", "behind_chemistry"] },
      { label: "Less than 40%", value: "under_forty", tags: ["very_low_chemistry_progress", "significantly_behind_chemistry"] },
    ],
    category: "11th Chemistry Progress",
    module: "subject_understanding",
    section: "Current Subject Understanding (11th)",
  },
  {
    id: "s4",
    question: "How clear are 11th Chemistry concepts (especially Organic)?",
    type: "single",
    options: [
      { label: "Very clear - I love Chemistry", value: "very_clear", tags: ["strong_chemistry_understanding", "deep_chemistry"] },
      { label: "Mostly clear - Some confusion", value: "mostly_clear", tags: ["moderate_chemistry_understanding", "partial_chemistry"] },
      { label: "Confusing - Mechanisms are tough", value: "confusing", tags: ["weak_chemistry_understanding", "poor_chemistry"] },
      { label: "Very confusing - Don't understand", value: "very_confusing", tags: ["very_weak_chemistry_understanding", "very_poor_chemistry"] },
    ],
    category: "11th Chemistry Clarity",
    module: "subject_understanding",
    section: "Current Subject Understanding (11th)",
  },
  {
    id: "s5",
    question: "How much of 11th Physics have you completed so far?",
    type: "single",
    options: [
      { label: "80-100%", value: "eighty_hundred", tags: ["high_physics_progress", "ahead_physics"] },
      { label: "60-80%", value: "sixty_eighty", tags: ["moderate_physics_progress", "on_track_physics"] },
      { label: "40-60%", value: "forty_sixty", tags: ["low_physics_progress", "behind_physics"] },
      { label: "Less than 40%", value: "under_forty", tags: ["very_low_physics_progress", "significantly_behind_physics"] },
    ],
    category: "11th Physics Progress",
    module: "subject_understanding",
    section: "Current Subject Understanding (11th)",
  },
  {
    id: "s6",
    question: "How comfortable are you with 11th Physics numericals?",
    type: "single",
    options: [
      { label: "Very comfortable - I enjoy solving them", value: "very_comfortable", tags: ["strong_physics_numericals", "enjoys_physics"] },
      { label: "Comfortable - Can solve most", value: "comfortable", tags: ["moderate_physics_numericals", "decent_physics"] },
      { label: "Uncomfortable - Struggle with many", value: "uncomfortable", tags: ["weak_physics_numericals", "poor_physics"] },
      { label: "Very uncomfortable - Mostly guess", value: "very_uncomfortable", tags: ["very_weak_physics_numericals", "very_poor_physics"] },
    ],
    category: "11th Physics Numerical Comfort",
    module: "subject_understanding",
    section: "Current Subject Understanding (11th)",
  },
  {
    id: "s7",
    question: "Which subjects feel challenging in 11th? (Select all that apply)",
    type: "multi",
    options: [
      { label: "Biology - Too much to memorize", value: "biology", tags: ["biology_challenge", "memory_issue"] },
      { label: "Chemistry - Mechanisms are complex", value: "chemistry", tags: ["chemistry_challenge", "concept_issue"] },
      { label: "Physics - Numericals are tough", value: "physics", tags: ["physics_challenge", "problem_solving_issue"] },
    ],
    category: "Challenging Subjects",
    module: "subject_understanding",
    section: "Current Subject Understanding (11th)",
  },
  {
    id: "s8",
    question: "How do you feel about your overall 11th preparation?",
    type: "single",
    options: [
      { label: "Confident - I'm on track", value: "confident", tags: ["high_confidence_11th", "on_track"] },
      { label: "Somewhat confident - Need to work harder", value: "somewhat_confident", tags: ["moderate_confidence_11th", "needs_work"] },
      { label: "Worried - Not sure if I'm doing enough", value: "worried", tags: ["low_confidence_11th", "behind"] },
      { label: "Very worried - Feel lost", value: "very_worried", tags: ["very_low_confidence_11th", "very_behind"] },
    ],
    category: "Overall 11th Preparation Confidence",
    module: "subject_understanding",
    section: "Current Subject Understanding (11th)",
  },

  // SECTION 5 — Smart Study Strategies (5 Questions)
  {
    id: "ss1",
    question: "How do you currently study?",
    type: "single",
    options: [
      { label: "Strategic - Focus on important topics first", value: "strategic", tags: ["smart_study", "strategic_learner"] },
      { label: "Systematic - Complete everything in order", value: "systematic", tags: ["moderate_smart_study", "systematic_learner"] },
      { label: "Random - Study whatever I feel like", value: "random", tags: ["poor_smart_study", "random_learner"] },
      { label: "No clear method - Just study randomly", value: "no_method", tags: ["very_poor_smart_study", "no_strategy"] },
    ],
    category: "Current Study Method",
    module: "smart_study",
    section: "Smart Study Strategies",
  },
  {
    id: "ss2",
    question: "How do you prioritize which chapters to study?",
    type: "single",
    options: [
      { label: "Based on NEET weightage and importance", value: "weightage", tags: ["strategic_prioritization", "efficiency_focused"] },
      { label: "Based on my weaknesses", value: "weaknesses", tags: ["gap_focused_prioritization", "improvement_focused"] },
      { label: "Based on what I like", value: "preference", tags: ["comfort_zone_prioritization", "avoidance_issue"] },
      { label: "No clear priority - Study randomly", value: "random", tags: ["no_prioritization", "poor_strategy"] },
    ],
    category: "Chapter Prioritization Method",
    module: "smart_study",
    section: "Smart Study Strategies",
  },
  {
    id: "ss3",
    question: "How do you revise what you've learned?",
    type: "single",
    options: [
      { label: "Regular revision schedule - Daily/weekly", value: "regular", tags: ["good_revision_strategy", "consistent_revision"] },
      { label: "Periodic revision - Monthly or before tests", value: "periodic", tags: ["moderate_revision_strategy", "irregular_revision"] },
      { label: "Rarely revise - Only when needed", value: "rarely", tags: ["poor_revision_strategy", "minimal_revision"] },
      { label: "Never revise - Just move forward", value: "never", tags: ["very_poor_revision_strategy", "no_revision"] },
    ],
    category: "Revision Strategy",
    module: "smart_study",
    section: "Smart Study Strategies",
  },
  {
    id: "ss4",
    question: "How do you learn new concepts?",
    type: "single",
    options: [
      { label: "Understand concept first, then practice", value: "understand_first", tags: ["smart_learning", "conceptual_approach"] },
      { label: "Practice questions first, then understand", value: "practice_first", tags: ["moderate_smart_learning", "practice_based"] },
      { label: "Just memorize without understanding", value: "memorize", tags: ["poor_smart_learning", "memorization_approach"] },
      { label: "No clear method - Just read and hope", value: "no_method", tags: ["very_poor_smart_learning", "no_method"] },
    ],
    category: "Learning Method",
    module: "smart_study",
    section: "Smart Study Strategies",
  },
  {
    id: "ss5",
    question: "How do you use your study time efficiently?",
    type: "single",
    options: [
      { label: "Very efficiently - Plan and execute well", value: "very_efficiently", tags: ["high_time_efficiency", "excellent_planning"] },
      { label: "Efficiently - Most time is productive", value: "efficiently", tags: ["moderate_time_efficiency", "good_planning"] },
      { label: "Inefficiently - Waste a lot of time", value: "inefficiently", tags: ["low_time_efficiency", "poor_planning"] },
      { label: "Very inefficiently - Most time wasted", value: "very_inefficiently", tags: ["very_low_time_efficiency", "very_poor_planning"] },
    ],
    category: "Time Efficiency",
    module: "smart_study",
    section: "Smart Study Strategies",
  },

  // SECTION 6 — Getting Ahead Early (5 Questions)
  {
    id: "ga1",
    question: "How important is it for you to get ahead of the syllabus?",
    type: "single",
    options: [
      { label: "Very important - Want to finish early", value: "very_important", tags: ["high_advancement_desire", "ambitious"] },
      { label: "Important - Want to stay ahead", value: "important", tags: ["moderate_advancement_desire", "competitive"] },
      { label: "Not very important - Just stay on track", value: "not_very", tags: ["low_advancement_desire", "moderate_ambition"] },
      { label: "Not important - Just want to pass", value: "not_important", tags: ["very_low_advancement_desire", "low_ambition"] },
    ],
    category: "Advancement Desire",
    module: "early_advantage",
    section: "Getting Ahead Early",
  },
  {
    id: "ga2",
    question: "Have you started preparing for NEET beyond 11th syllabus?",
    type: "single",
    options: [
      { label: "Yes - Already started 12th topics", value: "yes_12th", tags: ["very_early_preparation", "highly_advanced"] },
      { label: "Yes - Started NEET-specific prep", value: "yes_neet", tags: ["early_preparation", "advanced"] },
      { label: "No - Just focusing on 11th", value: "no_just_11th", tags: ["on_track_preparation", "normal"] },
      { label: "No - Haven't even started 11th properly", value: "no_not_started", tags: ["late_preparation", "behind"] },
    ],
    category: "Early Preparation Status",
    module: "early_advantage",
    section: "Getting Ahead Early",
  },
  {
    id: "ga3",
    question: "How do you plan to get ahead in your preparation?",
    type: "single",
    options: [
      { label: "Complete 11th early and start 12th", value: "complete_early", tags: ["strategic_advancement", "early_completion"] },
      { label: "Study extra hours daily", value: "extra_hours", tags: ["time_based_advancement", "dedicated"] },
      { label: "Focus on high-weightage topics first", value: "weightage_first", tags: ["smart_advancement", "strategic"] },
      { label: "Haven't planned yet", value: "no_plan", tags: ["no_advancement_plan", "unplanned"] },
    ],
    category: "Advancement Strategy",
    module: "early_advantage",
    section: "Getting Ahead Early",
  },
  {
    id: "ga4",
    question: "How do you feel about starting NEET prep early (in 11th)?",
    type: "single",
    options: [
      { label: "Very positive - Gives me advantage", value: "very_positive", tags: ["high_early_prep_attitude", "advantage_seeker"] },
      { label: "Positive - Good to start early", value: "positive", tags: ["moderate_early_prep_attitude", "early_starter"] },
      { label: "Neutral - Doesn't matter much", value: "neutral", tags: ["low_early_prep_attitude", "neutral"] },
      { label: "Negative - Too early, will forget", value: "negative", tags: ["very_low_early_prep_attitude", "late_starter"] },
    ],
    category: "Early Preparation Attitude",
    module: "early_advantage",
    section: "Getting Ahead Early",
  },
  {
    id: "ga5",
    question: "What's your goal for 11th grade NEET preparation?",
    type: "single",
    options: [
      { label: "Complete 11th + start 12th", value: "complete_plus_12th", tags: ["very_ambitious_goal", "highly_advanced"] },
      { label: "Complete 11th thoroughly", value: "complete_11th", tags: ["ambitious_goal", "advanced"] },
      { label: "Complete most of 11th", value: "most_11th", tags: ["moderate_goal", "normal"] },
      { label: "Just keep up with school", value: "just_school", tags: ["low_goal", "minimal"] },
    ],
    category: "11th Grade Goal",
    module: "early_advantage",
    section: "Getting Ahead Early",
  },
];

