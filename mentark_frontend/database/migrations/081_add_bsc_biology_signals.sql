-- =====================================================
-- MIGRATION 081: Add B.Sc. Biology Signals
-- Adds new signals required for the B.Sc. Biology stream (Years 1-3)
-- =====================================================
-- Signals (domains):
-- - academic: 34 Biology-specific signals (10 Year 1, 12 Year 2, 12 Year 3)
-- - psychological: Reuses existing signals from other B.Sc. streams
-- =====================================================

-- Academic signals - Year 1 (10 signals)
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('cell_structure_understanding', 'academic', 'Grasps cell organelles, membranes, and structural relationships', 1, FALSE),
('organelle_function_comprehension', 'academic', 'Understands organelle roles in cellular processes', 1, FALSE),
('biomolecule_understanding', 'academic', 'Comprehends structure-function of proteins, carbs, lipids, nucleic acids', 1, FALSE),
('metabolic_pathway_basics', 'academic', 'Basic understanding of glycolysis, Krebs cycle, photosynthesis', 1, FALSE),
('taxonomic_reasoning', 'academic', 'Ability to classify organisms using biological taxonomy', 1, FALSE),
('diversity_comprehension', 'academic', 'Understands plant/animal diversity patterns and characteristics', 1, FALSE),
('microscopy_skills', 'academic', 'Comfort with microscope use and specimen preparation', 1, FALSE),
('observation_accuracy', 'academic', 'Precision in biological specimen observation and description', 1, FALSE),
('photosynthesis_reasoning', 'academic', 'Understands light/dark reactions and factors affecting rate', 1, FALSE),
('respiration_process_understanding', 'academic', 'Grasps aerobic/anaerobic respiration mechanisms', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- Academic signals - Year 2 (12 signals)
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('dna_replication_understanding', 'academic', 'Comprehends DNA replication mechanisms and enzymes', 1, FALSE),
('transcription_translation_mastery', 'academic', 'Understands gene expression from DNA to protein', 1, FALSE),
('gene_regulation_understanding', 'academic', 'Understands transcriptional/translational control mechanisms and gene expression regulation', 1, FALSE),
('pcr_technique_comfort', 'academic', 'Familiarity with PCR principles and applications', 1, FALSE),
('gel_electrophoresis_understanding', 'academic', 'Knowledge of electrophoresis techniques and analysis', 1, FALSE),
('sequence_analysis_comfort', 'academic', 'Basic bioinformatics sequence alignment skills', 1, FALSE),
('immune_response_reasoning', 'academic', 'Grasps innate/adaptive immunity mechanisms', 1, FALSE),
('systems_thinking_biology', 'academic', 'Ability to connect biological processes across levels', 1, FALSE),
('recombinant_dna_comprehension', 'academic', 'Understands cloning vectors, restriction enzymes', 1, FALSE),
('linkage_analysis_skills', 'academic', 'Ability to analyze genetic linkage, recombination frequencies, and gene mapping', 1, FALSE),
('experimental_design_biology', 'academic', 'Ability to design controlled biological experiments', 1, FALSE),
('data_interpretation_biology', 'academic', 'Analyzes biological experimental results', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- Academic signals - Year 3 (12 signals)
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('crispr_gene_editing_understanding', 'academic', 'Comprehends CRISPR-Cas9 mechanism and applications', 1, FALSE),
('gene_therapy_application_readiness', 'academic', 'Understands viral/non-viral gene delivery methods', 1, FALSE),
('research_design_biology', 'academic', 'Designs hypothesis-driven biological experiments', 1, FALSE),
('statistical_analysis_comfort', 'academic', 'Applies statistics to biological data analysis', 1, FALSE),
('bioinformatics_tool_proficiency', 'academic', 'Uses phylogenetic and protein modeling tools', 1, FALSE),
('multi_omics_integration', 'academic', 'Ability to integrate genomics, proteomics, and metabolomics data for systems biology analysis', 1, FALSE),
('publication_readiness_biology', 'academic', 'Understands scientific writing and data presentation', 1, FALSE),
('scientific_collaboration_readiness', 'academic', 'Readiness to work in interdisciplinary research teams and communicate across fields', 1, FALSE),
('biotech_application_integration', 'academic', 'Integrates biotech across pharma/agri/environment', 1, FALSE),
('career_specialization_clarity', 'academic', 'Clear understanding of research vs industry paths', 1, FALSE),
('biological_systems_integration', 'academic', 'Connects molecular to ecosystem level understanding', 1, FALSE),
('grant_writing_potential', 'academic', 'Basic research proposal and funding awareness', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- Hidden/negative signals for Biology (for inverse weighting)
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('cell_structure_understanding_low', 'academic', 'Weak grasp of cell structure and organelle functions', 1, FALSE),
('biomolecule_understanding_low', 'academic', 'Weak understanding of biomolecule structure-function relationships', 1, FALSE),
('taxonomic_reasoning_low', 'academic', 'Difficulty classifying organisms using biological taxonomy', 1, FALSE),
('microscopy_skills_low', 'academic', 'Low comfort with microscope use and specimen preparation', 1, FALSE),
('observation_accuracy_low', 'academic', 'Low precision in biological specimen observation', 1, FALSE),
('surface_learning_pattern', 'psychological', 'Learning pattern focused on memorization without deep understanding', 1, FALSE),
('definition_reliance', 'psychological', 'Over-reliance on memorizing definitions without application', 1, FALSE),
('delayed_engagement', 'psychological', 'Tendency to postpone studying until later', 1, FALSE),
('avoidant_engagement', 'psychological', 'Tendency to delay engagement with new concepts', 1, FALSE),
('self_doubt_activation', 'psychological', 'Self-doubt triggered by abstract or difficult concepts', 1, FALSE),
('cognitive_overload_response', 'psychological', 'Response of feeling mentally overloaded when facing complexity', 1, FALSE),
('stress_resilience_low', 'psychological', 'Low ability to maintain performance under pressure', 1, FALSE),
('procrastination_pattern', 'psychological', 'Pattern of delaying tasks and decisions', 1, FALSE),
('avoidance_pattern', 'psychological', 'Pattern of avoiding difficult tasks', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- Social/Financial signals (use 'psychological' domain as they affect student psychology)
-- Note: These are reused from Chemistry - same signals apply to Biology
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('financial_support_high', 'psychological', 'High level of family financial support for education', 1, FALSE),
('financial_independence_partial', 'psychological', 'Partial financial independence with some family support', 1, FALSE),
('financial_pressure_load', 'psychological', 'Financial pressure affecting academic and career decisions', 1, FALSE),
('financial_constraint_severe', 'psychological', 'Severe financial constraints limiting opportunities', 1, FALSE),
('family_support_career', 'psychological', 'Family support for chosen career path', 1, FALSE),
('moderate_expectations', 'psychological', 'Moderate family expectations about career', 1, FALSE),
('high_family_expectations', 'psychological', 'High family expectations creating pressure', 1, FALSE),
('career_constraint_pressure', 'psychological', 'Family pressure constraining career choices', 1, FALSE),
('social_support_strong', 'psychological', 'Strong social support network for studies', 1, FALSE),
('peer_network_good', 'psychological', 'Good peer network for group study and support', 1, FALSE),
('social_isolation', 'psychological', 'Social isolation affecting academic engagement', 1, FALSE),
('support_network_weak', 'psychological', 'Weak support network for academic pursuits', 1, FALSE),
('cultural_exposure_high', 'psychological', 'High exposure to cultural and educational opportunities', 1, FALSE),
('moderate_exposure', 'psychological', 'Moderate exposure to cultural opportunities', 1, FALSE),
('low_cultural_opportunities', 'psychological', 'Limited access to cultural and educational opportunities', 1, FALSE),
('exposure_constraint', 'psychological', 'Constraints limiting cultural exposure', 1, FALSE),
('low_financial_barrier', 'psychological', 'Low financial barriers to educational opportunities', 1, FALSE),
('managed_constraints', 'psychological', 'Financial constraints that are manageable', 1, FALSE),
('financial_barrier_medium', 'psychological', 'Medium financial barriers affecting choices', 1, FALSE),
('severe_financial_limit', 'psychological', 'Severe financial limitations restricting opportunities', 1, FALSE),
('no_work_need', 'psychological', 'No need for part-time work during studies', 1, FALSE),
('low_work_need', 'psychological', 'Low need for part-time work', 1, FALSE),
('high_work_pressure', 'psychological', 'High pressure to work part-time for financial support', 1, FALSE),
('scholarship_urgent', 'psychological', 'Urgent need for scholarships or financial aid', 1, FALSE),
('expectation_passion_match', 'psychological', 'Family expectations align with personal passion', 1, FALSE),
('moderate_mismatch', 'psychological', 'Moderate mismatch between expectations and passion', 1, FALSE),
('expectation_conflict', 'psychological', 'Conflict between family expectations and personal interests', 1, FALSE),
('severe_expectation_clash', 'psychological', 'Severe clash between family expectations and field choice', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- Interests & Hobbies signals
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('curiosity_academic_aligned', 'psychological', 'Curiosity oriented toward academic and scientific topics', 1, FALSE),
('hobby_energy_recovery', 'psychological', 'Hobbies that provide energy recovery and engagement', 1, FALSE),
('passive_consumption', 'psychological', 'Passive consumption of media without active engagement', 1, FALSE),
('low_curiosity', 'psychological', 'Low curiosity orientation toward new topics', 1, FALSE),
('active_recovery_academic', 'psychological', 'Active recovery through academic-aligned activities', 1, FALSE),
('social_energy_source', 'psychological', 'Social activities as primary energy source', 1, FALSE),
('passive_avoidant_recovery', 'psychological', 'Passive recovery patterns that avoid engagement', 1, FALSE),
('low_energy_engagement', 'psychological', 'Low energy engagement in recovery activities', 1, FALSE),
('high_extracurricular_academic', 'psychological', 'High engagement in academic-aligned extracurricular activities', 1, FALSE),
('balanced_hobbies', 'psychological', 'Balanced mix of hobbies and interests', 1, FALSE),
('low_engagement', 'psychological', 'Low engagement in extracurricular activities', 1, FALSE),
('overloaded_no_hobbies', 'psychological', 'Overloaded with studies and no time for hobbies', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- Verification (optional)
-- SELECT signal_name, domain FROM signal_definitions
-- WHERE signal_name IN (
--   'cell_structure_understanding', 'organelle_function_comprehension', 'biomolecule_understanding', 'metabolic_pathway_basics',
--   'taxonomic_reasoning', 'diversity_comprehension', 'microscopy_skills', 'observation_accuracy',
--   'photosynthesis_reasoning', 'respiration_process_understanding',
--   'dna_replication_understanding', 'transcription_translation_mastery', 'gene_regulation_understanding',
--   'pcr_technique_comfort', 'gel_electrophoresis_understanding', 'sequence_analysis_comfort',
--   'immune_response_reasoning', 'systems_thinking_biology', 'recombinant_dna_comprehension', 'linkage_analysis_skills',
--   'experimental_design_biology', 'data_interpretation_biology',
--   'crispr_gene_editing_understanding', 'gene_therapy_application_readiness', 'research_design_biology',
--   'statistical_analysis_comfort', 'bioinformatics_tool_proficiency', 'multi_omics_integration',
--   'publication_readiness_biology', 'scientific_collaboration_readiness', 'biotech_application_integration',
--   'career_specialization_clarity', 'biological_systems_integration', 'grant_writing_potential'
-- )
-- ORDER BY signal_name;

