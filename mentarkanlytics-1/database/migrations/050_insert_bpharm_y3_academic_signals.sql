-- =====================================================
-- MIGRATION 050: Insert B.Pharm Year 3 Academic Signal Definitions
-- B.Pharm Year 3 Signal Canon v1 - Academic Domain
-- =====================================================
-- 
-- This migration defines the academic signals for B.Pharm Year 3 students.
-- These signals are extracted from Year 3 questions and used to compute
-- 8 Insight Cards for direction & differentiation analytics.
--
-- IMPORTANT:
-- - All signals have domain = 'academic'
-- - Signals are deterministic, not AI-inferred
-- - Used for Year 3 direction & differentiation analytics
-- - Signals map to 8 Insight Cards
-- =====================================================

-- =====================================================
-- B.PHARM YEAR 3 ACADEMIC SIGNALS (Core Signals for 8 Insight Cards)
-- =====================================================

-- Insight Card 1: Thinking Style Signals (Domain A - Cognitive & Thinking Skills)
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('bpharm_conceptual_priority', 'academic', 'Preference for conceptual understanding over memorization. Reflects cognitive thinking style and depth orientation.', 1, FALSE),
('bpharm_theoretical_learning', 'academic', 'Comfort with theoretical and textbook-based learning. Reflects learning style preference.', 1, FALSE),
('bpharm_conceptual_strength', 'academic', 'Strength in conceptual and analytical thinking. Reflects cognitive capability in abstract reasoning.', 1, FALSE),
('bpharm_analytical_depth', 'academic', 'Depth in analytical thinking and pattern recognition. Reflects SAR studies and drug design interest.', 1, FALSE),
('bpharm_interdisciplinary_thinking', 'academic', 'Ability to connect across subjects and domains. Reflects systems thinking and integration capacity.', 1, FALSE),
('bpharm_chemical_reasoning', 'academic', 'Strength in pharmaceutical chemistry and chemical reasoning. Reflects chemistry affinity.', 1, FALSE),
('bpharm_clinical_application', 'academic', 'Focus on clinical application and practical use. Reflects dosage and use orientation.', 1, FALSE),
('bpharm_chemical_analysis', 'academic', 'Interest in chemical structure and analysis. Reflects chemistry-focused thinking.', 1, FALSE),
('bpharm_risk_assessment', 'academic', 'Focus on side effects and risk assessment. Reflects patient safety orientation.', 1, FALSE),
('bpharm_visual_learning', 'academic', 'Preference for visual and diagram-based learning. Reflects learning style.', 1, FALSE),
('bpharm_applied_learning', 'academic', 'Preference for practical examples and applied learning. Reflects hands-on orientation.', 1, FALSE),
('bpharm_explanatory_strength', 'academic', 'Strength in teaching and explaining concepts to others. Reflects communication and teaching capability.', 1, FALSE),
('bpharm_theory_tolerance', 'academic', 'Tolerance for long theoretical content. Reflects reading and study capacity.', 1, FALSE),
('bpharm_applied_strength', 'academic', 'Strength in application-based problems and exams. Reflects practical problem-solving.', 1, FALSE),
('bpharm_recall_strength', 'academic', 'Strength in memory-based exams. Reflects memorization capability.', 1, FALSE),
('bpharm_balanced_exam_fit', 'academic', 'Comfort with mixed exam types. Reflects balanced academic capability.', 1, FALSE),
('bpharm_applied_bridge', 'academic', 'Ability to connect lab work to industry applications. Reflects practical integration.', 1, FALSE),
('bpharm_clinical_research_bridge', 'academic', 'Ability to connect research to patient care. Reflects clinical research orientation.', 1, FALSE),
('bpharm_silo_learning', 'academic', 'Tendency to learn subjects in isolation. Reflects integration challenges.', 1, FALSE)

ON CONFLICT (signal_name) DO NOTHING;

-- Insight Card 2: Work & Skill Orientation Signals (Domain B - Skill Translation & Employability)
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('bpharm_writing_exposure', 'academic', 'Exposure to writing reports, summaries, and explanations. Reflects skill development outside syllabus.', 1, FALSE),
('bpharm_data_exposure', 'academic', 'Exposure to data analysis, Excel, and basic analytics. Reflects data skill development.', 1, FALSE),
('bpharm_communication_exposure', 'academic', 'Exposure to communication and presentation skills. Reflects communication skill development.', 1, FALSE),
('bpharm_documentation_exposure', 'academic', 'Exposure to regulatory and documentation reading. Reflects documentation skill awareness.', 1, FALSE),
('bpharm_skill_exposure_low', 'academic', 'Low exposure to skills outside syllabus. Reflects skill development gaps.', 1, FALSE),
('bpharm_regulatory_skill', 'academic', 'Interest in building regulatory writing skills. Reflects skill overlay readiness.', 1, FALSE),
('bpharm_data_skill', 'academic', 'Interest in building data analysis skills. Reflects analytical skill development.', 1, FALSE),
('bpharm_communication_skill', 'academic', 'Interest in building communication skills. Reflects interpersonal skill development.', 1, FALSE),
('bpharm_research_writing', 'academic', 'Interest in research writing skills. Reflects academic and research orientation.', 1, FALSE),
('bpharm_leadership_signal', 'academic', 'Interest in leadership skills. Reflects management and team orientation.', 1, FALSE),
('bpharm_transferable_writing', 'academic', 'Awareness of writing as transferable skill. Reflects skill convertibility awareness.', 1, FALSE),
('bpharm_transferable_data', 'academic', 'Awareness of data interpretation as transferable skill. Reflects analytical skill awareness.', 1, FALSE),
('bpharm_transferable_communication', 'academic', 'Awareness of communication as transferable skill. Reflects interpersonal skill awareness.', 1, FALSE),
('bpharm_transferable_compliance', 'academic', 'Awareness of compliance as transferable skill. Reflects structure and rule orientation.', 1, FALSE),
('bpharm_skill_overlay_ready', 'academic', 'Readiness to learn skills alongside work or studies. Reflects parallel learning capacity.', 1, FALSE),
('bpharm_skill_overlay_conditional', 'academic', 'Conditional readiness for skill learning with guidance. Reflects guided learning preference.', 1, FALSE),
('bpharm_skill_overlay_resistance', 'academic', 'Resistance to learning additional skills due to overwhelm. Reflects capacity constraints.', 1, FALSE),
('bpharm_structured_learning', 'academic', 'Preference for structured learning programs. Reflects guided learning style.', 1, FALSE),
('bpharm_self_learning', 'academic', 'Preference for self-directed learning. Reflects autonomy and independence.', 1, FALSE),
('bpharm_mentor_dependence', 'academic', 'Preference for mentorship-based learning. Reflects guided development preference.', 1, FALSE)

ON CONFLICT (signal_name) DO NOTHING;

-- Insight Card 3: Financial Readiness Pattern Signals (Domain C - Financial Psychology & Realism)
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('bpharm_early_income_priority', 'academic', 'Priority for immediate income after graduation. Reflects financial urgency and dependency.', 1, FALSE),
('bpharm_balanced_growth', 'academic', 'Balance between income and growth. Reflects moderate financial urgency.', 1, FALSE),
('bpharm_delayed_reward_tolerance', 'academic', 'Tolerance for long-term payoff over immediate income. Reflects financial flexibility.', 1, FALSE),
('bpharm_pg_support_high', 'academic', 'High family support for higher studies. Reflects financial flexibility for PG.', 1, FALSE),
('bpharm_pg_support_medium', 'academic', 'Medium/conditional family support for higher studies. Reflects partial financial flexibility.', 1, FALSE),
('bpharm_pg_constraint', 'academic', 'No family support for higher studies. Reflects financial constraints for PG.', 1, FALSE),
('bpharm_high_mobility', 'academic', 'Willingness to relocate anywhere in India. Reflects high location flexibility.', 1, FALSE),
('bpharm_selective_mobility', 'academic', 'Willingness to relocate to metros only. Reflects moderate location flexibility.', 1, FALSE),
('bpharm_regional_constraint', 'academic', 'Preference to stay in same state. Reflects moderate location constraints.', 1, FALSE),
('bpharm_low_mobility', 'academic', 'Preference to stay near home. Reflects high location constraints.', 1, FALSE),
('bpharm_risk_tolerance_high', 'academic', 'High financial risk tolerance. Reflects comfort with uncertainty and risk.', 1, FALSE),
('bpharm_risk_tolerance_medium', 'academic', 'Medium financial risk tolerance. Reflects moderate risk comfort.', 1, FALSE),
('bpharm_risk_averse', 'academic', 'Low financial risk tolerance. Reflects risk aversion and security preference.', 1, FALSE),
('bpharm_stability_preference', 'academic', 'Preference for predictable lifestyle. Reflects security and stability orientation.', 1, FALSE),
('bpharm_flexibility_preference', 'academic', 'Preference for flexible lifestyle. Reflects adaptability and change comfort.', 1, FALSE),
('bpharm_pressure_tolerance_high', 'academic', 'High tolerance for high-pressure lifestyle. Reflects stress resilience.', 1, FALSE),
('bpharm_speed_expectation_high', 'academic', 'Expectation for quick career progress. Reflects urgency and immediacy mindset.', 1, FALSE),
('bpharm_patience_orientation', 'academic', 'Orientation toward steady, patient growth. Reflects long-term thinking.', 1, FALSE),
('bpharm_expectation_unclear', 'academic', 'Unclear expectations about career growth timeline. Reflects uncertainty and confusion.', 1, FALSE),
('bpharm_finance_anxiety', 'academic', 'Anxiety about financial independence. Reflects financial pressure and worry.', 1, FALSE)

ON CONFLICT (signal_name) DO NOTHING;

-- Insight Card 4: Need for Structure Signals (Domain D - Structure vs Flexibility Need)
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('bpharm_compliance_orientation', 'academic', 'Preference for following SOPs exactly. Reflects structure and rule orientation.', 1, FALSE),
('bpharm_conceptual_execution', 'academic', 'Preference for understanding steps conceptually. Reflects structured but thoughtful execution.', 1, FALSE),
('bpharm_routine_stability_high', 'academic', 'High stability in daily routines. Reflects structure preference and discipline.', 1, FALSE),
('bpharm_routine_stability_medium', 'academic', 'Medium stability in daily routines. Reflects moderate structure preference.', 1, FALSE),
('bpharm_routine_instability', 'academic', 'Chaotic or unstable daily routines. Reflects low structure preference or constraints.', 1, FALSE),
('bpharm_qa_process_fit', 'academic', 'Preference for repetitive and precise lab work. Reflects QA/QC and process orientation.', 1, FALSE),
('bpharm_production_mindset', 'academic', 'Focus on outcome-focused lab work. Reflects production and efficiency orientation.', 1, FALSE)

ON CONFLICT (signal_name) DO NOTHING;

-- Insight Card 5: Pressure Load Signals (Domain E - Psychological Load & Pressure Handling)
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('bpharm_stress_sensitivity', 'academic', 'Sensitivity to stress and pressure. Reflects panic response to failure.', 1, FALSE),
('bpharm_pressure_positive', 'academic', 'Positive response to pressure as motivation. Reflects pressure resilience.', 1, FALSE),
('bpharm_pressure_neutral', 'academic', 'Neutral response to pressure. Reflects moderate pressure tolerance.', 1, FALSE),
('bpharm_pressure_negative', 'academic', 'Negative response to pressure as draining. Reflects pressure sensitivity.', 1, FALSE),
('bpharm_burnout_risk_y3', 'academic', 'Risk of burnout from time pressure. Reflects overwhelm and exhaustion risk.', 1, FALSE),
('bpharm_time_stress', 'academic', 'Stress from time pressure. Reflects heavy time pressure feeling.', 1, FALSE),
('bpharm_time_control', 'academic', 'Feeling of control over time pressure. Reflects manageable time pressure.', 1, FALSE),
('bpharm_competitive_anxiety', 'academic', 'Anxiety from competition. Reflects comparison stress and pressure.', 1, FALSE),
('bpharm_competitive_drive_high', 'academic', 'High competitive drive and sharpening. Reflects competitive resilience.', 1, FALSE),
('bpharm_competitive_drive_medium', 'academic', 'Medium competitive response. Reflects neutral competition response.', 1, FALSE),
('bpharm_decision_anxiety', 'academic', 'Anxiety about choosing wrong path. Reflects decision paralysis and fear.', 1, FALSE),
('bpharm_family_pressure', 'academic', 'Pressure from family expectations. Reflects external pressure and constraint.', 1, FALSE),
('bpharm_time_pressure', 'academic', 'Pressure from feeling of losing time. Reflects urgency and timeline anxiety.', 1, FALSE),
('bpharm_comparison_stress', 'academic', 'Stress from social comparison. Reflects peer pressure and comparison anxiety.', 1, FALSE),
('bpharm_immediacy_anxiety', 'academic', 'Anxiety if results don''t come fast. Reflects urgency and impatience.', 1, FALSE),
('bpharm_long_horizon_acceptance', 'academic', 'Acceptance of building quietly over years. Reflects patience and long-term thinking.', 1, FALSE),
('bpharm_temporal_uncertainty', 'academic', 'Uncertainty about temporal expectations. Reflects unclear timeline thinking.', 1, FALSE)

ON CONFLICT (signal_name) DO NOTHING;

-- Insight Card 6: Core Interests Signals (Domain F - Interest, Passion & Identity Signals)
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('bpharm_clinical_orientation', 'academic', 'Orientation toward clinical and patient-facing roles. Reflects pharmacology and clinical interest.', 1, FALSE),
('bpharm_industry_process_fit', 'academic', 'Fit with industry processes and manufacturing. Reflects pharmaceutics interest.', 1, FALSE),
('bpharm_natural_products_interest', 'academic', 'Interest in natural products and pharmacognosy. Reflects natural medicine orientation.', 1, FALSE),
('bpharm_biological_systems_interest', 'academic', 'Interest in biochemistry and biological systems. Reflects systems thinking.', 1, FALSE),
('bpharm_degree_fatigue', 'academic', 'Fatigue with degree subjects. Reflects low engagement and disinterest.', 1, FALSE),
('bpharm_neuro_clinical_interest', 'academic', 'Interest in ANS/CNS drugs and neuropharmacology. Reflects clinical depth interest.', 1, FALSE),
('bpharm_systemic_thinking', 'academic', 'Interest in cardiovascular/endocrine systems. Reflects systemic and integrated thinking.', 1, FALSE),
('bpharm_therapeutic_logic', 'academic', 'Interest in antibiotics and chemotherapy. Reflects therapeutic and treatment orientation.', 1, FALSE),
('bpharm_patient_safety_focus', 'academic', 'Focus on ADRs and contraindications. Reflects patient safety and clinical care orientation.', 1, FALSE),
('bpharm_pharmacology_low_fit', 'academic', 'Low fit with pharmacology topics. Reflects clinical disinterest.', 1, FALSE),
('bpharm_manufacturing_interest', 'academic', 'Interest in tablets, capsules, and manufacturing. Reflects production orientation.', 1, FALSE),
('bpharm_advanced_formulation_interest', 'academic', 'Interest in controlled drug delivery. Reflects advanced formulation and research interest.', 1, FALSE),
('bpharm_production_orientation', 'academic', 'Orientation toward industrial pharmacy. Reflects manufacturing and production interest.', 1, FALSE),
('bpharm_quality_focus', 'academic', 'Focus on stability, packaging, and quality. Reflects QA/QC orientation.', 1, FALSE),
('bpharm_regulatory_science_interest', 'academic', 'Interest in bioavailability and bioequivalence. Reflects regulatory science orientation.', 1, FALSE),
('bpharm_chemical_creation_interest', 'academic', 'Interest in drug synthesis. Reflects chemical creation and development orientation.', 1, FALSE),
('bpharm_drug_design_interest', 'academic', 'Interest in medicinal chemistry and drug design. Reflects research and development orientation.', 1, FALSE),
('bpharm_qa_qc_fit', 'academic', 'Fit with pharmaceutical analysis and QA/QC. Reflects quality and compliance orientation.', 1, FALSE),
('bpharm_chemistry_aversion', 'academic', 'Aversion to pharmaceutical chemistry. Reflects chemistry disinterest.', 1, FALSE),
('bpharm_natural_medicine_interest', 'academic', 'Interest in natural drug sources. Reflects natural medicine and alternative path interest.', 1, FALSE),
('bpharm_compound_isolation_interest', 'academic', 'Interest in phytochemistry and compound isolation. Reflects research and extraction orientation.', 1, FALSE),
('bpharm_alt_medicine_path', 'academic', 'Interest in herbal formulations and alternative medicine. Reflects alternative career path interest.', 1, FALSE),
('bpharm_pharmacognosy_low_fit', 'academic', 'Low fit with pharmacognosy. Reflects natural products disinterest.', 1, FALSE),
('bpharm_industry_alignment', 'academic', 'Alignment with pharma company environments. Reflects industry career interest.', 1, FALSE),
('bpharm_clinical_alignment', 'academic', 'Alignment with hospital/CRO environments. Reflects clinical career interest.', 1, FALSE),
('bpharm_research_alignment', 'academic', 'Alignment with research lab environments. Reflects research career interest.', 1, FALSE),
('bpharm_regulatory_alignment', 'academic', 'Alignment with office/documentation environments. Reflects regulatory career interest.', 1, FALSE),
('bpharm_academic_alignment', 'academic', 'Alignment with classroom/teaching environments. Reflects academic career interest.', 1, FALSE),
('bpharm_commercial_alignment', 'academic', 'Alignment with business settings. Reflects commercial career interest.', 1, FALSE),
('bpharm_production_path', 'academic', 'Attraction to manufacturing roles. Reflects production career interest.', 1, FALSE),
('bpharm_quality_path', 'academic', 'Attraction to QA/QC roles. Reflects quality career interest.', 1, FALSE),
('bpharm_research_path', 'academic', 'Attraction to R&D roles. Reflects research career interest.', 1, FALSE),
('bpharm_regulatory_path', 'academic', 'Attraction to regulatory affairs roles. Reflects regulatory career interest.', 1, FALSE),
('bpharm_sales_path', 'academic', 'Attraction to sales/marketing roles. Reflects commercial career interest.', 1, FALSE),
('bpharm_industry_disinterest', 'academic', 'Disinterest in pharma industry roles. Reflects industry misalignment.', 1, FALSE),
('bpharm_medical_communication_fit', 'academic', 'Fit with explaining medicines to doctors. Reflects medical communication capability.', 1, FALSE),
('bpharm_conditional_fit', 'academic', 'Conditional fit with medical communication. Reflects uncertain communication capability.', 1, FALSE),
('bpharm_sales_aversion', 'academic', 'Aversion to sales and medical communication. Reflects commercial disinterest.', 1, FALSE),
('bpharm_teaching_orientation', 'academic', 'Natural orientation toward teaching. Reflects academic and education interest.', 1, FALSE),
('bpharm_latent_teaching_potential', 'academic', 'Potential for teaching later. Reflects conditional academic interest.', 1, FALSE),
('bpharm_teaching_discomfort', 'academic', 'Discomfort with teaching. Reflects academic disinterest.', 1, FALSE),
('bpharm_research_drive_high', 'academic', 'High drive for research work. Reflects strong research orientation.', 1, FALSE),
('bpharm_research_drive_medium', 'academic', 'Medium interest in research with awareness of difficulty. Reflects moderate research orientation.', 1, FALSE),
('bpharm_research_aversion', 'academic', 'Aversion to research work. Reflects research disinterest.', 1, FALSE)

ON CONFLICT (signal_name) DO NOTHING;

-- Insight Card 7: Execution Reliability Signals (Domain G - Adherence & Execution Capacity)
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('bpharm_problem_solving_resilience', 'academic', 'Resilience in problem-solving and troubleshooting. Reflects calm response to failure.', 1, FALSE),
('bpharm_guided_execution', 'academic', 'Preference for guided execution and asking for help. Reflects collaborative problem-solving.', 1, FALSE),
('bpharm_low_lab_commitment', 'academic', 'Low commitment to lab work and losing interest. Reflects execution challenges.', 1, FALSE),
('bpharm_lab_energy_high', 'academic', 'High energy and enjoyment in lab work. Reflects practical engagement.', 1, FALSE),
('bpharm_lab_energy_medium', 'academic', 'Medium energy in lab work. Reflects moderate practical engagement.', 1, FALSE),
('bpharm_lab_energy_low', 'academic', 'Low energy in lab work, just tolerating it. Reflects low practical engagement.', 1, FALSE),
('bpharm_lab_aversion', 'academic', 'Aversion to lab work and avoiding it. Reflects practical disengagement.', 1, FALSE),
('bpharm_speed_bias', 'academic', 'Bias toward finishing fast. Reflects efficiency over depth orientation.', 1, FALSE),
('bpharm_low_engagement_signal', 'academic', 'Low engagement, just completing tasks. Reflects disengagement and passivity.', 1, FALSE),
('bpharm_industry_formulation_fit', 'academic', 'Satisfaction with formulation preparation practicals. Reflects industry process fit.', 1, FALSE),
('bpharm_clinical_research_fit', 'academic', 'Satisfaction with animal/simulation studies. Reflects clinical research orientation.', 1, FALSE),
('bpharm_natural_product_research', 'academic', 'Satisfaction with plant extraction practicals. Reflects natural product research interest.', 1, FALSE),
('bpharm_practical_disengagement', 'academic', 'Disengagement from practicals. Reflects low practical interest.', 1, FALSE),
('bpharm_lab_avoidance', 'academic', 'Preference for minimal lab work. Reflects practical avoidance.', 1, FALSE),
('bpharm_adaptability_high', 'academic', 'High adaptability when plans fail. Reflects resilience and flexibility.', 1, FALSE),
('bpharm_adaptability_medium', 'academic', 'Medium adaptability, takes time to recover. Reflects moderate resilience.', 1, FALSE),
('bpharm_adaptability_low', 'academic', 'Low adaptability, feels stuck when plans fail. Reflects rigidity and difficulty recovering.', 1, FALSE),
('bpharm_exam_readiness_high', 'academic', 'High readiness for GPAT preparation. Reflects exam discipline and capability.', 1, FALSE),
('bpharm_exam_readiness_medium', 'academic', 'Medium readiness, GPAT feels possible. Reflects moderate exam capability.', 1, FALSE),
('bpharm_exam_readiness_low', 'academic', 'Low readiness, GPAT feels unlikely. Reflects exam challenges and constraints.', 1, FALSE)

ON CONFLICT (signal_name) DO NOTHING;

-- Insight Card 8: Decision Confidence Signals (Domain H - Decision Confidence & Agency)
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('bpharm_clarity_high', 'academic', 'High confidence about next steps. Reflects clear direction and decision confidence.', 1, FALSE),
('bpharm_clarity_medium', 'academic', 'Medium confidence about next steps. Reflects moderate clarity and uncertainty.', 1, FALSE),
('bpharm_clarity_low', 'academic', 'Low confidence about next steps. Reflects high uncertainty and confusion.', 1, FALSE),
('bpharm_analytical_decision_style', 'academic', 'Data-driven decision-making style. Reflects analytical and systematic approach.', 1, FALSE),
('bpharm_guided_decision_style', 'academic', 'Advice-driven decision-making style. Reflects external validation preference.', 1, FALSE),
('bpharm_intuitive_decision_style', 'academic', 'Instinct-driven decision-making style. Reflects intuitive and gut-feeling approach.', 1, FALSE),
('bpharm_stability_bias', 'academic', 'Bias toward stable paths. Reflects security and predictability preference.', 1, FALSE),
('bpharm_growth_bias', 'academic', 'Bias toward growth-oriented paths. Reflects advancement and development preference.', 1, FALSE),
('bpharm_flexibility_bias', 'academic', 'Bias toward flexible paths. Reflects adaptability and optionality preference.', 1, FALSE),
('bpharm_industry_bias', 'academic', 'Bias toward industry path. Reflects industry career preference.', 1, FALSE),
('bpharm_clinical_bias', 'academic', 'Bias toward clinical/CRO path. Reflects clinical career preference.', 1, FALSE),
('bpharm_research_bias', 'academic', 'Bias toward research path. Reflects research career preference.', 1, FALSE),
('bpharm_academic_bias', 'academic', 'Bias toward teaching/academic path. Reflects academic career preference.', 1, FALSE),
('bpharm_commercial_bias', 'academic', 'Bias toward business/commercial path. Reflects commercial career preference.', 1, FALSE),
('bpharm_exploration_mode', 'academic', 'Still exploring career paths. Reflects low clarity and open exploration.', 1, FALSE),
('bpharm_low_clarity', 'academic', 'Low clarity about higher studies direction. Reflects uncertainty and exploration.', 1, FALSE),
('bpharm_degree_confidence', 'academic', 'Confidence in B.Pharm as strong foundation. Reflects positive degree alignment.', 1, FALSE),
('bpharm_partial_alignment', 'academic', 'B.Pharm feels useful but incomplete. Reflects conditional degree alignment.', 1, FALSE),
('bpharm_degree_misalignment', 'academic', 'B.Pharm feels not right. Reflects degree misalignment and regret.', 1, FALSE),
('bpharm_identity_uncertainty', 'academic', 'Uncertainty about degree alignment. Reflects identity confusion.', 1, FALSE),
('bpharm_professional_identity_strong', 'academic', 'Strong professional identity as pharmacy graduate. Reflects pride and ownership.', 1, FALSE),
('bpharm_professional_identity_mixed', 'academic', 'Mixed professional identity, sometimes proud. Reflects conditional identity.', 1, FALSE),
('bpharm_professional_identity_weak', 'academic', 'Weak professional identity, not proud. Reflects identity disconnection.', 1, FALSE),
('bpharm_long_term_pharma_commitment', 'academic', 'Clear commitment to pharma after 5 years. Reflects long-term alignment.', 1, FALSE),
('bpharm_conditional_commitment', 'academic', 'Conditional commitment to pharma. Reflects uncertain long-term alignment.', 1, FALSE),
('bpharm_exit_intent', 'academic', 'Intent to exit pharma ecosystem. Reflects pivot and transition desire.', 1, FALSE),
('bpharm_intrinsic_motivation', 'academic', 'Motivation from interest and passion. Reflects internal drive.', 1, FALSE),
('bpharm_security_motivation', 'academic', 'Motivation from stability and security. Reflects external security drive.', 1, FALSE),
('bpharm_extrinsic_motivation', 'academic', 'Motivation from external pressure. Reflects external validation drive.', 1, FALSE),
('bpharm_optimism_high', 'academic', 'High optimism that degree can lead to good life. Reflects positive outlook.', 1, FALSE),
('bpharm_optimism_medium', 'academic', 'Medium optimism about degree. Reflects conditional positive outlook.', 1, FALSE),
('bpharm_optimism_low', 'academic', 'Low optimism, unsure about degree. Reflects uncertainty and doubt.', 1, FALSE),
('bpharm_degree_regret_signal', 'academic', 'Regret signal about degree choice. Reflects negative outlook and disappointment.', 1, FALSE),
('bpharm_intrinsic_commitment', 'academic', 'Intrinsic commitment to pharma even without exams. Reflects genuine interest.', 1, FALSE),
('bpharm_adjacent_transition', 'academic', 'Interest in shifting to allied fields. Reflects conditional commitment.', 1, FALSE),
('bpharm_commercial_pivot', 'academic', 'Interest in moving to business. Reflects commercial transition interest.', 1, FALSE),
('bpharm_mpharm_interest', 'academic', 'Interest in M.Pharm higher studies. Reflects academic advancement interest.', 1, FALSE),
('bpharm_management_transition', 'academic', 'Interest in MBA and management transition. Reflects business pivot interest.', 1, FALSE),
('bpharm_cro_path', 'academic', 'Interest in clinical research and CRO path. Reflects clinical research orientation.', 1, FALSE),
('bpharm_govt_exam_path', 'academic', 'Interest in government exams. Reflects stable career and exam orientation.', 1, FALSE)

ON CONFLICT (signal_name) DO NOTHING;

-- =====================================================
-- MIGRATION COMPLETE
-- =====================================================
-- Summary:
-- - 180+ B.Pharm Year 3 academic signals defined
-- - All signals have domain = 'academic'
-- - Signals map to 8 Insight Cards
-- - Organized by domain and insight card
-- - Ready for question insertion and option mapping
-- =====================================================

