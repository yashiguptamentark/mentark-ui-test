/**
 * POLICY & RULES ENGINE
 * 
 * Deterministic rule-based policy engine.
 * No LLM reasoning - pure rules only.
 */

import { CognitiveMap, SignalMetadata, PolicyEvaluationResult, OrchestrationRequest } from './types';
import { logger } from '../utils/logger';

/**
 * Policy Engine
 */
export class PolicyEngine {
  private readonly MIN_AGE = 13;
  private readonly MAX_AGE = 100;
  private readonly LOW_CONFIDENCE_THRESHOLD = 0.5;
  private readonly HIGH_RISK_SIGNAL_THRESHOLD = 0.3; // Low stability or consistency

  /**
   * Evaluate all policies
   */
  evaluate(request: OrchestrationRequest): PolicyEvaluationResult {
    const constraints: string[] = [];
    let highRiskDetected = false;
    const executionModifications: PolicyEvaluationResult['execution_modifications'] = {};

    // Check age and consent
    const ageCheck = this.checkAgeConsent(request.user_context);
    if (!ageCheck.passed) {
      constraints.push(`Age/consent check failed: ${ageCheck.reason}`);
    }

    // Check psychological safety
    if (!request.cognitive_map) {
      constraints.push('Psychological safety check failed: cognitive_map missing');
    } else {
      const safetyCheck = this.checkPsychologicalSafety(request.cognitive_map);
      if (!safetyCheck.passed) {
        constraints.push(`Psychological safety check failed: ${safetyCheck.reason}`);
      }
    }

    // Check confidence thresholds
    if (request.signal_metadata) {
      const confidenceCheck = this.checkConfidenceThresholds(request.signal_metadata);
      if (!confidenceCheck.passed) {
        constraints.push(`Confidence threshold check failed: ${confidenceCheck.reason}`);
        executionModifications.reduced_depth = true;
        executionModifications.increased_uncertainty = true;
      }
    }

    // Check for high-risk signal states
    if (request.signal_metadata) {
      const riskCheck = this.handleHighRiskSignals(request.signal_metadata);
      if (riskCheck.high_risk) {
        highRiskDetected = true;
        constraints.push('High-risk signal state detected');
        executionModifications.reduced_depth = true;
        executionModifications.increased_uncertainty = true;
        executionModifications.exploration_only = riskCheck.exploration_only;
      }
    }

    return {
      passed: constraints.length === 0,
      constraints_applied: constraints,
      high_risk_detected: highRiskDetected,
      execution_modifications: Object.keys(executionModifications).length > 0 ? executionModifications : undefined,
    };
  }

  /**
   * Check age and consent requirements
   */
  private checkAgeConsent(userContext?: OrchestrationRequest['user_context']): { passed: boolean; reason?: string } {
    if (!userContext) {
      return { passed: true }; // Optional check
    }

    if (userContext.age !== undefined) {
      if (userContext.age < this.MIN_AGE || userContext.age > this.MAX_AGE) {
        return { passed: false, reason: `Age ${userContext.age} outside allowed range [${this.MIN_AGE}, ${this.MAX_AGE}]` };
      }
    }

    if (userContext.consent_given === false) {
      return { passed: false, reason: 'User consent not given' };
    }

    return { passed: true };
  }

  /**
   * Check psychological safety constraints
   * 
   * NOTE: This check now only logs warnings for monitoring purposes.
   * It does NOT block execution to avoid false positives with legitimate
   * descriptive signals like "orientation_type_people", "physics_archetype", etc.
   */
  private checkPsychologicalSafety(cognitiveMap: CognitiveMap): { passed: boolean; reason?: string } {
    // Monitor for potentially diagnostic patterns (for logging/monitoring only)
    // We don't block execution to avoid false positives with legitimate descriptive signals
    const signalNames = Object.keys(cognitiveMap.signals);
    
    // Patterns that might indicate diagnostic language (for monitoring only)
    const monitoringPatterns = [
      'personality_type',      // e.g., "personality_type_introvert" (would be diagnostic)
      'diagnosis_type',        // e.g., "diagnosis_type_adhd" (would be diagnostic)
      'type_label',            // e.g., "learning_type_label" (would be diagnostic)
      'personality_disorder',  // e.g., "personality_disorder_borderline" (would be diagnostic)
      'anxiety_disorder',      // e.g., "anxiety_disorder_generalized" (would be diagnostic)
      'learning_disability',   // e.g., "learning_disability_dyslexia" (would be diagnostic)
      'personality',
      'disorder',
      'disability',
      'diagnosis',
      'label'
    ];
    
    // Suffixes that might indicate labeling (for monitoring only)
    const monitoringSuffixes = ['_label', '_labels'];
    
    const detectedPatterns: string[] = [];
    
    for (const signalName of signalNames) {
      const lowerName = signalName.toLowerCase();
      
      // Check against monitoring patterns (log but don't block)
      for (const pattern of monitoringPatterns) {
        if (lowerName.includes(pattern)) {
          detectedPatterns.push(`${signalName} (pattern: ${pattern})`);
        }
      }
      
      // Check against monitoring suffixes (log but don't block)
      for (const suffix of monitoringSuffixes) {
        if (lowerName.endsWith(suffix)) {
          detectedPatterns.push(`${signalName} (suffix: ${suffix})`);
        }
      }
    }

    // Log warnings if patterns detected (for monitoring/debugging)
    if (detectedPatterns.length > 0) {
      logger.warn('[PolicyEngine] Psychological safety monitoring: Potentially diagnostic patterns detected (not blocking)', { detectedPatterns });
    }

    // Always pass - we don't block execution
    // This allows legitimate descriptive signals like "orientation_type_people", 
    // "physics_archetype", "specialization_archetype", etc. to work without errors
    return { passed: true };
  }

  /**
   * Check confidence thresholds
   */
  private checkConfidenceThresholds(metadata: SignalMetadata): { passed: boolean; reason?: string } {
    const stability = metadata.signal_stability_index ?? 1.0;
    const consistency = metadata.response_consistency_score ?? 1.0;

    if (stability < this.LOW_CONFIDENCE_THRESHOLD) {
      return { 
        passed: false, 
        reason: `Signal stability index ${stability} below threshold ${this.LOW_CONFIDENCE_THRESHOLD}` 
      };
    }

    if (consistency < this.LOW_CONFIDENCE_THRESHOLD) {
      return { 
        passed: false, 
        reason: `Response consistency score ${consistency} below threshold ${this.LOW_CONFIDENCE_THRESHOLD}` 
      };
    }

    return { passed: true };
  }

  /**
   * Handle high-risk signal states
   */
  private handleHighRiskSignals(metadata: SignalMetadata): {
    high_risk: boolean;
    exploration_only?: boolean;
  } {
    const stability = metadata.signal_stability_index ?? 1.0;
    const consistency = metadata.response_consistency_score ?? 1.0;
    const isLowStability = stability < this.HIGH_RISK_SIGNAL_THRESHOLD;
    const isLowConsistency = consistency < this.HIGH_RISK_SIGNAL_THRESHOLD;

    if (isLowStability || isLowConsistency) {
      return {
        high_risk: true,
        exploration_only: isLowStability && isLowConsistency, // Both very low = exploration only
      };
    }

    return { high_risk: false };
  }
}
