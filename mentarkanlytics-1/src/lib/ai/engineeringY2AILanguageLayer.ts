/**
 * Engineering Year 2 AI Language Layer
 * 
 * Generates AI-powered descriptions for Engineering Year 2 analytics.
 * Focus: Skill building, specialization discovery, capability testing
 * 
 * TONE: Encouraging + practical (focus on growth and exploration)
 */

import { AIGateway } from '../orchestration/aiGateway';
import { EngineeringY2Analytics, EngineeringY2Signals } from '../analytics/engineering-y2-analytics';
import { buildEngineeringY2AIContext, EngineeringY2AIContext } from './engineeringY2AIContextBuilder';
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

export interface EngineeringY2AIDescriptions {
  specialization_readiness: {
    summary: string;
    structured: StructuredDescription;
  };
  skill_building_momentum: {
    summary: string;
    structured: StructuredDescription;
  };
  capability_profile: {
    summary: string;
    structured: StructuredDescription;
  };
  exposure_readiness: {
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

function validateEngineeringY2AIDescriptions(data: unknown): data is EngineeringY2AIDescriptions {
  if (!data || typeof data !== 'object') return false;
  const desc = data as any;
  return (
    desc.specialization_readiness &&
    desc.skill_building_momentum &&
    desc.capability_profile &&
    desc.exposure_readiness &&
    desc.primary_risk &&
    validateStructuredDescription(desc.specialization_readiness.structured) &&
    validateStructuredDescription(desc.skill_building_momentum.structured) &&
    validateStructuredDescription(desc.capability_profile.structured) &&
    validateStructuredDescription(desc.exposure_readiness.structured) &&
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
      logger.warn(`[EngineeringY2AI] JSON parse failed in ${logContext}`, { error: secondError, raw: raw.substring(0, 200) });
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
  context: EngineeringY2AIContext,
  category?: string,
  branch: 'CSE' | 'ME' | 'ECE' | 'EE' = 'CSE'
): Promise<T> {
  const aiGateway = new AIGateway();
  
  // Parallel execution: gpt-4o-mini + gemini-2.5-flash (race strategy)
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
    logger.warn('[EngineeringY2AI] Parallel execution failed, using fallback');
    return fallback;
  }

  // Parse and validate JSON with repair capability
  let parsed: any;
  try {
    const parseResult = safeParseEngineeringJson<Record<string, unknown>>(
      parallelResult.data,
      'EngineeringY2.generateEnhancedDescription'
    );
    if (parseResult.parsed === null) {
      throw new Error('Failed to parse JSON');
    }
    parsed = parseResult.parsed;
  } catch (parseError) {
    // Try repair using AI
    logger.warn('[EngineeringY2AI] JSON parse failed, attempting repair', { error: parseError });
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
      logger.warn('[EngineeringY2AI] JSON repair failed, using fallback', { error: repairResult.error });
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
          logger.warn('[EngineeringY2AI] Invalid structured description, using fallback');
        }
      }
    }
  }

  // Get market data from Perplexity (async, non-blocking)
  const location = context.profile?.city_name ? 
    (context.profile.city_name.toLowerCase().includes('mumbai') ? 'mumbai' :
     context.profile.city_name.toLowerCase().includes('delhi') ? 'delhi' :
     context.profile.city_name.toLowerCase().includes('bangalore') ? 'bangalore' : 'tier2') : undefined;
  
  const marketDataPromise = getEngineeringMarketData(location, 2, branch).catch(err => {
    logger.warn('[EngineeringY2AI] Perplexity market data failed', err);
    return null;
  });

  // Transform to big-brother/sister tone
  const transformed = transformToBigBrotherTone(
    structured,
    2,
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
function buildProfileContextString(profile?: EngineeringY2AIContext['profile']): string {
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
 * Build context string from EngineeringY2AIContext object for prompts
 */
function buildContextString(context: EngineeringY2AIContext, branch: 'CSE' | 'ME' | 'ECE' | 'EE'): string {
  const branchName = branch === 'CSE' ? 'Computer Science' : branch === 'ME' ? 'Mechanical' : branch === 'ECE' ? 'Electronics' : 'Electrical';
  
  return `Engineering Year 2 Student - ${branchName} Engineering

Specialization Profile:
- Specialization Readiness Band: ${context.specialization_profile.specialization_readiness_band}
- Skill Building Band: ${context.specialization_profile.skill_building_band}
- Exposure Readiness Band: ${context.specialization_profile.exposure_readiness_band}

Capability Patterns:
- Dominant Archetype: ${context.capability_patterns.dominant_archetype}
- Theoretical-Practical Balance: ${context.capability_patterns.theoretical_practical_balance}

Career Alignment:
- Top Clusters: ${context.career_alignment.top_clusters.map(c => c.cluster_id).join(', ')}
- Cluster Diversity: ${context.career_alignment.cluster_diversity}

Year Context:
- Emphasis: ${context.year_context.emphasis}
- Key Question: ${context.year_context.key_question}
- Confidence Score: ${(context.confidence_score * 100).toFixed(0)}%`;
}


export async function generateAllEngineeringY2AIDescriptions(
  analytics: EngineeringY2Analytics,
  signals: EngineeringY2Signals,
  branch: 'CSE' | 'ME' | 'ECE' | 'EE' = 'CSE',
  profile?: {
    full_name?: string;
    gender?: string;
    city_name?: string;
    city_state?: string;
    college_name?: string;
    institution_name?: string;
  }
): Promise<EngineeringY2AIDescriptions> {
  try {
    // Build enriched context with profile data
    const context = buildEngineeringY2AIContext(analytics, signals, branch, profile);
    const contextString = buildContextString(context, branch);
    const profileContext = buildProfileContextString(context.profile);

    const [specialization, skillBuilding, capability, exposure, risk] = await Promise.all([
      generateEnhancedDescription(
        `You are helping a second-year ${branch} Engineering student understand their specialization readiness in India.

STUDENT CONTEXT:${profileContext}
${contextString}

Generate a structured description of their specialization readiness. Focus on:
- What their specialization readiness means
- Who typically shows this pattern
- What it typically indicates about their specialization journey
- What they should be mindful of
- How specialization readiness can evolve

TONE: Encouraging exploration, practical, supportive.`,
        `Enrich with ${branch} Engineering specialization examples and strategies.`,
        getFallbackSpecializationReadiness(),
        context,
        'specialization',
        branch
      ),
      generateEnhancedDescription(
        `You are helping a second-year ${branch} Engineering student understand their skill building momentum in India.

STUDENT CONTEXT:${profileContext}
${contextString}

Generate a structured description of their skill building momentum. Focus on:
- What their momentum means
- Who typically shows this pattern
- What it typically indicates about their skill development
- What they should be mindful of
- How skill building can evolve

TONE: Encouraging growth, practical, supportive.`,
        `Enrich with ${branch} Engineering skill building strategies.`,
        getFallbackSkillBuilding(),
        context,
        'skill',
        branch
      ),
      generateEnhancedDescription(
        `You are helping a second-year ${branch} Engineering student understand their capability profile in India.

STUDENT CONTEXT:${profileContext}
${contextString}

Generate a structured description of their capability profile. Focus on:
- What their archetype means
- Who typically shows this pattern
- What it typically indicates about their strengths
- What they should be mindful of
- How capabilities can evolve

TONE: Practical and supportive.`,
        `Enrich with ${branch} Engineering capability examples.`,
        getFallbackCapabilityProfile(),
        context,
        'capability',
        branch
      ),
      generateEnhancedDescription(
        `You are helping a second-year ${branch} Engineering student understand their exposure readiness in India.

STUDENT CONTEXT:${profileContext}
${contextString}

Generate a structured description of their exposure readiness. Focus on:
- What their readiness means
- Who typically shows this pattern
- What it typically indicates about their readiness for internships/projects
- What they should be mindful of
- How exposure readiness can evolve

TONE: Encouraging exploration, practical.`,
        `Enrich with ${branch} Engineering exposure opportunities.`,
        getFallbackExposureReadiness(),
        context,
        'exposure',
        branch
      ),
      generateEnhancedDescription(
        `You are helping a second-year ${branch} Engineering student understand their primary risk in India.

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

    const descriptions: EngineeringY2AIDescriptions = {
      specialization_readiness: specialization,
      skill_building_momentum: skillBuilding,
      capability_profile: capability,
      exposure_readiness: exposure,
      primary_risk: risk,
    };

    // Validate before filtering
    if (!validateEngineeringY2AIDescriptions(descriptions)) {
      logger.warn('[EngineeringY2AI] Generated descriptions failed validation, using fallback structure');
      return getCompleteFallback();
    }

    // Apply post-processing filters
    const result = filterEngineeringY2AIDescriptions(descriptions, context);
    return result;
  } catch (error) {
    logger.error('[EngineeringY2AI] Error generating descriptions, using fallback', error);
    return getCompleteFallback();
  }
}

/**
 * Complete fallback function
 */
function getCompleteFallback(): EngineeringY2AIDescriptions {
  return {
    specialization_readiness: getFallbackSpecializationReadiness(),
    skill_building_momentum: getFallbackSkillBuilding(),
    capability_profile: getFallbackCapabilityProfile(),
    exposure_readiness: getFallbackExposureReadiness(),
    primary_risk: getFallbackPrimaryRisk(),
  };
}

function getFallbackSpecializationReadiness(): EngineeringY2AIDescriptions['specialization_readiness'] {
  return {
    summary: 'Your specialization journey is developing. This is normal in Year 2.',
    structured: {
      what_this_means: ['You are exploring different specialization areas', 'This is a time for discovery'],
      who_typically_shows_this: ['Second-year engineering students', 'Those exploring their interests'],
      what_it_typically_indicates: ['Normal exploration phase', 'Healthy curiosity'],
      what_to_be_mindful_of: ['Take time to explore', 'No need to commit yet'],
      how_it_can_evolve: ['Interests become clearer with experience', 'Specialization emerges naturally'],
    },
  };
}

function getFallbackSkillBuilding(): EngineeringY2AIDescriptions['skill_building_momentum'] {
  return {
    summary: 'Your skill building is progressing. Continue building consistently.',
    structured: {
      what_this_means: ['You are developing technical and practical skills', 'Skill building is a gradual process'],
      who_typically_shows_this: ['Second-year students building skills', 'Those focused on growth'],
      what_it_typically_indicates: ['Normal skill development', 'Progress is happening'],
      what_to_be_mindful_of: ['Consistency matters', 'Focus on depth over breadth'],
      how_it_can_evolve: ['Skills strengthen with practice', 'Momentum builds over time'],
    },
  };
}

function getFallbackCapabilityProfile(): EngineeringY2AIDescriptions['capability_profile'] {
  return {
    summary: 'Your capability profile is forming. Each archetype has strengths.',
    structured: {
      what_this_means: ['You have a dominant capability pattern', 'This reflects your natural strengths'],
      who_typically_shows_this: ['Second-year students', 'Those developing their approach'],
      what_it_typically_indicates: ['Natural strengths emerging', 'Capability patterns forming'],
      what_to_be_mindful_of: ['Leverage your strengths', 'Develop complementary skills'],
      how_it_can_evolve: ['Capabilities deepen with experience', 'Balance improves over time'],
    },
  };
}

function getFallbackExposureReadiness(): EngineeringY2AIDescriptions['exposure_readiness'] {
  return {
    summary: 'Your exposure readiness is developing. Internships and projects are great learning opportunities.',
    structured: {
      what_this_means: ['You are preparing for real-world exposure', 'Readiness develops gradually'],
      who_typically_shows_this: ['Second-year students preparing for internships', 'Those seeking experience'],
      what_it_typically_indicates: ['Normal preparation phase', 'Growth mindset'],
      what_to_be_mindful_of: ['Start with small projects', 'Build portfolio gradually'],
      how_it_can_evolve: ['Readiness improves with practice', 'Confidence grows with experience'],
    },
  };
}

function getFallbackPrimaryRisk(): EngineeringY2AIDescriptions['primary_risk'] {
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
 * Filter Year 2 descriptions to remove urgency and premature decision language
 */
function filterStructuredDescription(description: StructuredDescription, context: EngineeringY2AIContext): StructuredDescription {
  const filtered = { ...description };

  // Remove urgency language for Year 2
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

  // Year 2 specific: Remove premature decision language (exploration-focused)
  const decisionKeywords = ['you must decide', 'you need to choose', 'you should pick', 'make a decision', 'commit now'];
  filtered.what_this_means = filtered.what_this_means.map(item => {
    let cleaned = item;
    decisionKeywords.forEach(keyword => {
      cleaned = cleaned.replace(new RegExp(keyword, 'gi'), '');
    });
    return cleaned.trim();
  }).filter(item => item.length > 0);

  return filtered;
}

export function filterEngineeringY2AIDescriptions(
  descriptions: EngineeringY2AIDescriptions,
  context: EngineeringY2AIContext
): EngineeringY2AIDescriptions {
  return {
    specialization_readiness: {
      summary: descriptions.specialization_readiness.summary,
      structured: filterStructuredDescription(descriptions.specialization_readiness.structured, context),
    },
    skill_building_momentum: {
      summary: descriptions.skill_building_momentum.summary,
      structured: filterStructuredDescription(descriptions.skill_building_momentum.structured, context),
    },
    capability_profile: {
      summary: descriptions.capability_profile.summary,
      structured: filterStructuredDescription(descriptions.capability_profile.structured, context),
    },
    exposure_readiness: {
      summary: descriptions.exposure_readiness.summary,
      structured: filterStructuredDescription(descriptions.exposure_readiness.structured, context),
    },
    primary_risk: {
      summary: descriptions.primary_risk.summary,
      structured: filterStructuredDescription(descriptions.primary_risk.structured, context),
    },
  };
}
