-- =====================================================
-- MIGRATION 040: Map JMC Year-2 Options to Signals
-- Signal Mapping Layer - Journalism & Mass Communication Year 2
-- =====================================================
-- 
-- This migration maps all JMC Year-2 options to signals.
-- Pure deterministic logic - no AI, no inference, no interpretation.
--
-- IMPORTANT:
-- - 1-3 signals per option (max 3)
-- - Delta = +1 or -1 only
-- - Weight = 1.0 (or 0.5 for multi-select)
-- - Version = 1
-- - Multi-select questions: Each selected option contributes to signals
-- - Year 2 uses same academic domain signals as Year 3, but interpreted for exploration context
-- =====================================================

-- NOTE: This mapping uses academic domain signals.
-- Signal interpretation for Year 2:
-- - field_vs_desk -> academic_directional_clarity (field = +, desk = -)
-- - communication_mode_strength -> academic_confidence_stability
-- - creative_output_patterns -> academic_execution_consistency
-- - resilience_building -> academic_confidence_stability
-- - structure_self_direction -> academic_execution_consistency
-- - values_interest_alignment -> academic_motivation_source
-- - skill_building_readiness -> academic_opportunity_awareness

-- =====================================================
-- SECTION A: MEDIA WORK ORIENTATION DISCOVERY (Q1-Q6)
-- =====================================================

-- Q1: Which type of work feels more interesting to you right now?
-- A: Going out, talking to people -> +field_vs_desk (field orientation)
-- B: Writing, editing -> -field_vs_desk (desk orientation)
-- C: Researching deeply -> -field_vs_desk, +structure
-- D: Creating visual/audio -> +creative

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q1_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q1_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q1_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q1_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q1_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q2: When news breaks suddenly, you usually feel:
-- A: Excited and curious -> +chaos_tolerance, +speed_comfort
-- B: Slightly stressed but interested -> +chaos_tolerance
-- C: Overwhelmed -> -chaos_tolerance
-- D: Disconnected -> -chaos_tolerance, -speed_comfort

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q2_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q2_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q2_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q2_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q2_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q2_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q3: You prefer work that is:
-- A: Fast-paced and reactive -> -structure_preference
-- B: Balanced -> neutral
-- C: Slow but thoughtful -> +structure_preference
-- D: Predictable and planned -> +structure_preference

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q3_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q3_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q3_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q4: How do you feel about deadlines that change suddenly?
-- A: I adapt quickly -> +adaptability
-- B: I manage but it's challenging -> neutral
-- C: It affects my output -> -adaptability
-- D: It's difficult to handle -> -adaptability

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q4_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q4_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q4_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q5: Which role are you curious to explore more?
-- A: Reporter / on-ground -> +field_vs_desk
-- B: Editor / content strategist -> -field_vs_desk
-- C: Researcher / analyst -> -field_vs_desk, +structure
-- D: Creator -> +creative

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q5_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q5_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q5_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q5_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q5_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q6: Do you enjoy collaborating with many people daily?
-- A: Yes, very much -> +social_energy
-- B: Sometimes -> neutral
-- C: Rarely -> -social_energy
-- D: I prefer working alone -> -social_energy

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q6_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q6_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q6_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION B: COMMUNICATION MODE EXPLORATION (Q7-Q12)
-- =====================================================

-- Q7: Which form of expression are you exploring more?
-- A: Writing -> +communication (writing)
-- B: Speaking -> +communication (speaking)
-- C: Visual storytelling -> +communication (visual)
-- D: Combination -> +communication (all)

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q7_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q7_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q7_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q7_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q8: When asked to create content regularly, you:
-- A: Enjoy the rhythm -> +output_sustainability
-- B: Manage with effort -> neutral
-- C: Feel creatively drained -> -output_sustainability
-- D: Find it difficult to maintain -> -output_sustainability

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q8_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q8_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q9: Editing your own work feels:
-- A: Satisfying -> +refinement_patience
-- B: Necessary but tiring -> neutral
-- C: Frustrating -> -refinement_patience
-- D: Challenging -> -refinement_patience

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q9_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q9_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q10: If your work gets low engagement, you:
-- A: Keep improving quietly -> +validation_independence
-- B: Feel affected but continue -> neutral
-- C: Doubt your ability -> -validation_independence
-- D: Lose motivation -> -validation_independence

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q10_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q10_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q10_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q11: Creative ideas for you come:
-- A: Naturally and often -> +creative_energy
-- B: With effort -> neutral
-- C: Rarely -> -creative_energy
-- D: Only under pressure -> -creative_energy

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q11_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q11_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q11_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q12: Working without appreciation for long periods feels:
-- A: Normal -> +silence_tolerance
-- B: Difficult but manageable -> neutral
-- C: Very demotivating -> -silence_tolerance
-- D: Unacceptable -> -silence_tolerance

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q12_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q12_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q12_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION C: CREATIVE OUTPUT PATTERNS (Q13-Q17)
-- =====================================================

-- Q13: Your creative energy flows best when:
-- A: You have structure and deadlines -> +structure
-- B: You have flexibility and freedom -> -structure
-- C: You're working on something you care about -> +motivation
-- D: You're collaborating with others -> +social

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q13_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q13_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q13_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q14: How consistent is your creative output?
-- A: Very consistent -> +output_consistency
-- B: Somewhat consistent -> neutral
-- C: Inconsistent -> -output_consistency
-- D: Rarely consistent -> -output_consistency

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q14_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q14_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q14_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q15: When you feel creatively drained, you:
-- A: Take a break and recharge -> +burnout_awareness
-- B: Push through anyway -> -burnout_awareness
-- C: Feel stuck for a while -> -burnout_awareness
-- D: Avoid creative work -> -burnout_awareness

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q15_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q15_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q15_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q15_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q16: You create content mostly because:
-- A: You enjoy the process -> +intrinsic_motivation
-- B: You want to build skills -> +initiative
-- C: You need external validation -> -intrinsic_motivation
-- D: You're required to -> -intrinsic_motivation

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q16_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q16_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q16_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q16_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q17: How do you feel about creating without external feedback?
-- A: Comfortable -> +validation_independence
-- B: Somewhat comfortable -> neutral
-- C: Uncomfortable -> -validation_independence
-- D: Very uncomfortable -> -validation_independence

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q17_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q17_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q17_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION D: RESILIENCE BUILDING (Q18-Q22)
-- =====================================================

-- Q18: When you receive feedback on your work, you:
-- A: Use it to improve -> +feedback_handling
-- B: Feel slightly defensive but listen -> neutral
-- C: Feel emotionally affected -> -feedback_handling
-- D: Avoid similar work -> -feedback_handling

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q18_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q18_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q18_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q19: When your work gets rejected or ignored, you:
-- A: Try again with improvements -> +rejection_recovery
-- B: Feel discouraged but continue -> neutral
-- C: Take it personally -> -rejection_recovery
-- D: Stop trying -> -rejection_recovery

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q19_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q19_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q19_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q20: Public judgment or opinions on your work:
-- A: Don't affect you much -> +public_exposure_tolerance
-- B: Affect you slightly -> neutral
-- C: Affect your confidence -> -public_exposure_tolerance
-- D: Make you anxious -> -public_exposure_tolerance

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q20_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q20_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q20_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q21: When progress is slow, you:
-- A: Stay patient and keep working -> +long_term_patience
-- B: Push harder -> neutral
-- C: Feel restless -> -long_term_patience
-- D: Feel lost -> -long_term_patience

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q21_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q21_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q21_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q22: How are you learning to handle criticism?
-- A: You're getting better at it -> +criticism_resilience_growth
-- B: It's still challenging -> neutral
-- C: It affects you deeply -> -criticism_resilience_growth
-- D: You avoid it when possible -> -criticism_resilience_growth

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q22_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q22_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q22_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION E: STRUCTURE & SELF-DIRECTION (Q23-Q27)
-- =====================================================

-- Q23: Your daily routine is:
-- A: Structured and consistent -> +routine_stability
-- B: Semi-structured -> neutral
-- C: Irregular -> -routine_stability
-- D: Chaotic -> -routine_stability

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q23_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q23_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q23_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q24: You work best when:
-- A: Self-planned -> +self_direction
-- B: Light guidance exists -> neutral
-- C: Someone supervises -> -self_direction
-- D: Strict structure is enforced -> -self_direction

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q24_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q24_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q24_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q25: Long-term goals for you are:
-- A: Clear and motivating -> +direction_clarity
-- B: Somewhat clear -> neutral
-- C: Vague -> -direction_clarity
-- D: Confusing -> -direction_clarity

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q25_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q25_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q25_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q26: You actively build skills outside college because:
-- A: You enjoy learning -> +initiative
-- B: You feel it's necessary -> +initiative
-- C: You feel pressured -> -initiative
-- D: You rarely do -> -initiative

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q26_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q26_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q26_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q26_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q27: Without deadlines, your productivity:
-- A: Remains high -> +internal_discipline
-- B: Drops slightly -> neutral
-- C: Drops a lot -> -internal_discipline
-- D: Almost disappears -> -internal_discipline

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q27_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q27_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q27_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION F: VALUES & INTEREST ALIGNMENT (Q28-Q32)
-- =====================================================

-- Q28: You prefer work that is:
-- A: Meaningful even if unstable -> +value_priority (meaning)
-- B: Balanced between meaning and pay -> neutral
-- C: Stable even if less meaningful -> -value_priority (meaning)
-- D: Mostly financially secure -> -value_priority (meaning)

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q28_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q28_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q28_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q29: How do you feel about commercial pressure influencing content?
-- A: You accept it -> +ethics_flexibility
-- B: You adjust cautiously -> neutral
-- C: You feel conflicted -> -ethics_flexibility
-- D: You strongly resist -> -ethics_flexibility

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q29_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q29_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q29_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q30: You would rather be known for:
-- A: Integrity -> +value_anchor (integrity)
-- B: Impact -> +value_anchor (impact)
-- C: Creativity -> +value_anchor (creativity)
-- D: Stability -> -value_anchor (meaning)

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q30_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q30_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q30_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q31: Social issues interest you:
-- A: Deeply -> +social_orientation
-- B: Moderately -> neutral
-- C: Slightly -> -social_orientation
-- D: Not much -> -social_orientation

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q31_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q31_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q31_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q32: Which areas interest you most? (Multi-select, max 3)
-- All options contribute to niche_affinity (opportunity awareness)
-- Weight = 0.5 for multi-select

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q32_A', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q32_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q32_C', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q32_D', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q32_E', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q32_F', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q32_G', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q32_H', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION G: SKILL BUILDING READINESS (Q33-Q36)
-- =====================================================

-- Q33: How eager are you to learn new media skills?
-- A: Very eager -> +learning_appetite
-- B: Eager -> neutral
-- C: Somewhat interested -> -learning_appetite
-- D: Not very interested -> -learning_appetite

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q33_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q33_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q33_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q34: You build skills mostly through:
-- A: Self-learning -> +initiative
-- B: College courses -> neutral
-- C: Internships and projects -> +initiative
-- D: You don't actively build skills -> -initiative

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q34_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q34_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q34_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q35: What do you see as your biggest skill gap?
-- This question is for awareness only, not signal mapping (used directly in analytics)

-- Q36: How confident are you in your current media skills?
-- A: Very confident -> +skill_confidence
-- B: Somewhat confident -> neutral
-- C: Not very confident -> -skill_confidence
-- D: Not confident at all -> -skill_confidence

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q36_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q36_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y2_Q36_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION H: PORTFOLIO DEVELOPMENT READINESS (Q37-Q40)
-- =====================================================

-- Q37, Q38, Q39, Q40: These questions are used directly in analytics computation
-- No signal mappings needed (they feed into portfolio_development analytics directly)

-- =====================================================
-- SECTION I: INDUSTRY EXPOSURE & LEARNING (Q41-Q43)
-- =====================================================

-- Q41, Q42, Q43: These questions are used directly in analytics computation
-- No signal mappings needed (they feed into industry_exposure analytics directly)

-- =====================================================
-- SECTION J: PATH EXPLORATION READINESS (Q44-Q45)
-- =====================================================

-- Q44, Q45: These questions are used directly in analytics computation
-- No signal mappings needed (they feed into path_exploration analytics directly)


