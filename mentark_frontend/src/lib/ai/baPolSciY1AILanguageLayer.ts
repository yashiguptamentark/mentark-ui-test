/**
 * BA POLITICAL SCIENCE YEAR 1 - AI LANGUAGE LAYER
 *
 * Context: Year 1 is exploration + foundation building, not final decisions.
 */

import { AIGateway } from '../orchestration/aiGateway';
import { BAPolSciY1Analytics, BAPolSciY1CategoryId } from '../analytics/ba-political-science-y1/types';
import { selectAIModel, AITaskType } from './aiModelRouter';

export interface StructuredDescription {
  what_this_means: string[];
  who_typically_shows_this: string[];
  what_it_typically_indicates: string[];
  what_to_be_mindful_of: string[];
  how_it_can_evolve: string[];
}

export interface BAPolSciY1AIDescriptions {
  foundationSnapshot: StructuredDescription | null;
  primaryInsight: StructuredDescription | null;
  interestSnapshot: StructuredDescription | null;
  focusAreas: StructuredDescription | null;
  categoryInsights: Record<BAPolSciY1CategoryId, string> | null;
  resourceSearches: string[] | null;
}

function buildBAPolSciY1AIContext(analytics: BAPolSciY1Analytics): string {
  const { domain_scores, indices, categories, exploration_snapshot, interest_discovery, foundation_readiness } = analytics;
  const top = categories.slice(0, 2);

  return `
BA Political Science Year 1 Student Profile:

DOMAIN SCORES (0-100):
- Conceptual Clarity: ${domain_scores.conceptual_clarity}
- Institutional Reasoning: ${domain_scores.institutional_reasoning}
- Analytical/Comparative Thinking: ${domain_scores.analytical_comparison}
- Academic Endurance: ${domain_scores.academic_endurance}
- Pressure Management: ${domain_scores.pressure_management}
- Decision Readiness: ${domain_scores.decision_readiness}
- Ambiguity Tolerance: ${domain_scores.ambiguity_tolerance}

KEY INDICES:
- UPSC Foundation Fit: ${indices.upsc_foundation_fit}
- Policy/Governance Fit: ${indices.policy_governance_fit}
- Law/Public Affairs Fit: ${indices.law_public_affairs_fit}
- Political Communication Fit: ${indices.political_communication_fit}
- Research/Academia Fit: ${indices.research_academia_fit}
- Theory → Events Translation: ${indices.theory_to_events_translation}
- Long Reading Endurance: ${indices.long_reading_endurance}
- Decision Containment: ${indices.decision_containment}
- Overwhelm Risk (higher = riskier): ${indices.risk_of_overwhelm}

TOP DIRECTIONS:
${top.map((c, i) => `${i + 1}. ${c.label} (${c.score}% fit, ${c.alignment}${c.blocked ? ', has blockers' : ''})`).join('\n')}

EXPLORATION STATUS:
- Primary: ${exploration_snapshot.primary_orientation}
- Secondary: ${exploration_snapshot.secondary_orientation ?? 'none'}
- Exploration Readiness: ${exploration_snapshot.exploration_readiness}
- Foundation Readiness: ${foundation_readiness.readiness_band} (${foundation_readiness.readiness_score})

INTEREST DISCOVERY:
- Strongest Pull: ${interest_discovery.strongest_pull}
- Curiosity Areas: ${interest_discovery.curiosity_areas.join(', ')}
${interest_discovery.hesitation_areas.length ? `- Hesitations: ${interest_discovery.hesitation_areas.join(', ')}` : ''}

CONTEXT RULES:
- This is Year 1: keep language exploratory and reduce pressure.
- Do NOT force a single career decision.
- Offer small experiments (writing outputs, concept-to-event mapping, short exposures).
`;
}

function validateDescription(description: StructuredDescription): boolean {
  const requiredFields: Array<keyof StructuredDescription> = [
    'what_this_means',
    'who_typically_shows_this',
    'what_it_typically_indicates',
    'what_to_be_mindful_of',
    'how_it_can_evolve',
  ];
  for (const field of requiredFields) {
    const value = description[field];
    if (!Array.isArray(value) || value.length === 0) return false;
  }
  return true;
}

function parseStructuredResponse(response: string): StructuredDescription | null {
  try {
    const parsed = JSON.parse(response);
    if (validateDescription(parsed)) return parsed;
  } catch {
    // ignore
  }
  return null;
}

async function generateStructured(
  gateway: AIGateway,
  prompt: string,
  fallbackLabel: string
): Promise<StructuredDescription | null> {
  try {
    // Use proper AI model routing: Dashboard explanations use Gemini for cost-efficiency
    const modelConfig = selectAIModel(AITaskType.DASHBOARD_EXPLANATION);
    const res = await gateway.callAI({
      role: 'explanation',
      prompt,
      provider: modelConfig.provider,
      model: modelConfig.model,
    } as any);
    if (!res?.content) return null;
    return parseStructuredResponse(res.content);
  } catch {
    return null;
  }
}

export async function generateBAPolSciY1AIDescriptions(
  analytics: BAPolSciY1Analytics
): Promise<BAPolSciY1AIDescriptions> {
  const gateway = new AIGateway();
  const context = buildBAPolSciY1AIContext(analytics);

  const structuredPrompt = (title: string) => `
You are an expert career analyst for BA Political Science Year 1 students.
Return STRICT JSON ONLY for a StructuredDescription with keys:
what_this_means, who_typically_shows_this, what_it_typically_indicates, what_to_be_mindful_of, how_it_can_evolve.
Each key must be an array of 3-6 short bullet strings.

${context}

TASK: ${title}
`;

  const foundationSnapshot = await generateStructured(gateway, structuredPrompt('Generate a Foundation Snapshot'), 'Foundation Snapshot');
  const primaryInsight = await generateStructured(gateway, structuredPrompt('Generate the Primary Insight for the student'), 'Primary Insight');
  const interestSnapshot = await generateStructured(gateway, structuredPrompt('Generate an Interest Snapshot'), 'Interest Snapshot');
  const focusAreas = await generateStructured(gateway, structuredPrompt('Generate Focus Areas for the next 6-8 weeks'), 'Focus Areas');

  // Category insights: keep short and practical (non-JSON)
  let categoryInsights: Record<BAPolSciY1CategoryId, string> | null = null;
  try {
    const topCats = analytics.categories.slice(0, 3).map(c => `${c.category_id}: ${c.label} (${c.score}, ${c.alignment})`).join('\n');
    // Use proper AI model routing: Dashboard explanations use Gemini for cost-efficiency
    const modelConfig = selectAIModel(AITaskType.DASHBOARD_EXPLANATION);
    const res = await gateway.callAI({
      role: 'explanation',
      prompt: `
You are an expert mentor. Write short, practical insights for each of the 5 categories listed below.
Return STRICT JSON ONLY: an object whose keys are:
civil_services_upsc, policy_governance, law_public_affairs, political_communication, research_academia
Each value is a 2-4 sentence string: "why it might fit + how to test in Year 1".

${context}

TOP CATEGORIES (for reference):
${topCats}
`,
      provider: modelConfig.provider,
      model: modelConfig.model,
    } as any);
    if (res?.content) {
      const parsed = JSON.parse(res.content);
      categoryInsights = parsed;
    }
  } catch {
    categoryInsights = null;
  }

  // Resource search suggestions
  let resourceSearches: string[] | null = null;
  try {
    // Use proper AI model routing: Dashboard explanations use Gemini for cost-efficiency
    const modelConfig2 = selectAIModel(AITaskType.DASHBOARD_EXPLANATION);
    const res = await gateway.callAI({
      role: 'explanation',
      prompt: `
Return STRICT JSON ONLY: an array of 8-12 search queries a BA Political Science Year 1 student can use.
Focus on: concept-to-event mapping, polity basics, policy brief writing, debate/reasoning, research methods basics, and credibility in political communication.

${context}
`,
      provider: modelConfig2.provider,
      model: modelConfig2.model,
    } as any);
    if (res?.content) {
      const parsed = JSON.parse(res.content);
      if (Array.isArray(parsed)) resourceSearches = parsed;
    }
  } catch {
    resourceSearches = null;
  }

  return {
    foundationSnapshot,
    primaryInsight,
    interestSnapshot,
    focusAreas,
    categoryInsights,
    resourceSearches,
  };
}

export function filterBAPolSciY1AIDescriptions(input: BAPolSciY1AIDescriptions): BAPolSciY1AIDescriptions {
  // Keep as-is; hook exists for future moderation/redaction rules.
  return input;
}



