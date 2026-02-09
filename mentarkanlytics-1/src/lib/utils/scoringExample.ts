/**
 * SIGNAL AGGREGATION ENGINE USAGE EXAMPLE
 * 
 * This file demonstrates how to use the new signal-based architecture
 * with actual diagnostic responses.
 */

import { aggregateSignalsFromResponses } from './signalAggregationEngine';
import { predictRank, formatRankPrediction } from './rankPredictor';
import { generateInsightsFromSignals } from './aiLanguageLayer';
import { jee11thDiagnosticQuestions } from '../data/jee-11th-diagnostic-questions';
import { neet11thDiagnosticQuestions } from '../data/neet-11th-diagnostic-questions';

/**
 * Example: Process JEE diagnostic with new architecture
 */
export async function exampleJEESignalProcessing() {
  // Sample responses (user selected options)
  const responses: Record<string, string> = {
    '1': 'mathematics',        // Selected "Mathematics" -> tags: ["strong_math"]
    '2': 'physics',          // Selected "Physics" -> tags: ["weak_physics"]
    '3': 'very_strong',      // Selected "Very strong" -> tags: ["good_retention"]
    '4': 'controlled',       // Selected "Under control" -> tags: ["concept_clear"]
    '5': 'fast_confident',   // Selected "Fast + confident" -> tags: ["strong_math", "fast_problem_solving"]
    // ... more responses
  };

  // Step 1: Aggregate signals (RULES-BASED)
  const finalSignals = aggregateSignalsFromResponses(
    responses,
    jee11thDiagnosticQuestions,
    {
      examType: "jee",
      timestamp: new Date().toISOString()
    }
  );

  console.log('JEE Signal Bands:');
  console.log(`Academic: ${finalSignals.signalBands.academic}/100`);
  console.log(`Cognitive: ${finalSignals.signalBands.cognitive}/100`);
  console.log(`Mindset: ${finalSignals.signalBands.mindset}/100`);
  console.log(`Habits: ${finalSignals.signalBands.habits}/100`);
  console.log(`Rank Potential: ${finalSignals.signalBands.rank}/100`);

  if (finalSignals.conflictFlags.hasConflicts) {
    console.log('\nConflicts Detected:');
    finalSignals.conflictFlags.conflicts.forEach(c => {
      console.log(`- ${c.type}: ${c.description} (${c.severity})`);
    });
  }

  // Step 2: Predict rank (uses signals, not raw answers)
  const rankPrediction = predictRank(
    finalSignals.signalBands,
    'jee',
    finalSignals.tagExtractions,
    false // hasMockScores
  );

  const formatted = formatRankPrediction(rankPrediction);
  console.log('\nRank Prediction:');
  console.log(formatted.mainPrediction);
  console.log(formatted.confidence);
  console.log(formatted.risk);

  // Step 3: Generate AI insights (ONLY receives signals)
  const { insights: aiInsights, costTracking } = await generateInsightsFromSignals(finalSignals);
  console.log('\nAI Insights:');
  console.log(`Academic Summary: ${aiInsights.academicInsights.summary}`);
  console.log(`Cognitive Profile: ${aiInsights.cognitiveInsights.profile}`);
  console.log(`\nAI Cost: $${costTracking.totalCost.toFixed(6)}`);

  return { finalSignals, rankPrediction, aiInsights, costTracking };
}

/**
 * Example: Process NEET diagnostic with new architecture
 */
export async function exampleNEETSignalProcessing() {
  const responses: Record<string, string> = {
    '1': 'biology',          // Selected "Biology" -> tags: ["strong_biology"]
    '2': 'physics',          // Selected "Physics" -> tags: ["weak_physics"]
    '3': 'strong',          // Selected "Strong" -> tags: ["good_retention"]
    // ... more responses
  };

  const finalSignals = aggregateSignalsFromResponses(
    responses,
    neet11thDiagnosticQuestions,
    {
      examType: "neet",
      timestamp: new Date().toISOString()
    }
  );

  const rankPrediction = predictRank(
    finalSignals.signalBands,
    'neet',
    finalSignals.tagExtractions,
    false
  );

  const { insights: aiInsights, costTracking } = await generateInsightsFromSignals(finalSignals);

  return { finalSignals, rankPrediction, aiInsights, costTracking };
}

