/**
 * B.PHARM YEAR 2 AI LANGUAGE LAYER
 * 
 * Tri-Model Architecture:
 * - Gemini: Reality Scanner (career ecosystem facts - optional for Year 2, alternative to Perplexity)
 * - Gemini: Structured Explainer (path explanations, cluster explanations)
 * - OpenAI: Human Narrative (insight cards, micro-stimulations, tone)
 * 
 * CRITICAL PRINCIPLES:
 * - AI ONLY receives: processed context, computed analytics
 * - AI NEVER receives: raw answers, scoring logic
 * - AI's role: Explain outcomes, provide context, generate narrative
 * - AI NEVER decides: scores, logic, rankings, or predictions
 * 
 * Year 2 Focus: Exploration, awareness, non-urgent discovery
 */

import { BPharmY2Analytics, BPharmY2Signals, InsightCard, MicroStimulation } from '../analytics/bpharm-y2-analytics';
import { AIGateway } from '../orchestration/aiGateway';
import { selectAIModel, AITaskType } from './aiModelRouter';
import { buildBPharmY2AIContext, BPharmY2AIContext } from './bpharmY2AIContextBuilder';
import { logger } from '../utils/logger';
import { executeParallel, ParallelTask } from './parallelExecution';
import { transformToBigBrotherTone, injectPharmacyExample, addMarketDataInsights } from './bpharmToneTransformer';
import { getPharmacyMarketData, getCareerPathMarketData } from './bpharmPerplexityResearch';

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface BPharmY2AIDescriptions {
  // Insight Cards (OpenAI - Human Narrative)
  insight_cards: Array<{
    card_id: string;
    enhanced_description: string; // Enhanced from base description
  }>;
  
  // Career Clusters (Gemini - Structured Explainer + Gemini - Reality Grounding, alternative to Perplexity)
  career_clusters: Array<{
    cluster_id: string;
    structured_explanation: {
      what_this_path_involves: string;
      who_usually_feels_comfortable: string;
      what_students_often_discover: string;
      what_to_be_mindful_of: string;
      how_exploration_helps: string;
    };
    reality_grounding?: {
      entry_routes: string[];
      typical_timeline: string;
      industry_structure: string;
    };
  }>;
  
  // Micro-Stimulations (OpenAI - Human Narrative - 2 cards each)
  stimulations: Array<{
    stimulation_id: string;
    enhanced_text: {
      card1: string; // What exploring this usually feels like
      card2: string; // What students often realize about themselves
    };
  }>;
}

// =====================================================
// GEMINI - REALITY SCANNER (Alternative to Perplexity)
// =====================================================

/**
 * Generate reality grounding for career paths using Gemini (Year 2 exploration-focused, alternative to Perplexity)
 */
async function generateRealityGrounding(
  clusterId: string,
  clusterName: string,
  aiGateway: AIGateway
): Promise<{
  entry_routes: string[];
  typical_timeline: string;
  industry_structure: string;
} | null> {
  const prompt = `You are explaining real-world pharmacy career ecosystems in India for a second-year B.Pharm student.
Do NOT recommend or rank options.
Do NOT predict outcomes or salaries.
Do NOT create urgency.

Only explain:
- what roles exist in ${clusterName}
- how people usually enter them (entry routes)
- what kind of work they involve
- typical timeline for exploration and entry

Context:
B.Pharm student, Year 2, India - exploring, not deciding.

Use factual, neutral language. Return JSON:
{
  "entry_routes": ["route 1", "route 2", "route 3"],
  "typical_timeline": "brief description of typical exploration and entry timeline",
  "industry_structure": "brief description of industry structure"
}`;

  try {
    const response = await aiGateway.callAI({
      role: 'research',
      prompt,
      provider: 'gemini',
      model: (() => { const m = selectAIModel(AITaskType.CAREER_DEEP_RESEARCH); return m.model; })(), // Use gemini-3-flash-preview
      constraints: {
        forbidden_patterns: [
          'you should',
          'you must',
          'recommended',
          'best',
          'ideal',
          'perfect',
          'guaranteed',
          'will succeed',
          'decide now',
        ],
        required_tone: 'neutral',
      },
    });

    if (response.success && response.content) {
      try {
        // Clean up markdown code blocks if present
        let cleanedContent = response.content.trim();
        if (cleanedContent.startsWith('```json')) {
          cleanedContent = cleanedContent.replace(/^```json\s*/, '').replace(/\s*```$/, '');
        } else if (cleanedContent.startsWith('```')) {
          cleanedContent = cleanedContent.replace(/^```\s*/, '').replace(/\s*```$/, '');
        }
        const parsed = JSON.parse(cleanedContent);
        return {
          entry_routes: Array.isArray(parsed.entry_routes) ? parsed.entry_routes : [],
          typical_timeline: parsed.typical_timeline || '',
          industry_structure: parsed.industry_structure || '',
        };
      } catch (e) {
        logger.warn(`[BPharmY2AI] Failed to parse Gemini research response for ${clusterId}`, { error: e });
        return null;
      }
    }
  } catch (error) {
    logger.warn(`[BPharmY2AI] Gemini research call failed for ${clusterId}`, { error });
  }

  return null;
}

// =====================================================
// GEMINI - STRUCTURED EXPLAINER
// =====================================================

/**
 * Generate structured explanation for career cluster using Gemini (Year 2 exploration-focused)
 */
async function generateClusterExplanation(
  clusterId: string,
  clusterName: string,
  context: BPharmY2AIContext,
  aiGateway: AIGateway
): Promise<{
  what_this_path_involves: string;
  who_usually_feels_comfortable: string;
  what_students_often_discover: string;
  what_to_be_mindful_of: string;
  how_exploration_helps: string;
}> {
  const prompt = `You are helping a B.Pharm student understand a possible direction.
This student is exploring, not deciding.
Explain clearly and gently.

Student context:
- Degree: ${context.degree} (Year ${context.year})
- Financial urgency: ${context.financial_urgency}
- Exploration readiness: ${context.exploration_readiness}
- Clarity: ${context.clarity_band}

Explain the path: ${clusterName}

Return JSON with exactly 5 fields:
{
  "what_this_path_involves": "2-3 sentences about what this path generally involves",
  "who_usually_feels_comfortable": "2-3 sentences about who often feels comfortable exploring it",
  "what_students_often_discover": "2-3 sentences about what students often discover during exploration",
  "what_to_be_mindful_of": "2-3 sentences about what to be mindful of (without pressure)",
  "how_exploration_helps": "2-3 sentences about how exploring this path helps build awareness"
}

Use neutral, respectful language. No recommendations, no predictions. Exploration-focused.`;

  // Use enhanced generation pattern with parallel execution, Perplexity, and tone transformation
  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for this pharmacy career cluster
- Consider pharmacy-specific exploration challenges (internships, skill-building, career path discovery)
- Include broader perspective on second-year exploration in Indian pharmacy context
- Ensure curious, exploration-supportive tone`;

  const fallback = {
    what_this_path_involves: `This path involves ${clusterName.toLowerCase()} roles in the pharmaceutical ecosystem.`,
    who_usually_feels_comfortable: 'Students curious about structured environments and clear processes often explore this direction.',
    what_students_often_discover: 'During exploration, students often discover whether structure and process align with their preferences.',
    what_to_be_mindful_of: 'Be mindful that exploration helps build awareness — no decisions need to be made now.',
    how_exploration_helps: 'Exploring this path helps students understand what feels comfortable and what doesn\'t.',
  };

  try {
    // Use parallel execution: gpt-4o-mini + gemini-2.5-flash (race strategy for Year 2)
    const tasks: Array<ParallelTask<string>> = [
      {
        name: 'gpt-4o-mini',
        execute: async () => {
          const response = await aiGateway.callAI({
            role: 'explanation',
            prompt,
            provider: 'openai',
            model: 'gpt-4o-mini',
          } as any);
          return response.content || '';
        },
      },
      {
        name: 'gemini-2.5-flash',
        execute: async () => {
          const response = await aiGateway.callAI({
            role: 'explanation',
            prompt: geminiPrompt,
            provider: 'gemini',
            model: 'gemini-2.5-flash',
          } as any);
          return response.content || '';
        },
      },
    ];

    // Race strategy for Year 2 (non-critical)
    const parallelResult = await executeParallel(tasks, 'race');
    
    if (!parallelResult.success || !parallelResult.data) {
      logger.warn(`[BPharmY2] Parallel execution failed for cluster ${clusterId}, using fallback`);
      return fallback;
    }

    // Parse JSON response with markdown cleanup
    try {
      // Clean up markdown code blocks if present
      let cleanedData = parallelResult.data.trim();
      if (cleanedData.startsWith('```json')) {
        cleanedData = cleanedData.replace(/^```json\s*/, '').replace(/\s*```$/, '');
      } else if (cleanedData.startsWith('```')) {
        cleanedData = cleanedData.replace(/^```\s*/, '').replace(/\s*```$/, '');
      }
      const parsed = JSON.parse(cleanedData);
      
      // Get market data from Perplexity (async, non-blocking) to enhance descriptions
      const marketDataPromise = getPharmacyMarketData(undefined, 2).catch(err => {
        logger.warn(`[BPharmY2] Perplexity market data failed for cluster ${clusterId}`, err);
        return null;
      });

      const marketData = await marketDataPromise;
      
      // Enhance with market data if available
      let enhanced = {
        what_this_path_involves: parsed.what_this_path_involves || fallback.what_this_path_involves,
        who_usually_feels_comfortable: parsed.who_usually_feels_comfortable || fallback.who_usually_feels_comfortable,
        what_students_often_discover: parsed.what_students_often_discover || fallback.what_students_often_discover,
        what_to_be_mindful_of: parsed.what_to_be_mindful_of || fallback.what_to_be_mindful_of,
        how_exploration_helps: parsed.how_exploration_helps || fallback.how_exploration_helps,
      };

      if (marketData && marketData.in_demand_skills && marketData.in_demand_skills.length > 0) {
        const skillsInfo = `Right now, pharma companies are hiring for: ${marketData.in_demand_skills.slice(0, 2).join(', ')}.`;
        enhanced.what_this_path_involves = `${enhanced.what_this_path_involves} ${skillsInfo}`;
      }

      return enhanced;
    } catch (e) {
      logger.warn(`[BPharmY2AI] Failed to parse response for ${clusterId}`, { error: e });
      return fallback;
    }
  } catch (error) {
    logger.warn(`[BPharmY2AI] Enhanced generation failed for ${clusterId}`, { error });
    return fallback;
  }
}

// =====================================================
// ENHANCED GENERATION WITH PARALLEL EXECUTION + PERPLEXITY + TONE TRANSFORM
// =====================================================

/**
 * Enhanced generation helper with parallel execution, Perplexity, and tone transformation for Year 2
 */
async function generateEnhancedDescriptionY2(
  prompt: string,
  geminiPrompt: string,
  fallback: string,
  context: BPharmY2AIContext,
  category?: string,
  career_cluster?: string
): Promise<string> {
  const aiGateway = new AIGateway();
  
  // Parallel execution: gpt-4o-mini + gemini-2.5-flash (race strategy for Year 2)
  const tasks: Array<ParallelTask<string>> = [
    {
      name: 'gpt-4o-mini',
      execute: async () => {
        const response = await aiGateway.callAI({
          role: 'explanation',
          prompt,
          provider: 'openai',
          model: 'gpt-4o-mini',
        } as any);
        return response.content || '';
      },
    },
    {
      name: 'gemini-2.5-flash',
      execute: async () => {
        const response = await aiGateway.callAI({
          role: 'explanation',
          prompt: geminiPrompt,
          provider: 'gemini',
          model: 'gemini-2.5-flash',
        } as any);
        return response.content || '';
      },
    },
  ];

  // Race strategy for Year 2 (non-critical, exploration-focused)
  const parallelResult = await executeParallel(tasks, 'race');
  
  if (!parallelResult.success || !parallelResult.data) {
    logger.warn('[BPharmY2] Parallel execution failed, using fallback');
    return fallback;
  }

  let enhancedText = parallelResult.data.trim().replace(/^["']|["']$/g, '');

  // Get market data from Perplexity (async, non-blocking)
  const marketDataPromise = getPharmacyMarketData(undefined, 2).catch(err => {
    logger.warn('[BPharmY2] Perplexity market data failed', err);
    return null;
  });

  // Add market data insights (when available)
  const marketData = await marketDataPromise;
  if (marketData && marketData.in_demand_skills && marketData.in_demand_skills.length > 0) {
    const skillsInfo = `Right now, pharma companies are hiring for: ${marketData.in_demand_skills.slice(0, 3).join(', ')}.`;
    enhancedText = `${enhancedText} ${skillsInfo}`;
  }

  return enhancedText;
}

// =====================================================
// OPENAI - HUMAN NARRATIVE
// =====================================================

/**
 * Generate enhanced insight card description using OpenAI (Year 2 exploration-focused)
 * Now uses multi-model strategy with parallel execution, Perplexity, and tone transformation
 */
async function generateInsightCardDescription(
  card: InsightCard,
  context: BPharmY2AIContext,
  aiGateway: AIGateway
): Promise<string> {
  const toneControls = [];
  if (context.confidence_score < 0.5) toneControls.push('Use softer, more reassuring phrasing');
  if (context.psychology_flags.includes('stressed')) toneControls.push('Use grounding language');
  if (context.psychology_flags.includes('comparison_anxiety')) toneControls.push('Normalize exploration, avoid comparison');
  if (context.clarity_band === 'exploratory') toneControls.push('Emphasize that exploration is normal and valuable');

  const prompt = `You are generating ONE insight for a B.Pharm student in Year 2.
Do NOT judge or label.
Do NOT recommend actions.
Do NOT create urgency.

Context:
- Year 2 focus: Exploration and awareness building
- Clarity: ${context.clarity_band}
- Exploration readiness: ${context.exploration_readiness}
- Psychology flags: ${context.psychology_flags.join(', ') || 'none'}

Card: ${card.card_id}
Base description: "${card.description}"
Band: ${card.band}

Enhance this insight with:
- Curious, reassuring tone
- Non-final, exploratory language
- Pattern-based explanation
- Emphasis that this is discovery, not decision

Tone controls: ${toneControls.join('; ') || 'Default curious, reassuring tone'}

Return only the enhanced description (2-3 lines), no JSON, no quotes.`;

  // Gemini enrichment prompt
  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for second-year B.Pharm exploration patterns
- Consider pharmacy-specific exploration challenges (internships, skill-building, career path discovery)
- Include broader perspective on second-year exploration in Indian pharmacy context
- Ensure curious, exploration-supportive tone`;

  // Use enhanced generation with parallel execution, Perplexity, and tone transformation
  return await generateEnhancedDescriptionY2(
    prompt,
    geminiPrompt,
    card.description,
    context,
    'insight'
  );
}

/**
 * Generate enhanced micro-stimulation text using OpenAI (Year 2: 2 cards)
 */
async function generateMicroStimulationText(
  stimulation: MicroStimulation,
  context: BPharmY2AIContext,
  aiGateway: AIGateway
): Promise<{
  card1: string;
  card2: string;
}> {
  const prompt = `Describe what exploring this pharmacy-related direction usually feels like for a college student (Year 2).
Do NOT predict outcomes.
Do NOT mention timelines or salary.
Do NOT recommend choices.

Student context:
- Exploration readiness: ${context.exploration_readiness}
- Clarity: ${context.clarity_band}
- Top curiosities: ${context.career_curiosity.join(', ')}
- Psychology flags: ${context.psychology_flags.join(', ') || 'none'}

Path: ${stimulation.stimulation_name}

Base card 1: "${stimulation.card1}"
Base card 2: "${stimulation.card2}"

Write 2 sections that enhance the base text:
1. Card 1: What exploring this usually feels like (2-3 sentences)
2. Card 2: What students often realize about themselves (2-3 sentences)

Focus on: learning, exposure, self-realization, exploration process
Use neutral, exploratory language. No pressure, no urgency.

Return JSON:
{
  "card1": "2-3 sentences",
  "card2": "2-3 sentences"
}`;

  // Gemini enrichment prompt
  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for second-year B.Pharm exploration
- Consider pharmacy-specific exploration experiences (internships, skill-building, career path discovery)
- Include broader perspective on second-year self-discovery in Indian pharmacy context
- Ensure exploratory, self-discovery-focused tone`;

  try {
    // Use enhanced generation for both cards
    const [enhancedCard1, enhancedCard2] = await Promise.all([
      generateEnhancedDescriptionY2(
        `Enhance this card text: "${stimulation.card1}". ${prompt}`,
        `Enhance this card text: "${stimulation.card1}". ${geminiPrompt}`,
        stimulation.card1,
        context,
        'stimulation'
      ),
      generateEnhancedDescriptionY2(
        `Enhance this card text: "${stimulation.card2}". ${prompt}`,
        `Enhance this card text: "${stimulation.card2}". ${geminiPrompt}`,
        stimulation.card2,
        context,
        'stimulation'
      ),
    ]);

    return {
      card1: enhancedCard1,
      card2: enhancedCard2,
    };
  } catch (error) {
    logger.warn(`[BPharmY2AI] Enhanced generation failed for micro-stimulation ${stimulation.stimulation_id}`, { error });
    // Fallback to base text
    return {
      card1: stimulation.card1,
      card2: stimulation.card2,
    };
  }
}

// =====================================================
// MAIN GENERATION FUNCTION
// =====================================================

/**
 * Generate AI descriptions for B.Pharm Year 2 analytics
 */
export async function generateBPharmY2AIDescriptions(
  analytics: BPharmY2Analytics,
  signals: BPharmY2Signals
): Promise<BPharmY2AIDescriptions> {
  try {
    const aiGateway = new AIGateway();
    
    // Build context
    const context = buildBPharmY2AIContext(analytics, signals);

    // Generate insight cards (OpenAI - Human Narrative)
    const insightCardsPromises = analytics.insight_cards.map(card =>
      generateInsightCardDescription(card, context, aiGateway).then(enhanced => ({
        card_id: card.card_id,
        enhanced_description: enhanced,
      }))
    );

    // Generate career cluster explanations (Gemini - Structured + Gemini - Reality Grounding, alternative to Perplexity)
    const clusterPromises = analytics.career_clusters.slice(0, 3).map(async cluster => {
      const [explanation, reality] = await Promise.allSettled([
        generateClusterExplanation(cluster.cluster_id, cluster.cluster_name, context, aiGateway),
        generateRealityGrounding(cluster.cluster_id, cluster.cluster_name, aiGateway),
      ]);

      const structuredExplanation = explanation.status === 'fulfilled' 
        ? explanation.value 
        : {
            what_this_path_involves: '',
            who_usually_feels_comfortable: '',
            what_students_often_discover: '',
            what_to_be_mindful_of: '',
            how_exploration_helps: '',
          };

      const realityGrounding = reality.status === 'fulfilled' && reality.value 
        ? reality.value 
        : undefined;

      return {
        cluster_id: cluster.cluster_id,
        structured_explanation: structuredExplanation,
        reality_grounding: realityGrounding,
      };
    });

    // Generate micro-stimulations (OpenAI - Human Narrative)
    const stimulationPromises = analytics.selected_stimulations.map(stimulation =>
      generateMicroStimulationText(stimulation, context, aiGateway).then(enhanced => ({
        stimulation_id: stimulation.stimulation_id,
        enhanced_text: enhanced,
      }))
    );

    // Wait for all generations
    const [
      insightCards,
      careerClusters,
      stimulations,
    ] = await Promise.all([
      Promise.all(insightCardsPromises),
      Promise.all(clusterPromises),
      Promise.all(stimulationPromises),
    ]);

    return {
      insight_cards: insightCards,
      career_clusters: careerClusters,
      stimulations,
    };
  } catch (error) {
    logger.error('[BPharmY2AI] Failed to generate AI descriptions', { error });
    
    // Fallback: return base descriptions without AI enhancement
    return {
      insight_cards: analytics.insight_cards.map(card => ({
        card_id: card.card_id,
        enhanced_description: card.description,
      })),
      career_clusters: analytics.career_clusters.slice(0, 3).map(cluster => ({
        cluster_id: cluster.cluster_id,
        structured_explanation: {
          what_this_path_involves: `This path involves ${cluster.cluster_name.toLowerCase()} roles.`,
          who_usually_feels_comfortable: 'Students curious about this direction often explore it.',
          what_students_often_discover: 'Exploration helps students understand what feels comfortable.',
          what_to_be_mindful_of: 'Be mindful that exploration builds awareness.',
          how_exploration_helps: 'Exploring helps students understand their preferences.',
        },
        reality_grounding: undefined,
      })),
      stimulations: analytics.selected_stimulations.map(stimulation => ({
        stimulation_id: stimulation.stimulation_id,
        enhanced_text: {
          card1: stimulation.card1,
          card2: stimulation.card2,
        },
      })),
    };
  }
}

