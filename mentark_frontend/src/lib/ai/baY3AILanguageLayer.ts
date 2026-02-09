/**
 * BA GENERAL YEAR-3 AI LANGUAGE LAYER
 * 
 * Generates AI-powered descriptions for BA General Year-3 analytics.
 * Focus: Decision support, clarity, transition readiness, positioning.
 * 
 * TONE: Decision-supportive + realistic (appropriate for Year 3, supports decision-making)
 * 
 * IMPROVEMENTS:
 * - 5-section structured format
 * - Enriched context building
 * - Validation layers
 * - Post-processing filters for sensitive states
 * - Enhanced prompt structure with BA General Year-3 specific context
 * - Year-3 specific: Decision support, transition readiness, realistic positioning
 */

import { AIGateway } from '../orchestration/aiGateway';
import { BAY3Analytics } from '../analytics/ba-general-y3/types';
import { BASignalId } from '../analytics/ba-general-y3/types';
import { StructuredDescription } from './commerceY2AILanguageLayer';
import { logger } from '@/lib/utils/logger';
import { selectAIModel, AITaskType } from './aiModelRouter';

// Re-export StructuredDescription for use in other files
export type { StructuredDescription };

// =====================================================
// TYPE DEFINITIONS (5-SECTION FORMAT)
// =====================================================

export interface BAY3AIDescriptions {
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

export interface BAY3AIContext {
  foundation_profile: {
    decision_readiness_band: 'Low' | 'Moderate' | 'High';
    clarity_development_band: 'Clear' | 'Forming' | 'Mixed' | 'Unclear';
    transition_readiness_band: 'Ready' | 'Preparing' | 'Needs Preparation' | 'Unclear';
  };
  domain_profile: {
    thinking_expression_band: 'fragile' | 'strained' | 'developing' | 'stable' | 'strong';
    structure_discipline_band: 'fragile' | 'strained' | 'developing' | 'stable' | 'strong';
    uncertainty_risk_band: 'fragile' | 'strained' | 'developing' | 'stable' | 'strong';
    social_orientation_band: 'fragile' | 'strained' | 'developing' | 'stable' | 'strong';
    self_direction_band: 'fragile' | 'strained' | 'developing' | 'stable' | 'strong';
    interest_affinity_band: 'fragile' | 'strained' | 'developing' | 'stable' | 'strong';
    stability_exploration_band: 'fragile' | 'strained' | 'developing' | 'stable' | 'strong';
  };
  interest_profile: {
    academic_curiosity: string;
    expression_style: string;
    engagement_pattern: string;
    motivation_driver: string;
  };
  category_alignment: {
    top_categories: Array<{ categoryId: string; alignmentScore: number }>;
    category_diversity: 'focused' | 'moderate' | 'scattered';
  };
  year_context: {
    year: 3;
    emphasis: 'Decision Support & Transition Analytics';
    key_question: 'What paths are realistically open to me?';
  };
  confidence_score: number; // Meta-signal: reliability of diagnosis
}

export function buildBAY3AIContext(
  analytics: BAY3Analytics,
  signals: Record<BASignalId, number>
): BAY3AIContext {
  // Build foundation profile from readiness indicators
  const foundation_profile = {
    decision_readiness_band: analytics.readiness_indicators.decision_readiness,
    clarity_development_band: (analytics.decision_readiness_vs_urgency?.readiness === 'High' 
      ? 'Clear' 
      : analytics.decision_readiness_vs_urgency?.readiness === 'Moderate'
      ? 'Forming'
      : 'Unclear') as 'Unclear' | 'Forming' | 'Mixed' | 'Clear',
    transition_readiness_band: (analytics.readiness_indicators.structure_need === 'Low' && 
                               analytics.readiness_indicators.risk_appetite !== 'Low'
      ? 'Ready'
      : analytics.readiness_indicators.structure_need === 'Moderate'
      ? 'Preparing'
      : 'Needs Preparation') as 'Unclear' | 'Ready' | 'Preparing' | 'Needs Preparation',
  };

  // Build domain profile from domain scores
  const domain_profile = {
    thinking_expression_band: analytics.domain_scores.thinking_expression.band,
    structure_discipline_band: analytics.domain_scores.structure_discipline.band,
    uncertainty_risk_band: analytics.domain_scores.uncertainty_risk.band,
    social_orientation_band: analytics.domain_scores.social_orientation.band,
    self_direction_band: analytics.domain_scores.self_direction.band,
    interest_affinity_band: analytics.domain_scores.interest_affinity.band,
    stability_exploration_band: analytics.domain_scores.stability_exploration.band,
  };

  // Build interest profile from interest snapshot
  const interest_profile = {
    academic_curiosity: analytics.interest_snapshot.academic_curiosity,
    expression_style: analytics.interest_snapshot.expression_style,
    engagement_pattern: analytics.interest_snapshot.engagement_pattern,
    motivation_driver: analytics.interest_snapshot.motivation_driver,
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
      year: 3,
      emphasis: 'Decision Support & Transition Analytics',
      key_question: 'What paths are realistically open to me?',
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

function validateBAY3AIDescriptions(data: any): boolean {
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
  context: BAY3AIContext
): StructuredDescription {
  const filtered = { ...description };
  
  // Year-3 specific: Allow realistic timelines but remove excessive urgency
  const excessiveUrgencyKeywords = [
    'you must decide immediately',
    'you need to choose right now',
    'time is running out',
    'hurry',
    'as soon as possible',
    'don\'t wait any longer',
    'act now or lose',
  ];

  filtered.what_to_be_mindful_of = filtered.what_to_be_mindful_of.map(item => {
    let cleaned = item;
    excessiveUrgencyKeywords.forEach(keyword => {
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
    ];

    filtered.what_to_be_mindful_of = filtered.what_to_be_mindful_of.filter(
      item => !pressureKeywords.some(keyword => item.toLowerCase().includes(keyword))
    );
  }

  // Year-3 specific: Support decision-making (unlike Y1/Y2)
  // But remove unrealistic promises
  const promiseKeywords = ['guaranteed', 'definitely will', 'certainly will', 'assured success'];
  filtered.what_it_typically_indicates = filtered.what_it_typically_indicates.filter(
    item => !promiseKeywords.some(keyword => item.toLowerCase().includes(keyword))
  );

  return filtered;
}

export function filterBAY3AIDescriptions(
  descriptions: BAY3AIDescriptions,
  context: BAY3AIContext
): BAY3AIDescriptions {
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
  analytics: BAY3Analytics,
  signals: Record<BASignalId, number>,
  context: BAY3AIContext,
  aiGateway: AIGateway
): Promise<BAY3AIDescriptions['foundationSnapshot']> {
  const prompt = `You are helping a BA General Year-3 student understand their decision readiness and transition preparation pattern in India.

CRITICAL RULES (YEAR-3 SPECIFIC):
- Do NOT recommend, predict outcomes, rank options, or guarantee success
- Use DECISION-SUPPORTIVE + REALISTIC tone (supports decision-making, realistic timelines)
- Support decision-making (unlike Year 1/2 which avoid decisions)
- Realistic positioning (what paths are open, not promises)
- NO excessive urgency (but realistic timelines are appropriate)
- NO unrealistic promises (avoid "guaranteed", "definitely will")
- Explain what this foundation pattern typically means, who usually shows this pattern, what it indicates, what to be mindful of, and how it can evolve
- Use neutral, factual, non-promotional language
- Focus on explaining patterns and realistic positioning, not making predictions

STUDENT CONTEXT:
- Decision Readiness: ${context.foundation_profile.decision_readiness_band}
- Clarity Development: ${context.foundation_profile.clarity_development_band}
- Transition Readiness: ${context.foundation_profile.transition_readiness_band}
- Confidence Score (Reliability): ${(context.confidence_score * 100).toFixed(0)}%
- Year: 3 (Third year of BA General - decision support and transition readiness phase)

DOMAIN SCORES (0-100):
- Thinking & Expression: ${analytics.domain_scores.thinking_expression.score} (${analytics.domain_scores.thinking_expression.band})
- Structure & Discipline: ${analytics.domain_scores.structure_discipline.score} (${analytics.domain_scores.structure_discipline.band})
- Uncertainty & Risk: ${analytics.domain_scores.uncertainty_risk.score} (${analytics.domain_scores.uncertainty_risk.band})
- Social Orientation: ${analytics.domain_scores.social_orientation.score} (${analytics.domain_scores.social_orientation.band})
- Self Direction: ${analytics.domain_scores.self_direction.score} (${analytics.domain_scores.self_direction.band})
- Interest Affinity: ${analytics.domain_scores.interest_affinity.score} (${analytics.domain_scores.interest_affinity.band})
- Stability vs Exploration: ${analytics.domain_scores.stability_exploration.score} (${analytics.domain_scores.stability_exploration.band})

YEAR-3 CONTEXT: Third year is about decision support and transition readiness. This student is preparing for post-graduation. The core question is: "What paths are realistically open to me?" This is about realistic positioning and decision support, not exploration.

TASK:
Generate a brief summary (2-3 sentences) and a structured 5-section explanation of what this foundation snapshot means for a BA General Year-3 student in India. Use decision-supportive, realistic language that emphasizes positioning and transition readiness.

Return ONLY valid JSON in this format:
{
  "summary": "Brief 2-3 sentence summary that emphasizes decision readiness and transition preparation",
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
      summary: parsed.summary || 'Your foundation shows decision readiness and transition preparation. This is appropriate for Year 3.',
      structured: {
        what_this_means: Array.isArray(parsed.structured?.what_this_means) 
          ? parsed.structured.what_this_means 
          : ['You are in the decision support and transition readiness phase of BA General'],
        who_typically_shows_this: Array.isArray(parsed.structured?.who_typically_shows_this)
          ? parsed.structured.who_typically_shows_this
          : ['Third-year BA General students preparing for post-graduation'],
        what_it_typically_indicates: Array.isArray(parsed.structured?.what_it_typically_indicates)
          ? parsed.structured.what_it_typically_indicates
          : ['Normal decision support and transition readiness phase'],
        what_to_be_mindful_of: Array.isArray(parsed.structured?.what_to_be_mindful_of)
          ? parsed.structured.what_to_be_mindful_of
          : ['Focus on realistic positioning and transition preparation'],
        how_it_can_evolve: Array.isArray(parsed.structured?.how_it_can_evolve)
          ? parsed.structured.how_it_can_evolve
          : ['Year 3: Decision support and transition preparation', 'Post-graduation: Paths become clearer through action'],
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
      summary: 'Your foundation shows decision readiness and transition preparation. This is appropriate for Year 3.',
      structured: {
        what_this_means: [
          'You are in the decision support and transition readiness phase of BA General',
          'Your foundation is preparing you for post-graduation paths',
          'Decision-making is appropriate at this stage',
        ],
        who_typically_shows_this: [
          'Third-year BA General students preparing for post-graduation',
          'Those building clarity about realistic paths',
          'Students in decision support and transition readiness phase',
        ],
        what_it_typically_indicates: [
          'Normal decision support and transition readiness phase',
          'Realistic positioning for post-graduation paths',
          'Development of clarity about what paths are open',
        ],
        what_to_be_mindful_of: [
          'Focus on realistic positioning and transition preparation',
          'Consider what paths are actually open to you',
          'Prepare for post-graduation transition',
        ],
        how_it_can_evolve: [
          'Year 3: Decision support and transition preparation',
          'Post-graduation: Paths become clearer through action',
          'Continued clarity development through experience',
        ],
      },
    };
  }
}

/**
 * Generate primary insight description with 5-section format
 */
async function generatePrimaryInsightDescription(
  analytics: BAY3Analytics,
  context: BAY3AIContext,
  aiGateway: AIGateway
): Promise<BAY3AIDescriptions['primaryInsight']> {
  const synthesisTitle = analytics.synthesis.title;
  const synthesisBullets = analytics.synthesis.bullets.join('; ');

  const prompt = `You are helping a BA General Year-3 student understand their primary decision readiness and transition pattern in India.

CRITICAL RULES:
- Do NOT recommend, predict outcomes, or guarantee success
- Explain what this pattern typically means, who usually shows this, what it indicates, what to be mindful of, and how it can evolve
- Use neutral, factual, non-promotional language
- Focus on explaining patterns and realistic positioning, not making predictions
- Use decision-supportive, realistic tone appropriate for third-year undergraduate students
- Support decision-making (unlike Year 1/2 which avoid decisions)
- NO excessive urgency, NO unrealistic promises

STUDENT CONTEXT:
- Synthesis Title: ${synthesisTitle}
- Synthesis: ${synthesisBullets}
- Decision Readiness: ${context.foundation_profile.decision_readiness_band}
- Clarity Development: ${context.foundation_profile.clarity_development_band}
- Transition Readiness: ${context.foundation_profile.transition_readiness_band}
- Confidence Score (Reliability): ${(context.confidence_score * 100).toFixed(0)}%
- Year: 3 (Third year of BA General - decision support and transition readiness phase)

YEAR-3 CONTEXT: Third year is about decision support and transition readiness. This pattern shows how students typically prepare for post-graduation in Year 3. The core question is: "What paths are realistically open to me?" This is descriptive, not prescriptive.

TASK:
Generate a label and structured 5-section explanation of what this primary insight pattern means for a BA General Year-3 student in India.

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
          : ['BA General Year 3 students preparing for post-graduation'],
        what_it_typically_indicates: Array.isArray(parsed.structured?.what_it_typically_indicates)
          ? parsed.structured.what_it_typically_indicates
          : ['Normal decision support and transition readiness phase'],
        what_to_be_mindful_of: Array.isArray(parsed.structured?.what_to_be_mindful_of)
          ? parsed.structured.what_to_be_mindful_of
          : ['Focus on realistic positioning and transition preparation'],
        how_it_can_evolve: Array.isArray(parsed.structured?.how_it_can_evolve)
          ? parsed.structured.how_it_can_evolve
          : ['Year 3: Decision support and transition preparation', 'Post-graduation: Paths become clearer'],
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
          'BA General Year 3 students preparing for post-graduation',
          'Those building clarity about realistic paths',
          'Students in decision support and transition readiness phase',
        ],
        what_it_typically_indicates: [
          'Normal decision support and transition readiness phase',
          'Realistic positioning for post-graduation paths',
          'Development of clarity about what paths are open',
        ],
        what_to_be_mindful_of: [
          'Focus on realistic positioning and transition preparation',
          'Consider what paths are actually open to you',
          'Prepare for post-graduation transition',
        ],
        how_it_can_evolve: [
          'Year 3: Decision support and transition preparation',
          'Post-graduation: Paths become clearer through action',
          'Continued clarity development through experience',
        ],
      },
    };
  }
}



/**
 * Generate interest snapshot description with 5-section format
 */
async function generateInterestSnapshotDescription(
  analytics: BAY3Analytics,
  context: BAY3AIContext,
  aiGateway: AIGateway
): Promise<BAY3AIDescriptions['interestSnapshot']> {
  const prompt = `You are helping a BA General Year-3 student understand their interest and motivation pattern in India.

CRITICAL RULES:
- Do NOT recommend, predict outcomes, or guarantee success
- Explain what this interest pattern typically means, who usually shows this, what it indicates, what to be mindful of, and how it can evolve
- Use neutral, factual, non-promotional language
- Focus on realistic positioning and decision support, not exploration
- Use decision-supportive, realistic tone
- NO excessive urgency, NO unrealistic promises

STUDENT CONTEXT:
- Academic Curiosity: ${context.interest_profile.academic_curiosity}
- Expression Style: ${context.interest_profile.expression_style}
- Engagement Pattern: ${context.interest_profile.engagement_pattern}
- Motivation Driver: ${context.interest_profile.motivation_driver}
- Interest Affinity Domain: ${context.domain_profile.interest_affinity_band}
- Confidence Score (Reliability): ${(context.confidence_score * 100).toFixed(0)}%
- Year: 3 (Third year of BA General - decision support phase)

YEAR-3 CONTEXT: Third year is about decision support and transition readiness. This pattern shows how students typically align their interests with realistic paths. The focus is on positioning, not exploration.

TASK:
Generate a brief summary (2-3 sentences) and a structured 5-section explanation of what this interest snapshot means for a BA General Year-3 student in India.

Return ONLY valid JSON in this format:
{
  "summary": "Brief 2-3 sentence summary about interest and motivation pattern",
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
      summary: parsed.summary || 'Your interests align with realistic paths for post-graduation.',
      structured: {
        what_this_means: Array.isArray(parsed.structured?.what_this_means) 
          ? parsed.structured.what_this_means 
          : ['Your interests align with realistic post-graduation paths'],
        who_typically_shows_this: Array.isArray(parsed.structured?.who_typically_shows_this)
          ? parsed.structured.who_typically_shows_this
          : ['BA General Year 3 students preparing for post-graduation'],
        what_it_typically_indicates: Array.isArray(parsed.structured?.what_it_typically_indicates)
          ? parsed.structured.what_it_typically_indicates
          : ['Normal interest alignment with realistic paths'],
        what_to_be_mindful_of: Array.isArray(parsed.structured?.what_to_be_mindful_of)
          ? parsed.structured.what_to_be_mindful_of
          : ['Consider realistic positioning based on interests'],
        how_it_can_evolve: Array.isArray(parsed.structured?.how_it_can_evolve)
          ? parsed.structured.how_it_can_evolve
          : ['Interests guide realistic path selection'],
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
      summary: 'Your interests align with realistic paths for post-graduation.',
      structured: {
        what_this_means: [
          'Your interests align with realistic post-graduation paths',
          'Your motivation patterns guide realistic positioning',
          'Your engagement style matches certain path requirements',
        ],
        who_typically_shows_this: [
          'BA General Year 3 students preparing for post-graduation',
          'Those aligning interests with realistic paths',
          'Students in decision support and transition readiness phase',
        ],
        what_it_typically_indicates: [
          'Normal interest alignment with realistic paths',
          'Realistic positioning based on interests and motivation',
          'Development of clarity about what paths match your interests',
        ],
        what_to_be_mindful_of: [
          'Consider realistic positioning based on interests',
          'Align interests with paths that are actually open',
          'Prepare for transition based on interest alignment',
        ],
        how_it_can_evolve: [
          'Year 3: Interests guide realistic path selection',
          'Post-graduation: Paths become clearer through action',
          'Continued alignment through experience',
        ],
      },
    };
  }
}

/**
 * Generate focus areas description
 */
async function generateFocusAreasDescription(
  analytics: BAY3Analytics,
  context: BAY3AIContext,
  aiGateway: AIGateway
): Promise<BAY3AIDescriptions['focusAreas']> {
  const decisionReadiness = analytics.readiness_indicators.decision_readiness;
  const timeSensitivity = analytics.time_sensitivity;

  const prompt = `You are helping a BA General Year-3 student understand their focus areas for decision support and transition preparation in India.

CRITICAL RULES:
- Do NOT recommend, predict outcomes, or guarantee success
- Focus on decision support and transition preparation, not exploration
- Use decision-supportive, realistic tone
- NO excessive urgency, NO unrealistic promises

STUDENT CONTEXT:
- Decision Readiness: ${decisionReadiness}
- Time Sensitivity: ${timeSensitivity?.level || 'moderate'}
- Top Categories: ${context.category_alignment.top_categories.map(c => c.categoryId).join(', ')}
- Confidence Score (Reliability): ${(context.confidence_score * 100).toFixed(0)}%
- Year: 3 (Third year of BA General - decision support phase)

TASK:
Generate a summary and focus areas for a BA General Year-3 student. Each focus area should have: area name, description, and why it's important for decision support and transition preparation.

Return ONLY valid JSON in this format:
{
  "summary": "Brief summary of focus areas",
  "areas": [
    {
      "area": "Area name",
      "description": "What this area involves",
      "why_important": "Why this matters for decision support and transition"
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
            area: 'Decision Support',
            description: 'Build clarity about what paths are realistically open to you',
            why_important: 'Helps make informed decisions about post-graduation paths',
          },
          {
            area: 'Transition Preparation',
            description: 'Prepare for post-graduation transition and positioning',
            why_important: 'Ensures readiness for post-graduation paths',
          },
          {
            area: 'Realistic Positioning',
            description: 'Understand what paths are actually accessible given your profile',
            why_important: 'Helps set realistic expectations and make informed choices',
          },
          {
            area: 'Clarity Development',
            description: 'Develop clarity about direction through realistic assessment',
            why_important: 'Clarity helps guide decision-making and transition preparation',
          },
        ];

    return {
      summary: parsed.summary || 'Focus on decision support and transition preparation in Year 3.',
      areas,
    };
  } catch (error) {
    logger.error('Focus areas AI generation failed', error);
    // Return fallback
    return {
      summary: 'Focus on decision support and transition preparation in Year 3.',
      areas: [
        {
          area: 'Decision Support',
          description: 'Build clarity about what paths are realistically open to you',
          why_important: 'Helps make informed decisions about post-graduation paths',
        },
        {
          area: 'Transition Preparation',
          description: 'Prepare for post-graduation transition and positioning',
          why_important: 'Ensures readiness for post-graduation paths',
        },
        {
          area: 'Realistic Positioning',
          description: 'Understand what paths are actually accessible given your profile',
          why_important: 'Helps set realistic expectations and make informed choices',
        },
      ],
    };
  }
}

/**
 * Generate category insights (top 3 categories)
 */
async function generateCategoryInsights(
  analytics: BAY3Analytics,
  context: BAY3AIContext,
  aiGateway: AIGateway
): Promise<BAY3AIDescriptions['categoryInsights']> {
  const topCategories = analytics.categories.slice(0, 3);

  const insights = await Promise.all(
    topCategories.map(async (category) => {
      const prompt = `You are helping a BA General Year-3 student understand why a career category might fit them in India.

CRITICAL RULES:
- Do NOT recommend, predict outcomes, or guarantee success
- Focus on decision support and realistic positioning, not exploration
- Explain why this category might fit, how to position for it
- Use decision-supportive, realistic tone
- NO excessive urgency, NO unrealistic promises

STUDENT CONTEXT:
- Category: ${category.label}
- Alignment: ${category.alignment}
- Alignment Score: ${category.alignmentScore}/100
- Why Fit: ${category.why_fit.join('; ')}
- What Demands: ${category.what_demands.join('; ')}
- What to Watch: ${category.what_to_watch.join('; ') || 'None'}
- Confidence Score (Reliability): ${(context.confidence_score * 100).toFixed(0)}%
- Year: 3 (Third year of BA General - decision support phase)

TASK:
Generate a summary, structured explanation, why this might fit, and how to position for this category.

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
          summary: parsed.summary || `This category aligns with your decision support profile.`,
          structured: {
            what_this_means: Array.isArray(parsed.structured?.what_this_means) 
              ? parsed.structured.what_this_means 
              : category.why_fit.slice(0, 3),
            who_typically_shows_this: Array.isArray(parsed.structured?.who_typically_shows_this)
              ? parsed.structured.who_typically_shows_this
              : ['BA General Year 3 students preparing for post-graduation'],
            what_it_typically_indicates: Array.isArray(parsed.structured?.what_it_typically_indicates)
              ? parsed.structured.what_it_typically_indicates
              : ['Potential fit for realistic positioning'],
            what_to_be_mindful_of: Array.isArray(parsed.structured?.what_to_be_mindful_of)
              ? parsed.structured.what_to_be_mindful_of
              : category.what_to_watch.slice(0, 2),
            how_it_can_evolve: Array.isArray(parsed.structured?.how_it_can_evolve)
              ? parsed.structured.how_it_can_evolve
              : ['Position for this path realistically'],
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
          summary: `This category aligns with your decision support profile.`,
          structured: {
            what_this_means: category.why_fit.slice(0, 3),
            who_typically_shows_this: ['BA General Year 3 students preparing for post-graduation'],
            what_it_typically_indicates: ['Potential fit for realistic positioning'],
            what_to_be_mindful_of: category.what_to_watch.slice(0, 2),
            how_it_can_evolve: ['Position for this path realistically'],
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
  analytics: BAY3Analytics,
  context: BAY3AIContext,
  aiGateway: AIGateway
): Promise<BAY3AIDescriptions['resourceSearches']> {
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
      query: `BA General third year decision support ${categoryName} career path resources India`,
      description: `Resources for ${category.label} as a realistic post-graduation path`,
    });
  }

  // Add general decision support searches
  searches.push({
    query: 'BA General third year decision support transition preparation resources India',
    description: 'General resources for Year 3 decision support and transition preparation',
  });

  return searches;
}

/**
 * Main function: Generate all BA General Year-3 AI descriptions
 */
export async function generateBAY3AIDescriptions(
  analytics: BAY3Analytics,
  signals: Record<BASignalId, number>
): Promise<BAY3AIDescriptions> {
  try {
    const aiGateway = new AIGateway();
    
    // Build enriched context
    const context = buildBAY3AIContext(analytics, signals);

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

    const descriptions: BAY3AIDescriptions = {
      foundationSnapshot,
      primaryInsight,
      interestSnapshot,
      focusAreas,
      categoryInsights,
      resourceSearches,
    };

    // Apply post-processing filters
    const filtered = filterBAY3AIDescriptions(descriptions, context);

    // Final validation
    if (!validateBAY3AIDescriptions(filtered)) {
      logger.warn('BA Y3 AI descriptions failed validation, using filtered version');
    }

    return filtered;
  } catch (error) {
    logger.error('BA Y3 AI description generation failed', error);
    throw error;
  }
}
