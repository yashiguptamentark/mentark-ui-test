/**
 * NEET REPEATER POSSIBILITY AI LANGUAGE LAYER
 * 
 * Orchestrates the "Pivot or Persevere" strategy for Repeaters.
 * Focus: High empathy, validation of "wasted year" fears, and strategic clarity.
 */

import { NEETPossibilityOutput, NEETDomainId, NeetRepeaterPossibilityInsights } from '../possibility/neet/types';
import { executeParallel } from '../ai/parallelExecution';
import { transformToNeetPossibilityTone, injectNeetPossibilityExample } from '../ai/neetPossibilityToneTransformer';
import { getNeetPossibilityRealTimeData, NeetPossibilityMarketData } from '../ai/neetPossibilityRealTimeData';
import { AIGateway } from '../orchestration/aiGateway';
import { parseAIResponse } from '../ai/jsonParsingUtils';
import { logger } from './logger';

function generateAIPrompt(data: NEETPossibilityOutput, studentName: string | null): string {
  const domainScores = data.domainScores;
  const confidenceScore = data.metadata.confidence_score;
  const topCategories = data.categories
    .filter(c => c.alignment === 'strong' || c.alignment === 'moderate')
    .slice(0, 3)
    .map(c => `- ${c.label} (${c.alignment}): ${c.why.join(', ')}`)
    .join('\n');

  return `You are an empathetic, "Big Brother/Sister" mentor for a NEET Repeater.
  
  STUDENT: ${studentName || 'Repeater Student'}
  - Preparation Endurance: ${domainScores.preparation_endurance.score}/100 (${domainScores.preparation_endurance.band})
  - Medical Learning Alignment: ${domainScores.medical_learning_alignment.score}/100 (${domainScores.medical_learning_alignment.band})
  - Pressure & Identity Load: ${domainScores.pressure_identity_load.score}/100 (${domainScores.pressure_identity_load.band})
  - Execution Stability: ${domainScores.execution_stability.score}/100 (${domainScores.execution_stability.band})
  - Human & Career Orientation: ${domainScores.human_career_orientation.score}/100 (${domainScores.human_career_orientation.band})
  - Confidence: ${(confidenceScore * 100).toFixed(0)}%

  TOP RECOMMENDED PATHS:
  ${topCategories}

  CONTEXT:
  They have already dropped a year. They fear they "wasted" time.
  They need validation that their effort built *transferable skills* (resilience, discipline, bio-knowledge).
  
  TASK:
  Generate insights that validate their struggle but offer a clear path forward (either another attempt OR a confident pivot).
  Use the "Top Recommended Paths" to suggest concrete alternatives if needed.
  Tone: Deeply empathetic but firm on reality. "Your worth is not your rank."

  RETURN JSON ONLY:
  {
    "overallSummary": "string",
    "domainInsights": {
      "preparation_endurance": { "summary": "string", "strengths": ["string"], "considerations": ["string"] },
      "medical_learning_alignment": { "summary": "string", "strengths": ["string"], "considerations": ["string"] },
      "pressure_identity_load": { "summary": "string", "strengths": ["string"], "considerations": ["string"] },
      "execution_stability": { "summary": "string", "strengths": ["string"], "considerations": ["string"] },
      "human_career_orientation": { "summary": "string", "strengths": ["string"], "considerations": ["string"] }
    },
    "capabilityInsights": {
      "summary": "string",
      "highlights": ["string"]
    }
  }`;
}


async function fetchAIInsights(data: NEETPossibilityOutput, studentName: string | null): Promise<Partial<NeetRepeaterPossibilityInsights>> {
  const prompt = generateAIPrompt(data, studentName);
  const aiGateway = new AIGateway();

  try {
    const response = await aiGateway.callAI({
      role: 'explanation',
      prompt,
      model_preference: 'gemini',
    });

    if (!response.success || !response.content) {
      logger.error('[NEET Repeater Insights] AI call failed', new Error(response.error || 'No content'));
      return {};
    }

    // Use robust parsing utility with validation
    return parseAIResponse<Partial<NeetRepeaterPossibilityInsights>>(response.content, {
      logContext: 'NEET Repeater Insights',
      fallback: {}
    }) || {};
  } catch (e) {
    logger.error('[NEET Insights] Error in fetchAIInsights', e as Error);
    return {};
  }
}


async function synthesizeInsights(
  baseInsights: NeetRepeaterPossibilityInsights,
  marketData: NeetPossibilityMarketData
): Promise<NeetRepeaterPossibilityInsights> {
  const transformed = transformToNeetPossibilityTone(baseInsights, 'repeater');

  if (marketData) {
    transformed.marketReality = {
      cutoffs: `Reality Check: Govt MBBS ~${marketData.current_cutoffs.govt_mbbs_general}. If you are far from this, consider pivots.`,
      alternative_options: [
        `Clinical Psychology Demand: ${marketData.alternative_careers.clinical_psychology_demand}`,
        `Pharma Entry: ${marketData.alternative_careers.pharma_entry_salary}`
      ]
    };
    transformed.overallSummary += ` **Success Story:** ${marketData.success_stories[1]}`;
  }

  // Inject Repeater-specific example
  transformed.overallSummary = injectNeetPossibilityExample(transformed.overallSummary, 'repeater', 'resilience');

  return transformed;
}

export async function generateNeetRepeaterPossibilityInsights(
  data: NEETPossibilityOutput,
  studentName: string | null
): Promise<NeetRepeaterPossibilityInsights> {
  try {
    const perplexityPromise = getNeetPossibilityRealTimeData();

    // Use the refactored AI fetcher that uses AIGateway and robust parsing
    const aiInsightPromise = fetchAIInsights(data, studentName);

    // Run AI and research in parallel
    const [partial, marketData] = await Promise.all([
      aiInsightPromise,
      perplexityPromise
    ]);

    const fallback = getFallbackInsights();
    let baseInsights: NeetRepeaterPossibilityInsights = fallback;

    if (partial && Object.keys(partial).length > 0) {
      baseInsights = {
        ...fallback,
        ...partial,
        domainInsights: {
          ...fallback.domainInsights,
          ...(partial.domainInsights || {})
        },
        capabilityInsights: {
          ...fallback.capabilityInsights,
          ...(partial.capabilityInsights || {})
        }
      };
    }

    return await synthesizeInsights(baseInsights, marketData);

  } catch (error) {
    logger.error('Error generating repeater possibility insights', error as Error);
    return getFallbackInsights();
  }
}

function getFallbackInsights(): NeetRepeaterPossibilityInsights {
  return {
    overallSummary: "Your resilience is your biggest asset. Let's analyze your next move.",
    domainInsights: {
      preparation_endurance: { summary: "Endurance tested.", strengths: ["Persistence"], considerations: ["Fatigue"] },
      medical_learning_alignment: { summary: "Strong base.", strengths: ["Knowledge"], considerations: ["Application"] },
      pressure_identity_load: { summary: "High pressure.", strengths: ["Courage"], considerations: ["Self-worth"] },
      execution_stability: { summary: "Needs consistency.", strengths: ["Experience"], considerations: ["Routine"] },
      human_career_orientation: { summary: "Helper mindset.", strengths: ["Compassion"], considerations: ["Burnout"] }
    },
    capabilityInsights: {
      summary: "You have gained valuable life experience.",
      highlights: ["Resilience", "Maturity"]
    }
  };
}
