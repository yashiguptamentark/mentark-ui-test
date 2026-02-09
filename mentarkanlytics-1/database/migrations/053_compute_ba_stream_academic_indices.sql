-- =====================================================
-- MIGRATION 053: Compute BA Stream-Specific Academic Indices
-- Creates function to compute stream-specific academic indices for BA streams
-- =====================================================
-- 
-- This migration creates a function to compute BA stream-specific academic indices
-- based on the module definitions for Political Science, Sociology, and Psychology.
--
-- IMPORTANT:
-- - This function computes indices using stream-specific signal combinations
-- - Indices are stored with stream-specific names in user_academic_indices
-- - For BA streams, we compute 5 stream-specific modules instead of generic indices
-- =====================================================

-- =====================================================
-- FUNCTION: compute_ba_stream_academic_indices
-- =====================================================
-- Purpose: Compute BA stream-specific academic indices from normalized signals
-- Input: user_id (UUID), stream ('political_science' | 'sociology' | 'psychology')
-- Output: JSON with success, count, timestamp, user_id
-- 
-- Algorithm:
-- 1. Read normalized academic and psychological signal scores
-- 2. For each BA stream module, compute weighted average of constituent signals
-- 3. Invert negative signals where specified (e.g., pressure_sensitivity, engagement_drop)
-- 4. Clamp results to [0.0, 1.0]
-- 5. UPSERT into user_academic_indices with stream-specific index names
-- =====================================================

CREATE OR REPLACE FUNCTION compute_ba_stream_academic_indices(
  p_user_id UUID,
  p_stream TEXT -- 'political_science', 'sociology', or 'psychology'
)
RETURNS JSON
LANGUAGE plpgsql
AS $$
DECLARE
  v_index_count INTEGER := 0;
  v_result JSON;
  v_stream_valid BOOLEAN := FALSE;
BEGIN
  -- Validate stream
  IF p_stream NOT IN ('political_science', 'sociology', 'psychology') THEN
    RETURN json_build_object(
      'success', FALSE,
      'error', 'Invalid stream. Must be one of: political_science, sociology, psychology',
      'timestamp', NOW(),
      'user_id', p_user_id
    );
  END IF;
  
  v_stream_valid := TRUE;

  -- Compute BA stream-specific indices using CTEs
  WITH all_signals AS (
    -- Get all normalized signal scores (both academic and psychological domains)
    SELECT 
      sd.signal_name,
      sd.domain,
      uss.normalized_score
    FROM user_signal_scores uss
    INNER JOIN signal_definitions sd ON uss.signal_id = sd.id
    WHERE uss.user_id = p_user_id
      AND uss.version = 1
      AND sd.deprecated = FALSE
      AND sd.domain IN ('academic', 'psychological')
  ),
  
  -- BA POLITICAL SCIENCE MODULES
  pol_module_1 AS (
    SELECT 
      'ba_pol_conceptual_ideological_clarity' AS index_name,
      GREATEST(0.0, LEAST(1.0, 
        (COALESCE((SELECT normalized_score FROM all_signals WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'), 0) * 0.3) +
        (COALESCE((SELECT normalized_score FROM all_signals WHERE signal_name = 'abstraction_tolerance' AND domain = 'academic'), 0) * 0.3) +
        (COALESCE((SELECT normalized_score FROM all_signals WHERE signal_name = 'comparative_reasoning_strength' AND domain = 'academic'), 0) * 0.2) +
        (COALESCE((SELECT normalized_score FROM all_signals WHERE signal_name = 'conceptual_integration' AND domain = 'academic'), 0) * 0.2)
      )) AS index_score
  ),
  pol_module_2 AS (
    SELECT 
      'ba_pol_institutional_systemic_reasoning' AS index_name,
      GREATEST(0.0, LEAST(1.0,
        (COALESCE((SELECT normalized_score FROM all_signals WHERE signal_name = 'institutional_reasoning' AND domain = 'academic'), 0) * 0.4) +
        (COALESCE((SELECT normalized_score FROM all_signals WHERE signal_name = 'constitutional_application' AND domain = 'academic'), 0) * 0.35) +
        (COALESCE((SELECT normalized_score FROM all_signals WHERE signal_name = 'theory_to_event_translation' AND domain = 'academic'), 0) * 0.25)
      )) AS index_score
  ),
  pol_module_3 AS (
    SELECT 
      'ba_pol_analytical_comparative_thinking' AS index_name,
      GREATEST(0.0, LEAST(1.0,
        (COALESCE((SELECT normalized_score FROM all_signals WHERE signal_name = 'comparative_reasoning_strength' AND domain = 'academic'), 0) * 0.4) +
        (COALESCE((SELECT normalized_score FROM all_signals WHERE signal_name = 'policy_reasoning_depth' AND domain = 'academic'), 0) * 0.35) +
        (COALESCE((SELECT normalized_score FROM all_signals WHERE signal_name = 'high_order_reasoning' AND domain = 'psychological'), 0) * 0.25)
      )) AS index_score
  ),
  pol_module_4 AS (
    SELECT 
      'ba_pol_academic_endurance_cognitive_load' AS index_name,
      GREATEST(0.0, LEAST(1.0,
        (COALESCE((SELECT normalized_score FROM all_signals WHERE signal_name = 'intellectual_endurance' AND domain = 'academic'), 0) * 0.4) +
        (COALESCE((SELECT normalized_score FROM all_signals WHERE signal_name = 'effort_sustainability' AND domain = 'psychological'), 0) * 0.35) +
        (COALESCE((SELECT (1.0 - normalized_score) FROM all_signals WHERE signal_name = 'pressure_sensitivity' AND domain = 'psychological'), 0) * 0.25) -- Inverted
      )) AS index_score
  ),
  pol_module_5 AS (
    SELECT 
      'ba_pol_decision_direction_readiness' AS index_name,
      GREATEST(0.0, LEAST(1.0,
        (COALESCE((SELECT normalized_score FROM all_signals WHERE signal_name = 'decision_containment' AND domain = 'Decision / Risk'), 0) * 0.4) +
        (COALESCE((SELECT normalized_score FROM all_signals WHERE signal_name = 'identity_clarity' AND domain = 'psychological'), 0) * 0.3) +
        (COALESCE((SELECT normalized_score FROM all_signals WHERE signal_name = 'transition_readiness' AND domain = 'Decision / Risk'), 0) * 0.3)
      )) AS index_score
  ),
  
  -- BA SOCIOLOGY MODULES
  soc_module_1 AS (
    SELECT 
      'ba_soc_sociological_conceptual_readiness' AS index_name,
      GREATEST(0.0, LEAST(1.0,
        (COALESCE((SELECT normalized_score FROM all_signals WHERE signal_name = 'conceptual_integration' AND domain = 'academic'), 0) * 0.4) +
        (COALESCE((SELECT normalized_score FROM all_signals WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'), 0) * 0.35) +
        (COALESCE((SELECT normalized_score FROM all_signals WHERE signal_name = 'abstraction_tolerance' AND domain = 'academic'), 0) * 0.25)
      )) AS index_score
  ),
  soc_module_2 AS (
    SELECT 
      'ba_soc_theory_lived_reality_bridging' AS index_name,
      GREATEST(0.0, LEAST(1.0,
        (COALESCE((SELECT normalized_score FROM all_signals WHERE signal_name = 'academic_practical_application' AND domain = 'academic'), 0) * 0.4) +
        (COALESCE((SELECT normalized_score FROM all_signals WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'), 0) * 0.35) +
        (COALESCE((SELECT (1.0 - normalized_score) FROM all_signals WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'), 0) * 0.25) -- Inverted
      )) AS index_score
  ),
  soc_module_3 AS (
    SELECT 
      'ba_soc_interpretive_analytical_thinking' AS index_name,
      GREATEST(0.0, LEAST(1.0,
        (COALESCE((SELECT normalized_score FROM all_signals WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'), 0) * 0.4) +
        (COALESCE((SELECT normalized_score FROM all_signals WHERE signal_name = 'comparative_reasoning_strength' AND domain = 'academic'), 0) * 0.35) +
        (COALESCE((SELECT normalized_score FROM all_signals WHERE signal_name = 'academic_practical_application' AND domain = 'academic'), 0) * 0.25)
      )) AS index_score
  ),
  soc_module_4 AS (
    SELECT 
      'ba_soc_learning_consistency_stability' AS index_name,
      GREATEST(0.0, LEAST(1.0,
        (COALESCE((SELECT normalized_score FROM all_signals WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'), 0) * 0.4) +
        (COALESCE((SELECT normalized_score FROM all_signals WHERE signal_name = 'effort_sustainability' AND domain = 'psychological'), 0) * 0.35) +
        (COALESCE((SELECT normalized_score FROM all_signals WHERE signal_name = 'emotional_recovery' AND domain = 'psychological'), 0) * 0.25)
      )) AS index_score
  ),
  soc_module_5 AS (
    SELECT 
      'ba_soc_identity_meaning_alignment' AS index_name,
      GREATEST(0.0, LEAST(1.0,
        (COALESCE((SELECT normalized_score FROM all_signals WHERE signal_name = 'identity_clarity' AND domain = 'psychological'), 0) * 0.4) +
        (COALESCE((SELECT normalized_score FROM all_signals WHERE signal_name = 'motivation_driver' AND domain = 'psychological'), 0) * 0.35) +
        (COALESCE((SELECT (1.0 - normalized_score) FROM all_signals WHERE signal_name = 'engagement_drop' AND domain = 'psychological'), 0) * 0.25) -- Inverted
      )) AS index_score
  ),
  
  -- BA PSYCHOLOGY MODULES
  psy_module_1 AS (
    SELECT 
      'ba_psy_conceptual_theoretical_reliability' AS index_name,
      GREATEST(0.0, LEAST(1.0,
        (COALESCE((SELECT normalized_score FROM all_signals WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'), 0) * 0.65) +
        (COALESCE((SELECT normalized_score FROM all_signals WHERE signal_name = 'abstraction_tolerance' AND domain = 'academic'), 0) * 0.35)
      )) AS index_score
  ),
  psy_module_2 AS (
    SELECT 
      'ba_psy_case_application_fidelity' AS index_name,
      GREATEST(0.0, LEAST(1.0,
        (COALESCE((SELECT normalized_score FROM all_signals WHERE signal_name = 'academic_practical_application' AND domain = 'academic'), 0) * 0.7) +
        (COALESCE((SELECT normalized_score FROM all_signals WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'), 0) * 0.3)
      )) AS index_score
  ),
  psy_module_3 AS (
    SELECT 
      'ba_psy_methodological_research_confidence' AS index_name,
      GREATEST(0.0, LEAST(1.0,
        (COALESCE((SELECT normalized_score FROM all_signals WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'), 0) * 0.4) +
        (COALESCE((SELECT normalized_score FROM all_signals WHERE signal_name = 'academic_problem_decomposition' AND domain = 'academic'), 0) * 0.35) +
        (COALESCE((SELECT normalized_score FROM all_signals WHERE signal_name = 'academic_feedback_utilization' AND domain = 'academic'), 0) * 0.25)
      )) AS index_score
  ),
  psy_module_4 AS (
    SELECT 
      'ba_psy_emotional_load_stress_regulation' AS index_name,
      GREATEST(0.0, LEAST(1.0,
        (COALESCE((SELECT normalized_score FROM all_signals WHERE signal_name = 'emotional_recovery' AND domain = 'psychological'), 0) * 0.4) +
        (COALESCE((SELECT (1.0 - normalized_score) FROM all_signals WHERE signal_name = 'pressure_sensitivity' AND domain = 'psychological'), 0) * 0.35) + -- Inverted
        (COALESCE((SELECT normalized_score FROM all_signals WHERE signal_name = 'stress_response_pattern' AND domain = 'psychological'), 0) * 0.25)
      )) AS index_score
  ),
  psy_module_5 AS (
    SELECT 
      'ba_psy_professional_identity_transition' AS index_name,
      GREATEST(0.0, LEAST(1.0,
        (COALESCE((SELECT normalized_score FROM all_signals WHERE signal_name = 'identity_clarity' AND domain = 'psychological'), 0) * 0.4) +
        (COALESCE((SELECT normalized_score FROM all_signals WHERE signal_name = 'decision_containment' AND domain = 'Decision / Risk'), 0) * 0.35) +
        (COALESCE((SELECT normalized_score FROM all_signals WHERE signal_name = 'transition_readiness' AND domain = 'Decision / Risk'), 0) * 0.25)
      )) AS index_score
  ),
  
  -- Select modules based on stream
  stream_indices AS (
    SELECT index_name, index_score FROM pol_module_1 WHERE p_stream = 'political_science'
    UNION ALL SELECT index_name, index_score FROM pol_module_2 WHERE p_stream = 'political_science'
    UNION ALL SELECT index_name, index_score FROM pol_module_3 WHERE p_stream = 'political_science'
    UNION ALL SELECT index_name, index_score FROM pol_module_4 WHERE p_stream = 'political_science'
    UNION ALL SELECT index_name, index_score FROM pol_module_5 WHERE p_stream = 'political_science'
    UNION ALL SELECT index_name, index_score FROM soc_module_1 WHERE p_stream = 'sociology'
    UNION ALL SELECT index_name, index_score FROM soc_module_2 WHERE p_stream = 'sociology'
    UNION ALL SELECT index_name, index_score FROM soc_module_3 WHERE p_stream = 'sociology'
    UNION ALL SELECT index_name, index_score FROM soc_module_4 WHERE p_stream = 'sociology'
    UNION ALL SELECT index_name, index_score FROM soc_module_5 WHERE p_stream = 'sociology'
    UNION ALL SELECT index_name, index_score FROM psy_module_1 WHERE p_stream = 'psychology'
    UNION ALL SELECT index_name, index_score FROM psy_module_2 WHERE p_stream = 'psychology'
    UNION ALL SELECT index_name, index_score FROM psy_module_3 WHERE p_stream = 'psychology'
    UNION ALL SELECT index_name, index_score FROM psy_module_4 WHERE p_stream = 'psychology'
    UNION ALL SELECT index_name, index_score FROM psy_module_5 WHERE p_stream = 'psychology'
  )
  
  -- UPSERT into user_academic_indices
  INSERT INTO user_academic_indices (
    user_id,
    index_name,
    score,
    version,
    last_updated,
    created_at
  )
  SELECT 
    p_user_id,
    si.index_name,
    si.index_score,
    1 AS version,
    NOW() AS last_updated,
    COALESCE(
      (SELECT created_at FROM user_academic_indices 
       WHERE user_id = p_user_id AND index_name = si.index_name AND version = 1),
      NOW()
    ) AS created_at
  FROM stream_indices si
  WHERE si.index_score IS NOT NULL
  ON CONFLICT (user_id, index_name, version)
  DO UPDATE SET
    score = EXCLUDED.score,
    last_updated = NOW();

  -- Get count of indices computed
  SELECT COUNT(*) INTO v_index_count
  FROM user_academic_indices
  WHERE user_id = p_user_id
    AND version = 1
    AND index_name LIKE CASE p_stream
      WHEN 'political_science' THEN 'ba_pol_%'
      WHEN 'sociology' THEN 'ba_soc_%'
      WHEN 'psychology' THEN 'ba_psy_%'
      ELSE 'ba_%'
    END;

  -- Return result as JSON
  v_result := json_build_object(
    'success', TRUE,
    'count', v_index_count,
    'timestamp', NOW(),
    'user_id', p_user_id,
    'stream', p_stream
  );

  RETURN v_result;

EXCEPTION
  WHEN OTHERS THEN
    -- Return error information
    RETURN json_build_object(
      'success', FALSE,
      'error', SQLERRM,
      'timestamp', NOW(),
      'user_id', p_user_id,
      'stream', p_stream
    );
END;
$$;

-- =====================================================
-- VERIFICATION QUERIES
-- =====================================================
-- Run these after migration to verify:
--
-- Test the function with a sample user and stream:
-- SELECT compute_ba_stream_academic_indices('USER_UUID_HERE', 'political_science');
--
-- Verify all 5 indices are computed for Political Science:
-- SELECT 
--   index_name,
--   score,
--   last_updated
-- FROM user_academic_indices
-- WHERE user_id = 'USER_UUID_HERE'
--   AND version = 1
--   AND index_name LIKE 'ba_pol_%'
-- ORDER BY index_name;
-- -- Expected: 5 rows
--
-- Verify for Sociology:
-- SELECT 
--   index_name,
--   score,
--   last_updated
-- FROM user_academic_indices
-- WHERE user_id = 'USER_UUID_HERE'
--   AND version = 1
--   AND index_name LIKE 'ba_soc_%'
-- ORDER BY index_name;
-- -- Expected: 5 rows
--
-- Verify for Psychology:
-- SELECT 
--   index_name,
--   score,
--   last_updated
-- FROM user_academic_indices
-- WHERE user_id = 'USER_UUID_HERE'
--   AND version = 1
--   AND index_name LIKE 'ba_psy_%'
-- ORDER BY index_name;
-- -- Expected: 5 rows
-- =====================================================

COMMENT ON FUNCTION compute_ba_stream_academic_indices(UUID, TEXT) IS 
'Computes BA stream-specific academic indices from normalized signal scores. Creates 5 stream-specific modules for Political Science, Sociology, or Psychology.';

