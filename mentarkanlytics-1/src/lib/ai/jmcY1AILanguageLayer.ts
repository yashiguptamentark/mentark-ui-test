/**
 * JOURNALISM & MASS COMMUNICATION YEAR-1 AI LANGUAGE LAYER
 * 
 * Generates AI-powered descriptions for JMC Year-1 analytics.
 * Focus: Media field orientation, communication discovery, creative exploration,
 * resilience awareness, structure needs, interest alignment, and foundation readiness.
 * 
 * Uses multi-model ensemble pattern (OpenAI + Gemini) for enhanced descriptions.
 * 
 * Year 1 Framing: Orientation, permission-giving, discovery-focused (not decision-focused)
 */

import { AIGateway } from '../orchestration/aiGateway';
import { selectAIModel, AITaskType } from './aiModelRouter';
import { JMCY1Analytics } from '../analytics/jmc-y1-analytics';
import { buildJMCY1AIContext, JMCY1AIContext } from './jmcAIContextBuilder';
import { StructuredDescription } from './commerceY2AILanguageLayer';
import { executeEnsemblePattern, validateAndNormalizeGeminiOutput } from './multiModelSynthesis';

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface JMCY1AIDescriptions {
  // Primary Analytics Descriptions (6 Cards - Year 1 Orientation Focus)
  media_orientation: {
    summary: string;
    structured: StructuredDescription;
  };
  communication_discovery: {
    summary: string;
    structured: StructuredDescription;
  };
  creative_exploration: {
    summary: string;
    structured: StructuredDescription;
  };
  resilience_awareness: {
    summary: string;
    structured: StructuredDescription;
  };
  structure_needs: {
    summary: string;
    structured: StructuredDescription;
  };
  interest_alignment: {
    summary: string;
    structured: StructuredDescription;
  };
  
  // Enhanced Analytics Descriptions (Year 1)
  orientation_snapshot: {
    summary: string;
    structured: StructuredDescription;
  };
  interest_discovery: {
    summary: string;
    structured: StructuredDescription;
  };
  foundation_readiness: {
    summary: string;
    structured: StructuredDescription;
  };
  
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
 * Generate media orientation description (Year 1 - orientation-focused)
 */
async function generateMediaOrientationDescription(
  analytics: JMCY1Analytics,
  context: JMCY1AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  const prompt = `You are an expert career advisor for Journalism & Mass Communication Year-1 students in India. Generate a structured description for media field orientation.

STUDENT CONTEXT:
- Media orientation: ${analytics.media_orientation}
- Field vs desk orientation: ${Math.round(analytics.indices.field_desk_orientation * 100)}%
- Orientation type: ${context.orientation_snapshot.orientation_type}
- Communication preference: ${context.orientation_snapshot.communication_preference}

CRITICAL RULES (Year 1 - Orientation Focus):
- This is Year 1 - student is just beginning to orient themselves
- Use "you're discovering", "you're exploring", "you're beginning to notice" language
- Normalize uncertainty - it's completely normal not to know yet
- Focus on what they're learning about themselves, not what they "are"
- No pressure to commit or choose
- Be encouraging about exploration
- Use neutral, factual language
- No "guaranteed" or "definitely" language

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of their media orientation discovery (orientation tone)",
  "structured": {
    "what_this_means": ["3-4 bullet points explaining what this orientation means for Year 1"],
    "who_typically_shows_this": ["2-3 bullet points describing typical Year 1 orientation patterns"],
    "what_it_typically_indicates": ["2-3 bullet points about what this suggests for exploration"],
    "what_to_be_mindful_of": ["2-3 bullet points about things to notice while orienting"],
    "how_it_can_evolve": ["2-3 bullet points about how orientation can develop from Year 1 to Year 2"]
  }
}`;

  const gateway = new AIGateway();
  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for media field orientation in JMC Year-1
- Consider regional variations in media career orientation patterns
- Include broader perspective on orientation discovery in Indian context`;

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
        summary: parsed.summary || 'Media orientation is beginning to form',
        structured: normalized || parsed.structured,
      };
    },
    { mergeEnrichment: true, useGeminiFallback: true }
  );
}

/**
 * Generate communication discovery description (Year 1 - discovery-focused)
 */
async function generateCommunicationDiscoveryDescription(
  analytics: JMCY1Analytics,
  context: JMCY1AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  const prompt = `You are an expert career advisor for Journalism & Mass Communication Year-1 students in India. Generate a structured description for communication discovery.

STUDENT CONTEXT:
- Communication discovery: ${analytics.communication_discovery}
- Communication strength: ${Math.round(analytics.indices.communication_strength * 100)}%
- Communication preference: ${context.orientation_snapshot.communication_preference}

CRITICAL RULES (Year 1 - Discovery Focus):
- This is Year 1 - student is discovering their communication style
- Use "you're discovering", "you're exploring", "you're beginning to notice" language
- Normalize that communication skills develop over time
- Focus on what they're learning, not what they "should" be
- Be encouraging about trying different formats
- Use neutral, factual language

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of their communication discovery (discovery tone)",
  "structured": {
    "what_this_means": ["3-4 bullet points explaining what this discovery means for Year 1"],
    "who_typically_shows_this": ["2-3 bullet points describing typical Year 1 communication patterns"],
    "what_it_typically_indicates": ["2-3 bullet points about what this suggests for exploration"],
    "what_to_be_mindful_of": ["2-3 bullet points about things to notice while discovering"],
    "how_it_can_evolve": ["2-3 bullet points about how communication can develop from Year 1 to Year 2"]
  }
}`;

  const gateway = new AIGateway();
  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for communication discovery in JMC Year-1
- Consider regional variations in communication style development
- Include broader perspective on communication exploration in Indian context`;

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
        summary: parsed.summary || 'Communication discovery is beginning',
        structured: normalized || parsed.structured,
      };
    },
    { mergeEnrichment: true, useGeminiFallback: true }
  );
}

/**
 * Generate creative exploration description (Year 1 - exploration-focused)
 */
async function generateCreativeExplorationDescription(
  analytics: JMCY1Analytics,
  context: JMCY1AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  const prompt = `You are an expert career advisor for Journalism & Mass Communication Year-1 students in India. Generate a structured description for creative exploration.

STUDENT CONTEXT:
- Creative exploration: ${analytics.creative_exploration}
- Creative exploration index: ${Math.round(analytics.indices.creative_exploration * 100)}%
- Creative energy: ${context.orientation_snapshot.creative_energy}

CRITICAL RULES (Year 1 - Exploration Focus):
- This is Year 1 - student is exploring creative expression
- Use "you're exploring", "you're discovering", "you're beginning to try" language
- Normalize that creative energy varies and develops
- Focus on what they're learning about their creative process
- Be encouraging about trying different formats
- Use neutral, factual language

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of their creative exploration (exploration tone)",
  "structured": {
    "what_this_means": ["3-4 bullet points explaining what this exploration means for Year 1"],
    "who_typically_shows_this": ["2-3 bullet points describing typical Year 1 creative patterns"],
    "what_it_typically_indicates": ["2-3 bullet points about what this suggests for exploration"],
    "what_to_be_mindful_of": ["2-3 bullet points about things to notice while exploring"],
    "how_it_can_evolve": ["2-3 bullet points about how creative exploration can develop from Year 1 to Year 2"]
  }
}`;

  const gateway = new AIGateway();
  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for creative exploration in JMC Year-1
- Consider regional variations in creative expression patterns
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
        summary: parsed.summary || 'Creative exploration is beginning',
        structured: normalized || parsed.structured,
      };
    },
    { mergeEnrichment: true, useGeminiFallback: true }
  );
}

/**
 * Generate resilience awareness description (Year 1 - awareness-focused)
 */
async function generateResilienceAwarenessDescription(
  analytics: JMCY1Analytics,
  context: JMCY1AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  const prompt = `You are an expert career advisor for Journalism & Mass Communication Year-1 students in India. Generate a structured description for resilience awareness.

STUDENT CONTEXT:
- Resilience awareness: ${analytics.resilience_awareness}
- Resilience awareness index: ${Math.round(analytics.indices.resilience_awareness * 100)}%
- Resilience level: ${context.orientation_snapshot.resilience_level}

CRITICAL RULES (Year 1 - Awareness Focus):
- This is Year 1 - student is becoming aware of resilience needs
- Use "you're becoming aware", "you're learning about" language
- Normalize that resilience develops over time
- Focus on awareness and learning, not having it fully developed
- Be encouraging about building resilience gradually
- Use neutral, factual language

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of their resilience awareness (awareness tone)",
  "structured": {
    "what_this_means": ["3-4 bullet points explaining what this awareness means for Year 1"],
    "who_typically_shows_this": ["2-3 bullet points describing typical Year 1 resilience patterns"],
    "what_it_typically_indicates": ["2-3 bullet points about what this suggests for growth"],
    "what_to_be_mindful_of": ["2-3 bullet points about things to notice while building awareness"],
    "how_it_can_evolve": ["2-3 bullet points about how resilience awareness can develop from Year 1 to Year 2"]
  }
}`;

  const gateway = new AIGateway();
  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for resilience awareness in JMC Year-1
- Consider regional variations in resilience development patterns
- Include broader perspective on resilience building in Indian context`;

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
        summary: parsed.summary || 'Resilience awareness is developing',
        structured: normalized || parsed.structured,
      };
    },
    { mergeEnrichment: true, useGeminiFallback: true }
  );
}

/**
 * Generate structure needs description (Year 1 - discovery-focused)
 */
async function generateStructureNeedsDescription(
  analytics: JMCY1Analytics,
  context: JMCY1AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  const prompt = `You are an expert career advisor for Journalism & Mass Communication Year-1 students in India. Generate a structured description for structure needs.

STUDENT CONTEXT:
- Structure needs: ${analytics.structure_needs}
- Structure need index: ${Math.round(analytics.indices.structure_need * 100)}%
- Foundation readiness: ${context.foundation_readiness.band}

CRITICAL RULES (Year 1 - Discovery Focus):
- This is Year 1 - student is discovering what structure helps them
- Use "you're discovering", "you're finding" language
- Normalize different structure needs
- Focus on what supports their work, not what they "should" need
- Be encouraging about finding their own balance
- Use neutral, factual language

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of their structure needs (discovery tone)",
  "structured": {
    "what_this_means": ["3-4 bullet points explaining what these needs mean for Year 1"],
    "who_typically_shows_this": ["2-3 bullet points describing typical Year 1 structure patterns"],
    "what_it_typically_indicates": ["2-3 bullet points about what this suggests for exploration"],
    "what_to_be_mindful_of": ["2-3 bullet points about things to notice while discovering"],
    "how_it_can_evolve": ["2-3 bullet points about how structure needs can develop from Year 1 to Year 2"]
  }
}`;

  const gateway = new AIGateway();
  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for structure needs in JMC Year-1
- Consider regional variations in structure preferences
- Include broader perspective on structure discovery in Indian context`;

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
        summary: parsed.summary || 'Structure needs are being discovered',
        structured: normalized || parsed.structured,
      };
    },
    { mergeEnrichment: true, useGeminiFallback: true }
  );
}

/**
 * Generate interest alignment description (Year 1 - discovery-focused)
 */
async function generateInterestAlignmentDescription(
  analytics: JMCY1Analytics,
  context: JMCY1AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  const prompt = `You are an expert career advisor for Journalism & Mass Communication Year-1 students in India. Generate a structured description for interest alignment.

STUDENT CONTEXT:
- Interest alignment: ${analytics.interest_alignment}
- Interest alignment index: ${Math.round(analytics.indices.interest_alignment * 100)}%
- Top interests: ${context.interest_discovery.top_interests.join(', ')}

CRITICAL RULES (Year 1 - Discovery Focus):
- This is Year 1 - student is exploring what interests them
- Use "you're exploring", "you're discovering" language
- Normalize that interests are still forming
- Focus on what energizes them, not what they "should" focus on
- Be encouraging about exploring multiple interests
- Use neutral, factual language

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of their interest alignment (discovery tone)",
  "structured": {
    "what_this_means": ["3-4 bullet points explaining what this alignment means for Year 1"],
    "who_typically_shows_this": ["2-3 bullet points describing typical Year 1 interest patterns"],
    "what_it_typically_indicates": ["2-3 bullet points about what this suggests for exploration"],
    "what_to_be_mindful_of": ["2-3 bullet points about things to notice while exploring"],
    "how_it_can_evolve": ["2-3 bullet points about how interests can develop from Year 1 to Year 2"]
  }
}`;

  const gateway = new AIGateway();
  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for interest alignment in JMC Year-1
- Consider regional variations in media interest patterns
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
        summary: parsed.summary || 'Interest alignment is being explored',
        structured: normalized || parsed.structured,
      };
    },
    { mergeEnrichment: true, useGeminiFallback: true }
  );
}

/**
 * Generate orientation snapshot description (Year 1 - snapshot-focused)
 */
async function generateOrientationSnapshotDescription(
  analytics: JMCY1Analytics,
  context: JMCY1AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  const prompt = `You are an expert career advisor for Journalism & Mass Communication Year-1 students in India. Generate a structured description for orientation snapshot.

STUDENT CONTEXT:
- Orientation type: ${context.orientation_snapshot.orientation_type}
- Communication preference: ${context.orientation_snapshot.communication_preference}
- Creative energy: ${context.orientation_snapshot.creative_energy}
- Resilience level: ${context.orientation_snapshot.resilience_level}

CRITICAL RULES (Year 1 - Snapshot Focus):
- This is Year 1 - this is a snapshot of where they are now
- Use "right now", "at this point", "currently" language
- Normalize that this is just a starting point
- Focus on what this snapshot shows, not fixed traits
- Be encouraging about growth and change
- Use neutral, factual language

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of their orientation snapshot (snapshot tone)",
  "structured": {
    "what_this_means": ["3-4 bullet points explaining what this snapshot means for Year 1"],
    "who_typically_shows_this": ["2-3 bullet points describing typical Year 1 orientation snapshots"],
    "what_it_typically_indicates": ["2-3 bullet points about what this suggests for exploration"],
    "what_to_be_mindful_of": ["2-3 bullet points about things to notice in this snapshot"],
    "how_it_can_evolve": ["2-3 bullet points about how this snapshot can change from Year 1 to Year 2"]
  }
}`;

  const gateway = new AIGateway();
  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for orientation snapshots in JMC Year-1
- Consider regional variations in orientation patterns
- Include broader perspective on orientation development in Indian context`;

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
        summary: parsed.summary || 'Orientation snapshot shows current exploration state',
        structured: normalized || parsed.structured,
      };
    },
    { mergeEnrichment: true, useGeminiFallback: true }
  );
}

/**
 * Generate interest discovery description (Year 1 - discovery-focused)
 */
async function generateInterestDiscoveryDescription(
  analytics: JMCY1Analytics,
  context: JMCY1AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  const prompt = `You are an expert career advisor for Journalism & Mass Communication Year-1 students in India. Generate a structured description for interest discovery.

STUDENT CONTEXT:
- Top interests: ${context.interest_discovery.top_interests.join(', ')}
- Exploration readiness: ${context.interest_discovery.exploration_readiness}
- Clarity level: ${context.interest_discovery.clarity_level}

CRITICAL RULES (Year 1 - Discovery Focus):
- This is Year 1 - student is discovering their interests
- Use "you're discovering", "you're exploring" language
- Normalize that clarity develops over time
- Focus on exploration, not commitment
- Be encouraging about trying different areas
- Use neutral, factual language

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of their interest discovery (discovery tone)",
  "structured": {
    "what_this_means": ["3-4 bullet points explaining what this discovery means for Year 1"],
    "who_typically_shows_this": ["2-3 bullet points describing typical Year 1 interest discovery patterns"],
    "what_it_typically_indicates": ["2-3 bullet points about what this suggests for exploration"],
    "what_to_be_mindful_of": ["2-3 bullet points about things to notice while discovering"],
    "how_it_can_evolve": ["2-3 bullet points about how interests can develop from Year 1 to Year 2"]
  }
}`;

  const gateway = new AIGateway();
  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for interest discovery in JMC Year-1
- Consider regional variations in media interest patterns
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
        summary: parsed.summary || 'Interest discovery is ongoing',
        structured: normalized || parsed.structured,
      };
    },
    { mergeEnrichment: true, useGeminiFallback: true }
  );
}

/**
 * Generate foundation readiness description (Year 1 - readiness-focused)
 */
async function generateFoundationReadinessDescription(
  analytics: JMCY1Analytics,
  context: JMCY1AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  const prompt = `You are an expert career advisor for Journalism & Mass Communication Year-1 students in India. Generate a structured description for foundation building readiness.

STUDENT CONTEXT:
- Readiness score: ${context.foundation_readiness.readiness_score}/100
- Readiness band: ${context.foundation_readiness.band}
- Priority areas: ${context.foundation_readiness.priority_areas.join(', ')}
- Support needs: ${context.foundation_readiness.support_needs.join(', ')}

CRITICAL RULES (Year 1 - Readiness Focus):
- This is Year 1 - student is beginning to build foundation
- Use "you're beginning", "you're starting to build" language
- Normalize that readiness varies and develops
- Focus on growth and learning, not fixed readiness levels
- Be encouraging about building foundation gradually
- Use neutral, factual language

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of their foundation readiness (readiness tone)",
  "structured": {
    "what_this_means": ["3-4 bullet points explaining what this readiness means for Year 1"],
    "who_typically_shows_this": ["2-3 bullet points describing typical Year 1 readiness patterns"],
    "what_it_typically_indicates": ["2-3 bullet points about what this suggests for building"],
    "what_to_be_mindful_of": ["2-3 bullet points about things to notice while building"],
    "how_it_can_evolve": ["2-3 bullet points about how foundation can develop from Year 1 to Year 2"]
  }
}`;

  const gateway = new AIGateway();
  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for foundation readiness in JMC Year-1
- Consider regional variations in foundation building patterns
- Include broader perspective on foundation development in Indian context`;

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
        summary: parsed.summary || 'Foundation readiness is developing',
        structured: normalized || parsed.structured,
      };
    },
    { mergeEnrichment: true, useGeminiFallback: true }
  );
}

/**
 * Generate resource searches for Year 1 students
 */
async function generateResourceSearches(
  analytics: JMCY1Analytics,
  context: JMCY1AIContext
): Promise<Array<{ query: string; description: string }>> {
  const searches: Array<{ query: string; description: string }> = [];
  
  // Add searches based on orientation type
  if (context.orientation_snapshot.orientation_type === 'field_focused') {
    searches.push({
      query: 'field journalism internships India Year 1 students',
      description: 'Explore field journalism opportunities for Year 1 students',
    });
  } else if (context.orientation_snapshot.orientation_type === 'desk_focused') {
    searches.push({
      query: 'editorial writing internships India Year 1 students',
      description: 'Explore editorial and writing opportunities for Year 1 students',
    });
  }
  
  // Add searches based on top interests
  if (context.interest_discovery.top_interests.length > 0) {
    const topInterest = context.interest_discovery.top_interests[0];
    searches.push({
      query: `${topInterest} media careers India Year 1 exploration`,
      description: `Learn about ${topInterest} media careers for Year 1 students`,
    });
  }
  
  // Add searches based on foundation readiness
  if (context.foundation_readiness.band === 'starting') {
    searches.push({
      query: 'JMC Year 1 foundation skills building India',
      description: 'Build foundation skills for JMC Year 1 students',
    });
  }
  
  // Add general Year 1 exploration search
  searches.push({
    query: 'Journalism Mass Communication Year 1 career exploration India',
    description: 'General career exploration resources for JMC Year 1 students',
  });
  
  return searches;
}

/**
 * Main function to generate all JMC Year 1 AI descriptions
 */
export async function generateJMCY1AIDescriptions(
  analytics: JMCY1Analytics,
  intentState?: string
): Promise<JMCY1AIDescriptions> {
  // Build context
  const context = buildJMCY1AIContext(analytics, intentState);
  
  // Generate all descriptions in parallel
  const [
    mediaOrientation,
    communicationDiscovery,
    creativeExploration,
    resilienceAwareness,
    structureNeeds,
    interestAlignment,
    orientationSnapshot,
    interestDiscovery,
    foundationReadiness,
    resourceSearches,
  ] = await Promise.all([
    generateMediaOrientationDescription(analytics, context),
    generateCommunicationDiscoveryDescription(analytics, context),
    generateCreativeExplorationDescription(analytics, context),
    generateResilienceAwarenessDescription(analytics, context),
    generateStructureNeedsDescription(analytics, context),
    generateInterestAlignmentDescription(analytics, context),
    generateOrientationSnapshotDescription(analytics, context),
    generateInterestDiscoveryDescription(analytics, context),
    generateFoundationReadinessDescription(analytics, context),
    generateResourceSearches(analytics, context),
  ]);
  
  return {
    media_orientation: mediaOrientation,
    communication_discovery: communicationDiscovery,
    creative_exploration: creativeExploration,
    resilience_awareness: resilienceAwareness,
    structure_needs: structureNeeds,
    interest_alignment: interestAlignment,
    orientation_snapshot: orientationSnapshot,
    interest_discovery: interestDiscovery,
    foundation_readiness: foundationReadiness,
    resourceSearches,
  };
}

