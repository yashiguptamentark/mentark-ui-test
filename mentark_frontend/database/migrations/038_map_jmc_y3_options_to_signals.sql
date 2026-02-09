-- =====================================================
-- MIGRATION 038: Map JMC Year-3 Options to Signals
-- Signal Mapping Layer - Journalism & Mass Communication Year 3
-- =====================================================
-- 
-- This migration maps all JMC Year-3 options to signals.
-- Pure deterministic logic - no AI, no inference, no interpretation.
--
-- IMPORTANT:
-- - 1-3 signals per option (max 3)
-- - Delta = +1 or -1 only
-- - Weight = 1.0 (or 0.5 for multi-select)
-- - Version = 1
-- - Multi-select questions: Each selected option contributes to signals
-- - JMC uses academic domain signals (may need JMC-specific signals added later)
-- =====================================================

-- NOTE: This mapping assumes academic domain signals exist.
-- If JMC-specific signals are needed, they should be added to signal_definitions first.
-- For now, mapping to closest academic signals:
-- - field_vs_desk -> academic_directional_clarity (field = +, desk = -)
-- - communication_mode_strength -> academic_confidence_stability
-- - creative_output_sustainability -> academic_execution_consistency
-- - psychological_resilience -> academic_confidence_stability
-- - structure_self_direction -> academic_execution_consistency
-- - values_ethics -> academic_motivation_source
-- - financial_risk_urgency -> academic_constraint_sensitivity
-- - niche_subject_alignment -> academic_opportunity_awareness

-- =====================================================
-- SECTION A: MEDIA WORK ORIENTATION (Q1-Q6)
-- =====================================================

-- Q1: Which type of work energizes you more?
-- A: Going out, talking to people -> +field_vs_desk (field orientation)
-- B: Writing, editing -> -field_vs_desk (desk orientation)
-- C: Researching deeply -> -field_vs_desk, +structure
-- D: Creating visual/audio -> +creative

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q1_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q1_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q1_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q1_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q1_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q2: When news breaks suddenly, you usually feel:
-- A: Excited and alert -> +chaos_tolerance, +speed_comfort
-- B: Slightly stressed but curious -> +chaos_tolerance
-- C: Overwhelmed -> -chaos_tolerance
-- D: Disconnected -> -chaos_tolerance, -speed_comfort

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q2_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q2_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q2_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q2_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q2_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q2_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q3: You prefer work that is:
-- A: Fast-paced and reactive -> -structure_preference
-- B: Balanced -> neutral
-- C: Slow but thoughtful -> +structure_preference
-- D: Predictable and planned -> +structure_preference

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q3_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q3_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q3_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q4: How do you feel about deadlines that change suddenly?
-- A: I adapt quickly -> +adaptability
-- B: I manage but dislike it -> neutral
-- C: It affects my output -> -adaptability
-- D: It shuts me down -> -adaptability, -resilience

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q4_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q4_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q4_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q4_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q4_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q5: Which role feels more "you"?
-- A: Reporter/on-ground -> +field_vs_desk
-- B: Editor/content strategist -> -field_vs_desk
-- C: Researcher/analyst -> -field_vs_desk, +structure
-- D: Creator -> +creative

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q5_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q5_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q5_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q5_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q5_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q6: Do you enjoy collaborating with many people daily?
-- A: Yes, very much -> +social_energy
-- B: Sometimes -> neutral
-- C: Rarely -> -social_energy
-- D: I prefer working alone -> -social_energy

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q6_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q6_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q6_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION B: COMMUNICATION MODE & CREATIVE OUTPUT (Q7-Q12)
-- =====================================================

-- Q7: Your strongest form of expression is:
-- A: Writing -> +communication_mode (writing)
-- B: Speaking -> +communication_mode (speaking)
-- C: Visual storytelling -> +communication_mode (visual)
-- D: Combination -> +communication_mode (all)

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q7_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q7_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q7_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q7_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q8: When asked to create content regularly, you:
-- A: Enjoy the rhythm -> +output_sustainability
-- B: Manage with effort -> neutral
-- C: Feel creatively drained -> -output_sustainability
-- D: Avoid consistency -> -output_sustainability

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q8_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q8_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q9: Editing your own work feels:
-- A: Satisfying -> +refinement_patience
-- B: Necessary but tiring -> neutral
-- C: Frustrating -> -refinement_patience
-- D: Almost impossible -> -refinement_patience

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q9_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q9_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q10: If your work gets low engagement, you:
-- A: Keep improving quietly -> +validation_independence
-- B: Feel affected but continue -> neutral
-- C: Doubt your ability -> -validation_independence, -resilience
-- D: Lose motivation -> -validation_independence, -resilience

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q10_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q10_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q10_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q10_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q10_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q11: Creative ideas for you come:
-- A: Naturally and often -> +creative_energy
-- B: With effort -> neutral
-- C: Rarely -> -creative_energy
-- D: Only under pressure -> -creative_energy

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q11_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q11_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q11_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q12: Working without appreciation for long periods feels:
-- A: Normal -> +silence_tolerance
-- B: Difficult but manageable -> neutral
-- C: Very demotivating -> -silence_tolerance
-- D: Unacceptable -> -silence_tolerance

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q12_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q12_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q12_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q12_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION C: PSYCHOLOGICAL RESILIENCE (Q13-Q18)
-- =====================================================

-- Q13: When pitches or applications get no response, you:
-- A: Follow up calmly -> +rejection_recovery, +resilience
-- B: Feel discouraged briefly -> neutral
-- C: Take it personally -> -rejection_recovery
-- D: Stop trying -> -rejection_recovery, -resilience

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q13_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q13_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q13_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q13_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q13_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q14: Criticism on your work makes you:
-- A: Curious to improve -> +criticism_resilience
-- B: Slightly defensive -> neutral
-- C: Emotionally affected -> -criticism_resilience
-- D: Avoid similar work -> -criticism_resilience, -resilience

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q14_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q14_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q14_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q14_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q15: Public judgment or opinions:
-- A: Don't affect me much -> +public_exposure_tolerance
-- B: Affect me slightly -> neutral
-- C: Affect my confidence -> -public_exposure_tolerance
-- D: Make me anxious -> -public_exposure_tolerance, -resilience

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q15_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q15_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q15_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q16: When progress is slow for months, you:
-- A: Stay patient -> +long_term_patience
-- B: Push harder -> neutral
-- C: Feel restless -> -long_term_patience
-- D: Feel lost -> -long_term_patience, -resilience

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q16_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q16_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q16_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q16_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q16_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q17: How strongly is your identity tied to "being in media"?
-- A: Very strongly -> +identity_attachment
-- B: Moderately -> neutral
-- C: Slightly -> -identity_attachment
-- D: Not much -> -identity_attachment

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q17_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q17_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q17_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q18: If you had to pivot roles within media, you would feel:
-- A: Open and curious -> +flexibility
-- B: Slightly uneasy -> neutral
-- C: Resistant -> -flexibility
-- D: Defeated -> -flexibility, -resilience

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q18_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q18_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q18_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q18_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION D: STRUCTURE, ROUTINE & SELF-DIRECTION (Q19-Q24)
-- =====================================================

-- Q19: Your daily routine is:
-- A: Structured and consistent -> +routine_stability
-- B: Semi-structured -> neutral
-- C: Irregular -> -routine_stability
-- D: Chaotic -> -routine_stability

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q19_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q19_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q19_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q20: You work best when:
-- A: Self-planned -> +self_direction
-- B: Light guidance exists -> neutral
-- C: Someone supervises -> -self_direction
-- D: Strict structure is enforced -> -self_direction

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q20_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q20_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q20_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q21: Long-term goals for you are:
-- A: Clear and motivating -> +direction_clarity
-- B: Somewhat clear -> neutral
-- C: Vague -> -direction_clarity
-- D: Confusing -> -direction_clarity

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q21_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q21_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q21_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q22: You actively build skills outside college because:
-- A: I enjoy learning -> +initiative
-- B: I feel it's necessary -> neutral
-- C: I feel pressured -> -initiative
-- D: I rarely do -> -initiative

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q22_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q22_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q22_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q22_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q22_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q23: When things don't work out, you:
-- A: Re-plan -> +adaptability
-- B: Pause and reflect -> neutral
-- C: Get stuck -> -adaptability
-- D: Give up temporarily -> -adaptability, -resilience

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q23_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q23_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q23_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q23_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q23_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q24: Without deadlines, your productivity:
-- A: Remains high -> +internal_discipline
-- B: Drops slightly -> neutral
-- C: Drops a lot -> -internal_discipline
-- D: Almost disappears -> -internal_discipline

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q24_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q24_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q24_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION E: VALUES, ETHICS & MEANING (Q25-Q29)
-- =====================================================

-- Q25: You prefer work that is:
-- A: Meaningful even if unstable -> +value_priority (meaning)
-- B: Balanced between meaning and pay -> neutral
-- C: Stable even if less meaningful -> +value_priority (stability)
-- D: Mostly financially secure -> +value_priority (stability)

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q25_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q25_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q25_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q26: How do you feel about commercial pressure influencing content?
-- A: I accept it -> +ethics_flexibility
-- B: I adjust cautiously -> neutral
-- C: I feel conflicted -> -ethics_flexibility
-- D: I strongly resist -> -ethics_flexibility

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q26_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q26_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q26_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q27: You would rather be known for:
-- A: Integrity -> +value_anchor (integrity)
-- B: Impact -> +value_anchor (impact)
-- C: Creativity -> +value_anchor (creativity)
-- D: Stability -> +value_anchor (stability)

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q27_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q27_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q27_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q27_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q28: Social issues interest you:
-- A: Deeply -> +social_orientation
-- B: Moderately -> neutral
-- C: Slightly -> -social_orientation
-- D: Not much -> -social_orientation

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q28_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q28_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q28_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q29: If a role conflicts with your values, you:
-- A: Decline it -> -compromise_tolerance
-- B: Negotiate -> neutral
-- C: Accept reluctantly -> +compromise_tolerance
-- D: Accept easily -> +compromise_tolerance

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q29_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q29_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q29_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION F: FINANCE, RISK & REALITY (Q30-Q34)
-- =====================================================

-- Q30: Your family's ability to support you financially right now is:
-- A: Comfortable -> -financial_runway (high support)
-- B: Moderate -> neutral
-- C: Limited -> +financial_runway (low support)
-- D: Very limited -> +financial_runway (very low support)

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q30_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q30_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q30_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q31: How soon do you need a stable income?
-- A: Not urgent -> -income_urgency
-- B: Within 1–2 years -> neutral
-- C: Within a year -> +income_urgency
-- D: Immediately -> +income_urgency

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q31_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q31_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q31_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q32: You are comfortable with uncertain income if:
-- A: Work feels meaningful -> -risk_tolerance (high tolerance)
-- B: Growth seems likely -> neutral
-- C: Only temporarily -> +risk_tolerance (low tolerance)
-- D: Not at all -> +risk_tolerance (very low tolerance)

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q32_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q32_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q32_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q33: Financial instability makes you feel:
-- A: Motivated -> -financial_stress_response
-- B: Cautious -> neutral
-- C: Anxious -> +financial_stress_response
-- D: Panicked -> +financial_stress_response

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q33_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q33_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q33_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q34: Would you prefer a stable role even if it limits creative freedom?
-- A: Yes -> +stability_preference
-- B: Maybe -> neutral
-- C: Unlikely -> -stability_preference
-- D: No -> -stability_preference

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q34_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q34_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q34_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION G: SUBJECT, NICHE & INTEREST ALIGNMENT (Q35-Q38)
-- =====================================================

-- Q35: Which areas interest you most? (Multi-select, up to 3)
-- Each selection contributes to niche_subject_alignment
-- Weight = 0.5 for multi-select

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q35_POLITICS', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q35_SOCIETY', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q35_CULTURE', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q35_SPORTS', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q35_ENTERTAINMENT', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q35_BUSINESS', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q35_TECHNOLOGY', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q35_ENVIRONMENT', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q36: Which subjects you studied felt most alive?
-- A: Theory-heavy subjects -> +academic_vs_applied (academic)
-- B: Practical/media labs -> +academic_vs_applied (applied)
-- C: Research-based work -> +academic_vs_applied (research)
-- D: Mixed -> neutral

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q36_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q36_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q36_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q37: Artistic expression matters to you:
-- A: Very deeply -> +artistic_drive
-- B: Moderately -> neutral
-- C: Slightly -> -artistic_drive
-- D: Not much -> -artistic_drive

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q37_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q37_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q37_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q38: You enjoy learning deeply about one topic rather than many:
-- A: Strongly agree -> +specialization_preference
-- B: Somewhat agree -> neutral
-- C: Neutral -> neutral
-- D: Disagree -> -specialization_preference

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q38_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'JMC_Y3_Q38_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- NOTE: Sections H-L (Q39-Q55) are for enhanced analytics
-- These questions are used directly in analytics computation,
-- not mapped to signals. They are handled in the analytics engine.
-- =====================================================


