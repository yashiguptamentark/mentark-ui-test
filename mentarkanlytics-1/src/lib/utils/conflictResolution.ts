/**
 * CONFLICT RESOLUTION ENGINE
 * 
 * Detects conflicting signals and applies resolution rules.
 * 
 * Principle: Rules decide outcomes, not AI.
 */

import { TagExtraction } from '../types/signals';
import { SignalBands } from '../types/signals';
import { ConflictFlags, ConflictFlag } from '../types/signals';

/**
 * Detect conflicts in tag extractions
 */
export function detectConflicts(
  tagExtractions: TagExtraction[],
  signalBands: SignalBands
): ConflictFlags {
  const conflicts: ConflictFlag[] = [];

  // Conflict 1: Opposing stress tags
  const stressTags = tagExtractions.filter(t => 
    t.tag === 'high_stress' || t.tag === 'low_stress'
  );
  if (stressTags.length > 1) {
    const hasHigh = stressTags.some(t => t.tag === 'high_stress');
    const hasLow = stressTags.some(t => t.tag === 'low_stress');
    if (hasHigh && hasLow) {
      conflicts.push({
        type: 'contradictory_stress',
        description: 'Conflicting stress indicators detected (high_stress + low_stress)',
        severity: 'medium',
        affectedModules: ['mindset'],
        resolution: 'Resolved by averaging: using mindset score as primary indicator'
      });
    }
  }

  // Conflict 2: High mock scores but low accuracy
  const highMock = tagExtractions.find(t => t.tag === 'high_mock_score');
  const lowAccuracy = tagExtractions.find(t => t.tag === 'low_accuracy');
  if (highMock && lowAccuracy) {
    conflicts.push({
      type: 'score_accuracy_mismatch',
      description: 'High mock scores but low accuracy suggests guessing behavior',
      severity: 'high',
      affectedModules: ['rank', 'academic'],
      resolution: 'Rank prediction adjusted downward; focus on accuracy over speed'
    });
  }

  // Conflict 3: Strong cognitive but weak academic
  if (signalBands.cognitive >= 70 && signalBands.academic < 40) {
    conflicts.push({
      type: 'cognitive_academic_gap',
      description: 'Strong cognitive abilities but weak academic foundation',
      severity: 'medium',
      affectedModules: ['academic', 'cognitive'],
      resolution: 'Cognitive strength suggests high improvement potential with focused study'
    });
  }

  // Conflict 4: High consistency but poor retention
  const highConsistency = tagExtractions.find(t => t.tag === 'high_consistency');
  const poorRetention = tagExtractions.find(t => t.tag === 'poor_retention');
  if (highConsistency && poorRetention) {
    conflicts.push({
      type: 'consistency_retention_mismatch',
      description: 'High study consistency but poor retention suggests ineffective study methods',
      severity: 'high',
      affectedModules: ['habits', 'academic'],
      resolution: 'Recommend active recall and spaced repetition techniques'
    });
  }

  // Conflict 5: Volatile scores but stable mindset
  const volatileScores = tagExtractions.find(t => t.tag === 'volatile_scores');
  const stableMindset = signalBands.mindset >= 70;
  if (volatileScores && stableMindset) {
    conflicts.push({
      type: 'score_stability_mindset_mismatch',
      description: 'Volatile scores despite stable mindset suggests knowledge gaps, not stress',
      severity: 'medium',
      affectedModules: ['rank', 'mindset'],
      resolution: 'Focus on knowledge building rather than stress management'
    });
  }

  // Conflict 6: Strong pattern recognition but weak multi-concept
  const patternRecognizer = tagExtractions.find(t => t.tag === 'pattern_recognizer');
  const weakMultiConcept = tagExtractions.find(t => t.tag === 'weak_multi_concept');
  if (patternRecognizer && weakMultiConcept) {
    conflicts.push({
      type: 'pattern_multi_concept_mismatch',
      description: 'Strong pattern recognition but weak multi-concept integration',
      severity: 'low',
      affectedModules: ['cognitive'],
      resolution: 'Bridge gap by practicing integrated problem-solving'
    });
  }

  // Conflict 7: High guessing but high accuracy
  const highGuessing = tagExtractions.find(t => t.tag === 'high_guessing');
  const highAccuracy = tagExtractions.find(t => t.tag === 'high_accuracy');
  if (highGuessing && highAccuracy) {
    conflicts.push({
      type: 'guessing_accuracy_paradox',
      description: 'High guessing frequency but high accuracy suggests strategic guessing or overconfidence',
      severity: 'medium',
      affectedModules: ['academic', 'rank'],
      resolution: 'Monitor accuracy trends; may indicate lucky guessing or strong intuition'
    });
  }

  // Conflict 8: Panic prone but resilient
  const panicProne = tagExtractions.find(t => t.tag === 'panic_prone');
  const resilient = tagExtractions.find(t => t.tag === 'resilient');
  if (panicProne && resilient) {
    conflicts.push({
      type: 'panic_resilience_contradiction',
      description: 'Panic-prone but resilient suggests situational stress triggers',
      severity: 'medium',
      affectedModules: ['mindset'],
      resolution: 'Identify specific triggers; resilience suggests good recovery capacity'
    });
  }

  return {
    hasConflicts: conflicts.length > 0,
    conflicts
  };
}

/**
 * Apply conflict resolution rules to signal bands
 */
export function resolveConflicts(
  signalBands: SignalBands,
  conflictFlags: ConflictFlags
): SignalBands {
  // Start with original signals
  const resolved = { ...signalBands };

  // Apply resolution rules for each conflict
  for (const conflict of conflictFlags.conflicts) {
    switch (conflict.type) {
      case 'score_accuracy_mismatch':
        // Reduce rank potential if guessing is detected
        resolved.rank = Math.max(0, resolved.rank - 10);
        break;

      case 'cognitive_academic_gap':
        // Boost academic potential based on cognitive strength
        resolved.academic = Math.min(100, resolved.academic + 5);
        break;

      case 'consistency_retention_mismatch':
        // Slight reduction in habits score
        resolved.habits = Math.max(0, resolved.habits - 5);
        break;

      case 'guessing_accuracy_paradox':
        // Slight reduction in academic score (may be overconfident)
        resolved.academic = Math.max(0, resolved.academic - 3);
        break;

      // Other conflicts don't require signal adjustment
      // They're informational flags for AI to explain
    }
  }

  return resolved;
}

