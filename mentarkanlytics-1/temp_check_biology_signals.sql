-- Extract all unique signal names from Biology Y1 mapping file
SELECT DISTINCT signal_name 
FROM signal_definitions 
WHERE signal_name IN (
  'logic_first_reasoning', 'example_scaffold_dependence', 'formula_reliance', 'delayed_engagement',
  'stepwise_proof_processing', 'alternative_path_seeking', 'proof_self_doubt', 'proof_avoidance',
  'symbolic_decomposition', 'notation_example_dependency', 'notation_overwhelm', 'surface_symbol_learning',
  'abstraction_decomposition', 'analogy_based_understanding', 'self_doubt_activation', 'avoidant_engagement',
  'intellectual_endurance', 'exploratory_thinking', 'stress_reactivity', 'avoidance_pattern',
  'ambiguity_tolerance', 'trial_error_preference', 'decision_delay_pattern', 'cognitive_structuring',
  'learning_stability', 'effort_sustainability', 'task_avoidance', 'decision_containment',
  'comfort_based_choice', 'cognitive_overload_response', 'cognitive_fatigue_response', 'motivation_drop_pattern',
  'cell_structure_understanding', 'organelle_function_comprehension', 'example_dependent_learning',
  'surface_learning_pattern', 'definition_reliance', 'procrastination_pattern',
  'biomolecule_understanding', 'metabolic_pathway_basics', 'practice_dependence',
  'taxonomic_reasoning', 'diversity_comprehension', 'microscopy_skills', 'observation_accuracy',
  'photosynthesis_reasoning', 'respiration_process_understanding', 'ecology_systems_thinking',
  'evolution_reasoning', 'genetics_fundamentals', 'microbial_classification', 'plant_diversity',
  'animal_physiology_basics', 'data_interpretation_biology', 'dissection_skills', 'fieldwork_adaptability',
  'numerical_reasoning', 'statistical_awareness_entry', 'project_design_entry', 'communication_scientific_entry'
);
