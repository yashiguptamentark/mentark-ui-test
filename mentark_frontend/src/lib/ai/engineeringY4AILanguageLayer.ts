/**
 * Engineering Year 4 AI Language Layer
 * 
 * Generates AI-powered descriptions for Engineering Year 4 analytics.
 * Focus: Placement readiness, final decisions, career launch
 * 
 * TONE: Action-oriented + supportive (focus on launch and next steps)
 */

import { AIGateway } from '../orchestration/aiGateway';
import { EngineeringY4Analytics, EngineeringY4Signals } from '../analytics/engineering-y4-analytics';
import { buildEngineeringY4AIContext, EngineeringY4AIContext } from './engineeringY4AIContextBuilder';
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

export interface EngineeringY4AIDescriptions {
  placement_readiness: {
    summary: string;
    structured: StructuredDescription;
  };
  career_launch_readiness: {
    summary: string;
    structured: StructuredDescription;
  };
  specialization_confidence: {
    summary: string;
    structured: StructuredDescription;
  };
  career_clusters: Array<{
    cluster_id: string;
    summary: string;
    structured: StructuredDescription;
  }>;
  primary_risk: {
    summary: string;
    structured: StructuredDescription;
  };
  next_steps: {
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

function validateEngineeringY4AIDescriptions(data: unknown): data is EngineeringY4AIDescriptions {
  if (!data || typeof data !== 'object') return false;
  const desc = data as any;
  return (
    desc.placement_readiness &&
    desc.career_launch_readiness &&
    desc.specialization_confidence &&
    Array.isArray(desc.career_clusters) &&
    desc.primary_risk &&
    desc.next_steps &&
    validateStructuredDescription(desc.placement_readiness.structured) &&
    validateStructuredDescription(desc.career_launch_readiness.structured) &&
    validateStructuredDescription(desc.specialization_confidence.structured) &&
    desc.career_clusters.every((c: any) => c.cluster_id && validateStructuredDescription(c.structured)) &&
    validateStructuredDescription(desc.primary_risk.structured) &&
    validateStructuredDescription(desc.next_steps.structured)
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
      logger.warn(`[EngineeringY4AI] JSON parse failed in ${logContext}`, { error: secondError, raw: raw.substring(0, 200) });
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
  context: EngineeringY4AIContext,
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
    logger.warn('[EngineeringY4AI] Parallel execution failed, using fallback');
    return fallback;
  }

  // Parse and validate JSON with repair capability
  let parsed: any;
  try {
    const parseResult = safeParseEngineeringJson<Record<string, unknown>>(
      parallelResult.data,
      'EngineeringY4.generateEnhancedDescription'
    );
    if (parseResult.parsed === null) {
      throw new Error('Failed to parse JSON');
    }
    parsed = parseResult.parsed;
  } catch (parseError) {
    // Try repair using AI
    logger.warn('[EngineeringY4AI] JSON parse failed, attempting repair', { error: parseError });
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
      logger.warn('[EngineeringY4AI] JSON repair failed, using fallback', { error: repairResult.error });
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
          logger.warn('[EngineeringY4AI] Invalid structured description, using fallback');
        }
      }
    }
  }

  // Get market data from Perplexity (async, non-blocking)
  const location = context.profile?.city_name ? 
    (context.profile.city_name.toLowerCase().includes('mumbai') ? 'mumbai' :
     context.profile.city_name.toLowerCase().includes('delhi') ? 'delhi' :
     context.profile.city_name.toLowerCase().includes('bangalore') ? 'bangalore' : 'tier2') : undefined;
  
  const marketDataPromise = getEngineeringMarketData(location, 4, branch).catch(err => {
    logger.warn('[EngineeringY4AI] Perplexity market data failed', err);
    return null;
  });

  // Transform to big-brother/sister tone
  const transformed = transformToBigBrotherTone(
    structured,
    4,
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
function buildProfileContextString(profile?: EngineeringY4AIContext['profile']): string {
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
 * Build context string from EngineeringY4AIContext object for prompts
 */
function buildContextString(context: EngineeringY4AIContext, branch: 'CSE' | 'ME' | 'ECE' | 'EE'): string {
  const branchName = branch === 'CSE' ? 'Computer Science' : branch === 'ME' ? 'Mechanical' : branch === 'ECE' ? 'Electronics' : 'Electrical';
  
  return `Engineering Year 4 Student - ${branchName} Engineering

Launch Profile:
- Placement Readiness Band: ${context.launch_profile.placement_readiness_band}
- Career Launch Band: ${context.launch_profile.career_launch_band}
- Specialization Confidence Band: ${context.launch_profile.specialization_confidence_band}

Professional Readiness:
- Technical Mastery: ${(context.professional_readiness.technical_mastery * 100).toFixed(0)}%
- Communication Effectiveness: ${(context.professional_readiness.communication_effectiveness * 100).toFixed(0)}%
- Interview Readiness: ${context.professional_readiness.interview_readiness}

Career Alignment:
- Top Clusters: ${context.career_alignment.top_clusters.map(c => c.cluster_id).join(', ')}
- Cluster Diversity: ${context.career_alignment.cluster_diversity}
- Company Type Preference: ${context.career_alignment.company_type_preference}

Year Context:
- Emphasis: ${context.year_context.emphasis}
- Key Question: ${context.year_context.key_question}
- Confidence Score: ${(context.confidence_score * 100).toFixed(0)}%`;
}


export async function generateAllEngineeringY4AIDescriptions(
  analytics: EngineeringY4Analytics,
  signals: EngineeringY4Signals,
  branch: 'CSE' | 'ME' | 'ECE' | 'EE' = 'CSE',
  profile?: {
    full_name?: string;
    gender?: string;
    city_name?: string;
    city_state?: string;
    college_name?: string;
    institution_name?: string;
  }
): Promise<EngineeringY4AIDescriptions> {
  try {
    // Build enriched context with profile data
    const context = buildEngineeringY4AIContext(analytics, signals, branch, profile);
    const contextString = buildContextString(context, branch);
    const profileContext = buildProfileContextString(context.profile);

    // Generate descriptions for top 3 career clusters
    const careerClusterDescriptions = await Promise.all(
      analytics.career_clusters.slice(0, 3).map(cluster =>
        generateEnhancedDescription(
          `You are helping a fourth-year ${branch} Engineering student understand their fit for ${cluster.name} career cluster in India.

STUDENT CONTEXT:${profileContext}
${contextString}
Fit Score: ${(cluster.fit_score * 100).toFixed(0)}%

Generate a structured description of their career cluster fit for placement. Focus on:
- What this fit means for their placement opportunities
- Who typically fits in this cluster
- What it typically indicates about their career path
- What they should be mindful of
- How to prepare for placement in this direction

TONE: Action-oriented and practical.`,
          `Enrich with ${branch} Engineering ${cluster.name} placement examples and strategies.`,
          { summary: `Your fit for ${cluster.name} is developing.`, structured: getFallbackStructured() },
          context,
          'career_path',
          branch
        ).then(desc => ({ cluster_id: cluster.cluster_id, ...desc }))
      )
    );

    const [placement, launch, specialization, risk, nextSteps] = await Promise.all([
      generateEnhancedDescription(
        `You are helping a fourth-year ${branch} Engineering student understand their placement readiness in India.

STUDENT CONTEXT:${profileContext}
${contextString}

Generate a structured description of their placement readiness. Focus on:
- What their readiness means
- Who typically shows this pattern
- What it typically indicates about their preparation
- What they should be mindful of
- How to improve placement readiness

TONE: Action-oriented and practical.`,
        `Enrich with ${branch} Engineering placement strategies.`,
        getFallbackPlacementReadiness(),
        context,
        'placement',
        branch
      ),
      generateEnhancedDescription(
        `You are helping a fourth-year ${branch} Engineering student understand their career launch readiness in India.

STUDENT CONTEXT:${profileContext}
${contextString}

Generate a structured description of their career launch readiness. Focus on:
- What their readiness means
- Who typically shows this pattern
- What it typically indicates about their preparation
- What they should be mindful of
- How to prepare for career launch

TONE: Action-oriented and supportive.`,
        `Enrich with ${branch} Engineering career launch guidance.`,
        getFallbackCareerLaunchReadiness(),
        context,
        'launch',
        branch
      ),
      generateEnhancedDescription(
        `You are helping a fourth-year ${branch} Engineering student understand their specialization confidence in India.

STUDENT CONTEXT:${profileContext}
${contextString}

Generate a structured description of their specialization confidence. Focus on:
- What their confidence means
- Who typically shows this pattern
- What it typically indicates about their specialization
- What they should be mindful of
- How specialization confidence supports their career

TONE: Supportive and practical.`,
        `Enrich with ${branch} Engineering specialization guidance.`,
        getFallbackSpecializationConfidence(),
        context,
        'specialization',
        branch
      ),
      generateEnhancedDescription(
        `You are helping a fourth-year ${branch} Engineering student understand their primary risk in India.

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
      generateEnhancedDescription(
        `You are helping a fourth-year ${branch} Engineering student understand their next steps in India.

STUDENT CONTEXT:${profileContext}
${contextString}

Generate a structured description of their next steps. Focus on:
- What these steps mean
- Who needs them
- What they typically indicate
- What they should be mindful of
- How to execute them

TONE: Action-oriented and practical.`,
        `Enrich with ${branch} Engineering next steps guidance.`,
        getFallbackNextSteps(),
        context,
        'next_steps',
        branch
      ),
    ]);

    const descriptions: EngineeringY4AIDescriptions = {
      placement_readiness: placement,
      career_launch_readiness: launch,
      specialization_confidence: specialization,
      career_clusters: careerClusterDescriptions,
      primary_risk: risk,
      next_steps: nextSteps,
    };

    // Validate before filtering
    if (!validateEngineeringY4AIDescriptions(descriptions)) {
      logger.warn('[EngineeringY4AI] Generated descriptions failed validation, using fallback structure');
      return getCompleteFallback(analytics);
    }

    // Apply post-processing filters
    const result = filterEngineeringY4AIDescriptions(descriptions, context);
    return result;
  } catch (error) {
    logger.error('[EngineeringY4AI] Error generating descriptions, using fallback', error);
    return getCompleteFallback(analytics);
  }
}

function getFallbackStructured(): StructuredDescription {
  return {
    what_this_means: ['This indicates your current career alignment'],
    who_typically_shows_this: ['Fourth-year engineering students'],
    what_it_typically_indicates: ['Normal career preparation'],
    what_to_be_mindful_of: ['Continue developing relevant skills'],
    how_it_can_evolve: ['Alignment becomes clearer with experience'],
  };
}

function getCompleteFallback(analytics?: EngineeringY4Analytics): EngineeringY4AIDescriptions {
  const clusters = analytics?.career_clusters.slice(0, 3) || [];
  return {
    placement_readiness: getFallbackPlacementReadiness(),
    career_launch_readiness: getFallbackCareerLaunchReadiness(),
    specialization_confidence: getFallbackSpecializationConfidence(),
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
    primary_risk: getFallbackPrimaryRisk(),
    next_steps: getFallbackNextSteps(),
  };
}

function getFallbackPlacementReadiness(): EngineeringY4AIDescriptions['placement_readiness'] {
  return {
    summary: 'Your placement preparation is progressing. Continue building skills and preparing.',
    structured: {
      what_this_means: ['You are preparing for placement season', 'Readiness develops gradually'],
      who_typically_shows_this: ['Fourth-year students preparing for placement', 'Those building skills'],
      what_it_typically_indicates: ['Normal preparation phase', 'Progress is happening'],
      what_to_be_mindful_of: ['Focus on technical and soft skills', 'Build a strong portfolio'],
      how_it_can_evolve: ['Readiness improves with preparation', 'Confidence grows with practice'],
    },
  };
}

function getFallbackCareerLaunchReadiness(): EngineeringY4AIDescriptions['career_launch_readiness'] {
  return {
    summary: 'Your career launch readiness is developing. You are preparing for your professional journey.',
    structured: {
      what_this_means: ['You are preparing to launch your career', 'Readiness develops with preparation'],
      who_typically_shows_this: ['Fourth-year students preparing for career launch', 'Those transitioning to professional life'],
      what_it_typically_indicates: ['Normal transition phase', 'Growth mindset'],
      what_to_be_mindful_of: ['Focus on building professional skills', 'Network and build connections'],
      how_it_can_evolve: ['Readiness improves with preparation', 'Confidence grows with experience'],
    },
  };
}

function getFallbackSpecializationConfidence(): EngineeringY4AIDescriptions['specialization_confidence'] {
  return {
    summary: 'Your specialization confidence is developing. This is normal in Year 4.',
    structured: {
      what_this_means: ['You are developing confidence in your specialization', 'Confidence grows with experience'],
      who_typically_shows_this: ['Fourth-year students developing specialization', 'Those building expertise'],
      what_it_typically_indicates: ['Normal confidence development', 'Healthy growth'],
      what_to_be_mindful_of: ['Continue building expertise', 'Stay updated with industry trends'],
      how_it_can_evolve: ['Confidence improves with experience', 'Expertise deepens over time'],
    },
  };
}

function getFallbackPrimaryRisk(): EngineeringY4AIDescriptions['primary_risk'] {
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

function getFallbackNextSteps(): EngineeringY4AIDescriptions['next_steps'] {
  return {
    summary: 'Your next steps are clear. Focus on executing them systematically.',
    structured: {
      what_this_means: ['You have identified key actions to take', 'Clear direction is important'],
      who_typically_shows_this: ['Students who are proactive', 'Those planning their career'],
      what_it_typically_indicates: ['Good planning', 'Action-oriented mindset'],
      what_to_be_mindful_of: ['Execute steps systematically', 'Stay focused on priorities'],
      how_it_can_evolve: ['Progress happens with consistent action', 'Momentum builds over time'],
    },
  };
}

/**
 * Filter Year 4 descriptions (Year 4 is action-oriented, but still supportive)
 */
function filterStructuredDescription(description: StructuredDescription, context: EngineeringY4AIContext): StructuredDescription {
  const filtered = { ...description };

  // Year 4: Minimal filtering (action-oriented year), but remove extreme pressure
  if (context.confidence_score < 0.3) {
    const pressureKeywords = [
      'intense pressure',
      'extreme pressure',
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

export function filterEngineeringY4AIDescriptions(
  descriptions: EngineeringY4AIDescriptions,
  context: EngineeringY4AIContext
): EngineeringY4AIDescriptions {
  return {
    placement_readiness: {
      summary: descriptions.placement_readiness.summary,
      structured: filterStructuredDescription(descriptions.placement_readiness.structured, context),
    },
    career_launch_readiness: {
      summary: descriptions.career_launch_readiness.summary,
      structured: filterStructuredDescription(descriptions.career_launch_readiness.structured, context),
    },
    specialization_confidence: {
      summary: descriptions.specialization_confidence.summary,
      structured: filterStructuredDescription(descriptions.specialization_confidence.structured, context),
    },
    career_clusters: descriptions.career_clusters.map(cluster => ({
      ...cluster,
      structured: filterStructuredDescription(cluster.structured, context),
    })),
    primary_risk: {
      summary: descriptions.primary_risk.summary,
      structured: filterStructuredDescription(descriptions.primary_risk.structured, context),
    },
    next_steps: {
      summary: descriptions.next_steps.summary,
      structured: filterStructuredDescription(descriptions.next_steps.structured, context),
    },
  };
}
