#!/usr/bin/env python3
"""
Generate signal mappings for B.Sc. Mathematics (Years 1-3)
Based on the signal patterns defined in the user document
"""

# Signal mapping patterns for each option
# Format: (question_prefix, option_letter): [list of (signal_name, delta, weight, domain)]
# delta: 1 = positive, -1 = negative (inverse)
# weight: 1.0 = standard, can be adjusted
# domain: 'academic' or 'psychological' or 'Cognitive' (for psychological)

mappings = {
    # Year 1 - Cognitive & Psychological (Q1-Q10)
    ('BSC_MATH_Y1_Q1', 'A'): [('logic_first_reasoning', 1, 1.0, 'academic')],
    ('BSC_MATH_Y1_Q1', 'B'): [('example_scaffold_dependence', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y1_Q1', 'C'): [('formula_reliance', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y1_Q1', 'D'): [('delayed_engagement', 1, 1.0, 'psychological')],
    
    ('BSC_MATH_Y1_Q2', 'A'): [('stepwise_proof_processing', 1, 1.0, 'academic')],
    ('BSC_MATH_Y1_Q2', 'B'): [('alternative_path_seeking', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y1_Q2', 'C'): [('proof_self_doubt', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y1_Q2', 'D'): [('proof_avoidance', 1, 1.0, 'psychological')],
    
    ('BSC_MATH_Y1_Q3', 'A'): [('symbolic_decomposition', 1, 1.0, 'academic')],
    ('BSC_MATH_Y1_Q3', 'B'): [('notation_example_dependency', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y1_Q3', 'C'): [('notation_overwhelm', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y1_Q3', 'D'): [('surface_symbol_learning', 1, 1.0, 'psychological')],
    
    ('BSC_MATH_Y1_Q4', 'A'): [('symbolic_decomposition', 1, 1.0, 'academic')],
    ('BSC_MATH_Y1_Q4', 'B'): [('alternative_path_seeking', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y1_Q4', 'C'): [('notation_overwhelm', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y1_Q4', 'D'): [('delayed_engagement', 1, 1.0, 'psychological')],
    
    ('BSC_MATH_Y1_Q5', 'A'): [('stepwise_proof_processing', 1, 1.0, 'academic')],
    ('BSC_MATH_Y1_Q5', 'B'): [('alternative_path_seeking', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y1_Q5', 'C'): [('cognitive_fatigue_response', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y1_Q5', 'D'): [('motivation_drop_pattern', 1, 1.0, 'psychological')],
    
    ('BSC_MATH_Y1_Q6', 'A'): [('logic_first_reasoning', 1, 1.0, 'academic')],
    ('BSC_MATH_Y1_Q6', 'B'): [('alternative_path_seeking', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y1_Q6', 'C'): [('proof_self_doubt', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y1_Q6', 'D'): [('delayed_engagement', 1, 1.0, 'psychological')],
    
    ('BSC_MATH_Y1_Q7', 'A'): [('logic_first_reasoning', 1, 1.0, 'academic')],
    ('BSC_MATH_Y1_Q7', 'B'): [('alternative_path_seeking', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y1_Q7', 'C'): [('proof_self_doubt', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y1_Q7', 'D'): [('proof_avoidance', 1, 1.0, 'psychological')],
    
    ('BSC_MATH_Y1_Q8', 'A'): [('stepwise_proof_processing', 1, 1.0, 'academic')],
    ('BSC_MATH_Y1_Q8', 'B'): [('alternative_path_seeking', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y1_Q8', 'C'): [('motivation_drop_pattern', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y1_Q8', 'D'): [('proof_avoidance', 1, 1.0, 'psychological')],
    
    ('BSC_MATH_Y1_Q9', 'A'): [('logic_first_reasoning', 1, 1.0, 'academic')],
    ('BSC_MATH_Y1_Q9', 'B'): [('example_scaffold_dependence', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y1_Q9', 'C'): [('notation_overwhelm', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y1_Q9', 'D'): [('delayed_engagement', 1, 1.0, 'psychological')],
    
    ('BSC_MATH_Y1_Q10', 'A'): [('stepwise_proof_processing', 1, 1.0, 'academic')],
    ('BSC_MATH_Y1_Q10', 'B'): [('definition_management_load', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y1_Q10', 'C'): [('cognitive_fatigue_response', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y1_Q10', 'D'): [('motivation_drop_pattern', 1, 1.0, 'psychological')],
    
    # Year 1 - Academic (Q11-Q20)
    ('BSC_MATH_Y1_Q11', 'A'): [('conceptual_derivation_focus', 1, 1.0, 'academic')],
    ('BSC_MATH_Y1_Q11', 'B'): [('practice_driven_confidence', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y1_Q11', 'C'): [('formula_memory_strategy', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y1_Q11', 'D'): [('exam_oriented_revision', 1, 1.0, 'psychological')],
    
    ('BSC_MATH_Y1_Q12', 'A'): [('structural_thinking_entry', 1, 1.0, 'academic')],
    ('BSC_MATH_Y1_Q12', 'B'): [('procedural_computation_focus', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y1_Q12', 'C'): [('method_recall_dependence', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y1_Q12', 'D'): [('model_following_preference', 1, 1.0, 'psychological')],
    
    ('BSC_MATH_Y1_Q13', 'A'): [('logic_first_reasoning', 1, 1.0, 'academic')],
    ('BSC_MATH_Y1_Q13', 'B'): [('example_scaffold_dependence', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y1_Q13', 'C'): [('definition_dependency', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y1_Q13', 'D'): [('exam_oriented_revision', 1, 1.0, 'psychological')],
    
    ('BSC_MATH_Y1_Q14', 'A'): [('conceptual_derivation_focus', 1, 1.0, 'academic')],
    ('BSC_MATH_Y1_Q14', 'B'): [('example_scaffold_dependence', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y1_Q14', 'C'): [('formula_memory_strategy', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y1_Q14', 'D'): [('practice_driven_confidence', 1, 1.0, 'psychological')],
    
    ('BSC_MATH_Y1_Q15', 'A'): [('stepwise_proof_processing', 1, 1.0, 'academic')],
    ('BSC_MATH_Y1_Q15', 'B'): [('example_scaffold_dependence', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y1_Q15', 'C'): [('method_recall_dependence', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y1_Q15', 'D'): [('proof_avoidance', 1, 1.0, 'psychological')],
    
    ('BSC_MATH_Y1_Q16', 'A'): [('logic_first_reasoning', 1, 1.0, 'academic')],
    ('BSC_MATH_Y1_Q16', 'B'): [('example_scaffold_dependence', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y1_Q16', 'C'): [('formula_memory_strategy', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y1_Q16', 'D'): [('alternative_path_seeking', 1, 1.0, 'psychological')],
    
    ('BSC_MATH_Y1_Q17', 'A'): [('symbolic_decomposition', 1, 1.0, 'academic')],
    ('BSC_MATH_Y1_Q17', 'B'): [('example_scaffold_dependence', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y1_Q17', 'C'): [('surface_symbol_learning', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y1_Q17', 'D'): [('procedural_computation_focus', 1, 1.0, 'psychological')],
    
    ('BSC_MATH_Y1_Q18', 'A'): [('symbolic_decomposition', 1, 1.0, 'academic')],
    ('BSC_MATH_Y1_Q18', 'B'): [('notation_example_dependency', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y1_Q18', 'C'): [('surface_symbol_learning', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y1_Q18', 'D'): [('delayed_engagement', 1, 1.0, 'psychological')],
    
    ('BSC_MATH_Y1_Q19', 'A'): [('logic_first_reasoning', 1, 1.0, 'academic')],
    ('BSC_MATH_Y1_Q19', 'B'): [('example_scaffold_dependence', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y1_Q19', 'C'): [('method_recall_dependence', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y1_Q19', 'D'): [('alternative_path_seeking', 1, 1.0, 'psychological')],
    
    ('BSC_MATH_Y1_Q20', 'A'): [('conceptual_derivation_focus', 1, 1.0, 'academic')],
    ('BSC_MATH_Y1_Q20', 'B'): [('practice_driven_confidence', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y1_Q20', 'C'): [('formula_memory_strategy', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y1_Q20', 'D'): [('exam_oriented_revision', 1, 1.0, 'psychological')],
    
    # Year 2 - Cognitive & Psychological (Q1-Q10)
    ('BSC_MATH_Y2_Q1', 'A'): [('proof_endurance', 1, 1.0, 'academic')],
    ('BSC_MATH_Y2_Q1', 'B'): [('complexity_navigation', 1, 1.0, 'academic')],
    ('BSC_MATH_Y2_Q1', 'C'): [('cognitive_fatigue_response', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y2_Q1', 'D'): [('motivation_drop_pattern', 1, 1.0, 'psychological')],
    
    ('BSC_MATH_Y2_Q2', 'A'): [('axiomatic_reasoning_strength', 1, 1.0, 'academic')],
    ('BSC_MATH_Y2_Q2', 'B'): [('example_supported_abstraction', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y2_Q2', 'C'): [('notation_overwhelm', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y2_Q2', 'D'): [('definition_dependency', 1, 1.0, 'psychological')],
    
    ('BSC_MATH_Y2_Q3', 'A'): [('abstraction_tolerance_depth', 1, 1.0, 'academic')],
    ('BSC_MATH_Y2_Q3', 'B'): [('definition_load_pressure', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y2_Q3', 'C'): [('time_stress_sensitivity', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y2_Q3', 'D'): [('attention_drift', 1, 1.0, 'psychological')],
    
    ('BSC_MATH_Y2_Q4', 'A'): [('complexity_navigation', 1, 1.0, 'academic')],
    ('BSC_MATH_Y2_Q4', 'B'): [('alternative_path_seeking', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y2_Q4', 'C'): [('cognitive_fatigue_response', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y2_Q4', 'D'): [('proof_avoidance', 1, 1.0, 'psychological')],
    
    ('BSC_MATH_Y2_Q5', 'A'): [('proof_endurance', 1, 1.0, 'academic')],
    ('BSC_MATH_Y2_Q5', 'B'): [('complexity_navigation', 1, 1.0, 'academic')],
    ('BSC_MATH_Y2_Q5', 'C'): [('cognitive_fatigue_response', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y2_Q5', 'D'): [('motivation_drop_pattern', 1, 1.0, 'psychological')],
    
    ('BSC_MATH_Y2_Q6', 'A'): [('axiomatic_reasoning_strength', 1, 1.0, 'academic')],
    ('BSC_MATH_Y2_Q6', 'B'): [('example_supported_abstraction', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y2_Q6', 'C'): [('definition_dependency', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y2_Q6', 'D'): [('revision_based_confidence', 1, 1.0, 'psychological')],
    
    ('BSC_MATH_Y2_Q7', 'A'): [('structural_thinking_entry', 1, 1.0, 'academic')],
    ('BSC_MATH_Y2_Q7', 'B'): [('example_scaffold_dependence', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y2_Q7', 'C'): [('formula_memory_strategy', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y2_Q7', 'D'): [('exam_oriented_revision', 1, 1.0, 'psychological')],
    
    ('BSC_MATH_Y2_Q8', 'A'): [('axiomatic_reasoning_strength', 1, 1.0, 'academic')],
    ('BSC_MATH_Y2_Q8', 'B'): [('example_supported_abstraction', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y2_Q8', 'C'): [('definition_load_pressure', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y2_Q8', 'D'): [('revision_based_confidence', 1, 1.0, 'psychological')],
    
    ('BSC_MATH_Y2_Q9', 'A'): [('logic_first_reasoning', 1, 1.0, 'academic')],
    ('BSC_MATH_Y2_Q9', 'B'): [('example_scaffold_dependence', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y2_Q9', 'C'): [('time_stress_sensitivity', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y2_Q9', 'D'): [('attention_drift', 1, 1.0, 'psychological')],
    
    ('BSC_MATH_Y2_Q10', 'A'): [('abstraction_tolerance_depth', 1, 1.0, 'academic')],
    ('BSC_MATH_Y2_Q10', 'B'): [('complexity_navigation', 1, 1.0, 'academic')],
    ('BSC_MATH_Y2_Q10', 'C'): [('cognitive_fatigue_response', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y2_Q10', 'D'): [('attention_drift', 1, 1.0, 'psychological')],
    
    # Year 2 - Academic (Q11-Q20)
    ('BSC_MATH_Y2_Q11', 'A'): [('axiomatic_reasoning_strength', 1, 1.0, 'academic')],
    ('BSC_MATH_Y2_Q11', 'B'): [('example_supported_abstraction', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y2_Q11', 'C'): [('definition_dependency', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y2_Q11', 'D'): [('revision_based_confidence', 1, 1.0, 'psychological')],
    
    ('BSC_MATH_Y2_Q12', 'A'): [('abstraction_tolerance_depth', 1, 1.0, 'academic')],
    ('BSC_MATH_Y2_Q12', 'B'): [('definition_load_pressure', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y2_Q12', 'C'): [('time_stress_sensitivity', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y2_Q12', 'D'): [('attention_drift', 1, 1.0, 'psychological')],
    
    ('BSC_MATH_Y2_Q13', 'A'): [('structural_thinking_entry', 1, 1.0, 'academic')],
    ('BSC_MATH_Y2_Q13', 'B'): [('example_supported_abstraction', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y2_Q13', 'C'): [('definition_dependency', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y2_Q13', 'D'): [('practice_driven_confidence', 1, 1.0, 'psychological')],
    
    ('BSC_MATH_Y2_Q14', 'A'): [('abstraction_tolerance_depth', 1, 1.0, 'academic')],
    ('BSC_MATH_Y2_Q14', 'B'): [('example_scaffold_dependence', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y2_Q14', 'C'): [('definition_dependency', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y2_Q14', 'D'): [('procedural_computation_focus', 1, 1.0, 'psychological')],
    
    ('BSC_MATH_Y2_Q15', 'A'): [('conceptual_derivation_focus', 1, 1.0, 'academic')],
    ('BSC_MATH_Y2_Q15', 'B'): [('procedural_computation_focus', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y2_Q15', 'C'): [('formula_memory_strategy', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y2_Q15', 'D'): [('practice_driven_confidence', 1, 1.0, 'psychological')],
    
    ('BSC_MATH_Y2_Q16', 'A'): [('stepwise_proof_processing', 1, 1.0, 'academic')],
    ('BSC_MATH_Y2_Q16', 'B'): [('example_scaffold_dependence', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y2_Q16', 'C'): [('method_recall_dependence', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y2_Q16', 'D'): [('practice_driven_confidence', 1, 1.0, 'psychological')],
    
    ('BSC_MATH_Y2_Q17', 'A'): [('axiomatic_reasoning_strength', 1, 1.0, 'academic')],
    ('BSC_MATH_Y2_Q17', 'B'): [('example_supported_abstraction', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y2_Q17', 'C'): [('definition_dependency', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y2_Q17', 'D'): [('procedural_computation_focus', 1, 1.0, 'psychological')],
    
    ('BSC_MATH_Y2_Q18', 'A'): [('conceptual_derivation_focus', 1, 1.0, 'academic')],
    ('BSC_MATH_Y2_Q18', 'B'): [('procedural_computation_focus', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y2_Q18', 'C'): [('formula_memory_strategy', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y2_Q18', 'D'): [('exam_oriented_revision', 1, 1.0, 'psychological')],
    
    ('BSC_MATH_Y2_Q19', 'A'): [('conceptual_derivation_focus', 1, 1.0, 'academic')],
    ('BSC_MATH_Y2_Q19', 'B'): [('procedural_computation_focus', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y2_Q19', 'C'): [('method_recall_dependence', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y2_Q19', 'D'): [('practice_driven_confidence', 1, 1.0, 'psychological')],
    
    ('BSC_MATH_Y2_Q20', 'A'): [('structural_thinking_entry', 1, 1.0, 'academic'), ('stepwise_proof_processing', 1, 1.0, 'academic')],
    ('BSC_MATH_Y2_Q20', 'B'): [('example_scaffold_dependence', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y2_Q20', 'C'): [('formula_memory_strategy', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y2_Q20', 'D'): [('exam_oriented_revision', 1, 1.0, 'psychological')],
    
    # Year 3 - Cognitive & Psychological (Q1-Q10)
    ('BSC_MATH_Y3_Q1', 'A'): [('mathematical_synthesis_orientation', 1, 1.0, 'academic')],
    ('BSC_MATH_Y3_Q1', 'B'): [('single_domain_preference', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y3_Q1', 'C'): [('integration_overwhelm', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y3_Q1', 'D'): [('synthesis_avoidance', 1, 1.0, 'psychological')],
    
    ('BSC_MATH_Y3_Q2', 'A'): [('advanced_abstraction_endurance', 1, 1.0, 'academic')],
    ('BSC_MATH_Y3_Q2', 'B'): [('definition_management_load', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y3_Q2', 'C'): [('attention_fatigue', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y3_Q2', 'D'): [('final_year_burnout_signal', 1, 1.0, 'psychological')],
    
    ('BSC_MATH_Y3_Q3', 'A'): [('mathematical_synthesis_orientation', 1, 1.0, 'academic')],
    ('BSC_MATH_Y3_Q3', 'B'): [('stepwise_proof_processing', 1, 1.0, 'academic')],
    ('BSC_MATH_Y3_Q3', 'C'): [('integration_overwhelm', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y3_Q3', 'D'): [('attention_fatigue', 1, 1.0, 'psychological')],
    
    ('BSC_MATH_Y3_Q4', 'A'): [('proof_endurance', 1, 1.0, 'academic')],
    ('BSC_MATH_Y3_Q4', 'B'): [('complexity_navigation', 1, 1.0, 'academic')],
    ('BSC_MATH_Y3_Q4', 'C'): [('attention_fatigue', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y3_Q4', 'D'): [('final_year_burnout_signal', 1, 1.0, 'psychological')],
    
    ('BSC_MATH_Y3_Q5', 'A'): [('mathematical_synthesis_orientation', 1, 1.0, 'academic')],
    ('BSC_MATH_Y3_Q5', 'B'): [('proof_endurance', 1, 1.0, 'academic')],
    ('BSC_MATH_Y3_Q5', 'C'): [('cognitive_fatigue_response', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y3_Q5', 'D'): [('integration_overwhelm', 1, 1.0, 'psychological')],
    
    ('BSC_MATH_Y3_Q6', 'A'): [('mathematical_synthesis_orientation', 1, 1.0, 'academic')],
    ('BSC_MATH_Y3_Q6', 'B'): [('complexity_navigation', 1, 1.0, 'academic')],
    ('BSC_MATH_Y3_Q6', 'C'): [('integration_overwhelm', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y3_Q6', 'D'): [('synthesis_avoidance', 1, 1.0, 'psychological')],
    
    ('BSC_MATH_Y3_Q7', 'A'): [('advanced_abstraction_endurance', 1, 1.0, 'academic')],
    ('BSC_MATH_Y3_Q7', 'B'): [('proof_endurance', 1, 1.0, 'academic')],
    ('BSC_MATH_Y3_Q7', 'C'): [('attention_fatigue', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y3_Q7', 'D'): [('cognitive_fatigue_response', 1, 1.0, 'psychological')],
    
    ('BSC_MATH_Y3_Q8', 'A'): [('axiomatic_reasoning_strength', 1, 1.0, 'academic')],
    ('BSC_MATH_Y3_Q8', 'B'): [('example_supported_abstraction', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y3_Q8', 'C'): [('definition_management_load', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y3_Q8', 'D'): [('definition_load_pressure', 1, 1.0, 'psychological')],
    
    ('BSC_MATH_Y3_Q9', 'A'): [('mathematical_synthesis_orientation', 1, 1.0, 'academic')],
    ('BSC_MATH_Y3_Q9', 'B'): [('practice_driven_confidence', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y3_Q9', 'C'): [('proof_self_doubt', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y3_Q9', 'D'): [('delayed_engagement', 1, 1.0, 'psychological')],
    
    ('BSC_MATH_Y3_Q10', 'A'): [('mathematical_synthesis_orientation', 1, 1.0, 'academic')],
    ('BSC_MATH_Y3_Q10', 'B'): [('proof_endurance', 1, 1.0, 'academic')],
    ('BSC_MATH_Y3_Q10', 'C'): [('cognitive_fatigue_response', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y3_Q10', 'D'): [('integration_overwhelm', 1, 1.0, 'psychological')],
    
    # Year 3 - Academic (Q11-Q20)
    ('BSC_MATH_Y3_Q11', 'A'): [('advanced_abstraction_endurance', 1, 1.0, 'academic')],
    ('BSC_MATH_Y3_Q11', 'B'): [('definition_management_load', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y3_Q11', 'C'): [('attention_fatigue', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y3_Q11', 'D'): [('final_year_burnout_signal', 1, 1.0, 'psychological')],
    
    ('BSC_MATH_Y3_Q12', 'A'): [('mathematical_synthesis_orientation', 1, 1.0, 'academic')],
    ('BSC_MATH_Y3_Q12', 'B'): [('single_domain_preference', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y3_Q12', 'C'): [('integration_overwhelm', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y3_Q12', 'D'): [('synthesis_avoidance', 1, 1.0, 'psychological')],
    
    ('BSC_MATH_Y3_Q13', 'A'): [('mathematical_synthesis_orientation', 1, 1.0, 'academic')],
    ('BSC_MATH_Y3_Q13', 'B'): [('procedural_computation_focus', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y3_Q13', 'C'): [('proof_self_doubt', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y3_Q13', 'D'): [('synthesis_avoidance', 1, 1.0, 'psychological')],
    
    ('BSC_MATH_Y3_Q14', 'A'): [('conceptual_derivation_focus', 1, 1.0, 'academic')],
    ('BSC_MATH_Y3_Q14', 'B'): [('procedural_computation_focus', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y3_Q14', 'C'): [('method_recall_dependence', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y3_Q14', 'D'): [('integration_overwhelm', 1, 1.0, 'psychological')],
    
    ('BSC_MATH_Y3_Q15', 'A'): [('stepwise_proof_processing', 1, 1.0, 'academic'), ('mathematical_synthesis_orientation', 1, 1.0, 'academic')],
    ('BSC_MATH_Y3_Q15', 'B'): [('example_scaffold_dependence', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y3_Q15', 'C'): [('method_recall_dependence', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y3_Q15', 'D'): [('practice_driven_confidence', 1, 1.0, 'psychological')],
    
    ('BSC_MATH_Y3_Q16', 'A'): [('mathematical_synthesis_orientation', 1, 1.0, 'academic')],
    ('BSC_MATH_Y3_Q16', 'B'): [('stepwise_proof_processing', 1, 1.0, 'academic')],
    ('BSC_MATH_Y3_Q16', 'C'): [('integration_overwhelm', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y3_Q16', 'D'): [('attention_fatigue', 1, 1.0, 'psychological')],
    
    ('BSC_MATH_Y3_Q17', 'A'): [('mathematical_synthesis_orientation', 1, 1.0, 'academic')],
    ('BSC_MATH_Y3_Q17', 'B'): [('complexity_navigation', 1, 1.0, 'academic')],
    ('BSC_MATH_Y3_Q17', 'C'): [('integration_overwhelm', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y3_Q17', 'D'): [('single_domain_preference', 1, 1.0, 'psychological')],
    
    ('BSC_MATH_Y3_Q18', 'A'): [('mathematical_synthesis_orientation', 1, 1.0, 'academic')],
    ('BSC_MATH_Y3_Q18', 'B'): [('example_supported_abstraction', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y3_Q18', 'C'): [('integration_overwhelm', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y3_Q18', 'D'): [('synthesis_avoidance', 1, 1.0, 'psychological')],
    
    ('BSC_MATH_Y3_Q19', 'A'): [('proof_endurance', 1, 1.0, 'academic')],
    ('BSC_MATH_Y3_Q19', 'B'): [('complexity_navigation', 1, 1.0, 'academic')],
    ('BSC_MATH_Y3_Q19', 'C'): [('time_stress_sensitivity', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y3_Q19', 'D'): [('final_year_burnout_signal', 1, 1.0, 'psychological')],
    
    ('BSC_MATH_Y3_Q20', 'A'): [('advanced_abstraction_endurance', 1, 1.0, 'academic'), ('proof_endurance', 1, 1.0, 'academic')],
    ('BSC_MATH_Y3_Q20', 'B'): [('abstraction_tolerance_depth', 1, 1.0, 'academic')],
    ('BSC_MATH_Y3_Q20', 'C'): [('exam_oriented_revision', 1, 1.0, 'psychological')],
    ('BSC_MATH_Y3_Q20', 'D'): [('final_year_burnout_signal', 1, 1.0, 'psychological')],
}

def generate_sql():
    """Generate SQL migration file for signal mappings"""
    sql_lines = [
        "-- =====================================================",
        "-- MIGRATION 074: Map B.Sc. Mathematics All Options to Signals",
        "-- Maps all 240 options (20 questions × 3 years × 4 options) to signals",
        "-- =====================================================",
        "--",
        "-- This migration inserts option-to-signal mappings for:",
        "-- - Year 1: 80 options (Q1-Q20, 4 options each)",
        "-- - Year 2: 80 options (Q1-Q20, 4 options each)",
        "-- - Year 3: 80 options (Q1-Q20, 4 options each)",
        "--",
        "-- Total: 240 option-to-signal mappings",
        "-- Idempotent and safe to re-run",
        "-- =====================================================",
        "",
        "-- =====================================================",
        "-- STEP 1: DELETE EXISTING MAPPINGS (if any)",
        "-- =====================================================",
        "",
        "DELETE FROM option_signal_map WHERE option_id LIKE 'BSC_MATH_Y%';",
        "",
        "-- =====================================================",
        "-- STEP 2: INSERT ALL OPTION-TO-SIGNAL MAPPINGS",
        "-- =====================================================",
        ""
    ]
    
    # Group by year for better organization
    for year in [1, 2, 3]:
        sql_lines.append(f"-- Year {year} Mappings")
        sql_lines.append("")
        
        for (q_prefix, option_letter), signal_list in sorted(mappings.items()):
            if f'_Y{year}_' in q_prefix:
                option_id = f"{q_prefix}_{option_letter}"
                for signal_name, delta, weight, domain in signal_list:
                    # Map domain to signal_definitions lookup
                    domain_filter = f"domain = '{domain}'" if domain in ['academic', 'psychological'] else "domain IS NULL"
                    
                    sql_lines.append(
                        f"INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)\n"
                        f"SELECT '{option_id}', id, {delta}, {weight}, 1 FROM signal_definitions "
                        f"WHERE signal_name = '{signal_name}' AND {domain_filter}\n"
                        f"ON CONFLICT (option_id, signal_id, version) DO NOTHING;"
                    )
                    sql_lines.append("")
    
    return "\n".join(sql_lines)

if __name__ == "__main__":
    sql_content = generate_sql()
    with open("mentark-analytics-app/database/migrations/074_map_bsc_math_all_options_to_signals.sql", "w", encoding="utf-8") as f:
        f.write(sql_content)
    print("✅ Generated 074_map_bsc_math_all_options_to_signals.sql")

