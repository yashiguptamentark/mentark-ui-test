/**
 * B.PHARM YEAR 4 AI LANGUAGE LAYER
 * 
 * Tri-Model Architecture:
 * - Gemini: Reality Scanner (career ecosystem facts, alternative to Perplexity)
 * - Gemini: Structured Explainer (path explanations, cluster explanations)
 * - OpenAI: Human Narrative (insight cards, stimulations, tone)
 * 
 * CRITICAL PRINCIPLES:
 * - AI ONLY receives: processed context, computed analytics
 * - AI NEVER receives: raw answers, scoring logic
 * - AI's role: Explain outcomes, provide context, generate narrative
 * - AI NEVER decides: scores, logic, rankings, or predictions
 */

import { BPharmY4Analytics, BPharmY4Signals, InsightCard, Stimulation } from '../analytics/bpharm-y4-analytics';
import { AIGateway } from '../orchestration/aiGateway';
import { selectAIModel, AITaskType } from './aiModelRouter';
import { buildBPharmY4AIContext, BPharmY4AIContext } from './bpharmAIContextBuilder';
import { logger } from '../utils/logger';
import { executeParallel, ParallelTask } from './parallelExecution';
import { transformToBigBrotherTone, injectPharmacyExample, addMarketDataInsights, TransformedDescription } from './bpharmToneTransformer';
import { getPharmacyMarketData, getCareerPathMarketData, getGPATMarketData, getHigherStudiesData } from './bpharmPerplexityResearch';
import { StructuredDescription } from './commerceY2AILanguageLayer';
import { validateAndNormalizeGeminiOutput } from './multiModelSynthesis';

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface BPharmY4AIDescriptions {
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
      what_it_demands_2_3_years: string;
      what_to_be_mindful_of: string;
      how_it_typically_evolves_5_8_years: string;
    };
    reality_grounding?: {
      entry_routes: string[];
      typical_timeline: string;
      industry_structure: string;
    };
  }>;
  
  // Stimulations (OpenAI - Human Narrative)
  stimulations: Array<{
    stimulation_id: string;
    enhanced_text: {
      early_phase: string;
      mid_phase: string;
      longer_view: string;
    };
  }>;
  
  // Optional Enhancement Cards
  industry_reality_check?: {
    statement: string;
  };
  skill_overlay_awareness?: {
    statement: string;
  };
}

// =====================================================
// GEMINI - REALITY SCANNER (Alternative to Perplexity)
// =====================================================

/**
 * Generate reality grounding for career paths using Gemini (alternative to Perplexity)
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
  const prompt = `You are explaining real-world pharmacy career ecosystems in India.
Do NOT recommend or rank options.
Do NOT predict outcomes or salaries.

Only explain:
- what roles exist in ${clusterName}
- how people usually enter them
- what kind of work they involve
- what they demand over time

Context:
B.Pharm graduate, final year, India.

Explain the following path category: ${clusterName}

Use factual, neutral language. Return JSON:
{
  "entry_routes": ["route 1", "route 2", "route 3"],
  "typical_timeline": "brief description",
  "industry_structure": "brief description"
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
          'recommended',
          'best',
          'ideal',
          'guaranteed',
          'will succeed',
        ],
        required_tone: 'neutral',
      },
    });

    if (response.success && response.content) {
      try {
        const parsed = JSON.parse(response.content);
        return {
          entry_routes: Array.isArray(parsed.entry_routes) ? parsed.entry_routes : [],
          typical_timeline: parsed.typical_timeline || '',
          industry_structure: parsed.industry_structure || '',
        };
      } catch (e) {
        logger.warn(`[BPharmY4AI] Failed to parse Gemini research response for ${clusterId}`, { error: e });
        return null;
      }
    }
  } catch (error) {
    logger.warn(`[BPharmY4AI] Gemini research call failed for ${clusterId}`, { error });
  }

  return null;
}

// =====================================================
// GEMINI - STRUCTURED EXPLAINER
// =====================================================

/**
 * Generate structured explanation for career cluster using Gemini
 */
async function generateClusterExplanation(
  clusterId: string,
  clusterName: string,
  context: BPharmY4AIContext,
  aiGateway: AIGateway
): Promise<{
  what_this_path_involves: string;
  who_usually_feels_comfortable: string;
  what_it_demands_2_3_years: string;
  what_to_be_mindful_of: string;
  how_it_typically_evolves_5_8_years: string;
}> {
  const prompt = `You are helping a final-year pharmacy student understand a possible direction.
Do NOT suggest a choice.
Do NOT compare paths.
Do NOT use promotional language.

Student context:
- Degree: ${context.degree} (Year ${context.year})
- Financial pressure: ${context.financial_pressure}
- Income priority: ${context.income_priority}
- Mobility: ${context.mobility}
- Commitment readiness: ${context.commitment_readiness}

Explain the path: ${clusterName}

Return JSON with exactly 5 fields:
{
  "what_this_path_involves": "2-3 sentences about what this path generally involves",
  "who_usually_feels_comfortable": "2-3 sentences about who typically feels comfortable here",
  "what_it_demands_2_3_years": "2-3 sentences about what it demands in first 2-3 years",
  "what_to_be_mindful_of": "2-3 sentences about what to be mindful of",
  "how_it_typically_evolves_5_8_years": "2-3 sentences about how it typically evolves over 5-8 years"
}

Use simple, parent-safe language. No recommendations, no predictions.`;

  try {
    const response = await aiGateway.callAI({
      role: 'explanation',
      prompt,
      provider: 'gemini',
      model: (() => { const m = selectAIModel(AITaskType.DASHBOARD_EXPLANATION); return m.model; })(), // Use gemini-2.5-flash-lite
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
        ],
        required_tone: 'calm',
      },
    });

    if (response.success && response.content) {
      try {
        const parsed = JSON.parse(response.content);
        return {
          what_this_path_involves: parsed.what_this_path_involves || '',
          who_usually_feels_comfortable: parsed.who_usually_feels_comfortable || '',
          what_it_demands_2_3_years: parsed.what_it_demands_2_3_years || '',
          what_to_be_mindful_of: parsed.what_to_be_mindful_of || '',
          how_it_typically_evolves_5_8_years: parsed.how_it_typically_evolves_5_8_years || '',
        };
      } catch (e) {
        logger.warn(`[BPharmY4AI] Failed to parse Gemini response for ${clusterId}`, { error: e });
      }
    }
  } catch (error) {
    logger.warn(`[BPharmY4AI] Gemini call failed for ${clusterId}`, { error });
  }

  // Fallback structured explanation
  return {
    what_this_path_involves: `This path involves ${clusterName.toLowerCase()} roles in the pharmaceutical ecosystem.`,
    who_usually_feels_comfortable: 'People who feel comfortable with structured environments and clear expectations.',
    what_it_demands_2_3_years: 'It typically demands consistency, attention to detail, and adherence to processes.',
    what_to_be_mindful_of: 'Be mindful of the learning curve and adjustment period in the first few years.',
    how_it_typically_evolves_5_8_years: 'Over time, expertise deepens and specialization often increases.',
  };
}

// =====================================================
// ENHANCED GENERATION WITH PARALLEL EXECUTION + PERPLEXITY + TONE TRANSFORM
// =====================================================

/**
 * Enhanced generation helper with parallel execution, Perplexity, and tone transformation for Year 4
 * Uses consensus strategy for critical decisions (career clusters, transition readiness, commitment decisions)
 */
async function generateEnhancedDescriptionY4<T extends { summary?: string; structured?: StructuredDescription; explanation?: string; context?: string }>(
  prompt: string,
  geminiPrompt: string,
  fallback: T,
  context: BPharmY4AIContext,
  isCritical: boolean = false,
  category?: string,
  career_cluster?: string
): Promise<T> {
  const aiGateway = new AIGateway();
  
  // Parallel execution: gpt-4o + gemini-2.5-pro (strongest models for Year 4)
  // Use consensus for critical decisions, race for others
  const tasks: Array<ParallelTask<string>> = [
    {
      name: 'gpt-4o',
      execute: async () => {
        const response = await aiGateway.callAI({
          role: 'explanation',
          prompt,
          provider: 'openai',
          model: 'gpt-4o',
        } as any);
        return response.content || '';
      },
    },
    {
      name: 'gemini-2.5-pro',
      execute: async () => {
        const response = await aiGateway.callAI({
          role: 'explanation',
          prompt: geminiPrompt,
          provider: 'gemini',
          model: 'gemini-2.5-pro',
        } as any);
        return response.content || '';
      },
    },
  ];

  // Consensus for critical, race for others
  const strategy = isCritical ? 'consensus' : 'race';
  const parallelResult = await executeParallel(tasks, strategy);
  
  if (!parallelResult.success || !parallelResult.data) {
    logger.warn('[BPharmY4] Parallel execution failed, using fallback');
    return fallback;
  }

  // For structured descriptions, parse JSON
  let parsed: any;
  try {
    parsed = JSON.parse(parallelResult.data);
  } catch (error) {
    // If not JSON, treat as plain text
    parsed = { content: parallelResult.data };
  }

  // If structured description exists, validate and transform
  if (parsed.structured) {
    if (!validateAndNormalizeGeminiOutput(parsed.structured)) {
      logger.warn('[BPharmY4] Invalid structured description, using fallback');
      return fallback;
    }

    // Get market data from Perplexity (async, non-blocking) - Year 4 specific (post-graduation)
    const marketDataPromise = getPharmacyMarketData(undefined, 4).catch(err => {
      logger.warn('[BPharmY4] Perplexity market data failed', err);
      return null;
    });

    // Transform to big-brother/sister tone
    const transformed = transformToBigBrotherTone(
      parsed.structured,
      4,
      { 
        category, 
        career_cluster: career_cluster as any,
        confidence_band: context.confidence_score > 0.7 ? 'high' : context.confidence_score > 0.4 ? 'moderate' : 'low' 
      }
    );

    // Inject pharmacy example into summary if available
    let summary = parsed.summary || fallback.summary || '';
    if (transformed.real_life_example) {
      summary = injectPharmacyExample(summary, { story: transformed.real_life_example } as any);
    }

    // Add market data insights (when available)
    const marketData = await marketDataPromise;
    const finalStructured = marketData
      ? addMarketDataInsights(transformed, marketData)
      : transformed;

    // Return with all fields from parsed plus transformed structured
    const finalResult: any = {
      ...parsed,
      structured: finalStructured,
    };
    
    if (summary) {
      finalResult.summary = summary;
    }

    return finalResult as T;
  }

  // For non-structured text (insight cards, stimulations)
  let enhancedText = parsed.content || parallelResult.data.trim();

  // Get market data from Perplexity (async, non-blocking) - Year 4 specific
  const marketDataPromise = getPharmacyMarketData(undefined, 4).catch(err => {
    logger.warn('[BPharmY4] Perplexity market data failed', err);
    return null;
  });

  // Add market data insights (when available)
  const marketData = await marketDataPromise;
  if (marketData && marketData.in_demand_skills && marketData.in_demand_skills.length > 0) {
    const skillsInfo = `Right now, pharma companies are hiring for: ${marketData.in_demand_skills.slice(0, 3).join(', ')}.`;
    enhancedText = `${enhancedText} ${skillsInfo}`;
  }

  // Return as text or structured based on fallback type
  if (typeof fallback === 'string' || 'explanation' in fallback || 'context' in fallback) {
    return { ...fallback, explanation: enhancedText, context: enhancedText } as T;
  }

  return { ...fallback, summary: enhancedText } as T;
}

// Helper to validate structured description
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
  }

  return true;
}

// =====================================================
// OPENAI - HUMAN NARRATIVE
// =====================================================

/**
 * Generate enhanced insight card description using OpenAI
 * Now uses multi-model strategy with parallel execution, Perplexity, and tone transformation
 */
async function generateInsightCardDescription(
  card: InsightCard,
  context: BPharmY4AIContext,
  aiGateway: AIGateway
): Promise<string> {
  const toneControls = [];
  if (context.confidence_score < 0.5) toneControls.push('Use softer phrasing');
  if (context.psychology_flags.includes('finance_anxiety')) toneControls.push('Use shorter, grounding language');
  if (context.psychology_flags.includes('burnout_risk')) toneControls.push('Avoid intensity');
  if (context.confidence_score >= 0.7) toneControls.push('More direct explanations');

  const prompt = `You are generating ONE insight for a final-year pharmacy student.
Do NOT judge or label.
Do NOT recommend actions.

Context:
- Current capacity: ${context.insight_cards.find(c => c.card_id === 'current_capacity')?.band || 'moderate'}
- Financial pressure: ${context.financial_pressure}
- Psychology flags: ${context.psychology_flags.join(', ') || 'none'}

Card: ${card.card_id}
Base description: "${card.description}"
Band: ${card.band}

Enhance this insight with:
- Calm, respectful tone
- Non-final language
- Pattern-based explanation

Tone controls: ${toneControls.join('; ') || 'Default calm tone'}

Return only the enhanced description (2-3 lines), no JSON, no quotes.`;

  // Gemini enrichment prompt
  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for final-year B.Pharm transition patterns
- Consider pharmacy-specific transition challenges (job vs M.Pharm, industry entry, commitment decisions)
- Include broader perspective on final-year transitions in Indian pharmacy context
- Ensure transition-supportive, credible tone`;

  // Use enhanced generation with race strategy (non-critical)
  const result = await generateEnhancedDescriptionY4(
    prompt,
    geminiPrompt,
    { explanation: card.description } as any,
    context,
    false, // Non-critical - use race
    'insight'
  );

  return result.explanation || card.description;
}

/**
 * Generate enhanced stimulation text using OpenAI
 */
async function generateStimulationText(
  stimulation: Stimulation,
  context: BPharmY4AIContext,
  aiGateway: AIGateway
): Promise<{
  early_phase: string;
  mid_phase: string;
  longer_view: string;
}> {
  const prompt = `Explain a typical journey for a B.Pharm graduate with the following profile:
- Financial pressure: ${context.financial_pressure}
- Commitment readiness: ${context.commitment_readiness}
- Top clusters: ${context.top_clusters.map(c => c.cluster_name).join(', ')}
- Psychology flags: ${context.psychology_flags.join(', ') || 'none'}

Path: ${stimulation.stimulation_name}

Do NOT predict success.
Do NOT mention salary.
Do NOT recommend choices.

Write exactly 3 sections:
1. Early phase (0-12 months)
2. Mid phase (2-4 years)
3. Longer view (5-8 years)

Focus on: adjustment, learning curve, trade-offs, evolution
Use neutral language.

Return JSON:
{
  "early_phase": "2-3 sentences",
  "mid_phase": "2-3 sentences",
  "longer_view": "2-3 sentences"
}`;

  try {
    const response = await aiGateway.callAI({
      role: 'explanation',
      prompt,
      provider: 'openai',
      model: (() => { const m = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION); return m.model; })(), // Use gpt-5.2 (mapped to gpt-4o)
      constraints: {
        forbidden_patterns: [
          'will succeed',
          'guaranteed',
          'recommended',
          'should pursue',
        ],
        required_tone: 'neutral',
      },
    });

    if (response.success && response.content) {
      try {
        const parsed = JSON.parse(response.content);
        return {
          early_phase: parsed.early_phase || stimulation.early_phase_text,
          mid_phase: parsed.mid_phase || stimulation.mid_phase_text,
          longer_view: parsed.longer_view || stimulation.longer_view_text,
        };
      } catch (e) {
        logger.warn(`[BPharmY4AI] Failed to parse stimulation response`, { error: e });
      }
    }
  } catch (error) {
    logger.warn(`[BPharmY4AI] OpenAI call failed for stimulation ${stimulation.stimulation_id}`, { error });
  }

  // Fallback to base text
  return {
    early_phase: stimulation.early_phase_text,
    mid_phase: stimulation.mid_phase_text,
    longer_view: stimulation.longer_view_text,
  };
}

/**
 * Generate optional Industry Reality Check card using OpenAI
 */
async function generateIndustryRealityCheck(
  context: BPharmY4AIContext,
  aiGateway: AIGateway
): Promise<string | null> {
  // Only generate if idealism > execution (would need additional signals)
  // For now, generate conditionally based on confidence vs execution
  
  const prompt = `Write one neutral reality statement about pharmacy careers in India.
No advice. No fear. No motivation.
Just a factual, grounding statement.

Context: Final-year B.Pharm student, India.

Return only the statement (1-2 sentences), no JSON, no quotes.`;

  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific context for pharmacy career reality
- Consider market trends, entry routes, and growth prospects for final-year students
- Include broader perspective on pharmacy careers in Indian context
- Focus on transition readiness and commitment decisions`;

  const fallback = 'Pharmacy careers in India offer various paths with different entry routes and growth trajectories.';

  try {
    const result = await generateEnhancedDescriptionY4<{ explanation: string }>(
      prompt,
      geminiPrompt,
      { explanation: fallback },
      context,
      false, // Non-critical - use race
      'reality_check'
    );

    const text = result.explanation || fallback;
    return text.trim().replace(/^["']|["']$/g, '');
  } catch (error) {
    logger.warn(`[BPharmY4AI] Failed to generate industry reality check`, { error });
    return null;
  }
}

/**
 * Generate optional Skill Overlay Awareness card using OpenAI
 */
async function generateSkillOverlayAwareness(
  topCluster: string,
  context: BPharmY4AIContext,
  aiGateway: AIGateway
): Promise<string | null> {
  const prompt = `Explain skills people in ${topCluster} path often add over time.
Do NOT suggest actions.
Do NOT recommend courses.

Context: Final-year B.Pharm student, India.

Return only the explanation (2-3 sentences), no JSON, no quotes.`;

  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific context for skill development in this pharmacy career path
- Consider market-relevant skills and industry trends for final-year students
- Include broader perspective on skill evolution in Indian pharmacy context
- Focus on transition readiness and commitment decisions`;

  const fallback = `People in ${topCluster} often develop additional skills over time as they gain experience and specialize in their roles.`;

  try {
    const result = await generateEnhancedDescriptionY4<{ explanation: string }>(
      prompt,
      geminiPrompt,
      { explanation: fallback },
      context,
      false, // Non-critical - use race
      'skill_awareness',
      topCluster
    );

    const text = result.explanation || fallback;
    return text.trim().replace(/^["']|["']$/g, '');
  } catch (error) {
    logger.warn(`[BPharmY4AI] Failed to generate skill overlay awareness`, { error });
    return null;
  }
}

// =====================================================
// MAIN GENERATION FUNCTION
// =====================================================

/**
 * Generate AI descriptions for B.Pharm Year 4 analytics
 */
export async function generateBPharmY4AIDescriptions(
  analytics: BPharmY4Analytics,
  signals: BPharmY4Signals
): Promise<BPharmY4AIDescriptions> {
  try {
    const aiGateway = new AIGateway();
    
    // Build context
    const context = buildBPharmY4AIContext(analytics, signals);

    // Generate insight cards (OpenAI - Human Narrative)
    const insightCardsPromises = analytics.insight_cards.map(card =>
      generateInsightCardDescription(card, context, aiGateway).then(enhanced => ({
        card_id: card.card_id,
        enhanced_description: enhanced,
      }))
    );

    // Generate career cluster explanations (CRITICAL - use consensus strategy)
    const clusterPromises = analytics.career_clusters.slice(0, 3).map(async cluster => {
      // Use enhanced generation with consensus for critical career cluster decisions
      const clusterPrompt = `You are explaining a pharmacy career cluster for a final-year B.Pharm student in India.

Cluster: ${cluster.cluster_name}
Cluster ID: ${cluster.cluster_id}

Context:
- Year 4 (final year, transition phase)
- Financial pressure: ${context.financial_pressure}
- Commitment readiness: ${context.commitment_readiness}
- Confidence: ${(context.confidence_score * 100).toFixed(0)}%

Generate a structured explanation in JSON format:
{
  "what_this_path_involves": "2-3 sentences about what this career path involves",
  "who_usually_feels_comfortable": "2-3 sentences about who typically feels comfortable in this path",
  "what_it_demands_2_3_years": "2-3 sentences about what it demands in the first 2-3 years",
  "what_to_be_mindful_of": "2-3 sentences about what to be mindful of",
  "how_it_typically_evolves_5_8_years": "2-3 sentences about how it typically evolves over 5-8 years"
}

Be realistic, honest, and transition-supportive. No promises, no guarantees.`;

      const geminiPrompt = `${clusterPrompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific context for this pharmacy career cluster
- Consider market reality, entry routes, and growth prospects for final-year students
- Include broader perspective on this path in Indian pharmacy context
- Focus on transition readiness and commitment decisions`;

      const fallback = {
        what_this_path_involves: `This path involves ${cluster.cluster_name.toLowerCase()} roles in the pharmaceutical ecosystem.`,
        who_usually_feels_comfortable: 'People who feel comfortable with structured environments and clear expectations.',
        what_it_demands_2_3_years: 'It typically demands consistency, attention to detail, and adherence to processes.',
        what_to_be_mindful_of: 'Be mindful of the learning curve and adjustment period in the first few years.',
        how_it_typically_evolves_5_8_years: 'Over time, expertise deepens and specialization often increases.',
      };

      try {
        const structuredResult = await generateEnhancedDescriptionY4(
          clusterPrompt,
          geminiPrompt,
          { structured: fallback } as any,
          context,
          true, // CRITICAL - use consensus
          'career_cluster',
          cluster.cluster_id
        );

        // Get reality grounding (async, non-blocking)
        const realityPromise = generateRealityGrounding(cluster.cluster_id, cluster.cluster_name, aiGateway);

        const structuredExplanation = structuredResult.structured || fallback;
        const realityGrounding = await realityPromise;

        return {
          cluster_id: cluster.cluster_id,
          structured_explanation: structuredExplanation,
          reality_grounding: realityGrounding || undefined,
        };
      } catch (error) {
        logger.warn(`[BPharmY4] Failed to generate cluster description for ${cluster.cluster_id}`, { error });
        return {
          cluster_id: cluster.cluster_id,
          structured_explanation: fallback,
          reality_grounding: undefined,
        };
      }
    });

    // Generate stimulations (OpenAI - Human Narrative)
    const stimulationPromises = analytics.selected_stimulations.map(stimulation =>
      generateStimulationText(stimulation, context, aiGateway).then(enhanced => ({
        stimulation_id: stimulation.stimulation_id,
        enhanced_text: enhanced,
      }))
    );

    // Generate optional enhancement cards
    const [industryRealityCheck, skillOverlayAwareness] = await Promise.allSettled([
      generateIndustryRealityCheck(context, aiGateway),
      analytics.career_clusters.length > 0
        ? generateSkillOverlayAwareness(analytics.career_clusters[0].cluster_name || analytics.career_clusters[0].cluster_id, context, aiGateway)
        : Promise.resolve(null),
    ]);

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
      industry_reality_check: industryRealityCheck.status === 'fulfilled' && industryRealityCheck.value
        ? { statement: industryRealityCheck.value }
        : undefined,
      skill_overlay_awareness: skillOverlayAwareness.status === 'fulfilled' && skillOverlayAwareness.value
        ? { statement: skillOverlayAwareness.value }
        : undefined,
    };

  } catch (error) {
    logger.error('[BPharmY4AI] Failed to generate AI descriptions, using fallback', { error });
    return getCompleteFallbackY4();
  }
}

/**
 * Get complete fallback descriptions when AI generation fails for Year 4
 */
function getCompleteFallbackY4(): BPharmY4AIDescriptions {
  return {
    insight_cards: [],
    career_clusters: [],
    stimulations: [],
    industry_reality_check: undefined,
    skill_overlay_awareness: undefined,
  };
}
