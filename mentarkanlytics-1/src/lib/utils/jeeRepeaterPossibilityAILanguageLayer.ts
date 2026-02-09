/**
 * JEE REPEATER POSSIBILITY AI LANGUAGE LAYER
 * 
 * Orchestrates the "Pivot or Persevere" strategy for JEE Repeaters.
 * Focus: Drop year ROI, Skill-based hiring, College Tier vs. Branch.
 */

import { JEEPossibilityOutput, JEEDomainId, JeeRepeaterPossibilityInsights } from '../possibility/jee/types';
import { executeParallel } from '../ai/parallelExecution';
import { transformToJeePossibilityTone, injectJeePossibilityExample } from '../ai/jeePossibilityToneTransformer';
import { getJeePossibilityRealTimeData, JeePossibilityMarketData } from '../ai/jeePossibilityRealTimeData';
import { AIGateway } from '../orchestration/aiGateway';
import { parseAIResponse } from '../ai/jsonParsingUtils';
import { logger } from './logger';

function generateAIPrompt(data: JEEPossibilityOutput, studentName: string | null): string {
  const domainScores = data.domainScores;
  const topCategories = data.categories
    .filter(c => c.alignment === 'strong' || c.alignment === 'moderate')
    .slice(0, 3)
    .map(c => `- ${c.label} (${c.alignment}): ${c.why.join(', ')}`)
    .join('\n');

  return `You are a strategic, senior engineering mentor for a JEE Repeater.
  
  STUDENT: ${studentName || 'Repeater Student'}
  - Preparation Endurance: ${domainScores.preparation_endurance.score}/100 (${domainScores.preparation_endurance.band})
  - Engineering Learning Alignment: ${domainScores.engineering_learning_alignment.score}/100 (${domainScores.engineering_learning_alignment.band})
  - Pressure & Identity Load: ${domainScores.pressure_identity_load.score}/100 (${domainScores.pressure_identity_load.band})
  - Execution Stability: ${domainScores.execution_stability.score}/100 (${domainScores.execution_stability.band})
  - Career & Technical Orientation: ${domainScores.career_technical_orientation.score}/100 (${domainScores.career_technical_orientation.band})

  TOP RECOMMENDED PATHS:
  ${topCategories}

  CONTEXT:
  They have already dropped a year. They fear "wasting" time.
  They need validation that their technical skills > college tag.
  
  TASK:
  Generate insights that validate their effort. If rank is low, push for "Skills over College" mindset. If high, "Branch over College" or vice versa based on scores.
  Use "Top Recommended Paths" to frame the advice.
  Tone: "Senior Engineer to Junior" - practical, no-nonsense, encouraging.

  RETURN JSON ONLY:
  {
    "overallSummary": "string",
    "domainInsights": {
      "preparation_endurance": { "summary": "string", "strengths": ["string"], "considerations": ["string"] },
      "engineering_learning_alignment": { "summary": "string", "strengths": ["string"], "considerations": ["string"] },
      "pressure_identity_load": { "summary": "string", "strengths": ["string"], "considerations": ["string"] },
      "execution_stability": { "summary": "string", "strengths": ["string"], "considerations": ["string"] },
      "career_technical_orientation": { "summary": "string", "strengths": ["string"], "considerations": ["string"] }
    },
    "capabilityInsights": {
      "summary": "string",
      "highlights": ["string"]
    }
  }`;
}

async function fetchAIInsights(data: JEEPossibilityOutput, studentName: string | null): Promise<Partial<JeeRepeaterPossibilityInsights>> {
  const prompt = generateAIPrompt(data, studentName);
  const aiGateway = new AIGateway();

  try {
    const response = await aiGateway.callAI({
      role: 'explanation',
      prompt,
      model_preference: 'gemini', // Flash is faster and cheaper for this
    });

    if (!response.success || !response.content) {
      logger.error('[JEE Repeater Insights] AI call failed', new Error(response.error || 'No content'));
      return {};
    }

    // Use robust parsing utility with validation
    return parseAIResponse<Partial<JeeRepeaterPossibilityInsights>>(response.content, {
      logContext: 'JEE Repeater Insights',
      fallback: {}
    }) || {};
  } catch (e) {
    logger.error('[JEE Repeater Insights] Error in fetchAIInsights', e as Error);
    return {};
  }
}


async function synthesizeInsights(
  baseInsights: JeeRepeaterPossibilityInsights,
  marketData: JeePossibilityMarketData
): Promise<JeeRepeaterPossibilityInsights> {
  const transformed = transformToJeePossibilityTone(baseInsights, 'repeater');

  if (marketData) {
    transformed.marketReality = {
      cutoffs: `Market Reality: Tier-1 College Cutoffs ~${marketData.current_cutoffs.jee_main_iiit_cs}. If you missed this, focus on skills.`,
      alternative_options: [
        `Robotics Growth: ${marketData.tech_trends.robotics_growth}`,
        `Core Eng Scope: ${marketData.tech_trends.core_engineering_scope}`
      ]
    };
    transformed.overallSummary += ` **Success Story:** ${marketData.success_stories[1]}`;
  }

  transformed.overallSummary = injectJeePossibilityExample(transformed.overallSummary, 'repeater', 'skill_over_college');

  return transformed;
}

export async function generateJeeRepeaterPossibilityInsights(
  data: JEEPossibilityOutput,
  studentName: string | null
): Promise<JeeRepeaterPossibilityInsights> {
  try {
    const perplexityPromise = getJeePossibilityRealTimeData();

    // Use the refactored AI fetcher that uses AIGateway and robust parsing
    const aiInsightPromise = fetchAIInsights(data, studentName);

    // Run AI and research in parallel
    const [partial, marketData] = await Promise.all([
      aiInsightPromise,
      perplexityPromise
    ]);

    const fallback = getFallbackInsights();
    let baseInsights: JeeRepeaterPossibilityInsights = fallback;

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
    logger.error('Error generating JEE Repeater possibility insights', error as Error);
    return getFallbackInsights();
  }
}

function getFallbackInsights(): JeeRepeaterPossibilityInsights {
  return {
    overallSummary: "Your technical aptitude is valuable, regardless of the exam outcome. Let's plan your skill acquisition.",
    domainInsights: {
      preparation_endurance: { summary: "Tested resilience.", strengths: ["Persistence"], considerations: ["Fatigue"] },
      engineering_learning_alignment: { summary: "Technical mind.", strengths: ["Problem Solving"], considerations: ["Theory vs Practice"] },
      pressure_identity_load: { summary: "High stakes.", strengths: ["Determination"], considerations: ["Self-worth"] },
      execution_stability: { summary: "Needs routine.", strengths: ["Experience"], considerations: ["Consistency"] },
      career_technical_orientation: { summary: "Engineering fit.", strengths: ["Innovation"], considerations: ["Role mismatch"] }
    },
    capabilityInsights: {
      summary: "You have developed grit and analytical thinking.",
      highlights: ["Resilience", "Analysis"]
    }
  };
}
