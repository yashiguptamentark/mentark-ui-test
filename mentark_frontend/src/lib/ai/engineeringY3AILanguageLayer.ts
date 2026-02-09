/**
 * Engineering Year 3 AI Language Layer
 * 
 * Generates AI-powered descriptions for Engineering Year 3 analytics.
 * Focus: Placement preparation, specialization decisions, career path clarity
 * 
 * TONE: Practical + forward-looking (focus on preparation and decisions)
 */

import { AIGateway } from '../orchestration/aiGateway';
import { EngineeringY3Analytics, EngineeringY3Signals } from '../analytics/engineering-y3-analytics';
import { buildEngineeringY3AIContext, EngineeringY3AIContext } from './engineeringY3AIContextBuilder';
import { StructuredDescription } from './commerceY2AILanguageLayer';
import { executeEnsemblePattern, validateAndNormalizeGeminiOutput } from './multiModelSynthesis';
import { selectAIModel, AITaskType } from './aiModelRouter';
import { logger } from '../utils/logger';
import { executeParallel, ParallelTask } from './parallelExecution';
import { transformToBigBrotherTone, injectEngineeringExample, addMarketDataInsights, TransformedDescription } from './engineeringToneTransformer';
import { getEngineeringMarketData } from './engineeringPerplexityResearch';
import { EngineeringBranch } from '../engineering/engineeringBranchConfig';
import { validateAndRepair } from './repairAgent';
import { z } from 'zod';
import { StructuredDescriptionSchema } from './schemas/analytics-schemas';

export type { StructuredDescription };

export interface EngineeringY3AIDescriptions {
  career_clusters: Array<{
    cluster_id: string;
    summary: string;
    structured: StructuredDescription;
  }>;
  specialization_fit: {
    summary: string;
    structured: StructuredDescription;
  };
  placement_readiness: {
    summary: string;
    structured: StructuredDescription;
  };
  primary_risk: {
    summary: string;
    structured: StructuredDescription;
  };
}

function validateStructuredDescription(data: any): boolean {
  if (!data || typeof data !== 'object') return false;
  const requiredFields = ['what_this_means', 'who_typically_shows_this', 'what_it_typically_indicates', 'what_to_be_mindful_of', 'how_it_can_evolve'];
  for (const field of requiredFields) {
    if (!Array.isArray(data[field]) || data[field].length === 0) return false;
    if (!data[field].every((item: any) => typeof item === 'string' && item.trim().length > 0)) return false;
  }
  return true;
}

function validateEngineeringY3AIDescriptions(data: unknown): data is EngineeringY3AIDescriptions {
  if (!data || typeof data !== 'object') return false;
  const desc = data as any;
  return (
    Array.isArray(desc.career_clusters) &&
    desc.specialization_fit &&
    desc.placement_readiness &&
    desc.primary_risk &&
    desc.career_clusters.every((c: any) => c.cluster_id && validateStructuredDescription(c.structured)) &&
    validateStructuredDescription(desc.specialization_fit.structured) &&
    validateStructuredDescription(desc.placement_readiness.structured) &&
    validateStructuredDescription(desc.primary_risk.structured)
  );
}

function safeParseEngineeringJson<T = unknown>(raw: string, logContext: string): { parsed: T } | { parsed: null; error: Error } {
  try {
    const parsed = JSON.parse(raw);
    return { parsed: parsed as T };
  } catch (error) {
    try {
      let cleaned = raw.trim();
      if (cleaned.startsWith('```')) {
        cleaned = cleaned.replace(/^```(?:json)?\n?/, '').replace(/\n?```$/, '');
      }
      const parsed = JSON.parse(cleaned);
      return { parsed: parsed as T };
    } catch (secondError) {
      logger.warn(`[EngineeringY3AI] JSON parse failed in ${logContext}`, { error: secondError, raw: raw.substring(0, 200) });
      return { parsed: null, error: secondError instanceof Error ? secondError : new Error(String(secondError)) };
    }
  }
}

/**
 * Enhanced generation helper with parallel execution, Perplexity, and tone transformation
 */
async function generateEnhancedDescription<T extends { summary?: string; structured: StructuredDescription }>(
  prompt: string,
  geminiPrompt: string,
  fallback: T,
  context: EngineeringY3AIContext,
  category?: string,
  branch: 'CSE' | 'ME' | 'ECE' | 'EE' = 'CSE'
): Promise<T> {
  const aiGateway = new AIGateway();
  
  // Parallel execution: gpt-4o-mini + gemini-2.5-flash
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

  const parallelResult = await executeParallel(tasks, 'race');
  
  if (!parallelResult.success || !parallelResult.data) {
    logger.warn('[EngineeringY3AI] Parallel execution failed, using fallback');
    return fallback;
  }

  // Parse and validate JSON with repair capability
  let parsed: any;
  try {
    const parseResult = safeParseEngineeringJson<Record<string, unknown>>(
      parallelResult.data,
      'EngineeringY3.generateEnhancedDescription'
    );
    if (parseResult.parsed === null) {
      throw new Error('Failed to parse JSON');
    }
    parsed = parseResult.parsed;
  } catch (parseError) {
    // Try repair using AI
    logger.warn('[EngineeringY3AI] JSON parse failed, attempting repair', { error: parseError });
    const repairResult = await validateAndRepair(
      parallelResult.data,
      z.object({
        summary: z.string().optional(),
        structured: StructuredDescriptionSchema,
      })
    );
    
    if (repairResult.success && repairResult.data) {
      parsed = repairResult.data;
    } else {
      logger.warn('[EngineeringY3AI] JSON repair failed, using fallback', { error: repairResult.error });
      return fallback;
    }
  }

  // Validate structure
  let structured: StructuredDescription = fallback.structured;
  if (parsed.structured) {
    const structuredValidation = StructuredDescriptionSchema.safeParse(parsed.structured);
    if (structuredValidation.success) {
      structured = structuredValidation.data;
    } else {
      // Try repair structured part
      const repairResult = await validateAndRepair(
        JSON.stringify(parsed.structured),
        StructuredDescriptionSchema
      );
      
      if (repairResult.success && repairResult.data) {
        structured = repairResult.data;
      } else {
        // Fallback to normalization
        const normalized = validateAndNormalizeGeminiOutput(parsed.structured);
        if (normalized) {
          structured = normalized;
        } else {
          logger.warn('[EngineeringY3AI] Invalid structured description, using fallback');
        }
      }
    }
  }

  // Get market data from Perplexity (async, non-blocking)
  const location = context.profile?.city_name ? 
    (context.profile.city_name.toLowerCase().includes('mumbai') ? 'mumbai' :
     context.profile.city_name.toLowerCase().includes('delhi') ? 'delhi' :
     context.profile.city_name.toLowerCase().includes('bangalore') ? 'bangalore' : 'tier2') : undefined;
  
  const marketDataPromise = getEngineeringMarketData(location, 3, branch).catch(err => {
    logger.warn('[EngineeringY3AI] Perplexity market data failed', err);
    return null;
  });

  // Transform to big-brother/sister tone
  const transformed = transformToBigBrotherTone(
    structured,
    3,
    { 
      category, 
      confidence_band: context.confidence_score > 0.7 ? 'high' : context.confidence_score > 0.4 ? 'moderate' : 'low',
      location,
      branch
    }
  );

  // Inject engineering example into summary if available
  let summary: string = (typeof parsed.summary === 'string' ? parsed.summary : fallback.summary) || '';
  if (transformed.real_life_example) {
    summary = injectEngineeringExample(summary, { story: transformed.real_life_example } as any);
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

/**
 * Build profile context string for prompts
 */
function buildProfileContextString(profile?: EngineeringY3AIContext['profile']): string {
  if (!profile) return '';
  const parts: string[] = [];
  if (profile.full_name) parts.push(`- Name: ${profile.full_name}`);
  if (profile.gender) parts.push(`- Gender: ${profile.gender}`);
  if (profile.city_name && profile.city_state) {
    parts.push(`- Location: ${profile.city_name}, ${profile.city_state}`);
  }
  if (profile.college_name || profile.institution_name) {
    parts.push(`- College/University: ${profile.college_name || profile.institution_name}`);
  }
  return parts.length > 0 ? '\n' + parts.join('\n') : '';
}

/**
 * Build context string from EngineeringY3AIContext object for prompts
 */
function buildContextString(context: EngineeringY3AIContext, branch: 'CSE' | 'ME' | 'ECE' | 'EE'): string {
  const branchName = branch === 'CSE' ? 'Computer Science' : branch === 'ME' ? 'Mechanical' : branch === 'ECE' ? 'Electronics' : 'Electrical';
  
  return `Engineering Year 3 Student - ${branchName} Engineering

Placement Profile:
- Placement Readiness Band: ${context.placement_profile.placement_readiness_band}
- Technical Skills Band: ${context.placement_profile.technical_skills_band}
- Communication Band: ${context.placement_profile.communication_band}

Specialization Patterns:
- Dominant Path: ${context.specialization_patterns.dominant_path}
- Core Technical: ${(context.specialization_patterns.specialization_fit.core_technical * 100).toFixed(0)}%
- Applied Technical: ${(context.specialization_patterns.specialization_fit.applied_technical * 100).toFixed(0)}%

Career Alignment:
- Top Clusters: ${context.career_alignment.top_clusters.map(c => c.cluster_id).join(', ')}
- Cluster Diversity: ${context.career_alignment.cluster_diversity}
- Primary Risk: ${context.career_alignment.primary_risk}

Year Context:
- Emphasis: ${context.year_context.emphasis}
- Key Question: ${context.year_context.key_question}
- Confidence Score: ${(context.confidence_score * 100).toFixed(0)}%`;
}


export async function generateAllEngineeringY3AIDescriptions(
  analytics: EngineeringY3Analytics,
  signals: EngineeringY3Signals,
  branch: 'CSE' | 'ME' | 'ECE' | 'EE' = 'CSE',
  profile?: {
    full_name?: string;
    gender?: string;
    city_name?: string;
    city_state?: string;
    college_name?: string;
    institution_name?: string;
  }
): Promise<EngineeringY3AIDescriptions> {
  try {
    // Build enriched context with profile data
    const context = buildEngineeringY3AIContext(analytics, signals, branch, profile);
    const contextString = buildContextString(context, branch);
    const profileContext = buildProfileContextString(context.profile);

    // Generate descriptions for top 3 career clusters
    const careerClusterDescriptions = await Promise.all(
      analytics.career_clusters.slice(0, 3).map(cluster =>
        generateEnhancedDescription(
          `You are helping a third-year ${branch} Engineering student understand their fit for ${cluster.name} career cluster in India.

STUDENT CONTEXT:${profileContext}
${contextString}
Fit Score: ${(cluster.fit_score * 100).toFixed(0)}%

Generate a structured description of their career cluster fit. Focus on:
- What this fit means for their career path
- Who typically fits in this cluster
- What it typically indicates about their strengths
- What they should be mindful of
- How to develop in this direction

TONE: Practical and encouraging.`,
          `Enrich with ${branch} Engineering ${cluster.name} examples and career paths.`,
          { summary: `Your fit for ${cluster.name} is developing.`, structured: getFallbackStructured() },
          context,
          'career_path',
          branch
        ).then(desc => ({ cluster_id: cluster.cluster_id, ...desc }))
      )
    );

    const [specialization, placement, risk] = await Promise.all([
      generateEnhancedDescription(
        `You are helping a third-year ${branch} Engineering student understand their specialization fit in India.

STUDENT CONTEXT:${profileContext}
${contextString}

Generate a structured description of their specialization fit. Focus on:
- What their fit means
- Who typically shows this pattern
- What it typically indicates about their specialization direction
- What they should be mindful of
- How specialization fit can evolve

TONE: Practical and decision-focused.`,
        `Enrich with ${branch} Engineering specialization guidance.`,
        getFallbackSpecializationFit(),
        context,
        'specialization',
        branch
      ),
      generateEnhancedDescription(
        `You are helping a third-year ${branch} Engineering student understand their placement readiness in India.

STUDENT CONTEXT:${profileContext}
${contextString}

Generate a structured description of their placement readiness. Focus on:
- What their readiness means
- Who typically shows this pattern
- What it typically indicates about their preparation
- What they should be mindful of
- How to improve placement readiness

TONE: Practical and action-oriented.`,
        `Enrich with ${branch} Engineering placement preparation strategies.`,
        getFallbackPlacementReadiness(),
        context,
        'placement',
        branch
      ),
      generateEnhancedDescription(
        `You are helping a third-year ${branch} Engineering student understand their primary risk in India.

STUDENT CONTEXT:${profileContext}
${contextString}

Generate a structured description of their primary risk. Focus on:
- What this risk means
- Who typically faces it
- What it typically indicates
- What they should be mindful of
- How to address it

TONE: Supportive and actionable.`,
        `Enrich with ${branch} Engineering risk mitigation strategies.`,
        getFallbackPrimaryRisk(),
        context,
        'risk',
        branch
      ),
    ]);

    const descriptions: EngineeringY3AIDescriptions = {
      career_clusters: careerClusterDescriptions,
      specialization_fit: specialization,
      placement_readiness: placement,
      primary_risk: risk,
    };

    // Validate before filtering
    if (!validateEngineeringY3AIDescriptions(descriptions)) {
      logger.warn('[EngineeringY3AI] Generated descriptions failed validation, using fallback structure');
      return getCompleteFallback(analytics);
    }

    // Apply post-processing filters
    const result = filterEngineeringY3AIDescriptions(descriptions, context);
    return result;
  } catch (error) {
    logger.error('[EngineeringY3AI] Error generating descriptions, using fallback', error);
    return getCompleteFallback(analytics);
  }
}

function getFallbackStructured(): StructuredDescription {
  return {
    what_this_means: ['This indicates your current career alignment'],
    who_typically_shows_this: ['Third-year engineering students'],
    what_it_typically_indicates: ['Normal career exploration'],
    what_to_be_mindful_of: ['Continue developing relevant skills'],
    how_it_can_evolve: ['Alignment becomes clearer with experience'],
  };
}

function getCompleteFallback(analytics?: EngineeringY3Analytics): EngineeringY3AIDescriptions {
  const clusters = analytics?.career_clusters.slice(0, 3) || [];
  return {
    career_clusters: clusters.length > 0 
      ? clusters.map(c => ({
          cluster_id: c.cluster_id,
          summary: `Your fit for ${c.name} is developing.`,
          structured: getFallbackStructured(),
        }))
      : [{
          cluster_id: 'default',
          summary: 'Your career cluster fit is developing.',
          structured: getFallbackStructured(),
        }],
    specialization_fit: getFallbackSpecializationFit(),
    placement_readiness: getFallbackPlacementReadiness(),
    primary_risk: getFallbackPrimaryRisk(),
  };
}

function getFallbackSpecializationFit(): EngineeringY3AIDescriptions['specialization_fit'] {
  return {
    summary: 'Your specialization fit is developing. This is normal in Year 3.',
    structured: {
      what_this_means: ['You are exploring specialization options', 'Fit develops with experience'],
      who_typically_shows_this: ['Third-year students making specialization decisions', 'Those exploring options'],
      what_it_typically_indicates: ['Normal decision-making process', 'Healthy exploration'],
      what_to_be_mindful_of: ['Consider your interests and strengths', 'Research different paths'],
      how_it_can_evolve: ['Clarity emerges with exploration', 'Fit improves with experience'],
    },
  };
}

function getFallbackPlacementReadiness(): EngineeringY3AIDescriptions['placement_readiness'] {
  return {
    summary: 'Your placement preparation is progressing. Continue building skills and preparing.',
    structured: {
      what_this_means: ['You are preparing for placement season', 'Readiness develops gradually'],
      who_typically_shows_this: ['Third-year students preparing for placement', 'Those building skills'],
      what_it_typically_indicates: ['Normal preparation phase', 'Progress is happening'],
      what_to_be_mindful_of: ['Focus on technical and soft skills', 'Build a strong portfolio'],
      how_it_can_evolve: ['Readiness improves with preparation', 'Confidence grows with practice'],
    },
  };
}

function getFallbackPrimaryRisk(): EngineeringY3AIDescriptions['primary_risk'] {
  return {
    summary: 'Every student faces challenges. Awareness helps you address them proactively.',
    structured: {
      what_this_means: ['You have identified a key area to focus on', 'Awareness is the first step'],
      who_typically_shows_this: ['Students who are self-aware', 'Those actively improving'],
      what_it_typically_indicates: ['Healthy self-reflection', 'Growth-oriented mindset'],
      what_to_be_mindful_of: ['Address risks proactively', 'Seek support when needed'],
      how_it_can_evolve: ['Risks can be mitigated with effort', 'Challenges become strengths'],
    },
  };
}

/**
 * Filter Year 3 descriptions to remove excessive urgency (Year 3 is more action-oriented)
 */
function filterStructuredDescription(description: StructuredDescription, context: EngineeringY3AIContext): StructuredDescription {
  const filtered = { ...description };

  // Year 3: Moderate urgency removal (less aggressive than Y1/Y2, but still supportive)
  if (context.confidence_score < 0.4) {
    const urgencyKeywords = [
      'you must',
      'urgent',
      'immediately',
      'right now',
      'time is running out',
      'act now'
    ];

    filtered.what_to_be_mindful_of = filtered.what_to_be_mindful_of.map(item => {
      let cleaned = item;
      urgencyKeywords.forEach(keyword => {
        cleaned = cleaned.replace(new RegExp(keyword, 'gi'), '');
      });
      return cleaned.trim();
    }).filter(item => item.length > 0);
  }

  // Remove pressure-heavy language if confidence is low
  if (context.confidence_score < 0.4) {
    const pressureKeywords = [
      'intense pressure',
      'high stress',
      'extreme pressure',
      'overwhelming',
      'crushing',
      'unbearable',
      'hopeless',
      'desperate',
      'too late'
    ];

    filtered.what_to_be_mindful_of = filtered.what_to_be_mindful_of.filter(
      item => !pressureKeywords.some(keyword => item.toLowerCase().includes(keyword))
    );
  }

  return filtered;
}

export function filterEngineeringY3AIDescriptions(
  descriptions: EngineeringY3AIDescriptions,
  context: EngineeringY3AIContext
): EngineeringY3AIDescriptions {
  return {
    career_clusters: descriptions.career_clusters.map(cluster => ({
      ...cluster,
      structured: filterStructuredDescription(cluster.structured, context),
    })),
    specialization_fit: {
      summary: descriptions.specialization_fit.summary,
      structured: filterStructuredDescription(descriptions.specialization_fit.structured, context),
    },
    placement_readiness: {
      summary: descriptions.placement_readiness.summary,
      structured: filterStructuredDescription(descriptions.placement_readiness.structured, context),
    },
    primary_risk: {
      summary: descriptions.primary_risk.summary,
      structured: filterStructuredDescription(descriptions.primary_risk.structured, context),
    },
  };
}
