/**
 * BA SOCIOLOGY YEAR 1 - AI LANGUAGE LAYER
 * 
 * Generates AI-enhanced descriptions personalized to user signals.
 * Year 1 context: EXPLORATION, not decision.
 */

import { BASocY1Analytics, BASocY1CategoryId, BASocY1AIDescriptions, CategoryInsight, ResourceSearch } from '../analytics/ba-sociology-y1/types';
import { AIGateway } from '../orchestration/aiGateway';
import { logger } from '@/lib/utils/logger';
import { selectAIModel, AITaskType } from './aiModelRouter';

// ============================================================================
// TYPES
// ============================================================================

// (Moved to shared-types.ts or analytics-specific types.ts)


// ============================================================================
// PROMPT TEMPLATES
// ============================================================================

const YEAR1_CONTEXT = `
You are helping a BA Sociology Year 1 student explore career possibilities. 
Key context:
- Year 1 is EXPLORATION time, not decision time
- Use language like "explore", "test", "discover", "try", "see if you enjoy"
- AVOID phrases like "you should pursue", "this is your path", "commit to"
- Be encouraging but realistic about challenges
- Sociology students often face family pressure about "practical" careers — acknowledge this
`;

function buildFoundationSnapshotPrompt(analytics: BASocY1Analytics): string {
  return `${YEAR1_CONTEXT}

Based on this student's assessment:
- Top orientation: ${analytics.top_category}
- Exploration readiness: ${analytics.exploration_snapshot.exploration_readiness}
- Key interests: ${analytics.exploration_snapshot.key_interests.join(', ')}
- Foundation readiness: ${analytics.foundation_readiness.readiness_band}

Write a 2-3 sentence personalized summary of where this Year 1 Sociology student stands in their exploration journey. Be warm, encouraging, and realistic. Focus on exploration, not decisions.`;
}

function buildPrimaryInsightPrompt(analytics: BASocY1Analytics): string {
  const topCategory = analytics.categories[0];
  return `${YEAR1_CONTEXT}

This Year 1 Sociology student shows strongest interest in: ${topCategory.label}
- Score: ${topCategory.score}/100 (${topCategory.alignment} alignment)
- Why this might fit: ${topCategory.why_fit.slice(0, 2).join('; ')}
- Potential blockers: ${topCategory.blocker_reasons.length > 0 ? topCategory.blocker_reasons.join('; ') : 'None identified'}

Write a 2-3 sentence insight about this orientation. Frame it as "worth exploring" not "your path". Be encouraging but include one realistic consideration.`;
}

function buildInterestSnapshotPrompt(analytics: BASocY1Analytics): string {
  return `${YEAR1_CONTEXT}

This student's interest profile:
- Strongest pull: ${analytics.interest_discovery.strongest_pull}
- Curiosity areas: ${analytics.interest_discovery.curiosity_areas.join(', ')}
- Hesitation areas: ${analytics.interest_discovery.hesitation_areas.join(', ')}

Write a 2-3 sentence summary of what genuinely interests this student. Validate their curiosities while gently acknowledging hesitations as normal for Year 1.`;
}

function buildFocusAreasPrompt(analytics: BASocY1Analytics): string {
  return `${YEAR1_CONTEXT}

Student's foundation status:
- Readiness: ${analytics.foundation_readiness.readiness_band}
- Strengths: ${analytics.foundation_readiness.strengths.join(', ')}
- Growth areas: ${analytics.foundation_readiness.growth_areas.join(', ')}

Write 3-4 specific, actionable focus areas for the rest of Year 1. Frame as exploration activities, not career preparation. Keep each item under 15 words.`;
}

function buildCategoryInsightPrompt(
  categoryId: BASocY1CategoryId,
  analytics: BASocY1Analytics
): string {
  const category = analytics.categories.find(c => c.category_id === categoryId);
  if (!category) return '';

  return `${YEAR1_CONTEXT}

Generate insights for this career path exploration:
Path: ${category.label}
Description: ${category.one_liner}
Student's alignment: ${category.alignment} (${category.score}/100)
Why it might fit: ${category.why_fit.join('; ')}
What it demands: ${category.what_demands.slice(0, 3).join('; ')}

Generate a JSON object with exactly these fields:
{
  "summary": "1-2 sentence overview of this path for Year 1 exploration",
  "why_this_might_fit": "1-2 sentences connecting student's signals to this path",
  "how_to_explore": "1-2 sentences with specific Year 1 activities to test interest"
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
    // Use proper AI model routing: Dashboard explanations use Gemini for cost-efficiency
    const gateway = new AIGateway();
    const modelConfig = selectAIModel(AITaskType.DASHBOARD_EXPLANATION);
    const response = await gateway.callAI({
      role: 'explanation',
      prompt,
      provider: modelConfig.provider,
      model: modelConfig.model,
    } as any);

    if (response.success && response.content) {
      return response.content;
    }
    logger.warn(`[BASocY1 AI] ${label} failed, using fallback`);
    return fallback;
  } catch (error) {
    logger.warn(`[BASocY1 AI] ${label} error, using fallback`, { error });
    return fallback;
  }
}

async function generateCategoryInsight(
  categoryId: BASocY1CategoryId,
  analytics: BASocY1Analytics
): Promise<CategoryInsight> {
  const category = analytics.categories.find(c => c.category_id === categoryId);

  const defaultInsight: CategoryInsight = {
    summary: category?.one_liner || 'Explore this path to discover if it resonates.',
    why_this_might_fit: category?.why_fit[0] || 'Your signals suggest this is worth exploring.',
    how_to_explore: 'Talk to professionals in this field and try related activities.',
  };

  try {
    const prompt = buildCategoryInsightPrompt(categoryId, analytics);
    if (!prompt) return defaultInsight;

    const gateway = new AIGateway();
    const response = await gateway.callAI({
      role: 'explanation',
      prompt,
      model_preference: 'openai',
    });

    if (response.success && response.content) {
      const parsed = JSON.parse(response.content);
      return {
        summary: parsed.summary || defaultInsight.summary,
        why_this_might_fit: parsed.why_this_might_fit || defaultInsight.why_this_might_fit,
        how_to_explore: parsed.how_to_explore || defaultInsight.how_to_explore,
      };
    }
  } catch (error) {
    logger.warn(`[BASocY1 AI] Category insight ${categoryId} failed`, { error });
  }

  return defaultInsight;
}

function generateResourceSearches(analytics: BASocY1Analytics): ResourceSearch[] {
  const searches: ResourceSearch[] = [];
  const topCategory = analytics.categories[0];

  // Category-specific searches
  switch (topCategory.category_id) {
    case 'social_work':
      searches.push({
        query: 'TISS MSW admission process and career outcomes',
        context: 'Understanding the premier social work program',
      });
      searches.push({
        query: 'Best NGOs to volunteer with as a sociology student India',
        context: 'Finding meaningful volunteer experiences',
      });
      break;
    case 'corporate_hr':
      searches.push({
        query: 'CAT preparation strategy for humanities students',
        context: 'MBA entrance for non-commerce backgrounds',
      });
      searches.push({
        query: 'HR career path after MBA India salary growth',
        context: 'Understanding corporate HR trajectory',
      });
      break;
    case 'research_academia':
      searches.push({
        query: 'JNU DU TISS sociology MA entrance preparation',
        context: 'Top programs for MA Sociology',
      });
      searches.push({
        query: 'Academic career path sociology India timeline',
        context: 'Understanding the professor journey',
      });
      break;
    case 'civil_services':
      searches.push({
        query: 'UPSC sociology optional syllabus and strategy',
        context: 'Preparing sociology as UPSC optional',
      });
      searches.push({
        query: 'UPSC success rate and backup career options',
        context: 'Realistic UPSC planning',
      });
      break;
  }

  // General sociology career search
  searches.push({
    query: 'Career options after BA Sociology India 2024',
    context: 'Broad overview of sociology career paths',
  });

  return searches;
}

// ============================================================================
// MAIN GENERATION FUNCTION
// ============================================================================

export async function generateBASocY1AIDescriptions(
  analytics: BASocY1Analytics
): Promise<BASocY1AIDescriptions> {
  logger.info('[BASocY1 AI] Generating AI descriptions', { userId: analytics.user_id });

  // Generate all descriptions in parallel
  const [
    foundation_snapshot,
    primary_insight,
    interest_snapshot,
    focus_areas,
  ] = await Promise.all([
    generateWithFallback(
      buildFoundationSnapshotPrompt(analytics),
      `You're in Year 1 of your sociology journey — a time for exploration, not decisions. Your responses suggest ${analytics.exploration_snapshot.exploration_readiness} readiness for this exploration phase.`,
      'foundation_snapshot'
    ),
    generateWithFallback(
      buildPrimaryInsightPrompt(analytics),
      `Your responses show strongest alignment with ${analytics.categories[0].label}. This is worth exploring further, but remember — Year 1 is for testing interests, not committing to paths.`,
      'primary_insight'
    ),
    generateWithFallback(
      buildInterestSnapshotPrompt(analytics),
      `${analytics.interest_discovery.strongest_pull}. Your curiosity areas include ${analytics.interest_discovery.curiosity_areas.slice(0, 2).join(' and ')}.`,
      'interest_snapshot'
    ),
    generateWithFallback(
      buildFocusAreasPrompt(analytics),
      analytics.foundation_readiness.recommended_activities.join('\n'),
      'focus_areas'
    ),
  ]);

  // Generate category insights
  const categoryIds: BASocY1CategoryId[] = ['social_work', 'corporate_hr', 'research_academia', 'civil_services'];
  const categoryInsightPromises = categoryIds.map(id => generateCategoryInsight(id, analytics));
  const categoryInsightResults = await Promise.all(categoryInsightPromises);

  const category_insights: Record<BASocY1CategoryId, CategoryInsight> = {
    social_work: categoryInsightResults[0],
    corporate_hr: categoryInsightResults[1],
    research_academia: categoryInsightResults[2],
    civil_services: categoryInsightResults[3],
  };

  // Generate resource searches (no AI needed)
  const resource_searches = generateResourceSearches(analytics);

  logger.info('[BASocY1 AI] AI descriptions generated successfully');

  return {
    foundation_snapshot,
    primary_insight,
    interest_snapshot,
    focus_areas,
    category_insights,
    resource_searches,
  };
}

// ============================================================================
// FILTER FUNCTION (for safety)
// ============================================================================

export function filterBASocY1AIDescriptions(
  desc: BASocY1AIDescriptions
): BASocY1AIDescriptions {
  // Basic filtering — remove any obviously problematic content
  const filter = (text: string | null): string | null => {
    if (!text) return null;
    // Remove potential prompt injection or harmful content
    return text
      .replace(/ignore previous instructions/gi, '')
      .replace(/system prompt/gi, '')
      .trim();
  };

  if (!desc.category_insights) {
    return {
      foundation_snapshot: filter(desc.foundation_snapshot),
      primary_insight: filter(desc.primary_insight),
      interest_snapshot: filter(desc.interest_snapshot),
      focus_areas: filter(desc.focus_areas),
      category_insights: null,
      resource_searches: desc.resource_searches,
    };
  }

  return {
    foundation_snapshot: filter(desc.foundation_snapshot),
    primary_insight: filter(desc.primary_insight),
    interest_snapshot: filter(desc.interest_snapshot),
    focus_areas: filter(desc.focus_areas),
    category_insights: {
      social_work: {
        summary: filter(desc.category_insights.social_work.summary) || '',
        why_this_might_fit: filter(desc.category_insights.social_work.why_this_might_fit) || '',
        how_to_explore: filter(desc.category_insights.social_work.how_to_explore) || '',
      },
      corporate_hr: {
        summary: filter(desc.category_insights.corporate_hr.summary) || '',
        why_this_might_fit: filter(desc.category_insights.corporate_hr.why_this_might_fit) || '',
        how_to_explore: filter(desc.category_insights.corporate_hr.how_to_explore) || '',
      },
      research_academia: {
        summary: filter(desc.category_insights.research_academia.summary) || '',
        why_this_might_fit: filter(desc.category_insights.research_academia.why_this_might_fit) || '',
        how_to_explore: filter(desc.category_insights.research_academia.how_to_explore) || '',
      },
      civil_services: {
        summary: filter(desc.category_insights.civil_services.summary) || '',
        why_this_might_fit: filter(desc.category_insights.civil_services.why_this_might_fit) || '',
        how_to_explore: filter(desc.category_insights.civil_services.how_to_explore) || '',
      },
    },
    resource_searches: desc.resource_searches,
  };
}


