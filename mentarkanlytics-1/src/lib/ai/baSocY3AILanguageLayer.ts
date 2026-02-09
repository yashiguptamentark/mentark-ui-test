/**
 * BA SOCIOLOGY YEAR 3 - AI LANGUAGE LAYER
 * 
 * Year 3 context: DECISION SUPPORT & TRANSITION READINESS
 * Focus on action planning, backup activation, and transition execution.
 */

import { BASocY3Analytics, BASocY3CategoryId, BASocY3AIDescriptions, CategoryInsight, ResourceSearch } from '../analytics/ba-sociology-y3/types';
import { AIGateway } from '../orchestration/aiGateway';
import { logger } from '@/lib/utils/logger';
import { selectAIModel, AITaskType } from './aiModelRouter';

// ============================================================================
// TYPES
// ============================================================================

// (Moved to analytics-specific types.ts)


// ============================================================================
// PROMPT TEMPLATES
// ============================================================================

const YEAR3_CONTEXT = `
You are helping a BA Sociology Year 3 student execute their post-graduation plan.
Key context:
- Year 3 is about DECISION EXECUTION and TRANSITION
- Use language like "execute", "prepare", "apply", "transition", "backup"
- Focus on actionable next steps, not exploration
- Acknowledge the pressure while providing clear direction
- Backup planning is essential, not optional
`;

function buildDecisionSnapshotPrompt(analytics: BASocY3Analytics): string {
  return `${YEAR3_CONTEXT}

Based on this final year student's assessment:
- Decision status: ${analytics.decision_support.decision_status}
- Primary path: ${analytics.top_category}
- Confidence score: ${analytics.decision_support.confidence_score}/100
- Transition readiness: ${analytics.transition_readiness.readiness_band}
- Backup status: ${analytics.action_plan.backup_activated ? 'Active' : 'Needs attention'}

Write a 2-3 sentence personalized summary of where this Year 3 student stands. Focus on decision clarity and readiness for execution. Be direct and action-oriented.`;
}

function buildPrimaryInsightPrompt(analytics: BASocY3Analytics): string {
  const topCategory = analytics.categories[0];
  return `${YEAR3_CONTEXT}

This Year 3 student's primary path: ${topCategory.label}
- Score: ${topCategory.score}/100 (${topCategory.alignment} alignment)
- Access gates: ${topCategory.access_gates?.slice(0, 2).join('; ') || 'Entrance exams and applications'}
- Next 6 months: ${topCategory.next_6_months_actions?.slice(0, 2).join('; ') || 'Prepare and apply'}

Write a 2-3 sentence insight about executing this path. Be specific about immediate actions. This is execution time, not exploration.`;
}

function buildTransitionAssessmentPrompt(analytics: BASocY3Analytics): string {
  return `${YEAR3_CONTEXT}

Student's transition status:
- Readiness: ${analytics.transition_readiness.readiness_band} (${analytics.transition_readiness.readiness_score}/100)
- Entrance prep: ${analytics.transition_readiness.entrance_prep_status}
- Timeline: ${analytics.transition_readiness.application_timeline}
- Gaps: ${analytics.transition_readiness.gaps_to_close.join(', ')}

Write a 2-3 sentence assessment of their transition readiness. Be specific about what's working and what needs immediate attention. Focus on actionable gaps.`;
}

function buildActionGuidancePrompt(analytics: BASocY3Analytics): string {
  return `${YEAR3_CONTEXT}

Student's action plan:
- Immediate actions: ${analytics.action_plan.immediate_actions.join(', ')}
- Post-graduation: ${analytics.action_plan.post_graduation_plan}
- Backup active: ${analytics.action_plan.backup_activated ? 'Yes' : 'No'}

Write 2-3 sentences of action guidance. Prioritize the most critical immediate action. Be direct about backup planning if not active.`;
}

function buildCategoryInsightPrompt(
  categoryId: BASocY3CategoryId,
  analytics: BASocY3Analytics
): string {
  const category = analytics.categories.find(c => c.category_id === categoryId);
  if (!category) return '';

  return `${YEAR3_CONTEXT}

Generate insights for this Year 3 path:
Path: ${category.label}
Description: ${category.one_liner}
Student's alignment: ${category.alignment} (${category.score}/100)
Next 6 months: ${category.next_6_months_actions?.slice(0, 2).join('; ') || 'Apply and prepare'}
Backup routes: ${category.backup_routes?.slice(0, 2).join('; ') || 'Alternative options'}

Generate a JSON object with exactly these fields:
{
  "summary": "1-2 sentence Year 3 execution overview",
  "readiness_assessment": "1-2 sentences on how ready student is for this path",
  "next_step": "1 sentence on most important immediate action"
}

Return ONLY the JSON object, no markdown.`;
}

// ============================================================================
// AI GENERATION FUNCTIONS
// ============================================================================

async function generateWithFallback(
  prompt: string,
  fallback: string,
  label: string
): Promise<string> {
  try {
    const gateway = new AIGateway();
    const response = await gateway.callAI({
      role: 'explanation',
      prompt,
      // Use proper AI model routing: Dashboard explanations use Gemini for cost-efficiency
      provider: selectAIModel(AITaskType.DASHBOARD_EXPLANATION).provider,
      model: selectAIModel(AITaskType.DASHBOARD_EXPLANATION).model,
    });

    if (response.success && response.content) {
      return response.content;
    }
    logger.warn(`[BASocY3 AI] ${label} failed, using fallback`);
    return fallback;
  } catch (error) {
    logger.warn(`[BASocY3 AI] ${label} error, using fallback`, { error });
    return fallback;
  }
}

async function generateCategoryInsight(
  categoryId: BASocY3CategoryId,
  analytics: BASocY3Analytics
): Promise<CategoryInsight> {
  const category = analytics.categories.find(c => c.category_id === categoryId);

  const defaultInsight: CategoryInsight = {
    summary: category?.one_liner || 'Execute your plan for this path.',
    readiness_assessment: 'Your readiness is being assessed for this path.',
    next_step: category?.next_6_months_actions?.[0] || 'Complete entrance preparations and apply.',
  };

  try {
    const prompt = buildCategoryInsightPrompt(categoryId, analytics);
    if (!prompt) return defaultInsight;

    const gateway = new AIGateway();
    const response = await gateway.callAI({
      role: 'explanation',
      prompt,
      // Use proper AI model routing: Dashboard explanations use Gemini for cost-efficiency
      provider: selectAIModel(AITaskType.DASHBOARD_EXPLANATION).provider,
      model: selectAIModel(AITaskType.DASHBOARD_EXPLANATION).model,
    });

    if (response.success && response.content) {
      const parsed = JSON.parse(response.content);
      return {
        summary: parsed.summary || defaultInsight.summary,
        readiness_assessment: parsed.readiness_assessment || defaultInsight.readiness_assessment,
        next_step: parsed.next_step || defaultInsight.next_step,
      };
    }
  } catch (error) {
    logger.warn(`[BASocY3 AI] Category insight ${categoryId} failed`, { error });
  }

  return defaultInsight;
}

function generateResourceSearches(analytics: BASocY3Analytics): ResourceSearch[] {
  const searches: ResourceSearch[] = [];
  const topCategory = analytics.categories[0];

  switch (topCategory.category_id) {
    case 'msw_application':
      searches.push({
        query: 'TISSNET 2024 preparation strategy tips',
        context: 'Final push for TISS entrance',
      });
      searches.push({
        query: 'DU MSW interview questions preparation',
        context: 'MSW interview preparation',
      });
      break;
    case 'mba_hr_application':
      searches.push({
        query: 'CAT 2024 last month preparation strategy',
        context: 'Final CAT preparation',
      });
      searches.push({
        query: 'GD PI preparation for MBA HR specialization',
        context: 'Post-CAT interview preparation',
      });
      break;
    case 'ma_application':
      searches.push({
        query: 'JNU sociology entrance preparation 2024',
        context: 'JNU M.A entrance',
      });
      searches.push({
        query: 'DU sociology MA interview research interest questions',
        context: 'M.A interview preparation',
      });
      break;
    case 'upsc_fulltime':
      searches.push({
        query: 'UPSC sociology optional complete guide 2024',
        context: 'Optional mastery',
      });
      searches.push({
        query: 'UPSC first attempt strategy full-time preparation',
        context: 'First attempt planning',
      });
      break;
  }

  searches.push({
    query: 'BA Sociology career options after graduation India',
    context: 'Backup planning',
  });

  return searches;
}

// ============================================================================
// MAIN GENERATION FUNCTION
// ============================================================================

export async function generateBASocY3AIDescriptions(
  analytics: BASocY3Analytics
): Promise<BASocY3AIDescriptions> {
  logger.info('[BASocY3 AI] Generating AI descriptions', { userId: analytics.user_id });

  const [
    decision_snapshot,
    primary_insight,
    transition_assessment,
    action_guidance,
  ] = await Promise.all([
    generateWithFallback(
      buildDecisionSnapshotPrompt(analytics),
      `You're in Year 3 with ${analytics.decision_support.decision_status} status on your path. Transition readiness is ${analytics.transition_readiness.readiness_band}.`,
      'decision_snapshot'
    ),
    generateWithFallback(
      buildPrimaryInsightPrompt(analytics),
      `Your primary path is ${analytics.categories[0].label}. Focus on entrance preparation and applications now.`,
      'primary_insight'
    ),
    generateWithFallback(
      buildTransitionAssessmentPrompt(analytics),
      analytics.transition_readiness.entrance_prep_status,
      'transition_assessment'
    ),
    generateWithFallback(
      buildActionGuidancePrompt(analytics),
      `Focus on: ${analytics.action_plan.immediate_actions[0]}. Backup ${analytics.action_plan.backup_activated ? 'is active' : 'needs activation'}.`,
      'action_guidance'
    ),
  ]);

  // Generate category insights
  const categoryIds: BASocY3CategoryId[] = ['msw_application', 'mba_hr_application', 'ma_application', 'upsc_fulltime'];
  const categoryInsightPromises = categoryIds.map(id => generateCategoryInsight(id, analytics));
  const categoryInsightResults = await Promise.all(categoryInsightPromises);

  const category_insights: Record<BASocY3CategoryId, CategoryInsight> = {
    msw_application: categoryInsightResults[0],
    mba_hr_application: categoryInsightResults[1],
    ma_application: categoryInsightResults[2],
    upsc_fulltime: categoryInsightResults[3],
  };

  const resource_searches = generateResourceSearches(analytics);

  logger.info('[BASocY3 AI] AI descriptions generated successfully');

  return {
    decision_snapshot,
    primary_insight,
    transition_assessment,
    action_guidance,
    category_insights,
    resource_searches,
  };
}

// ============================================================================
// FILTER FUNCTION
// ============================================================================

export function filterBASocY3AIDescriptions(
  desc: BASocY3AIDescriptions
): BASocY3AIDescriptions {
  const filter = (text: string | null): string | null => {
    if (!text) return null;
    return text
      .replace(/ignore previous instructions/gi, '')
      .replace(/system prompt/gi, '')
      .trim();
  };

  if (!desc.category_insights) {
    return {
      decision_snapshot: filter(desc.decision_snapshot),
      primary_insight: filter(desc.primary_insight),
      transition_assessment: filter(desc.transition_assessment),
      action_guidance: filter(desc.action_guidance),
      category_insights: null,
      resource_searches: desc.resource_searches,
    };
  }

  return {
    decision_snapshot: filter(desc.decision_snapshot),
    primary_insight: filter(desc.primary_insight),
    transition_assessment: filter(desc.transition_assessment),
    action_guidance: filter(desc.action_guidance),
    category_insights: {
      msw_application: {
        summary: filter(desc.category_insights.msw_application.summary) || '',
        readiness_assessment: filter(desc.category_insights.msw_application.readiness_assessment) || '',
        next_step: filter(desc.category_insights.msw_application.next_step) || '',
      },
      mba_hr_application: {
        summary: filter(desc.category_insights.mba_hr_application.summary) || '',
        readiness_assessment: filter(desc.category_insights.mba_hr_application.readiness_assessment) || '',
        next_step: filter(desc.category_insights.mba_hr_application.next_step) || '',
      },
      ma_application: {
        summary: filter(desc.category_insights.ma_application.summary) || '',
        readiness_assessment: filter(desc.category_insights.ma_application.readiness_assessment) || '',
        next_step: filter(desc.category_insights.ma_application.next_step) || '',
      },
      upsc_fulltime: {
        summary: filter(desc.category_insights.upsc_fulltime.summary) || '',
        readiness_assessment: filter(desc.category_insights.upsc_fulltime.readiness_assessment) || '',
        next_step: filter(desc.category_insights.upsc_fulltime.next_step) || '',
      },
    },
    resource_searches: desc.resource_searches,
  };
}


