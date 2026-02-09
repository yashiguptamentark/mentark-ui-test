/**
 * ORCHESTRATOR
 * 
 * Central controller that coordinates all orchestration components.
 */

import { OrchestrationRequest, OrchestrationResponse, ExecutionStep, ExecutionPlan } from './types';
import { PolicyEngine } from './policyEngine';
import { ExecutionPlanner } from './executionPlanner';
import { GuardrailEngine } from './guardrailEngine';
import { AuditLogger } from './auditLogger';
import { AIGateway } from './aiGateway';
import { logger } from '../utils/logger';

/**
 * Orchestrator
 */
export class Orchestrator {
  private policyEngine: PolicyEngine;
  private executionPlanner: ExecutionPlanner;
  private guardrailEngine: GuardrailEngine;
  private auditLogger: AuditLogger;
  private aiGateway: AIGateway;

  constructor() {
    this.policyEngine = new PolicyEngine();
    this.executionPlanner = new ExecutionPlanner();
    this.guardrailEngine = new GuardrailEngine();
    this.auditLogger = new AuditLogger();
    this.aiGateway = new AIGateway();
  }

  /**
   * Execute orchestration request
   */
  async execute(request: OrchestrationRequest): Promise<OrchestrationResponse> {
    const startTime = Date.now();
    const executionId = request.execution_id || `exec_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    try {
      // Log request
      this.auditLogger.logRequest(request, executionId);

      // Step 1: Input validation
      // If cognitive_map provided, validate it. If user_id provided, validate user_id exists.
      let cognitiveMap = request.cognitive_map;
      
      if (request.user_id && !cognitiveMap) {
        // DB-driven flow: validate user_id exists (will be handled in DB steps)
        // For now, just check it's provided and is a valid UUID format
        if (!request.user_id || typeof request.user_id !== 'string') {
          return this.createErrorResponse(executionId, startTime, 'Invalid user_id provided');
        }
        // Basic UUID format validation
        const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
        if (!uuidRegex.test(request.user_id)) {
          return this.createErrorResponse(executionId, startTime, 'Invalid user_id format (must be UUID)');
        }
        // Log validation passed for DB-driven flow
        this.auditLogger.logGuardrailResult(
          { passed: true, violations: [], warnings: [] },
          'input_validation',
          executionId
        );
      } else if (cognitiveMap) {
        // Direct CognitiveMap provided: validate it
        const inputValidation = this.guardrailEngine.validateInput(cognitiveMap, request.signal_metadata);
        this.auditLogger.logGuardrailResult(inputValidation, 'input_validation', executionId);

        if (!inputValidation.passed) {
          return this.createErrorResponse(executionId, startTime, `Input validation failed: ${inputValidation.violations.join(', ')}`);
        }
      } else {
        return this.createErrorResponse(executionId, startTime, 'Either cognitive_map or user_id must be provided');
      }

      // Step 2: Policy evaluation (will be done after DB steps if user_id provided)
      // For now, create a temporary policy result to build the plan
      const tempPolicyResult = this.policyEngine.evaluate({
        ...request,
        cognitive_map: cognitiveMap || { version: '1.0.0', signals: {}, metadata: { generated_at: new Date().toISOString(), source: 'signal_scores' } },
      });
      
      // Initialize final policy result (will be updated if cognitive_map_binding step runs)
      let finalPolicyResult = tempPolicyResult;
      
      // Step 3: Create execution plan (with DB steps if user_id provided)
      const executionPlan = this.executionPlanner.createPlan(
        tempPolicyResult,
        request.signal_metadata,
        !!request.user_id // hasUserId flag
      );
      this.auditLogger.logExecutionPlan(executionPlan, executionId);

      // Step 4: Execute steps in order
      const completedSteps: string[] = [];
      const failedSteps: string[] = [];
      const results: Record<string, unknown> = {};

      for (const step of executionPlan.steps) {
        try {
          const stepStartTime = Date.now();
          logger.info(`[Orchestrator] Executing step: ${step.step_id} (${step.module})`);
          
          // Add timeout wrapper
          const stepResult = await Promise.race([
            this.executeStep(step, request, executionPlan, results),
            new Promise((_, reject) => 
              setTimeout(() => reject(new Error(`Step ${step.step_id} timed out after ${step.timeout_ms}ms`)), step.timeout_ms || 60000)
            ),
          ]);
          
          const stepDuration = Date.now() - stepStartTime;
          logger.info(`[Orchestrator] Step ${step.step_id} completed in ${stepDuration}ms`);

          results[step.step_id] = stepResult;
          completedSteps.push(step.step_id);
          this.auditLogger.logModuleExecution(step.step_id, step.module, true, stepDuration, executionId);

          // If this step produced a cognitive_map, update it for subsequent steps
          if (step.module === 'cognitive_map_binding' && stepResult && typeof stepResult === 'object' && 'cognitive_map' in stepResult) {
            cognitiveMap = (stepResult as { cognitive_map: typeof cognitiveMap }).cognitive_map;
            // Re-evaluate policy with the new cognitive_map
            finalPolicyResult = this.policyEngine.evaluate({
              ...request,
              cognitive_map: cognitiveMap,
            });
            this.auditLogger.logPolicyEvaluation(finalPolicyResult, executionId);
            
            if (!finalPolicyResult.passed) {
              return this.createErrorResponse(executionId, startTime, `Policy evaluation failed: ${finalPolicyResult.constraints_applied.join(', ')}`);
            }
          }
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Unknown error';
          failedSteps.push(step.step_id);
          this.auditLogger.logModuleExecution(step.step_id, step.module, false, 0, executionId, errorMessage);

          // If critical step fails, abort
          if (step.module === 'input_validation' || step.module === 'policy_evaluation' || step.module === 'db_signal_aggregation' || step.module === 'cognitive_map_binding') {
            return this.createErrorResponse(executionId, startTime, `Critical step failed: ${step.step_id} - ${errorMessage}`);
          }
        }
      }

      // Step 5: Validate final output
      const finalOutput = results['output_composition_layer'];
      if (finalOutput) {
        const outputValidation = this.guardrailEngine.validateOutput(finalOutput);
        this.auditLogger.logGuardrailResult(outputValidation, 'output_validation', executionId);

        if (!outputValidation.passed) {
          return this.createErrorResponse(executionId, startTime, `Output validation failed: ${outputValidation.violations.join(', ')}`);
        }
      }

      // Step 6: Build response
      const response: OrchestrationResponse = {
        success: true,
        execution_id: executionId,
        completed_steps: completedSteps,
        failed_steps: failedSteps,
        results,
        duration_ms: Date.now() - startTime,
        composed_output: finalOutput,
        audit_log: this.auditLogger.getLogs(executionId),
        metadata: {
          execution_time_ms: Date.now() - startTime,
          steps_completed: completedSteps,
          steps_failed: failedSteps.length > 0 ? failedSteps : undefined,
          policy_violations: finalPolicyResult.constraints_applied.length > 0 ? finalPolicyResult.constraints_applied : undefined,
        },
      };

      this.auditLogger.logResponse(response);
      return response;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      return this.createErrorResponse(executionId, startTime, errorMessage);
    }
  }

  /**
   * Execute a single step
   */
  private async executeStep(
    step: ExecutionStep,
    request: OrchestrationRequest,
    executionPlan: ExecutionPlan,
    results: Record<string, unknown>
  ): Promise<unknown> {
    switch (step.module) {
      case 'input_validation':
        // Already done, return success
        return { validated: true };

      case 'db_signal_aggregation':
        // Call aggregate_and_normalize_user_signals(user_id)
        if (!request.user_id) {
          throw new Error('user_id required for db_signal_aggregation');
        }
        const { supabaseAdmin } = await import('../supabase/admin');
        if (!supabaseAdmin) {
          throw new Error('Supabase admin client not configured');
        }
        
        logger.info(`[Orchestrator] Calling aggregate_and_normalize_user_signals for user: ${request.user_id}`);
        const aggregationStartTime = Date.now();
        
        const { data: aggregationResult, error: aggregationError } = await Promise.race([
          supabaseAdmin.rpc('aggregate_and_normalize_user_signals', {
            p_user_id: request.user_id,
          }),
          new Promise<{ data: null; error: { message: string } }>((_, reject) =>
            setTimeout(() => reject({ data: null, error: { message: 'Function call timed out after 30 seconds' } }), 30000)
          ),
        ]) as { data: unknown; error: { message: string } | null };
        
        const aggregationDuration = Date.now() - aggregationStartTime;
        logger.info(`[Orchestrator] Signal aggregation completed in ${aggregationDuration}ms`);
        
        if (aggregationError) {
          const errorMsg = aggregationError.message || String(aggregationError);
          const isFunctionMissing = 
            errorMsg.includes('function') && 
            (errorMsg.includes('does not exist') || errorMsg.includes('not found'));
          
          if (isFunctionMissing) {
            throw new Error(`Database function 'aggregate_and_normalize_user_signals' does not exist in schema 'public'. Please run migrations. Details: ${errorMsg}`);
          }
          
          throw new Error(`Signal aggregation failed: ${errorMsg}`);
        }
        return { success: true, result: aggregationResult };

      case 'db_index_computation':
        // Call compute_user_signal_indices(user_id)
        if (!request.user_id) {
          throw new Error('user_id required for db_index_computation');
        }
        const { supabaseAdmin: supabaseAdmin2 } = await import('../supabase/admin');
        if (!supabaseAdmin2) {
          throw new Error('Supabase admin client not configured');
        }
        
        logger.info(`[Orchestrator] Calling compute_user_signal_indices for user: ${request.user_id}`);
        const indicesStartTime = Date.now();
        
        const { data: indicesResult, error: indicesError } = await Promise.race([
          supabaseAdmin2.rpc('compute_user_signal_indices', {
            p_user_id: request.user_id,
          }),
          new Promise<{ data: null; error: { message: string } }>((_, reject) =>
            setTimeout(() => reject({ data: null, error: { message: 'Function call timed out after 30 seconds' } }), 30000)
          ),
        ]) as { data: unknown; error: { message: string } | null };
        
        const indicesDuration = Date.now() - indicesStartTime;
        logger.info(`[Orchestrator] Index computation completed in ${indicesDuration}ms`);
        
        if (indicesError) {
          const errorMsg = indicesError.message || String(indicesError);
          const isFunctionMissing = 
            errorMsg.includes('function') && 
            (errorMsg.includes('does not exist') || errorMsg.includes('not found'));
          
          if (isFunctionMissing) {
            throw new Error(`Database function 'compute_user_signal_indices' does not exist in schema 'public'. Please run migrations. Details: ${errorMsg}`);
          }
          
          throw new Error(`Index computation failed: ${errorMsg}`);
        }
        return { success: true, result: indicesResult };

      case 'cognitive_map_binding':
        // Read from DB and build CognitiveMap
        if (!request.user_id) {
          throw new Error('user_id required for cognitive_map_binding');
        }
        const { buildCognitiveMapFromDB } = await import('./dbCognitiveMapBuilder');
        const cognitiveMap = await buildCognitiveMapFromDB(request.user_id);
        return { cognitive_map: cognitiveMap };

      case 'policy_evaluation':
        // Already done, return result
        return { evaluated: true };

      case 'career_simulation_engine':
        // Dynamically import and execute simulation module
        // Get cognitive_map from results if DB-driven, otherwise from request
        let cognitiveMapForSimulation = request.cognitive_map;
        if (!cognitiveMapForSimulation) {
          const bindingResult = results['cognitive_map_binding'] as { cognitive_map?: typeof cognitiveMapForSimulation } | undefined;
          if (bindingResult?.cognitive_map) {
            cognitiveMapForSimulation = bindingResult.cognitive_map;
          } else {
            throw new Error('CognitiveMap not available for simulation');
          }
        }
        
        const { CareerSimulationModule } = await import('../simulation/integration');
        const { EXAMPLE_ENVIRONMENTS } = await import('../simulation/environments');
        
        if (EXAMPLE_ENVIRONMENTS.length === 0) {
          throw new Error('No career environments available');
        }

        // SYSTEM REQUIREMENT: Simulate ALL THREE career environments
        const simulationModule = new CareerSimulationModule();
        const baseSeed = Date.now();
        const allSimulationOutputs: any[] = [];
        
        for (let i = 0; i < EXAMPLE_ENVIRONMENTS.length; i++) {
          const environment = EXAMPLE_ENVIRONMENTS[i];
          const environmentSeed = baseSeed + i;
          
          const simExecutionPlan: {
            plan_id: string;
            constraints: {
              max_depth?: number;
              max_timeout_ms?: number;
              high_risk_mode?: boolean;
            };
          } = {
            plan_id: executionPlan.plan_id || `plan_${Date.now()}`,
            constraints: {
              max_depth: executionPlan.constraints?.max_depth,
              max_timeout_ms: executionPlan.constraints?.max_timeout_ms,
              high_risk_mode: executionPlan.constraints?.high_risk_mode,
            },
          };

          const environmentSimulations = simulationModule.execute(
            cognitiveMapForSimulation,
            environment,
            simExecutionPlan,
            request.signal_metadata,
            environmentSeed
          );
          
          allSimulationOutputs.push(...environmentSimulations);
          logger.info(`[Orchestrator] Environment ${i} (${environment.environment_id}) generated ${environmentSimulations.length} trajectories`);
        }

        logger.info(`[Orchestrator] Total simulation outputs generated: ${allSimulationOutputs.length} from ${EXAMPLE_ENVIRONMENTS.length} environments`);

        if (allSimulationOutputs.length === 0) {
          throw new Error('No simulation outputs generated. Simulation engine returned empty array.');
        }

        return allSimulationOutputs;

      case 'career_continuity_engine':
        // New: Transition-based checkpoint-driven career continuity engine
        let cognitiveMapForContinuity = request.cognitive_map;
        if (!cognitiveMapForContinuity) {
          const bindingResult = results['cognitive_map_binding'] as { cognitive_map?: typeof cognitiveMapForContinuity } | undefined;
          if (bindingResult?.cognitive_map) {
            cognitiveMapForContinuity = bindingResult.cognitive_map;
          } else {
            throw new Error('CognitiveMap not available for career continuity engine');
          }
        }
        
        const { CareerContinuityEngine } = await import('../simulation/continuityEngine');
        const { CorporateRoleRegistry } = await import('../simulation/roleRegistry');
        
        const roleRegistry = await CorporateRoleRegistry.createFromDatabase();
        const branchForContinuity = (request as any).branch;
        
        const continuityEngine = new CareerContinuityEngine();
        const continuityPath = await continuityEngine.execute(
          cognitiveMapForContinuity,
          roleRegistry,
          executionPlan.constraints?.max_depth || 5,
          branchForContinuity
        );
        
        logger.info(`[Orchestrator] Career continuity path generated with ${continuityPath.checkpoints.length} checkpoints`);
        
        return continuityPath;

      case 'career_affinity_evaluation':
        let cognitiveMapForAffinity = request.cognitive_map;
        if (!cognitiveMapForAffinity) {
          const bindingResult = results['cognitive_map_binding'] as { cognitive_map?: typeof cognitiveMapForAffinity } | undefined;
          if (bindingResult?.cognitive_map) {
            cognitiveMapForAffinity = bindingResult.cognitive_map;
          } else {
            throw new Error('CognitiveMap not available for affinity evaluation');
          }
        }
        
        const { CareerAffinityModule } = await import('../affinity/integration');
        const simulationResults = results['career_simulation_engine'] as any[]; // SimulationOutput[] from '../simulation/types'
        
        const affinityModule = new CareerAffinityModule();
        
        const affinityOutputs = affinityModule.execute(
          cognitiveMapForAffinity,
          simulationResults || [], // Pass simulation results if available
          request.signal_metadata
        );
        
        return affinityOutputs;

      case 'unified_payload_building': {
        if (!request.user_id) {
          throw new Error('user_id required for unified_payload_building');
        }
        
        const affinityResults = results['career_affinity_evaluation'] as import('../affinity/types').AffinityOutput[] | import('../affinity/types').AffinityOutput;
        if (!affinityResults) {
          throw new Error('Affinity output not available for unified payload building');
        }
        
        const affinityOutputsArray = Array.isArray(affinityResults) ? affinityResults : [affinityResults];
        if (affinityOutputsArray.length === 0) {
          throw new Error('No affinity outputs available');
        }

        const branch = (request as any).branch;
        const year = (request as any).year;
        
        if (!branch || !year) {
          throw new Error('branch and year required for unified_payload_building');
        }

        const { buildUnifiedAIPayload } = await import('../analytics/buildUnifiedAIPayload');
        const unifiedPayloads = await buildUnifiedAIPayload({
          userId: request.user_id,
          branch,
          year,
          affinityOutput: affinityOutputsArray[0],
          affinityOutputs: affinityOutputsArray,
        });
        
        return unifiedPayloads;
      }

      case 'ai_explanation_layer': {
        const unifiedPayloadData = results['unified_payload_building'];
        if (!unifiedPayloadData) {
          throw new Error('Unified AI payload not available for AI explanation');
        }
        
        const unifiedPayloads = Array.isArray(unifiedPayloadData) 
          ? unifiedPayloadData 
          : [unifiedPayloadData];
        
        if (unifiedPayloads.length === 0) {
          throw new Error('No unified payloads available for AI explanation');
        }
        
        const unifiedPayload = unifiedPayloads[0];
        const { CareerTranslator } = await import('../explanation/careerTranslator');
        const translator = new CareerTranslator();
        
        try {
          logger.info('[Orchestrator] Starting AI explanation generation...');
          const translationOutput = await translator.translate(unifiedPayload as any);
          
          const { adaptCareerTranslationToExplanation } = await import('../composition/adapters/careerTranslationAdapter');
          const adapterResult = adaptCareerTranslationToExplanation(translationOutput);
          
          if (!adapterResult.success || !adapterResult.explanationOutput) {
            throw new Error(`Failed to adapt CareerTranslationOutput: ${adapterResult.error?.message || 'Unknown error'}`);
          }
          
          return {
            explanationOutput: adapterResult.explanationOutput,
            careerTranslationOutput: translationOutput,
          };
        } catch (error) {
          logger.error('[Orchestrator] AI explanation layer error', error instanceof Error ? error : new Error(String(error)));
          
          const fallbackExplanationOutput: import('../explanation/types').ExplanationOutput = {
            overview: 'AI-generated explanations were not available.',
            phase_explanations: [],
            environment_explanations: [],
            pattern_explanations: [],
            safety_annotations: ['AI explanation generation failed.'],
            metadata: {
              version: '1.0.0',
              generated_at: new Date().toISOString(),
              ai_models_used: ['fallback'],
            },
          };
          return {
            explanationOutput: fallbackExplanationOutput,
            careerTranslationOutput: null,
          };
        }
      }

      case 'year_wise_path_selection': {
        const affinityResults = results['career_affinity_evaluation'] as import('../affinity/types').AffinityOutput[] | import('../affinity/types').AffinityOutput;
        if (!affinityResults) {
          throw new Error('Affinity output not available for year-wise path selection');
        }

        const affinityOutputsArray = Array.isArray(affinityResults) ? affinityResults : [affinityResults];
        const { selectSinglePath } = await import('../career-paths/yearWisePathSelector');
        const selectedPath = selectSinglePath(affinityOutputsArray);

        return { selectedAffinityOutput: selectedPath };
      }

      case 'year_wise_output_generation': {
        const selectedAffinityResult = results['year_wise_path_selection'] as { selectedAffinityOutput?: import('../affinity/types').AffinityOutput } | undefined;
        if (!selectedAffinityResult?.selectedAffinityOutput) {
          throw new Error('Selected affinity output not available for year-wise output generation');
        }

        const aiExplanationResult = results['ai_explanation_layer'] as 
          | { explanationOutput: any; careerTranslationOutput: any }
          | undefined;
        const careerTranslationOutput = aiExplanationResult?.careerTranslationOutput || null;

        const branch = (request as any).branch;
        const year = (request as any).year;
        
        const { generateYearWiseOutput } = await import('../career-paths/yearWiseOutputGenerator');
        try {
          const yearWiseOutput = generateYearWiseOutput({
            year,
            branch,
            selectedAffinityOutput: selectedAffinityResult.selectedAffinityOutput,
            careerTranslationOutput: careerTranslationOutput || undefined,
          });

          return { yearWiseOutput };
        } catch (error) {
          logger.warn('[Orchestrator] Year-wise output generation failed', { error });
          return { yearWiseOutput: null };
        }
      }

      case 'output_composition_layer':
        let cognitiveMapForComposition = request.cognitive_map;
        if (!cognitiveMapForComposition) {
          const bindingResult = results['cognitive_map_binding'] as { cognitive_map?: typeof cognitiveMapForComposition } | undefined;
          if (bindingResult?.cognitive_map) {
            cognitiveMapForComposition = bindingResult.cognitive_map;
          } else {
            throw new Error('CognitiveMap not available for output composition');
          }
        }
        
        const { OutputCompositionModule } = await import('../composition/integration');
        const continuityResult = results['career_continuity_engine'] as import('../simulation/types').CareerContinuityPath | undefined;
        
        if (continuityResult) {
          const aiExplanationResult = results['ai_explanation_layer'] as 
            | import('../explanation/types').ExplanationOutput 
            | { explanationOutput: import('../explanation/types').ExplanationOutput; careerTranslationOutput: any }
            | undefined;
          const explanationResult = aiExplanationResult && 'explanationOutput' in aiExplanationResult
            ? aiExplanationResult.explanationOutput
            : (aiExplanationResult as import('../explanation/types').ExplanationOutput | undefined);
          
          const yearWiseResult = results['year_wise_output_generation'] as { yearWiseOutput?: import('../career-paths/yearWiseOutputTypes').YearWiseOutput } | undefined;
          
          return {
            continuity_path: continuityResult,
            explanation_data: explanationResult,
            year_wise_output: yearWiseResult?.yearWiseOutput,
            metadata: {
              source: 'career_continuity_engine',
              version: '1.0.0',
            },
          };
        }
        
        const affinityResultsForComp = results['career_affinity_evaluation'] as import('../affinity/types').AffinityOutput[] | import('../affinity/types').AffinityOutput;
        const aiExplanationResultForComp = results['ai_explanation_layer'] as 
          | import('../explanation/types').ExplanationOutput 
          | { explanationOutput: import('../explanation/types').ExplanationOutput; careerTranslationOutput: any }
          | undefined;
        const explanationResultForComp = aiExplanationResultForComp && 'explanationOutput' in aiExplanationResultForComp
          ? aiExplanationResultForComp.explanationOutput
          : (aiExplanationResultForComp as import('../explanation/types').ExplanationOutput | undefined);

        if (!affinityResultsForComp) {
          throw new Error('Affinity results not available for output composition');
        }
        
        const affinityOutputsArrayForComp = Array.isArray(affinityResultsForComp) ? affinityResultsForComp : [affinityResultsForComp];
        
        const yearWiseResultForComp = results['year_wise_output_generation'] as { yearWiseOutput?: import('../career-paths/yearWiseOutputTypes').YearWiseOutput } | undefined;

        const compositionModule = new OutputCompositionModule();
        const composedOutput = compositionModule.execute(
          results['career_simulation_engine'] as any[] || [],
          affinityOutputsArrayForComp,
          explanationResultForComp,
          cognitiveMapForComposition,
          request.signal_metadata,
          yearWiseResultForComp?.yearWiseOutput
        );
        return composedOutput;

      default:
        throw new Error(`Unknown module: ${step.module}`);
    }
  }

  /**
   * Create error response
   */
  private createErrorResponse(executionId: string, startTime: number, error: string): OrchestrationResponse {
    const response: OrchestrationResponse = {
      success: false,
      execution_id: executionId,
      completed_steps: [],
      failed_steps: [],
      results: {},
      duration_ms: Date.now() - startTime,
      error,
      audit_log: this.auditLogger.getLogs(executionId),
      metadata: {
        execution_time_ms: Date.now() - startTime,
        steps_completed: [],
      },
    };

    this.auditLogger.logResponse(response);
    return response;
  }
}
