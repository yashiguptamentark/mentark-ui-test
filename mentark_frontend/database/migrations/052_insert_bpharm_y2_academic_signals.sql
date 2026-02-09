-- =====================================================
-- MIGRATION 052: Insert B.Pharm Year 2 Academic Signal Definitions
-- B.Pharm Year 2 Signal Canon v1 - Academic Domain
-- =====================================================
-- 
-- This migration defines the academic signals for B.Pharm Year 2 students.
-- These signals are extracted from Year 2 questions and used to compute
-- 8 Insight Cards for capability testing & exposure analytics.
--
-- IMPORTANT:
-- - All signals have domain = 'academic'
-- - Signals are deterministic, not AI-inferred
-- - Used for Year 2 exploration & awareness analytics
-- - Signals map to 8 Insight Cards
-- =====================================================

-- =====================================================
-- B.PHARM YEAR 2 ACADEMIC SIGNALS (Core Signals for 8 Insight Cards)
-- =====================================================

-- Insight Card 1: Subject Affinity Pattern Signals (Domain A - Subject & Concept Attraction)
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('bpharm_y2_subject_affinity_pharmacology', 'academic', 'Interest in pharmacology subjects. Reflects clinical and therapeutic orientation.', 1, FALSE),
('bpharm_y2_subject_affinity_pharmaceutics', 'academic', 'Interest in pharmaceutics subjects. Reflects formulation and manufacturing orientation.', 1, FALSE),
('bpharm_y2_subject_affinity_chemistry', 'academic', 'Interest in pharmaceutical chemistry subjects. Reflects chemical and analytical orientation.', 1, FALSE),
('bpharm_y2_subject_affinity_pharmacognosy', 'academic', 'Interest in pharmacognosy subjects. Reflects natural products orientation.', 1, FALSE),
('bpharm_y2_subject_affinity_biochemistry', 'academic', 'Interest in biochemistry and pathophysiology. Reflects biological systems orientation.', 1, FALSE),
('bpharm_y2_conceptual_priority_high', 'academic', 'High preference for conceptual understanding (mechanism of action). Reflects cognitive thinking style.', 1, FALSE),
('bpharm_y2_clinical_application_interest', 'academic', 'Interest in therapeutic applications. Reflects clinical and practical orientation.', 1, FALSE),
('bpharm_y2_patient_safety_focus', 'academic', 'Focus on side effects and safety. Reflects patient safety orientation.', 1, FALSE),
('bpharm_y2_therapeutic_logic_interest', 'academic', 'Interest in drug interactions and therapeutic logic. Reflects clinical reasoning.', 1, FALSE),
('bpharm_y2_pharmacology_low_fit', 'academic', 'Low fit with pharmacology topics. Reflects clinical disinterest.', 1, FALSE),
('bpharm_y2_manufacturing_interest', 'academic', 'Interest in dosage forms (tablets, capsules). Reflects manufacturing orientation.', 1, FALSE),
('bpharm_y2_advanced_formulation_interest', 'academic', 'Interest in drug delivery systems. Reflects advanced formulation orientation.', 1, FALSE),
('bpharm_y2_industry_formulation_signal', 'academic', 'Interest in industrial pharmacy. Reflects industry process fit.', 1, FALSE),
('bpharm_y2_quality_focus', 'academic', 'Focus on stability and packaging. Reflects quality and compliance orientation.', 1, FALSE),
('bpharm_y2_pharmaceutics_low_engagement', 'academic', 'Low engagement with pharmaceutics. Reflects formulation disinterest.', 1, FALSE),
('bpharm_y2_chemical_creation_interest', 'academic', 'Interest in drug synthesis. Reflects chemical creation orientation.', 1, FALSE),
('bpharm_y2_analytical_depth_interest', 'academic', 'Interest in SAR and analysis. Reflects analytical thinking.', 1, FALSE),
('bpharm_y2_qa_qc_fit', 'academic', 'Interest in quality testing. Reflects QA/QC orientation.', 1, FALSE),
('bpharm_y2_chemistry_aversion', 'academic', 'Aversion to chemistry. Reflects chemistry disinterest.', 1, FALSE),
('bpharm_y2_natural_medicine_interest', 'academic', 'Interest in natural drug sources. Reflects natural medicine orientation.', 1, FALSE),
('bpharm_y2_compound_isolation_interest', 'academic', 'Interest in extraction and isolation. Reflects research orientation.', 1, FALSE),
('bpharm_y2_alt_medicine_path', 'academic', 'Interest in herbal formulations. Reflects alternative medicine path.', 1, FALSE),
('bpharm_y2_research_orientation', 'academic', 'Interest in microscopy and research methods. Reflects research orientation.', 1, FALSE),
('bpharm_y2_pharmacognosy_low_fit', 'academic', 'Low fit with pharmacognosy. Reflects natural products disinterest.', 1, FALSE),
('bpharm_y2_theory_tolerance_high', 'academic', 'High tolerance for theory-heavy subjects. Reflects theoretical learning comfort.', 1, FALSE),
('bpharm_y2_theory_tolerance_medium', 'academic', 'Medium tolerance for theory-heavy subjects. Reflects moderate theoretical comfort.', 1, FALSE),
('bpharm_y2_theory_fatigue', 'academic', 'Fatigue with theory-heavy subjects. Reflects theoretical drain.', 1, FALSE),
('bpharm_y2_theory_aversion', 'academic', 'Aversion to theory-heavy subjects. Reflects theoretical avoidance.', 1, FALSE),
('bpharm_y2_conceptual_exam_fit', 'academic', 'Fit with concept-based exams. Reflects conceptual strength.', 1, FALSE),
('bpharm_y2_applied_exam_fit', 'academic', 'Fit with application-based exams. Reflects applied strength.', 1, FALSE),
('bpharm_y2_recall_exam_fit', 'academic', 'Fit with memory-based exams. Reflects recall strength.', 1, FALSE),
('bpharm_y2_balanced_exam_fit', 'academic', 'Fit with mixed exam types. Reflects balanced academic capability.', 1, FALSE),
('bpharm_y2_teaching_signal_high', 'academic', 'High natural comfort with teaching concepts. Reflects teaching orientation.', 1, FALSE),
('bpharm_y2_teaching_signal_medium', 'academic', 'Medium comfort with teaching concepts. Reflects potential teaching capability.', 1, FALSE),
('bpharm_y2_teaching_discomfort', 'academic', 'Discomfort with teaching concepts. Reflects teaching disinterest.', 1, FALSE)

ON CONFLICT (signal_name) DO NOTHING;

-- Insight Card 2: Lab & Practical Comfort Signals (Domain B - Lab, Practical & Hands-On Comfort)
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('bpharm_y2_lab_orientation_high', 'academic', 'High enjoyment of lab work. Reflects practical engagement.', 1, FALSE),
('bpharm_y2_lab_orientation_medium', 'academic', 'Medium comfort with lab work. Reflects moderate practical engagement.', 1, FALSE),
('bpharm_y2_lab_orientation_low', 'academic', 'Low tolerance for lab work. Reflects low practical engagement.', 1, FALSE),
('bpharm_y2_lab_aversion', 'academic', 'Aversion to lab work. Reflects practical disengagement.', 1, FALSE),
('bpharm_y2_compliance_orientation', 'academic', 'Preference for following SOPs exactly. Reflects structure and rule orientation.', 1, FALSE),
('bpharm_y2_conceptual_execution', 'academic', 'Preference for understanding every step. Reflects structured but thoughtful execution.', 1, FALSE),
('bpharm_y2_speed_bias', 'academic', 'Bias toward finishing fast. Reflects efficiency over depth.', 1, FALSE),
('bpharm_y2_low_engagement_signal', 'academic', 'Low engagement, just completing tasks. Reflects disengagement.', 1, FALSE),
('bpharm_y2_resilience_signal_high', 'academic', 'High resilience when experiments fail. Reflects problem-solving resilience.', 1, FALSE),
('bpharm_y2_guided_execution', 'academic', 'Preference for asking for help. Reflects collaborative problem-solving.', 1, FALSE),
('bpharm_y2_stress_sensitivity', 'academic', 'Sensitivity to stress when experiments fail. Reflects stress response.', 1, FALSE),
('bpharm_y2_low_lab_commitment', 'academic', 'Low commitment to lab work, loses interest. Reflects execution challenges.', 1, FALSE),
('bpharm_y2_industry_formulation_fit', 'academic', 'Satisfaction with formulation preparation practicals. Reflects industry process fit.', 1, FALSE),
('bpharm_y2_natural_product_research', 'academic', 'Satisfaction with extraction work. Reflects natural product research interest.', 1, FALSE),
('bpharm_y2_clinical_research_fit', 'academic', 'Satisfaction with simulation/animal studies. Reflects clinical research orientation.', 1, FALSE),
('bpharm_y2_practical_disengagement', 'academic', 'Disengagement from practicals. Reflects low practical interest.', 1, FALSE),
('bpharm_y2_qa_qc_fit_high', 'academic', 'High comfort with repetitive precision work. Reflects QA/QC fit.', 1, FALSE),
('bpharm_y2_qa_qc_fit_medium', 'academic', 'Medium comfort with repetitive precision work. Reflects moderate QA/QC fit.', 1, FALSE),
('bpharm_y2_qa_qc_fit_low', 'academic', 'Low comfort with repetitive precision work. Reflects QA/QC mismatch.', 1, FALSE),
('bpharm_y2_structure_preference_high', 'academic', 'High preference for structured and predictable work. Reflects structure need.', 1, FALSE)

ON CONFLICT (signal_name) DO NOTHING;

-- Insight Card 3: Thinking & Learning Style Signals (Domain C - Thinking & Learning Style)
-- (Note: Some signals overlap with Card 1 - this is intentional as they serve dual purposes)
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('bpharm_y2_competitive_drive_high', 'academic', 'High competitive drive and motivation. Reflects competitive resilience.', 1, FALSE),
('bpharm_y2_competitive_drive_medium', 'academic', 'Medium competitive response. Reflects neutral competition response.', 1, FALSE),
('bpharm_y2_competitive_anxiety', 'academic', 'Anxiety from competition. Reflects comparison stress.', 1, FALSE),
('bpharm_y2_future_emotional_state_curious', 'academic', 'Curious emotional state about future. Reflects exploration orientation.', 1, FALSE),
('bpharm_y2_future_emotional_state_cautious', 'academic', 'Cautious emotional state about future. Reflects careful exploration.', 1, FALSE),
('bpharm_y2_future_emotional_state_stressed', 'academic', 'Stressed emotional state about future. Reflects anxiety and pressure.', 1, FALSE),
('bpharm_y2_future_emotional_state_avoidant', 'academic', 'Avoidant emotional state about future. Reflects avoidance and fear.', 1, FALSE),
('bpharm_y2_decision_style_analytical', 'academic', 'Logical and data-based decision-making. Reflects analytical approach.', 1, FALSE),
('bpharm_y2_decision_style_guided', 'academic', 'Advice-driven decision-making. Reflects external validation preference.', 1, FALSE),
('bpharm_y2_decision_style_intuitive', 'academic', 'Instinct-based decision-making. Reflects intuitive approach.', 1, FALSE),
('bpharm_y2_decision_style_avoidant', 'academic', 'Delayed or avoided decision-making. Reflects decision paralysis.', 1, FALSE),
('bpharm_y2_adaptability_high', 'academic', 'High adaptability when plans fail. Reflects resilience and flexibility.', 1, FALSE),
('bpharm_y2_adaptability_medium', 'academic', 'Medium adaptability, takes time to recover. Reflects moderate resilience.', 1, FALSE),
('bpharm_y2_adaptability_low', 'academic', 'Low adaptability, feels stuck. Reflects rigidity.', 1, FALSE),
('bpharm_y2_routine_stability_high', 'academic', 'High stability in daily routines. Reflects structure preference.', 1, FALSE),
('bpharm_y2_routine_stability_medium', 'academic', 'Medium stability in daily routines. Reflects moderate structure preference.', 1, FALSE),
('bpharm_y2_routine_instability', 'academic', 'Chaotic daily routines. Reflects low structure preference.', 1, FALSE),
('bpharm_y2_pressure_positive', 'academic', 'Positive response to pressure as motivation. Reflects pressure resilience.', 1, FALSE),
('bpharm_y2_pressure_neutral', 'academic', 'Neutral response to pressure. Reflects moderate pressure tolerance.', 1, FALSE),
('bpharm_y2_pressure_negative', 'academic', 'Negative response to pressure as draining. Reflects pressure sensitivity.', 1, FALSE),
('bpharm_y2_comparison_sensitivity_positive', 'academic', 'Positive response to comparison, pushes harder. Reflects competitive resilience.', 1, FALSE),
('bpharm_y2_comparison_sensitivity_neutral', 'academic', 'Neutral response to comparison. Reflects balanced comparison response.', 1, FALSE),
('bpharm_y2_comparison_sensitivity_negative', 'academic', 'Negative response to comparison, feels behind. Reflects comparison anxiety.', 1, FALSE),
('bpharm_y2_motivation_source_intrinsic', 'academic', 'Motivation from interest. Reflects internal drive.', 1, FALSE),
('bpharm_y2_motivation_source_security', 'academic', 'Motivation from stability and security. Reflects security drive.', 1, FALSE),
('bpharm_y2_motivation_source_extrinsic', 'academic', 'Motivation from external pressure. Reflects external validation drive.', 1, FALSE)

ON CONFLICT (signal_name) DO NOTHING;

-- Insight Card 4: Interests & Expression Style Signals (Domain D - Interests, Hobbies & Identity)
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('bpharm_y2_expression_writing', 'academic', 'Interest in writing and blogging. Reflects writing expression.', 1, FALSE),
('bpharm_y2_expression_speaking', 'academic', 'Interest in speaking and presenting. Reflects verbal expression.', 1, FALSE),
('bpharm_y2_expression_teaching', 'academic', 'Interest in teaching juniors. Reflects teaching expression.', 1, FALSE),
('bpharm_y2_expression_leadership', 'academic', 'Interest in leadership and coordination. Reflects leadership expression.', 1, FALSE),
('bpharm_y2_expression_creative', 'academic', 'Interest in creative activities. Reflects creative expression.', 1, FALSE),
('bpharm_y2_expression_low', 'academic', 'Low expression interest outside academics. Reflects limited expression outlets.', 1, FALSE),
('bpharm_y2_social_role_explainer', 'academic', 'People come for explanations. Reflects explanatory strength.', 1, FALSE),
('bpharm_y2_social_role_advisor', 'academic', 'People come for advice. Reflects advisory strength.', 1, FALSE),
('bpharm_y2_social_role_organizer', 'academic', 'People come for organization. Reflects organizational strength.', 1, FALSE),
('bpharm_y2_social_role_resource', 'academic', 'People come for notes and material. Reflects resource provision.', 1, FALSE),
('bpharm_y2_orientation_type_people', 'academic', 'Drawn to people and communication. Reflects people orientation.', 1, FALSE),
('bpharm_y2_orientation_type_systems', 'academic', 'Drawn to systems and processes. Reflects systems orientation.', 1, FALSE),
('bpharm_y2_orientation_type_concepts', 'academic', 'Drawn to ideas and concepts. Reflects conceptual orientation.', 1, FALSE),
('bpharm_y2_work_environment_independent', 'academic', 'Preference for independent work. Reflects autonomy preference.', 1, FALSE),
('bpharm_y2_work_environment_teams', 'academic', 'Preference for team work. Reflects collaboration preference.', 1, FALSE),
('bpharm_y2_work_environment_people', 'academic', 'Preference for working with clients/patients. Reflects people-facing preference.', 1, FALSE),
('bpharm_y2_professional_identity_strong', 'academic', 'Strong professional identity as pharmacy professional. Reflects pride and ownership.', 1, FALSE),
('bpharm_y2_professional_identity_neutral', 'academic', 'Neutral professional identity. Reflects conditional identity.', 1, FALSE),
('bpharm_y2_professional_identity_weak', 'academic', 'Weak professional identity, uncertain. Reflects identity disconnection.', 1, FALSE),
('bpharm_y2_degree_alignment_high', 'academic', 'B.Pharm feels like strong foundation. Reflects positive degree alignment.', 1, FALSE),
('bpharm_y2_degree_alignment_medium', 'academic', 'B.Pharm feels useful but incomplete. Reflects conditional degree alignment.', 1, FALSE),
('bpharm_y2_degree_alignment_low', 'academic', 'B.Pharm feels like something to move away from. Reflects degree misalignment.', 1, FALSE)

ON CONFLICT (signal_name) DO NOTHING;

-- Insight Card 5: Skill Curiosity Map Signals (Domain E - Parallel Skill Curiosity)
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('bpharm_y2_skill_interest_regulatory_writing', 'academic', 'Interest in regulatory writing skills. Reflects regulatory skill curiosity.', 1, FALSE),
('bpharm_y2_skill_interest_data', 'academic', 'Interest in data and Excel skills. Reflects data skill curiosity.', 1, FALSE),
('bpharm_y2_skill_interest_communication', 'academic', 'Interest in communication skills. Reflects communication skill curiosity.', 1, FALSE),
('bpharm_y2_skill_interest_research_writing', 'academic', 'Interest in research writing skills. Reflects research skill curiosity.', 1, FALSE),
('bpharm_y2_skill_interest_business', 'academic', 'Interest in business basics. Reflects business skill curiosity.', 1, FALSE)

ON CONFLICT (signal_name) DO NOTHING;

-- Insight Card 6: Career Awareness Pattern Signals (Domain F - Industry & Role Awareness)
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('bpharm_y2_career_curiosity_manufacturing', 'academic', 'Curiosity about manufacturing roles. Reflects industry career awareness.', 1, FALSE),
('bpharm_y2_career_curiosity_qa_qc', 'academic', 'Curiosity about QA/QC roles. Reflects quality career awareness.', 1, FALSE),
('bpharm_y2_career_curiosity_clinical', 'academic', 'Curiosity about clinical research/CRO roles. Reflects clinical career awareness.', 1, FALSE),
('bpharm_y2_career_curiosity_regulatory', 'academic', 'Curiosity about regulatory affairs roles. Reflects regulatory career awareness.', 1, FALSE),
('bpharm_y2_career_curiosity_commercial', 'academic', 'Curiosity about sales/marketing roles. Reflects commercial career awareness.', 1, FALSE),
('bpharm_y2_career_curiosity_academic', 'academic', 'Curiosity about academic roles. Reflects academic career awareness.', 1, FALSE),
('bpharm_y2_medical_comm_signal_high', 'academic', 'High comfort explaining medicines to doctors. Reflects medical communication capability.', 1, FALSE),
('bpharm_y2_medical_comm_signal_medium', 'academic', 'Medium comfort, possible later. Reflects conditional medical communication capability.', 1, FALSE),
('bpharm_y2_medical_comm_signal_low', 'academic', 'Low comfort explaining medicines to doctors. Reflects medical communication discomfort.', 1, FALSE),
('bpharm_y2_pg_direction_mpharm', 'academic', 'Curiosity about M.Pharm higher studies. Reflects academic advancement interest.', 1, FALSE),
('bpharm_y2_pg_direction_mba', 'academic', 'Curiosity about MBA. Reflects business pivot interest.', 1, FALSE),
('bpharm_y2_pg_direction_clinical', 'academic', 'Curiosity about clinical research. Reflects clinical research orientation.', 1, FALSE),
('bpharm_y2_pg_direction_govt', 'academic', 'Curiosity about government exams. Reflects stable career and exam orientation.', 1, FALSE),
('bpharm_y2_pg_direction_unsure', 'academic', 'Uncertainty about higher studies direction. Reflects low clarity.', 1, FALSE)

ON CONFLICT (signal_name) DO NOTHING;

-- Insight Card 7: Financial Psychology Signals (Domain G - Financial Psychology - Light)
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('bpharm_y2_financial_urgency_high', 'academic', 'High priority for immediate income after graduation. Reflects financial urgency.', 1, FALSE),
('bpharm_y2_financial_urgency_medium', 'academic', 'Medium priority, balanced approach. Reflects moderate financial urgency.', 1, FALSE),
('bpharm_y2_financial_urgency_low', 'academic', 'Low priority, later income acceptable. Reflects financial flexibility.', 1, FALSE),
('bpharm_y2_financial_support_high', 'academic', 'Strong family support for higher studies. Reflects financial flexibility for PG.', 1, FALSE),
('bpharm_y2_financial_support_medium', 'academic', 'Limited family support for higher studies. Reflects partial financial flexibility.', 1, FALSE),
('bpharm_y2_financial_support_low', 'academic', 'Minimal family support for higher studies. Reflects financial constraints for PG.', 1, FALSE),
('bpharm_y2_mobility_high', 'academic', 'Open to relocation anywhere in India. Reflects high location flexibility.', 1, FALSE),
('bpharm_y2_mobility_medium', 'academic', 'Open to relocation to major cities only. Reflects moderate location flexibility.', 1, FALSE),
('bpharm_y2_mobility_low', 'academic', 'Preference to stay in same state. Reflects moderate location constraints.', 1, FALSE),
('bpharm_y2_mobility_very_low', 'academic', 'Preference to stay near home only. Reflects high location constraints.', 1, FALSE),
('bpharm_y2_risk_appetite_high', 'academic', 'High financial risk tolerance. Reflects comfort with uncertainty.', 1, FALSE),
('bpharm_y2_risk_appetite_medium', 'academic', 'Medium financial risk tolerance. Reflects moderate risk comfort.', 1, FALSE),
('bpharm_y2_risk_appetite_low', 'academic', 'Low financial risk tolerance. Reflects risk aversion.', 1, FALSE),
('bpharm_y2_lifestyle_bias_stability', 'academic', 'Preference for predictable lifestyle. Reflects stability orientation.', 1, FALSE),
('bpharm_y2_lifestyle_bias_flexibility', 'academic', 'Preference for flexible lifestyle. Reflects adaptability orientation.', 1, FALSE),
('bpharm_y2_lifestyle_bias_pressure', 'academic', 'Comfort with high-pressure lifestyle. Reflects pressure tolerance.', 1, FALSE),
('bpharm_y2_concern_finance', 'academic', 'Concern about financial independence. Reflects financial anxiety. Used for tone control only.', 1, FALSE),
('bpharm_y2_concern_decision', 'academic', 'Concern about choosing wrong path. Reflects decision anxiety. Used for tone control only.', 1, FALSE),
('bpharm_y2_concern_family', 'academic', 'Concern about family expectations. Reflects family pressure. Used for tone control only.', 1, FALSE),
('bpharm_y2_concern_time', 'academic', 'Concern about losing time. Reflects time pressure. Used for tone control only.', 1, FALSE),
('bpharm_y2_concern_comparison', 'academic', 'Concern about social comparison. Reflects comparison stress. Used for tone control only.', 1, FALSE)

ON CONFLICT (signal_name) DO NOTHING;

-- Insight Card 8: Exploration Readiness Signals (Domain H - Long-Term Path Clarity)
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('bpharm_y2_clarity_band_clear', 'academic', 'Clear enough future clarity. Reflects moderate confidence.', 1, FALSE),
('bpharm_y2_clarity_band_exploratory', 'academic', 'Exploratory future clarity. Reflects open exploration.', 1, FALSE),
('bpharm_y2_clarity_band_low', 'academic', 'Low future clarity, confused. Reflects high uncertainty.', 1, FALSE),
('bpharm_y2_readiness_for_exploration_high', 'academic', 'High readiness for exploration phase. Reflects exploration orientation.', 1, FALSE),
('bpharm_y2_readiness_for_exploration_medium', 'academic', 'Medium readiness for exploration phase. Reflects moderate exploration orientation.', 1, FALSE),
('bpharm_y2_readiness_for_exploration_low', 'academic', 'Low readiness for exploration phase. Reflects uncertainty about exploration.', 1, FALSE),
('bpharm_y2_readiness_for_exploration_very_low', 'academic', 'Very low readiness for exploration phase. Reflects resistance to exploration.', 1, FALSE)

ON CONFLICT (signal_name) DO NOTHING;

-- =====================================================
-- MIGRATION COMPLETE
-- =====================================================
-- Summary:
-- - 120+ B.Pharm Year 2 academic signals defined
-- - All signals have domain = 'academic'
-- - Signals map to 8 Insight Cards
-- - Organized by domain and insight card
-- - Ready for question insertion and option mapping
-- =====================================================

