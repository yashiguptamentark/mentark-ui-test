-- =====================================================
-- MIGRATION 082: Add B.Sc. Biotechnology Year 1 Signals
-- Adds comprehensive signal definitions for B.Sc. Biotechnology Year 1
-- =====================================================
-- 
-- This migration adds 70+ signals for Year 1 Biotechnology students
-- Signals cover: Identity, Lab Readiness, Biological Thinking, Career Awareness, Financial Reality
-- =====================================================

-- =====================================================
-- SECTION 1: IDENTITY & CHOICE SIGNALS
-- =====================================================

INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('bsc_bio_y1_choice_clarity', 'identity', 'How clear was their decision to choose biotechnology', 1, FALSE),
('bsc_bio_y1_intrinsic_interest', 'identity', 'Genuine curiosity in biological sciences vs external pressure', 1, FALSE),
('bsc_bio_y1_career_awareness_entry', 'career', 'Did they know biotechnology career paths when choosing?', 1, FALSE),
('bsc_bio_y1_identity_coherence', 'identity', 'Consistency in self-perception and academic choice', 1, FALSE),

-- =====================================================
-- SECTION 2: LAB READINESS & LITERACY
-- =====================================================

('bsc_bio_y1_lab_literacy_entry', 'academic', 'Foundational ability to read, interpret, and follow laboratory procedures', 1, FALSE),
('bsc_bio_y1_lab_comfort', 'lab', 'Comfort level in laboratory environment', 1, FALSE),
('bsc_bio_y1_lab_manual_processing', 'lab', 'Ability to process dense technical lab manuals', 1, FALSE),
('bsc_bio_y1_procedure_following', 'lab', 'Ability to follow lab procedures systematically', 1, FALSE),
('bsc_bio_y1_lab_observation_skills', 'lab', 'Skill in observing and noting biological phenomena', 1, FALSE),
('bsc_bio_y1_lab_safety_awareness', 'lab', 'Understanding and adherence to lab safety protocols', 1, FALSE),
('bsc_bio_y1_instrument_handling', 'lab_skills', 'Confidence with laboratory equipment and instruments', 1, FALSE),
('bsc_bio_y1_experimental_troubleshooting', 'lab', 'Ability to analyze and fix experimental issues', 1, FALSE),
('bsc_bio_y1_lab_data_recording', 'lab', 'Quality of lab data recording and documentation', 1, FALSE),
('bsc_bio_y1_lab_report_writing', 'lab', 'Ability to write comprehensive lab reports', 1, FALSE),

-- =====================================================
-- SECTION 3: BIOLOGICAL THINKING & PROCESSES
-- =====================================================

('bsc_bio_y1_biological_process_entry', 'academic', 'Entry-level understanding of biological processes and pathways', 1, FALSE),
('bsc_bio_y1_cell_structure_understanding', 'academic', 'Understanding of cell structure and function relationships', 1, FALSE),
('bsc_bio_y1_biochemical_process_comprehension', 'academic', 'Comprehension of biochemical processes and pathways', 1, FALSE),
('bsc_bio_y1_enzyme_understanding', 'academic', 'Understanding of enzyme function and mechanisms', 1, FALSE),
('bsc_bio_y1_metabolism_comprehension', 'academic', 'Understanding of metabolic pathways and energy flow', 1, FALSE),
('bsc_bio_y1_microbiology_interest', 'academic', 'Interest and understanding in microbiology concepts', 1, FALSE),
('bsc_bio_y1_biological_pathway_tracing', 'academic', 'Ability to trace and understand biological pathways', 1, FALSE),
('bsc_bio_y1_molecular_understanding', 'academic', 'Understanding of biological molecules and their functions', 1, FALSE),
('bsc_bio_y1_cell_division_comprehension', 'academic', 'Understanding of cell division processes', 1, FALSE),
('bsc_bio_y1_biological_systems_thinking', 'academic', 'Ability to understand biological systems holistically', 1, FALSE),
('bsc_bio_y1_biological_diversity_understanding', 'academic', 'Understanding of biological diversity and classification', 1, FALSE),
('bsc_bio_y1_theory_lab_connection', 'academic', 'Ability to connect theoretical concepts to lab observations', 1, FALSE),

-- =====================================================
-- SECTION 4: LEARNING STYLE & COGNITIVE
-- =====================================================

('bsc_bio_y1_visual_learning', 'learning_style', 'Learns best with diagrams, images, and visual aids', 1, FALSE),
('bsc_bio_y1_conceptual_learning', 'learning_style', 'Understands principles first, then details', 1, FALSE),
('bsc_bio_y1_example_based_learning', 'learning_style', 'Learns through examples and case studies', 1, FALSE),
('bsc_bio_y1_memorization_tendency', 'learning_style', 'Relies on memorization vs understanding', 1, FALSE),
('bsc_bio_y1_terminology_processing', 'cognition', 'Ability to process and remember biological terminology', 1, FALSE),
('bsc_bio_y1_abstraction_tolerance', 'cognition', 'Comfort with abstract biological concepts', 1, FALSE),
('bsc_bio_y1_comparative_reasoning', 'cognition', 'Ability to compare and contrast biological processes', 1, FALSE),
('bsc_bio_y1_systems_thinking_entry', 'cognition', 'Ability to think about biological systems holistically', 1, FALSE),

-- =====================================================
-- SECTION 5: PERSISTENCE & RESILIENCE
-- =====================================================

('bsc_bio_y1_problem_persistence', 'persistence', 'Willingness to persist with difficult biological problems', 1, FALSE),
('bsc_bio_y1_confusion_tolerance', 'emotional', 'Ability to tolerate confusion while learning', 1, FALSE),
('bsc_bio_y1_failure_resilience', 'emotional', 'Resilience when experiments or learning fails', 1, FALSE),
('bsc_bio_y1_learning_patience', 'persistence', 'Patience with gradual learning process', 1, FALSE),
('bsc_bio_y1_overwhelm_management', 'emotional', 'Ability to manage feeling overwhelmed by complexity', 1, FALSE),
('bsc_bio_y1_stress_reactivity', 'emotional', 'How stress affects learning and performance', 1, FALSE),
('bsc_bio_y1_effort_sustainability', 'persistence', 'Ability to sustain effort over long periods', 1, FALSE),
('bsc_bio_y1_intellectual_endurance', 'persistence', 'Mental stamina for complex biological thinking', 1, FALSE),

-- =====================================================
-- SECTION 6: CAREER ORIENTATION
-- =====================================================

('bsc_bio_y1_research_interest', 'career', 'Interest in academic research and discovery', 1, FALSE),
('bsc_bio_y1_industry_interest', 'career', 'Interest in biotechnology industry applications', 1, FALSE),
('bsc_bio_y1_pharmaceutical_interest', 'career', 'Interest in pharmaceutical industry', 1, FALSE),
('bsc_bio_y1_agricultural_biotech_interest', 'career', 'Interest in agricultural biotechnology', 1, FALSE),
('bsc_bio_y1_medical_diagnostics_interest', 'career', 'Interest in medical diagnostics', 1, FALSE),
('bsc_bio_y1_environmental_biotech_interest', 'career', 'Interest in environmental biotechnology', 1, FALSE),
('bsc_bio_y1_teaching_interest', 'career', 'Interest in teaching and education', 1, FALSE),
('bsc_bio_y1_research_vs_industry_clarity', 'career', 'Clarity on research vs industry career preference', 1, FALSE),
('bsc_bio_y1_higher_studies_interest', 'career', 'Interest in pursuing M.Sc or PhD', 1, FALSE),
('bsc_bio_y1_career_exploration_readiness', 'career', 'Readiness to explore different career paths', 1, FALSE),

-- =====================================================
-- SECTION 7: FINANCIAL & PRACTICAL
-- =====================================================

('bsc_bio_y1_financial_pressure', 'financial', 'Level of financial pressure affecting decisions', 1, FALSE),
('bsc_bio_y1_financial_planning', 'financial', 'Ability to plan for academic expenses', 1, FALSE),
('bsc_bio_y1_resource_access', 'practical', 'Access to quiet study space and resources', 1, FALSE),
('bsc_bio_y1_family_responsibility_interference', 'practical', 'How family responsibilities affect academic plans', 1, FALSE),
('bsc_bio_y1_opportunity_accessibility', 'practical', 'Perceived accessibility of opportunities (workshops, research)', 1, FALSE),
('bsc_bio_y1_geographic_flexibility', 'practical', 'Flexibility to relocate for opportunities', 1, FALSE),
('bsc_bio_y1_family_support', 'practical', 'Level of family support for academic pursuits', 1, FALSE),

-- =====================================================
-- SECTION 8: INTERESTS & MOTIVATION
-- =====================================================

('bsc_bio_y1_scientific_curiosity', 'interest', 'Natural curiosity about scientific topics', 1, FALSE),
('bsc_bio_y1_nature_interest', 'interest', 'Interest in nature and outdoor activities', 1, FALSE),
('bsc_bio_y1_creative_activities', 'interest', 'Interest in creative or hands-on activities', 1, FALSE),
('bsc_bio_y1_learning_engagement', 'interest', 'Level of engagement when learning new topics', 1, FALSE),
('bsc_bio_y1_intrinsic_motivation', 'motivation', 'Internal motivation for learning biology', 1, FALSE),
('bsc_bio_y1_external_motivation', 'motivation', 'External pressure or expectations driving learning', 1, FALSE),

-- =====================================================
-- SECTION 9: CONFIDENCE & SELF-PERCEPTION
-- =====================================================

('bsc_bio_y1_academic_confidence', 'confidence', 'Confidence in academic abilities', 1, FALSE),
('bsc_bio_y1_academic_judgment_trust', 'confidence', 'Trust in own academic judgment', 1, FALSE),
('bsc_bio_y1_confidence_stability', 'confidence', 'Stability of confidence across semester', 1, FALSE),
('bsc_bio_y1_peer_comparison_impact', 'emotional', 'How peer comparison affects motivation and confidence', 1, FALSE),
('bsc_bio_y1_exam_pressure_response', 'emotional', 'Response to exam pressure', 1, FALSE),

-- =====================================================
-- SECTION 10: WORKLOAD & COMMITMENT MANAGEMENT
-- =====================================================

('bsc_bio_y1_commitment_energy_response', 'emotional', 'Energy response when commitments increase', 1, FALSE),
('bsc_bio_y1_workload_planning', 'practical', 'Ability to plan and prioritize multiple assignments', 1, FALSE),
('bsc_bio_y1_lab_work_energy_pattern', 'practical', 'Energy pattern during long lab sessions', 1, FALSE),
('bsc_bio_y1_repetitive_work_tolerance', 'practical', 'Tolerance for repetitive lab work', 1, FALSE),
('bsc_bio_y1_study_approach_reflection', 'cognition', 'Tendency to reflect and adjust study approach', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- =====================================================
-- VERIFICATION
-- =====================================================

-- SELECT signal_name, domain FROM signal_definitions
-- WHERE signal_name LIKE 'bsc_bio_y1_%'
-- ORDER BY domain, signal_name;

-- =====================================================
-- MIGRATION 082 COMPLETE
-- =====================================================
-- Total signals added: 70 signals for B.Sc. Biotechnology Year 1
-- =====================================================



