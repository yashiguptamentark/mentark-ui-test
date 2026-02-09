/**
 * NEET REPEATER POSSIBILITY AI LANGUAGE LAYER
 * 
 * Orchestrates the "Pivot or Persevere" strategy for Repeaters.
 * Focus: High empathy, validation of "wasted year" fears, and strategic clarity.
 */

import { NEETPossibilityOutput, NEETDomainId } from '../possibility/neet/types';
import { executeParallel } from '../ai/parallelExecution';
import { transformToNeetPossibilityTone, injectNeetPossibilityExample } from '../ai/neetPossibilityToneTransformer';
import { getNeetPossibilityRealTimeData, NeetPossibilityMarketData } from '../ai/neetPossibilityRealTimeData';
import { parseAIJSON } from '../ai/jsonHelper';
import { logger } from './logger';

export interface NeetRepeaterPossibilityInsights {
  overallSummary: string;
  domainInsights: Record<NEETDomainId, {
    summary: string;
    strengths: string[];
    considerations: string[];
  }>;
  capabilityInsights: {
    summary: string;
    highlights: string[];
  };
  marketReality?: {
    cutoffs: string;
    alternative_options: string[];
  };
}

function generateOpenAIPrompt(data: NEETPossibilityOutput, studentName: string | null): string {
  const domainScores = data.domainScores;
  const builtCards = data.builtCards;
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

  RETURN JSON ONLY (Same structure as 12th):
  {
    "overallSummary": "string",
    "domainInsights": { ... },
    "capabilityInsights": { ... }
  }`;
}

async function generateInsightsWithOpenAI(data: NEETPossibilityOutput, studentName: string | null): Promise<Partial<NeetRepeaterPossibilityInsights>> {
  const prompt = generateOpenAIPrompt(data, studentName);
  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY || ''}`
      },
      body: JSON.stringify({
        model: 'gpt-4o',
        messages: [
          { role: 'system', content: 'You are a mentor for repeaters. Return ONLY valid JSON.' },
          { role: 'user', content: prompt }
        ],
        temperature: 0.7
      })
    });

    if (!response.ok) return {};
    const resData = await response.json();
    const content = resData.choices?.[0]?.message?.content;
    return parseAIJSON<Partial<NeetRepeaterPossibilityInsights>>(content || '') || {};
  } catch (e) {
    logger.error('OpenAI Error', e);
    return {};
  }
}

async function generateInsightsWithGemini(data: NEETPossibilityOutput, studentName: string | null): Promise<Partial<NeetRepeaterPossibilityInsights>> {
  const prompt = generateOpenAIPrompt(data, studentName);
  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY || ''}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }]
      })
    });

    if (!response.ok) return {};
    const resData = await response.json();
    const content = resData.candidates?.[0]?.content?.parts?.[0]?.text;
    return parseAIJSON<Partial<NeetRepeaterPossibilityInsights>>(content || '') || {};
  } catch (e) {
    logger.error('Gemini Error', e);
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

    const tasks = [
      { name: 'gpt-4o', execute: () => generateInsightsWithOpenAI(data, studentName) },
      { name: 'gemini-2.5-flash', execute: () => generateInsightsWithGemini(data, studentName) }
    ];

    const aiResult = await executeParallel(tasks, 'race');
    const marketData = await perplexityPromise;

    const fallback = getFallbackInsights();
    let baseInsights: NeetRepeaterPossibilityInsights = fallback;

    if (aiResult.success && aiResult.data && Object.keys(aiResult.data).length > 0) {
      const partial = aiResult.data as Partial<NeetRepeaterPossibilityInsights>;
      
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
    logger.error('Error generating repeater possibility insights', error);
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
