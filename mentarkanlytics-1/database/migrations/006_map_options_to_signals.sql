-- =====================================================
-- MIGRATION 006: Map Options to Signals
-- STEP 3C: Create deterministic signal mappings for all 120 options
-- =====================================================
-- 
-- This migration maps each option (Qn_A through Qn_D) to 2-4 signals
-- from Signal Canon v1, using deltas of +1 or -1 only.
--
-- IMPORTANT: 
-- - Conservative, explainable mappings only
-- - Directly justifiable from option text
-- - No AI inference, pure deterministic logic
-- =====================================================

-- =====================================================
-- SECTION 1: COGNITIVE PROCESSING STYLE (Q1-Q3)
-- =====================================================

-- Q1: "You are introduced to a new topic that feels complex and unfamiliar..."
-- Q1_A: "Break it into smaller steps to understand each part"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q1_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'problem_decomposition_skill'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q1_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_structure_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q1_B: "Try to grasp the overall idea before details"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q1_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_big_picture_bias'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q1_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'problem_decomposition_skill'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q1_C: "Experiment with it directly and adjust along the way"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q1_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'problem_action_bias'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q1_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_exploratory_bias'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q1_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'learning_applied_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q1_D: "Wait until someone explains a clear structure"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q1_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_instruction_dependence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q1_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'learning_self_direction'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q2: "While studying, you realize the material is abstract and theoretical..."
-- Q2_A: "Not knowing the exact steps to follow"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q2_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_instruction_dependence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q2_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_structure_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q2_B: "Too many disconnected concepts"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q2_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_abstract_reasoning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q2_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'attention_focus_stability'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q2_C: "The slow pace of understanding"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q2_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'learning_speed'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q2_D: "Not seeing how this will be used later"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q2_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'learning_applied_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q2_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'learning_theoretical_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q3: "You're given a vague problem statement..."
-- Q3_A: "Let me organize this clearly."
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q3_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_structure_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q3_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'problem_decomposition_skill'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q3_B: "Let me connect this to what I already know."
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q3_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_abstract_reasoning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q3_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'learning_adaptability'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q3_C: "I'll try something and see what happens."
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q3_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'problem_action_bias'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q3_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_exploratory_bias'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q3_D: "I need more clarity before starting."
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q3_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_ambiguity_tolerance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q3_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_delay_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 2: PROBLEM-SOLVING BEHAVIOR (Q4-Q6)
-- =====================================================

-- Q4: "You attempt a problem and your first solution doesn't work..."
-- Q4_A: "You calmly re-analyze and adjust"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q4_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'problem_iteration_patience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q4_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_regulation_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q4_B: "You quickly try a different approach"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q4_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'problem_action_bias'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q4_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_decision_speed'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q4_C: "You slow down and feel unsure"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q4_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'problem_commitment_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q4_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_cognitive_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q4_D: "You step away and postpone it"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q4_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'problem_avoidance_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q4_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'problem_iteration_patience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q5: "You're working on a task where there's no immediate feedback..."
-- Q5_A: "Continue methodically"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q5_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'problem_execution_consistency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q5_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'attention_focus_stability'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q5_B: "Try multiple approaches to test progress"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q5_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_exploratory_bias'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q5_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'problem_action_bias'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q5_C: "Feel uneasy and keep checking"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q5_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'uncertainty_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q5_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'problem_commitment_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q5_D: "Pause until validation appears"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q5_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_recognition_dependence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q5_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'learning_self_direction'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q6: "You are unsure whether your solution is correct, but time is limited..."
-- Q6_A: "Commit and refine"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q6_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'problem_commitment_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q6_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_decisiveness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q6_B: "Test variations quickly"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q6_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'problem_action_bias'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q6_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_decision_speed'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q6_C: "Hesitate and second-guess"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q6_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_decisiveness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q6_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_delay_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q6_D: "Avoid committing"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q6_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_delay_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q6_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'problem_commitment_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 3: LEARNING BEHAVIOR & ADAPTABILITY (Q7-Q9)
-- =====================================================

-- Q7: "You're learning a difficult concept and don't understand it immediately..."
-- Q7_A: "Revisit fundamentals patiently"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q7_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'learning_adaptability'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q7_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'problem_iteration_patience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q7_B: "Look for a clearer explanation elsewhere"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q7_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'learning_adaptability'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q7_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'learning_self_direction'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q7_C: "Apply it practically to understand"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q7_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'learning_applied_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q7_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'problem_action_bias'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q7_D: "Feel mentally exhausted"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q7_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'learning_disengagement_risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q7_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'energy_consistency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q8: "Midway through learning something new, you realize it's harder than expected..."
-- Q8_A: "You change your learning approach"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'learning_adaptability'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_resilience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q8_B: "You push harder with the same method"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q8_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'learning_adaptability'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q8_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_progress_drive'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q8_C: "You feel demotivated"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q8_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'learning_disengagement_risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q8_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_resilience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q8_D: "You temporarily disengage"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q8_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'learning_disengagement_risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q8_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'problem_avoidance_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q9: "You discover you misunderstood a topic you thought you knew well..."
-- Q9_A: "Correct it without emotional impact"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_regulation_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q9_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_self_criticism'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q9_B: "Slight frustration but continue"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q9_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_resilience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q9_C: "Strong irritation"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q9_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_self_criticism'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q9_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_regulation_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q9_D: "Avoid revisiting it"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q9_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_avoidance_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q9_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_resilience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 4: ATTENTION, FOCUS & MENTAL ENERGY (Q10-Q12)
-- =====================================================

-- Q10: "After working intensely for a few hours, you notice your mental state shifting..."
-- Q10_A: "You enter deeper focus"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q10_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'attention_focus_stability'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q10_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'energy_consistency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q10_B: "You slow down but remain functional"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q10_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'energy_consistency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q10_C: "Your attention drifts"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q10_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'attention_focus_stability'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q10_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'attention_distraction_sensitivity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q10_D: "You feel mentally depleted"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q10_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'energy_consistency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q10_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'energy_burst_bias'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q11: "During long work sessions, what breaks your flow most often?"
-- Q11_A: "Mental tiredness"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q11_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'energy_consistency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q11_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'energy_burst_bias'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q11_B: "External interruptions"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q11_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'attention_distraction_sensitivity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q11_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'attention_focus_stability'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q11_C: "Loss of interest"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q11_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'learning_disengagement_risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q11_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_intrinsic_drive'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q11_D: "Overthinking progress"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q11_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'attention_focus_stability'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q11_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_comparison_sensitivity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q12: "Across a typical day, your energy pattern looks like:"
-- Q12_A: "Stable throughout"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q12_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'energy_consistency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q12_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'energy_burst_bias'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q12_B: "Strong peaks and dips"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q12_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'energy_burst_bias'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q12_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'energy_consistency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q12_C: "Short productive bursts"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q12_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'energy_burst_bias'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q12_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'attention_focus_stability'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q12_D: "Unpredictable"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q12_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'energy_consistency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q12_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stability_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 5: STRESS RESPONSE & PRESSURE HANDLING (Q13-Q15)
-- =====================================================

-- Q13: "You're under tight time pressure and being evaluated..."
-- Q13_A: "You become more focused"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q13_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_pressure_tolerance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q13_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_cognitive_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q13_B: "You maintain normal functioning"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q13_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_pressure_tolerance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q13_C: "You rush and make mistakes"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q13_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_error_proneness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q13_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_cognitive_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q13_D: "Your mind blanks"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q13_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_freeze_risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q13_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_cognitive_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q14: "During interviews or exams, how does your thinking feel internally?"
-- Q14_A: "Structured and clear"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q14_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_cognitive_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q14_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_pressure_tolerance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q14_B: "Slightly shaky"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q14_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_cognitive_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q14_C: "Disorganized"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q14_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_cognitive_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q14_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_error_proneness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q14_D: "Overly self-aware"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q14_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_comparison_sensitivity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q14_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_cognitive_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q15: "Once a high-pressure situation ends, how long before you feel mentally normal again?"
-- Q15_A: "Almost immediately"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q15_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_recovery_speed'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q15_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_resilience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q15_B: "By the end of the day"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q15_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_recovery_speed'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q15_C: "After a few days"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q15_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_recovery_speed'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q15_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_resilience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q15_D: "It lingers for a long time"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q15_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_recovery_speed'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q15_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_resilience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 6: MOTIVATION DRIVERS (Q16-Q18)
-- =====================================================

-- Q16: "You are working on something difficult with no immediate reward..."
-- Q16_A: "Curiosity"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q16_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_intrinsic_drive'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q16_B: "Seeing progress"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q16_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_progress_drive'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q16_C: "Recognition from others"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q16_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_recognition_dependence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q16_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_intrinsic_drive'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q16_D: "Fear of falling behind"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q16_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_fear_based'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q16_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_intrinsic_drive'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q17: "If nobody were tracking or judging your performance, you would still work hard if:"
-- Q17_A: "The work interests you"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q17_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_intrinsic_drive'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q17_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_recognition_dependence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q17_B: "You feel you're mastering something"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q17_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_progress_drive'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q17_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_recognition_dependence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q17_C: "It secures your future"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q17_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_security_drive'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q17_D: "Expectations still exist"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q17_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_fear_based'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q17_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_intrinsic_drive'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q18: "During long effort cycles, what sustains you most?"
-- Q18_A: "Learning something new"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q18_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_intrinsic_drive'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q18_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'learning_speed'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q18_B: "Hitting milestones"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q18_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_progress_drive'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q18_C: "External appreciation"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q18_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_recognition_dependence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q18_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_intrinsic_drive'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q18_D: "Avoiding negative outcomes"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q18_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_fear_based'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q18_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_intrinsic_drive'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 7: RISK TOLERANCE & UNCERTAINTY HANDLING (Q19-Q21)
-- =====================================================

-- Q19: "You're offered an opportunity with unclear outcomes but high potential..."
-- Q19_A: "Excitement"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q19_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'risk_tolerance_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q19_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'uncertainty_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q19_B: "Cautious interest"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q19_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'uncertainty_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q19_C: "Anxiety"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q19_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'uncertainty_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q19_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'risk_tolerance_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q19_D: "Avoidance"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q19_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'risk_tolerance_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q19_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'uncertainty_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q20: "When choosing between options, you feel safest when:"
-- Q20_A: "Keeping flexibility"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q20_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'uncertainty_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q20_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stability_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q20_B: "Having partial clarity"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q20_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'uncertainty_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q20_C: "Having guarantees"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q20_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stability_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q20_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'uncertainty_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q20_D: "Delaying the decision"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q20_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_delay_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q20_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_decisiveness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q21: "A path promises growth but lacks stability. What happens internally?"
-- Q21_A: "Curiosity outweighs fear"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q21_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'risk_tolerance_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q21_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stability_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q21_B: "Mixed feelings"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q21_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'uncertainty_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q21_C: "Discomfort dominates"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q21_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'risk_tolerance_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q21_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stability_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q21_D: "You reject it"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q21_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'risk_tolerance_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q21_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stability_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 8: EMOTIONAL REGULATION & RECOVERY (Q22-Q24)
-- =====================================================

-- Q22: "You fail at something important. What is your immediate internal response?"
-- Q22_A: "Reflection"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q22_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_regulation_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q22_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_self_criticism'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q22_B: "Disappointment"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q22_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_resilience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q22_C: "Self-criticism"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q22_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_self_criticism'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q22_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_regulation_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q22_D: "Emotional withdrawal"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q22_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_avoidance_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q22_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_resilience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q23: "How long does a setback usually affect your mood?"
-- Q23_A: "Briefly"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q23_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_resilience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q23_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_recovery_speed'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q23_B: "Moderately"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q23_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_resilience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q23_C: "For several days"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q23_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_resilience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q23_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_recovery_speed'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q23_D: "For a long time"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q23_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_resilience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q23_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_recovery_speed'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q24: "After things go wrong repeatedly, you tend to:"
-- Q24_A: "Adjust strategy"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q24_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'learning_adaptability'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q24_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_resilience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q24_B: "Pause and think"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q24_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_regulation_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q24_C: "Feel stuck"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q24_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_resilience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q24_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'learning_adaptability'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q24_D: "Avoid similar situations"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q24_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_avoidance_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q24_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_resilience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 9: SELF-PERCEPTION & CONFIDENCE CALIBRATION (Q25-Q27)
-- =====================================================

-- Q25: "When evaluating your abilities, your internal voice usually says:"
-- Q25_A: "I'm roughly where I should be."
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q25_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_confidence_calibration'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q25_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_identity_stability'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q25_B: "I might be underestimating myself."
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q25_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_confidence_calibration'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q25_C: "I'm probably behind."
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q25_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_confidence_calibration'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q25_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_comparison_sensitivity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q25_D: "I fluctuate between extremes."
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q25_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_identity_stability'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q25_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_confidence_calibration'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q26: "When peers achieve something significant, you mostly feel:"
-- Q26_A: "Motivated"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q26_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_comparison_sensitivity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q26_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_progress_drive'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q26_B: "Neutral"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q26_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_comparison_sensitivity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q26_C: "Pressured"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q26_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_comparison_sensitivity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q26_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_fear_based'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q26_D: "Discouraged"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q26_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_comparison_sensitivity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q26_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_confidence_calibration'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q27: "When making an important decision, whose judgment weighs most?"
-- Q27_A: "My own"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q27_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_decision_autonomy'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q27_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_decisiveness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q27_B: "Mine, with some validation"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q27_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_decision_autonomy'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q27_C: "Others' opinions"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q27_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_decision_autonomy'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q27_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_recognition_dependence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q27_D: "Circumstances decide for me"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q27_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_decision_autonomy'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q27_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_delay_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 10: COMMUNICATION & EXPRESSION PREFERENCE (Q28-Q30)
-- =====================================================

-- Q28: "You're trying to understand a confusing idea. What helps most?"
-- Q28_A: "Thinking silently"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q28_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'communication_internal_processing'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q28_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'communication_verbal_expression'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q28_B: "Writing it out"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q28_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'communication_written_expression'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q28_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'communication_internal_processing'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q28_C: "Talking it through"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q28_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'communication_verbal_expression'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q28_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'communication_internal_processing'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q28_D: "Seeing examples"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q28_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'communication_visual_thinking'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q28_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'learning_applied_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q29: "You are asked to explain your reasoning aloud. Internally, you feel:"
-- Q29_A: "Comfortable"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q29_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'communication_verbal_expression'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q29_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'communication_social_inhibition'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q29_B: "Slightly tense"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q29_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'communication_social_inhibition'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q29_C: "Drained"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q29_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'communication_social_inhibition'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q29_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'communication_verbal_expression'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q29_D: "Stressed"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q29_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'communication_social_inhibition'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q29_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_pressure_tolerance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q30: "In group discussions, you naturally tend to:"
-- Q30_A: "Lead explanations"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q30_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'communication_verbal_expression'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q30_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'communication_social_inhibition'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q30_B: "Speak selectively"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q30_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'communication_social_inhibition'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q30_C: "Mostly listen"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q30_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'communication_internal_processing'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q30_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'communication_social_inhibition'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q30_D: "Avoid speaking"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q30_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'communication_social_inhibition'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'Q30_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'communication_verbal_expression'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- VERIFICATION QUERIES
-- =====================================================
-- Run these after migration to verify:
--
-- SELECT COUNT(*) FROM option_signal_map; -- Should be > 0 (all 120 options mapped)
-- SELECT option_id, COUNT(*) as signal_count FROM option_signal_map GROUP BY option_id ORDER BY option_id; -- Should show 1-4 signals per option
-- SELECT COUNT(DISTINCT option_id) FROM option_signal_map; -- Should be 120
-- SELECT signal_id, COUNT(*) as option_count FROM option_signal_map GROUP BY signal_id ORDER BY option_count DESC; -- Shows which signals are most used
-- =====================================================

