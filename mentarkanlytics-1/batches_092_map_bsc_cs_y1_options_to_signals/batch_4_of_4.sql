INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q40_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_self_doubt_activation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q40_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_learning_from_peers'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q40_D', id, 0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_confidence_stability'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q40_D', id, -0.5, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_peer_comparison_impact'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
