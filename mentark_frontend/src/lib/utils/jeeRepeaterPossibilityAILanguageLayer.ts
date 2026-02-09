/**
 * JEE REPEATER POSSIBILITY AI LANGUAGE LAYER
 * 
 * Orchestrates the "Pivot or Persevere" strategy for JEE Repeaters.
 * Focus: Drop year ROI, Skill-based hiring, College Tier vs. Branch.
 */

import { JEEPossibilityOutput, JEEDomainId } from '../possibility/jee/types';
import { executeParallel } from '../ai/parallelExecution';
import { transformToJeePossibilityTone, injectJeePossibilityExample } from '../ai/jeePossibilityToneTransformer';
import { getJeePossibilityRealTimeData, JeePossibilityMarketData } from '../ai/jeePossibilityRealTimeData';
import { parseAIJSON } from '../ai/jsonHelper';
import { logger } from './logger';

export interface JeeRepeaterPossibilityInsights {
  overallSummary: string;
  domainInsights: Record<JEEDomainId, {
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

function generateOpenAIPrompt(data: JEEPossibilityOutput, studentName: string | null): string {
  const domainScores = data.domainScores;
  const builtCards = data.builtCards;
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
    "domainInsights": { ... },
    "capabilityInsights": { ... }
  }`;
}

async function generateInsightsWithOpenAI(data: JEEPossibilityOutput, studentName: string | null): Promise<Partial<JeeRepeaterPossibilityInsights>> {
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
          { role: 'system', content: 'You are a senior tech mentor. Return ONLY valid JSON.' },
          { role: 'user', content: prompt }
        ],
        temperature: 0.7
      })
    });

    if (!response.ok) return {};
    const resData = await response.json();
    const content = resData.choices?.[0]?.message?.content;
    return parseAIJSON<Partial<JeeRepeaterPossibilityInsights>>(content || '') || {};
  } catch (e) {
    logger.error('OpenAI Error', e);
    return {};
  }
}

async function generateInsightsWithGemini(data: JEEPossibilityOutput, studentName: string | null): Promise<Partial<JeeRepeaterPossibilityInsights>> {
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
    return parseAIJSON<Partial<JeeRepeaterPossibilityInsights>>(content || '') || {};
  } catch (e) {
    logger.error('Gemini Error', e);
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

    const tasks = [
      { name: 'gpt-4o', execute: () => generateInsightsWithOpenAI(data, studentName) },
      { name: 'gemini-2.5-flash', execute: () => generateInsightsWithGemini(data, studentName) }
    ];

    const aiResult = await executeParallel(tasks, 'race');
    const marketData = await perplexityPromise;

    const fallback = getFallbackInsights();
    let baseInsights: JeeRepeaterPossibilityInsights = fallback;

    if (aiResult.success && aiResult.data && Object.keys(aiResult.data).length > 0) {
      const partial = aiResult.data as Partial<JeeRepeaterPossibilityInsights>;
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
    logger.error('Error generating JEE Repeater possibility insights', error);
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
