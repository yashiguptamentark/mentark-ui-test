/**
 * ORCHESTRATION LAYER TYPES
 */

export type AIRole = 'explanation' | 'analysis' | 'research' | 'narrative' | 'coach';

export interface AIGatewayRequest {
  role: AIRole;
  prompt: string;
  model_preference?: 'openai' | 'gemini' | 'perplexity';
  constraints?: {
    forbidden_patterns?: string[];
    required_tone?: string;
  };
}

export interface AIGatewayResponse {
  success: boolean;
  content?: string;
  error?: string;
  model_used?: string;
  original_model?: string; // Original requested model from user's plan (before mapping)
  validation_passed?: boolean;
  // Token usage for cost calculation
  token_usage?: {
    input_tokens: number;
    output_tokens: number;
  };
  // Fallback tracking (CRITICAL: never return success: true when fallback is used)
  fallback_used?: boolean;
  generated_at?: string;
}

export interface CognitiveMap {
  version: string;
  signals: Record<string, number>;
  indices?: Record<string, number>;
  metadata: {
    generated_at: string;
    source: string;
    user_id?: string;
  };
}

export interface SignalMetadata {
  signal_stability_index?: number;
  response_consistency_score?: number;
  confidence_level?: 'low' | 'medium' | 'high';
}

export interface ExecutionStep {
  step_id: string;
  module: ExecutionModule;
  order?: number;
  timeout_ms?: number;
  dependencies?: string[];
  // Planner metadata (optional)
  required_inputs?: string[];
  depth_limit?: number;
  allowed_ai_roles?: Array<'explanation' | 'summarization' | 'tone_adjustment'>;
}

export type ExecutionModule =
  | 'input_validation'
  | 'policy_evaluation'
  | 'db_signal_aggregation'
  | 'db_academic_aggregation'
  | 'db_signal_indices'
  | 'db_index_computation'
  | 'db_academic_indices'
  | 'cognitive_map_binding'
  | 'career_continuity_engine' // Transition-based checkpoint-driven engine
  | 'career_simulation_engine' // Career simulation engine
  | 'career_affinity_evaluation'
  | 'year_wise_path_selection'
  | 'unified_payload_building'
  | 'ai_explanation_layer'
  | 'year_wise_output_generation'
  | 'output_composition_layer';

export interface ExecutionPlan {
  plan_id?: string;
  steps: ExecutionStep[];
  estimated_duration_ms?: number;
  created_at?: string;
  version?: string;
  constraints?: {
    max_depth?: number;
    max_timeout_ms?: number;
    high_risk_mode?: boolean;
  };
}

export interface PolicyEvaluationResult {
  passed: boolean;
  constraints_applied: string[];
  // Optional warnings for non-blocking policy notices
  warnings?: string[];
  // High-risk signal detection flag
  high_risk_detected?: boolean;
  // Deterministic execution modifications (no AI reasoning)
  execution_modifications?: {
    reduced_depth?: boolean;
    increased_uncertainty?: boolean;
    exploration_only?: boolean;
  };
}

export interface GuardrailResult {
  passed: boolean;
  violations: string[];
  warnings: string[];
}

export interface AuditLogEntry {
  timestamp: string;
  execution_id: string;
  event_type: string;
  details?: Record<string, unknown>;
}

export interface OrchestrationRequest {
  user_id?: string;
  cognitive_map?: CognitiveMap;
  signal_metadata?: SignalMetadata;
  user_context?: {
    age?: number;
    consent_given?: boolean;
    session_id?: string;
  };
  execution_id?: string;
}

export interface OrchestrationResponse {
  execution_id: string;
  success: boolean;
  completed_steps: string[];
  failed_steps: string[];
  results: Record<string, unknown>;
  error?: string;
  duration_ms: number;
  // Optional extended response fields used by some API routes
  composed_output?: unknown;
  audit_log?: AuditLogEntry[];
  metadata?: Record<string, unknown>;
}
