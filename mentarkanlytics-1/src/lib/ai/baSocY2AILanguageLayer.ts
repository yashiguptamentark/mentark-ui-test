/**
 * BA SOCIOLOGY YEAR 2 - AI LANGUAGE LAYER
 * 
 * Year 2 context: CLARITY DEVELOPMENT & FOUNDATION BUILDING
 * Focus on helping students narrow down and build specific foundations.
 */

import { BASocY2Analytics, BASocY2CategoryId, BASocY2AIDescriptions, CategoryInsight, ResourceSearch } from '../analytics/ba-sociology-y2/types';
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

const YEAR2_CONTEXT = `
You are helping a BA Sociology Year 2 student develop clarity and build foundation.
Key context:
- Year 2 is about CLARITY DEVELOPMENT and FOUNDATION BUILDING
- Use language like "clarify", "focus", "build", "strengthen", "narrow down"
- Students should be moving from exploration to more focused preparation
- Still not final decision time, but direction should be emerging
- Acknowledge the pressure to decide while encouraging thoughtful narrowing
`;

function buildClaritySnapshotPrompt(analytics: BASocY2Analytics): string {
  return `${YEAR2_CONTEXT}

Based on this Year 2 student's assessment:
- Clarity level: ${analytics.clarity_development.clarity_level}
- Primary direction: ${analytics.top_category}
- Confidence score: ${analytics.clarity_development.confidence_score}/100
- Foundation strength: ${analytics.foundation_strength.strength_band}
- Path narrowing status: ${analytics.path_narrowing.narrowing_status}

Write a 2-3 sentence personalized summary of where this Year 2 student stands in developing clarity. Be encouraging but acknowledge areas that need more focus. Frame around "building clarity" and "strengthening foundation".`;
}

function buildPrimaryInsightPrompt(analytics: BASocY2Analytics): string {
  const topCategory = analytics.categories[0];
  return `${YEAR2_CONTEXT}

This Year 2 student's primary direction: ${topCategory.label}
- Score: ${topCategory.score}/100 (${topCategory.alignment} alignment)
- Clarity indicators: ${topCategory.clarity_indicators?.slice(0, 2).join('; ') || 'Developing'}
- Foundation checklist progress: ${topCategory.foundation_checklist?.slice(0, 2).join('; ') || 'In progress'}

Write a 2-3 sentence insight about this direction. Focus on what Year 2 actions would strengthen this path. Be specific about foundation-building.`;
}

function buildFoundationAssessmentPrompt(analytics: BASocY2Analytics): string {
  return `${YEAR2_CONTEXT}

Student's foundation status:
- Overall strength: ${analytics.foundation_strength.strength_band} (${analytics.foundation_strength.strength_score}/100)
- Completed: ${analytics.foundation_strength.completed_foundations.join(', ')}
- In progress: ${analytics.foundation_strength.in_progress_foundations.join(', ')}
- Gaps: ${analytics.foundation_strength.gaps_to_address.join(', ')}

Write a 2-3 sentence assessment of their foundation status. Be specific about what's working and what needs attention. Frame positively but honestly.`;
}

function buildPathNarrowingGuidancePrompt(analytics: BASocY2Analytics): string {
  return `${YEAR2_CONTEXT}

Student's path narrowing status:
- Status: ${analytics.path_narrowing.narrowing_status}
- Focused paths: ${analytics.path_narrowing.focused_paths.join(', ')}
- Deprioritized: ${analytics.path_narrowing.deprioritized_paths.join(', ') || 'None yet'}
- Decision timeline: ${analytics.path_narrowing.decision_timeline}

Write 2-3 sentences guiding this student on path narrowing. If they're still broad, suggest how to narrow. If narrowing, validate and suggest next steps. If narrowed, affirm and focus on foundation.`;
}

function buildCategoryInsightPrompt(
  categoryId: BASocY2CategoryId,
  analytics: BASocY2Analytics
): string {
  const category = analytics.categories.find(c => c.category_id === categoryId);
  if (!category) return '';

  return `${YEAR2_CONTEXT}

Generate insights for this career path (Year 2 focus):
Path: ${category.label}
Description: ${category.one_liner}
Student's alignment: ${category.alignment} (${category.score}/100)
Year 2 milestones: ${category.year2_milestones?.slice(0, 2).join('; ') || 'Building foundation'}
Foundation checklist: ${category.foundation_checklist?.slice(0, 2).join('; ') || 'In progress'}

Generate a JSON object with exactly these fields:
{
  "summary": "1-2 sentence Year 2 overview of this path",
  "why_this_might_fit": "1-2 sentences connecting student's signals to this path",
  "foundation_focus": "1-2 sentences on what to build in Year 2 for this path"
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
    logger.warn(`[BASocY2 AI] ${label} failed, using fallback`);
    return fallback;
  } catch (error) {
    logger.warn(`[BASocY2 AI] ${label} error, using fallback`, { error });
    return fallback;
  }
}

async function generateCategoryInsight(
  categoryId: BASocY2CategoryId,
  analytics: BASocY2Analytics
): Promise<CategoryInsight> {
  const category = analytics.categories.find(c => c.category_id === categoryId);

  const defaultInsight: CategoryInsight = {
    summary: category?.one_liner || 'Focus on building foundation for this path.',
    why_this_might_fit: category?.why_fit[0] || 'Your signals suggest potential alignment.',
    foundation_focus: category?.year2_milestones?.[0] || 'Build relevant skills and experiences.',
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
        why_this_might_fit: parsed.why_this_might_fit || defaultInsight.why_this_might_fit,
        foundation_focus: parsed.foundation_focus || defaultInsight.foundation_focus,
      };
    }
  } catch (error) {
    logger.warn(`[BASocY2 AI] Category insight ${categoryId} failed`, { error });
  }

  return defaultInsight;
}

function generateResourceSearches(analytics: BASocY2Analytics): ResourceSearch[] {
  const searches: ResourceSearch[] = [];
  const topCategory = analytics.categories[0];

  switch (topCategory.category_id) {
    case 'msw_track':
      searches.push({
        query: 'TISS MSW entrance preparation strategy',
        context: 'Preparing for premier MSW program',
      });
      searches.push({
        query: 'Social work internship opportunities India Year 2 student',
        context: 'Building fieldwork experience',
      });
      break;
    case 'mba_hr_route':
      searches.push({
        query: 'CAT preparation for humanities students Year 2 strategy',
        context: 'Starting CAT preparation effectively',
      });
      searches.push({
        query: 'MBA HR specialization best B-schools India',
        context: 'Understanding target schools',
      });
      break;
    case 'ma_research':
      searches.push({
        query: 'JNU DU sociology MA entrance preparation books',
        context: 'M.A entrance preparation resources',
      });
      searches.push({
        query: 'Academic sociology research areas India emerging topics',
        context: 'Identifying research interests',
      });
      break;
    case 'upsc_prep':
      searches.push({
        query: 'UPSC sociology optional Year 2 preparation strategy',
        context: 'Building optional foundation',
      });
      searches.push({
        query: 'UPSC current affairs strategy for Year 2 students',
        context: 'Building current affairs habit',
      });
      break;
  }

  searches.push({
    query: 'BA Sociology Year 2 career planning India',
    context: 'General Year 2 guidance',
  });

  return searches;
}

// ============================================================================
// MAIN GENERATION FUNCTION
// ============================================================================

export async function generateBASocY2AIDescriptions(
  analytics: BASocY2Analytics
): Promise<BASocY2AIDescriptions> {
  logger.info('[BASocY2 AI] Generating AI descriptions', { userId: analytics.user_id });

  const [
    clarity_snapshot,
    primary_insight,
    foundation_assessment,
    path_narrowing_guidance,
  ] = await Promise.all([
    generateWithFallback(
      buildClaritySnapshotPrompt(analytics),
      `You're developing clarity in Year 2 with ${analytics.clarity_development.clarity_level} direction. Your foundation is ${analytics.foundation_strength.strength_band} — continue building.`,
      'clarity_snapshot'
    ),
    generateWithFallback(
      buildPrimaryInsightPrompt(analytics),
      `Your responses show strongest alignment with ${analytics.categories[0].label}. Year 2 is the time to test this direction through focused activities.`,
      'primary_insight'
    ),
    generateWithFallback(
      buildFoundationAssessmentPrompt(analytics),
      `Your foundation is ${analytics.foundation_strength.strength_band}. ${analytics.foundation_strength.completed_foundations[0] || 'Building steadily.'}`,
      'foundation_assessment'
    ),
    generateWithFallback(
      buildPathNarrowingGuidancePrompt(analytics),
      analytics.path_narrowing.decision_timeline,
      'path_narrowing_guidance'
    ),
  ]);

  // Generate category insights
  const categoryIds: BASocY2CategoryId[] = ['msw_track', 'mba_hr_route', 'ma_research', 'upsc_prep'];
  const categoryInsightPromises = categoryIds.map(id => generateCategoryInsight(id, analytics));
  const categoryInsightResults = await Promise.all(categoryInsightPromises);

  const category_insights: Record<BASocY2CategoryId, CategoryInsight> = {
    msw_track: categoryInsightResults[0],
    mba_hr_route: categoryInsightResults[1],
    ma_research: categoryInsightResults[2],
    upsc_prep: categoryInsightResults[3],
  };

  const resource_searches = generateResourceSearches(analytics);

  logger.info('[BASocY2 AI] AI descriptions generated successfully');

  return {
    clarity_snapshot,
    primary_insight,
    foundation_assessment,
    path_narrowing_guidance,
    category_insights,
    resource_searches,
  };
}

// ============================================================================
// FILTER FUNCTION
// ============================================================================

export function filterBASocY2AIDescriptions(
  desc: BASocY2AIDescriptions
): BASocY2AIDescriptions {
  const filter = (text: string | null): string | null => {
    if (!text) return null;
    return text
      .replace(/ignore previous instructions/gi, '')
      .replace(/system prompt/gi, '')
      .trim();
  };

  if (!desc.category_insights) {
    return {
      clarity_snapshot: filter(desc.clarity_snapshot),
      primary_insight: filter(desc.primary_insight),
      foundation_assessment: filter(desc.foundation_assessment),
      path_narrowing_guidance: filter(desc.path_narrowing_guidance),
      category_insights: null,
      resource_searches: desc.resource_searches,
    };
  }

  return {
    clarity_snapshot: filter(desc.clarity_snapshot),
    primary_insight: filter(desc.primary_insight),
    foundation_assessment: filter(desc.foundation_assessment),
    path_narrowing_guidance: filter(desc.path_narrowing_guidance),
    category_insights: {
      msw_track: {
        summary: filter(desc.category_insights.msw_track.summary) || '',
        why_this_might_fit: filter(desc.category_insights.msw_track.why_this_might_fit) || '',
        foundation_focus: filter(desc.category_insights.msw_track.foundation_focus) || '',
      },
      mba_hr_route: {
        summary: filter(desc.category_insights.mba_hr_route.summary) || '',
        why_this_might_fit: filter(desc.category_insights.mba_hr_route.why_this_might_fit) || '',
        foundation_focus: filter(desc.category_insights.mba_hr_route.foundation_focus) || '',
      },
      ma_research: {
        summary: filter(desc.category_insights.ma_research.summary) || '',
        why_this_might_fit: filter(desc.category_insights.ma_research.why_this_might_fit) || '',
        foundation_focus: filter(desc.category_insights.ma_research.foundation_focus) || '',
      },
      upsc_prep: {
        summary: filter(desc.category_insights.upsc_prep.summary) || '',
        why_this_might_fit: filter(desc.category_insights.upsc_prep.why_this_might_fit) || '',
        foundation_focus: filter(desc.category_insights.upsc_prep.foundation_focus) || '',
      },
    },
    resource_searches: desc.resource_searches,
  };
}


