/**
 * JOURNALISM & MASS COMMUNICATION YEAR-3 AI LANGUAGE LAYER
 * 
 * Generates AI-powered descriptions for JMC Year-3 analytics.
 * Focus: Media work style, portfolio readiness, access reality, location leverage,
 * technology readiness, career clusters, and stimulation paths.
 * 
 * Uses multi-model ensemble pattern (OpenAI + Gemini) for enhanced descriptions.
 */

import { AIGateway } from '../orchestration/aiGateway';
import { JMCY3Analytics } from '../analytics/jmc-y3-analytics';
import { buildJMCY3AIContext, JMCY3AIContext } from './jmcAIContextBuilder';
import { StructuredDescription } from './commerceY2AILanguageLayer';
import { executeEnsemblePattern, validateAndNormalizeGeminiOutput } from './multiModelSynthesis';
import { JMCStimulationPath } from '../data/jmc-content';
import { selectAIModel, AITaskType } from './aiModelRouter';
import { logger } from '../utils/logger';

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface JMCY3AIDescriptions {
  // Primary Analytics Descriptions
  workStyle: {
    summary: string;
    structured: StructuredDescription;
  };
  creativeRhythm: {
    summary: string;
    structured: StructuredDescription;
  };
  pressureTolerance: {
    summary: string;
    structured: StructuredDescription;
  };
  structureNeeds: {
    summary: string;
    structured: StructuredDescription;
  };
  financialReality: {
    summary: string;
    structured: StructuredDescription;
  };
  
  // Enhanced Analytics Descriptions
  portfolioReadiness: {
    summary: string;
    structured: StructuredDescription;
  };
  accessReality: {
    summary: string;
    structured: StructuredDescription;
  };
  locationLeverage: {
    summary: string;
    structured: StructuredDescription;
  };
  technologyReadiness: {
    summary: string;
    structured: StructuredDescription;
  };
  
  // Career Clusters
  careerClusters: Array<{
    cluster_id: string;
    name: string;
    summary: string;
    structured: StructuredDescription;
  }>;
  
  // Stimulation Paths
  stimulationPaths: Array<{
    path_id: string;
    name: string;
    summary: string;
    structured: StructuredDescription;
  }>;
  
  // Resource Searches
  resourceSearches: Array<{
    query: string;
    description: string;
  }>;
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

// =====================================================
// AI GENERATION FUNCTIONS
// =====================================================

/**
 * Generate work style description
 */
async function generateWorkStyleDescription(
  analytics: JMCY3Analytics,
  context: JMCY3AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  const prompt = `You are an expert career advisor for Journalism & Mass Communication Year-3 students in India. Generate a structured description for media work style.

STUDENT CONTEXT:
- Work style: ${analytics.work_style}
- Communication strength: ${context.work_style}
- Field vs desk orientation: ${Math.round(analytics.indices.field_desk_orientation * 100)}%
- Top niches: ${context.top_niches.join(', ')}

CRITICAL RULES:
- Be realistic about media career demands
- No romanticization of journalism
- Explain what this work style means in practical terms
- Acknowledge both strengths and areas to develop
- Use neutral, factual language
- No "guaranteed" or "definitely" language

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of their media work style",
  "structured": {
    "what_this_means": ["3-4 bullet points explaining what this work style means"],
    "who_typically_shows_this": ["2-3 bullet points describing typical patterns"],
    "what_it_typically_indicates": ["2-3 bullet points about what this suggests"],
    "what_to_be_mindful_of": ["2-3 bullet points about challenges or considerations"],
    "how_it_can_evolve": ["2-3 bullet points about how to leverage this style"]
  }
}

Tone: Realistic, honest, encouraging. India-specific context.`;

  const gateway = new AIGateway();
  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for media work style in JMC Year-3
- Consider regional variations in media work patterns
- Include broader perspective on work style in Indian context`;

  return executeEnsemblePattern<{ summary: string; structured: StructuredDescription }>(
    async () => {
      const openaiModel = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION); // Use gpt-5.2 (mapped to gpt-4o)
      return await gateway.callAI({ role: 'explanation', prompt, provider: 'openai', model: openaiModel.model } as any);
    },
    async () => {
      const geminiModel = selectAIModel(AITaskType.DASHBOARD_EXPLANATION); // Use gemini-2.5-flash-lite
      return await gateway.callAI({ role: 'explanation', prompt: geminiPrompt, provider: 'gemini', model: geminiModel.model } as any);
    },
    (content: string) => {
      const parsed = JSON.parse(content);
      if (!parsed.summary || !validateStructuredDescription(parsed.structured)) {
        throw new Error('Invalid response structure');
      }
      const normalized = validateAndNormalizeGeminiOutput(parsed.structured);
      return {
        summary: parsed.summary || 'Your work style aligns with certain media paths more than others.',
        structured: normalized || parsed.structured,
      };
    },
    { mergeEnrichment: true, useGeminiFallback: true }
  );
}

/**
 * Generate portfolio readiness description
 */
async function generatePortfolioReadinessDescription(
  analytics: JMCY3Analytics,
  context: JMCY3AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  const portfolio = analytics.portfolio_readiness;
  
  const prompt = `You are an expert career advisor for Journalism & Mass Communication Year-3 students in India. Generate a structured description for portfolio readiness.

STUDENT CONTEXT:
- Portfolio readiness band: ${portfolio.band}
- Score: ${portfolio.score}/100
- Evidence: ${portfolio.evidence.join(', ') || 'None yet'}
- Gaps: ${portfolio.gaps.join(', ') || 'Not identified'}
- Priority actions: ${portfolio.priority_actions.join(', ') || 'Not specified'}
- Top niches: ${context.top_niches.join(', ')}

CRITICAL RULES:
- Media careers are portfolio-dependent, not degree-dependent
- Be honest about gaps without discouraging
- Provide actionable guidance
- No promises about outcomes
- Explain why portfolio matters in Indian media context

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of portfolio readiness",
  "structured": {
    "what_this_means": ["3-4 bullet points explaining portfolio readiness"],
    "who_typically_shows_this": ["2-3 bullet points describing typical patterns"],
    "what_it_typically_indicates": ["2-3 bullet points about what this suggests"],
    "what_to_be_mindful_of": ["2-3 bullet points about portfolio gaps and challenges"],
    "how_it_can_evolve": ["2-3 bullet points about building portfolio"]
  }
}

Tone: Realistic, actionable, encouraging.`;

  const gateway = new AIGateway();
  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for portfolio readiness in JMC Year-3
- Consider regional variations in portfolio development patterns
- Include broader perspective on portfolio readiness in Indian context`;

  const fallbackSummary = `Your portfolio is ${portfolio.band === 'ready' ? 'well-developed' : portfolio.band === 'building' ? 'in progress' : 'needs focus'}.`;

  return executeEnsemblePattern<{ summary: string; structured: StructuredDescription }>(
    async () => {
      const openaiModel = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION); // Use gpt-5.2 (mapped to gpt-4o)
      return await gateway.callAI({ role: 'explanation', prompt, provider: 'openai', model: openaiModel.model } as any);
    },
    async () => {
      const geminiModel = selectAIModel(AITaskType.DASHBOARD_EXPLANATION); // Use gemini-2.5-flash-lite
      return await gateway.callAI({ role: 'explanation', prompt: geminiPrompt, provider: 'gemini', model: geminiModel.model } as any);
    },
    (content: string) => {
      const parsed = JSON.parse(content);
      if (!parsed.summary || !validateStructuredDescription(parsed.structured)) {
        throw new Error('Invalid response structure');
      }
      const normalized = validateAndNormalizeGeminiOutput(parsed.structured);
      return {
        summary: parsed.summary || fallbackSummary,
        structured: normalized || parsed.structured,
      };
    },
    { mergeEnrichment: true, useGeminiFallback: true }
  );
}

/**
 * Generate access reality description
 */
async function generateAccessRealityDescription(
  analytics: JMCY3Analytics,
  context: JMCY3AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  const access = analytics.access_reality;
  
  const prompt = `You are an expert career advisor for Journalism & Mass Communication Year-3 students in India. Generate a structured description for access reality.

STUDENT CONTEXT:
- Network density: ${access.network_density}
- Campus leverage: ${access.campus_leverage}
- Self-initiative dependency: ${access.self_initiative_dependency}
- Industry exposure: ${access.industry_exposure}
- Mentor access: ${access.mentor_access}

CRITICAL RULES:
- Media careers are relationship-driven
- Campus leverage matters less than self-initiated networking
- Be honest about access patterns without discouraging
- Explain how to build access if it's low
- No promises about outcomes

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of access reality",
  "structured": {
    "what_this_means": ["3-4 bullet points explaining access reality"],
    "who_typically_shows_this": ["2-3 bullet points describing typical patterns"],
    "what_it_typically_indicates": ["2-3 bullet points about what this suggests"],
    "what_to_be_mindful_of": ["2-3 bullet points about access challenges"],
    "how_it_can_evolve": ["2-3 bullet points about building access"]
  }
}

Tone: Realistic, honest, actionable.`;

  const gateway = new AIGateway();
  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for access reality in JMC Year-3
- Consider regional variations in networking patterns
- Include broader perspective on access reality in Indian context`;

  const fallbackSummary = `Your access pattern is ${access.self_initiative_dependency === 'high' ? 'self-initiated' : 'moderate'}.`;

  return executeEnsemblePattern<{ summary: string; structured: StructuredDescription }>(
    async () => {
      const openaiModel = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION); // Use gpt-5.2 (mapped to gpt-4o)
      return await gateway.callAI({ role: 'explanation', prompt, provider: 'openai', model: openaiModel.model } as any);
    },
    async () => {
      const geminiModel = selectAIModel(AITaskType.DASHBOARD_EXPLANATION); // Use gemini-2.5-flash-lite
      return await gateway.callAI({ role: 'explanation', prompt: geminiPrompt, provider: 'gemini', model: geminiModel.model } as any);
    },
    (content: string) => {
      const parsed = JSON.parse(content);
      if (!parsed.summary || !validateStructuredDescription(parsed.structured)) {
        throw new Error('Invalid response structure');
      }
      const normalized = validateAndNormalizeGeminiOutput(parsed.structured);
      return {
        summary: parsed.summary || fallbackSummary,
        structured: normalized || parsed.structured,
      };
    },
    { mergeEnrichment: true, useGeminiFallback: true }
  );
}

/**
 * Generate location leverage description
 */
async function generateLocationLeverageDescription(
  analytics: JMCY3Analytics,
  context: JMCY3AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  const location = analytics.location_leverage;
  
  const prompt = `You are an expert career advisor for Journalism & Mass Communication Year-3 students in India. Generate a structured description for location leverage.

STUDENT CONTEXT:
- Metro necessity: ${location.metro_necessity}
- Flexibility level: ${location.flexibility_level}
- Recommended cities: ${location.recommended_cities.join(', ')}
- Constraint impact: ${location.constraint_impact}
- Reasoning: ${location.reasoning}

CRITICAL RULES:
- Media opportunities are metro-centric in India
- Location flexibility affects career options
- Be honest about constraints without discouraging
- Explain remote/regional options if applicable
- No promises about outcomes

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of location leverage",
  "structured": {
    "what_this_means": ["3-4 bullet points explaining location leverage"],
    "who_typically_shows_this": ["2-3 bullet points describing typical patterns"],
    "what_it_typically_indicates": ["2-3 bullet points about what this suggests"],
    "what_to_be_mindful_of": ["2-3 bullet points about location constraints"],
    "how_it_can_evolve": ["2-3 bullet points about location strategy"]
  }
}

Tone: Realistic, honest, actionable.`;

  const gateway = new AIGateway();
  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for location leverage in JMC Year-3
- Consider regional variations in location patterns
- Include broader perspective on location leverage in Indian context`;

  return executeEnsemblePattern<{ summary: string; structured: StructuredDescription }>(
    async () => {
      const openaiModel = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION); // Use gpt-5.2 (mapped to gpt-4o)
      return await gateway.callAI({ role: 'explanation', prompt, provider: 'openai', model: openaiModel.model } as any);
    },
    async () => {
      const geminiModel = selectAIModel(AITaskType.DASHBOARD_EXPLANATION); // Use gemini-2.5-flash-lite
      return await gateway.callAI({ role: 'explanation', prompt: geminiPrompt, provider: 'gemini', model: geminiModel.model } as any);
    },
    (content: string) => {
      const parsed = JSON.parse(content);
      if (!parsed.summary || !validateStructuredDescription(parsed.structured)) {
        throw new Error('Invalid response structure');
      }
      const normalized = validateAndNormalizeGeminiOutput(parsed.structured);
      return {
        summary: parsed.summary || location.reasoning,
        structured: normalized || parsed.structured,
      };
    },
    { mergeEnrichment: true, useGeminiFallback: true }
  );
}

/**
 * Generate technology readiness description
 */
async function generateTechnologyReadinessDescription(
  analytics: JMCY3Analytics,
  context: JMCY3AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  const tech = analytics.technology_readiness;
  
  const prompt = `You are an expert career advisor for Journalism & Mass Communication Year-3 students in India. Generate a structured description for technology readiness.

STUDENT CONTEXT:
- Comfort level: ${tech.comfort_level}
- Digital tools familiarity: ${tech.digital_tools_familiarity}
- Learning curve estimate: ${tech.learning_curve_estimate}
- Recommended focus: ${tech.recommended_focus.join(', ')}

CRITICAL RULES:
- Digital media requires tech skills
- Comfort level affects path selection
- Be honest about learning curve without discouraging
- Provide actionable guidance
- No promises about outcomes

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of technology readiness",
  "structured": {
    "what_this_means": ["3-4 bullet points explaining technology readiness"],
    "who_typically_shows_this": ["2-3 bullet points describing typical patterns"],
    "what_it_typically_indicates": ["2-3 bullet points about what this suggests"],
    "what_to_be_mindful_of": ["2-3 bullet points about tech learning challenges"],
    "how_it_can_evolve": ["2-3 bullet points about building tech skills"]
  }
}

Tone: Realistic, actionable, encouraging.`;

  const gateway = new AIGateway();
  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for technology readiness in JMC Year-3
- Consider regional variations in tech adoption patterns
- Include broader perspective on technology readiness in Indian context`;

  const fallbackSummary = `Your technology readiness is ${tech.comfort_level} with ${tech.digital_tools_familiarity} familiarity.`;

  return executeEnsemblePattern<{ summary: string; structured: StructuredDescription }>(
    async () => {
      const openaiModel = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION); // Use gpt-5.2 (mapped to gpt-4o)
      return await gateway.callAI({ role: 'explanation', prompt, provider: 'openai', model: openaiModel.model } as any);
    },
    async () => {
      const geminiModel = selectAIModel(AITaskType.DASHBOARD_EXPLANATION); // Use gemini-2.5-flash-lite
      return await gateway.callAI({ role: 'explanation', prompt: geminiPrompt, provider: 'gemini', model: geminiModel.model } as any);
    },
    (content: string) => {
      const parsed = JSON.parse(content);
      if (!parsed.summary || !validateStructuredDescription(parsed.structured)) {
        throw new Error('Invalid response structure');
      }
      const normalized = validateAndNormalizeGeminiOutput(parsed.structured);
      return {
        summary: parsed.summary || fallbackSummary,
        structured: normalized || parsed.structured,
      };
    },
    { mergeEnrichment: true, useGeminiFallback: true }
  );
}

/**
 * Generate career cluster descriptions
 */
async function generateCareerClusterDescriptions(
  analytics: JMCY3Analytics,
  context: JMCY3AIContext
): Promise<Array<{ cluster_id: string; name: string; summary: string; structured: StructuredDescription }>> {
  const clusters = analytics.career_clusters.slice(0, 3); // Top 3
  
  const descriptions = await Promise.all(
    clusters.map(async (cluster) => {
      const prompt = `You are an expert career advisor for Journalism & Mass Communication Year-3 students in India. Generate a structured description for a career cluster.

STUDENT CONTEXT:
- Cluster: ${cluster.name}
- Fit score: ${Math.round(cluster.fit_score * 100)}%
- Access friction: ${cluster.access_friction}
- Top niches: ${context.top_niches.join(', ')}
- Portfolio readiness: ${analytics.portfolio_readiness.band}
- Access reality: ${analytics.access_reality.network_density} network density

CRITICAL RULES:
- Be realistic about access friction
- Focus on fit, not promises
- No "guaranteed" or "definitely" language
- Explain why this cluster fits
- Acknowledge friction honestly but without discouragement
- India-specific context

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of why this cluster fits",
  "structured": {
    "what_this_means": ["3-4 bullet points explaining what this cluster alignment means"],
    "who_typically_shows_this": ["2-3 bullet points describing typical student patterns"],
    "what_it_typically_indicates": ["2-3 bullet points about what this suggests"],
    "what_to_be_mindful_of": ["2-3 bullet points about access friction and challenges"],
    "how_it_can_evolve": ["2-3 bullet points about how to pursue this path"]
  }
}

Tone: Realistic, honest, encouraging.`;

      const gateway = new AIGateway();
      const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for ${cluster.name} career cluster in JMC Year-3
- Consider regional variations in career path patterns
- Include broader perspective on this cluster in Indian context`;

      const fallbackSummary = `${cluster.name} aligns with your profile`;

      const result = await executeEnsemblePattern<{ summary: string; structured: StructuredDescription }>(
        async () => {
          const openaiModel = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION); // Use gpt-5.2 (mapped to gpt-4o)
          return await gateway.callAI({ role: 'explanation', prompt, provider: 'openai', model: openaiModel.model } as any);
        },
        async () => {
          const geminiModel = selectAIModel(AITaskType.DASHBOARD_EXPLANATION); // Use gemini-2.5-flash-lite
          return await gateway.callAI({ role: 'explanation', prompt: geminiPrompt, provider: 'gemini', model: geminiModel.model } as any);
        },
        (content: string) => {
          const parsed = JSON.parse(content);
          if (!parsed.summary || !validateStructuredDescription(parsed.structured)) {
            throw new Error('Invalid response structure');
          }
          const normalized = validateAndNormalizeGeminiOutput(parsed.structured);
          return {
            summary: parsed.summary || fallbackSummary,
            structured: normalized || parsed.structured,
          };
        },
        { mergeEnrichment: true, useGeminiFallback: true }
      );

      return {
        cluster_id: cluster.cluster_id,
        name: cluster.name,
        summary: result.summary,
        structured: result.structured,
      };
    })
  );
  
  return descriptions;
}

/**
 * Generate stimulation path descriptions
 */
async function generateStimulationPathDescriptions(
  analytics: JMCY3Analytics,
  context: JMCY3AIContext,
  paths: JMCStimulationPath[]
): Promise<Array<{ path_id: string; name: string; summary: string; structured: StructuredDescription }>> {
  const descriptions = await Promise.all(
    paths.map(async (path) => {
      const prompt = `You are an expert career advisor for Journalism & Mass Communication Year-3 students in India. Generate a structured description for a stimulation path.

STUDENT CONTEXT:
- Path: ${path.name}
- Description: ${path.description}
- Work style: ${analytics.work_style}
- Portfolio readiness: ${analytics.portfolio_readiness.band}
- Financial reality: ${analytics.financial_reality}
- Top niches: ${context.top_niches.join(', ')}

PATH SLIDES:
- Early Phase: ${path.slides.slide1}
- Mid Phase: ${path.slides.slide2}
- Longer View: ${path.slides.slide3}

CRITICAL RULES:
- These are journey previews, not predictions
- Describe how paths usually unfold
- No "you will" language - use "often", "typically", "tends to"
- Be realistic about challenges
- No promises about outcomes
- India-specific context

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of this path",
  "structured": {
    "what_this_means": ["3-4 bullet points explaining what this path means"],
    "who_typically_shows_this": ["2-3 bullet points describing who this path suits"],
    "what_it_typically_indicates": ["2-3 bullet points about what this suggests"],
    "what_to_be_mindful_of": ["2-3 bullet points about challenges"],
    "how_it_can_evolve": ["2-3 bullet points about how this path typically unfolds"]
  }
}

Tone: Realistic, pattern-based, not predictive.`;

      const gateway = new AIGateway();
      const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for ${path.name} stimulation path in JMC Year-3
- Consider regional variations in path patterns
- Include broader perspective on this path in Indian context`;

      const result = await executeEnsemblePattern<{ summary: string; structured: StructuredDescription }>(
        async () => {
          const openaiModel = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION); // Use gpt-5.2 (mapped to gpt-4o)
          return await gateway.callAI({ role: 'explanation', prompt, provider: 'openai', model: openaiModel.model } as any);
        },
        async () => {
          const geminiModel = selectAIModel(AITaskType.DASHBOARD_EXPLANATION); // Use gemini-2.5-flash-lite
          return await gateway.callAI({ role: 'explanation', prompt: geminiPrompt, provider: 'gemini', model: geminiModel.model } as any);
        },
        (content: string) => {
          const parsed = JSON.parse(content);
          if (!parsed.summary || !validateStructuredDescription(parsed.structured)) {
            throw new Error('Invalid response structure');
          }
          const normalized = validateAndNormalizeGeminiOutput(parsed.structured);
          return {
            summary: parsed.summary || path.description,
            structured: normalized || parsed.structured,
          };
        },
        { mergeEnrichment: true, useGeminiFallback: true }
      );

      return {
        path_id: path.path_id,
        name: path.name,
        summary: result.summary,
        structured: result.structured,
      };
    })
  );
  
  return descriptions;
}

/**
 * Generate resource searches
 */
function generateResourceSearches(
  analytics: JMCY3Analytics,
  context: JMCY3AIContext
): Array<{ query: string; description: string }> {
  const searches: Array<{ query: string; description: string }> = [];
  
  // Portfolio building resources
  if (analytics.portfolio_readiness.band !== 'ready') {
    searches.push({
      query: `How to build portfolio for ${context.top_niches[0] || 'media'} journalism in India`,
      description: 'Portfolio building guidance for your niche',
    });
  }
  
  // Technology learning resources
  if (analytics.technology_readiness.comfort_level === 'low') {
    searches.push({
      query: `Learn ${analytics.technology_readiness.recommended_focus[0] || 'digital media'} tools for journalism`,
      description: 'Technology skill development resources',
    });
  }
  
  // Location-specific opportunities
  if (analytics.location_leverage.metro_necessity === 'critical') {
    searches.push({
      query: `Media job opportunities in ${analytics.location_leverage.recommended_cities[0] || 'metro cities'} India`,
      description: 'Location-specific career opportunities',
    });
  }
  
  // Career cluster resources
  if (analytics.career_clusters.length > 0) {
    const topCluster = analytics.career_clusters[0];
    searches.push({
      query: `${topCluster.name} career path in Indian media industry`,
      description: 'Career path information for your top cluster',
    });
  }
  
  return searches;
}

/**
 * Main function to generate all JMC Year 3 AI descriptions
 */
export async function generateJMCY3AIDescriptions(
  analytics: JMCY3Analytics,
  context: JMCY3AIContext,
  stimulationPaths: JMCStimulationPath[]
): Promise<JMCY3AIDescriptions> {
  console.log('[JMCY3AI] Generating AI descriptions...');
  
  try {
    // Generate primary analytics descriptions
    const workStyle = await generateWorkStyleDescription(analytics, context);
    
    // Generate creative rhythm (similar pattern to work style)
    const creativeRhythmPrompt = `You are an expert career advisor for Journalism & Mass Communication Year-3 students in India. Generate a structured description for creative rhythm.

STUDENT CONTEXT:
- Creative rhythm: ${analytics.creative_rhythm}
- Output sustainability: ${Math.round(analytics.indices.creative_sustainability * 100)}%
- Top niches: ${context.top_niches.join(', ')}

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of creative rhythm",
  "structured": {
    "what_this_means": ["3-4 bullet points"],
    "who_typically_shows_this": ["2-3 bullet points"],
    "what_it_typically_indicates": ["2-3 bullet points"],
    "what_to_be_mindful_of": ["2-3 bullet points"],
    "how_it_can_evolve": ["2-3 bullet points"]
  }
}`;
    
    const gateway = new AIGateway();
    const creativeRhythmGeminiPrompt = `${creativeRhythmPrompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for creative rhythm in JMC Year-3
- Consider regional variations in creative patterns
- Include broader perspective on creative rhythm in Indian context`;

    const creativeRhythm = await executeEnsemblePattern<{ summary: string; structured: StructuredDescription }>(
      async () => {
        const openaiModel = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION); // Use gpt-5.2 (mapped to gpt-4o)
        return await gateway.callAI({ role: 'explanation', prompt: creativeRhythmPrompt, provider: 'openai', model: openaiModel.model } as any);
      },
      async () => {
        const geminiModel = selectAIModel(AITaskType.DASHBOARD_EXPLANATION); // Use gemini-2.5-flash-lite
        return await gateway.callAI({ role: 'explanation', prompt: creativeRhythmGeminiPrompt, provider: 'gemini', model: geminiModel.model } as any);
      },
      (content: string) => {
        const parsed = JSON.parse(content);
        if (!parsed.summary || !validateStructuredDescription(parsed.structured)) {
          throw new Error('Invalid response structure');
        }
        const normalized = validateAndNormalizeGeminiOutput(parsed.structured);
        return {
          summary: parsed.summary || analytics.creative_rhythm,
          structured: normalized || parsed.structured,
        };
      },
      { mergeEnrichment: true, useGeminiFallback: true }
    );
    
    // Generate other descriptions in parallel
    const [
      pressureTolerance,
      structureNeeds,
      financialReality,
      portfolioReadiness,
      accessReality,
      locationLeverage,
      technologyReadiness,
      careerClusters,
      stimulationPathDescriptions,
    ] = await Promise.all([
      (async () => {
        const prompt = `You are an expert career advisor for Journalism & Mass Communication Year-3 students in India. Generate a structured description for pressure tolerance.

STUDENT CONTEXT:
- Pressure tolerance: ${analytics.pressure_tolerance}

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of pressure tolerance",
  "structured": {
    "what_this_means": ["3-4 bullet points"],
    "who_typically_shows_this": ["2-3 bullet points"],
    "what_it_typically_indicates": ["2-3 bullet points"],
    "what_to_be_mindful_of": ["2-3 bullet points"],
    "how_it_can_evolve": ["2-3 bullet points"]
  }
}`;
        const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for pressure tolerance in JMC Year-3`;
        return executeEnsemblePattern<{ summary: string; structured: StructuredDescription }>(
          async () => {
            const openaiModel = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION); // Use gpt-5.2 (mapped to gpt-4o)
            return await gateway.callAI({ role: 'explanation', prompt, provider: 'openai', model: openaiModel.model } as any);
          },
          async () => {
            const geminiModel = selectAIModel(AITaskType.DASHBOARD_EXPLANATION); // Use gemini-2.5-flash-lite
            return await gateway.callAI({ role: 'explanation', prompt: geminiPrompt, provider: 'gemini', model: geminiModel.model } as any);
          },
          (content: string) => {
            const parsed = JSON.parse(content);
            if (!parsed.summary || !validateStructuredDescription(parsed.structured)) {
              throw new Error('Invalid response structure');
            }
            const normalized = validateAndNormalizeGeminiOutput(parsed.structured);
            return {
              summary: parsed.summary || analytics.pressure_tolerance,
              structured: normalized || parsed.structured,
            };
          },
          { mergeEnrichment: true, useGeminiFallback: true }
        );
      })(),
      (async () => {
        const prompt = `You are an expert career advisor for Journalism & Mass Communication Year-3 students in India. Generate a structured description for structure needs.

STUDENT CONTEXT:
- Structure needs: ${analytics.structure_needs}

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of structure needs",
  "structured": {
    "what_this_means": ["3-4 bullet points"],
    "who_typically_shows_this": ["2-3 bullet points"],
    "what_it_typically_indicates": ["2-3 bullet points"],
    "what_to_be_mindful_of": ["2-3 bullet points"],
    "how_it_can_evolve": ["2-3 bullet points"]
  }
}`;
        const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for structure needs in JMC Year-3`;
        return executeEnsemblePattern<{ summary: string; structured: StructuredDescription }>(
          async () => {
            const openaiModel = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION); // Use gpt-5.2 (mapped to gpt-4o)
            return await gateway.callAI({ role: 'explanation', prompt, provider: 'openai', model: openaiModel.model } as any);
          },
          async () => {
            const geminiModel = selectAIModel(AITaskType.DASHBOARD_EXPLANATION); // Use gemini-2.5-flash-lite
            return await gateway.callAI({ role: 'explanation', prompt: geminiPrompt, provider: 'gemini', model: geminiModel.model } as any);
          },
          (content: string) => {
            const parsed = JSON.parse(content);
            if (!parsed.summary || !validateStructuredDescription(parsed.structured)) {
              throw new Error('Invalid response structure');
            }
            const normalized = validateAndNormalizeGeminiOutput(parsed.structured);
            return {
              summary: parsed.summary || analytics.structure_needs,
              structured: normalized || parsed.structured,
            };
          },
          { mergeEnrichment: true, useGeminiFallback: true }
        );
      })(),
      (async () => {
        const prompt = `You are an expert career advisor for Journalism & Mass Communication Year-3 students in India. Generate a structured description for financial reality.

STUDENT CONTEXT:
- Financial reality: ${analytics.financial_reality}

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of financial reality",
  "structured": {
    "what_this_means": ["3-4 bullet points"],
    "who_typically_shows_this": ["2-3 bullet points"],
    "what_it_typically_indicates": ["2-3 bullet points"],
    "what_to_be_mindful_of": ["2-3 bullet points"],
    "how_it_can_evolve": ["2-3 bullet points"]
  }
}`;
        const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for financial reality in JMC Year-3`;
        return executeEnsemblePattern<{ summary: string; structured: StructuredDescription }>(
          async () => {
            const openaiModel = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION); // Use gpt-5.2 (mapped to gpt-4o)
            return await gateway.callAI({ role: 'explanation', prompt, provider: 'openai', model: openaiModel.model } as any);
          },
          async () => {
            const geminiModel = selectAIModel(AITaskType.DASHBOARD_EXPLANATION); // Use gemini-2.5-flash-lite
            return await gateway.callAI({ role: 'explanation', prompt: geminiPrompt, provider: 'gemini', model: geminiModel.model } as any);
          },
          (content: string) => {
            const parsed = JSON.parse(content);
            if (!parsed.summary || !validateStructuredDescription(parsed.structured)) {
              throw new Error('Invalid response structure');
            }
            const normalized = validateAndNormalizeGeminiOutput(parsed.structured);
            return {
              summary: parsed.summary || analytics.financial_reality,
              structured: normalized || parsed.structured,
            };
          },
          { mergeEnrichment: true, useGeminiFallback: true }
        );
      })(),
      generatePortfolioReadinessDescription(analytics, context),
      generateAccessRealityDescription(analytics, context),
      generateLocationLeverageDescription(analytics, context),
      generateTechnologyReadinessDescription(analytics, context),
      generateCareerClusterDescriptions(analytics, context),
      generateStimulationPathDescriptions(analytics, context, stimulationPaths),
    ]);
    
    // Generate resource searches
    const resourceSearches = generateResourceSearches(analytics, context);
    
    return {
      workStyle,
      creativeRhythm,
      pressureTolerance,
      structureNeeds,
      financialReality,
      portfolioReadiness,
      accessReality,
      locationLeverage,
      technologyReadiness,
      careerClusters,
      stimulationPaths: stimulationPathDescriptions,
      resourceSearches,
    };
  } catch (error) {
    logger.error('[JMCY3AI] Error generating descriptions', error as Error);
    throw error;
  }
}

