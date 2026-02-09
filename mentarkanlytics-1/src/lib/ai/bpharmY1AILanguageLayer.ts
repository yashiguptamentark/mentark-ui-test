/**
 * B.PHARM YEAR 1 AI LANGUAGE LAYER
 * 
 * Tri-Model Architecture:
 * - Gemini: Reality Scanner (first-year B.Pharm experience, common adjustment patterns, typical exploration activities, alternative to Perplexity)
 * - Gemini: Structured Explainer (career world previews, explanations)
 * - OpenAI: Human Narrative (insight cards, stimulation slides, tone)
 * 
 * CRITICAL PRINCIPLES:
 * - AI ONLY receives: processed context, computed analytics
 * - AI NEVER receives: raw answers, scoring logic
 * - AI's role: Explain outcomes, provide context, generate narrative
 * - AI NEVER decides: scores, logic, rankings, or predictions
 * 
 * Year 1 Focus: Orientation, normalization, gentle awareness building
 */

import { BPharmY1Analytics, BPharmY1Signals } from '../analytics/bpharm-y1-analytics';
import { AIGateway } from '../orchestration/aiGateway';
import { selectAIModel, AITaskType } from './aiModelRouter';
import { buildBPharmY1AIContext, BPharmY1AIContext } from './bpharmY1AIContextBuilder';
import { logger } from '../utils/logger';
import { executeParallel, ParallelTask } from './parallelExecution';
import { transformToBigBrotherTone, injectPharmacyExample, addMarketDataInsights, TransformedDescription } from './bpharmToneTransformer';
import { getPharmacyMarketData } from './bpharmPerplexityResearch';
import { parseAIJSON } from './jsonHelper';
import { StructuredDescription } from './commerceY2AILanguageLayer';
import { validateAndNormalizeGeminiOutput } from './multiModelSynthesis';

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface BPharmY1AIDescriptions {
  // Insight Cards (OpenAI - Human Narrative)
  insight_cards: Array<{
    card_id: string;
    enhanced_description: string; // Enhanced from base description
  }>;
  
  // Career World Previews (Gemini - Structured Explainer + Gemini - Reality Grounding, alternative to Perplexity)
  career_worlds: Array<{
    world_id: string;
    structured_explanation: {
      what_this_world_is: string;
      why_students_explore_it: string;
      what_you_notice_during_exploration: string;
    };
    reality_grounding?: {
      common_first_year_experiences: string;
      typical_exploration_activities: string;
      adjustment_patterns: string;
    };
  }>;
  
  // Stimulation (OpenAI - Human Narrative - 2 slides)
  stimulation: {
    stimulation_id: string;
    enhanced_text: {
      slide1: string; // What This Phase Often Feels Like
      slide2: string; // What Usually Starts Forming
    };
  };
}

// =====================================================
// GEMINI - REALITY SCANNER (Alternative to Perplexity)
// =====================================================

/**
 * Generate reality grounding for first-year B.Pharm experience using Gemini (alternative to Perplexity)
 */
async function generateRealityGrounding(
  worldId: string,
  worldName: string,
  context: BPharmY1AIContext,
  aiGateway: AIGateway
): Promise<{
  common_first_year_experiences: string;
  typical_exploration_activities: string;
  adjustment_patterns: string;
} | null> {
  const prompt = `You are explaining the first-year B.Pharm experience in India.
Do NOT recommend or rank options.
Do NOT predict outcomes or careers.
Do NOT create urgency.

Only explain factual information about:
- what first-year B.Pharm students typically experience
- common adjustment patterns during the transition to college
- typical exploration activities students engage in

Context:
- First-year B.Pharm student in India
- Adjustment state: ${context.adjustment_state}
- Clarity stage: ${context.clarity_stage}

Use factual, neutral, normalizing language. Return JSON:
{
  "common_first_year_experiences": "2-3 sentences about what first-year students typically experience",
  "typical_exploration_activities": "2-3 sentences about common exploration activities in Year 1",
  "adjustment_patterns": "2-3 sentences about common adjustment patterns during the transition"
}`;

  try {
    const response = await aiGateway.callAI({
      role: 'research',
      prompt,
      provider: 'gemini',
      model: (() => { const m = selectAIModel(AITaskType.CAREER_DEEP_RESEARCH); return m.model; })(), // Use gemini-3-flash-preview
      constraints: {
        forbidden_patterns: [
          'prescriptive_should',
          'prescriptive_must',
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
          common_first_year_experiences: parsed.common_first_year_experiences || '',
          typical_exploration_activities: parsed.typical_exploration_activities || '',
          adjustment_patterns: parsed.adjustment_patterns || '',
        };
      } catch (e) {
        logger.warn(`[BPharmY1AI] Failed to parse Gemini research response for ${worldId}`, { error: e });
        return null;
      }
    }
  } catch (error) {
    logger.warn(`[BPharmY1AI] Gemini research call failed for ${worldId}`, { error });
  }

  return null;
}

// =====================================================
// GEMINI - STRUCTURED EXPLAINER
// =====================================================

/**
 * Generate structured explanation for career world preview using Gemini (Year 1 orientation-focused)
 */
async function generateWorldExplanation(
  worldId: string,
  worldName: string,
  context: BPharmY1AIContext,
  aiGateway: AIGateway
): Promise<{
  what_this_world_is: string;
  why_students_explore_it: string;
  what_you_notice_during_exploration: string;
}> {
  const prompt = `You are helping a first-year B.Pharm student understand a pharmacy-related career world.
This student is exploring and orienting, not deciding.
Explain clearly and gently.

Student context:
- Degree: ${context.degree} (Year ${context.year})
- Adjustment state: ${context.adjustment_state}
- Clarity stage: ${context.clarity_stage}
- Financial awareness: ${context.financial_awareness}

Explain the career world: ${worldName}

Return JSON with exactly 3 fields:
{
  "what_this_world_is": "2-3 sentences about what this career world is about",
  "why_students_explore_it": "2-3 sentences about why first-year students might explore this world",
  "what_you_notice_during_exploration": "2-3 sentences about what students often notice when exploring this world"
}

Use neutral, respectful language. No recommendations, no predictions. Orientation-focused.
Focus on awareness, not decisions.`;

  // Use enhanced generation pattern with parallel execution, Perplexity, and tone transformation
  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for this pharmacy career world
- Consider pharmacy-specific experiences (lab work, drug mechanisms, regulatory awareness)
- Include broader perspective on first-year exploration in Indian pharmacy context
- Ensure reassuring, non-urgent tone`;

  const fallback = {
    what_this_world_is: `This career world involves ${worldName.toLowerCase()} roles in the pharmaceutical ecosystem.`,
    why_students_explore_it: 'First-year students often explore this world to understand what exists and what might align with their developing interests.',
    what_you_notice_during_exploration: 'During exploration, students often notice whether this world feels interesting or not, which helps build awareness.',
  };

  try {
    // Use parallel execution: gpt-4o-mini + gemini-2.5-flash (race strategy for Year 1)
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

    // Race strategy for Year 1 (non-critical)
    const parallelResult = await executeParallel(tasks, 'race');
    
    if (!parallelResult.success || !parallelResult.data) {
      logger.warn(`[BPharmY1] Parallel execution failed for world ${worldId}, using fallback`);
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
      const marketDataPromise = getPharmacyMarketData(undefined, 1).catch(err => {
        logger.warn(`[BPharmY1] Perplexity market data failed for world ${worldId}`, err);
        return null;
      });

      const marketData = await marketDataPromise;
      
      // Enhance with market data if available
      let enhanced = {
        what_this_world_is: parsed.what_this_world_is || fallback.what_this_world_is,
        why_students_explore_it: parsed.why_students_explore_it || fallback.why_students_explore_it,
        what_you_notice_during_exploration: parsed.what_you_notice_during_exploration || fallback.what_you_notice_during_exploration,
      };

      if (marketData && marketData.in_demand_skills && marketData.in_demand_skills.length > 0) {
        const skillsInfo = `Right now, pharma companies are hiring for: ${marketData.in_demand_skills.slice(0, 2).join(', ')}.`;
        enhanced.what_this_world_is = `${enhanced.what_this_world_is} ${skillsInfo}`;
      }

      return enhanced;
    } catch (e) {
      logger.warn(`[BPharmY1AI] Failed to parse response for ${worldId}`, { error: e });
      return fallback;
    }
  } catch (error) {
    logger.warn(`[BPharmY1AI] Enhanced generation failed for ${worldId}`, { error });
    return fallback;
  }
}

// =====================================================
// ENHANCED GENERATION WITH PARALLEL EXECUTION + PERPLEXITY + TONE TRANSFORM
// =====================================================

/**
 * Enhanced generation helper with parallel execution, Perplexity, and tone transformation for Year 1
 */
async function generateEnhancedDescriptionY1(
  prompt: string,
  geminiPrompt: string,
  fallback: string,
  context: BPharmY1AIContext,
  category?: string,
  career_cluster?: string
): Promise<string> {
  const aiGateway = new AIGateway();
  
  // Parallel execution: gpt-4o-mini + gemini-2.5-flash (race strategy for Year 1)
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

  // Race strategy for Year 1 (non-critical)
  const parallelResult = await executeParallel(tasks, 'race');
  
  if (!parallelResult.success || !parallelResult.data) {
    logger.warn('[BPharmY1] Parallel execution failed, using fallback');
    return fallback;
  }

  let enhancedText = parallelResult.data.trim();

  // Get market data from Perplexity (async, non-blocking)
  const marketDataPromise = getPharmacyMarketData(undefined, 1).catch(err => {
    logger.warn('[BPharmY1] Perplexity market data failed', err);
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
 * Generate enhanced insight card description using OpenAI (Year 1 orientation-focused)
 * Now uses multi-model strategy with parallel execution, Perplexity, and tone transformation
 */
async function generateInsightCardDescription(
  cardId: string,
  baseDescription: string,
  context: BPharmY1AIContext,
  aiGateway: AIGateway
): Promise<string> {
  const prompt = `You are generating a short insight for a first-year B.Pharm student.
Do NOT judge or predict.
Do NOT recommend actions.
Do NOT introduce urgency.

Base description: "${baseDescription}"

Student context:
- Adjustment state: ${context.adjustment_state}
- Clarity stage: ${context.clarity_stage}
- Confidence: ${(context.confidence_score * 100).toFixed(0)}%
${context.psychology_flags.length > 0 ? `- Psychology flags: ${context.psychology_flags.join(', ')}` : ''}

Enhance the description to be:
- More personal and relatable
- Calm and reassuring
- Normalizing (uses "many students", "it's common")
- Non-final (uses "often", "usually", "can")
- Orientation-focused, not decision-focused

Return ONLY the enhanced description (2-3 sentences). No labels, no titles, no quotes.`;

  // Gemini enrichment prompt
  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for first-year B.Pharm adjustment patterns
- Consider pharmacy-specific adjustment challenges (lab work, drug mechanisms, regulatory awareness)
- Include broader perspective on first-year foundation formation in Indian pharmacy context
- Ensure reassuring, non-urgent tone`;

  // Use enhanced generation with parallel execution, Perplexity, and tone transformation
  return await generateEnhancedDescriptionY1(
    prompt,
    geminiPrompt,
    baseDescription,
    context,
    'insight'
  );
}

/**
 * Generate enhanced stimulation slides using OpenAI (Year 1 orientation-focused)
 */
async function generateStimulationSlides(
  stimulationId: string,
  baseSlide1: string,
  baseSlide2: string,
  context: BPharmY1AIContext,
  aiGateway: AIGateway
): Promise<{ slide1: string; slide2: string }> {
  const prompt = `You are generating orientation stimulation text for a first-year B.Pharm student.
Do NOT predict outcomes.
Do NOT mention salary or careers.
Do NOT recommend choices.
Do NOT introduce timelines or pressure.

Base Slide 1: "${baseSlide1}"
Base Slide 2: "${baseSlide2}"

Student context:
- Adjustment state: ${context.adjustment_state}
- Clarity stage: ${context.clarity_stage}
- Confidence: ${(context.confidence_score * 100).toFixed(0)}%

Enhance both slides to be:
- More personal and relatable
- Calm and normalizing
- Orientation-focused (not career-focused)
- Uses "many students", "often", "usually"
- Focuses on feelings and experiences, not outcomes

Return JSON with exactly 2 fields:
{
  "slide1": "Enhanced Slide 1 text (3-4 sentences)",
  "slide2": "Enhanced Slide 2 text (3-4 sentences)"
}`;

  // Gemini enrichment prompt
  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for first-year B.Pharm orientation
- Consider pharmacy-specific experiences (lab work, drug mechanisms, regulatory awareness)
- Include broader perspective on first-year exploration in Indian pharmacy context
- Ensure reassuring, non-urgent tone`;

  try {
    // Use enhanced generation for both slides
    const [enhancedSlide1, enhancedSlide2] = await Promise.all([
      generateEnhancedDescriptionY1(
        `Enhance this slide text: "${baseSlide1}". ${prompt}`,
        `Enhance this slide text: "${baseSlide1}". ${geminiPrompt}`,
        baseSlide1,
        context,
        'stimulation'
      ),
      generateEnhancedDescriptionY1(
        `Enhance this slide text: "${baseSlide2}". ${prompt}`,
        `Enhance this slide text: "${baseSlide2}". ${geminiPrompt}`,
        baseSlide2,
        context,
        'stimulation'
      ),
    ]);

    return {
      slide1: enhancedSlide1,
      slide2: enhancedSlide2,
    };
  } catch (error) {
    logger.warn(`[BPharmY1AI] Enhanced generation failed for stimulation ${stimulationId}`, { error });
    // Fallback to base slides
    return {
      slide1: baseSlide1,
      slide2: baseSlide2,
    };
  }
}

// =====================================================
// MAIN AI LANGUAGE LAYER
// =====================================================

/**
 * Generate AI-enhanced descriptions for Year 1 analytics
 */
export async function generateBPharmY1AIDescriptions(
  analytics: BPharmY1Analytics,
  signals: BPharmY1Signals,
  worldIds: string[], // Career world IDs to generate explanations for
  aiGateway: AIGateway
): Promise<BPharmY1AIDescriptions> {
  // Build AI context
  const context = buildBPharmY1AIContext(analytics, signals);

  // Generate insight card descriptions (OpenAI)
  const insightCards = await Promise.all(
    analytics.insight_cards.map(async (card) => ({
      card_id: card.card_id,
      enhanced_description: await generateInsightCardDescription(
        card.card_id,
        card.description,
        context,
        aiGateway
      ),
    }))
  );

  // Generate career world explanations (Gemini - Structured + Perplexity - Reality Grounding)
  const careerWorlds = await Promise.all(
    worldIds.map(async (worldId) => {
      // Map world IDs to names (simplified - would use content file in production)
      const worldNames: Record<string, string> = {
        pharma_industry: 'Pharma Industry & Manufacturing',
        research_higher_studies: 'Pharmaceutical Research & Higher Studies',
        clinical_healthcare: 'Clinical & Healthcare Systems',
        regulatory_compliance: 'Quality, Regulatory & Compliance',
        commercial_communication: 'Pharma Sales, Marketing & Business',
        transition_pivot: 'Allied & Flexible Transitions',
      };
      
      const worldName = worldNames[worldId] || worldId;
      
      // Generate both structured explanation (Gemini) and reality grounding (Gemini research, alternative to Perplexity)
      const [explanation, reality] = await Promise.allSettled([
        generateWorldExplanation(worldId, worldName, context, aiGateway),
        generateRealityGrounding(worldId, worldName, context, aiGateway),
      ]);

      const structuredExplanation = explanation.status === 'fulfilled' 
        ? explanation.value 
        : {
            what_this_world_is: '',
            why_students_explore_it: '',
            what_you_notice_during_exploration: '',
          };

      const realityGrounding = reality.status === 'fulfilled' && reality.value 
        ? reality.value 
        : undefined;
      
      return {
        world_id: worldId,
        structured_explanation: structuredExplanation,
        reality_grounding: realityGrounding,
      };
    })
  );

  // Generate stimulation slides (OpenAI)
  const selectedStimulation = analytics.selected_stimulation;
  const stimulationEnhanced = selectedStimulation
    ? await generateStimulationSlides(
        selectedStimulation.stimulation_id,
        selectedStimulation.slide1,
        selectedStimulation.slide2,
        context,
        aiGateway
      )
    : { slide1: '', slide2: '' };

  return {
    insight_cards: insightCards,
    career_worlds: careerWorlds,
    stimulation: selectedStimulation
      ? {
          stimulation_id: selectedStimulation.stimulation_id,
          enhanced_text: stimulationEnhanced,
        }
      : {
          stimulation_id: '',
          enhanced_text: { slide1: '', slide2: '' },
        },
  };
}

