-- =====================================================
-- MIGRATION 049: Insert B.Pharm Year 4 Academic Signal Definitions
-- B.Pharm Year 4 Signal Canon v1 - Academic Domain
-- =====================================================
-- 
-- This migration defines the academic signals for B.Pharm Year 4 students.
-- These signals are extracted from Year 4 questions and used to compute
-- 8 Insight Cards for transition & credibility analytics.
--
-- IMPORTANT:
-- - All signals have domain = 'academic'
-- - Signals are deterministic, not AI-inferred
-- - Used for Year 4 transition & credibility analytics
-- - Signals map to 8 Insight Cards
-- =====================================================

-- =====================================================
-- B.PHARM YEAR 4 ACADEMIC SIGNALS (Core Signals for 8 Insight Cards)
-- =====================================================

-- Insight Card 1: Current Capacity Signals
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('bpharm_capacity_bandwidth', 'academic', 'Mental and emotional bandwidth for new commitments. Reflects pressure tolerance and burnout proximity.', 1, FALSE),
('bpharm_burnout_risk', 'academic', 'Proximity to burnout and exhaustion. Reflects recovery needs and pressure limits.', 1, FALSE),
('bpharm_pressure_tolerance', 'academic', 'Ability to handle pressure and stress in next 12-18 months. Reflects capacity for additional commitments.', 1, FALSE),
('bpharm_momentum', 'academic', 'Direction of momentum compared to previous year. Reflects improvement or decline in capacity.', 1, FALSE)

ON CONFLICT (signal_name) DO NOTHING;

-- Insight Card 2: Financial Readiness Signals
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('bpharm_income_urgency', 'academic', 'Urgency to earn independently. Reflects financial dependency and income timeline needs.', 1, FALSE),
('bpharm_financial_pressure', 'academic', 'Level of financial pressure and dependency. Reflects family support availability and financial constraints.', 1, FALSE),
('bpharm_financial_risk_tolerance', 'academic', 'Comfort with financial risks like debt or loans. Reflects risk appetite in financial decisions.', 1, FALSE),
('bpharm_family_support', 'academic', 'Family support for further study or career transitions. Reflects constraint levels and optionality.', 1, FALSE)

ON CONFLICT (signal_name) DO NOTHING;

-- Insight Card 3: Execution Reliability Signals
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('bpharm_execution_reliability', 'academic', 'Reliability in completing plans and commitments. Reflects follow-through history and consistency.', 1, FALSE),
('bpharm_execution_consistency', 'academic', 'Consistency in execution under pressure. Reflects adherence patterns and completion rates.', 1, FALSE),
('bpharm_exam_discipline', 'academic', 'Discipline in exam preparation and study consistency. Reflects preparation reliability and planning ability.', 1, FALSE),
('bpharm_adherence', 'academic', 'Ability to maintain effort when motivation drops. Reflects discipline and commitment persistence.', 1, FALSE)

ON CONFLICT (signal_name) DO NOTHING;

-- Insight Card 4: Work Structure Preference Signals
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('bpharm_structure_tolerance', 'academic', 'Comfort with structured environments, SOPs, and defined processes. Reflects work environment fit.', 1, FALSE),
('bpharm_structure_need', 'academic', 'Need for structure vs flexibility in work. Reflects preference for rules and clarity.', 1, FALSE),
('bpharm_plant_fit', 'academic', 'Comfort with factory/plant environments. Reflects manufacturing and industrial role fit.', 1, FALSE),
('bpharm_clinical_fit', 'academic', 'Comfort with clinical/hospital environments. Reflects healthcare system role fit.', 1, FALSE),
('bpharm_documentation_comfort', 'academic', 'Comfort with documentation and paperwork. Reflects regulatory and compliance role fit.', 1, FALSE),
('bpharm_process_orientation', 'academic', 'Preference for repetitive processes and systems. Reflects operational and quality role fit.', 1, FALSE),
('bpharm_team_structure_preference', 'academic', 'Preference for structured teams vs independent work. Reflects collaboration style.', 1, FALSE)

ON CONFLICT (signal_name) DO NOTHING;

-- Insight Card 5: Skill Convertibility Signals
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('bpharm_communication_strength', 'academic', 'Strength in communication and explanation. Reflects ability to translate knowledge to others.', 1, FALSE),
('bpharm_communication_convertibility', 'academic', 'Ability to convert technical knowledge to accessible communication. Reflects skill translation capacity.', 1, FALSE),
('bpharm_learning_agility', 'academic', 'Speed and effectiveness in learning and applying new skills. Reflects adaptability and skill transfer.', 1, FALSE),
('bpharm_skill_overlay_awareness', 'academic', 'Awareness of skill gaps and need for additional skills. Reflects employability readiness.', 1, FALSE)

ON CONFLICT (signal_name) DO NOTHING;

-- Insight Card 6: Uncertainty Tolerance Signals
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('bpharm_ambiguity_tolerance', 'academic', 'Tolerance for ambiguity and uncertainty. Reflects anxiety levels and adaptability.', 1, FALSE),
('bpharm_regret_time_fear', 'academic', 'Fear of wasting time with wrong choices. Reflects time anxiety and urgency patterns.', 1, FALSE),
('bpharm_regret_opportunity_fear', 'academic', 'Fear of missing opportunities by being cautious. Reflects opportunity loss anxiety.', 1, FALSE),
('bpharm_risk_tolerance', 'academic', 'General risk tolerance and comfort with uncertainty. Reflects decision-making patterns.', 1, FALSE),
('bpharm_loss_aversion', 'academic', 'Tendency to avoid losses over seeking gains. Reflects conservative vs growth orientation.', 1, FALSE),
('bpharm_optionality_need', 'academic', 'Need for backup plans and optionality. Reflects risk management and flexibility preferences.', 1, FALSE)

ON CONFLICT (signal_name) DO NOTHING;

-- Insight Card 7: Degree Identity Signals
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('bpharm_degree_alignment', 'academic', 'Alignment with B.Pharm degree identity. Reflects pride, neutrality, or misalignment.', 1, FALSE),
('bpharm_professional_identity', 'academic', 'Strength of professional identity as pharmacy graduate. Reflects pride and ownership.', 1, FALSE),
('bpharm_long_term_pharma_alignment', 'academic', 'Long-term alignment with pharma ecosystem. Reflects career trajectory commitment.', 1, FALSE),
('bpharm_closure_readiness', 'academic', 'Readiness to move forward using B.Pharm as foundation. Reflects transition readiness and closure.', 1, FALSE),
('bpharm_exit_intent', 'academic', 'Intent to exit pharma ecosystem. Reflects pivot and transition desires.', 1, FALSE)

ON CONFLICT (signal_name) DO NOTHING;

-- Insight Card 8: Decision Confidence Signals
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('bpharm_decision_confidence', 'academic', 'Confidence in decision-making and path selection. Reflects ownership and conviction.', 1, FALSE),
('bpharm_decision_ownership', 'academic', 'Tendency to own decisions fully vs seeking validation. Reflects independence and conviction.', 1, FALSE),
('bpharm_decision_validation_need', 'academic', 'Need for external validation before committing. Reflects dependency and uncertainty.', 1, FALSE),
('bpharm_commitment_confidence', 'academic', 'Confidence in committing to paths for 2-3 years. Reflects readiness and certainty.', 1, FALSE),
('bpharm_commitment_readiness', 'academic', 'Readiness to commit to paths when logic is solid. Reflects decision-making maturity.', 1, FALSE)

ON CONFLICT (signal_name) DO NOTHING;

-- Career Path Interest Signals (for Cluster Mapping)
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('bpharm_industry_path_interest', 'academic', 'Interest in pharma manufacturing and industry roles. Reflects cluster 1 alignment.', 1, FALSE),
('bpharm_quality_path_interest', 'academic', 'Interest in QA/QC roles. Reflects cluster 1 alignment.', 1, FALSE),
('bpharm_clinical_path_interest', 'academic', 'Interest in clinical research and CRO roles. Reflects cluster 3 alignment.', 1, FALSE),
('bpharm_regulatory_path_interest', 'academic', 'Interest in regulatory affairs. Reflects cluster 4 alignment.', 1, FALSE),
('bpharm_academic_path_interest', 'academic', 'Interest in teaching and academia. Reflects cluster 2 alignment.', 1, FALSE),
('bpharm_commercial_path_interest', 'academic', 'Interest in business and sales roles. Reflects cluster 5 alignment.', 1, FALSE)

ON CONFLICT (signal_name) DO NOTHING;

-- =====================================================
-- MIGRATION COMPLETE
-- =====================================================
-- Summary:
-- - 35+ B.Pharm Year 4 academic signals defined
-- - All signals have domain = 'academic'
-- - Signals map to 8 Insight Cards
-- - Ready for question insertion and option mapping
-- =====================================================

