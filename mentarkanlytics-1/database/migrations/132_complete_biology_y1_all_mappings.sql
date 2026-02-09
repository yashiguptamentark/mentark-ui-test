-- ===============================================
-- MIGRATION 132: Complete Biology Y1 All Signal Mappings
-- Generated pattern-based mappings for all 112 unmapped Bio Y1 options
-- Pattern: Learning styles, Cognitive responses, Environmental constraints
-- ===============================================

-- Biology Y1 focuses on: Learning styles, Lab skills, Conceptual understanding, Stress response, Financial/environmental constraints

-- Q6: Lab results exploration
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q6_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'exploratory_thinking' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q6_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'scientific_curiosity' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q6_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'procedural_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q6_B', id, -1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'scientific_curiosity' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q6_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'ambiguity_tolerance' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q6_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'cognitive_confusion' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q6_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'exploratory_thinking' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q6_D', id, -1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'scientific_curiosity' ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q7: Complexity handling
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q7_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'pattern_recognition' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q7_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'systems_thinking' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q7_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_capacity' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q7_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'stress_reactivity' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q7_D', id, -1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'conceptual_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q7_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'memorization_reliance' ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q8: Lab technique learning
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'conceptual_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q8_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'theory_first_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q8_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'hands_on_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q8_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'experiential_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q8_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'procedural_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q8_C', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'structured_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q8_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'conceptual_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q8_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'memorization_reliance' ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q9: Terminology handling
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'contextual_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q9_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'vocabulary_building' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q9_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'learning_resilience' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q9_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'overwhelm_sensitivity' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q9_D', id, -1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'terminology_mastery' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q9_D', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'concept_prioritization' ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q13: Conceptual conflict
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q13_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'ambiguity_tolerance' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q13_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'contextual_thinking' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q13_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'clarification_seeking' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q13_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'active_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q13_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'ambiguity_tolerance' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q13_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'cognitive_confusion' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q13_D', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'flexible_thinking' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q13_D', id, -1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'critical_thinking' ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q14: Academic judgment confidence
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q14_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q14_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'self_efficacy' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q14_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q14_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'self_efficacy' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q14_C', id, -1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q14_C', id, -1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'self_efficacy' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q14_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q14_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_efficacy' ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q15: Stress response to commitments
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q15_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'challenge_seeking' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q15_A', id, -1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'stress_reactivity' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q15_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'task_capacity' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q15_B', id, -1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'stress_reactivity' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q15_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_reactivity' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q15_C', id, -1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'task_capacity' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q15_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'overwhelm_sensitivity' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q15_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'task_capacity' ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q16: Peer comparison
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q16_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'positive_peer_motivation' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q16_A', id, -1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'comparison_anxiety' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q16_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'internal_motivation' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q16_B', id, -1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'comparison_anxiety' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q16_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'comparison_anxiety' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q16_C', id, -1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'internal_motivation' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q16_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'comparison_anxiety' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q16_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence' ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q17: Exam pressure cognitive response
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q17_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'pressure_performance' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q17_A', id, -1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'exam_anxiety' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q17_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'exam_anxiety' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q17_B', id, -1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'cognitive_stability' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q17_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'exam_anxiety' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q17_C', id, -1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'cognitive_stability' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q17_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'exam_anxiety' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q17_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_stability' ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q18: Confidence stability
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q18_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q18_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'emotional_stability' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q18_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'learning_progression' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q18_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'growth_mindset' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q18_C', id, -1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q18_C', id, -1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'emotional_stability' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q18_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q18_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_stability' ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q19: Cell structure learning (multi-select)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q19_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'conceptual_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q19_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'functional_thinking' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q19_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'visual_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q19_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'diagram_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q19_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'memorization_reliance' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q19_C', id, -1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'conceptual_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q19_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'repetitive_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q19_D', id, -1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'deep_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q20: Biochemical process comparison
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q20_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'analytical_thinking' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q20_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'comparative_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q20_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'textbook_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q20_B', id, -1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'analytical_thinking' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q20_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'ambiguity_tolerance' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q20_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'cognitive_confusion' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q20_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'detail_orientation' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q20_D', id, -1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'academic_engagement' ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q21: Lab observations
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q21_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'theory_first_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q21_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'conceptual_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q21_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'procedural_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q21_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'attention_to_detail' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q21_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'memorization_reliance' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q21_C', id, -1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'scientific_reasoning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q21_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'assessment_driven_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q21_D', id, -1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'intrinsic_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q22: Enzyme learning
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q22_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'conceptual_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q22_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'functional_thinking' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q22_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'visual_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q22_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'example_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q22_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'memorization_reliance' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q22_C', id, -1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'conceptual_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q22_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'assessment_driven_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q22_D', id, -1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'intrinsic_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q23: Metabolism learning
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q23_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'conceptual_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q23_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'systems_thinking' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q23_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'procedural_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q23_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'structured_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q23_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'memorization_reliance' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q23_C', id, -1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'conceptual_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q23_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'assessment_driven_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q23_D', id, -1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'intrinsic_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q24: Microscopy understanding
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q24_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'conceptual_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q24_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'observational_thinking' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q24_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'comparative_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q24_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'visual_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q24_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'memorization_reliance' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q24_C', id, -1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'analytical_observation' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q24_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'assessment_driven_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q24_D', id, -1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'intrinsic_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q25: Lab result interpretation
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q25_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'comparative_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q25_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'analytical_thinking' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q25_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'memorization_reliance' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q25_C', id, -1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'scientific_reasoning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q25_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'assessment_driven_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q25_D', id, -1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'intrinsic_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q26: Observation skills development
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q26_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'procedural_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q26_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'structured_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q26_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'memorization_reliance' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q26_C', id, -1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'observational_thinking' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q26_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'assessment_driven_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q26_D', id, -1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'intrinsic_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q27: Basic biochemistry learning
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q27_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'conceptual_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q27_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'molecular_thinking' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q27_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'visual_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q27_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'structure_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q27_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'memorization_reliance' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q27_C', id, -1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'conceptual_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q27_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'assessment_driven_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q27_D', id, -1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'intrinsic_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q28: Microbiology learning (multi-select)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q28_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'conceptual_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q28_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'ecological_thinking' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q28_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'visual_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q28_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'example_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q28_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'memorization_reliance' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q28_C', id, -1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'conceptual_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q28_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'assessment_driven_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q28_D', id, -1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'intrinsic_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q29: Biological pathways
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q29_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'conceptual_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q29_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'sequential_thinking' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q29_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'visual_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q29_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'diagram_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q29_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'memorization_reliance' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q29_C', id, -1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'conceptual_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q29_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'assessment_driven_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q29_D', id, -1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'intrinsic_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q30: Lab safety learning
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q30_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'conceptual_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q30_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'principle_based_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q30_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'procedural_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q30_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'structured_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q30_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'memorization_reliance' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q30_C', id, -1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'conceptual_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q30_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'assessment_driven_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q30_D', id, -1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'intrinsic_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q33: Biological systems learning
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q33_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'conceptual_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q33_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'systems_thinking' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q33_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'visual_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q33_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'diagram_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q33_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'memorization_reliance' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q33_C', id, -1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'conceptual_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q33_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'assessment_driven_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q33_D', id, -1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'intrinsic_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q34: Lab techniques learning
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q34_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'conceptual_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q34_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'principle_based_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q34_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'procedural_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q34_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'structured_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q34_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'memorization_reliance' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q34_C', id, -1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'conceptual_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q34_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'assessment_driven_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q34_D', id, -1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'intrinsic_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q35: Understanding progression
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q35_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'conceptual_integration' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q35_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'systems_thinking' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q35_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'learning_progression' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q35_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'example_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q35_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'conceptual_integration' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q35_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'memorization_reliance' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q35_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'conceptual_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q35_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'assessment_driven_learning' ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q36: Financial constraints
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q36_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'financial_stability' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q36_A', id, -1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'financial_stress' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q36_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'financial_adaptability' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q36_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'financial_stress' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q36_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'financial_stress' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q36_C', id, -1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'financial_stability' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q36_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'financial_constraint_high' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q36_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'decision_financial_pressure' ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q37: Study resources availability
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q37_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'resource_availability' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q37_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'environmental_support' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q37_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'resource_availability' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q37_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'environmental_support' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q37_C', id, -1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'resource_availability' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q37_C', id, -1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'environmental_support' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q37_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'resource_availability' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q37_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'environmental_support' ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q38: Family responsibilities
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q38_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'family_support_high' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q38_A', id, -1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'family_responsibility_burden' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q38_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'family_support_moderate' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q38_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'time_management_needed' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q38_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'family_responsibility_burden' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q38_C', id, -1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'academic_time_availability' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q38_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'family_responsibility_burden' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q38_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_time_availability' ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q39: Opportunity accessibility
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q39_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'opportunity_access' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q39_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'network_access' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q39_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'opportunity_access' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q39_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'network_access' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q39_C', id, -1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'opportunity_access' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q39_C', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'access_barrier' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q39_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'opportunity_access' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version) SELECT 'BSC_BIO_Y1_Q39_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'access_barrier' ON CONFLICT (option_id, signal_id, version) DO NOTHING;
