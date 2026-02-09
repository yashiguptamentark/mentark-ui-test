/**
 * CAREER STIMULATION ENGINE EXECUTION API
 * 
 * Entry point for Career Stimulation Engine.
 * 
 * Flow:
 * 1. Store user responses in user_responses table
 * 2. Call aggregate_and_normalize_user_signals(user_id)
 * 3. Call compute_user_signal_indices(user_id)
 * 4. Read signals and indices from DB
 * 5. Convert to CognitiveMap
 * 6. Pass to orchestration
 * 7. Return orchestration output
 * 
 * CRITICAL: No signal computation in JS - all computation in PostgreSQL.
 */

import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { Orchestrator } from "@/lib/orchestration";
import { buildCognitiveMapFromDB } from "@/lib/orchestration/dbCognitiveMapBuilder";
import { verifyCareerStimulationSchemaOrThrow } from "@/lib/db/verifyCareerStimulationSchema";
import { v4 as uuidv4 } from "uuid";
import { logger } from "@/lib/utils/logger";
import { OrchestrationRequest } from "@/lib/orchestration/types";

/**
 * Request body shape:
 * {
 *   user_id: string (UUID),
 *   branch: string (e.g., "CSE", "Mechanical", "Electrical", "Electronics", "BA"),
 *   stream?: string (e.g., "political_science", "sociology", "psychology") - required for BA streams,
 *   year: number (e.g., 1, 2, 3, 4),
 *   responses: Record<string, string> (question_id -> option_id),
 *   user_context?: {
 *     age?: number,
 *     consent_given?: boolean
 *   }
 * }
 */
export async function POST(req: NextRequest) {
  const startTime = Date.now();
    logger.info("[career-stimulation/execute] Request received", { timestamp: new Date().toISOString() });

  if (!supabaseAdmin) {
      logger.error("[career-stimulation/execute] Supabase not configured");
    return NextResponse.json(
      { error: "Database not configured" },
      { status: 500 }
    );
  }

  // RUNTIME DATABASE SCHEMA VERIFICATION
  // Verify all required tables and functions exist before proceeding
  // This prevents silent hangs when database elements are missing
  try {
    await verifyCareerStimulationSchemaOrThrow();
      logger.info("[career-stimulation/execute] Database schema verification passed");
  } catch (verificationError) {
    const errorMessage = verificationError instanceof Error 
      ? verificationError.message 
      : 'Database schema verification failed';
    
      logger.error("[career-stimulation/execute] Database schema verification failed", new Error(errorMessage));
    
    return NextResponse.json(
      {
        error: "Database schema verification failed",
        message: errorMessage,
        diagnostic: "Required database tables or functions are missing. Please run database migrations.",
        remediation: "Run the database migrations to create the required schema elements.",
      },
      { status: 503 } // 503 Service Unavailable - indicates missing dependencies
    );
  }

  try {
    const body = await req.json();
    const {
      user_id,
      branch,
      stream, // Optional: used for BA streams to determine which BA-specific function to call
      year,
      responses,
      user_context,
    } = body;

    // Validate required fields
    if (!user_id || !branch || !year || !responses) {
      return NextResponse.json(
        { error: "Missing required fields: user_id, branch, year, responses" },
        { status: 400 }
      );
    }

    if (typeof responses !== 'object' || Object.keys(responses).length === 0) {
      return NextResponse.json(
        { error: "responses must be a non-empty object" },
        { status: 400 }
      );
    }

    logger.info("[career-stimulation/execute] Processing", {
      user_id,
      branch,
      year,
      response_count: Object.keys(responses).length,
    });

    // Step 1: Ensure user exists in users table (create if doesn't exist)
    // Check if user exists
    const { data: existingUser, error: userCheckError } = await supabaseAdmin
      .from('users')
      .select('id')
      .eq('id', user_id)
      .single();

    if (userCheckError && userCheckError.code !== 'PGRST116') { // PGRST116 = not found
      logger.error("[career-stimulation/execute] Error checking user", new Error(userCheckError.message));
      return NextResponse.json(
        { error: `Failed to check user: ${userCheckError.message}` },
        { status: 500 }
      );
    }

    // Create user if doesn't exist
    if (!existingUser) {
      logger.info("[career-stimulation/execute] Creating new user", { user_id });
      const { data: newUser, error: userCreateError } = await supabaseAdmin
        .from('users')
        .insert({
          id: user_id,
          anonymous_id: user_id.replace(/-/g, '').substring(0, 64), // Convert UUID to anonymous_id format (max 64 chars)
          metadata: {
            source: 'career_stimulation_engine',
            created_via: 'api',
          },
        })
        .select('id')
        .single();

      if (userCreateError) {
        logger.error("[career-stimulation/execute] Failed to create user", new Error(userCreateError.message));
        return NextResponse.json(
          { error: `Failed to create user: ${userCreateError.message}` },
          { status: 500 }
        );
      }
      logger.info("[career-stimulation/execute] User created successfully");
    } else {
      logger.info("[career-stimulation/execute] User already exists");
    }

    // Step 2: Store user responses in user_responses table
    // Handle both single-select and multi-select responses
    const responseRows: Array<{
      user_id: string;
      question_id: string;
      option_id: string;
      answered_at: string;
    }> = [];

    for (const [question_id, response_value] of Object.entries(responses)) {
      // Check if response is a JSON array (multi-select) or single value
      let optionIds: string[];
      
      try {
        // Try to parse as JSON array
        const parsed = JSON.parse(response_value as string);
        if (Array.isArray(parsed)) {
          optionIds = parsed;
        } else {
          // Single value
          optionIds = [response_value as string];
        }
      } catch {
        // Not JSON, treat as single value
        optionIds = [response_value as string];
      }

      // Create a row for each selected option
      for (const option_id of optionIds) {
        responseRows.push({
          user_id,
          question_id: String(question_id),
          option_id: String(option_id),
          answered_at: new Date().toISOString(),
        });
      }
    }

    const { error: insertError } = await supabaseAdmin
      .from('user_responses')
      .insert(responseRows);

    if (insertError) {
      logger.error("[career-stimulation/execute] Failed to insert responses", new Error(insertError.message));
      return NextResponse.json(
        { error: `Failed to store responses: ${insertError.message}` },
        { status: 500 }
      );
    }

    logger.info("[career-stimulation/execute] Stored response rows", { 
      stored: responseRows.length, 
      total: Object.keys(responses).length 
    });

    // Step 3: Call aggregate_and_normalize_user_signals(user_id)
    // Note: This function must exist in the database. If it doesn't, the migration hasn't been run.
    logger.info("[career-stimulation/execute] Calling aggregate_and_normalize_user_signals", { user_id });
    
    const aggregationStartTime = Date.now();
    const { data: aggregationResult, error: aggregationError } = await Promise.race([
      supabaseAdmin.rpc('aggregate_and_normalize_user_signals', {
        p_user_id: user_id,
      }),
      new Promise<{ data: null; error: { message: string } }>((_, reject) =>
        setTimeout(() => reject({ data: null, error: { message: 'Function call timed out after 30 seconds' } }), 30000)
      ),
    ]) as { data: unknown; error: { message: string } | null };

    const aggregationDuration = Date.now() - aggregationStartTime;
    logger.info(`[career-stimulation/execute] Signal aggregation completed`, { duration_ms: aggregationDuration });

    if (aggregationError) {
      logger.error("[career-stimulation/execute] Signal aggregation failed", new Error(aggregationError.message));
      
      // Check for common error patterns
      const errorMsg = aggregationError.message || String(aggregationError);
      const isFunctionMissing = 
        errorMsg.includes('function') && 
        (errorMsg.includes('does not exist') || errorMsg.includes('not found'));
      const isSchemaIssue = errorMsg.includes('schema') || errorMsg.includes('permission');
      
      if (isFunctionMissing) {
        return NextResponse.json(
          { 
            error: `Database function 'aggregate_and_normalize_user_signals' does not exist in schema 'public'. Please run the database migrations first.`,
            details: errorMsg,
            diagnostic: {
              function_name: 'aggregate_and_normalize_user_signals',
              schema: 'public',
              user_id: user_id,
            }
          },
          { status: 500 }
        );
      }
      
      if (isSchemaIssue) {
        return NextResponse.json(
          { 
            error: `Schema or permission issue when calling 'aggregate_and_normalize_user_signals'`,
            details: errorMsg,
          },
          { status: 500 }
        );
      }
      
      return NextResponse.json(
        { error: `Signal aggregation failed: ${errorMsg}` },
        { status: 500 }
      );
    }

    logger.info("[career-stimulation/execute] Signal aggregation completed");

    // Step 4: Call compute_user_signal_indices(user_id)
    // Note: This function must exist in the database. If it doesn't, the migration hasn't been run.
    logger.info("[career-stimulation/execute] Calling compute_user_signal_indices", { user_id });
    
    const indicesStartTime = Date.now();
    const { data: indicesResult, error: indicesError } = await Promise.race([
      supabaseAdmin.rpc('compute_user_signal_indices', {
        p_user_id: user_id,
      }),
      new Promise<{ data: null; error: { message: string } }>((_, reject) =>
        setTimeout(() => reject({ data: null, error: { message: 'Function call timed out after 30 seconds' } }), 30000)
      ),
    ]) as { data: unknown; error: { message: string } | null };

    const indicesDuration = Date.now() - indicesStartTime;
    logger.info(`[career-stimulation/execute] Index computation completed`, { duration_ms: indicesDuration });

    if (indicesError) {
      logger.error("[career-stimulation/execute] Index computation failed", new Error(indicesError.message));
      
      // Check for common error patterns
      const errorMsg = indicesError.message || String(indicesError);
      const isFunctionMissing = 
        errorMsg.includes('function') && 
        (errorMsg.includes('does not exist') || errorMsg.includes('not found'));
      const isSchemaIssue = errorMsg.includes('schema') || errorMsg.includes('permission');
      
      if (isFunctionMissing) {
        return NextResponse.json(
          { 
            error: `Database function 'compute_user_signal_indices' does not exist in schema 'public'. Please run the database migrations first.`,
            details: errorMsg,
            diagnostic: {
              function_name: 'compute_user_signal_indices',
              schema: 'public',
              user_id: user_id,
            }
          },
          { status: 500 }
        );
      }
      
      if (isSchemaIssue) {
        return NextResponse.json(
          { 
            error: `Schema or permission issue when calling 'compute_user_signal_indices'`,
            details: errorMsg,
          },
          { status: 500 }
        );
      }
      
      return NextResponse.json(
        { error: `Index computation failed: ${errorMsg}` },
        { status: 500 }
      );
    }

    logger.info("[career-stimulation/execute] Index computation completed");

    // Step 5: Call aggregate_and_normalize_academic_signals(user_id)
    // This processes academic responses and computes academic signal scores
    logger.info("[career-stimulation/execute] Calling aggregate_and_normalize_academic_signals", { user_id });
    
    const academicAggregationStartTime = Date.now();
    const { data: academicAggregationResult, error: academicAggregationError } = await Promise.race([
      supabaseAdmin.rpc('aggregate_and_normalize_academic_signals', {
        p_user_id: user_id,
      }),
      new Promise<{ data: null; error: { message: string } }>((_, reject) =>
        setTimeout(() => reject({ data: null, error: { message: 'Function call timed out after 30 seconds' } }), 30000)
      ),
    ]) as { data: unknown; error: { message: string } | null };

    const academicAggregationDuration = Date.now() - academicAggregationStartTime;
    logger.info(`[career-stimulation/execute] Academic signal aggregation completed`, { duration_ms: academicAggregationDuration });

    if (academicAggregationError) {
      logger.error("[career-stimulation/execute] Academic signal aggregation failed", new Error(academicAggregationError.message));
      
      const errorMsg = academicAggregationError.message || String(academicAggregationError);
      const isFunctionMissing = 
        errorMsg.includes('function') && 
        (errorMsg.includes('does not exist') || errorMsg.includes('not found'));
      
      if (isFunctionMissing) {
        return NextResponse.json(
          { 
            error: `Database function 'aggregate_and_normalize_academic_signals' does not exist in schema 'public'. Please run the database migrations first.`,
            details: errorMsg,
            diagnostic: {
              function_name: 'aggregate_and_normalize_academic_signals',
              schema: 'public',
              user_id: user_id,
            }
          },
          { status: 500 }
        );
      }
      
      return NextResponse.json(
        { error: `Academic signal aggregation failed: ${errorMsg}` },
        { status: 500 }
      );
    }

    logger.info("[career-stimulation/execute] Academic signal aggregation completed");

    // Step 6: Call academic indices computation function
    // For BA streams, use stream-specific function; otherwise use generic function
    const isBAStream = branch === 'BA' && stream && ['political_science', 'sociology', 'psychology'].includes(stream);
    
    if (isBAStream) {
      logger.info(`[career-stimulation/execute] Calling compute_ba_stream_academic_indices`, { user_id, stream });
      
      const academicIndicesStartTime = Date.now();
      const { data: academicIndicesResult, error: academicIndicesError } = await Promise.race([
        supabaseAdmin.rpc('compute_ba_stream_academic_indices', {
          p_user_id: user_id,
          p_stream: stream,
        }),
        new Promise<{ data: null; error: { message: string } }>((_, reject) =>
          setTimeout(() => reject({ data: null, error: { message: 'Function call timed out after 30 seconds' } }), 30000)
        ),
      ]) as { data: unknown; error: { message: string } | null };

      const academicIndicesDuration = Date.now() - academicIndicesStartTime;
      logger.info(`[career-stimulation/execute] BA stream academic index computation completed`, { duration_ms: academicIndicesDuration });

      if (academicIndicesError) {
        logger.error("[career-stimulation/execute] BA stream academic index computation failed", new Error(academicIndicesError.message));
        
        const errorMsg = academicIndicesError.message || String(academicIndicesError);
        const isFunctionMissing = 
          errorMsg.includes('function') && 
          (errorMsg.includes('does not exist') || errorMsg.includes('not found'));
        
        if (isFunctionMissing) {
          return NextResponse.json(
            { 
              error: `Database function 'compute_ba_stream_academic_indices' does not exist in schema 'public'. Please run the database migrations first.`,
              details: errorMsg,
              diagnostic: {
                function_name: 'compute_ba_stream_academic_indices',
                schema: 'public',
                user_id: user_id,
                stream: stream,
              }
            },
            { status: 500 }
          );
        }
        
        return NextResponse.json(
          { error: `BA stream academic index computation failed: ${errorMsg}` },
          { status: 500 }
        );
      }

      logger.info("[career-stimulation/execute] BA stream academic index computation completed");
    } else {
      // Use generic academic indices computation for non-BA streams
      logger.info("[career-stimulation/execute] Calling compute_user_academic_indices", { user_id });
      
      const academicIndicesStartTime = Date.now();
      const { data: academicIndicesResult, error: academicIndicesError } = await Promise.race([
        supabaseAdmin.rpc('compute_user_academic_indices', {
          p_user_id: user_id,
        }),
        new Promise<{ data: null; error: { message: string } }>((_, reject) =>
          setTimeout(() => reject({ data: null, error: { message: 'Function call timed out after 30 seconds' } }), 30000)
        ),
      ]) as { data: unknown; error: { message: string } | null };

      const academicIndicesDuration = Date.now() - academicIndicesStartTime;
      logger.info(`[career-stimulation/execute] Academic index computation completed`, { duration_ms: academicIndicesDuration });

      if (academicIndicesError) {
        logger.error("[career-stimulation/execute] Academic index computation failed", new Error(academicIndicesError.message));
        
        const errorMsg = academicIndicesError.message || String(academicIndicesError);
        const isFunctionMissing = 
          errorMsg.includes('function') && 
          (errorMsg.includes('does not exist') || errorMsg.includes('not found'));
        
        if (isFunctionMissing) {
          return NextResponse.json(
            { 
              error: `Database function 'compute_user_academic_indices' does not exist in schema 'public'. Please run the database migrations first.`,
              details: errorMsg,
              diagnostic: {
                function_name: 'compute_user_academic_indices',
                schema: 'public',
                user_id: user_id,
              }
            },
            { status: 500 }
          );
        }
        
        return NextResponse.json(
          { error: `Academic index computation failed: ${errorMsg}` },
          { status: 500 }
        );
      }

      logger.info("[career-stimulation/execute] Academic index computation completed");
    }

    // Step 7: Read signals and indices from DB and convert to CognitiveMap
    const cognitiveMap = await buildCognitiveMapFromDB(user_id);

    if (Object.keys(cognitiveMap.signals).length === 0) {
      return NextResponse.json(
        { error: "No signals found after aggregation" },
        { status: 500 }
      );
    }

    logger.info("[career-stimulation/execute] CognitiveMap built", {
      signal_count: Object.keys(cognitiveMap.signals).length,
      index_count: cognitiveMap.indices ? Object.keys(cognitiveMap.indices).length : 0,
      source: cognitiveMap.metadata.source,
    });

    // Step 6: Normalize branch code for orchestration
    // Physics uses 'BSC_PHYSICS' in API but 'PHYSICS' in database
    // Normalize to ensure compatibility with downstream processing
    let normalizedBranch = branch;
    if (branch === 'BSC_PHYSICS') {
      normalizedBranch = 'PHYSICS';
      logger.info("[career-stimulation/execute] Normalized branch from BSC_PHYSICS to PHYSICS");
    }

    // Step 7: Pass to orchestration
    const orchestrator = new Orchestrator();
    const orchestrationRequest = {
      user_id: user_id, // Required for DB-driven flow
      cognitive_map: cognitiveMap,
      signal_metadata: {
        signal_stability_index: 1.0, // Default high confidence (can be computed later)
        response_consistency_score: 1.0, // Default high consistency
        confidence_level: 'high' as const,
      },
      user_context: {
        ...user_context,
        session_id: uuidv4(),
      },
      execution_id: `career_sim_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      // Add branch and year for unified payload builder (use normalized branch)
      branch: normalizedBranch,
      year: year,
    } as OrchestrationRequest & { branch: string; year: number };

    logger.info("[career-stimulation/execute] Invoking orchestration");
    
    // Add timeout wrapper (2 minutes max for faster feedback)
    // NOTE: Orchestrator implementations in this repo may return extended fields (e.g., audit_log, composed_output).
    // Keep this permissive in the API layer to avoid TS build failures.
    let orchestrationResponse: any;
    try {
      orchestrationResponse = await Promise.race([
        orchestrator.execute(orchestrationRequest),
        new Promise<never>((_, reject) => 
          setTimeout(() => reject(new Error('Orchestration timed out after 2 minutes')), 2 * 60 * 1000)
        ),
      ]);
    } catch (orchestrationError) {
      logger.error("[career-stimulation/execute] Orchestration error", orchestrationError instanceof Error ? orchestrationError : new Error(String(orchestrationError)));
      
      // Return a valid ComposedOutput structure (fallback)
      const fallbackComposedOutput = {
        version: '1.0.0',
        composition_metadata: {
          composed_at: new Date().toISOString(),
          source_versions: {
            simulation_version: '1.0.0',
            affinity_versions: ['1.0.0'],
            cognitive_map_version: cognitiveMap.version || '1.0.0',
          },
        },
        request_metadata: {
          user_id: user_id,
          session_id: orchestrationRequest.user_context?.session_id,
        },
        presentation: {
          summary: {
            trajectories_count: 0,
            environments_count: 0,
            phases_analyzed: 0,
            has_explanations: false,
          },
          trajectories_by_variant: {},
          environments_by_alignment: {
            strong: [],
            moderate: [],
            exploratory: [],
          },
          phase_timeline: [],
        },
        simulation_data: [],
        affinity_data: {
          environment_id: 'fallback',
          alignment_classification: {
            alignment_band: 'exploratory' as const,
            phase_alignments: {
              early: 'exploratory' as const,
              mid: 'exploratory' as const,
              late_early: 'exploratory' as const,
            },
            classification_factors: {
              engagement_sustainability: 0.0,
              stress_resilience: 0.0,
              early_phase_coherence: 0.0,
              mid_phase_coherence: 0.0,
              late_phase_coherence: 0.0,
              cross_phase_consistency: 0.0,
              exploration_indicators: {
                high_learning_potential: false,
                low_identity_lock_in: false,
                adaptive_pattern_evidence: false,
                variability_tolerance: false,
              },
            },
            uncertainty_indicators: ['Processing error occurred'],
          },
          metadata: {
            version: '1.0.0',
            generated_at: new Date().toISOString(),
          },
        },
        explanation_data: {
          overview: 'Simulation processing encountered an issue. Please try again.',
          phase_explanations: [],
          environment_explanations: [],
          pattern_explanations: [],
          safety_annotations: [],
          metadata: {
            version: '1.0.0',
            generated_at: new Date().toISOString(),
            ai_models_used: ['fallback'],
          },
        },
      };
      
      return NextResponse.json({
        success: true,
        execution_id: orchestrationRequest.execution_id,
        composed_output: fallbackComposedOutput,
        audit_log: [],
        metadata: {
          execution_time_ms: Date.now() - startTime,
          steps_completed: ['user_creation', 'response_storage', 'signal_aggregation', 'index_computation'],
          error: orchestrationError instanceof Error ? orchestrationError.message : 'Orchestration failed',
        },
      });
    }

    if (!orchestrationResponse.success) {
      logger.error("[career-stimulation/execute] Orchestration failed", new Error(orchestrationResponse.error || 'Unknown error'));
      return NextResponse.json(
        {
          error: orchestrationResponse.error || "Orchestration failed",
          audit_log: orchestrationResponse.audit_log,
        },
        { status: 500 }
      );
    }

    logger.info("[career-stimulation/execute] Orchestration completed successfully");
    logger.debug("[career-stimulation/execute] Orchestration response structure", {
      success: orchestrationResponse.success,
      hasComposedOutput: !!orchestrationResponse.composed_output,
      composedOutputType: typeof orchestrationResponse.composed_output,
      composedOutputKeys: orchestrationResponse.composed_output ? Object.keys(orchestrationResponse.composed_output) : null,
    });
    
    // Log detailed structure for debugging
    if (orchestrationResponse.composed_output) {
      const co = orchestrationResponse.composed_output as Record<string, unknown>;
      logger.debug("[career-stimulation/execute] Composed output fields", {
        hasVersion: !!co.version,
        hasCompositionMetadata: !!co.composition_metadata,
        hasPresentation: !!co.presentation,
        hasSimulationData: !!co.simulation_data,
        hasAffinityData: !!co.affinity_data,
        simulationDataLength: Array.isArray(co.simulation_data) ? co.simulation_data.length : 'not array',
        presentationKeys: co.presentation ? Object.keys(co.presentation) : null,
      });
    }

    // Step 7: Validate and return orchestration output
    if (!orchestrationResponse.composed_output || typeof orchestrationResponse.composed_output !== 'object') {
      logger.error("[career-stimulation/execute] Orchestration returned invalid composed_output", new Error('Invalid composed_output'), {
        composed_output: orchestrationResponse.composed_output,
        full_response: orchestrationResponse,
      });
      
      // Return fallback instead of error to allow UI to render
      const fallbackComposedOutput = {
        version: '1.0.0',
        composition_metadata: {
          composed_at: new Date().toISOString(),
          source_versions: {
            simulation_version: '1.0.0',
            affinity_versions: ['1.0.0'],
            cognitive_map_version: cognitiveMap.version || '1.0.0',
          },
        },
        request_metadata: {
          user_id: user_id,
          session_id: orchestrationRequest.user_context?.session_id,
        },
        presentation: {
          summary: {
            trajectories_count: 0,
            environments_count: 0,
            phases_analyzed: 0,
            has_explanations: false,
          },
          trajectories_by_variant: {},
          environments_by_alignment: {
            strong: [],
            moderate: [],
            exploratory: [],
          },
          phase_timeline: [],
        },
        simulation_data: [],
        affinity_data: {
          environment_id: 'fallback',
          alignment_classification: {
            alignment_band: 'exploratory' as const,
            phase_alignments: {
              early: 'exploratory' as const,
              mid: 'exploratory' as const,
              late_early: 'exploratory' as const,
            },
            classification_factors: {
              engagement_sustainability: 0.0,
              stress_resilience: 0.0,
              early_phase_coherence: 0.0,
              mid_phase_coherence: 0.0,
              late_phase_coherence: 0.0,
              cross_phase_consistency: 0.0,
              exploration_indicators: {
                high_learning_potential: false,
                low_identity_lock_in: false,
                adaptive_pattern_evidence: false,
                variability_tolerance: false,
              },
            },
            uncertainty_indicators: ['Orchestration returned invalid output structure'],
          },
          metadata: {
            version: '1.0.0',
            generated_at: new Date().toISOString(),
          },
        },
        explanation_data: {
          overview: 'Orchestration completed but produced invalid output structure. Please check server logs.',
          phase_explanations: [],
          environment_explanations: [],
          pattern_explanations: [],
          safety_annotations: [],
          metadata: {
            version: '1.0.0',
            generated_at: new Date().toISOString(),
            ai_models_used: ['fallback'],
          },
        },
      };
      
      return NextResponse.json({
        success: true,
        execution_id: orchestrationResponse.execution_id || orchestrationRequest.execution_id,
        composed_output: fallbackComposedOutput,
        audit_log: orchestrationResponse.audit_log || [],
        metadata: {
          ...orchestrationResponse.metadata,
          warning: 'Orchestration output was invalid, using fallback structure',
        },
      });
    }

    // Ensure composed_output has required structure
    const composedOutput = orchestrationResponse.composed_output;
    if (!composedOutput.version || !composedOutput.composition_metadata || !composedOutput.presentation) {
      logger.error("[career-stimulation/execute] Composed output missing required fields", new Error('Missing required fields'), {
        availableFields: Object.keys(composedOutput),
        structure: composedOutput,
      });
      
      // Return fallback with warning instead of error
      const fallbackComposedOutput = {
        version: '1.0.0',
        composition_metadata: {
          composed_at: new Date().toISOString(),
          source_versions: {
            simulation_version: '1.0.0',
            affinity_versions: ['1.0.0'],
            cognitive_map_version: cognitiveMap.version || '1.0.0',
          },
        },
        request_metadata: {
          user_id: user_id,
          session_id: orchestrationRequest.user_context?.session_id,
        },
        presentation: {
          summary: {
            trajectories_count: 0,
            environments_count: 0,
            phases_analyzed: 0,
            has_explanations: false,
          },
          trajectories_by_variant: {},
          environments_by_alignment: {
            strong: [],
            moderate: [],
            exploratory: [],
          },
          phase_timeline: [],
        },
        simulation_data: Array.isArray(composedOutput.simulation_data) ? composedOutput.simulation_data : [],
        affinity_data: composedOutput.affinity_data || {
          environment_id: 'fallback',
          alignment_classification: {
            alignment_band: 'exploratory' as const,
            phase_alignments: {
              early: 'exploratory' as const,
              mid: 'exploratory' as const,
              late_early: 'exploratory' as const,
            },
            classification_factors: {
              engagement_sustainability: 0.0,
              stress_resilience: 0.0,
              early_phase_coherence: 0.0,
              mid_phase_coherence: 0.0,
              late_phase_coherence: 0.0,
              cross_phase_consistency: 0.0,
              exploration_indicators: {
                high_learning_potential: false,
                low_identity_lock_in: false,
                adaptive_pattern_evidence: false,
                variability_tolerance: false,
              },
            },
            uncertainty_indicators: ['Output structure incomplete'],
          },
          metadata: {
            version: '1.0.0',
            generated_at: new Date().toISOString(),
          },
        },
        explanation_data: composedOutput.explanation_data || {
          overview: 'Output structure was incomplete. Some data may be missing.',
          phase_explanations: [],
          environment_explanations: [],
          pattern_explanations: [],
          safety_annotations: [],
          metadata: {
            version: '1.0.0',
            generated_at: new Date().toISOString(),
            ai_models_used: ['fallback'],
          },
        },
      };
      
      // Merge what we can from the partial output
      if (composedOutput.version) fallbackComposedOutput.version = composedOutput.version;
      if (composedOutput.composition_metadata) fallbackComposedOutput.composition_metadata = composedOutput.composition_metadata;
      if (composedOutput.presentation) fallbackComposedOutput.presentation = composedOutput.presentation;
      
      return NextResponse.json({
        success: true,
        execution_id: orchestrationResponse.execution_id,
        composed_output: fallbackComposedOutput,
        audit_log: orchestrationResponse.audit_log || [],
        metadata: {
          ...orchestrationResponse.metadata,
          warning: 'Output structure was incomplete, missing fields were filled with defaults',
        },
      });
    }

    // Step 8: Persist results to history table (non-blocking)
    try {
      // Fetch current indices snapshots
      const { data: psychologicalIndices } = await supabaseAdmin
        .from('user_signal_indices')
        .select('index_name, score')
        .eq('user_id', user_id)
        .eq('version', 1);

      const { data: academicIndices } = await supabaseAdmin
        .from('user_academic_indices')
        .select('index_name, score')
        .eq('user_id', user_id)
        .eq('version', 1);

      // Create attempt_id from execution_id
      const attemptId = orchestrationResponse.execution_id || `attempt_${Date.now()}`;

      // Insert into history table
      const { error: historyError } = await supabaseAdmin
        .from('user_career_results_history')
        .insert({
          user_id,
          attempt_id: attemptId,
          psychological_indices_snapshot: psychologicalIndices || [],
          academic_indices_snapshot: academicIndices || [],
          composed_output_snapshot: composedOutput,
          branch,
          year,
          execution_id: orchestrationResponse.execution_id,
        });

      if (historyError) {
        // Log but don't fail the request
        logger.warn("[career-stimulation/execute] Failed to persist history", { error: historyError });
      } else {
        logger.info("[career-stimulation/execute] Results persisted to history table");
      }
    } catch (historyError) {
      // Log but don't fail the request
      logger.warn("[career-stimulation/execute] Error persisting history", { error: historyError });
    }

    return NextResponse.json({
      success: true,
      execution_id: orchestrationResponse.execution_id,
      composed_output: composedOutput,
      audit_log: orchestrationResponse.audit_log || [],
      metadata: orchestrationResponse.metadata || {},
    });

  } catch (error) {
    logger.error("[career-stimulation/execute] FATAL ERROR", error instanceof Error ? error : new Error(String(error)));
    const errorMessage = error instanceof Error ? error.message : String(error);
    return NextResponse.json(
      { error: "Internal server error", details: errorMessage },
      { status: 500 }
    );
  }
}



