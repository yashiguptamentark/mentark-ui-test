/**
 * SIGNAL AGGREGATION ENGINE
 * 
 * Rules-based system that converts raw answers into signal bands.
 * 
 * Key Principles:
 * - Questions define data
 * - Signals define intelligence
 * - Rules decide outcomes
 * - Everything is explainable and traceable
 */

import { Question } from '../data/jee-11th-diagnostic-questions';
import { getTagDefinition } from '../data/tagDictionary';
import { countTagOccurrences } from './tagValidator';
import { SignalBands, TagExtraction, FinalSignals, UserContext } from '../types/signals';
import { detectConflicts, resolveConflicts } from './conflictResolution';

/**
 * Clamp a value between min and max
 */
function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

/**
 * Extract tags from user responses
 */
export function extractTagsFromResponses(
  responses: Record<string, string | string[]>,
  questions: Question[]
): TagExtraction[] {
  // Extract all tags from responses
  const allTags: string[] = [];
  const tagToQuestions: Record<string, string[]> = {};

  for (const [questionId, selectedValue] of Object.entries(responses)) {
    // Find the question
    const question = questions.find(q => q.id === questionId);
    if (!question) continue;

    // Handle both single and multi-select responses
    const selectedValues = Array.isArray(selectedValue) ? selectedValue : [selectedValue];
    
    for (const value of selectedValues) {
      // Find the selected option
      const selectedOption = question.options.find(opt => opt.value === value);
      if (!selectedOption || !selectedOption.tags) continue;

      // Add all tags from the selected option
      for (const tag of selectedOption.tags) {
        allTags.push(tag);
        
        // Track which questions contributed this tag
        if (!tagToQuestions[tag]) {
          tagToQuestions[tag] = [];
        }
        if (!tagToQuestions[tag].includes(questionId)) {
          tagToQuestions[tag].push(questionId);
        }
      }
    }
  }

  // Count tag occurrences
  const tagCounts = countTagOccurrences(allTags);

  // Build tag extractions
  const extractions: TagExtraction[] = [];
  for (const [tag, count] of Object.entries(tagCounts)) {
    extractions.push({
      tag,
      count,
      sourceQuestionIds: tagToQuestions[tag] || []
    });
  }

  return extractions;
}

/**
 * Calculate signal band for a specific module
 */
function calculateModuleSignal(
  module: 'academic' | 'cognitive' | 'mindset' | 'habits' | 'rank',
  tagExtractions: TagExtraction[]
): number {
  const BASE_SCORE = 50; // Neutral starting point
  let rawScore = BASE_SCORE;

  for (const extraction of tagExtractions) {
    const tagDef = getTagDefinition(extraction.tag);
    if (!tagDef) continue;

    // Check if this tag affects the target module
    if (tagDef.affectedModules.includes(module)) {
      // Apply weight × count
      const impact = tagDef.defaultWeight * extraction.count;
      rawScore += impact;
    }
  }

  // Clamp to 0-100 range
  return clamp(rawScore, 0, 100);
}

/**
 * Aggregate signals from tag extractions
 */
export function aggregateSignals(tagExtractions: TagExtraction[]): SignalBands {
  return {
    academic: calculateModuleSignal('academic', tagExtractions),
    cognitive: calculateModuleSignal('cognitive', tagExtractions),
    mindset: calculateModuleSignal('mindset', tagExtractions),
    habits: calculateModuleSignal('habits', tagExtractions),
    rank: calculateModuleSignal('rank', tagExtractions)
  };
}

/**
 * Main signal aggregation function: Convert raw answers to final signals
 */
export function aggregateSignalsFromResponses(
  responses: Record<string, string | string[]>,
  questions: Question[],
  userContext: UserContext
): FinalSignals {
  // Step 1: Extract tags from responses
  const tagExtractions = extractTagsFromResponses(responses, questions);

  // Step 2: Aggregate signals (rules-based)
  const signalBands = aggregateSignals(tagExtractions);

  // Step 3: Detect conflicts (rules-based)
  const conflictFlags = detectConflicts(tagExtractions, signalBands);

  // Step 4: Resolve conflicts (rules-based)
  const resolvedSignalBands = resolveConflicts(signalBands, conflictFlags);

  // Step 5: Build tag weights map for transparency
  const tagWeightsUsed: Record<string, number> = {};
  for (const extraction of tagExtractions) {
    const tagDef = getTagDefinition(extraction.tag);
    if (tagDef) {
      tagWeightsUsed[extraction.tag] = tagDef.defaultWeight;
    }
  }

  // Step 6: Build calculation details
  const calculationDetails = {
    version: '2.0',
    tagWeightsUsed,
    formula: 'base_50 + sum(tag_weight × count)',
    normalization: 'clamp(0, 100)'
  };

  return {
    signalBands: resolvedSignalBands,
    conflictFlags,
    tagExtractions,
    userContext,
    calculationDetails
  };
}

/**
 * Legacy compatibility: Convert old DiagnosticScores to SignalBands
 */
export function convertScoresToSignals(scores: {
  academicStrengthScore: number;
  cognitiveBlueprintScore: number;
  examMindsetScore: number;
  studyHabitScore: number;
  rankPotentialScore: number;
}): SignalBands {
  return {
    academic: scores.academicStrengthScore,
    cognitive: scores.cognitiveBlueprintScore,
    mindset: scores.examMindsetScore,
    habits: scores.studyHabitScore,
    rank: scores.rankPotentialScore
  };
}

