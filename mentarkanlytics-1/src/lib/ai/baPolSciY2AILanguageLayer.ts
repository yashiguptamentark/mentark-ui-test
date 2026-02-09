/**
 * BA POLITICAL SCIENCE YEAR 2 - AI LANGUAGE LAYER
 *
 * Context: Year 2 = clarity development + proof tasks + foundation strengthening.
 */

import { AIGateway } from '../orchestration/aiGateway';
import { BAPolSciY2Analytics, BAPolSciY2CategoryId } from '../analytics/ba-political-science-y2/types';
import { selectAIModel, AITaskType } from './aiModelRouter';

export interface StructuredDescription {
  what_this_means: string[];
  who_typically_shows_this: string[];
  what_it_typically_indicates: string[];
  what_to_be_mindful_of: string[];
  how_it_can_evolve: string[];
}

export interface BAPolSciY2AIDescriptions {
  foundationSnapshot: StructuredDescription | null;
  clarityInsight: StructuredDescription | null;
  gapAnalysis: StructuredDescription | null;
  focusPlan: StructuredDescription | null;
  categoryInsights: Record<BAPolSciY2CategoryId, string> | null;
  resourceSearches: string[] | null;
}

function buildBAPolSciY2AIContext(analytics: BAPolSciY2Analytics): string {
  const { domain_scores, indices, categories, clarity_development, foundation_strength, path_narrowing } = analytics;
  const top = categories.slice(0, 2);

  return `
BA Political Science Year 2 Student Profile:

DOMAIN SCORES (0-100):
- Conceptual Clarity: ${domain_scores.conceptual_clarity}
- Institutional Reasoning: ${domain_scores.institutional_reasoning}
- Analytical/Comparative Thinking: ${domain_scores.analytical_comparison}
- Academic Endurance: ${domain_scores.academic_endurance}
- Pressure Management: ${domain_scores.pressure_management}
- Decision Readiness: ${domain_scores.decision_readiness}
- Theory→Events Translation: ${indices.theory_to_events_translation}
- Feedback Utilization: ${domain_scores.feedback_utilization}
- Overwhelm Risk (higher = riskier): ${indices.risk_of_overwhelm}

YEAR 2 INDICES:
- Clarity Development: ${indices.clarity_development}
- Foundation Strength: ${indices.foundation_strength}
- Path Commitment: ${indices.path_commitment}
- Exploration Completion: ${indices.exploration_completion}

CLARITY SNAPSHOT:
- Level: ${clarity_development.clarity_level}
- Decision readiness: ${clarity_development.decision_readiness}
- Top path confidence: ${clarity_development.top_path_confidence}
- Second gap: ${clarity_development.second_path_gap}

FOUNDATION SNAPSHOT:
- Overall: ${foundation_strength.overall_strength}
- Strengths: ${foundation_strength.strengths.join('; ')}
- Gaps: ${foundation_strength.gaps.join('; ')}

PATH NARROWING:
- Status: ${path_narrowing.narrowing_status}
- Primary: ${path_narrowing.primary_path}
- Secondary: ${path_narrowing.secondary_path ?? 'none'}
- Proof tasks: ${path_narrowing.proof_tasks_next_6_weeks.join('; ')}

TOP DIRECTIONS:
${top.map((c, i) => `${i + 1}. ${c.label} (${c.score}% fit, ${c.alignment}${c.blocked ? ', has blockers' : ''})`).join('\n')}

CONTEXT RULES:
- Year 2: help the student narrow with evidence (proof tasks), not identity claims.
- Avoid forcing a single outcome; keep a primary and secondary path.
- Emphasize sustainable routine and portfolio outputs.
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
    return validateDescription(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

async function generateStructured(gateway: AIGateway, prompt: string, task: string): Promise<StructuredDescription | null> {
  try {
    const res = await gateway.callAI({ role: 'explanation', prompt, model_preference: 'openai' });
    if (!res?.content) return null;
    return parseStructuredResponse(res.content);
  } catch {
    return null;
  }
}

export async function generateBAPolSciY2AIDescriptions(analytics: BAPolSciY2Analytics): Promise<BAPolSciY2AIDescriptions> {
  const gateway = new AIGateway();
  const context = buildBAPolSciY2AIContext(analytics);

  const structuredPrompt = (title: string) => `
Return STRICT JSON ONLY for StructuredDescription with keys:
what_this_means, who_typically_shows_this, what_it_typically_indicates, what_to_be_mindful_of, how_it_can_evolve.
Each key must be an array of 3-6 short bullet strings.

${context}

TASK: ${title}
`;

  const foundationSnapshot = await generateStructured(gateway, structuredPrompt('Foundation snapshot for Year 2'), 'BA PolSci Y2 Foundation Snapshot');
  const clarityInsight = await generateStructured(gateway, structuredPrompt('Clarity insight: why clarity is forming or stuck'), 'BA PolSci Y2 Clarity Insight');
  const gapAnalysis = await generateStructured(gateway, structuredPrompt('Gap analysis: what to fix next'), 'BA PolSci Y2 Gap Analysis');
  const focusPlan = await generateStructured(gateway, structuredPrompt('Focus plan for next 6–8 weeks (proof tasks)'), 'BA PolSci Y2 Focus Plan');

  // Category insights (short JSON map)
  let categoryInsights: Record<BAPolSciY2CategoryId, string> | null = null;
  try {
    const res = await gateway.callAI({
      role: 'explanation',
      prompt: `
Return STRICT JSON ONLY: an object with keys:
civil_services_upsc, policy_governance, law_public_affairs, political_communication, research_academia
Each value: 2-4 sentences: "why it might fit in Year 2 + proof task to validate in 6 weeks".

${context}
`,
      // Use proper AI model routing: Dashboard explanations use Gemini for cost-efficiency
      provider: selectAIModel(AITaskType.DASHBOARD_EXPLANATION).provider,
      model: selectAIModel(AITaskType.DASHBOARD_EXPLANATION).model,
    });
    if (res?.content) categoryInsights = JSON.parse(res.content);
  } catch {
    categoryInsights = null;
  }

  // Resource searches
  let resourceSearches: string[] | null = null;
  try {
    const res = await gateway.callAI({
      role: 'explanation',
      prompt: `
Return STRICT JSON ONLY: an array of 8-12 search queries a BA Political Science Year 2 student should use.
Focus on: answer writing, policy memo writing, internship search, debate/reasoning drills, research methods basics, and credibility in political communication.

${context}
`,
      // Use proper AI model routing: Dashboard explanations use Gemini for cost-efficiency
      provider: selectAIModel(AITaskType.DASHBOARD_EXPLANATION).provider,
      model: selectAIModel(AITaskType.DASHBOARD_EXPLANATION).model,
    });
    if (res?.content) {
      const parsed = JSON.parse(res.content);
      if (Array.isArray(parsed)) resourceSearches = parsed;
    }
  } catch {
    resourceSearches = null;
  }

  return {
    foundationSnapshot,
    clarityInsight,
    gapAnalysis,
    focusPlan,
    categoryInsights,
    resourceSearches,
  };
}

export function filterBAPolSciY2AIDescriptions(input: BAPolSciY2AIDescriptions): BAPolSciY2AIDescriptions {
  return input;
}



