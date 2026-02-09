/**
 * AUDIT & LOGGING MODULE
 * 
 * Ensures every action and decision is logged for traceability.
 */

import { AuditLogEntry, OrchestrationRequest, OrchestrationResponse, ExecutionPlan, PolicyEvaluationResult } from './types';

/**
 * Audit Logger
 */
export class AuditLogger {
  private logs: AuditLogEntry[] = [];
  private readonly MAX_LOGS = 1000; // Keep last 1000 entries

  /**
   * Log request received
   */
  logRequest(request: OrchestrationRequest, executionId: string): void {
    this.addLog({
      timestamp: new Date().toISOString(),
      event_type: 'request',
      execution_id: executionId,
      details: {
        cognitive_map_version: request.cognitive_map?.version,
        signal_count: request.cognitive_map?.signals ? Object.keys(request.cognitive_map.signals).length : 0,
        has_signal_metadata: !!request.signal_metadata,
        user_age: request.user_context?.age,
        consent_given: request.user_context?.consent_given,
      },
    });
  }

  /**
   * Log policy evaluation
   */
  logPolicyEvaluation(result: PolicyEvaluationResult, executionId: string): void {
    this.addLog({
      timestamp: new Date().toISOString(),
      event_type: 'policy_evaluation',
      execution_id: executionId,
      details: {
        passed: result.passed,
        constraints_applied: result.constraints_applied,
        high_risk_detected: result.high_risk_detected ?? false,
      },
    });
  }

  /**
   * Log execution plan
   */
  logExecutionPlan(plan: ExecutionPlan, executionId: string): void {
    this.addLog({
      timestamp: new Date().toISOString(),
      event_type: 'execution_plan',
      execution_id: executionId,
      details: {
        plan_id: plan.plan_id || 'unknown',
        step_count: plan.steps?.length || 0,
        steps: (plan.steps || []).map(s => ({ step_id: s.step_id, module: s.module })),
      },
    });
  }

  /**
   * Log module execution
   */
  logModuleExecution(stepId: string, module: string, success: boolean, durationMs: number, executionId: string, error?: string): void {
    this.addLog({
      timestamp: new Date().toISOString(),
      event_type: 'module_execution',
      execution_id: executionId,
      details: {
        step_id: stepId,
        module,
        success,
        duration_ms: durationMs,
        error,
      },
    });
  }

  /**
   * Log AI Gateway call
   */
  logAIGatewayCall(role: string, model: string, success: boolean, tokensUsed?: number, executionId?: string): void {
    this.addLog({
      timestamp: new Date().toISOString(),
      event_type: 'ai_gateway_call',
      execution_id: executionId || 'unknown',
      details: {
        role,
        model,
        success,
        tokens_used: tokensUsed,
      },
    });
  }

  /**
   * Log guardrail result
   */
  logGuardrailResult(result: { passed: boolean; violations: string[]; warnings: string[] }, context: string, executionId?: string): void {
    this.addLog({
      timestamp: new Date().toISOString(),
      event_type: 'guardrail_check',
      execution_id: executionId || 'unknown',
      details: {
        context,
        passed: result.passed,
        violations: result.violations,
        warnings: result.warnings,
      },
    });
  }

  /**
   * Log response
   */
  logResponse(response: OrchestrationResponse): void {
    this.addLog({
      timestamp: new Date().toISOString(),
      event_type: 'response',
      execution_id: response.execution_id,
      details: {
        success: response.success,
        execution_time_ms: response.duration_ms,
        steps_completed: response.completed_steps,
        steps_failed: response.failed_steps,
        error: response.error,
      },
    });
  }

  /**
   * Get all logs
   */
  getLogs(executionId?: string): AuditLogEntry[] {
    if (executionId) {
      return this.logs.filter(log => log.execution_id === executionId);
    }
    return [...this.logs];
  }

  /**
   * Add log entry (with rotation)
   */
  private addLog(entry: AuditLogEntry): void {
    this.logs.push(entry);
    
    // Rotate if too many logs
    if (this.logs.length > this.MAX_LOGS) {
      this.logs = this.logs.slice(-this.MAX_LOGS);
    }
  }

  /**
   * Clear logs (for testing)
   */
  clearLogs(): void {
    this.logs = [];
  }
}












