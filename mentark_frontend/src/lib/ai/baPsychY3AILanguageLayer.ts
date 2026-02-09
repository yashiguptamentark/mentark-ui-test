/**
 * BA PSYCHOLOGY YEAR 3 - AI LANGUAGE LAYER
 *
 * Year 3 context: decision support + transition readiness + execution planning.
 * Output is structured and safe: encourages planning, avoids false certainty.
 */

import { AIGateway } from '../orchestration/aiGateway';
import { BAPsychY3Analytics, BAPsychY3CategoryId } from '../analytics/ba-psychology-y3/types';
import { logger } from '@/lib/utils/logger';
import { selectAIModel, AITaskType } from './aiModelRouter';

export interface StructuredDescription {
  what_this_means: string[];
  who_typically_shows_this: string[];
  what_it_typically_indicates: string[];
  what_to_be_mindful_of: string[];
  how_it_can_evolve: string[];
}

export interface BAPsychY3AIDescriptions {
  foundationSnapshot: StructuredDescription | null;
  decisionSupport: StructuredDescription | null;
  transitionReadiness: StructuredDescription | null;
  gapAnalysis: StructuredDescription | null;
  categoryInsights: Record<BAPsychY3CategoryId, string> | null;
  resourceSearches: string[] | null;
}

function buildBAPsychY3AIContext(analytics: BAPsychY3Analytics): string {
  const { indices, categories, decision_support, transition_readiness } = analytics;
  const top2 = categories.slice(0, 2);

  return `
BA Psychology Year 3 Student Profile

YEAR 3 GOAL: Decision support + execution plan (primary + backup), admissions and transition readiness.

TOP PATHS:
${top2.map((c, i) => `${i + 1}. ${c.label}: ${c.score}% (${c.alignment})`).join('\n')}

DECISION SUPPORT:
- Primary: ${decision_support.primary_path}
- Backup: ${decision_support.backup_path ?? 'none'}
- Decision readiness: ${decision_support.decision_readiness}
- Confidence primary: ${decision_support.confidence_primary}%
- Confidence gap: ${decision_support.confidence_gap}%

READINESS:
- Transition readiness: ${indices.transition_readiness}%
- Admissions readiness: ${indices.admissions_readiness}%
- Portfolio strength: ${indices.portfolio_strength}%
- Clarity development: ${indices.clarity_development}%
- Risk management: ${indices.risk_management}%
- Readiness band: ${transition_readiness.readiness_band} (${transition_readiness.readiness_score}%)

IMPORTANT: Respond for a Year 3 student. Be practical, time-bound (3/6/12 months), and avoid guaranteeing outcomes.
`;
}

function validateDescription(description: StructuredDescription): boolean {
  const required: Array<keyof StructuredDescription> = [
    'what_this_means',
    'who_typically_shows_this',
    'what_it_typically_indicates',
    'what_to_be_mindful_of',
    'how_it_can_evolve',
  ];
  return required.every((k) => Array.isArray(description[k]) && description[k].length > 0);
}

function parseStructuredResponse(response: string): StructuredDescription | null {
  try {
    const parsed = JSON.parse(response);
    if (validateDescription(parsed)) return parsed;
  } catch {
    // fallthrough
  }

  // Minimal fallback parsing (best-effort)
  const desc: StructuredDescription = {
    what_this_means: [],
    who_typically_shows_this: [],
    what_it_typically_indicates: [],
    what_to_be_mindful_of: [],
    how_it_can_evolve: [],
  };

  const lines = response.split('\n').map((l) => l.trim()).filter(Boolean);
  let section: keyof StructuredDescription | null = null;

  for (const line of lines) {
    const lower = line.toLowerCase();
    if (lower.includes('what this means') || lower.includes('what_this_means')) section = 'what_this_means';
    else if (lower.includes('who typically') || lower.includes('who_typically')) section = 'who_typically_shows_this';
    else if (lower.includes('typically indicates') || lower.includes('what_it_typically')) section = 'what_it_typically_indicates';
    else if (lower.includes('mindful') || lower.includes('what_to_be')) section = 'what_to_be_mindful_of';
    else if (lower.includes('evolve') || lower.includes('how_it_can')) section = 'how_it_can_evolve';
    else if (section) {
      if (line.startsWith('-')) desc[section].push(line.slice(1).trim());
      else if (line.length > 10) desc[section].push(line);
    }
  }

  return validateDescription(desc) ? desc : null;
}

async function generateStructured(prompt: string, gateway: AIGateway, maxTokens = 800): Promise<StructuredDescription | null> {
  try {
    const response = await gateway.callAI({
      role: 'explanation',
      prompt,
      // Use proper AI model routing: Dashboard explanations use Gemini for cost-efficiency
      provider: selectAIModel(AITaskType.DASHBOARD_EXPLANATION).provider,
      model: selectAIModel(AITaskType.DASHBOARD_EXPLANATION).model,
    });
    if (!response?.content) return null;
    return parseStructuredResponse(response.content);
  } catch (err) {
    logger.error('AI generation error', err);
    return null;
  }
}

async function generateFoundationSnapshot(analytics: BAPsychY3Analytics, gateway: AIGateway): Promise<StructuredDescription | null> {
  const context = buildBAPsychY3AIContext(analytics);
  const prompt = `${context}

Generate a Foundation Snapshot for a BA Psychology Year 3 student.
Focus on: what they've built so far, how solid their base is, what to strengthen now.

Return strict JSON:
{
  "what_this_means": ["..."],
  "who_typically_shows_this": ["..."],
  "what_it_typically_indicates": ["..."],
  "what_to_be_mindful_of": ["..."],
  "how_it_can_evolve": ["..."]
}
Each array 2-4 items.`;
  return generateStructured(prompt, gateway);
}

async function generateDecisionSupport(analytics: BAPsychY3Analytics, gateway: AIGateway): Promise<StructuredDescription | null> {
  const context = buildBAPsychY3AIContext(analytics);
  const prompt = `${context}

Generate Decision Support for Year 3:
- How to treat primary vs backup path now
- What to decide in next 4-6 weeks
- How to validate with evidence (not vibes)

Return strict JSON with the same 5 arrays.`;
  return generateStructured(prompt, gateway);
}

async function generateTransitionReadiness(analytics: BAPsychY3Analytics, gateway: AIGateway): Promise<StructuredDescription | null> {
  const context = buildBAPsychY3AIContext(analytics);
  const prompt = `${context}

Generate Transition Readiness guidance for Year 3:
Include time-bound actions (next 3 months, next 6 months).
Keep it realistic and supportive.

Return strict JSON with the same 5 arrays.`;
  return generateStructured(prompt, gateway);
}

async function generateGapAnalysis(analytics: BAPsychY3Analytics, gateway: AIGateway): Promise<StructuredDescription | null> {
  const context = buildBAPsychY3AIContext(analytics);
  const gaps = analytics.transition_readiness.gaps.join('; ');
  const prompt = `${context}

Generate a Gap Analysis for Year 3 execution.
Known gaps: ${gaps}

Return strict JSON with the same 5 arrays.`;
  return generateStructured(prompt, gateway);
}

async function generateCategoryInsights(
  analytics: BAPsychY3Analytics,
  gateway: AIGateway
): Promise<Record<BAPsychY3CategoryId, string> | null> {
  const insights: Partial<Record<BAPsychY3CategoryId, string>> = {};
  for (const category of analytics.categories) {
    const prompt = `Write a brief (2-3 sentences) Year 3 insight for BA Psychology about ${category.label}.
Fit score: ${category.score} (${category.alignment})
Next 6 months actions: ${category.next_6_months_actions.slice(0, 2).join('; ')}
Avoid guarantees; focus on execution and feasibility.`;
    try {
      const response = await gateway.callAI({
        role: 'explanation',
        prompt,
        // Use proper AI model routing: Dashboard explanations use Gemini for cost-efficiency
      provider: selectAIModel(AITaskType.DASHBOARD_EXPLANATION).provider,
      model: selectAIModel(AITaskType.DASHBOARD_EXPLANATION).model,
      });
      if (response?.content) {
        insights[category.category_id] = response.content.trim();
      }
    } catch (err) {
      logger.error('Category insight error', err);
      insights[category.category_id] = 'Focus on execution: build evidence, follow an admissions timeline, and keep a realistic backup path active.';
    }
  }
  return insights as Record<BAPsychY3CategoryId, string>;
}

async function generateResourceSearches(analytics: BAPsychY3Analytics, gateway: AIGateway): Promise<string[] | null> {
  const primary = analytics.categories[0].category_id;

  const searches: string[] = [];
  switch (primary) {
    case 'clinical_psychology':
      searches.push('MA Psychology entrance exam preparation India');
      searches.push('RCI MPhil clinical psychology eligibility and process');
      searches.push('Mental health volunteering opportunities for students India');
      break;
    case 'io_psychology':
      searches.push('IO psychology MA programs India');
      searches.push('People analytics projects for students');
      searches.push('MBA HR vs MA IO psychology comparison');
      break;
    case 'counseling_psychology':
      searches.push('Counseling psychology MA programs India with practicum');
      searches.push('Peer counseling training certification');
      searches.push('School counselor eligibility India');
      break;
    case 'research_academia':
      searches.push('Research assistant psychology opportunities India');
      searches.push('Psychology MA research programs India');
      searches.push('How to write a psychology research proposal');
      break;
  }

  searches.push('Psychology SOP examples for MA admissions');
  return searches.slice(0, 5);
}

export async function generateBAPsychY3AIDescriptions(analytics: BAPsychY3Analytics, gateway: AIGateway): Promise<BAPsychY3AIDescriptions> {
  const [
    foundationSnapshot,
    decisionSupport,
    transitionReadiness,
    gapAnalysis,
    categoryInsights,
    resourceSearches,
  ] = await Promise.all([
    generateFoundationSnapshot(analytics, gateway),
    generateDecisionSupport(analytics, gateway),
    generateTransitionReadiness(analytics, gateway),
    generateGapAnalysis(analytics, gateway),
    generateCategoryInsights(analytics, gateway),
    generateResourceSearches(analytics, gateway),
  ]);

  return {
    foundationSnapshot,
    decisionSupport,
    transitionReadiness,
    gapAnalysis,
    categoryInsights,
    resourceSearches,
  };
}

export function filterBAPsychY3AIDescriptions(descriptions: BAPsychY3AIDescriptions): BAPsychY3AIDescriptions {
  return {
    foundationSnapshot: descriptions.foundationSnapshot && validateDescription(descriptions.foundationSnapshot) ? descriptions.foundationSnapshot : null,
    decisionSupport: descriptions.decisionSupport && validateDescription(descriptions.decisionSupport) ? descriptions.decisionSupport : null,
    transitionReadiness: descriptions.transitionReadiness && validateDescription(descriptions.transitionReadiness) ? descriptions.transitionReadiness : null,
    gapAnalysis: descriptions.gapAnalysis && validateDescription(descriptions.gapAnalysis) ? descriptions.gapAnalysis : null,
    categoryInsights: descriptions.categoryInsights,
    resourceSearches: descriptions.resourceSearches,
  };
}



