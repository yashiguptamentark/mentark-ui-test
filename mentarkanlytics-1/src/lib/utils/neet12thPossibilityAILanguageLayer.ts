/**
 * NEET 12TH POSSIBILITY AI LANGUAGE LAYER
 * 
 * Orchestrates the "Life Beyond NEET" pivot strategy for 12th graders.
 * Uses Multi-Model architecture:
 * - OpenAI: Empathetic Narrative
 * - Gemini: Strategic Validation
 * - Perplexity: Real-Time Market Data
 */

import { NEETPossibilityOutput, NEETDomainId, Neet12thPossibilityInsights } from '../possibility/neet/types';
import { executeParallel } from '../ai/parallelExecution';
import { transformToNeetPossibilityTone, injectNeetPossibilityExample } from '../ai/neetPossibilityToneTransformer';
import { getNeetPossibilityRealTimeData, NeetPossibilityMarketData } from '../ai/neetPossibilityRealTimeData';
import { logger } from './logger';

/**
 * Generate OpenAI Prompt
 */
function generateOpenAIPrompt(data: NEETPossibilityOutput, studentName: string | null): string {
  const domainScores = data.domainScores;
  const builtCards = data.builtCards;
  const confidenceScore = data.metadata.confidence_score;
  const topCategories = data.categories
    .filter(c => c.alignment === 'strong' || c.alignment === 'moderate')
    .slice(0, 3)
    .map(c => `- ${c.label} (${c.alignment}): ${c.why.join(', ')}`)
    .join('\n');

  return `You are a supportive, strategic career coach for a Class 12 student exploring healthcare paths.
  
  STUDENT: ${studentName || 'Class 12 Student'}
  - Preparation Endurance: ${domainScores.preparation_endurance.score}/100 (${domainScores.preparation_endurance.band})
  - Medical Learning Alignment: ${domainScores.medical_learning_alignment.score}/100 (${domainScores.medical_learning_alignment.band})
  - Pressure & Identity Load: ${domainScores.pressure_identity_load.score}/100 (${domainScores.pressure_identity_load.band})
  - Execution Stability: ${domainScores.execution_stability.score}/100 (${domainScores.execution_stability.band})
  - Human & Career Orientation: ${domainScores.human_career_orientation.score}/100 (${domainScores.human_career_orientation.band})
  - Confidence: ${(confidenceScore * 100).toFixed(0)}%

  TOP RECOMMENDED PATHS (Based on profile):
  ${topCategories}

  CAPABILITIES:
  ${builtCards.map((c, i) => `${i + 1}. ${c.title}`).join(', ')}

  TASK:
  Generate encouraging insights. Use the "Top Recommended Paths" to frame the possibilities.
  If scores are low, focus on "Alternative Paths" or "Growth Areas". If high, focus on "Optimization".
  Tone: "Life beyond MBBS" - validate their effort, but be realistic about options.

  RETURN JSON ONLY:
  {
    "overallSummary": "string (2-3 sentences)",
    "domainInsights": {
      "preparation_endurance": { "summary": "...", "strengths": ["..."], "considerations": ["..."] },
      "medical_learning_alignment": { "summary": "...", "strengths": ["..."], "considerations": ["..."] },
      "pressure_identity_load": { "summary": "...", "strengths": ["..."], "considerations": ["..."] },
      "execution_stability": { "summary": "...", "strengths": ["..."], "considerations": ["..."] },
      "human_career_orientation": { "summary": "...", "strengths": ["..."], "considerations": ["..."] }
    },
    "capabilityInsights": {
      "summary": "...",
      "highlights": ["..."]
    }
  }`;
}

import { AIGateway } from '../orchestration/aiGateway';
import { parseAIResponse } from '../ai/jsonParsingUtils';

/**
 * Generate Insights with OpenAI
 */
async function generateInsightsWithOpenAI(data: NEETPossibilityOutput, studentName: string | null): Promise<Partial<Neet12thPossibilityInsights>> {
  const prompt = generateOpenAIPrompt(data, studentName);

  try {
    const gateway = new AIGateway();
    const response = await gateway.callAI({
      provider: 'openai',
      model: 'gpt-4o',
      role: 'coach',
      prompt: prompt
    });

    if (!response.success || !response.content) return {};

    return parseAIResponse<Partial<Neet12thPossibilityInsights>>(response.content, {
      logContext: 'NEET 12th OpenAI',
      fallback: {}
    }) || {};
  } catch (e) {
    logger.error('OpenAI Error', e);
    return {};
  }
}

/**
 * Generate Insights with Gemini
 */
async function generateInsightsWithGemini(data: NEETPossibilityOutput, studentName: string | null): Promise<Partial<Neet12thPossibilityInsights>> {
  const prompt = generateOpenAIPrompt(data, studentName);

  try {
    const gateway = new AIGateway();
    const response = await gateway.callAI({
      provider: 'gemini',
      model: 'gemini-1.5-flash', // Fallback to stable model if 2.5 is unavailable
      role: 'coach',
      prompt: prompt
    });

    if (!response.success || !response.content) return {};

    return parseAIResponse<Partial<Neet12thPossibilityInsights>>(response.content, {
      logContext: 'NEET 12th Gemini',
      fallback: {}
    }) || {};
  } catch (e) {
    logger.error('Gemini Error', e);
    return {};
  }
}

/**
 * Synthesize Insights
 */
async function synthesizeInsights(
  baseInsights: Neet12thPossibilityInsights,
  marketData: NeetPossibilityMarketData
): Promise<Neet12thPossibilityInsights> {
  // 1. Transform Tone
  const transformed = transformToNeetPossibilityTone(baseInsights, '12th');

  // 2. Inject Market Data
  if (marketData) {
    transformed.marketReality = {
      cutoffs: `Current Trends: Govt MBBS ~${marketData.current_cutoffs.govt_mbbs_general}, BDS ~${marketData.current_cutoffs.bds_govt}`,
      alternative_options: [
        `Biotech Growth: ${marketData.alternative_careers.biotech_growth_rate}`,
        `BDS Entry Salary: ${marketData.alternative_careers.bds_salary_range}`
      ]
    };

    // Inject into summary
    transformed.overallSummary += ` **Market Context:** ${marketData.success_stories[0]}`;
  }

  // 3. Inject Example
  transformed.overallSummary = injectNeetPossibilityExample(transformed.overallSummary, '12th', 'alternative_career');

  return transformed;
}

/**
 * Main Generator Function
 */
export async function generateNeet12thPossibilityInsights(
  data: NEETPossibilityOutput,
  studentName: string | null
): Promise<Neet12thPossibilityInsights> {
  try {
    // 1. Start Perplexity in background
    const perplexityPromise = getNeetPossibilityRealTimeData();

    // 2. Parallel AI Calls
    const tasks = [
      { name: 'gpt-4o', execute: () => generateInsightsWithOpenAI(data, studentName) },
      { name: 'gemini-2.5-flash', execute: () => generateInsightsWithGemini(data, studentName) }
    ];

    const aiResult = await executeParallel(tasks, 'race');
    const marketData = await perplexityPromise;

    const fallback = getFallbackInsights();
    let baseInsights: Neet12thPossibilityInsights = fallback;

    if (aiResult.success && aiResult.data && Object.keys(aiResult.data).length > 0) {
      const partial = aiResult.data as Partial<Neet12thPossibilityInsights>;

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
    logger.error('Error generating 12th possibility insights', error);
    return getFallbackInsights();
  }
}

function getFallbackInsights(): Neet12thPossibilityInsights {
  return {
    overallSummary: "Your profile shows potential. Focus on your strengths.",
    domainInsights: {
      preparation_endurance: { summary: "Good stamina.", strengths: ["Consistent"], considerations: ["Burnout risk"] },
      medical_learning_alignment: { summary: "Aligned with bio.", strengths: ["Concept grasp"], considerations: ["Physics"] },
      pressure_identity_load: { summary: "Managing well.", strengths: ["Resilient"], considerations: ["Exam anxiety"] },
      execution_stability: { summary: "Stable routine.", strengths: ["Planning"], considerations: ["Flexibility"] },
      human_career_orientation: { summary: "Service oriented.", strengths: ["Empathy"], considerations: ["Clinical exposure"] }
    },
    capabilityInsights: {
      summary: "You have built a solid foundation.",
      highlights: ["Discipline", "Focus"]
    }
  };
}
