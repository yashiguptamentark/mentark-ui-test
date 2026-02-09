/**
 * EXECUTION PLANNER
 * 
 * Defines strict execution order and flow control.
 */

import { ExecutionPlan, ExecutionStep, ExecutionModule, SignalMetadata } from './types';
import { PolicyEvaluationResult } from './types';

/**
 * Execution Planner
 */
export class ExecutionPlanner {
  /**
   * Create execution plan
   */
  createPlan(
    policyResult: PolicyEvaluationResult,
    signalMetadata?: SignalMetadata,
    hasUserId?: boolean // If true, include DB-driven steps
  ): ExecutionPlan {
    const steps: ExecutionStep[] = [];
    let order = 1;

    // Step 1: Input validation (always first)
    steps.push({
      step_id: 'input_validation',
      module: 'input_validation',
      order: order++,
      timeout_ms: 5000,
      required_inputs: hasUserId ? ['user_id'] : ['cognitive_map'],
    });

    // Step 2-4: DB-driven steps (only if user_id provided)
    if (hasUserId) {
      // Step 2: DB signal aggregation
      steps.push({
        step_id: 'db_signal_aggregation',
        module: 'db_signal_aggregation',
        order: order++,
        timeout_ms: 10000,
        required_inputs: ['user_id'],
      });

      // Step 3: DB index computation
      steps.push({
        step_id: 'db_index_computation',
        module: 'db_index_computation',
        order: order++,
        timeout_ms: 10000,
        required_inputs: ['user_id'],
      });

      // Step 4: Cognitive map binding
      steps.push({
        step_id: 'cognitive_map_binding',
        module: 'cognitive_map_binding',
        order: order++,
        timeout_ms: 5000,
        required_inputs: ['user_id'],
      });
    }

    // Step 5: Policy evaluation
    steps.push({
      step_id: 'policy_evaluation',
      module: 'policy_evaluation',
      order: order++,
      timeout_ms: 1000,
      required_inputs: ['cognitive_map', 'signal_metadata'],
    });

    // Step 6: Career affinity evaluation (without simulation dependency)
    steps.push({
      step_id: 'career_affinity_evaluation',
      module: 'career_affinity_evaluation',
      order: order++,
      timeout_ms: 10000,
      required_inputs: ['cognitive_map'],
    });

    // Step 7.5: Year-wise path selection (select strong alignment)
    steps.push({
      step_id: 'year_wise_path_selection',
      module: 'year_wise_path_selection',
      order: order++,
      timeout_ms: 1000,
      required_inputs: ['affinity_output'],
    });

    // Step 8: Unified AI payload building (after affinity, before AI)
    steps.push({
      step_id: 'unified_payload_building',
      module: 'unified_payload_building',
      order: order++,
      timeout_ms: 10000,
      required_inputs: ['user_id', 'affinity_output', 'branch', 'year'],
    });

    // Step 9: AI explanation layer (last, only if allowed)
    if (!policyResult.execution_modifications?.exploration_only) {
      steps.push({
        step_id: 'ai_explanation_layer',
        module: 'ai_explanation_layer',
        order: order++,
        timeout_ms: 20000,
        allowed_ai_roles: ['explanation', 'summarization', 'tone_adjustment'],
        required_inputs: ['affinity_output'],
      });

      // Step 9.5: Year-wise output generation (after AI explanation, needs career translation output)
      steps.push({
        step_id: 'year_wise_output_generation',
        module: 'year_wise_output_generation',
        order: order++,
        timeout_ms: 5000,
        required_inputs: ['selected_affinity_output', 'career_translation_output', 'branch', 'year'],
      });
    }

    // Step 10: Output composition
    steps.push({
      step_id: 'output_composition_layer',
      module: 'output_composition_layer',
      order: order++,
      timeout_ms: 5000,
      required_inputs: ['affinity_output', 'explanation_output'],
    });

    return {
      plan_id: `plan_${Date.now()}`,
      steps,
      created_at: new Date().toISOString(),
      version: '1.0.0',
      constraints: {
        max_depth: 5,
        max_timeout_ms: 60000,
        high_risk_mode: policyResult.high_risk_detected,
      },
    };
  }

  /**
   * Get next step in plan
   */
  getNextStep(plan: ExecutionPlan, completedSteps: string[]): ExecutionStep | null {
    const remainingSteps = plan.steps.filter(step => !completedSteps.includes(step.step_id));
    return remainingSteps.length > 0 ? remainingSteps[0] : null;
  }

  /**
   * Check if plan is complete
   */
  isPlanComplete(plan: ExecutionPlan, completedSteps: string[]): boolean {
    return plan.steps.every(step => completedSteps.includes(step.step_id));
  }

  /**
   * Create simulation-specific steps (helper)
   * @deprecated Simulation logic removed - returning to old logic
   */
  createSimulationSteps(depthLimit: number): ExecutionStep[] {
    // Simulation steps removed - old logic doesn't use simulation
    return [];
  }
}





