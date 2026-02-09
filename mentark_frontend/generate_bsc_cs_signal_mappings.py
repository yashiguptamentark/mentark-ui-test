#!/usr/bin/env python3
"""
Generate B.Sc. CS Signal Mappings SQL
Creates INSERT statements for all 240 option-to-signal mappings
"""

# Year 1 mappings
year1_mappings = {
    # Q1: New programming concept
    'BSC_CS_Y1_Q1_A': ['logic_first_orientation'],
    'BSC_CS_Y1_Q1_B': ['example_dependent_learning'],
    'BSC_CS_Y1_Q1_C': ['syntax_reliance'],
    'BSC_CS_Y1_Q1_D': ['avoidant_engagement'],
    
    # Q2: Code doesn't work, no error
    'BSC_CS_Y1_Q2_A': ['systematic_debugging'],
    'BSC_CS_Y1_Q2_B': ['trial_error_preference'],
    'BSC_CS_Y1_Q2_C': ['debugging_anxiety'],
    'BSC_CS_Y1_Q2_D': ['task_avoidance'],
    
    # Q3: Abstract concepts
    'BSC_CS_Y1_Q3_A': ['abstraction_decomposition'],
    'BSC_CS_Y1_Q3_B': ['analogy_based_understanding'],
    'BSC_CS_Y1_Q3_C': ['self_doubt_activation'],
    'BSC_CS_Y1_Q3_D': ['surface_learning_pattern'],
    
    # Q4-Q10: Continue with patterns
    'BSC_CS_Y1_Q4_A': ['abstraction_decomposition', 'systematic_debugging'],
    'BSC_CS_Y1_Q4_B': ['example_dependent_learning'],
    'BSC_CS_Y1_Q4_C': ['debugging_anxiety', 'cognitive_overload_response'],
    'BSC_CS_Y1_Q4_D': ['task_avoidance'],
    
    'BSC_CS_Y1_Q5_A': ['systematic_debugging'],
    'BSC_CS_Y1_Q5_B': ['trial_error_preference'],
    'BSC_CS_Y1_Q5_C': ['debugging_anxiety'],
    'BSC_CS_Y1_Q5_D': ['task_avoidance'],
    
    'BSC_CS_Y1_Q6_A': ['logic_first_orientation', 'abstraction_decomposition'],
    'BSC_CS_Y1_Q6_B': ['example_dependent_learning'],
    'BSC_CS_Y1_Q6_C': ['syntax_reliance'],
    'BSC_CS_Y1_Q6_D': ['avoidant_engagement'],
    
    'BSC_CS_Y1_Q7_A': ['abstraction_decomposition', 'logic_first_orientation'],
    'BSC_CS_Y1_Q7_B': ['example_dependent_learning'],
    'BSC_CS_Y1_Q7_C': ['self_doubt_activation'],
    'BSC_CS_Y1_Q7_D': ['avoidant_engagement'],
    
    'BSC_CS_Y1_Q8_A': ['problem_structuring_strength', 'abstraction_decomposition'],
    'BSC_CS_Y1_Q8_B': ['trial_error_preference'],
    'BSC_CS_Y1_Q8_C': ['cognitive_overload_response'],
    'BSC_CS_Y1_Q8_D': ['task_avoidance'],
    
    'BSC_CS_Y1_Q9_A': ['logic_first_orientation'],
    'BSC_CS_Y1_Q9_B': ['example_dependent_learning'],
    'BSC_CS_Y1_Q9_C': ['syntax_reliance'],
    'BSC_CS_Y1_Q9_D': ['avoidant_engagement'],
    
    'BSC_CS_Y1_Q10_A': ['systematic_debugging'],
    'BSC_CS_Y1_Q10_B': ['trial_error_preference'],
    'BSC_CS_Y1_Q10_C': ['debugging_anxiety'],
    'BSC_CS_Y1_Q10_D': ['task_avoidance'],
    
    # Q11-Q20: Academic questions
    'BSC_CS_Y1_Q11_A': ['algorithmic_reasoning_entry'],
    'BSC_CS_Y1_Q11_B': ['procedural_following'],
    'BSC_CS_Y1_Q11_C': ['rote_algorithm_learning'],
    'BSC_CS_Y1_Q11_D': ['practice_dependence'],
    
    'BSC_CS_Y1_Q12_A': ['math_to_computation_linking'],
    'BSC_CS_Y1_Q12_B': ['practice_dependence'],
    'BSC_CS_Y1_Q12_C': ['definition_reliance'],
    'BSC_CS_Y1_Q12_D': ['assessment_driven_learning'],
    
    'BSC_CS_Y1_Q13_A': ['logic_first_orientation', 'abstraction_decomposition'],
    'BSC_CS_Y1_Q13_B': ['example_dependent_learning'],
    'BSC_CS_Y1_Q13_C': ['syntax_reliance'],
    'BSC_CS_Y1_Q13_D': ['assessment_driven_learning'],
    
    'BSC_CS_Y1_Q14_A': ['logic_first_orientation', 'abstraction_decomposition'],
    'BSC_CS_Y1_Q14_B': ['procedural_following'],
    'BSC_CS_Y1_Q14_C': ['syntax_reliance'],
    'BSC_CS_Y1_Q14_D': ['practice_dependence'],
    
    'BSC_CS_Y1_Q15_A': ['abstraction_decomposition'],
    'BSC_CS_Y1_Q15_B': ['example_dependent_learning'],
    'BSC_CS_Y1_Q15_C': ['syntax_reliance'],
    'BSC_CS_Y1_Q15_D': ['assessment_driven_learning'],
    
    'BSC_CS_Y1_Q16_A': ['abstraction_decomposition'],
    'BSC_CS_Y1_Q16_B': ['example_dependent_learning'],
    'BSC_CS_Y1_Q16_C': ['syntax_reliance'],
    'BSC_CS_Y1_Q16_D': ['practice_dependence'],
    
    'BSC_CS_Y1_Q17_A': ['algorithmic_reasoning_entry', 'abstraction_decomposition'],
    'BSC_CS_Y1_Q17_B': ['procedural_following'],
    'BSC_CS_Y1_Q17_C': ['rote_algorithm_learning'],
    'BSC_CS_Y1_Q17_D': ['practice_dependence'],
    
    'BSC_CS_Y1_Q18_A': ['abstraction_decomposition'],
    'BSC_CS_Y1_Q18_B': ['example_dependent_learning'],
    'BSC_CS_Y1_Q18_C': ['syntax_reliance'],
    'BSC_CS_Y1_Q18_D': ['assessment_driven_learning'],
    
    'BSC_CS_Y1_Q19_A': ['logic_first_orientation'],
    'BSC_CS_Y1_Q19_B': ['example_dependent_learning'],
    'BSC_CS_Y1_Q19_C': ['syntax_reliance'],
    'BSC_CS_Y1_Q19_D': ['practice_dependence'],
    
    'BSC_CS_Y1_Q20_A': ['logic_first_orientation', 'algorithmic_reasoning_entry'],
    'BSC_CS_Y1_Q20_B': ['example_dependent_learning', 'practice_dependence'],
    'BSC_CS_Y1_Q20_C': ['syntax_reliance', 'surface_learning_pattern'],
    'BSC_CS_Y1_Q20_D': ['assessment_driven_learning'],
}

# Year 2 mappings (similar structure, different signals)
year2_mappings = {
    'BSC_CS_Y2_Q1_A': ['problem_structuring_strength'],
    'BSC_CS_Y2_Q1_B': ['pattern_lookup_dependency'],
    'BSC_CS_Y2_Q1_C': ['cognitive_overload_response'],
    'BSC_CS_Y2_Q1_D': ['decision_delay_pattern'],
    
    'BSC_CS_Y2_Q2_A': ['abstraction_decomposition', 'systematic_debugging'],
    'BSC_CS_Y2_Q2_B': ['practice_dependence'],
    'BSC_CS_Y2_Q2_C': ['cognitive_overload_response'],
    'BSC_CS_Y2_Q2_D': ['task_avoidance'],
    
    'BSC_CS_Y2_Q3_A': ['abstraction_decomposition', 'logic_first_orientation'],
    'BSC_CS_Y2_Q3_B': ['example_dependent_learning'],
    'BSC_CS_Y2_Q3_C': ['self_doubt_activation'],
    'BSC_CS_Y2_Q3_D': ['avoidant_engagement'],
    
    'BSC_CS_Y2_Q4_A': ['problem_structuring_strength'],
    'BSC_CS_Y2_Q4_B': ['trial_error_preference'],
    'BSC_CS_Y2_Q4_C': ['cognitive_overload_response'],
    'BSC_CS_Y2_Q4_D': ['task_avoidance'],
    
    'BSC_CS_Y2_Q5_A': ['systematic_debugging', 'logic_first_orientation'],
    'BSC_CS_Y2_Q5_B': ['example_dependent_learning'],
    'BSC_CS_Y2_Q5_C': ['debugging_anxiety'],
    'BSC_CS_Y2_Q5_D': ['task_avoidance'],
    
    'BSC_CS_Y2_Q6_A': ['abstraction_decomposition'],
    'BSC_CS_Y2_Q6_B': ['example_dependent_learning'],
    'BSC_CS_Y2_Q6_C': ['syntax_reliance'],
    'BSC_CS_Y2_Q6_D': ['avoidant_engagement'],
    
    'BSC_CS_Y2_Q7_A': ['systems_interaction_thinking', 'systematic_debugging'],
    'BSC_CS_Y2_Q7_B': ['trial_error_preference'],
    'BSC_CS_Y2_Q7_C': ['cognitive_overload_response'],
    'BSC_CS_Y2_Q7_D': ['avoidant_debugging'],
    
    'BSC_CS_Y2_Q8_A': ['abstraction_decomposition', 'systems_interaction_thinking'],
    'BSC_CS_Y2_Q8_B': ['example_dependent_learning'],
    'BSC_CS_Y2_Q8_C': ['cognitive_overload_response'],
    'BSC_CS_Y2_Q8_D': ['exam_centric_focus'],
    
    'BSC_CS_Y2_Q9_A': ['problem_structuring_strength', 'systems_interaction_thinking'],
    'BSC_CS_Y2_Q9_B': ['trial_error_preference'],
    'BSC_CS_Y2_Q9_C': ['self_doubt_activation'],
    'BSC_CS_Y2_Q9_D': ['task_avoidance'],
    
    'BSC_CS_Y2_Q10_A': ['abstraction_decomposition', 'problem_structuring_strength'],
    'BSC_CS_Y2_Q10_B': ['trial_error_preference'],
    'BSC_CS_Y2_Q10_C': ['debugging_anxiety', 'decision_delay_pattern'],
    'BSC_CS_Y2_Q10_D': ['decision_delay_pattern'],
    
    # Academic Q11-Q20
    'BSC_CS_Y2_Q11_A': ['data_structure_reasoning'],
    'BSC_CS_Y2_Q11_B': ['comfort_based_choice'],
    'BSC_CS_Y2_Q11_C': ['implementation_bias'],
    'BSC_CS_Y2_Q11_D': ['recency_dependence'],
    
    'BSC_CS_Y2_Q12_A': ['systems_interaction_thinking'],
    'BSC_CS_Y2_Q12_B': ['component_memorisation'],
    'BSC_CS_Y2_Q12_C': ['visual_dependency'],
    'BSC_CS_Y2_Q12_D': ['exam_centric_focus'],
    
    'BSC_CS_Y2_Q13_A': ['problem_structuring_strength', 'systems_interaction_thinking'],
    'BSC_CS_Y2_Q13_B': ['example_dependent_learning'],
    'BSC_CS_Y2_Q13_C': ['component_memorisation'],
    'BSC_CS_Y2_Q13_D': ['exam_centric_focus'],
    
    'BSC_CS_Y2_Q14_A': ['systems_interaction_thinking'],
    'BSC_CS_Y2_Q14_B': ['example_dependent_learning'],
    'BSC_CS_Y2_Q14_C': ['component_memorisation'],
    'BSC_CS_Y2_Q14_D': ['exam_centric_focus'],
    
    'BSC_CS_Y2_Q15_A': ['algorithmic_reasoning_entry', 'data_structure_reasoning'],
    'BSC_CS_Y2_Q15_B': ['practice_dependence'],
    'BSC_CS_Y2_Q15_C': ['rote_algorithm_learning'],
    'BSC_CS_Y2_Q15_D': ['exam_centric_focus'],
    
    'BSC_CS_Y2_Q16_A': ['abstraction_decomposition'],
    'BSC_CS_Y2_Q16_B': ['example_dependent_learning'],
    'BSC_CS_Y2_Q16_C': ['component_memorisation'],
    'BSC_CS_Y2_Q16_D': ['exam_centric_focus'],
    
    'BSC_CS_Y2_Q17_A': ['systems_interaction_thinking'],
    'BSC_CS_Y2_Q17_B': ['visual_dependency'],
    'BSC_CS_Y2_Q17_C': ['component_memorisation'],
    'BSC_CS_Y2_Q17_D': ['exam_centric_focus'],
    
    'BSC_CS_Y2_Q18_A': ['abstraction_decomposition'],
    'BSC_CS_Y2_Q18_B': ['example_dependent_learning'],
    'BSC_CS_Y2_Q18_C': ['component_memorisation'],
    'BSC_CS_Y2_Q18_D': ['exam_centric_focus'],
    
    'BSC_CS_Y2_Q19_A': ['systems_interaction_thinking'],
    'BSC_CS_Y2_Q19_B': ['example_dependent_learning'],
    'BSC_CS_Y2_Q19_C': ['syntax_reliance'],
    'BSC_CS_Y2_Q19_D': ['avoidant_engagement'],
    
    'BSC_CS_Y2_Q20_A': ['data_structure_reasoning', 'systems_interaction_thinking'],
    'BSC_CS_Y2_Q20_B': ['practice_dependence', 'example_dependent_learning'],
    'BSC_CS_Y2_Q20_C': ['component_memorisation', 'surface_learning_pattern'],
    'BSC_CS_Y2_Q20_D': ['exam_centric_focus'],
}

# Year 3 mappings
year3_mappings = {
    'BSC_CS_Y3_Q1_A': ['execution_endurance'],
    'BSC_CS_Y3_Q1_B': ['complexity_navigation'],
    'BSC_CS_Y3_Q1_C': ['time_pressure_sensitivity'],
    'BSC_CS_Y3_Q1_D': ['motivation_drift'],
    
    'BSC_CS_Y3_Q2_A': ['execution_endurance', 'decision_containment'],
    'BSC_CS_Y3_Q2_B': ['trial_error_preference'],
    'BSC_CS_Y3_Q2_C': ['debugging_anxiety', 'time_pressure_sensitivity'],
    'BSC_CS_Y3_Q2_D': ['decision_delay_pattern'],
    
    'BSC_CS_Y3_Q3_A': ['problem_structuring_strength', 'systems_interaction_thinking'],
    'BSC_CS_Y3_Q3_B': ['incremental_problem_solving'],
    'BSC_CS_Y3_Q3_C': ['cognitive_overload_response'],
    'BSC_CS_Y3_Q3_D': ['task_avoidance'],
    
    'BSC_CS_Y3_Q4_A': ['problem_structuring_strength'],
    'BSC_CS_Y3_Q4_B': ['trial_error_preference'],
    'BSC_CS_Y3_Q4_C': ['decision_delay_pattern'],
    'BSC_CS_Y3_Q4_D': ['decision_delay_pattern'],
    
    'BSC_CS_Y3_Q5_A': ['abstraction_decomposition', 'advanced_systems_thinking'],
    'BSC_CS_Y3_Q5_B': ['example_dependent_learning', 'practice_dependence'],
    'BSC_CS_Y3_Q5_C': ['cognitive_overload_response'],
    'BSC_CS_Y3_Q5_D': ['exam_centric_focus'],
    
    'BSC_CS_Y3_Q6_A': ['problem_structuring_strength'],
    'BSC_CS_Y3_Q6_B': ['trial_error_preference'],
    'BSC_CS_Y3_Q6_C': ['decision_delay_pattern'],
    'BSC_CS_Y3_Q6_D': ['task_avoidance'],
    
    'BSC_CS_Y3_Q7_A': ['systematic_debugging', 'advanced_systems_thinking'],
    'BSC_CS_Y3_Q7_B': ['trial_error_preference'],
    'BSC_CS_Y3_Q7_C': ['decision_delay_pattern'],
    'BSC_CS_Y3_Q7_D': ['task_avoidance'],
    
    'BSC_CS_Y3_Q8_A': ['abstraction_decomposition', 'logic_first_orientation'],
    'BSC_CS_Y3_Q8_B': ['example_dependent_learning'],
    'BSC_CS_Y3_Q8_C': ['self_doubt_activation'],
    'BSC_CS_Y3_Q8_D': ['task_avoidance'],
    
    'BSC_CS_Y3_Q9_A': ['problem_structuring_strength'],
    'BSC_CS_Y3_Q9_B': ['trial_error_preference'],
    'BSC_CS_Y3_Q9_C': ['decision_delay_pattern', 'time_pressure_sensitivity'],
    'BSC_CS_Y3_Q9_D': ['decision_delay_pattern'],
    
    'BSC_CS_Y3_Q10_A': ['logic_first_orientation', 'systematic_debugging'],
    'BSC_CS_Y3_Q10_B': ['example_dependent_learning', 'practice_dependence'],
    'BSC_CS_Y3_Q10_C': ['self_doubt_activation'],
    'BSC_CS_Y3_Q10_D': ['self_doubt_activation'],
    
    # Academic Q11-Q20
    'BSC_CS_Y3_Q11_A': ['advanced_systems_thinking'],
    'BSC_CS_Y3_Q11_B': ['incremental_problem_solving'],
    'BSC_CS_Y3_Q11_C': ['systems_overwhelm'],
    'BSC_CS_Y3_Q11_D': ['avoidant_debugging'],
    
    'BSC_CS_Y3_Q12_A': ['advanced_systems_thinking'],
    'BSC_CS_Y3_Q12_B': ['example_dependent_learning'],
    'BSC_CS_Y3_Q12_C': ['component_memorisation'],
    'BSC_CS_Y3_Q12_D': ['exam_centric_focus'],
    
    'BSC_CS_Y3_Q13_A': ['algorithmic_reasoning_entry', 'abstraction_decomposition'],
    'BSC_CS_Y3_Q13_B': ['example_dependent_learning'],
    'BSC_CS_Y3_Q13_C': ['component_memorisation'],
    'BSC_CS_Y3_Q13_D': ['exam_centric_focus'],
    
    'BSC_CS_Y3_Q14_A': ['systems_interaction_thinking', 'advanced_systems_thinking'],
    'BSC_CS_Y3_Q14_B': ['example_dependent_learning'],
    'BSC_CS_Y3_Q14_C': ['component_memorisation'],
    'BSC_CS_Y3_Q14_D': ['exam_centric_focus'],
    
    'BSC_CS_Y3_Q15_A': ['abstraction_decomposition'],
    'BSC_CS_Y3_Q15_B': ['example_dependent_learning'],
    'BSC_CS_Y3_Q15_C': ['component_memorisation'],
    'BSC_CS_Y3_Q15_D': ['exam_centric_focus'],
    
    'BSC_CS_Y3_Q16_A': ['abstraction_decomposition'],
    'BSC_CS_Y3_Q16_B': ['procedural_following'],
    'BSC_CS_Y3_Q16_C': ['component_memorisation'],
    'BSC_CS_Y3_Q16_D': ['exam_centric_focus'],
    
    'BSC_CS_Y3_Q17_A': ['systematic_debugging', 'advanced_systems_thinking'],
    'BSC_CS_Y3_Q17_B': ['trial_error_preference'],
    'BSC_CS_Y3_Q17_C': ['decision_delay_pattern'],
    'BSC_CS_Y3_Q17_D': ['task_avoidance'],
    
    'BSC_CS_Y3_Q18_A': ['abstraction_decomposition'],
    'BSC_CS_Y3_Q18_B': ['example_dependent_learning'],
    'BSC_CS_Y3_Q18_C': ['component_memorisation'],
    'BSC_CS_Y3_Q18_D': ['exam_centric_focus'],
    
    'BSC_CS_Y3_Q19_A': ['problem_structuring_strength', 'systems_interaction_thinking'],
    'BSC_CS_Y3_Q19_B': ['incremental_problem_solving'],
    'BSC_CS_Y3_Q19_C': ['cognitive_overload_response'],
    'BSC_CS_Y3_Q19_D': ['exam_centric_focus'],
    
    'BSC_CS_Y3_Q20_A': ['advanced_systems_thinking', 'complexity_navigation'],
    'BSC_CS_Y3_Q20_B': ['practice_dependence', 'example_dependent_learning'],
    'BSC_CS_Y3_Q20_C': ['component_memorisation', 'surface_learning_pattern'],
    'BSC_CS_Y3_Q20_D': ['exam_centric_focus'],
}

# Signal domain mapping
signal_domains = {
    # Academic signals
    'logic_first_orientation': 'academic',
    'algorithmic_reasoning_entry': 'academic',
    'abstraction_decomposition': 'academic',
    'math_to_computation_linking': 'academic',
    'systematic_debugging': 'academic',
    'problem_structuring_strength': 'academic',
    'data_structure_reasoning': 'academic',
    'systems_interaction_thinking': 'academic',
    'advanced_systems_thinking': 'academic',
    'complexity_navigation': 'academic',
    'incremental_problem_solving': 'academic',
    # Psychological signals
    'example_dependent_learning': 'psychological',
    'trial_error_preference': 'psychological',
    'analogy_based_understanding': 'psychological',
    'procedural_following': 'psychological',
    'practice_dependence': 'psychological',
    'pattern_lookup_dependency': 'psychological',
    'comfort_based_choice': 'psychological',
    'execution_endurance': 'psychological',
    # Hidden/negative signals
    'syntax_reliance': 'psychological',
    'avoidant_engagement': 'psychological',
    'debugging_anxiety': 'psychological',
    'task_avoidance': 'psychological',
    'self_doubt_activation': 'psychological',
    'surface_learning_pattern': 'psychological',
    'rote_algorithm_learning': 'psychological',
    'definition_reliance': 'psychological',
    'assessment_driven_learning': 'psychological',
    'cognitive_overload_response': 'psychological',
    'decision_delay_pattern': 'psychological',
    'component_memorisation': 'psychological',
    'visual_dependency': 'psychological',
    'exam_centric_focus': 'psychological',
    'implementation_bias': 'psychological',
    'recency_dependence': 'psychological',
    'time_pressure_sensitivity': 'psychological',
    'motivation_drift': 'psychological',
    'systems_overwhelm': 'psychological',
    'avoidant_debugging': 'psychological',
    'decision_containment': 'Decision / Risk',
}

def generate_sql():
    sql = """-- =====================================================
-- MIGRATION 064: Map B.Sc. Computer Science Options to Signals
-- Maps all B.Sc. CS options (20 questions × 3 years = 60 questions, 240 options)
-- to signals based on user specification
-- =====================================================
-- 
-- This migration maps B.Sc. CS options to signals following the pattern:
-- Option A (logic-first/systematic): +logic_first_orientation, +systematic_debugging, +abstraction_decomposition
-- Option B (example-dependent): +example_dependent_learning, +trial_error_preference
-- Option C (anxious/overwhelmed): +debugging_anxiety, +self_doubt_activation (hidden)
-- Option D (avoidant): +avoidant_engagement, +task_avoidance (hidden)
--
-- IMPORTANT:
-- - Delta = +1 (positive signal), -1 (negative signal)
-- - Weight = 1.0 (standard weight)
-- - Version = 1
-- =====================================================

"""
    
    all_mappings = {**year1_mappings, **year2_mappings, **year3_mappings}
    
    for option_id, signals in sorted(all_mappings.items()):
        for signal_name in signals:
            domain = signal_domains.get(signal_name, 'psychological')
            # Determine delta: negative for hidden signals, positive otherwise
            is_hidden = signal_name in [
                'syntax_reliance', 'avoidant_engagement', 'debugging_anxiety', 'task_avoidance',
                'self_doubt_activation', 'surface_learning_pattern', 'rote_algorithm_learning',
                'definition_reliance', 'assessment_driven_learning', 'cognitive_overload_response',
                'decision_delay_pattern', 'component_memorisation', 'visual_dependency',
                'exam_centric_focus', 'implementation_bias', 'recency_dependence',
                'time_pressure_sensitivity', 'motivation_drift', 'systems_overwhelm',
                'avoidant_debugging'
            ]
            delta = -1 if is_hidden else 1
            
            sql += f"""INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT '{option_id}', id, {delta}, 1.0, 1 FROM signal_definitions WHERE signal_name = '{signal_name}' AND domain = '{domain}'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

"""
    
    return sql

if __name__ == '__main__':
    sql = generate_sql()
    with open('mentark-analytics-app/database/migrations/064_map_bsc_cs_all_options_to_signals.sql', 'w') as f:
        f.write(sql)
    print("Generated 064_map_bsc_cs_all_options_to_signals.sql")

