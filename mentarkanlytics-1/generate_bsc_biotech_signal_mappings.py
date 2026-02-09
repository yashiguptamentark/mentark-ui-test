#!/usr/bin/env python3
"""
Generate B.Sc. Biotechnology Signal Mappings SQL
Creates INSERT statements for all 564 option-to-signal mappings (188 per year × 3 years)
"""

# Signal mapping patterns
# Psychological Q1-Q20: Same pattern as BA Political Science
# Academic Q21-Q40: Year-specific signals
# Financial Q41-Q45: Same pattern as BA Political Science
# Interests Q46-Q47: Same pattern as BA Political Science

def generate_mappings():
    sql = """-- =====================================================
-- MIGRATION 069: Map B.Sc. Biotechnology Options to Signals
-- Maps all B.Sc. Biotechnology options (47 questions × 3 years = 141 questions, 564 options)
-- to signals based on user specification
-- =====================================================
-- 
-- This migration maps B.Sc. Biotechnology options to signals following the pattern:
-- Psychological Q1-Q20:
--   Option A (integrative/reflective): +cognitive_structure_preference, +decision_containment, +ambiguity_tolerance
--   Option B (cautious/applied): +cognitive_exploratory_bias, +ambiguity_tolerance
--   Option C (overwhelmed/anxious): +stress_response_pattern, +pressure_sensitivity, -academic_subject_persistence
--   Option D (avoidant/delayed): +engagement_drop, -ambiguity_tolerance, -effort_sustainability
--
-- Academic Q21-Q40:
--   Year 1: Uses lab_literacy_entry, biological_process_entry
--   Year 2: Uses systems_thinking_entry, experimental_reasoning
--   Year 3: Uses research_reasoning_readiness, biological_synthesis_capability
--   Option A: +conceptual_integration, +theory_application_ability, +comparative_reasoning
--   Option B: +learning_stability, +procedural_following
--   Option C: -abstraction_tolerance, -conceptual_integration (hidden)
--   Option D: +avoidance_pattern, -intellectual_endurance (hidden)
--
-- IMPORTANT:
-- - Delta = +1 (positive signal), -1 (negative signal)
-- - Weight = 1.0 (standard weight)
-- - Version = 1
-- =====================================================

"""
    
    # Years 1, 2, 3
    for year in [1, 2, 3]:
        # Q1-Q20: Psychological questions
        for q in range(1, 21):
            option_prefix = f'BSC_BIO_Y{year}_Q{q}'
            
            # Option A: +cognitive_structure_preference, +decision_containment, +ambiguity_tolerance
            sql += f"""INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT '{option_prefix}_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_structure_preference' AND domain = 'Cognitive'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT '{option_prefix}_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_containment' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT '{option_prefix}_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'ambiguity_tolerance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

"""
            
            # Option B: +cognitive_exploratory_bias, +ambiguity_tolerance
            sql += f"""INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT '{option_prefix}_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_exploratory_bias' AND domain = 'Cognitive'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT '{option_prefix}_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'ambiguity_tolerance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

"""
            
            # Option C: +stress_response_pattern, +pressure_sensitivity, -academic_subject_persistence
            sql += f"""INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT '{option_prefix}_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response_pattern' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT '{option_prefix}_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'pressure_sensitivity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT '{option_prefix}_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

"""
            
            # Option D: +engagement_drop, -ambiguity_tolerance, -effort_sustainability
            sql += f"""INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT '{option_prefix}_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'engagement_drop' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT '{option_prefix}_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'ambiguity_tolerance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT '{option_prefix}_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'effort_sustainability' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

"""
        
        # Q21-Q40: Academic questions (year-specific signals)
        year_signals = {
            1: ['lab_literacy_entry', 'biological_process_entry'],
            2: ['systems_thinking_entry', 'experimental_reasoning'],
            3: ['research_reasoning_readiness', 'biological_synthesis_capability']
        }
        
        for q in range(21, 41):
            option_prefix = f'BSC_BIO_Y{year}_Q{q}'
            
            # Option A: +conceptual_integration, +theory_application_ability, +year-specific signals
            sql += f"""INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT '{option_prefix}_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'conceptual_integration' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT '{option_prefix}_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'theory_to_event_translation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT '{option_prefix}_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'comparative_reasoning_strength' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
"""
            for sig in year_signals[year]:
                sql += f"""INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT '{option_prefix}_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = '{sig}' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
"""
            
            # Option B: +learning_stability, +procedural_following
            sql += f"""INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT '{option_prefix}_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT '{option_prefix}_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'procedural_following' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

"""
            
            # Option C: -abstraction_tolerance, -conceptual_integration (hidden)
            sql += f"""INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT '{option_prefix}_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'abstraction_tolerance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT '{option_prefix}_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'conceptual_integration' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

"""
            
            # Option D: +avoidance_pattern, -intellectual_endurance (hidden)
            sql += f"""INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT '{option_prefix}_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'engagement_drop' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT '{option_prefix}_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'intellectual_endurance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

"""
        
        # Q41-Q45: Financial/Social/Cultural (same pattern as BA Political Science)
        for q in range(41, 46):
            option_prefix = f'BSC_BIO_Y{year}_Q{q}'
            
            # Option A/B: -financial_pressure_load or +social_support_stability
            # Option C/D: +financial_pressure_load or -social_support_stability
            sql += f"""INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT '{option_prefix}_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'financial_pressure_load' AND domain = 'Financial / Social / Cultural'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT '{option_prefix}_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'financial_pressure_load' AND domain = 'Financial / Social / Cultural'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT '{option_prefix}_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'financial_pressure_load' AND domain = 'Financial / Social / Cultural'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT '{option_prefix}_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'financial_pressure_load' AND domain = 'Financial / Social / Cultural'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

"""
        
        # Q46-Q47: Interests & Hobbies (same pattern as BA Political Science)
        for q in range(46, 48):
            option_prefix = f'BSC_BIO_Y{year}_Q{q}'
            
            # Option A: +curiosity_orientation
            # Option B: +intrinsic_engagement
            # Option C: +energy_recovery_source
            # Option D: -effort_sustainability or +avoidance_pattern
            sql += f"""INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT '{option_prefix}_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'curiosity_orientation' AND domain = 'Interests & Hobbies'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT '{option_prefix}_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'intrinsic_engagement' AND domain = 'Interests & Hobbies'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT '{option_prefix}_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'energy_recovery_source' AND domain = 'Interests & Hobbies'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT '{option_prefix}_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'effort_sustainability' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

"""
    
    return sql

if __name__ == '__main__':
    sql = generate_mappings()
    with open('mentark-analytics-app/database/migrations/069_map_bsc_biotech_all_options_to_signals.sql', 'w', encoding='utf-8') as f:
        f.write(sql)
    print("Generated 069_map_bsc_biotech_all_options_to_signals.sql")

