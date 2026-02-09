/**
 * JOURNALISM & MASS COMMUNICATION YEAR-2 AI LANGUAGE LAYER
 * 
 * Generates AI-powered descriptions for JMC Year-2 analytics.
 * Focus: Media work style discovery, creative patterns, resilience building,
 * portfolio development, industry exposure, path exploration, and career clusters.
 * 
 * Uses multi-model ensemble pattern (OpenAI + Gemini) for enhanced descriptions.
 * 
 * Year 2 Framing: Exploratory, permission-giving, building-focused (not decision-focused)
 */

import { AIGateway } from '../orchestration/aiGateway';
import { JMCY2Analytics } from '../analytics/jmc-y2-analytics';
import { buildJMCY2AIContext, JMCY2AIContext } from './jmcAIContextBuilder';
import { StructuredDescription } from './commerceY2AILanguageLayer';
import { executeEnsemblePattern, validateAndNormalizeGeminiOutput } from './multiModelSynthesis';
import { JMCY2StimulationPath } from '../data/jmc-content';
import { selectAIModel, AITaskType } from './aiModelRouter';

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface JMCY2AIDescriptions {
  // Primary Analytics Descriptions (6 Cards - Year 2 Discovery Focus)
  workStyleDiscovery: {
    summary: string;
    structured: StructuredDescription;
  };
  creativeEnergyPatterns: {
    summary: string;
    structured: StructuredDescription;
  };
  resilienceBuildingJourney: {
    summary: string;
    structured: StructuredDescription;
  };
  structureDirectionNeeds: {
    summary: string;
    structured: StructuredDescription;
  };
  interestValueAlignment: {
    summary: string;
    structured: StructuredDescription;
  };
  skillBuildingReadiness: {
    summary: string;
    structured: StructuredDescription;
  };
  
  // Enhanced Analytics Descriptions (Year 2)
  portfolioDevelopment: {
    summary: string;
    structured: StructuredDescription;
  };
  industryExposure: {
    summary: string;
    structured: StructuredDescription;
  };
  pathExploration: {
    summary: string;
    structured: StructuredDescription;
  };
  
  // Career Clusters (Exploration Focus)
  careerClusters: Array<{
    cluster_id: string;
    name: string;
    summary: string;
    structured: StructuredDescription;
  }>;
  
  // Stimulation Paths (Exploration Journeys)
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
 * Generate work style discovery description (Year 2 - exploratory)
 */
async function generateWorkStyleDiscoveryDescription(
  analytics: JMCY2Analytics,
  context: JMCY2AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  const prompt = `You are an expert career advisor for Journalism & Mass Communication Year-2 students in India. Generate a structured description for media work style discovery.

STUDENT CONTEXT:
- Work style discovery: ${analytics.work_style_discovery}
- Communication strength: ${Math.round(analytics.indices.communication_strength * 100)}%
- Field vs desk orientation: ${Math.round(analytics.indices.field_desk_orientation * 100)}%
- Top niches: ${context.top_niches.join(', ')}

CRITICAL RULES (Year 2 - Exploration Focus):
- This is Year 2 - student is exploring, not deciding
- Use "you're exploring", "you're discovering" language, not "you are"
- Normalize uncertainty - it's okay not to know yet
- Focus on what they're learning about themselves
- No pressure to commit or choose
- Be encouraging about exploration
- Use neutral, factual language
- No "guaranteed" or "definitely" language

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of their work style discovery (exploratory tone)",
  "structured": {
    "what_this_means": ["3-4 bullet points explaining what this discovery means for Year 2"],
    "who_typically_shows_this": ["2-3 bullet points describing typical Year 2 patterns"],
    "what_it_typically_indicates": ["2-3 bullet points about what this suggests for exploration"],
    "what_to_be_mindful_of": ["2-3 bullet points about things to notice while exploring"],
    "how_it_can_evolve": ["2-3 bullet points about how to continue exploring this in Year 2-3"]
  }
}`;

  const gateway = new AIGateway();
  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for media work style discovery in JMC Year-2
- Consider regional variations in media career exploration patterns
- Include broader perspective on work style development in Indian context`;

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
      if (!parsed.summary || !parsed.structured) {
        throw new Error('Missing required fields in response');
      }
      const normalized = validateAndNormalizeGeminiOutput(parsed.structured);
      if (!normalized && !validateStructuredDescription(parsed.structured)) {
        throw new Error('Invalid structured description format');
      }
      return {
        summary: parsed.summary || 'Work style discovery is forming',
        structured: normalized || parsed.structured,
      };
    },
    { mergeEnrichment: true, useGeminiFallback: true }
  );
}

/**
 * Generate creative energy patterns description (Year 2 - pattern-focused)
 */
async function generateCreativeEnergyPatternsDescription(
  analytics: JMCY2Analytics,
  context: JMCY2AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  const prompt = `You are an expert career advisor for Journalism & Mass Communication Year-2 students in India. Generate a structured description for creative energy patterns.

STUDENT CONTEXT:
- Creative energy patterns: ${analytics.creative_energy_patterns}
- Creative patterns index: ${Math.round(analytics.indices.creative_patterns * 100)}%
- Portfolio development: ${context.portfolio_development.band}

CRITICAL RULES (Year 2 - Pattern Discovery):
- This is Year 2 - student is discovering patterns, not perfecting them
- Use "you're learning", "you're discovering" language
- Normalize that patterns are still forming
- Focus on what supports their creative flow
- No judgment about consistency levels
- Be encouraging about building sustainable habits
- Use neutral, factual language

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of their creative energy patterns (discovery tone)",
  "structured": {
    "what_this_means": ["3-4 bullet points explaining what these patterns mean for Year 2"],
    "who_typically_shows_this": ["2-3 bullet points describing typical Year 2 creative patterns"],
    "what_it_typically_indicates": ["2-3 bullet points about what this suggests for building"],
    "what_to_be_mindful_of": ["2-3 bullet points about things to notice while building"],
    "how_it_can_evolve": ["2-3 bullet points about how to continue building sustainable creative habits"]
  }
}`;

  const gateway = new AIGateway();
  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for creative energy patterns in JMC Year-2
- Consider regional variations in creative work patterns
- Include broader perspective on creative development in Indian context`;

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
      if (!parsed.summary || !parsed.structured) {
        throw new Error('Missing required fields in response');
      }
      const normalized = validateAndNormalizeGeminiOutput(parsed.structured);
      if (!normalized && !validateStructuredDescription(parsed.structured)) {
        throw new Error('Invalid structured description format');
      }
      return {
        summary: parsed.summary || 'Creative energy patterns are forming',
        structured: normalized || parsed.structured,
      };
    },
    { mergeEnrichment: true, useGeminiFallback: true }
  );
}

/**
 * Generate resilience building journey description (Year 2 - growth-focused)
 */
async function generateResilienceBuildingJourneyDescription(
  analytics: JMCY2Analytics,
  context: JMCY2AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  const prompt = `You are an expert career advisor for Journalism & Mass Communication Year-2 students in India. Generate a structured description for resilience building journey.

STUDENT CONTEXT:
- Resilience building journey: ${analytics.resilience_building_journey}
- Resilience index: ${Math.round(analytics.indices.resilience * 100)}%
- Industry exposure: ${context.industry_exposure.exposure_level}

CRITICAL RULES (Year 2 - Growth Focus):
- This is Year 2 - student is building resilience, not expected to have it fully
- Use "you're building", "you're learning" language
- Normalize that resilience develops over time
- Focus on growth and learning, not fixed traits
- Be encouraging about the journey
- Acknowledge that it's okay to be affected by feedback
- Use neutral, factual language

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of their resilience building journey (growth tone)",
  "structured": {
    "what_this_means": ["3-4 bullet points explaining what this resilience journey means for Year 2"],
    "who_typically_shows_this": ["2-3 bullet points describing typical Year 2 resilience patterns"],
    "what_it_typically_indicates": ["2-3 bullet points about what this suggests for growth"],
    "what_to_be_mindful_of": ["2-3 bullet points about things to notice while building resilience"],
    "how_it_can_evolve": ["2-3 bullet points about how to continue building resilience in Year 2-3"]
  }
}`;

  const gateway = new AIGateway();
  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for resilience building in JMC Year-2
- Consider regional variations in resilience development patterns
- Include broader perspective on resilience growth in Indian context`;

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
      if (!parsed.summary || !parsed.structured) {
        throw new Error('Missing required fields in response');
      }
      const normalized = validateAndNormalizeGeminiOutput(parsed.structured);
      if (!normalized && !validateStructuredDescription(parsed.structured)) {
        throw new Error('Invalid structured description format');
      }
      return {
        summary: parsed.summary || 'Resilience building journey is ongoing',
        structured: normalized || parsed.structured,
      };
    },
    { mergeEnrichment: true, useGeminiFallback: true }
  );
}

/**
 * Generate structure direction needs description (Year 2 - discovery-focused)
 */
async function generateStructureDirectionNeedsDescription(
  analytics: JMCY2Analytics,
  context: JMCY2AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  const prompt = `You are an expert career advisor for Journalism & Mass Communication Year-2 students in India. Generate a structured description for structure and direction needs.

STUDENT CONTEXT:
- Structure direction needs: ${analytics.structure_direction_needs}
- Structure need index: ${Math.round(analytics.indices.structure_need * 100)}%
- Path exploration readiness: ${context.path_exploration.openness_level}

CRITICAL RULES (Year 2 - Discovery Focus):
- This is Year 2 - student is discovering what helps them work
- Use "you're discovering", "you're finding" language
- Normalize different structure needs
- Focus on what supports their work, not what they "should" need
- Be encouraging about finding their own balance
- Use neutral, factual language

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of their structure and direction needs (discovery tone)",
  "structured": {
    "what_this_means": ["3-4 bullet points explaining what these needs mean for Year 2"],
    "who_typically_shows_this": ["2-3 bullet points describing typical Year 2 structure patterns"],
    "what_it_typically_indicates": ["2-3 bullet points about what this suggests for exploration"],
    "what_to_be_mindful_of": ["2-3 bullet points about things to notice while exploring"],
    "how_it_can_evolve": ["2-3 bullet points about how to continue discovering what works for them"]
  }
}`;

  const gateway = new AIGateway();
  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for structure and direction needs in JMC Year-2
- Consider regional variations in structure preferences
- Include broader perspective on direction discovery in Indian context`;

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
      if (!parsed.summary || !parsed.structured) {
        throw new Error('Missing required fields in response');
      }
      const normalized = validateAndNormalizeGeminiOutput(parsed.structured);
      if (!normalized && !validateStructuredDescription(parsed.structured)) {
        throw new Error('Invalid structured description format');
      }
      return {
        summary: parsed.summary || 'Structure and direction needs are being discovered',
        structured: normalized || parsed.structured,
      };
    },
    { mergeEnrichment: true, useGeminiFallback: true }
  );
}

/**
 * Generate interest value alignment description (Year 2 - exploration-focused)
 */
async function generateInterestValueAlignmentDescription(
  analytics: JMCY2Analytics,
  context: JMCY2AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  const prompt = `You are an expert career advisor for Journalism & Mass Communication Year-2 students in India. Generate a structured description for interest and value alignment.

STUDENT CONTEXT:
- Interest value alignment: ${analytics.interest_value_alignment}
- Values alignment index: ${Math.round(analytics.indices.values_alignment * 100)}%
- Top niches: ${context.top_niches.join(', ')}

CRITICAL RULES (Year 2 - Exploration Focus):
- This is Year 2 - student is exploring what interests them
- Use "you're exploring", "you're discovering" language
- Normalize that interests are still forming
- Focus on what energizes them, not what they "should" focus on
- Be encouraging about exploring multiple interests
- Use neutral, factual language

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of their interest and value alignment (exploration tone)",
  "structured": {
    "what_this_means": ["3-4 bullet points explaining what this alignment means for Year 2"],
    "who_typically_shows_this": ["2-3 bullet points describing typical Year 2 interest patterns"],
    "what_it_typically_indicates": ["2-3 bullet points about what this suggests for exploration"],
    "what_to_be_mindful_of": ["2-3 bullet points about things to notice while exploring"],
    "how_it_can_evolve": ["2-3 bullet points about how to continue exploring interests in Year 2-3"]
  }
}`;

  const gateway = new AIGateway();
  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for interest and value alignment in JMC Year-2
- Consider regional variations in value systems
- Include broader perspective on interest exploration in Indian context`;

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
      if (!parsed.summary || !parsed.structured) {
        throw new Error('Missing required fields in response');
      }
      const normalized = validateAndNormalizeGeminiOutput(parsed.structured);
      if (!normalized && !validateStructuredDescription(parsed.structured)) {
        throw new Error('Invalid structured description format');
      }
      return {
        summary: parsed.summary || 'Interest and value alignment is being explored',
        structured: normalized || parsed.structured,
      };
    },
    { mergeEnrichment: true, useGeminiFallback: true }
  );
}

/**
 * Generate skill building readiness description (Year 2 - building-focused)
 */
async function generateSkillBuildingReadinessDescription(
  analytics: JMCY2Analytics,
  context: JMCY2AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  const prompt = `You are an expert career advisor for Journalism & Mass Communication Year-2 students in India. Generate a structured description for skill building readiness.

STUDENT CONTEXT:
- Skill building readiness: ${analytics.skill_building_readiness}
- Skill readiness index: ${Math.round(analytics.indices.skill_readiness * 100)}%
- Portfolio development: ${context.portfolio_development.band}

CRITICAL RULES (Year 2 - Building Focus):
- This is Year 2 - student is building skills, not expected to be expert
- Use "you're building", "you're ready to learn" language
- Normalize that skill building is a process
- Focus on what they're ready to explore, not what they lack
- Be encouraging about the learning journey
- Use neutral, factual language

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of their skill building readiness (building tone)",
  "structured": {
    "what_this_means": ["3-4 bullet points explaining what this readiness means for Year 2"],
    "who_typically_shows_this": ["2-3 bullet points describing typical Year 2 skill building patterns"],
    "what_it_typically_indicates": ["2-3 bullet points about what this suggests for learning"],
    "what_to_be_mindful_of": ["2-3 bullet points about things to notice while building skills"],
    "how_it_can_evolve": ["2-3 bullet points about how to continue building skills in Year 2-3"]
  }
}`;

  const gateway = new AIGateway();
  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for skill building readiness in JMC Year-2
- Consider regional variations in skill development patterns
- Include broader perspective on skill readiness in Indian context`;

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
      if (!parsed.summary || !parsed.structured) {
        throw new Error('Missing required fields in response');
      }
      const normalized = validateAndNormalizeGeminiOutput(parsed.structured);
      if (!normalized && !validateStructuredDescription(parsed.structured)) {
        throw new Error('Invalid structured description format');
      }
      return {
        summary: parsed.summary || 'Skill building readiness is developing',
        structured: normalized || parsed.structured,
      };
    },
    { mergeEnrichment: true, useGeminiFallback: true }
  );
}

/**
 * Generate portfolio development description (Year 2 - building-focused)
 */
async function generatePortfolioDevelopmentDescription(
  analytics: JMCY2Analytics,
  context: JMCY2AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  const prompt = `You are an expert career advisor for Journalism & Mass Communication Year-2 students in India. Generate a structured description for portfolio development.

STUDENT CONTEXT:
- Portfolio development band: ${context.portfolio_development.band}
- Current state: ${context.portfolio_development.current_state.join(', ') || 'Starting to build'}
- Priority actions: ${context.portfolio_development.priority_actions.join(', ') || 'Exploring options'}
- Confidence level: ${context.portfolio_development.confidence_level}

CRITICAL RULES (Year 2 - Building Focus):
- This is Year 2 - student is building portfolio, not expected to have perfect one
- Use "you're building", "you're starting" language
- Normalize that portfolios develop over time
- Focus on what they're building, not what they lack
- Be encouraging about any progress
- No pressure to have everything perfect
- Use neutral, factual language

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of their portfolio development (building tone)",
  "structured": {
    "what_this_means": ["3-4 bullet points explaining what this portfolio state means for Year 2"],
    "who_typically_shows_this": ["2-3 bullet points describing typical Year 2 portfolio patterns"],
    "what_it_typically_indicates": ["2-3 bullet points about what this suggests for building"],
    "what_to_be_mindful_of": ["2-3 bullet points about things to notice while building"],
    "how_it_can_evolve": ["2-3 bullet points about how to continue building portfolio in Year 2-3"]
  }
}`;

  const gateway = new AIGateway();
  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for portfolio development in JMC Year-2
- Consider regional variations in portfolio building patterns
- Include broader perspective on portfolio development in Indian context`;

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
      if (!parsed.summary || !parsed.structured) {
        throw new Error('Missing required fields in response');
      }
      const normalized = validateAndNormalizeGeminiOutput(parsed.structured);
      if (!normalized && !validateStructuredDescription(parsed.structured)) {
        throw new Error('Invalid structured description format');
      }
      return {
        summary: parsed.summary || 'Portfolio development is in progress',
        structured: normalized || parsed.structured,
      };
    },
    { mergeEnrichment: true, useGeminiFallback: true }
  );
}

/**
 * Generate industry exposure description (Year 2 - exploration-focused)
 */
async function generateIndustryExposureDescription(
  analytics: JMCY2Analytics,
  context: JMCY2AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  const prompt = `You are an expert career advisor for Journalism & Mass Communication Year-2 students in India. Generate a structured description for industry exposure and learning.

STUDENT CONTEXT:
- Exposure level: ${context.industry_exposure.exposure_level}
- Experience types: ${context.industry_exposure.experience_types.join(', ') || 'Exploring'}
- Learning sources: ${context.industry_exposure.learning_sources.join(', ') || 'Various'}
- Understanding level: ${context.industry_exposure.understanding_level}

CRITICAL RULES (Year 2 - Exploration Focus):
- This is Year 2 - student is exploring industry, not expected to know everything
- Use "you're exploring", "you're learning" language
- Normalize that industry understanding develops over time
- Focus on what they're learning, not what they don't know
- Be encouraging about any exposure
- Use neutral, factual language

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of their industry exposure (exploration tone)",
  "structured": {
    "what_this_means": ["3-4 bullet points explaining what this exposure means for Year 2"],
    "who_typically_shows_this": ["2-3 bullet points describing typical Year 2 exposure patterns"],
    "what_it_typically_indicates": ["2-3 bullet points about what this suggests for learning"],
    "what_to_be_mindful_of": ["2-3 bullet points about things to notice while exploring"],
    "how_it_can_evolve": ["2-3 bullet points about how to continue exploring industry in Year 2-3"]
  }
}`;

  const gateway = new AIGateway();
  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for industry exposure in JMC Year-2
- Consider regional variations in industry exposure patterns
- Include broader perspective on industry learning in Indian context`;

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
      if (!parsed.summary || !parsed.structured) {
        throw new Error('Missing required fields in response');
      }
      const normalized = validateAndNormalizeGeminiOutput(parsed.structured);
      if (!normalized && !validateStructuredDescription(parsed.structured)) {
        throw new Error('Invalid structured description format');
      }
      return {
        summary: parsed.summary || 'Industry exposure is being explored',
        structured: normalized || parsed.structured,
      };
    },
    { mergeEnrichment: true, useGeminiFallback: true }
  );
}

/**
 * Generate path exploration description (Year 2 - exploration-focused)
 */
async function generatePathExplorationDescription(
  analytics: JMCY2Analytics,
  context: JMCY2AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  const prompt = `You are an expert career advisor for Journalism & Mass Communication Year-2 students in India. Generate a structured description for path exploration readiness.

STUDENT CONTEXT:
- Openness level: ${context.path_exploration.openness_level}
- Readiness score: ${context.path_exploration.readiness_score}%
- Suggested exploration areas: ${context.path_exploration.suggested_exploration_areas.join(', ')}

CRITICAL RULES (Year 2 - Exploration Focus):
- This is Year 2 - student is exploring paths, not deciding
- Use "you're ready to explore", "you're open to" language
- Normalize that exploration is the goal, not commitment
- Focus on what they can explore, not what they should choose
- Be encouraging about keeping options open
- Use neutral, factual language

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of their path exploration readiness (exploration tone)",
  "structured": {
    "what_this_means": ["3-4 bullet points explaining what this readiness means for Year 2"],
    "who_typically_shows_this": ["2-3 bullet points describing typical Year 2 exploration patterns"],
    "what_it_typically_indicates": ["2-3 bullet points about what this suggests for exploration"],
    "what_to_be_mindful_of": ["2-3 bullet points about things to notice while exploring"],
    "how_it_can_evolve": ["2-3 bullet points about how to continue exploring paths in Year 2-3"]
  }
}`;

  const gateway = new AIGateway();
  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for path exploration in JMC Year-2
- Consider regional variations in career path exploration patterns
- Include broader perspective on path exploration in Indian context`;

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
      if (!parsed.summary || !parsed.structured) {
        throw new Error('Missing required fields in response');
      }
      const normalized = validateAndNormalizeGeminiOutput(parsed.structured);
      if (!normalized && !validateStructuredDescription(parsed.structured)) {
        throw new Error('Invalid structured description format');
      }
      return {
        summary: parsed.summary || 'Path exploration readiness is developing',
        structured: normalized || parsed.structured,
      };
    },
    { mergeEnrichment: true, useGeminiFallback: true }
  );
}

/**
 * Generate career cluster descriptions (Year 2 - exploration-focused)
 */
async function generateCareerClusterDescriptions(
  analytics: JMCY2Analytics,
  context: JMCY2AIContext
): Promise<Array<{ cluster_id: string; name: string; summary: string; structured: StructuredDescription }>> {
  const topClusters = context.top_career_clusters.slice(0, 3);
  
  const clusterDescriptions = await Promise.all(
    topClusters.map(async (cluster) => {
      const prompt = `You are an expert career advisor for Journalism & Mass Communication Year-2 students in India. Generate a structured description for exploring a career path.

STUDENT CONTEXT:
- Exploring path: ${cluster.name}
- Fit score: ${Math.round(cluster.fit_score * 100)}%
- Exploration priority: ${cluster.exploration_priority}
- Top niches: ${context.top_niches.join(', ')}

CRITICAL RULES (Year 2 - Exploration Focus):
- This is Year 2 - student is exploring, not committing
- Use "worth exploring", "interesting to test" language
- Explain what exploration looks like for this path
- Focus on what they'd learn, not what they'd become
- No pressure to choose or commit
- Be encouraging about testing this path
- Use neutral, factual language

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of why this path is worth exploring (exploration tone)",
  "structured": {
    "what_this_means": ["3-4 bullet points explaining what exploring this path means for Year 2"],
    "who_typically_shows_this": ["2-3 bullet points describing who typically explores this path"],
    "what_it_typically_indicates": ["2-3 bullet points about what exploring this suggests"],
    "what_to_be_mindful_of": ["2-3 bullet points about things to notice while exploring"],
    "how_it_can_evolve": ["2-3 bullet points about how exploration can evolve in Year 2-3"]
  }
}`;

      const gateway = new AIGateway();
      const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for ${cluster.name} career exploration in JMC Year-2
- Consider regional variations in career path exploration patterns
- Include broader perspective on this path exploration in Indian context`;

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
          if (!parsed.summary || !parsed.structured) {
            throw new Error('Missing required fields in response');
          }
          const normalized = validateAndNormalizeGeminiOutput(parsed.structured);
          if (!normalized && !validateStructuredDescription(parsed.structured)) {
            throw new Error('Invalid structured description format');
          }
          return {
            summary: parsed.summary || `Exploring ${cluster.name} path`,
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
  
  return clusterDescriptions;
}

/**
 * Generate stimulation path descriptions (Year 2 - exploration journeys)
 */
async function generateStimulationPathDescriptions(
  analytics: JMCY2Analytics,
  stimulationPaths: JMCY2StimulationPath[]
): Promise<Array<{ path_id: string; name: string; summary: string; structured: StructuredDescription }>> {
  const pathDescriptions = await Promise.all(
    stimulationPaths.map(async (path) => {
      const prompt = `You are an expert career advisor for Journalism & Mass Communication Year-2 students in India. Generate a structured description for an exploration journey.

STUDENT CONTEXT:
- Exploration path: ${path.name}
- Path description: ${path.description}
- Eligibility: ${path.eligibility_criteria.join(', ')}

CRITICAL RULES (Year 2 - Exploration Journey):
- This is Year 2 - student is previewing exploration, not committing
- Use "exploration journey", "how exploration usually unfolds" language
- Explain what exploration looks like (Year 2), foundation building (Year 2-3), evolution (Year 3+)
- Focus on learning and discovery, not outcomes
- No pressure or commitment language
- Be encouraging about exploration
- Use neutral, factual language

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of this exploration journey (exploration tone)",
  "structured": {
    "what_this_means": ["3-4 bullet points explaining what this exploration journey means"],
    "who_typically_shows_this": ["2-3 bullet points describing who typically explores this way"],
    "what_it_typically_indicates": ["2-3 bullet points about what this exploration suggests"],
    "what_to_be_mindful_of": ["2-3 bullet points about things to notice while exploring"],
    "how_it_can_evolve": ["2-3 bullet points about how exploration evolves from Year 2 to Year 3"]
  }
}`;

      const gateway = new AIGateway();
      const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for ${path.name} exploration journey in JMC Year-2
- Consider regional variations in exploration journey patterns
- Include broader perspective on this exploration journey in Indian context`;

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
          if (!parsed.summary || !parsed.structured) {
            throw new Error('Missing required fields in response');
          }
          const normalized = validateAndNormalizeGeminiOutput(parsed.structured);
          if (!normalized && !validateStructuredDescription(parsed.structured)) {
            throw new Error('Invalid structured description format');
          }
          return {
            summary: parsed.summary || `Exploring ${path.name} journey`,
            structured: normalized || parsed.structured,
          };
        },
        { mergeEnrichment: true, useGeminiFallback: true }
      );
      
      return {
        path_id: path.id,
        name: path.name,
        summary: result.summary,
        structured: result.structured,
      };
    })
  );
  
  return pathDescriptions;
}

/**
 * Generate resource searches (Year 2 - exploration resources)
 */
async function generateResourceSearches(
  analytics: JMCY2Analytics,
  context: JMCY2AIContext
): Promise<Array<{ query: string; description: string }>> {
  const searches: Array<{ query: string; description: string }> = [];
  
  // Portfolio building resources
  if (context.portfolio_development.band === 'starting' || context.portfolio_development.band === 'building') {
    searches.push({
      query: `portfolio building for journalism students Year 2 India`,
      description: 'Resources for building media portfolio in Year 2',
    });
  }
  
  // Industry exposure resources
  if (context.industry_exposure.exposure_level === 'exploring') {
    searches.push({
      query: `media industry internships workshops Year 2 students India`,
      description: 'Industry exposure opportunities for Year 2 students',
    });
  }
  
  // Skill building resources
  if (context.portfolio_development.priority_actions.length > 0) {
    const topPriority = context.portfolio_development.priority_actions[0];
    searches.push({
      query: `${topPriority} skills for journalism students Year 2 India`,
      description: `Resources for building ${topPriority} skills`,
    });
  }
  
  // Path exploration resources
  if (context.top_career_clusters.length > 0) {
    const topCluster = context.top_career_clusters[0];
    searches.push({
      query: `${topCluster.name} career path exploration Year 2 India`,
      description: `Resources for exploring ${topCluster.name} path`,
    });
  }
  
  return searches;
}

/**
 * Main function to generate all JMC Year 2 AI descriptions
 */
export async function generateJMCY2AIDescriptions(
  analytics: JMCY2Analytics,
  stimulationPaths: JMCY2StimulationPath[],
  intentState?: string
): Promise<JMCY2AIDescriptions> {
  // Build context
  const context = buildJMCY2AIContext(analytics, intentState);
  
  // Generate all descriptions in parallel
  const [
    workStyleDiscovery,
    creativeEnergyPatterns,
    resilienceBuildingJourney,
    structureDirectionNeeds,
    interestValueAlignment,
    skillBuildingReadiness,
    portfolioDevelopment,
    industryExposure,
    pathExploration,
    careerClusters,
    stimulationPathDescriptions,
    resourceSearches,
  ] = await Promise.all([
    generateWorkStyleDiscoveryDescription(analytics, context),
    generateCreativeEnergyPatternsDescription(analytics, context),
    generateResilienceBuildingJourneyDescription(analytics, context),
    generateStructureDirectionNeedsDescription(analytics, context),
    generateInterestValueAlignmentDescription(analytics, context),
    generateSkillBuildingReadinessDescription(analytics, context),
    generatePortfolioDevelopmentDescription(analytics, context),
    generateIndustryExposureDescription(analytics, context),
    generatePathExplorationDescription(analytics, context),
    generateCareerClusterDescriptions(analytics, context),
    generateStimulationPathDescriptions(analytics, stimulationPaths),
    generateResourceSearches(analytics, context),
  ]);
  
  return {
    workStyleDiscovery,
    creativeEnergyPatterns,
    resilienceBuildingJourney,
    structureDirectionNeeds,
    interestValueAlignment,
    skillBuildingReadiness,
    portfolioDevelopment,
    industryExposure,
    pathExploration,
    careerClusters,
    stimulationPaths: stimulationPathDescriptions,
    resourceSearches,
  };
}

