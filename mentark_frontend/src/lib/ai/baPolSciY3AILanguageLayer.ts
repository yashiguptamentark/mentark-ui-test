/**
 * BA POLITICAL SCIENCE YEAR 3 - AI LANGUAGE LAYER
 *
 * Context: Year 3 is decision support + execution + risk management (primary + backup).
 */

import { AIGateway } from '../orchestration/aiGateway';
import { BAPolSciY3Analytics, BAPolSciY3CategoryId } from '../analytics/ba-political-science-y3/types';
import { selectAIModel, AITaskType } from './aiModelRouter';

export interface StructuredDescription {
  what_this_means: string[];
  who_typically_shows_this: string[];
  what_it_typically_indicates: string[];
  what_to_be_mindful_of: string[];
  how_it_can_evolve: string[];
}

export interface BAPolSciY3AIDescriptions {
  foundationSnapshot: StructuredDescription | null;
  decisionSupport: StructuredDescription | null;
  transitionReadiness: StructuredDescription | null;
  gapAnalysis: StructuredDescription | null;
  categoryInsights: Record<BAPolSciY3CategoryId, string> | null;
  resourceSearches: string[] | null;
}

function buildBAPolSciY3AIContext(analytics: BAPolSciY3Analytics): string {
  const { domain_scores, indices, categories, decision_support, transition_readiness } = analytics;
  const top = categories.slice(0, 2);

  return `
BA Political Science Year 3 Student Profile:

DOMAIN SCORES (0-100):
- Conceptual Clarity: ${domain_scores.conceptual_clarity}
- Institutional Reasoning: ${domain_scores.institutional_reasoning}
- Analytical/Comparative Thinking: ${domain_scores.analytical_comparison}
- Academic Endurance: ${domain_scores.academic_endurance}
- Pressure Management: ${domain_scores.pressure_management}
- Decision Readiness: ${domain_scores.decision_readiness}
- Exam Execution: ${domain_scores.exam_execution}
- Portfolio Orientation: ${domain_scores.portfolio_orientation}

INDICES:
- Clarity Development: ${indices.clarity_development}
- Transition Readiness: ${indices.transition_readiness}
- Admissions Readiness: ${indices.admissions_readiness}
- Portfolio Strength: ${indices.portfolio_strength}
- Risk Management: ${indices.risk_management}
- Overwhelm Risk (higher = riskier): ${indices.risk_of_overwhelm}

DECISION SUPPORT:
- Readiness: ${decision_support.decision_readiness}
- Primary: ${decision_support.primary_path}
- Backup: ${decision_support.backup_path ?? 'none'}
- Confidence: ${decision_support.confidence_primary}, gap ${decision_support.confidence_gap}

TRANSITION READINESS:
- Band: ${transition_readiness.readiness_band} (${transition_readiness.readiness_score})
- Strengths: ${transition_readiness.strengths.join('; ')}
- Gaps: ${transition_readiness.gaps.join('; ')}

TOP DIRECTIONS:
${top.map((c, i) => `${i + 1}. ${c.label} (${c.score}% fit, ${c.alignment}${c.blocked ? ', has blockers' : ''})`).join('\n')}

CONTEXT RULES:
- Year 3: focus on executing the next 6-12 months.
- Always keep a realistic backup route.
- Avoid motivational fluff; give concrete, feasible actions.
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

export async function generateBAPolSciY3AIDescriptions(analytics: BAPolSciY3Analytics): Promise<BAPolSciY3AIDescriptions> {
  const gateway = new AIGateway();
  const context = buildBAPolSciY3AIContext(analytics);

  const structuredPrompt = (title: string) => `
Return STRICT JSON ONLY for StructuredDescription with keys:
what_this_means, who_typically_shows_this, what_it_typically_indicates, what_to_be_mindful_of, how_it_can_evolve.
Each key must be an array of 3-6 short bullet strings.

${context}

TASK: ${title}
`;

  const foundationSnapshot = await generateStructured(gateway, structuredPrompt('Foundation snapshot for Year 3 execution'), 'BA PolSci Y3 Foundation Snapshot');
  const decisionSupport = await generateStructured(gateway, structuredPrompt('Decision support: primary + backup framing and why now'), 'BA PolSci Y3 Decision Support');
  const transitionReadiness = await generateStructured(gateway, structuredPrompt('Transition readiness: what is ready vs fragile and how to stabilize'), 'BA PolSci Y3 Transition Readiness');
  const gapAnalysis = await generateStructured(gateway, structuredPrompt('Gap analysis: biggest execution risks and how to fix them'), 'BA PolSci Y3 Gap Analysis');

  // Category insights (short JSON map)
  let categoryInsights: Record<BAPolSciY3CategoryId, string> | null = null;
  try {
    const res = await gateway.callAI({
      role: 'explanation',
      prompt: `
Return STRICT JSON ONLY: an object with keys:
civil_services_upsc, policy_governance, law_public_affairs, political_communication, research_academia
Each value: 2-4 sentences: "why it fits in Year 3 + next 6 months actions + backup advice".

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
Return STRICT JSON ONLY: an array of 8-12 search queries a BA Political Science Year 3 student should use.
Focus on: internships, policy memos, answer writing, admissions/SOP, research methods, and credibility in comms.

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
    decisionSupport,
    transitionReadiness,
    gapAnalysis,
    categoryInsights,
    resourceSearches,
  };
}

export function filterBAPolSciY3AIDescriptions(input: BAPolSciY3AIDescriptions): BAPolSciY3AIDescriptions {
  return input;
}



