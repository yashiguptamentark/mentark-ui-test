/**
 * BA GENERAL YEAR-2 AI LANGUAGE LAYER
 * 
 * Generates AI-powered descriptions for BA General Year-2 analytics.
 * Focus: Exploration, foundation building, clarity development.
 * 
 * TONE: Exploration-focused + supportive (no premature decisions, clarity-building, foundation emphasis)
 * 
 * IMPROVEMENTS:
 * - 5-section structured format
 * - Enriched context building
 * - Validation layers
 * - Post-processing filters for sensitive states
 * - Enhanced prompt structure with BA General Year-2 specific context
 * - Year-2 specific: Exploration-focused, foundation building, clarity development timeline
 */

import { AIGateway } from '../orchestration/aiGateway';
import { BAY2Analytics } from '../analytics/ba-general-y2/types';
import { BAY2SignalId } from '../analytics/ba-general-y2/types';
import { StructuredDescription } from './commerceY2AILanguageLayer';
import { logger } from '@/lib/utils/logger';
import { selectAIModel, AITaskType } from './aiModelRouter';

// Re-export StructuredDescription for use in other files
export type { StructuredDescription };

// =====================================================
// TYPE DEFINITIONS (5-SECTION FORMAT)
// =====================================================

export interface BAY2AIDescriptions {
  foundationSnapshot: {
    summary: string;
    structured: StructuredDescription;
  };
  primaryInsight: {
    label: string;
    structured: StructuredDescription;
  };
  interestSnapshot: {
    summary: string;
    structured: StructuredDescription;
  };
  focusAreas: {
    summary: string;
    areas: Array<{
      area: string;
      description: string;
      why_important: string;
    }>;
  };
  categoryInsights: Array<{
    categoryId: string;
    summary: string;
    structured: StructuredDescription;
    why_this_might_fit: string[];
    how_to_explore: string[];
  }>;
  resourceSearches: Array<{
    query: string;
    description: string;
  }>;
}

// =====================================================
// AI CONTEXT BUILDER
// =====================================================

export interface BAY2AIContext {
  foundation_profile: {
    exploration_readiness_band: 'High Explorer' | 'Moderate Explorer' | 'Focused' | 'Unclear';
    foundation_building_band: 'Strong Momentum' | 'Building' | 'Slow Start' | 'Drifting';
    clarity_development_band: 'Clear' | 'Forming' | 'Mixed' | 'Unclear';
  };
  domain_profile: {
    academic_engagement_band: 'fragile' | 'strained' | 'developing' | 'stable' | 'strong';
    exploration_curiosity_band: 'fragile' | 'strained' | 'developing' | 'stable' | 'strong';
    initiative_self_direction_band: 'fragile' | 'strained' | 'developing' | 'stable' | 'strong';
    social_orientation_band: 'fragile' | 'strained' | 'developing' | 'stable' | 'strong';
    structure_discipline_band: 'fragile' | 'strained' | 'developing' | 'stable' | 'strong';
    future_orientation_band: 'fragile' | 'strained' | 'developing' | 'stable' | 'strong';
    interest_affinity_band: 'fragile' | 'strained' | 'developing' | 'stable' | 'strong';
  };
  interest_profile: {
    academic_interests: string;
    exploration_activities: string;
    value_driven_interests: string;
    skill_building_interests: string;
  };
  category_alignment: {
    top_categories: Array<{ categoryId: string; alignmentScore: number }>;
    category_diversity: 'focused' | 'moderate' | 'scattered';
  };
  year_context: {
    year: 2;
    emphasis: 'Exploration & Foundation Building Analytics';
    key_question: 'What should I explore and build?';
  };
  confidence_score: number; // Meta-signal: reliability of diagnosis
}

export function buildBAY2AIContext(
  analytics: BAY2Analytics,
  signals: Record<BAY2SignalId, number>
): BAY2AIContext {
  // Build foundation profile from readiness indicators
  const foundation_profile = {
    exploration_readiness_band: analytics.readiness_indicators.exploration_readiness,
    foundation_building_band: analytics.readiness_indicators.foundation_building,
    clarity_development_band: analytics.readiness_indicators.clarity_development,
  };

  // Build domain profile from domain scores
  const domain_profile = {
    academic_engagement_band: analytics.domain_scores.academic_engagement.band,
    exploration_curiosity_band: analytics.domain_scores.exploration_curiosity.band,
    initiative_self_direction_band: analytics.domain_scores.initiative_self_direction.band,
    social_orientation_band: analytics.domain_scores.social_orientation.band,
    structure_discipline_band: analytics.domain_scores.structure_discipline.band,
    future_orientation_band: analytics.domain_scores.future_orientation.band,
    interest_affinity_band: analytics.domain_scores.interest_affinity.band,
  };

  // Build interest profile from interest snapshot
  const interest_profile = {
    academic_interests: analytics.interest_snapshot.academic_interests,
    exploration_activities: analytics.interest_snapshot.exploration_activities,
    value_driven_interests: analytics.interest_snapshot.value_driven_interests,
    skill_building_interests: analytics.interest_snapshot.skill_building_interests,
  };

  // Build category alignment
  const top_categories = analytics.categories
    .slice(0, 3)
    .map(cat => ({ categoryId: cat.id, alignmentScore: cat.alignmentScore }));
  
  const category_diversity = 
    top_categories.length === 1 ? 'focused' :
    top_categories.length === 2 ? 'moderate' :
    'scattered';

  return {
    foundation_profile,
    domain_profile,
    interest_profile,
    category_alignment: {
      top_categories,
      category_diversity,
    },
    year_context: {
      year: 2,
      emphasis: 'Exploration & Foundation Building Analytics',
      key_question: 'What should I explore and build?',
    },
    confidence_score: analytics.metadata.confidence_score,
  };
}

// =====================================================
// VALIDATION LAYERS
// =====================================================

function validateStructuredDescription(data: any): boolean {
  if (!data || typeof data !== 'object') return false;
  
  const requiredFields = [
    'what_this_means',
    'who_typically_shows_this',
    'what_it_typically_indicates',
    'what_to_be_mindful_of',
    'how_it_can_evolve'
  ];

  for (const field of requiredFields) {
    if (!Array.isArray(data[field]) || data[field].length === 0) {
      return false;
    }
    if (!data[field].every((item: any) => typeof item === 'string' && item.trim().length > 0)) {
      return false;
    }
  }

  return true;
}

function validateBAY2AIDescriptions(data: any): boolean {
  if (!data || typeof data !== 'object') return false;
  
  if (!data.foundationSnapshot || 
      !data.foundationSnapshot.summary ||
      !validateStructuredDescription(data.foundationSnapshot.structured)) {
    return false;
  }
  
  if (!data.primaryInsight ||
      !data.primaryInsight.label ||
      !validateStructuredDescription(data.primaryInsight.structured)) {
    return false;
  }
  
  if (!data.interestSnapshot ||
      !data.interestSnapshot.summary ||
      !validateStructuredDescription(data.interestSnapshot.structured)) {
    return false;
  }
  
  if (!data.focusAreas || !Array.isArray(data.focusAreas.areas) || data.focusAreas.areas.length === 0) {
    return false;
  }
  
  if (!Array.isArray(data.categoryInsights) || data.categoryInsights.length === 0) {
    return false;
  }
  
  for (const category of data.categoryInsights) {
    if (!category.categoryId || !validateStructuredDescription(category.structured)) {
      return false;
    }
  }
  
  return true;
}

// =====================================================
// POST-PROCESSING FILTERS
// =====================================================

function filterStructuredDescription(
  description: StructuredDescription,
  context: BAY2AIContext
): StructuredDescription {
  const filtered = { ...description };
  
  // Year-2 specific: Remove urgency language (always, regardless of confidence)
  const urgencyKeywords = [
    'you must',
    'you should',
    'you need to',
    'urgent',
    'immediately',
    'right now',
    'hurry',
    'quickly',
    'as soon as possible',
    'time is running out',
    'don\'t wait',
    'act now',
    'decide now',
    'choose now'
  ];

  filtered.what_to_be_mindful_of = filtered.what_to_be_mindful_of.map(item => {
    let cleaned = item;
    urgencyKeywords.forEach(keyword => {
      cleaned = cleaned.replace(new RegExp(keyword, 'gi'), '');
    });
    return cleaned.trim();
  }).filter(item => item.length > 0);

  // Remove pressure-heavy language if confidence is low
  if (context.confidence_score < 0.4) {
    const pressureKeywords = [
      'intense pressure',
      'high stress',
      'extreme pressure',
      'overwhelming',
      'crushing',
      'unbearable',
      'breakdown',
      'collapse',
      'failure',
      'hopeless',
      'desperate',
      'behind',
      'falling behind',
      'too late'
    ];

    filtered.what_to_be_mindful_of = filtered.what_to_be_mindful_of.filter(
      item => !pressureKeywords.some(keyword => item.toLowerCase().includes(keyword))
    );

    filtered.what_it_typically_indicates = filtered.what_it_typically_indicates.filter(
      item => !pressureKeywords.some(keyword => item.toLowerCase().includes(keyword))
    );
  }

  // Year-2 specific: Remove premature decision language (exploration-focused)
  const decisionKeywords = ['you must decide', 'you need to choose', 'you should pick', 'make a decision', 'commit now'];
  filtered.what_this_means = filtered.what_this_means.map(item => {
    let cleaned = item;
    decisionKeywords.forEach(keyword => {
      cleaned = cleaned.replace(new RegExp(keyword, 'gi'), 'explore and build');
    });
    return cleaned.trim();
  });

  // Year-2 specific: Remove comparison language (normalize exploration)
  const comparisonKeywords = ['better than', 'worse than', 'outperform', 'fall behind', 'ahead of', 'behind others'];
  filtered.what_it_typically_indicates = filtered.what_it_typically_indicates.filter(
    item => !comparisonKeywords.some(keyword => item.toLowerCase().includes(keyword))
  );

  return filtered;
}

export function filterBAY2AIDescriptions(
  descriptions: BAY2AIDescriptions,
  context: BAY2AIContext
): BAY2AIDescriptions {
  return {
    foundationSnapshot: {
      summary: descriptions.foundationSnapshot.summary,
      structured: filterStructuredDescription(descriptions.foundationSnapshot.structured, context),
    },
    primaryInsight: {
      label: descriptions.primaryInsight.label,
      structured: filterStructuredDescription(descriptions.primaryInsight.structured, context),
    },
    interestSnapshot: {
      summary: descriptions.interestSnapshot.summary,
      structured: filterStructuredDescription(descriptions.interestSnapshot.structured, context),
    },
    focusAreas: descriptions.focusAreas,
    categoryInsights: descriptions.categoryInsights.map(category => ({
      ...category,
      structured: filterStructuredDescription(category.structured, context),
    })),
    resourceSearches: descriptions.resourceSearches,
  };
}

// =====================================================
// AI DESCRIPTION GENERATORS (5-SECTION FORMAT)
// =====================================================

/**
 * Generate foundation snapshot description with 5-section format
 */
async function generateFoundationSnapshotDescription(
  analytics: BAY2Analytics,
  signals: Record<BAY2SignalId, number>,
  context: BAY2AIContext,
  aiGateway: AIGateway
): Promise<BAY2AIDescriptions['foundationSnapshot']> {
  const prompt = `You are helping a BA General Year-2 student understand their exploration and foundation building pattern in India.

CRITICAL RULES (YEAR-2 SPECIFIC):
- Do NOT recommend, predict outcomes, rank options, or guarantee success
- Use EXPLORATION-FOCUSED + SUPPORTIVE tone (no urgency, no premature decisions)
- NO urgency language (avoid prescriptive phrases like "must", "should", "act now", "time is running out")
- NO comparison language (avoid phrases like "better than", "worse than", "behind others")
- NO shame language (avoid phrases like "falling behind", "too late", "missed opportunity")
- NO premature decision language (avoid "decide", "choose", "commit" - focus on exploration)
- Explain what this foundation pattern typically means, who usually shows this pattern, what it indicates, what to be mindful of, and how it can evolve
- Use neutral, factual, non-promotional language
- Focus on explaining patterns, not making predictions
- Remember: Year-2 is about exploration and foundation building, NOT decision-making

STUDENT CONTEXT:
- Exploration Readiness: ${context.foundation_profile.exploration_readiness_band}
- Foundation Building: ${context.foundation_profile.foundation_building_band}
- Clarity Development: ${context.foundation_profile.clarity_development_band}
- Confidence Score (Reliability): ${(context.confidence_score * 100).toFixed(0)}%
- Year: 2 (Second year of BA General - exploration and foundation building phase)

DOMAIN SCORES (0-100):
- Academic Engagement: ${analytics.domain_scores.academic_engagement.score} (${analytics.domain_scores.academic_engagement.band})
- Exploration & Curiosity: ${analytics.domain_scores.exploration_curiosity.score} (${analytics.domain_scores.exploration_curiosity.band})
- Initiative & Self-Direction: ${analytics.domain_scores.initiative_self_direction.score} (${analytics.domain_scores.initiative_self_direction.band})
- Social Orientation: ${analytics.domain_scores.social_orientation.score} (${analytics.domain_scores.social_orientation.band})
- Structure & Discipline: ${analytics.domain_scores.structure_discipline.score} (${analytics.domain_scores.structure_discipline.band})
- Future Orientation: ${analytics.domain_scores.future_orientation.score} (${analytics.domain_scores.future_orientation.band})
- Interest Affinity: ${analytics.domain_scores.interest_affinity.score} (${analytics.domain_scores.interest_affinity.band})

YEAR-2 CONTEXT: Second year is about exploration, foundation building, and clarity development. This student is building skills and experiences. The core question is: "What should I explore and build?" Decisions come in Year 3, not Year 2. This is about discovery and building, not choosing.

TASK:
Generate a brief summary (2-3 sentences) and a structured 5-section explanation of what this foundation snapshot means for a BA General Year-2 student in India. Use exploration-focused, supportive language that emphasizes building and discovery.

Return ONLY valid JSON in this format:
{
  "summary": "Brief 2-3 sentence summary that emphasizes exploration and foundation building",
  "structured": {
    "what_this_means": ["bullet point 1", "bullet point 2", "bullet point 3"],
    "who_typically_shows_this": ["bullet point 1", "bullet point 2", "bullet point 3"],
    "what_it_typically_indicates": ["bullet point 1", "bullet point 2", "bullet point 3"],
    "what_to_be_mindful_of": ["bullet point 1", "bullet point 2", "bullet point 3"],
    "how_it_can_evolve": ["bullet point 1", "bullet point 2", "bullet point 3"]
  }
}

`;

  try {
    const aiResponse = await aiGateway.callAI({
      role: 'explanation',
      prompt,
      // Use proper AI model routing: Dashboard explanations use Gemini for cost-efficiency
      provider: selectAIModel(AITaskType.DASHBOARD_EXPLANATION).provider,
      model: selectAIModel(AITaskType.DASHBOARD_EXPLANATION).model,
    });

    if (!aiResponse.success || !aiResponse.content) {
      throw new Error('AI call failed or returned no content');
    }

    let parsed: any;
    try {
      parsed = typeof aiResponse.content === 'string' 
        ? JSON.parse(aiResponse.content) 
        : aiResponse.content;
    } catch {
      const jsonMatch = aiResponse.content.toString().match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        parsed = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error('Failed to parse AI response');
      }
    }

    const result = {
      summary: parsed.summary || 'Your foundation is building through exploration and skill development.',
      structured: {
        what_this_means: Array.isArray(parsed.structured?.what_this_means) 
          ? parsed.structured.what_this_means 
          : ['Your foundation is developing through exploration'],
        who_typically_shows_this: Array.isArray(parsed.structured?.who_typically_shows_this)
          ? parsed.structured.who_typically_shows_this
          : ['BA General Year 2 students exploring their interests'],
        what_it_typically_indicates: Array.isArray(parsed.structured?.what_it_typically_indicates)
          ? parsed.structured.what_it_typically_indicates
          : ['Normal exploration and foundation building phase'],
        what_to_be_mindful_of: Array.isArray(parsed.structured?.what_to_be_mindful_of)
          ? parsed.structured.what_to_be_mindful_of
          : ['Continue exploring and building foundation'],
        how_it_can_evolve: Array.isArray(parsed.structured?.how_it_can_evolve)
          ? parsed.structured.how_it_can_evolve
          : ['Year 2: Continue exploration and foundation building', 'Year 3: Clarity develops through continued exploration'],
      },
    };

    if (!validateStructuredDescription(result.structured)) {
      throw new Error('Final structured description failed validation');
    }

    return result;
  } catch (error) {
    logger.error('Foundation snapshot AI generation failed', error);
    // Return fallback
    return {
      summary: 'Your foundation is building through exploration and skill development. This is normal for Year 2.',
      structured: {
        what_this_means: [
          'You are in the exploration and foundation building phase of BA General',
          'Your foundation is developing through discovery and skill building',
          'Exploration is valuable and helps build clarity over time',
        ],
        who_typically_shows_this: [
          'Second-year BA General students exploring their interests',
          'Those building skills and experiences through exploration',
          'Students developing foundation through learning and trying new things',
        ],
        what_it_typically_indicates: [
          'Normal exploration and foundation building phase',
          'Development of skills and experiences that transfer to any path',
          'Clarity will develop through continued exploration',
        ],
        what_to_be_mindful_of: [
          'Continue exploring different subjects and activities',
          'Build foundation through consistent skill development',
          'Allow clarity to develop naturally through exploration',
        ],
        how_it_can_evolve: [
          'Year 2: Continue exploration and foundation building',
          'Year 2-3: Begin to see patterns in interests and skills',
          'Year 3: Clarity develops through continued exploration',
        ],
      },
    };
  }
}

/**
 * Generate primary insight description with 5-section format
 */
async function generatePrimaryInsightDescription(
  analytics: BAY2Analytics,
  context: BAY2AIContext,
  aiGateway: AIGateway
): Promise<BAY2AIDescriptions['primaryInsight']> {
  const synthesisTitle = analytics.synthesis.title;
  const synthesisBullets = analytics.synthesis.bullets.join('; ');

  const prompt = `You are helping a BA General Year-2 student understand their primary exploration and foundation building pattern in India.

CRITICAL RULES:
- Do NOT recommend, predict outcomes, or guarantee success
- Explain what this pattern typically means, who usually shows this, what it indicates, what to be mindful of, and how it can evolve
- Use neutral, factual, non-promotional language
- Avoid prescriptive language (do not use phrases like "should" or "must" in prescriptive ways)
- Focus on explaining patterns, not making predictions
- Use exploration-focused, supportive tone appropriate for second-year undergraduate students
- NO urgency, NO comparison, NO shame language
- NO premature decision language (focus on exploration and building)

STUDENT CONTEXT:
- Synthesis Title: ${synthesisTitle}
- Synthesis: ${synthesisBullets}
- Exploration Readiness: ${context.foundation_profile.exploration_readiness_band}
- Foundation Building: ${context.foundation_profile.foundation_building_band}
- Clarity Development: ${context.foundation_profile.clarity_development_band}
- Confidence Score (Reliability): ${(context.confidence_score * 100).toFixed(0)}%
- Year: 2 (Second year of BA General - exploration and foundation building phase)

YEAR-2 CONTEXT: Second year is about exploration and foundation building. This pattern shows how students typically build their foundation in Year 2. The core question is: "What should I explore and build?" This is descriptive, not prescriptive.

TASK:
Generate a label and structured 5-section explanation of what this primary insight pattern means for a BA General Year-2 student in India.

Return ONLY valid JSON in this format:
{
  "label": "Human-readable label for this insight",
  "structured": {
    "what_this_means": ["bullet point 1", "bullet point 2", "bullet point 3"],
    "who_typically_shows_this": ["bullet point 1", "bullet point 2", "bullet point 3"],
    "what_it_typically_indicates": ["bullet point 1", "bullet point 2", "bullet point 3"],
    "what_to_be_mindful_of": ["bullet point 1", "bullet point 2", "bullet point 3"],
    "how_it_can_evolve": ["bullet point 1", "bullet point 2", "bullet point 3"]
  }
}

`;

  try {
    const aiResponse = await aiGateway.callAI({
      role: 'explanation',
      prompt,
      // Use proper AI model routing: Dashboard explanations use Gemini for cost-efficiency
      provider: selectAIModel(AITaskType.DASHBOARD_EXPLANATION).provider,
      model: selectAIModel(AITaskType.DASHBOARD_EXPLANATION).model,
    });

    if (!aiResponse.success || !aiResponse.content) {
      throw new Error('AI call failed or returned no content');
    }

    let parsed: any;
    try {
      parsed = typeof aiResponse.content === 'string' 
        ? JSON.parse(aiResponse.content) 
        : aiResponse.content;
    } catch {
      const jsonMatch = aiResponse.content.toString().match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        parsed = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error('Failed to parse AI response');
      }
    }

    const result = {
      label: parsed.label || synthesisTitle,
      structured: {
        what_this_means: Array.isArray(parsed.structured?.what_this_means) 
          ? parsed.structured.what_this_means 
          : synthesisBullets.split('; ').slice(0, 3),
        who_typically_shows_this: Array.isArray(parsed.structured?.who_typically_shows_this)
          ? parsed.structured.who_typically_shows_this
          : ['BA General Year 2 students'],
        what_it_typically_indicates: Array.isArray(parsed.structured?.what_it_typically_indicates)
          ? parsed.structured.what_it_typically_indicates
          : ['Normal exploration and foundation building phase'],
        what_to_be_mindful_of: Array.isArray(parsed.structured?.what_to_be_mindful_of)
          ? parsed.structured.what_to_be_mindful_of
          : ['Continue exploring and building foundation'],
        how_it_can_evolve: Array.isArray(parsed.structured?.how_it_can_evolve)
          ? parsed.structured.how_it_can_evolve
          : ['Year 2: Continue exploration and foundation building', 'Year 3: Clarity develops through exploration'],
      },
    };

    if (!validateStructuredDescription(result.structured)) {
      throw new Error('Final structured description failed validation');
    }

    return result;
  } catch (error) {
    logger.error('Primary insight AI generation failed', error);
    // Return fallback
    return {
      label: synthesisTitle,
      structured: {
        what_this_means: synthesisBullets.split('; ').slice(0, 3),
        who_typically_shows_this: [
          'BA General Year 2 students exploring their interests',
          'Those building foundation through discovery',
          'Students in exploration and foundation building phase',
        ],
        what_it_typically_indicates: [
          'Normal exploration and foundation building phase',
          'Development of skills and experiences',
          'Clarity will develop over time',
        ],
        what_to_be_mindful_of: [
          'Continue exploring different subjects and activities',
          'Build foundation through consistent skill development',
          'Allow clarity to develop naturally',
        ],
        how_it_can_evolve: [
          'Year 2: Continue exploration and foundation building',
          'Year 2-3: Begin to see patterns in interests',
          'Year 3: Clarity develops through exploration',
        ],
      },
    };
  }
}

/**
 * Generate interest snapshot description with 5-section format
 */
async function generateInterestSnapshotDescription(
  analytics: BAY2Analytics,
  context: BAY2AIContext,
  aiGateway: AIGateway
): Promise<BAY2AIDescriptions['interestSnapshot']> {
  const prompt = `You are helping a BA General Year-2 student understand their interest exploration and skill building pattern in India.

CRITICAL RULES:
- Do NOT recommend, predict outcomes, or guarantee success
- Explain what this interest pattern typically means, who usually shows this, what it indicates, what to be mindful of, and how it can evolve
- Use neutral, factual, non-promotional language
- Focus on exploration and building, not decisions
- Use exploration-focused, supportive tone
- NO urgency, NO comparison, NO shame language

STUDENT CONTEXT:
- Academic Interests: ${context.interest_profile.academic_interests}
- Exploration Activities: ${context.interest_profile.exploration_activities}
- Value-Driven Interests: ${context.interest_profile.value_driven_interests}
- Skill Building Interests: ${context.interest_profile.skill_building_interests}
- Interest Affinity Domain: ${context.domain_profile.interest_affinity_band}
- Exploration & Curiosity Domain: ${context.domain_profile.exploration_curiosity_band}
- Confidence Score (Reliability): ${(context.confidence_score * 100).toFixed(0)}%
- Year: 2 (Second year of BA General - exploration phase)

YEAR-2 CONTEXT: Second year is about exploring interests and building skills. This pattern shows how students typically explore their interests. The focus is on exploration and building, not decisions.

TASK:
Generate a brief summary (2-3 sentences) and a structured 5-section explanation of what this interest snapshot means for a BA General Year-2 student in India.

Return ONLY valid JSON in this format:
{
  "summary": "Brief 2-3 sentence summary about interest exploration",
  "structured": {
    "what_this_means": ["bullet point 1", "bullet point 2", "bullet point 3"],
    "who_typically_shows_this": ["bullet point 1", "bullet point 2", "bullet point 3"],
    "what_it_typically_indicates": ["bullet point 1", "bullet point 2", "bullet point 3"],
    "what_to_be_mindful_of": ["bullet point 1", "bullet point 2", "bullet point 3"],
    "how_it_can_evolve": ["bullet point 1", "bullet point 2", "bullet point 3"]
  }
}

`;

  try {
    const aiResponse = await aiGateway.callAI({
      role: 'explanation',
      prompt,
      // Use proper AI model routing: Dashboard explanations use Gemini for cost-efficiency
      provider: selectAIModel(AITaskType.DASHBOARD_EXPLANATION).provider,
      model: selectAIModel(AITaskType.DASHBOARD_EXPLANATION).model,
    });

    if (!aiResponse.success || !aiResponse.content) {
      throw new Error('AI call failed or returned no content');
    }

    let parsed: any;
    try {
      parsed = typeof aiResponse.content === 'string' 
        ? JSON.parse(aiResponse.content) 
        : aiResponse.content;
    } catch {
      const jsonMatch = aiResponse.content.toString().match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        parsed = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error('Failed to parse AI response');
      }
    }

    const result = {
      summary: parsed.summary || 'You are exploring your interests and building skills through discovery.',
      structured: {
        what_this_means: Array.isArray(parsed.structured?.what_this_means) 
          ? parsed.structured.what_this_means 
          : ['You are exploring different interests and building skills'],
        who_typically_shows_this: Array.isArray(parsed.structured?.who_typically_shows_this)
          ? parsed.structured.who_typically_shows_this
          : ['BA General Year 2 students exploring interests'],
        what_it_typically_indicates: Array.isArray(parsed.structured?.what_it_typically_indicates)
          ? parsed.structured.what_it_typically_indicates
          : ['Normal interest exploration and skill building phase'],
        what_to_be_mindful_of: Array.isArray(parsed.structured?.what_to_be_mindful_of)
          ? parsed.structured.what_to_be_mindful_of
          : ['Continue exploring different interests'],
        how_it_can_evolve: Array.isArray(parsed.structured?.how_it_can_evolve)
          ? parsed.structured.how_it_can_evolve
          : ['Interests will become clearer through exploration'],
      },
    };

    if (!validateStructuredDescription(result.structured)) {
      throw new Error('Final structured description failed validation');
    }

    return result;
  } catch (error) {
    logger.error('Interest snapshot AI generation failed', error);
    // Return fallback
    return {
      summary: 'You are exploring your interests and building skills through discovery. This is normal for Year 2.',
      structured: {
        what_this_means: [
          'You are exploring different academic interests and building skills',
          'Your exploration activities are helping you discover what energizes you',
          'Value-driven and skill-building interests are emerging through exploration',
        ],
        who_typically_shows_this: [
          'BA General Year 2 students exploring their interests',
          'Those building skills through different activities',
          'Students discovering what aligns with their values',
        ],
        what_it_typically_indicates: [
          'Normal interest exploration and skill building phase',
          'Foundation building through trying different things',
          'Development of clarity over time',
        ],
        what_to_be_mindful_of: [
          'Continue exploring different interests and activities',
          'Build skills through practice and discovery',
          'Allow interests to emerge naturally',
        ],
        how_it_can_evolve: [
          'Year 2: Continue exploring and discovering interests',
          'Year 2-3: Begin to see patterns in what energizes you',
          'Year 3: Clarity develops through continued exploration',
        ],
      },
    };
  }
}

/**
 * Generate focus areas description
 */
async function generateFocusAreasDescription(
  analytics: BAY2Analytics,
  context: BAY2AIContext,
  aiGateway: AIGateway
): Promise<BAY2AIDescriptions['focusAreas']> {
  const foundationChecklist = analytics.foundation_building_checklist;
  const explorationTimeline = analytics.exploration_timeline;

  const prompt = `You are helping a BA General Year-2 student understand their focus areas for exploration and foundation building in India.

CRITICAL RULES:
- Do NOT recommend, predict outcomes, or guarantee success
- Focus on exploration and building, not decisions
- Use exploration-focused, supportive tone
- NO urgency, NO comparison, NO shame language

STUDENT CONTEXT:
- Skills to Explore: ${foundationChecklist?.skills_to_explore.join(', ') || 'Various'}
- Activities to Try: ${foundationChecklist?.activities_to_try.join(', ') || 'Different activities'}
- Experiences to Gain: ${foundationChecklist?.experiences_to_gain.join(', ') || 'Various experiences'}
- Knowledge to Build: ${foundationChecklist?.knowledge_to_build.join(', ') || 'Various knowledge'}
- Next 6 Months: ${explorationTimeline?.next_6_months || 'Various exploration'}
- Months 6-12: ${explorationTimeline?.months_6_12 || 'Various exploration'}
- Confidence Score (Reliability): ${(context.confidence_score * 100).toFixed(0)}%
- Year: 2 (Second year of BA General - exploration phase)

TASK:
Generate a summary and focus areas for a BA General Year-2 student. Each focus area should have: area name, description, and why it's important.

Return ONLY valid JSON in this format:
{
  "summary": "Brief summary of focus areas",
  "areas": [
    {
      "area": "Area name",
      "description": "What this area involves",
      "why_important": "Why this matters for exploration"
    }
  ]
}

`;

  try {
    const aiResponse = await aiGateway.callAI({
      role: 'explanation',
      prompt,
      // Use proper AI model routing: Dashboard explanations use Gemini for cost-efficiency
      provider: selectAIModel(AITaskType.DASHBOARD_EXPLANATION).provider,
      model: selectAIModel(AITaskType.DASHBOARD_EXPLANATION).model,
    });

    if (!aiResponse.success || !aiResponse.content) {
      throw new Error('AI call failed or returned no content');
    }

    let parsed: any;
    try {
      parsed = typeof aiResponse.content === 'string' 
        ? JSON.parse(aiResponse.content) 
        : aiResponse.content;
    } catch {
      const jsonMatch = aiResponse.content.toString().match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        parsed = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error('Failed to parse AI response');
      }
    }

    const areas = Array.isArray(parsed.areas) && parsed.areas.length > 0
      ? parsed.areas.slice(0, 4)
      : [
          {
            area: 'Interest Exploration',
            description: 'Explore different subjects, activities, and paths to discover what energizes you',
            why_important: 'Helps identify interests and build clarity for future decisions',
          },
          {
            area: 'Foundation Building',
            description: 'Build skills like writing, research, communication, and analysis',
            why_important: 'Creates foundation that helps in any path you explore',
          },
          {
            area: 'Skill Development',
            description: 'Try different skills and see which ones you enjoy and excel at',
            why_important: 'Helps discover natural strengths and areas of interest',
          },
          {
            area: 'Clarity Development',
            description: 'Notice patterns in what engages you and what aligns with your values',
            why_important: 'Clarity about interests helps guide future exploration',
          },
        ];

    return {
      summary: parsed.summary || 'Focus on exploration and foundation building in Year 2.',
      areas,
    };
  } catch (error) {
    logger.error('Focus areas AI generation failed', error);
    // Return fallback
    return {
      summary: 'Focus on exploration and foundation building in Year 2.',
      areas: [
        {
          area: 'Interest Exploration',
          description: 'Explore different subjects, activities, and paths to discover what energizes you',
          why_important: 'Helps identify interests and build clarity for future decisions',
        },
        {
          area: 'Foundation Building',
          description: 'Build skills like writing, research, communication, and analysis',
          why_important: 'Creates foundation that helps in any path you explore',
        },
        {
          area: 'Skill Development',
          description: 'Try different skills and see which ones you enjoy and excel at',
          why_important: 'Helps discover natural strengths and areas of interest',
        },
      ],
    };
  }
}

/**
 * Generate category insights (top 3 categories)
 */
async function generateCategoryInsights(
  analytics: BAY2Analytics,
  context: BAY2AIContext,
  aiGateway: AIGateway
): Promise<BAY2AIDescriptions['categoryInsights']> {
  const topCategories = analytics.categories.slice(0, 3);

  const insights = await Promise.all(
    topCategories.map(async (category) => {
      const prompt = `You are helping a BA General Year-2 student understand why a career category might fit them in India.

CRITICAL RULES:
- Do NOT recommend, predict outcomes, or guarantee success
- Focus on exploration, not decisions
- Explain why this category might fit, how to explore it
- Use exploration-focused, supportive tone
- NO urgency, NO comparison, NO shame language

STUDENT CONTEXT:
- Category: ${category.label}
- Alignment: ${category.alignment}
- Alignment Score: ${category.alignmentScore}/100
- Why Fit: ${category.why_fit.join('; ')}
- What Demands: ${category.what_demands.join('; ')}
- What to Watch: ${category.what_to_watch.join('; ') || 'None'}
- Confidence Score (Reliability): ${(context.confidence_score * 100).toFixed(0)}%
- Year: 2 (Second year of BA General - exploration phase)

TASK:
Generate a summary, structured explanation, why this might fit, and how to explore this category.

Return ONLY valid JSON in this format:
{
  "summary": "Brief summary of why this category might fit",
  "structured": {
    "what_this_means": ["bullet point 1", "bullet point 2", "bullet point 3"],
    "who_typically_shows_this": ["bullet point 1", "bullet point 2"],
    "what_it_typically_indicates": ["bullet point 1", "bullet point 2"],
    "what_to_be_mindful_of": ["bullet point 1", "bullet point 2"],
    "how_it_can_evolve": ["bullet point 1", "bullet point 2"]
  },
  "why_this_might_fit": ["reason 1", "reason 2", "reason 3"],
  "how_to_explore": ["action 1", "action 2", "action 3"]
}

`;

      try {
        const aiResponse = await aiGateway.callAI({
          role: 'explanation',
          prompt,
          // Use proper AI model routing: Dashboard explanations use Gemini for cost-efficiency
      provider: selectAIModel(AITaskType.DASHBOARD_EXPLANATION).provider,
      model: selectAIModel(AITaskType.DASHBOARD_EXPLANATION).model,
        });

        if (!aiResponse.success || !aiResponse.content) {
          throw new Error('AI call failed');
        }

        let parsed: any;
        try {
          parsed = typeof aiResponse.content === 'string' 
            ? JSON.parse(aiResponse.content) 
            : aiResponse.content;
        } catch {
          const jsonMatch = aiResponse.content.toString().match(/\{[\s\S]*\}/);
          if (jsonMatch) {
            parsed = JSON.parse(jsonMatch[0]);
          } else {
            throw new Error('Failed to parse');
          }
        }

        return {
          categoryId: category.id,
          summary: parsed.summary || `This category aligns with your exploration profile.`,
          structured: {
            what_this_means: Array.isArray(parsed.structured?.what_this_means) 
              ? parsed.structured.what_this_means 
              : category.why_fit.slice(0, 3),
            who_typically_shows_this: Array.isArray(parsed.structured?.who_typically_shows_this)
              ? parsed.structured.who_typically_shows_this
              : ['BA General students exploring this path'],
            what_it_typically_indicates: Array.isArray(parsed.structured?.what_it_typically_indicates)
              ? parsed.structured.what_it_typically_indicates
              : ['Potential fit for exploration'],
            what_to_be_mindful_of: Array.isArray(parsed.structured?.what_to_be_mindful_of)
              ? parsed.structured.what_to_be_mindful_of
              : category.what_to_watch.slice(0, 2),
            how_it_can_evolve: Array.isArray(parsed.structured?.how_it_can_evolve)
              ? parsed.structured.how_it_can_evolve
              : ['Explore this path to see if it fits'],
          },
          why_this_might_fit: Array.isArray(parsed.why_this_might_fit)
            ? parsed.why_this_might_fit
            : category.why_fit.slice(0, 3),
          how_to_explore: Array.isArray(parsed.how_to_explore)
            ? parsed.how_to_explore
            : category.what_demands.slice(0, 3),
        };
      } catch (error) {
        logger.error(`Category insight AI generation failed for ${category.id}`, error);
        // Return fallback
        return {
          categoryId: category.id,
          summary: `This category aligns with your exploration profile.`,
          structured: {
            what_this_means: category.why_fit.slice(0, 3),
            who_typically_shows_this: ['BA General students exploring this path'],
            what_it_typically_indicates: ['Potential fit for exploration'],
            what_to_be_mindful_of: category.what_to_watch.slice(0, 2),
            how_it_can_evolve: ['Explore this path to see if it fits'],
          },
          why_this_might_fit: category.why_fit.slice(0, 3),
          how_to_explore: category.what_demands.slice(0, 3),
        };
      }
    })
  );

  return insights;
}

/**
 * Generate resource searches
 */
async function generateResourceSearches(
  analytics: BAY2Analytics,
  context: BAY2AIContext,
  aiGateway: AIGateway
): Promise<BAY2AIDescriptions['resourceSearches']> {
  const topCategories = analytics.categories.slice(0, 3);
  const searches: Array<{ query: string; description: string }> = [];

  // Generate searches for top categories
  for (const category of topCategories) {
    const categoryNames: Record<string, string> = {
      government_public_service: 'government public service competitive exams',
      postgraduation_academia: 'postgraduation academia research MA programs',
      content_writing_communication: 'content writing communication journalism',
      policy_ngo_development: 'policy NGO development social impact',
      management_transition: 'management transition MBA business',
    };
    
    const categoryName = categoryNames[category.id] || category.label.toLowerCase();
    searches.push({
      query: `BA General second year explore ${categoryName} career path resources India`,
      description: `Resources to explore ${category.label} as a potential direction`,
    });
  }

  // Add general exploration searches
  searches.push({
    query: 'BA General second year exploration activities foundation building India',
    description: 'General resources for Year 2 exploration and foundation building',
  });

  return searches;
}

/**
 * Main function: Generate all BA General Year-2 AI descriptions
 */
export async function generateBAY2AIDescriptions(
  analytics: BAY2Analytics,
  signals: Record<BAY2SignalId, number>
): Promise<BAY2AIDescriptions> {
  try {
    const aiGateway = new AIGateway();
    
    // Build enriched context
    const context = buildBAY2AIContext(analytics, signals);

    // Generate all descriptions in parallel
    const [
      foundationSnapshot,
      primaryInsight,
      interestSnapshot,
      focusAreas,
      categoryInsights,
      resourceSearches,
    ] = await Promise.all([
      generateFoundationSnapshotDescription(analytics, signals, context, aiGateway),
      generatePrimaryInsightDescription(analytics, context, aiGateway),
      generateInterestSnapshotDescription(analytics, context, aiGateway),
      generateFocusAreasDescription(analytics, context, aiGateway),
      generateCategoryInsights(analytics, context, aiGateway),
      generateResourceSearches(analytics, context, aiGateway),
    ]);

    const descriptions: BAY2AIDescriptions = {
      foundationSnapshot,
      primaryInsight,
      interestSnapshot,
      focusAreas,
      categoryInsights,
      resourceSearches,
    };

    // Apply post-processing filters
    const filtered = filterBAY2AIDescriptions(descriptions, context);

    // Final validation
    if (!validateBAY2AIDescriptions(filtered)) {
      logger.warn('BA Y2 AI descriptions failed validation, using filtered version');
    }

    return filtered;
  } catch (error) {
    logger.error('BA Y2 AI description generation failed', error);
    throw error;
  }
}


