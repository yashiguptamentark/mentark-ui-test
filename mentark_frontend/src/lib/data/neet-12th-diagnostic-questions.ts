/**
 * NEET 12TH STUDENTS DIAGNOSTIC QUESTIONS
 * 
 * Time-aware, forward-looking questions specifically designed for Class 12 students
 * preparing for their first NEET attempt. These questions understand the unique challenges
 * of balancing board exams, limited time, and building a strong foundation.
 * 
 * Total: 38 questions across 5 sections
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

export const neet12thDiagnosticQuestions: Question[] = [
  // SECTION 1 — Current Academic Foundation (10 Questions)
  {
    id: "c1",
    question: "What percentage of 11th syllabus do you feel confident about?",
    type: "single",
    options: [
      { label: "80-100%", value: "eighty_hundred", tags: ["strong_11th_foundation", "good_retention"] },
      { label: "60-80%", value: "sixty_eighty", tags: ["moderate_11th_foundation", "some_gaps"] },
      { label: "40-60%", value: "forty_sixty", tags: ["weak_11th_foundation", "significant_gaps"] },
      { label: "Less than 40%", value: "under_forty", tags: ["very_weak_11th_foundation", "major_gaps"] },
    ],
    category: "11th Syllabus Confidence",
    module: "foundation",
    section: "Current Academic Foundation",
  },
  {
    id: "c2",
    question: "What percentage of 12th syllabus have you completed so far?",
    type: "single",
    options: [
      { label: "80-100%", value: "eighty_hundred", tags: ["high_12th_progress", "ahead_of_schedule"] },
      { label: "60-80%", value: "sixty_eighty", tags: ["moderate_12th_progress", "on_track"] },
      { label: "40-60%", value: "forty_sixty", tags: ["low_12th_progress", "behind_schedule"] },
      { label: "Less than 40%", value: "under_forty", tags: ["very_low_12th_progress", "significantly_behind"] },
    ],
    category: "12th Syllabus Progress",
    module: "foundation",
    section: "Current Academic Foundation",
  },
  {
    id: "c3",
    question: "Which subject feels the MOST stable for NEET right now?",
    type: "single",
    options: [
      { label: "Biology", value: "biology", tags: ["strong_biology", "subject_strength"] },
      { label: "Chemistry (Organic)", value: "organic_chemistry", tags: ["strong_chemistry", "subject_strength"] },
      { label: "Chemistry (Physical/Inorganic)", value: "physical_chemistry", tags: ["strong_chemistry", "subject_strength"] },
      { label: "Physics", value: "physics", tags: ["strong_physics", "subject_strength"] },
      { label: "None feel stable", value: "none_stable", tags: ["weak_all_subjects", "foundation_issue"] },
    ],
    category: "Subject Stability",
    module: "foundation",
    section: "Current Academic Foundation",
  },
  {
    id: "c4",
    question: "Which subjects worry you for NEET? (Select all that apply)",
    type: "multi",
    options: [
      { label: "Biology (too much to memorize)", value: "biology_memory", tags: ["weak_biology", "retention_concern"] },
      { label: "Physics (numericals are tough)", value: "physics_numericals", tags: ["weak_physics", "problem_solving_concern"] },
      { label: "Organic Chemistry (mechanisms)", value: "organic_mechanisms", tags: ["weak_chemistry", "concept_concern"] },
      { label: "Physical/Inorganic Chemistry", value: "physical_inorganic", tags: ["weak_chemistry", "concept_concern"] },
    ],
    category: "Subject Concerns",
    module: "foundation",
    section: "Current Academic Foundation",
  },
  {
    id: "c5",
    question: "How is your memory retention for Biology chapters?",
    type: "single",
    options: [
      { label: "Strong - I remember most of it", value: "strong", tags: ["strong_biology", "good_retention"] },
      { label: "Moderate - Some chapters stick, others don't", value: "moderate", tags: ["moderate_biology", "inconsistent_retention"] },
      { label: "Weak - I forget quickly", value: "weak", tags: ["weak_biology", "poor_retention"] },
      { label: "Very weak - Hard to retain anything", value: "very_weak", tags: ["very_weak_biology", "very_poor_retention"] },
    ],
    category: "Biology Retention",
    module: "foundation",
    section: "Current Academic Foundation",
  },
  {
    id: "c6",
    question: "How comfortable are you with Physics numericals?",
    type: "single",
    options: [
      { label: "Very comfortable - I enjoy solving them", value: "very_comfortable", tags: ["strong_physics", "good_problem_solving"] },
      { label: "Comfortable - Can solve most", value: "comfortable", tags: ["strong_physics", "decent_problem_solving"] },
      { label: "Uncomfortable - Struggle with many", value: "uncomfortable", tags: ["weak_physics", "poor_problem_solving"] },
      { label: "Very uncomfortable - Mostly guess", value: "very_uncomfortable", tags: ["very_weak_physics", "very_poor_problem_solving"] },
    ],
    category: "Physics Numerical Comfort",
    module: "foundation",
    section: "Current Academic Foundation",
  },
  {
    id: "c7",
    question: "How clear are Organic Chemistry mechanisms for you?",
    type: "single",
    options: [
      { label: "Very clear - I understand the logic", value: "very_clear", tags: ["strong_chemistry", "good_conceptual_understanding"] },
      { label: "Mostly clear - Some confusion", value: "mostly_clear", tags: ["moderate_chemistry", "partial_understanding"] },
      { label: "Confusing - Hard to follow", value: "confusing", tags: ["weak_chemistry", "poor_conceptual_understanding"] },
      { label: "Very confusing - Don't understand at all", value: "very_confusing", tags: ["very_weak_chemistry", "very_poor_understanding"] },
    ],
    category: "Organic Chemistry Clarity",
    module: "foundation",
    section: "Current Academic Foundation",
  },
  {
    id: "c8",
    question: "What's your current average score in NEET mock tests?",
    type: "single",
    options: [
      { label: "600+", value: "six_hundred_plus", tags: ["high_mock_score", "strong_preparation"] },
      { label: "500-600", value: "five_six_hundred", tags: ["moderate_mock_score", "decent_preparation"] },
      { label: "400-500", value: "four_five_hundred", tags: ["low_mock_score", "weak_preparation"] },
      { label: "Less than 400", value: "under_four_hundred", tags: ["very_low_mock_score", "very_weak_preparation"] },
      { label: "Haven't taken mocks yet", value: "no_mocks", tags: ["no_mock_data", "unknown_readiness"] },
    ],
    category: "Current Mock Performance",
    module: "foundation",
    section: "Current Academic Foundation",
  },
  {
    id: "c9",
    question: "How many full-length NEET mock tests have you taken?",
    type: "single",
    options: [
      { label: "10+ mocks", value: "ten_plus", tags: ["high_mock_practice", "good_exam_exposure"] },
      { label: "5-10 mocks", value: "five_ten", tags: ["moderate_mock_practice", "some_exam_exposure"] },
      { label: "1-5 mocks", value: "one_five", tags: ["low_mock_practice", "limited_exam_exposure"] },
      { label: "No mocks yet", value: "no_mocks", tags: ["no_mock_practice", "no_exam_exposure"] },
    ],
    category: "Mock Test Experience",
    module: "foundation",
    section: "Current Academic Foundation",
  },
  {
    id: "c10",
    question: "How do you feel about your overall NEET preparation right now?",
    type: "single",
    options: [
      { label: "Confident - I'm on track", value: "confident", tags: ["high_confidence", "positive_mindset"] },
      { label: "Somewhat confident - Need to work harder", value: "somewhat_confident", tags: ["moderate_confidence", "realistic_mindset"] },
      { label: "Worried - Not sure if I'll make it", value: "worried", tags: ["low_confidence", "anxious_mindset"] },
      { label: "Very worried - Feel overwhelmed", value: "very_worried", tags: ["very_low_confidence", "overwhelmed_mindset"] },
    ],
    category: "Overall Preparation Confidence",
    module: "foundation",
    section: "Current Academic Foundation",
  },

  // SECTION 2 — Time Management & Balance (8 Questions)
  {
    id: "t1",
    question: "How are you balancing your board exam preparation with NEET prep?",
    type: "single",
    options: [
      { label: "Focusing 80%+ on NEET, boards secondary", value: "neet_focused", tags: ["neet_priority", "strategic_balance"] },
      { label: "Balancing 60-40 (NEET-Boards)", value: "balanced", tags: ["balanced_approach", "dual_focus"] },
      { label: "Equal time to both", value: "equal_time", tags: ["equal_balance", "moderate_balance"] },
      { label: "More focus on boards, NEET secondary", value: "boards_focused", tags: ["boards_priority", "neet_neglected"] },
    ],
    category: "Board-NEET Balance",
    module: "time_management",
    section: "Time Management & Balance",
  },
  {
    id: "t2",
    question: "How many hours per day can you dedicate to NEET prep (excluding boards)?",
    type: "single",
    options: [
      { label: "6+ hours", value: "six_plus", tags: ["high_study_hours", "dedicated_prep"] },
      { label: "4-6 hours", value: "four_six", tags: ["moderate_study_hours", "consistent_prep"] },
      { label: "2-4 hours", value: "two_four", tags: ["low_study_hours", "limited_prep"] },
      { label: "Less than 2 hours", value: "under_two", tags: ["very_low_study_hours", "insufficient_prep"] },
    ],
    category: "Daily Study Hours",
    module: "time_management",
    section: "Time Management & Balance",
  },
  {
    id: "t3",
    question: "How do you utilize your weekends for NEET prep?",
    type: "single",
    options: [
      { label: "Full day dedicated to NEET (8+ hours)", value: "full_day", tags: ["high_weekend_utilization", "maximized_time"] },
      { label: "Half day for NEET (4-6 hours)", value: "half_day", tags: ["moderate_weekend_utilization", "balanced_weekend"] },
      { label: "Few hours only (2-4 hours)", value: "few_hours", tags: ["low_weekend_utilization", "underutilized_weekend"] },
      { label: "Rarely study on weekends", value: "rarely", tags: ["very_low_weekend_utilization", "wasted_weekend"] },
    ],
    category: "Weekend Utilization",
    module: "time_management",
    section: "Time Management & Balance",
  },
  {
    id: "t4",
    question: "How often do you revise previously studied chapters?",
    type: "single",
    options: [
      { label: "Daily revision of old topics", value: "daily", tags: ["high_revision_frequency", "good_retention_strategy"] },
      { label: "Weekly revision", value: "weekly", tags: ["moderate_revision_frequency", "decent_retention_strategy"] },
      { label: "Monthly or before mocks", value: "monthly", tags: ["low_revision_frequency", "poor_retention_strategy"] },
      { label: "Rarely revise", value: "rarely", tags: ["very_low_revision_frequency", "very_poor_retention_strategy"] },
    ],
    category: "Revision Frequency",
    module: "time_management",
    section: "Time Management & Balance",
  },
  {
    id: "t5",
    question: "How do you manage your study schedule?",
    type: "single",
    options: [
      { label: "Strict timetable - Follow it daily", value: "strict", tags: ["high_discipline", "good_time_management"] },
      { label: "Flexible schedule - Adjust as needed", value: "flexible", tags: ["moderate_discipline", "adaptive_management"] },
      { label: "No fixed schedule - Study randomly", value: "random", tags: ["low_discipline", "poor_time_management"] },
      { label: "No schedule at all", value: "no_schedule", tags: ["very_low_discipline", "very_poor_time_management"] },
    ],
    category: "Schedule Management",
    module: "time_management",
    section: "Time Management & Balance",
  },
  {
    id: "t6",
    question: "What distracts you during study time? (Select all that apply)",
    type: "multi",
    options: [
      { label: "Phone/social media", value: "phone", tags: ["phone_distraction", "focus_issue"] },
      { label: "Friends/peer pressure", value: "friends", tags: ["social_distraction", "peer_pressure"] },
      { label: "Family responsibilities", value: "family", tags: ["family_distraction", "responsibility_conflict"] },
      { label: "Worry/stress about exams", value: "worry", tags: ["mental_distraction", "anxiety_issue"] },
    ],
    category: "Distraction Sources",
    module: "time_management",
    section: "Time Management & Balance",
  },
  {
    id: "t7",
    question: "How do you feel about the time remaining for NEET?",
    type: "single",
    options: [
      { label: "Plenty of time - I'm confident", value: "plenty", tags: ["time_optimism", "low_time_pressure"] },
      { label: "Enough time if I work hard", value: "enough", tags: ["time_realism", "moderate_time_pressure"] },
      { label: "Running out of time - Need to hurry", value: "running_out", tags: ["time_anxiety", "high_time_pressure"] },
      { label: "Very little time - Feeling panicked", value: "very_little", tags: ["time_panic", "very_high_time_pressure"] },
    ],
    category: "Time Perception",
    module: "time_management",
    section: "Time Management & Balance",
  },
  {
    id: "t8",
    question: "How do you prioritize which chapters to study?",
    type: "single",
    options: [
      { label: "Based on NEET weightage", value: "weightage", tags: ["strategic_prioritization", "efficiency_focus"] },
      { label: "Based on my weaknesses", value: "weaknesses", tags: ["gap_focused_prioritization", "improvement_focus"] },
      { label: "Based on what I like", value: "preference", tags: ["comfort_zone_prioritization", "avoidance_issue"] },
      { label: "No clear priority - Study randomly", value: "random", tags: ["no_prioritization", "poor_strategy"] },
    ],
    category: "Chapter Prioritization",
    module: "time_management",
    section: "Time Management & Balance",
  },

  // SECTION 3 — Early Gap Identification (8 Questions)
  {
    id: "g1",
    question: "Which chapters do you avoid because they seem difficult? (Select all that apply)",
    type: "multi",
    options: [
      { label: "Physics numerical-heavy chapters", value: "physics_numericals", tags: ["chapter_avoidance", "physics_weakness"] },
      { label: "Organic Chemistry mechanisms", value: "organic_mechanisms", tags: ["chapter_avoidance", "chemistry_weakness"] },
      { label: "Long Biology chapters", value: "biology_long", tags: ["chapter_avoidance", "biology_weakness"] },
    ],
    category: "Chapter Avoidance",
    module: "gaps",
    section: "Early Gap Identification",
  },
  {
    id: "g2",
    question: "What are your weaknesses in NEET preparation? (Select all that apply)",
    type: "multi",
    options: [
      { label: "Incomplete syllabus coverage", value: "incomplete_syllabus", tags: ["syllabus_gap", "coverage_issue"] },
      { label: "Weak concepts in some subjects", value: "weak_concepts", tags: ["concept_weakness", "understanding_issue"] },
      { label: "Slow problem-solving speed", value: "slow_speed", tags: ["speed_issue", "time_management_weakness"] },
      { label: "Poor memory retention", value: "poor_retention", tags: ["retention_issue", "memory_weakness"] },
      { label: "Lack of revision", value: "no_revision", tags: ["revision_gap", "consistency_issue"] },
    ],
    category: "Weaknesses",
    module: "gaps",
    section: "Early Gap Identification",
  },
  {
    id: "g3",
    question: "How do you identify which topics you're weak in?",
    type: "single",
    options: [
      { label: "Through mock test analysis", value: "mock_analysis", tags: ["data_driven_identification", "strategic_approach"] },
      { label: "Through self-assessment", value: "self_assessment", tags: ["self_aware_identification", "reflective_approach"] },
      { label: "Through teacher feedback", value: "teacher_feedback", tags: ["external_identification", "guided_approach"] },
      { label: "I'm not sure - Haven't identified", value: "not_sure", tags: ["no_identification", "lack_of_awareness"] },
    ],
    category: "Weakness Identification Method",
    module: "gaps",
    section: "Early Gap Identification",
  },
  {
    id: "g4",
    question: "What's your most common mistake in mock tests?",
    type: "single",
    options: [
      { label: "Calculation errors", value: "calculation", tags: ["calculation_error", "carelessness"] },
      { label: "Misreading questions", value: "misreading", tags: ["reading_error", "attention_issue"] },
      { label: "Conceptual mistakes", value: "conceptual", tags: ["concept_error", "understanding_gap"] },
      { label: "Time management - Couldn't attempt all", value: "time_management", tags: ["time_error", "speed_issue"] },
      { label: "Memory slip - Knew it but forgot", value: "memory_slip", tags: ["retention_error", "memory_weakness"] },
    ],
    category: "Common Mistakes",
    module: "gaps",
    section: "Early Gap Identification",
  },
  {
    id: "g5",
    question: "How quickly do you solve NEET-level questions?",
    type: "single",
    options: [
      { label: "Very fast - Usually under time", value: "very_fast", tags: ["high_speed", "good_time_management"] },
      { label: "Moderate speed - Sometimes struggle", value: "moderate", tags: ["moderate_speed", "decent_time_management"] },
      { label: "Slow - Often run out of time", value: "slow", tags: ["low_speed", "poor_time_management"] },
      { label: "Very slow - Always struggle with time", value: "very_slow", tags: ["very_low_speed", "very_poor_time_management"] },
    ],
    category: "Problem-Solving Speed",
    module: "gaps",
    section: "Early Gap Identification",
  },
  {
    id: "g6",
    question: "How do you handle questions you don't know?",
    type: "single",
    options: [
      { label: "Skip and move on - Don't waste time", value: "skip", tags: ["strategic_skipping", "good_time_management"] },
      { label: "Try to solve - Spend some time", value: "try", tags: ["persistent_approach", "moderate_time_management"] },
      { label: "Spend too much time - Get stuck", value: "stuck", tags: ["poor_time_management", "inefficient_approach"] },
      { label: "Guess immediately", value: "guess", tags: ["guessing_approach", "low_confidence"] },
    ],
    category: "Unknown Question Handling",
    module: "gaps",
    section: "Early Gap Identification",
  },
  {
    id: "g7",
    question: "Which type of questions do you find most challenging?",
    type: "single",
    options: [
      { label: "Multi-concept questions", value: "multi_concept", tags: ["weak_multi_concept", "integration_issue"] },
      { label: "Application-based questions", value: "application", tags: ["weak_application", "practical_understanding_issue"] },
      { label: "Memory-based factual questions", value: "memory", tags: ["weak_memory", "retention_issue"] },
      { label: "All types equally challenging", value: "all", tags: ["weak_all_types", "comprehensive_weakness"] },
    ],
    category: "Question Type Challenge",
    module: "gaps",
    section: "Early Gap Identification",
  },
  {
    id: "g8",
    question: "How do you feel about your preparation compared to your peers?",
    type: "single",
    options: [
      { label: "Ahead - I'm doing better", value: "ahead", tags: ["high_confidence", "positive_comparison"] },
      { label: "Similar - We're at same level", value: "similar", tags: ["moderate_confidence", "neutral_comparison"] },
      { label: "Behind - Others are doing better", value: "behind", tags: ["low_confidence", "negative_comparison"] },
      { label: "Don't compare - Focus on myself", value: "dont_compare", tags: ["independent_mindset", "self_focused"] },
    ],
    category: "Peer Comparison",
    module: "gaps",
    section: "Early Gap Identification",
  },

  // SECTION 4 — Exam Readiness & Mindset (6 Questions)
  {
    id: "m1",
    question: "What are your worries about your first NEET attempt? (Select all that apply)",
    type: "multi",
    options: [
      { label: "Not completing syllabus on time", value: "incomplete_syllabus", tags: ["syllabus_anxiety", "time_pressure_concern"] },
      { label: "Not getting a good rank", value: "rank_anxiety", tags: ["rank_anxiety", "performance_concern"] },
      { label: "Family/peer expectations", value: "expectations", tags: ["social_pressure", "expectation_concern"] },
      { label: "Making silly mistakes in exam", value: "mistakes", tags: ["accuracy_anxiety", "carelessness_concern"] },
      { label: "Time management during exam", value: "time_management", tags: ["time_anxiety", "speed_concern"] },
    ],
    category: "Worries",
    module: "mindset",
    section: "Exam Readiness & Mindset",
  },
  {
    id: "m2",
    question: "How do you handle stress before mock tests?",
    type: "single",
    options: [
      { label: "Stay calm - It's just practice", value: "calm", tags: ["low_stress", "emotionally_stable"] },
      { label: "Feel nervous but manage it", value: "nervous_managed", tags: ["moderate_stress", "managed_anxiety"] },
      { label: "Feel very stressed", value: "very_stressed", tags: ["high_stress", "anxiety_issue"] },
      { label: "Panic and can't focus", value: "panic", tags: ["very_high_stress", "panic_prone"] },
    ],
    category: "Pre-Mock Stress",
    module: "mindset",
    section: "Exam Readiness & Mindset",
  },
  {
    id: "m3",
    question: "What motivates you to prepare for NEET?",
    type: "single",
    options: [
      { label: "Dream college/career goal", value: "dream_college", tags: ["goal_oriented", "intrinsic_motivation"] },
      { label: "Family expectations", value: "family", tags: ["external_motivation", "family_pressure"] },
      { label: "Peer competition", value: "peer_competition", tags: ["external_motivation", "social_pressure"] },
      { label: "Self-improvement and growth", value: "self_improvement", tags: ["intrinsic_motivation", "personal_growth"] },
    ],
    category: "Motivation Source",
    module: "mindset",
    section: "Exam Readiness & Mindset",
  },
  {
    id: "m4",
    question: "How confident are you about clearing NEET?",
    type: "single",
    options: [
      { label: "Very confident - I'll definitely clear", value: "very_confident", tags: ["high_confidence", "positive_mindset"] },
      { label: "Confident - With hard work I can", value: "confident", tags: ["moderate_confidence", "realistic_mindset"] },
      { label: "Somewhat confident - Not sure", value: "somewhat_confident", tags: ["low_confidence", "uncertain_mindset"] },
      { label: "Not confident - Doubtful", value: "not_confident", tags: ["very_low_confidence", "negative_mindset"] },
    ],
    category: "NEET Clearing Confidence",
    module: "mindset",
    section: "Exam Readiness & Mindset",
  },
  {
    id: "m5",
    question: "How do you react when you score low in a mock test?",
    type: "single",
    options: [
      { label: "Analyze mistakes and improve", value: "analyze", tags: ["resilient", "growth_mindset"] },
      { label: "Feel disappointed but continue", value: "disappointed_continue", tags: ["moderate_resilience", "persistent_mindset"] },
      { label: "Feel demotivated", value: "demotivated", tags: ["low_resilience", "fragile_mindset"] },
      { label: "Lose hope and give up temporarily", value: "give_up", tags: ["very_low_resilience", "defeatist_mindset"] },
    ],
    category: "Low Score Reaction",
    module: "mindset",
    section: "Exam Readiness & Mindset",
  },
  {
    id: "m6",
    question: "What's your target NEET rank?",
    type: "single",
    options: [
      { label: "Rank 1-1,000", value: "rank_1_1k", tags: ["very_high_target", "ambitious_goal"] },
      { label: "Rank 1,000-10,000", value: "rank_1k_10k", tags: ["high_target", "competitive_goal"] },
      { label: "Rank 10,000-50,000", value: "rank_10k_50k", tags: ["moderate_target", "realistic_goal"] },
      { label: "Rank 50,000-1,00,000", value: "rank_50k_1l", tags: ["moderate_low_target", "conservative_goal"] },
      { label: "Just want to clear NEET", value: "just_clear", tags: ["basic_target", "minimal_goal"] },
    ],
    category: "Target Rank",
    module: "mindset",
    section: "Exam Readiness & Mindset",
  },

  // SECTION 5 — Strategic Planning (6 Questions)
  {
    id: "s1",
    question: "How many months do you have until NEET?",
    type: "single",
    options: [
      { label: "8+ months", value: "eight_plus", tags: ["plenty_time", "early_preparation"] },
      { label: "6-8 months", value: "six_eight", tags: ["moderate_time", "mid_preparation"] },
      { label: "4-6 months", value: "four_six", tags: ["limited_time", "late_preparation"] },
      { label: "Less than 4 months", value: "under_four", tags: ["very_limited_time", "very_late_preparation"] },
    ],
    category: "Time Remaining",
    module: "strategy",
    section: "Strategic Planning",
  },
  {
    id: "s2",
    question: "What's your strategy for the remaining time?",
    type: "single",
    options: [
      { label: "Complete syllabus + intensive revision", value: "complete_revise", tags: ["comprehensive_strategy", "thorough_approach"] },
      { label: "Focus on high-weightage chapters", value: "high_weightage", tags: ["strategic_strategy", "efficiency_approach"] },
      { label: "Focus on weak areas", value: "weak_areas", tags: ["gap_focused_strategy", "improvement_approach"] },
      { label: "Not sure - Need guidance", value: "not_sure", tags: ["no_strategy", "need_guidance"] },
    ],
    category: "Remaining Time Strategy",
    module: "strategy",
    section: "Strategic Planning",
  },
  {
    id: "s3",
    question: "Which chapters will you prioritize in the coming months?",
    type: "single",
    options: [
      { label: "High-weightage NEET chapters", value: "high_weightage", tags: ["strategic_prioritization", "efficiency_focus"] },
      { label: "My weak chapters", value: "weak_chapters", tags: ["gap_focused_prioritization", "improvement_focus"] },
      { label: "Incomplete chapters", value: "incomplete", tags: ["coverage_prioritization", "completion_focus"] },
      { label: "All chapters equally", value: "all_equal", tags: ["balanced_prioritization", "comprehensive_focus"] },
    ],
    category: "Chapter Priority",
    module: "strategy",
    section: "Strategic Planning",
  },
  {
    id: "s4",
    question: "How do you plan to improve your weak areas?",
    type: "single",
    options: [
      { label: "Dedicated daily practice", value: "daily_practice", tags: ["consistent_improvement", "systematic_approach"] },
      { label: "Weekend focus sessions", value: "weekend_focus", tags: ["periodic_improvement", "structured_approach"] },
      { label: "Before mock tests", value: "before_mocks", tags: ["reactive_improvement", "ad_hoc_approach"] },
      { label: "Haven't planned yet", value: "no_plan", tags: ["no_improvement_plan", "unstructured_approach"] },
    ],
    category: "Weakness Improvement Plan",
    module: "strategy",
    section: "Strategic Planning",
  },
  {
    id: "s5",
    question: "What support do you need most right now?",
    type: "single",
    options: [
      { label: "Strategic study plan", value: "study_plan", tags: ["planning_support", "structure_need"] },
      { label: "Concept clarification", value: "concepts", tags: ["academic_support", "understanding_need"] },
      { label: "Motivation and confidence", value: "motivation", tags: ["emotional_support", "mindset_need"] },
      { label: "Time management guidance", value: "time_management", tags: ["efficiency_support", "organization_need"] },
    ],
    category: "Support Need",
    module: "strategy",
    section: "Strategic Planning",
  },
  {
    id: "s6",
    question: "What's your realistic expectation for NEET rank improvement?",
    type: "single",
    options: [
      { label: "Significant improvement (50,000+ rank jump)", value: "significant", tags: ["high_improvement_potential", "optimistic_expectation"] },
      { label: "Moderate improvement (20,000-50,000 rank jump)", value: "moderate", tags: ["moderate_improvement_potential", "realistic_expectation"] },
      { label: "Small improvement (5,000-20,000 rank jump)", value: "small", tags: ["low_improvement_potential", "conservative_expectation"] },
      { label: "Just want to maintain current level", value: "maintain", tags: ["no_improvement_focus", "stability_expectation"] },
    ],
    category: "Improvement Expectation",
    module: "strategy",
    section: "Strategic Planning",
  },
];

