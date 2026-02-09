-- =====================================================
-- MIGRATION 055: Insert B.Pharm Year 1 Academic Signal Definitions
-- B.Pharm Year 1 Signal Canon v1 - Academic Domain
-- =====================================================
-- 
-- This migration defines the academic signals for B.Pharm Year 1 students.
-- These signals are extracted from Year 1 questions and used to compute
-- 6 Insight Cards for orientation & reality check analytics.
--
-- IMPORTANT:
-- - All signals have domain = 'academic'
-- - Signals are deterministic, not AI-inferred
-- - Used for Year 1 orientation & awareness analytics
-- - Signals map to 6 Insight Cards
-- =====================================================

-- =====================================================
-- B.PHARM YEAR 1 ACADEMIC SIGNALS (Core Signals for 6 Insight Cards)
-- =====================================================

-- Insight Card 1: How You're Settling Into College (Group A - Adjustment & Emotional State)
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('bpharm_y1_adjustment_comfort_high', 'academic', 'High comfort with college adjustment. Reflects smooth transition.', 1, FALSE),
('bpharm_y1_adjustment_comfort_medium', 'academic', 'Medium comfort with college adjustment. Reflects normal transition phase.', 1, FALSE),
('bpharm_y1_adjustment_comfort_low', 'academic', 'Low comfort with college adjustment. Reflects challenging transition.', 1, FALSE),
('bpharm_y1_emotional_load_high', 'academic', 'High emotional load during transition. Reflects overwhelm and stress.', 1, FALSE),
('bpharm_y1_emotional_load_medium', 'academic', 'Medium emotional load. Reflects manageable stress.', 1, FALSE),
('bpharm_y1_emotional_load_low', 'academic', 'Low emotional load. Reflects calm adjustment.', 1, FALSE),
('bpharm_y1_transition_adaptability_high', 'academic', 'High adaptability from school to college. Reflects smooth transition.', 1, FALSE),
('bpharm_y1_transition_adaptability_medium', 'academic', 'Medium adaptability. Reflects normal transition challenges.', 1, FALSE),
('bpharm_y1_transition_adaptability_low', 'academic', 'Low adaptability. Reflects ongoing adjustment needs.', 1, FALSE),
('bpharm_y1_routine_stability_high', 'academic', 'High routine stability. Reflects structured adaptation.', 1, FALSE),
('bpharm_y1_routine_stability_medium', 'academic', 'Medium routine stability. Reflects semi-structured adaptation.', 1, FALSE),
('bpharm_y1_routine_stability_low', 'academic', 'Low routine stability. Reflects chaotic or unpredictable patterns.', 1, FALSE),
('bpharm_y1_coping_style_social', 'academic', 'Coping through social interaction (talking to friends). Reflects social support preference.', 1, FALSE),
('bpharm_y1_coping_style_independent', 'academic', 'Coping through independent thinking. Reflects self-reliance.', 1, FALSE),
('bpharm_y1_coping_style_family', 'academic', 'Coping through family support. Reflects family dependence.', 1, FALSE),
('bpharm_y1_coping_style_avoidant', 'academic', 'Avoidant coping style. Reflects avoidance of problems.', 1, FALSE),
('bpharm_y1_comparison_sensitivity_positive', 'academic', 'Positive response to comparison, motivates. Reflects competitive resilience.', 1, FALSE),
('bpharm_y1_comparison_sensitivity_neutral', 'academic', 'Neutral response to comparison. Reflects balanced perspective.', 1, FALSE),
('bpharm_y1_comparison_sensitivity_negative', 'academic', 'Negative response to comparison, feels behind. Reflects comparison anxiety.', 1, FALSE),
('bpharm_y1_structure_need_high', 'academic', 'High need for clear instructions and structure. Reflects structure preference.', 1, FALSE),
('bpharm_y1_structure_need_medium', 'academic', 'Medium structure need. Reflects balanced structure preference.', 1, FALSE),
('bpharm_y1_social_comfort_college_high', 'academic', 'High social comfort in college settings. Reflects social confidence.', 1, FALSE),
('bpharm_y1_social_comfort_college_medium', 'academic', 'Medium social comfort. Reflects moderate social confidence.', 1, FALSE),
('bpharm_y1_social_comfort_college_low', 'academic', 'Low social comfort, still fitting in. Reflects social adjustment challenge.', 1, FALSE)

ON CONFLICT (signal_name) DO NOTHING;

-- Insight Card 2: How You Learn Best (Group B - Learning & Thinking Style)
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('bpharm_y1_learning_style_visual', 'academic', 'Visual learning preference (diagrams, visual examples). Reflects visual comprehension.', 1, FALSE),
('bpharm_y1_learning_style_practical', 'academic', 'Practical learning preference (doing, hands-on). Reflects applied learning.', 1, FALSE),
('bpharm_y1_learning_style_theoretical', 'academic', 'Theoretical learning preference (reading, concepts). Reflects conceptual learning.', 1, FALSE),
('bpharm_y1_learning_style_explanatory', 'academic', 'Explanatory learning preference (teaching others). Reflects explanatory strength.', 1, FALSE),
('bpharm_y1_theory_tolerance_high', 'academic', 'High tolerance for theory-heavy content. Reflects theoretical comfort.', 1, FALSE),
('bpharm_y1_theory_tolerance_medium', 'academic', 'Medium theory tolerance. Reflects manageable theory load.', 1, FALSE),
('bpharm_y1_theory_tolerance_low', 'academic', 'Low theory tolerance, draining. Reflects theory fatigue.', 1, FALSE),
('bpharm_y1_comprehension_style_read', 'academic', 'Comprehension through reading and rereading. Reflects textual learning.', 1, FALSE),
('bpharm_y1_comprehension_style_example', 'academic', 'Comprehension through examples. Reflects example-based learning.', 1, FALSE),
('bpharm_y1_comprehension_style_practical', 'academic', 'Comprehension through practical doing. Reflects hands-on learning.', 1, FALSE),
('bpharm_y1_comprehension_style_explain', 'academic', 'Comprehension through explaining to others. Reflects explanatory learning.', 1, FALSE),
('bpharm_y1_cognitive_preference_applied', 'academic', 'Preference for real-world application. Reflects applied thinking.', 1, FALSE),
('bpharm_y1_cognitive_preference_conceptual', 'academic', 'Preference for conceptual depth. Reflects conceptual thinking.', 1, FALSE),
('bpharm_y1_cognitive_preference_structured', 'academic', 'Preference for clear structure. Reflects structured thinking.', 1, FALSE),
('bpharm_y1_cognitive_preference_light', 'academic', 'Preference for light and straightforward content. Reflects simplicity preference.', 1, FALSE),
('bpharm_y1_academic_energy_high', 'academic', 'High academic energy, curious and engaging. Reflects academic enthusiasm.', 1, FALSE),
('bpharm_y1_academic_energy_medium', 'academic', 'Medium academic energy, neutral. Reflects routine engagement.', 1, FALSE),
('bpharm_y1_academic_energy_low', 'academic', 'Low academic energy, draining. Reflects academic fatigue.', 1, FALSE)

ON CONFLICT (signal_name) DO NOTHING;

-- Insight Card 3: What Currently Holds Your Interest (Group C - Subject Curiosity + Interests)
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('bpharm_y1_subject_interest_pharmacology_early', 'academic', 'Early interest in pharmacology. Reflects clinical orientation potential.', 1, FALSE),
('bpharm_y1_subject_interest_pharmaceutics_early', 'academic', 'Early interest in pharmaceutics. Reflects formulation orientation potential.', 1, FALSE),
('bpharm_y1_subject_interest_chemistry_early', 'academic', 'Early interest in pharmaceutical chemistry. Reflects chemical orientation potential.', 1, FALSE),
('bpharm_y1_subject_interest_pharmacognosy_early', 'academic', 'Early interest in pharmacognosy. Reflects natural products orientation potential.', 1, FALSE),
('bpharm_y1_subject_interest_anatomy_early', 'academic', 'Early interest in human anatomy and physiology. Reflects biological systems interest.', 1, FALSE),
('bpharm_y1_subject_interest_analysis_early', 'academic', 'Early interest in pharmaceutical analysis. Reflects analytical orientation potential.', 1, FALSE),
('bpharm_y1_subject_exploration_open', 'academic', 'Open to subject exploration. Reflects curiosity and flexibility.', 1, FALSE),
('bpharm_y1_creative_energy_high', 'academic', 'High creative energy (music, art, creative work). Reflects creative expression.', 1, FALSE),
('bpharm_y1_creative_energy_medium', 'academic', 'Medium creative energy. Reflects moderate creative interest.', 1, FALSE),
('bpharm_y1_creative_energy_low', 'academic', 'Low creative energy. Reflects limited creative expression.', 1, FALSE),
('bpharm_y1_physical_energy_high', 'academic', 'High physical energy (sports, physical activity). Reflects physical engagement.', 1, FALSE),
('bpharm_y1_physical_energy_medium', 'academic', 'Medium physical energy. Reflects moderate physical engagement.', 1, FALSE),
('bpharm_y1_physical_energy_low', 'academic', 'Low physical energy. Reflects limited physical engagement.', 1, FALSE),
('bpharm_y1_social_energy_high', 'academic', 'High social energy (content creation, social media). Reflects social engagement.', 1, FALSE),
('bpharm_y1_social_energy_medium', 'academic', 'Medium social energy. Reflects moderate social engagement.', 1, FALSE),
('bpharm_y1_social_energy_low', 'academic', 'Low social energy. Reflects limited social engagement.', 1, FALSE),
('bpharm_y1_intellectual_curiosity_high', 'academic', 'High intellectual curiosity (reading, learning). Reflects knowledge-seeking.', 1, FALSE),
('bpharm_y1_intellectual_curiosity_medium', 'academic', 'Medium intellectual curiosity. Reflects moderate knowledge-seeking.', 1, FALSE),
('bpharm_y1_intellectual_curiosity_low', 'academic', 'Low intellectual curiosity. Reflects limited knowledge-seeking.', 1, FALSE),
('bpharm_y1_helping_orientation_high', 'academic', 'High helping orientation. Reflects service and support interest.', 1, FALSE),
('bpharm_y1_helping_orientation_medium', 'academic', 'Medium helping orientation. Reflects moderate service interest.', 1, FALSE),
('bpharm_y1_helping_orientation_low', 'academic', 'Low helping orientation. Reflects limited service interest.', 1, FALSE),
('bpharm_y1_confidence_source_appreciation', 'academic', 'Confidence from appreciation and recognition. Reflects external validation preference.', 1, FALSE),
('bpharm_y1_confidence_source_completion', 'academic', 'Confidence from task completion. Reflects achievement orientation.', 1, FALSE),
('bpharm_y1_confidence_source_helping', 'academic', 'Confidence from helping others understand. Reflects teaching orientation.', 1, FALSE),
('bpharm_y1_confidence_source_physical', 'academic', 'Confidence from physical performance. Reflects physical achievement orientation.', 1, FALSE),
('bpharm_y1_confidence_source_background', 'academic', 'Confidence from staying behind the scenes. Reflects low-profile preference.', 1, FALSE),
('bpharm_y1_intrinsic_motivation_talking', 'academic', 'Intrinsic motivation from talking and explaining. Reflects communication energy.', 1, FALSE),
('bpharm_y1_intrinsic_motivation_creating', 'academic', 'Intrinsic motivation from creating something. Reflects creative energy.', 1, FALSE),
('bpharm_y1_intrinsic_motivation_solving', 'academic', 'Intrinsic motivation from solving problems. Reflects problem-solving energy.', 1, FALSE),
('bpharm_y1_intrinsic_motivation_organizing', 'academic', 'Intrinsic motivation from organizing things. Reflects organizational energy.', 1, FALSE),
('bpharm_y1_intrinsic_motivation_physical', 'academic', 'Intrinsic motivation from being active physically. Reflects physical energy.', 1, FALSE)

ON CONFLICT (signal_name) DO NOTHING;

-- Insight Card 4: Your Comfort with Hands-On Work (Group D - Lab & Execution Orientation)
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('bpharm_y1_lab_comfort_level_high', 'academic', 'High comfort with lab sessions, interested and alert. Reflects lab engagement.', 1, FALSE),
('bpharm_y1_lab_comfort_level_medium', 'academic', 'Medium lab comfort, slightly nervous but okay. Reflects manageable lab engagement.', 1, FALSE),
('bpharm_y1_lab_comfort_level_low', 'academic', 'Low lab comfort, confused but learning. Reflects lab adjustment challenge.', 1, FALSE),
('bpharm_y1_lab_engagement_minimal', 'academic', 'Minimal lab engagement, just completing requirements. Reflects low lab interest.', 1, FALSE),
('bpharm_y1_execution_style_formulation', 'academic', 'Execution preference for formulation preparation. Reflects manufacturing interest.', 1, FALSE),
('bpharm_y1_execution_style_analysis', 'academic', 'Execution preference for measuring and analyzing. Reflects analytical orientation.', 1, FALSE),
('bpharm_y1_execution_style_procedures', 'academic', 'Execution preference for following procedures carefully. Reflects compliance orientation.', 1, FALSE),
('bpharm_y1_execution_style_understanding', 'academic', 'Execution preference for understanding what happens. Reflects conceptual execution.', 1, FALSE),
('bpharm_y1_execution_style_speed', 'academic', 'Execution preference for finishing quickly. Reflects speed bias.', 1, FALSE),
('bpharm_y1_pressure_response_lab_calm', 'academic', 'Calm response to lab failures, troubleshoots. Reflects problem-solving resilience.', 1, FALSE),
('bpharm_y1_pressure_response_lab_ask_classmates', 'academic', 'Asks classmates when lab fails. Reflects collaborative problem-solving.', 1, FALSE),
('bpharm_y1_pressure_response_lab_ask_faculty', 'academic', 'Asks faculty immediately when lab fails. Reflects guided execution.', 1, FALSE),
('bpharm_y1_pressure_response_lab_stress', 'academic', 'Stress response to lab failures. Reflects stress sensitivity.', 1, FALSE),
('bpharm_y1_pressure_response_lab_move_on', 'academic', 'Moves on quickly when lab fails. Reflects low lab commitment.', 1, FALSE)

ON CONFLICT (signal_name) DO NOTHING;

-- Insight Card 5: How You Work With Others (Group F - Social & Confidence Dynamics)
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('bpharm_y1_teamwork_orientation_energizing', 'academic', 'Group work feels energizing. Reflects high collaboration preference.', 1, FALSE),
('bpharm_y1_teamwork_orientation_fine', 'academic', 'Group work feels fine if roles are clear. Reflects structured collaboration preference.', 1, FALSE),
('bpharm_y1_teamwork_orientation_stressful', 'academic', 'Group work feels slightly stressful. Reflects collaboration challenge.', 1, FALSE),
('bpharm_y1_teamwork_orientation_draining', 'academic', 'Group work feels draining. Reflects low collaboration preference.', 1, FALSE),
('bpharm_y1_people_vs_systems_people', 'academic', 'Preference for working with people. Reflects people orientation.', 1, FALSE),
('bpharm_y1_people_vs_systems_systems', 'academic', 'Preference for working with systems and processes. Reflects systems orientation.', 1, FALSE),
('bpharm_y1_people_vs_systems_data', 'academic', 'Preference for working with data and numbers. Reflects data orientation.', 1, FALSE),
('bpharm_y1_people_vs_systems_concepts', 'academic', 'Preference for working with ideas and concepts. Reflects conceptual orientation.', 1, FALSE),
('bpharm_y1_communication_comfort_enjoy', 'academic', 'Enjoys explaining to others. Reflects communication strength.', 1, FALSE),
('bpharm_y1_communication_comfort_conditional', 'academic', 'Can explain if needed. Reflects conditional communication comfort.', 1, FALSE),
('bpharm_y1_communication_comfort_avoid', 'academic', 'Avoids explaining to others. Reflects communication discomfort.', 1, FALSE),
('bpharm_y1_campus_engagement_sports', 'academic', 'Engagement in sports teams. Reflects physical engagement and team participation.', 1, FALSE),
('bpharm_y1_campus_engagement_cultural', 'academic', 'Engagement in cultural events. Reflects creative and social participation.', 1, FALSE),
('bpharm_y1_campus_engagement_nss', 'academic', 'Engagement in NSS/social work. Reflects service orientation.', 1, FALSE),
('bpharm_y1_campus_engagement_committees', 'academic', 'Engagement in student committees. Reflects leadership orientation.', 1, FALSE),
('bpharm_y1_campus_engagement_none', 'academic', 'No campus engagement yet. Reflects limited participation.', 1, FALSE),
('bpharm_y1_participation_motivation_enjoy', 'academic', 'Participation motivation: enjoyment. Reflects intrinsic engagement.', 1, FALSE),
('bpharm_y1_participation_motivation_confidence', 'academic', 'Participation motivation: builds confidence. Reflects growth orientation.', 1, FALSE),
('bpharm_y1_participation_motivation_friends', 'academic', 'Participation motivation: friends involved. Reflects social connection preference.', 1, FALSE),
('bpharm_y1_participation_motivation_future', 'academic', 'Participation motivation: looks good for future. Reflects strategic thinking.', 1, FALSE),
('bpharm_y1_participation_motivation_exploring', 'academic', 'Participation motivation: just exploring. Reflects exploration orientation.', 1, FALSE),
('bpharm_y1_inhibition_time_management', 'academic', 'Non-participation reason: time management issues. Reflects organizational challenge.', 1, FALSE),
('bpharm_y1_inhibition_confidence', 'academic', 'Non-participation reason: not confident. Reflects confidence challenge.', 1, FALSE),
('bpharm_y1_inhibition_uncertainty', 'academic', 'Non-participation reason: don''t know what to join. Reflects exploration uncertainty.', 1, FALSE),
('bpharm_y1_inhibition_interest', 'academic', 'Non-participation reason: not interested. Reflects low engagement preference.', 1, FALSE),
('bpharm_y1_inhibition_later', 'academic', 'Non-participation reason: planning later. Reflects delayed engagement preference.', 1, FALSE)

ON CONFLICT (signal_name) DO NOTHING;

-- Insight Card 6: Your Current Stage of Clarity (Group H - Degree Relationship & Self-Perception)
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('bpharm_y1_degree_relationship_interesting', 'academic', 'B.Pharm feels interesting. Reflects positive degree relationship.', 1, FALSE),
('bpharm_y1_degree_relationship_neutral', 'academic', 'B.Pharm feels neutral. Reflects conditional degree relationship.', 1, FALSE),
('bpharm_y1_degree_relationship_confusing', 'academic', 'B.Pharm feels confusing. Reflects degree adjustment challenge.', 1, FALSE),
('bpharm_y1_degree_relationship_different', 'academic', 'B.Pharm feels different from expectations. Reflects expectation mismatch.', 1, FALSE),
('bpharm_y1_identity_comfort_proud', 'academic', 'Proud when asked about studying. Reflects strong professional identity.', 1, FALSE),
('bpharm_y1_identity_comfort_comfortable', 'academic', 'Comfortable when asked about studying. Reflects neutral professional identity.', 1, FALSE),
('bpharm_y1_identity_comfort_unsure', 'academic', 'Unsure how to explain when asked. Reflects identity uncertainty.', 1, FALSE),
('bpharm_y1_identity_comfort_defensive', 'academic', 'Slightly defensive when asked. Reflects identity discomfort.', 1, FALSE),
('bpharm_y1_self_expectation_belief_later', 'academic', 'Belief that things will make sense later. Reflects patience and optimism.', 1, FALSE),
('bpharm_y1_self_expectation_belief_time', 'academic', 'Belief that time is needed to understand self. Reflects self-awareness orientation.', 1, FALSE),
('bpharm_y1_self_expectation_belief_should_know', 'academic', 'Belief that should already know more. Reflects self-expectation pressure.', 1, FALSE),
('bpharm_y1_self_expectation_belief_okay_slow', 'academic', 'Belief that okay figuring slowly. Reflects self-acceptance.', 1, FALSE),
('bpharm_y1_clarity_stage_discovering', 'academic', 'Clarity stage: still discovering self. Reflects exploration phase.', 1, FALSE),
('bpharm_y1_clarity_stage_finding_direction', 'academic', 'Clarity stage: slowly finding direction. Reflects orientation phase.', 1, FALSE),
('bpharm_y1_clarity_stage_needs_exposure', 'academic', 'Clarity stage: needs exposure before deciding. Reflects information-seeking phase.', 1, FALSE),
('bpharm_y1_clarity_stage_okay_not_knowing', 'academic', 'Clarity stage: okay not knowing yet. Reflects acceptance phase.', 1, FALSE),
('bpharm_y1_future_emotion_curious', 'academic', 'Future emotion: curious. Reflects exploration orientation.', 1, FALSE),
('bpharm_y1_future_emotion_anxious', 'academic', 'Future emotion: slightly anxious. Reflects concern and pressure.', 1, FALSE),
('bpharm_y1_future_emotion_hopeful', 'academic', 'Future emotion: unsure but hopeful. Reflects cautious optimism.', 1, FALSE),
('bpharm_y1_future_emotion_not_thinking', 'academic', 'Future emotion: not thinking much yet. Reflects present-focused orientation.', 1, FALSE)

ON CONFLICT (signal_name) DO NOTHING;

-- Financial Awareness (Group G - Light, Year 1 Safe)
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('bpharm_y1_financial_awareness_not_concern', 'academic', 'Financial awareness: not a concern yet. Reflects low financial pressure.', 1, FALSE),
('bpharm_y1_financial_awareness_aware_not_stressed', 'academic', 'Financial awareness: aware but not stressed. Reflects moderate financial awareness.', 1, FALSE),
('bpharm_y1_financial_awareness_worry_sometimes', 'academic', 'Financial awareness: worry sometimes. Reflects financial concern.', 1, FALSE),
('bpharm_y1_financial_awareness_family_reminds', 'academic', 'Financial awareness: family reminds often. Reflects family expectation pressure.', 1, FALSE),
('bpharm_y1_stage_priority_learning', 'academic', 'Stage priority: learning properly. Reflects academic focus.', 1, FALSE),
('bpharm_y1_stage_priority_adjusting', 'academic', 'Stage priority: adjusting to college. Reflects transition focus.', 1, FALSE),
('bpharm_y1_stage_priority_confidence', 'academic', 'Stage priority: building confidence. Reflects self-development focus.', 1, FALSE),
('bpharm_y1_stage_priority_exploring', 'academic', 'Stage priority: exploring interests. Reflects exploration focus.', 1, FALSE)

ON CONFLICT (signal_name) DO NOTHING;

