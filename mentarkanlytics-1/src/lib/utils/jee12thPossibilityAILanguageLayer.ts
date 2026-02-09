/**
 * JEE 12TH POSSIBILITY AI LANGUAGE LAYER
 * 
 * Orchestrates the "Strategic Optimizer" strategy for 12th graders.
 * Focus: Boards vs. JEE Main balance, College Tiering, Branch Strategy.
 */

import { JEEPossibilityOutput, JEEDomainId, Jee12thPossibilityInsights } from '../possibility/jee/types';
import { executeParallel } from '../ai/parallelExecution';
import { transformToJeePossibilityTone, injectJeePossibilityExample } from '../ai/jeePossibilityToneTransformer';
import { getJeePossibilityRealTimeData, JeePossibilityMarketData } from '../ai/jeePossibilityRealTimeData';
import { AIGateway } from '../orchestration/aiGateway';
import { parseAIResponse } from '../ai/jsonParsingUtils';
import { logger } from './logger';

function generateOpenAIPrompt(data: JEEPossibilityOutput, studentName: string | null): string {
  const domainScores = data.domainScores;
  const builtCards = data.builtCards;
  const topCategories = data.categories
    .filter(c => c.alignment === 'strong' || c.alignment === 'moderate')
    .slice(0, 3)
    .map(c => `- ${c.label} (${c.alignment}): ${c.why.join(', ')}`)
    .join('\n');

  return `You are a strategic, data-driven career coach for a Class 12 Engineering student.
  
  STUDENT: ${studentName || 'Class 12 Student'}
  - Preparation Endurance: ${domainScores.preparation_endurance.score}/100 (${domainScores.preparation_endurance.band})
  - Engineering Learning Alignment: ${domainScores.engineering_learning_alignment.score}/100 (${domainScores.engineering_learning_alignment.band})
  - Pressure & Identity Load: ${domainScores.pressure_identity_load.score}/100 (${domainScores.pressure_identity_load.band})
  - Execution Stability: ${domainScores.execution_stability.score}/100 (${domainScores.execution_stability.band})
  - Career & Technical Orientation: ${domainScores.career_technical_orientation.score}/100 (${domainScores.career_technical_orientation.band})

  TOP RECOMMENDED PATHS:
  ${topCategories}

  CAPABILITIES:
  ${builtCards.map((c, i) => `${i + 1}. ${c.title}`).join(', ')}

  TASK:
  Generate strategic insights. If scores are low, focus on "Tier 2/3 College Strategy" or "Skill-based pivots". If high, focus on "Rank Optimization".
  Use the "Top Recommended Paths" to suggest specific directions.
  Tone: "Engineer your career" - analytical, objective, forward-looking.

  RETURN JSON ONLY:
  {
    "overallSummary": "string (2-3 sentences)",
    "domainInsights": {
      "preparation_endurance": { "summary": "...", "strengths": ["..."], "considerations": ["..."] },
      "engineering_learning_alignment": { "summary": "...", "strengths": ["..."], "considerations": ["..."] },
      "pressure_identity_load": { "summary": "...", "strengths": ["..."], "considerations": ["..."] },
      "execution_stability": { "summary": "...", "strengths": ["..."], "considerations": ["..."] },
      "career_technical_orientation": { "summary": "...", "strengths": ["..."], "considerations": ["..."] }
    },
    "capabilityInsights": {
      "summary": "...",
      "highlights": ["..."]
    }
  }`;
}

async function generateInsightsWithOpenAI(data: JEEPossibilityOutput, studentName: string | null): Promise<Partial<Jee12thPossibilityInsights>> {
  const prompt = generateOpenAIPrompt(data, studentName);

  try {
    const gateway = new AIGateway();
    const response = await gateway.callAI({
      provider: 'openai',
      model: 'gpt-4o',
      role: 'coach',
      prompt: prompt
    });

    if (!response.success || !response.content) {
      logger.error('[JEE 12th OpenAI] AI call failed', new Error(response.error || 'No content'));
      return {};
    }

    return parseAIResponse<Partial<Jee12thPossibilityInsights>>(response.content, {
      logContext: 'JEE 12th OpenAI',
      fallback: {}
    }) || {};
  } catch (e) {
    logger.error('[JEE 12th OpenAI] Error in generateInsightsWithOpenAI', e as Error);
    return {};
  }
}

async function generateInsightsWithGemini(data: JEEPossibilityOutput, studentName: string | null): Promise<Partial<Jee12thPossibilityInsights>> {
  const prompt = generateOpenAIPrompt(data, studentName);

  try {
    const gateway = new AIGateway();
    const response = await gateway.callAI({
      provider: 'gemini',
      model: 'gemini-1.5-flash',
      role: 'coach',
      prompt: prompt
    });

    if (!response.success || !response.content) {
      logger.error('[JEE 12th Gemini] AI call failed', new Error(response.error || 'No content'));
      return {};
    }

    return parseAIResponse<Partial<Jee12thPossibilityInsights>>(response.content, {
      logContext: 'JEE 12th Gemini',
      fallback: {}
    }) || {};
  } catch (e) {
    logger.error('[JEE 12th Gemini] Error in generateInsightsWithGemini', e as Error);
    return {};
  }
}

async function synthesizeInsights(
  baseInsights: Jee12thPossibilityInsights,
  marketData: JeePossibilityMarketData
): Promise<Jee12thPossibilityInsights> {
  const transformed = transformToJeePossibilityTone(baseInsights, '12th');

  if (marketData) {
    transformed.marketReality = {
      cutoffs: `Market Stats: NIT CS ~${marketData.current_cutoffs.jee_main_nit_cs}. Top State Colleges ~${marketData.current_cutoffs.state_govt_top_colleges}`,
      alternative_options: [
        `AI/ML Demand: ${marketData.tech_trends.ai_ml_demand}`,
        `Full Stack Salary: ${marketData.tech_trends.full_stack_salary}`
      ]
    };
    transformed.overallSummary += ` **Industry Context:** ${marketData.success_stories[0]}`;
  }

  transformed.overallSummary = injectJeePossibilityExample(transformed.overallSummary, '12th', 'pivot_to_tech');

  return transformed;
}

export async function generateJee12thPossibilityInsights(
  data: JEEPossibilityOutput,
  studentName: string | null
): Promise<Jee12thPossibilityInsights> {
  try {
    const perplexityPromise = getJeePossibilityRealTimeData();

    const tasks = [
      { name: 'gpt-4o', execute: () => generateInsightsWithOpenAI(data, studentName) },
      { name: 'gemini-2.5-flash', execute: () => generateInsightsWithGemini(data, studentName) }
    ];

    const aiResult = await executeParallel(tasks, 'race');
    const marketData = await perplexityPromise;

    const fallback = getFallbackInsights();
    let baseInsights: Jee12thPossibilityInsights = fallback;

    if (aiResult.success && aiResult.data && Object.keys(aiResult.data).length > 0) {
      const partial = aiResult.data as Partial<Jee12thPossibilityInsights>;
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
    logger.error('Error generating JEE 12th possibility insights', error);
    return getFallbackInsights();
  }
}

function getFallbackInsights(): Jee12thPossibilityInsights {
  return {
    overallSummary: "Your profile shows distinct engineering aptitudes. Let's optimize your college strategy.",
    domainInsights: {
      preparation_endurance: { summary: "Good stamina.", strengths: ["Focus"], considerations: ["Consistency"] },
      engineering_learning_alignment: { summary: "Analytical mind.", strengths: ["Logic"], considerations: ["Application"] },
      pressure_identity_load: { summary: "Handling pressure.", strengths: ["Calm"], considerations: ["Exam tempo"] },
      execution_stability: { summary: "Stable approach.", strengths: ["Planning"], considerations: ["Adaptability"] },
      career_technical_orientation: { summary: "Tech aligned.", strengths: ["Curiosity"], considerations: ["Role clarity"] }
    },
    capabilityInsights: {
      summary: "You have built a solid technical foundation.",
      highlights: ["Problem Solving", "Analysis"]
    }
  };
}
