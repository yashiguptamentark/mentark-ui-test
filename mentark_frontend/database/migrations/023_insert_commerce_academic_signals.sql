-- =====================================================
-- MIGRATION 023: Insert Commerce Academic Signal Definitions
-- Commerce Signal Canon v1 - Academic Domain
-- =====================================================
-- 
-- This migration defines the academic signals for Commerce students.
-- These signals are extracted from B.Com Year-3 questions and used
-- to compute indices for career cluster fit, specialisation readiness,
-- masters vs job positioning, and geographic leverage.
--
-- IMPORTANT:
-- - All signals have domain = 'academic'
-- - Signals are deterministic, not AI-inferred
-- - Used for Year-3 transition & positioning analytics
-- =====================================================

-- =====================================================
-- COMMERCE ACADEMIC SIGNALS (9 Core Signals)
-- =====================================================

-- Signal 1: Execution Consistency
INSERT INTO signal_definitions (signal_name, domain, description, version) VALUES
('academic_execution_consistency', 'academic', 'Ability to maintain consistent effort and follow through on commitments over time. Reflects reliability in execution and task completion patterns.', 1)
ON CONFLICT (signal_name, domain, version) DO NOTHING;

-- Signal 2: Directional Clarity
INSERT INTO signal_definitions (signal_name, domain, description, version) VALUES
('academic_directional_clarity', 'academic', 'Clarity about next steps and future direction. Reflects how well-defined the student''s post-graduation path appears to be.', 1)
ON CONFLICT (signal_name, domain, version) DO NOTHING;

-- Signal 3: Commercial Orientation
INSERT INTO signal_definitions (signal_name, domain, description, version) VALUES
('academic_commercial_orientation', 'academic', 'Affinity for business thinking, strategy, and commercial decision-making. Reflects comfort with commerce concepts and business environments.', 1)
ON CONFLICT (signal_name, domain, version) DO NOTHING;

-- Signal 4: Opportunity Awareness
INSERT INTO signal_definitions (signal_name, domain, description, version) VALUES
('academic_opportunity_awareness', 'academic', 'Knowledge of available career paths, market options, and next-step possibilities. Reflects research effort and exposure to opportunities.', 1)
ON CONFLICT (signal_name, domain, version) DO NOTHING;

-- Signal 5: Confidence Stability
INSERT INTO signal_definitions (signal_name, domain, description, version) VALUES
('academic_confidence_stability', 'academic', 'Emotional stability and self-trust during transition phases. Reflects resilience and ability to maintain confidence under uncertainty.', 1)
ON CONFLICT (signal_name, domain, version) DO NOTHING;

-- Signal 6: Risk Appetite
INSERT INTO signal_definitions (signal_name, domain, description, version) VALUES
('academic_risk_appetite', 'academic', 'Willingness to take calculated risks and tolerance for uncertainty. Reflects preference for stability vs. high-upside opportunities.', 1)
ON CONFLICT (signal_name, domain, version) DO NOTHING;

-- Signal 7: Constraint Sensitivity
INSERT INTO signal_definitions (signal_name, domain, description, version) VALUES
('academic_constraint_sensitivity', 'academic', 'Degree to which external constraints (family, financial, geographic) influence decision-making. Reflects flexibility and optionality.', 1)
ON CONFLICT (signal_name, domain, version) DO NOTHING;

-- Signal 8: Motivation Source
INSERT INTO signal_definitions (signal_name, domain, description, version) VALUES
('academic_motivation_source', 'academic', 'Primary drivers of motivation and energy. Reflects whether motivation comes from internal goals, external validation, or fear-based triggers.', 1)
ON CONFLICT (signal_name, domain, version) DO NOTHING;

-- Signal 9: Analytical vs Operational Fit
INSERT INTO signal_definitions (signal_name, domain, description, version) VALUES
('academic_analytical_operational_fit', 'academic', 'Preference for analytical thinking (numbers, data, analysis) vs. operational execution (processes, systems, implementation). Reflects cognitive work style.', 1)
ON CONFLICT (signal_name, domain, version) DO NOTHING;

-- =====================================================
-- DERIVED INDICES (Computed from Core Signals)
-- =====================================================
-- These are NOT stored as separate signals but computed in the analytics layer:
-- - Specialisation Readiness (from execution + clarity + confidence)
-- - Masters vs Job Readiness (from clarity + execution + risk + constraints)
-- - Geographic Leverage (from risk + constraints + opportunity_awareness)
-- - Trend Alignment (from commercial_orientation + risk + execution)
-- =====================================================

-- =====================================================
-- MIGRATION COMPLETE
-- =====================================================
-- Summary:
-- - 9 commerce academic signals defined
-- - All signals have domain = 'academic'
-- - Ready for option mapping in next migration
-- =====================================================



