/**
 * BA GENERAL YEAR-1 AI LANGUAGE LAYER
 * 
 * Generates AI-powered descriptions for BA General Year-1 analytics.
 * Focus: Orientation, exploration, interest discovery, passion/skills identification, foundation building.
 * 
 * TONE: Reassuring + honest (no urgency, normalize uncertainty, exploration-focused)
 * 
 * IMPROVEMENTS:
 * - 5-section structured format
 * - Enriched context building
 * - Validation layers
 * - Post-processing filters for sensitive states
 * - Enhanced prompt structure with BA General-specific context
 * - Year-1 specific: Reassuring tone, no urgency language, exploration-focused
 */

import { AIGateway } from '../orchestration/aiGateway';
import { BAY1Analytics } from '../analytics/ba-general-y1/types';
import { BAY1SignalId } from '../analytics/ba-general-y1/types';
import { logger } from '@/lib/utils/logger';
import { StructuredDescription } from './commerceY2AILanguageLayer';
import { selectAIModel, AITaskType } from './aiModelRouter';

// Re-export StructuredDescription for use in other files
export type { StructuredDescription };

// =====================================================
// TYPE DEFINITIONS (5-SECTION FORMAT)
// =====================================================

export interface BAY1AIDescriptions {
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

export interface BAY1AIContext {
  foundation_profile: {
    transition_readiness_band: 'Smooth Transition' | 'Managing Well' | 'Challenging' | 'Struggling';
    exploration_readiness_band: 'High Explorer' | 'Moderate Explorer' | 'Focused' | 'Unclear';
    foundation_building_band: 'Strong Momentum' | 'Building' | 'Slow Start' | 'Drifting';
    passion_skills_clarity_band: 'Clear Focus' | 'Forming' | 'Mixed' | 'Unclear';
  };
  domain_profile: {
    interest_discovery_band: 'fragile' | 'strained' | 'developing' | 'stable' | 'strong';
    learning_style_band: 'fragile' | 'strained' | 'developing' | 'stable' | 'strong';
    transition_adaptation_band: 'fragile' | 'strained' | 'developing' | 'stable' | 'strong';
    exploration_curiosity_band: 'fragile' | 'strained' | 'developing' | 'stable' | 'strong';
    initiative_self_direction_band: 'fragile' | 'strained' | 'developing' | 'stable' | 'strong';
    social_orientation_band: 'fragile' | 'strained' | 'developing' | 'stable' | 'strong';
    structure_discipline_band: 'fragile' | 'strained' | 'developing' | 'stable' | 'strong';
    passion_skills_focus_band: 'fragile' | 'strained' | 'developing' | 'stable' | 'strong';
  };
  interest_profile: {
    academic_interests: string;
    passion_areas: string;
    skills_focus: string;
    expression_preferences: string;
  };
  category_alignment: {
    top_categories: Array<{ categoryId: string; alignmentScore: number }>;
    category_diversity: 'focused' | 'moderate' | 'scattered';
  };
  year_context: {
    year: 1;
    emphasis: 'Orientation & Exploration Analytics';
    key_question: 'What should I explore and build?';
  };
  confidence_score: number; // Meta-signal: reliability of diagnosis
}

export function buildBAY1AIContext(
  analytics: BAY1Analytics,
  signals: Record<BAY1SignalId, number>
): BAY1AIContext {
  // Build foundation profile from readiness indicators
  const foundation_profile = {
    transition_readiness_band: analytics.readiness_indicators.transition_readiness,
    exploration_readiness_band: analytics.readiness_indicators.exploration_readiness,
    foundation_building_band: analytics.readiness_indicators.foundation_building,
    passion_skills_clarity_band: analytics.readiness_indicators.passion_skills_clarity,
  };

  // Build domain profile from domain scores
  const domain_profile = {
    interest_discovery_band: analytics.domain_scores.interest_discovery.band,
    learning_style_band: analytics.domain_scores.learning_style.band,
    transition_adaptation_band: analytics.domain_scores.transition_adaptation.band,
    exploration_curiosity_band: analytics.domain_scores.exploration_curiosity.band,
    initiative_self_direction_band: analytics.domain_scores.initiative_self_direction.band,
    social_orientation_band: analytics.domain_scores.social_orientation.band,
    structure_discipline_band: analytics.domain_scores.structure_discipline.band,
    passion_skills_focus_band: analytics.domain_scores.passion_skills_focus.band,
  };

  // Build interest profile from interest snapshot
  const interest_profile = {
    academic_interests: analytics.interest_snapshot.academic_interests,
    passion_areas: analytics.interest_snapshot.passion_areas,
    skills_focus: analytics.interest_snapshot.skills_focus,
    expression_preferences: analytics.interest_snapshot.expression_preferences,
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
      year: 1,
      emphasis: 'Orientation & Exploration Analytics',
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

function validateBAY1AIDescriptions(data: any): boolean {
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
  context: BAY1AIContext
): StructuredDescription {
  const filtered = { ...description };
  
  // Year-1 specific: Remove urgency language (always, regardless of confidence)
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

  // Year-1 specific: Remove comparison language (normalize uncertainty)
  const comparisonKeywords = ['better than', 'worse than', 'outperform', 'fall behind', 'ahead of', 'behind others'];
  filtered.what_it_typically_indicates = filtered.what_it_typically_indicates.filter(
    item => !comparisonKeywords.some(keyword => item.toLowerCase().includes(keyword))
  );

  // Year-1 specific: Remove decision-making language (exploration-focused)
  const decisionKeywords = ['you must decide', 'you need to choose', 'you should pick', 'make a decision'];
  filtered.what_this_means = filtered.what_this_means.map(item => {
    let cleaned = item;
    decisionKeywords.forEach(keyword => {
      cleaned = cleaned.replace(new RegExp(keyword, 'gi'), 'explore and discover');
    });
    return cleaned.trim();
  });

  return filtered;
}

export function filterBAY1AIDescriptions(
  descriptions: BAY1AIDescriptions,
  context: BAY1AIContext
): BAY1AIDescriptions {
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
  analytics: BAY1Analytics,
  signals: Record<BAY1SignalId, number>,
  context: BAY1AIContext,
  aiGateway: AIGateway
): Promise<BAY1AIDescriptions['foundationSnapshot']> {
  const prompt = `You are helping a BA General Year-1 student understand their orientation and exploration foundation in India.

CRITICAL RULES (YEAR-1 SPECIFIC):
- Do NOT recommend, predict outcomes, rank options, or guarantee success
- Use REASSURING + HONEST tone (normalize uncertainty, no urgency)
- NO urgency language (avoid prescriptive phrases like "must", "should", "act now", "time is running out")
- NO comparison language (avoid phrases like "better than", "worse than", "behind others")
- NO shame language (avoid phrases like "falling behind", "too late", "missed opportunity")
- NO decision-making language (avoid "decide", "choose", "pick" - focus on exploration)
- Explain what this foundation pattern typically means, who usually shows this pattern, what it indicates, what to be mindful of, and how it can evolve
- Use neutral, factual, non-promotional language
- Focus on explaining patterns, not making predictions
- Remember: Year-1 is about orientation and exploration, NOT decision-making or career planning

STUDENT CONTEXT:
- Transition Readiness: ${context.foundation_profile.transition_readiness_band}
- Exploration Readiness: ${context.foundation_profile.exploration_readiness_band}
- Foundation Building: ${context.foundation_profile.foundation_building_band}
- Passion & Skills Clarity: ${context.foundation_profile.passion_skills_clarity_band}
- Confidence Score (Reliability): ${(context.confidence_score * 100).toFixed(0)}%
- Year: 1 (First year of BA General - orientation and exploration phase)

DOMAIN SCORES (0-100):
- Interest Discovery: ${analytics.domain_scores.interest_discovery.score} (${analytics.domain_scores.interest_discovery.band})
- Learning Style: ${analytics.domain_scores.learning_style.score} (${analytics.domain_scores.learning_style.band})
- Transition & Adaptation: ${analytics.domain_scores.transition_adaptation.score} (${analytics.domain_scores.transition_adaptation.band})
- Exploration & Curiosity: ${analytics.domain_scores.exploration_curiosity.score} (${analytics.domain_scores.exploration_curiosity.band})
- Initiative & Self-Direction: ${analytics.domain_scores.initiative_self_direction.score} (${analytics.domain_scores.initiative_self_direction.band})
- Social Orientation: ${analytics.domain_scores.social_orientation.score} (${analytics.domain_scores.social_orientation.band})
- Structure & Discipline: ${analytics.domain_scores.structure_discipline.score} (${analytics.domain_scores.structure_discipline.band})
- Passion & Skills Focus: ${analytics.domain_scores.passion_skills_focus.score} (${analytics.domain_scores.passion_skills_focus.band})

YEAR-1 CONTEXT: First year is about orientation, exploration, and foundation building. This student is in an early stage of college life. The core question is: "What should I explore and build?" Uncertainty is normal and expected at this stage. This is about discovery, not decisions.

TASK:
Generate a brief summary (2-3 sentences) and a structured 5-section explanation of what this foundation snapshot means for a BA General Year-1 student in India. Use reassuring, honest language that normalizes uncertainty and emphasizes exploration.

Return ONLY valid JSON in this format:
{
  "summary": "Brief 2-3 sentence summary that normalizes uncertainty and reassures",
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
    // Use proper AI model routing: Dashboard explanations use Gemini for cost-efficiency
    const modelConfig = selectAIModel(AITaskType.DASHBOARD_EXPLANATION);
    const aiResponse = await aiGateway.callAI({
      role: 'explanation',
      prompt,
      provider: modelConfig.provider,
      model: modelConfig.model,
    } as any);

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
      summary: parsed.summary || 'Your foundation is forming through exploration and discovery.',
      structured: {
        what_this_means: Array.isArray(parsed.structured?.what_this_means) 
          ? parsed.structured.what_this_means 
          : ['Your foundation is developing through exploration'],
        who_typically_shows_this: Array.isArray(parsed.structured?.who_typically_shows_this)
          ? parsed.structured.who_typically_shows_this
          : ['Students in their first year of BA General'],
        what_it_typically_indicates: Array.isArray(parsed.structured?.what_it_typically_indicates)
          ? parsed.structured.what_it_typically_indicates
          : ['Normal exploration and discovery phase'],
        what_to_be_mindful_of: Array.isArray(parsed.structured?.what_to_be_mindful_of)
          ? parsed.structured.what_to_be_mindful_of
          : ['Continue exploring and building foundation'],
        how_it_can_evolve: Array.isArray(parsed.structured?.how_it_can_evolve)
          ? parsed.structured.how_it_can_evolve
          : ['Clarity will develop through continued exploration'],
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
      summary: 'Your foundation is forming through exploration and discovery. This is normal for Year 1.',
      structured: {
        what_this_means: [
          'You are in the orientation and exploration phase of BA General',
          'Your foundation is developing through discovery and learning',
          'Uncertainty is normal and expected at this stage',
        ],
        who_typically_shows_this: [
          'First-year BA General students exploring their interests',
          'Students discovering their passions and skills',
          'Those building foundation through exploration',
        ],
        what_it_typically_indicates: [
          'Normal early-stage exploration and discovery',
          'Foundation building through learning and trying new things',
          'Development of interests and skills over time',
        ],
        what_to_be_mindful_of: [
          'Continue exploring different subjects and activities',
          'Build foundation through consistent learning',
          'Allow clarity to develop naturally through exploration',
        ],
        how_it_can_evolve: [
          'Year 1: Continue exploration and foundation building',
          'Year 2: Begin to see patterns in interests and skills',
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
  analytics: BAY1Analytics,
  context: BAY1AIContext,
  aiGateway: AIGateway
): Promise<BAY1AIDescriptions['primaryInsight']> {
  const synthesisTitle = analytics.synthesis.title;
  const synthesisBullets = analytics.synthesis.bullets.join('; ');

  const prompt = `You are helping a BA General Year-1 student understand their primary orientation and exploration pattern in India.

CRITICAL RULES:
- Do NOT recommend, predict outcomes, or guarantee success
- Explain what this pattern typically means, who usually shows this, what it indicates, what to be mindful of, and how it can evolve
- Use neutral, factual, non-promotional language
- Avoid prescriptive language (do not use phrases like "should" or "must" in prescriptive ways)
- Focus on explaining patterns, not making predictions
- Use reassuring, honest tone appropriate for first-year undergraduate students
- NO urgency, NO comparison, NO shame language
- NO decision-making language (focus on exploration)

STUDENT CONTEXT:
- Synthesis Title: ${synthesisTitle}
- Synthesis: ${synthesisBullets}
- Transition Readiness: ${context.foundation_profile.transition_readiness_band}
- Exploration Readiness: ${context.foundation_profile.exploration_readiness_band}
- Foundation Building: ${context.foundation_profile.foundation_building_band}
- Passion & Skills Clarity: ${context.foundation_profile.passion_skills_clarity_band}
- Confidence Score (Reliability): ${(context.confidence_score * 100).toFixed(0)}%
- Year: 1 (First year of BA General - orientation and exploration phase)

YEAR-1 CONTEXT: First year is about orientation and exploration. This pattern shows how students typically begin their BA General journey. The core question is: "What should I explore and build?" This is descriptive, not prescriptive.

TASK:
Generate a label and structured 5-section explanation of what this primary insight pattern means for a BA General Year-1 student in India.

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
    // Use proper AI model routing: Dashboard explanations use Gemini for cost-efficiency
    const modelConfig = selectAIModel(AITaskType.DASHBOARD_EXPLANATION);
    const aiResponse = await aiGateway.callAI({
      role: 'explanation',
      prompt,
      provider: modelConfig.provider,
      model: modelConfig.model,
    } as any);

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
          : ['BA General Year 1 students'],
        what_it_typically_indicates: Array.isArray(parsed.structured?.what_it_typically_indicates)
          ? parsed.structured.what_it_typically_indicates
          : ['Normal exploration and discovery phase'],
        what_to_be_mindful_of: Array.isArray(parsed.structured?.what_to_be_mindful_of)
          ? parsed.structured.what_to_be_mindful_of
          : ['Continue exploring and building foundation'],
        how_it_can_evolve: Array.isArray(parsed.structured?.how_it_can_evolve)
          ? parsed.structured.how_it_can_evolve
          : ['Clarity will develop through continued exploration'],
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
          'BA General Year 1 students exploring their interests',
          'Those building foundation through discovery',
          'Students in orientation and exploration phase',
        ],
        what_it_typically_indicates: [
          'Normal early-stage exploration and discovery',
          'Foundation building through learning',
          'Development of interests over time',
        ],
        what_to_be_mindful_of: [
          'Continue exploring different subjects and activities',
          'Build foundation through consistent learning',
          'Allow clarity to develop naturally',
        ],
        how_it_can_evolve: [
          'Year 1: Continue exploration and foundation building',
          'Year 2: Begin to see patterns in interests',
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
  analytics: BAY1Analytics,
  context: BAY1AIContext,
  aiGateway: AIGateway
): Promise<BAY1AIDescriptions['interestSnapshot']> {
  const prompt = `You are helping a BA General Year-1 student understand their interest and passion discovery pattern in India.

CRITICAL RULES:
- Do NOT recommend, predict outcomes, or guarantee success
- Explain what this interest pattern typically means, who usually shows this, what it indicates, what to be mindful of, and how it can evolve
- Use neutral, factual, non-promotional language
- Focus on exploration and discovery, not decisions
- Use reassuring, honest tone
- NO urgency, NO comparison, NO shame language

STUDENT CONTEXT:
- Academic Interests: ${context.interest_profile.academic_interests}
- Passion Areas: ${context.interest_profile.passion_areas}
- Skills Focus: ${context.interest_profile.skills_focus}
- Expression Preferences: ${context.interest_profile.expression_preferences}
- Interest Discovery Domain: ${context.domain_profile.interest_discovery_band}
- Passion & Skills Focus Domain: ${context.domain_profile.passion_skills_focus_band}
- Confidence Score (Reliability): ${(context.confidence_score * 100).toFixed(0)}%
- Year: 1 (First year of BA General - discovery phase)

YEAR-1 CONTEXT: First year is about discovering interests and passions. This pattern shows how students typically explore their interests. The focus is on exploration, not decisions.

TASK:
Generate a brief summary (2-3 sentences) and a structured 5-section explanation of what this interest snapshot means for a BA General Year-1 student in India.

Return ONLY valid JSON in this format:
{
  "summary": "Brief 2-3 sentence summary about interest discovery",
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
    // Use proper AI model routing: Dashboard explanations use Gemini for cost-efficiency
    const modelConfig = selectAIModel(AITaskType.DASHBOARD_EXPLANATION);
    const aiResponse = await aiGateway.callAI({
      role: 'explanation',
      prompt,
      provider: modelConfig.provider,
      model: modelConfig.model,
    } as any);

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
      summary: parsed.summary || 'You are discovering your interests and passions through exploration.',
      structured: {
        what_this_means: Array.isArray(parsed.structured?.what_this_means) 
          ? parsed.structured.what_this_means 
          : ['You are exploring your interests and passions'],
        who_typically_shows_this: Array.isArray(parsed.structured?.who_typically_shows_this)
          ? parsed.structured.who_typically_shows_this
          : ['BA General Year 1 students discovering interests'],
        what_it_typically_indicates: Array.isArray(parsed.structured?.what_it_typically_indicates)
          ? parsed.structured.what_it_typically_indicates
          : ['Normal interest discovery phase'],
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
      summary: 'You are discovering your interests and passions through exploration. This is normal for Year 1.',
      structured: {
        what_this_means: [
          'You are exploring different academic interests and passions',
          'Your skills focus is developing through discovery',
          'Expression preferences are emerging through exploration',
        ],
        who_typically_shows_this: [
          'BA General Year 1 students discovering their interests',
          'Those exploring different subjects and activities',
          'Students building understanding of their passions',
        ],
        what_it_typically_indicates: [
          'Normal interest discovery and exploration phase',
          'Foundation building through trying different things',
          'Development of clarity over time',
        ],
        what_to_be_mindful_of: [
          'Continue exploring different interests and activities',
          'Build skills through practice and discovery',
          'Allow passions to emerge naturally',
        ],
        how_it_can_evolve: [
          'Year 1: Continue exploring and discovering interests',
          'Year 2: Begin to see patterns in what energizes you',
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
  analytics: BAY1Analytics,
  context: BAY1AIContext,
  aiGateway: AIGateway
): Promise<BAY1AIDescriptions['focusAreas']> {
  const passionSkills = analytics.passion_skills_focus;
  const explorationRoadmap = analytics.exploration_roadmap;

  const prompt = `You are helping a BA General Year-1 student understand their focus areas for exploration and foundation building in India.

CRITICAL RULES:
- Do NOT recommend, predict outcomes, or guarantee success
- Focus on exploration and discovery, not decisions
- Use reassuring, honest tone
- NO urgency, NO comparison, NO shame language

STUDENT CONTEXT:
- Identified Passions: ${passionSkills?.identified_passions.join(', ') || 'Exploring'}
- Skills to Explore: ${passionSkills?.skills_to_explore.join(', ') || 'Various'}
- Activities to Try: ${passionSkills?.activities_to_try.join(', ') || 'Different activities'}
- Year 1 Exploration: ${explorationRoadmap?.year_1_exploration.join('; ') || 'Various exploration'}
- How to Explore Effectively: ${explorationRoadmap?.how_to_explore_effectively.join('; ') || 'Through discovery'}
- Confidence Score (Reliability): ${(context.confidence_score * 100).toFixed(0)}%
- Year: 1 (First year of BA General - exploration phase)

TASK:
Generate a summary and focus areas for a BA General Year-1 student. Each focus area should have: area name, description, and why it's important.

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
    // Use proper AI model routing: Dashboard explanations use Gemini for cost-efficiency
    const modelConfig = selectAIModel(AITaskType.DASHBOARD_EXPLANATION);
    const aiResponse = await aiGateway.callAI({
      role: 'explanation',
      prompt,
      provider: modelConfig.provider,
      model: modelConfig.model,
    } as any);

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
            area: 'Interest Discovery',
            description: 'Explore different subjects and activities to discover what energizes you',
            why_important: 'Helps identify passions and interests for future exploration',
          },
          {
            area: 'Foundation Building',
            description: 'Build study habits, reading skills, and analytical thinking',
            why_important: 'Creates foundation that helps in any path you explore',
          },
          {
            area: 'Skills Exploration',
            description: 'Try different skills like writing, research, communication, organizing',
            why_important: 'Helps discover natural strengths and areas of interest',
          },
          {
            area: 'Passion Identification',
            description: 'Notice what activities and subjects keep you engaged',
            why_important: 'Clarity about passions helps guide future exploration',
          },
        ];

    return {
      summary: parsed.summary || 'Focus on exploration and foundation building in Year 1.',
      areas,
    };
  } catch (error) {
    logger.error('Focus areas AI generation failed', error);
    // Return fallback
    return {
      summary: 'Focus on exploration and foundation building in Year 1.',
      areas: [
        {
          area: 'Interest Discovery',
          description: 'Explore different subjects and activities to discover what energizes you',
          why_important: 'Helps identify passions and interests for future exploration',
        },
        {
          area: 'Foundation Building',
          description: 'Build study habits, reading skills, and analytical thinking',
          why_important: 'Creates foundation that helps in any path you explore',
        },
        {
          area: 'Skills Exploration',
          description: 'Try different skills like writing, research, communication, organizing',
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
  analytics: BAY1Analytics,
  context: BAY1AIContext,
  aiGateway: AIGateway
): Promise<BAY1AIDescriptions['categoryInsights']> {
  const topCategories = analytics.categories.slice(0, 3);

  const insights = await Promise.all(
    topCategories.map(async (category) => {
      const prompt = `You are helping a BA General Year-1 student understand why a career category might fit them in India.

CRITICAL RULES:
- Do NOT recommend, predict outcomes, or guarantee success
- Focus on exploration, not decisions
- Explain why this category might fit, how to explore it
- Use reassuring, honest tone
- NO urgency, NO comparison, NO shame language

STUDENT CONTEXT:
- Category: ${category.label}
- Alignment: ${category.alignment}
- Alignment Score: ${category.alignmentScore}/100
- Why Fit: ${category.why_fit.join('; ')}
- What Demands: ${category.what_demands.join('; ')}
- What to Watch: ${category.what_to_watch.join('; ') || 'None'}
- Confidence Score (Reliability): ${(context.confidence_score * 100).toFixed(0)}%
- Year: 1 (First year of BA General - exploration phase)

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
          model_preference: 'openai',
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
            : category.exploration_activities?.slice(0, 3) || category.what_demands.slice(0, 3),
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
          how_to_explore: category.exploration_activities?.slice(0, 3) || category.what_demands.slice(0, 3),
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
  analytics: BAY1Analytics,
  context: BAY1AIContext,
  aiGateway: AIGateway
): Promise<BAY1AIDescriptions['resourceSearches']> {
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
      query: `BA General first year explore ${categoryName} career path resources India`,
      description: `Resources to explore ${category.label} as a potential direction`,
    });
  }

  // Add general exploration searches
  searches.push({
    query: 'BA General first year exploration activities India',
    description: 'General resources for Year 1 exploration and discovery',
  });

  return searches;
}

/**
 * Main function: Generate all BA General Year-1 AI descriptions
 */
export async function generateBAY1AIDescriptions(
  analytics: BAY1Analytics,
  signals: Record<BAY1SignalId, number>
): Promise<BAY1AIDescriptions> {
  try {
    const aiGateway = new AIGateway();
    
    // Build enriched context
    const context = buildBAY1AIContext(analytics, signals);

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

    const descriptions: BAY1AIDescriptions = {
      foundationSnapshot,
      primaryInsight,
      interestSnapshot,
      focusAreas,
      categoryInsights,
      resourceSearches,
    };

    // Apply post-processing filters
    const filtered = filterBAY1AIDescriptions(descriptions, context);

    // Final validation
    if (!validateBAY1AIDescriptions(filtered)) {
      logger.warn('BA Y1 AI descriptions failed validation, using filtered version');
    }

    return filtered;
  } catch (error) {
    logger.error('BA Y1 AI description generation failed', error);
    throw error;
  }
}

