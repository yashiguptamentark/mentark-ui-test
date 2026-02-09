/**
 * B.Sc Computer Science Year 1 AI Language Layer
 * 
 * Generates AI-powered descriptions for B.Sc CS Year-1 analytics.
 * Focus: Computational foundation, debugging resilience, learning adaptation, career awareness.
 * 
 * TONE: Reassuring + honest (no urgency, normalize uncertainty)
 * 
 * Uses BBA ensemble pattern: OpenAI (primary) + Gemini (enrichment)
 */

import { AIGateway } from '../orchestration/aiGateway';
import { BScCsY1Analytics, BScCsY1Signals } from '../analytics/bsc-cs-y1-analytics';
import { buildBScCsY1AIContext, BScCsY1AIContext } from './bscCsY1AIContextBuilder';
import { StructuredDescription } from './commerceY2AILanguageLayer';
import { executeEnsemblePattern, validateAndNormalizeGeminiOutput } from './multiModelSynthesis';
import { selectAIModel, AITaskType } from './aiModelRouter';
import { logger } from '../utils/logger';
import { parseAIJSON } from './jsonHelper';
import { executeParallel, type ParallelTask } from './parallelExecution';
import { 
  transformToCSMentorTone, 
  injectCSExample, 
  addCSMarketDataInsights,
  combineTransformedDescription,
  type StructuredDescription as CSTructuredDescription 
} from './csToneTransformer';

// Use CSTructuredDescription for tone transformer, StructuredDescription for main interface
type StructuredDescriptionForTone = CSTructuredDescription;
import { getCSMarketData } from './csPerplexityResearch';

// Re-export StructuredDescription for use in other files
export type { StructuredDescription };

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface BScCsY1AIDescriptions {
  computational_foundation: {
    summary: string;
    structured: StructuredDescription;
  };
  debugging_problem_solving: {
    summary: string;
    structured: StructuredDescription;
  };
  learning_adaptation: {
    summary: string;
    structured: StructuredDescription;
  };
  career_orientation: {
    summary: string;
    structured: StructuredDescription;
  };
  financial_reality: {
    summary: string;
    structured: StructuredDescription;
  };
  intrinsic_motivation: {
    summary: string;
    structured: StructuredDescription;
  };
  confidence_self_perception: {
    summary: string;
    structured: StructuredDescription;
  };
  resource_opportunity: {
    summary: string;
    structured: StructuredDescription;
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

// =====================================================
// AI DESCRIPTION GENERATORS
// =====================================================

/**
 * Enhanced helper function with structured responses, tone transformation, and Perplexity
 * Uses race strategy (non-critical) for Year 1
 */
async function generateEnhancedCSDescriptionY1(
  basePrompt: string,
  fallbackSummary: string,
  context: BScCsY1AIContext,
  category: string,
  usePerplexity: boolean = false
): Promise<{ summary: string; structured: StructuredDescription }> {
  try {
    // Layer 0: Perplexity for Career Awareness (if applicable)
    if (usePerplexity && category === 'career_orientation') {
      try {
        const marketData = await getCSMarketData(`B.Sc. CS Year 1 career awareness`, 1);
        if (marketData) {
          const enhancedPrompt = `${basePrompt}\n\nMARKET DATA CONTEXT: ${JSON.stringify(marketData)}`;
          basePrompt = enhancedPrompt;
        }
      } catch (perplexityError) {
        logger.warn('[BScCsY1] Perplexity Layer 0 failed, continuing with base prompt', { error: (perplexityError as Error).message });
      }
    }

    // Race strategy: gpt-4o-mini + gemini-2.5-flash
    const gateway = new AIGateway();
    const tasks: Array<ParallelTask<string>> = [
      {
        name: 'gemini-2.5-flash',
        execute: async () => {
          const response = await gateway.callAI({
            prompt: basePrompt,
            provider: 'gemini',
            model: 'gemini-2.5-flash',
            role: 'explanation',
          });
          return response.content || '';
        },
      },
      {
        name: 'gpt-4o-mini',
        execute: async () => {
          const response = await gateway.callAI({
            prompt: basePrompt,
            provider: 'openai',
            model: 'gpt-4o-mini',
            role: 'explanation',
          });
          return response.content || '';
        },
      },
    ];

    const result = await executeParallel(tasks, 'race');

    if (result.success && result.data) {
      // Parse JSON with robust parsing
      const parsed = parseAIJSON<{ summary: string; structured: StructuredDescriptionForTone }>(result.data);
      
      if (parsed && parsed.summary && parsed.structured) {
        // Validate structured description
        if (validateStructuredDescription(parsed.structured)) {
          // Transform tone
          const transformed = transformToCSMentorTone(parsed.structured, {
            year: 1,
            category,
            studentArchetype: context.learning_patterns.cs_archetype,
          });

          // Inject example if available
          let enhancedSummary = parsed.summary;
          if (category) {
            enhancedSummary = injectCSExample(enhancedSummary, 1, category);
          }

          // Add market data insights if available
          if (usePerplexity) {
            const marketData = await getCSMarketData();
            enhancedSummary = addCSMarketDataInsights(enhancedSummary, marketData);
          }

          return {
            summary: enhancedSummary,
            structured: parsed.structured,
          };
        }
      }
    }

    // Fallback
    logger.warn(`[BScCsY1] Failed to generate enhanced description for ${category}, using fallback`);
    return getCompleteFallbackY1(category);
  } catch (error) {
    logger.error(`[BScCsY1] Error generating enhanced description for ${category}`, error);
    return getCompleteFallbackY1(category);
  }
}

/**
 * Complete fallback for Year 1
 */
function getCompleteFallbackY1(category: string): { summary: string; structured: StructuredDescription } {
  const fallbacks: Record<string, { summary: string; structured: StructuredDescription }> = {
    computational_foundation: {
      summary: 'Your computational foundation is forming. This is normal in Year 1. Focus on building strong basics in programming and problem-solving.',
      structured: {
        what_this_means: ['Your foundation patterns are developing', 'This is expected in first year', 'Focus on building core skills'],
        who_typically_shows_this: ['Year 1 CS students', 'Students building programming fundamentals', 'Those exploring CS for the first time'],
        what_it_typically_indicates: ['Normal learning progression', 'Foundation building phase', 'Exploration stage'],
        what_to_be_mindful_of: ['Don\'t compare yourself to others', 'Focus on understanding, not speed', 'Practice regularly'],
        how_it_can_evolve: ['With consistent practice', 'Through project work', 'By solving problems regularly'],
      },
    },
    career_orientation: {
      summary: 'Your career orientation is developing. Year 1 is about exploration. Take time to understand different CS paths.',
      structured: {
        what_this_means: ['Career clarity develops over time', 'Year 1 is exploration phase', 'Multiple paths are available'],
        who_typically_shows_this: ['Year 1 students exploring options', 'Those unsure about specialization', 'Students building awareness'],
        what_it_typically_indicates: ['Normal exploration phase', 'Building career awareness', 'Discovering interests'],
        what_to_be_mindful_of: ['Don\'t rush career decisions', 'Explore different areas', 'Talk to seniors and professionals'],
        how_it_can_evolve: ['Through internships and projects', 'By learning about different roles', 'With exposure to industry'],
      },
    },
  };

  // Add more fallbacks
  fallbacks.debugging_problem_solving = {
    summary: 'Your debugging skills are developing. This is normal in Year 1. Every developer has spent hours fixing one semicolon.',
    structured: {
      what_this_means: ['Debugging resilience is building', 'This is expected in first year', 'Focus on systematic problem-solving'],
      who_typically_shows_this: ['Year 1 CS students', 'Those learning to debug', 'Students building problem-solving skills'],
      what_it_typically_indicates: ['Normal learning progression', 'Building debugging skills', 'Developing resilience'],
      what_to_be_mindful_of: ['Don\'t get frustrated with errors', 'Use Stack Overflow and documentation', 'Practice debugging regularly'],
      how_it_can_evolve: ['With consistent practice', 'Through project work', 'By solving problems regularly'],
    },
  };
  fallbacks.learning_adaptation = {
    summary: 'Your learning adaptation is developing. Year 1 is about finding your learning style in CS.',
    structured: {
      what_this_means: ['Learning patterns are forming', 'Year 1 is exploration phase', 'Different learning styles work'],
      who_typically_shows_this: ['Year 1 students finding their style', 'Those adapting to CS learning', 'Students exploring methods'],
      what_it_typically_indicates: ['Normal adaptation phase', 'Building learning strategies', 'Discovering effective methods'],
      what_to_be_mindful_of: ['Find what works for you', 'Try different learning methods', 'Don\'t compare learning speeds'],
      how_it_can_evolve: ['Through experimentation', 'By trying different approaches', 'With practice and reflection'],
    },
  };
  fallbacks.financial_reality = {
    summary: 'Financial considerations are part of career planning. Year 1 is about understanding options.',
    structured: {
      what_this_means: ['Financial awareness is developing', 'Year 1 is planning phase', 'Multiple paths available'],
      who_typically_shows_this: ['Year 1 students planning ahead', 'Those considering financial factors', 'Students building awareness'],
      what_it_typically_indicates: ['Normal planning phase', 'Building financial awareness', 'Considering options'],
      what_to_be_mindful_of: ['Understand different paths', 'Consider financial factors', 'Plan for long-term'],
      how_it_can_evolve: ['Through research and planning', 'By understanding options', 'With financial awareness'],
    },
  };
  fallbacks.intrinsic_motivation = {
    summary: 'Your motivation patterns are developing. Year 1 is about discovering what drives you in CS.',
    structured: {
      what_this_means: ['Motivation sources are forming', 'Year 1 is discovery phase', 'Different motivations work'],
      who_typically_shows_this: ['Year 1 students finding motivation', 'Those discovering interests', 'Students building passion'],
      what_it_typically_indicates: ['Normal discovery phase', 'Building intrinsic motivation', 'Finding what drives you'],
      what_to_be_mindful_of: ['Find what excites you', 'Build projects you care about', 'Stay curious'],
      how_it_can_evolve: ['Through exploration', 'By building meaningful projects', 'With continued engagement'],
    },
  };
  fallbacks.confidence_self_perception = {
    summary: 'Your confidence is developing. Year 1 is about building self-belief in CS.',
    structured: {
      what_this_means: ['Confidence patterns are forming', 'Year 1 is building phase', 'Confidence grows with practice'],
      who_typically_shows_this: ['Year 1 students building confidence', 'Those overcoming self-doubt', 'Students developing self-belief'],
      what_it_typically_indicates: ['Normal confidence building', 'Developing self-perception', 'Building belief in abilities'],
      what_to_be_mindful_of: ['Don\'t compare yourself to others', 'Focus on your progress', 'Celebrate small wins'],
      how_it_can_evolve: ['With consistent practice', 'Through project success', 'By building skills'],
    },
  };
  fallbacks.resource_opportunity = {
    summary: 'Resource awareness is developing. Year 1 is about discovering available opportunities.',
    structured: {
      what_this_means: ['Resource patterns are forming', 'Year 1 is exploration phase', 'Multiple resources available'],
      who_typically_shows_this: ['Year 1 students exploring resources', 'Those discovering opportunities', 'Students building awareness'],
      what_it_typically_indicates: ['Normal exploration phase', 'Building resource awareness', 'Discovering opportunities'],
      what_to_be_mindful_of: ['Explore different resources', 'Use online platforms', 'Join coding communities'],
      how_it_can_evolve: ['Through exploration', 'By using resources', 'With continued engagement'],
    },
  };

  return fallbacks[category] || {
    summary: 'Analysis in progress. Continue building your CS skills.',
    structured: {
      what_this_means: ['Patterns are being analyzed', 'This is normal', 'Continue learning'],
      who_typically_shows_this: ['CS students', 'Those building skills', 'Learners'],
      what_it_typically_indicates: ['Ongoing development', 'Learning phase', 'Growth stage'],
      what_to_be_mindful_of: ['Keep practicing', 'Stay curious', 'Build projects'],
      how_it_can_evolve: ['With consistent effort', 'Through practice', 'By building projects'],
    },
  };
}

/**
 * Generate computational foundation description
 */
async function generateComputationalFoundationDescription(
  analytics: BScCsY1Analytics,
  context: BScCsY1AIContext,
  aiGateway: AIGateway
): Promise<BScCsY1AIDescriptions['computational_foundation']> {
  const prompt = `You are helping a B.Sc Computer Science Year-1 student understand their computational foundation in India.

CRITICAL RULES (YEAR-1 SPECIFIC):
- Do NOT recommend, predict outcomes, or guarantee success
- Use REASSURING + HONEST tone (normalize uncertainty, no urgency)
- NO urgency language (avoid "must", "should", "act now")
- NO comparison language (avoid "better than", "worse than", "behind others")
- Explain what this foundation pattern typically means for Year-1 CS students
- Use neutral, factual, non-promotional language
- Focus on explaining patterns, not making predictions
- Remember: Year-1 is about foundation formation and exploration

STUDENT CONTEXT:
- Computational Foundation: ${analytics.computational_foundation}
- Foundation Band: ${context.foundation_profile.computational_foundation_band}
- Foundation Score: ${analytics.indices.computational_foundation_score}%
- Learning Style: ${context.learning_patterns.learning_style}
- CS Archetype: ${context.learning_patterns.cs_archetype}
- Abstraction Handling: ${context.learning_patterns.abstraction_handling}
- Confidence Score: ${(context.confidence_score * 100).toFixed(0)}%
- Year: 1 (First year of B.Sc CS - foundation and exploration phase)

CORE INDICES:
- Computational Foundation: ${analytics.indices.computational_foundation_score}%
- Debugging Resilience: ${analytics.indices.debugging_resilience_score}%
- Learning Adaptation: ${analytics.indices.learning_adaptation_score}%
- Foundation Readiness: ${analytics.foundation_readiness.score}%

YEAR-1 CONTEXT: First year is about building computational thinking, programming fundamentals, and problem-solving approaches. Uncertainty is normal and expected at this stage.

TASK:
Generate a brief summary (2-3 sentences) and a structured 5-section explanation of what this computational foundation means for a B.Sc CS Year-1 student in India.

Return ONLY valid JSON:
{
  "summary": "Brief 2-3 sentence summary",
  "structured": {
    "what_this_means": ["point 1", "point 2", "point 3"],
    "who_typically_shows_this": ["point 1", "point 2", "point 3"],
    "what_it_typically_indicates": ["point 1", "point 2", "point 3"],
    "what_to_be_mindful_of": ["point 1", "point 2", "point 3"],
    "how_it_can_evolve": ["point 1", "point 2", "point 3"]
  }
}

Be factual, neutral, reassuring, and respectful. No motivational language, no promises, no predictions, NO URGENCY. Focus on B.Sc CS Year-1 student context in India.`;

  return generateEnhancedCSDescriptionY1(prompt, 'Your computational foundation is forming. This is normal in Year 1.', context, 'computational_foundation', false);
}

/**
 * Generate debugging and problem-solving description
 */
async function generateDebuggingProblemSolvingDescription(
  analytics: BScCsY1Analytics,
  context: BScCsY1AIContext,
  aiGateway: AIGateway
): Promise<BScCsY1AIDescriptions['debugging_problem_solving']> {
  const prompt = `You are helping a B.Sc Computer Science Year-1 student understand their debugging and problem-solving resilience in India.

CRITICAL RULES (YEAR-1 SPECIFIC):
- Do NOT recommend, predict outcomes, or guarantee success
- Use REASSURING + HONEST tone (normalize uncertainty, no urgency)
- NO urgency language
- NO comparison language
- Explain what this debugging pattern typically means for Year-1 CS students
- Use neutral, factual, non-promotional language

STUDENT CONTEXT:
- Debugging & Problem-Solving: ${analytics.debugging_problem_solving}
- Debugging Resilience Band: ${context.foundation_profile.debugging_resilience_band}
- Debugging Resilience Score: ${analytics.indices.debugging_resilience_score}%
- Debugging Approach: ${context.learning_patterns.debugging_approach}
- Confidence Score: ${(context.confidence_score * 100).toFixed(0)}%
- Year: 1 (First year of B.Sc CS)

CORE INDICES:
- Debugging Resilience: ${analytics.indices.debugging_resilience_score}%
- Problem Persistence: ${(analytics.signals.problem_persistence * 100).toFixed(0)}%
- Systematic Debugging: ${(analytics.signals.systematic_debugging * 100).toFixed(0)}%
- Error Recovery: ${(analytics.signals.error_recovery * 100).toFixed(0)}%

TASK:
Generate a brief summary (2-3 sentences) and a structured 5-section explanation.

Return ONLY valid JSON:
{
  "summary": "Brief 2-3 sentence summary",
  "structured": {
    "what_this_means": ["point 1", "point 2", "point 3"],
    "who_typically_shows_this": ["point 1", "point 2", "point 3"],
    "what_it_typically_indicates": ["point 1", "point 2", "point 3"],
    "what_to_be_mindful_of": ["point 1", "point 2", "point 3"],
    "how_it_can_evolve": ["point 1", "point 2", "point 3"]
  }
}

Be factual, neutral, reassuring. No urgency, no predictions. Focus on B.Sc CS Year-1 student context in India.`;

  return generateEnhancedCSDescriptionY1(prompt, 'Your debugging skills are developing. This is normal in Year 1.', context, 'debugging_problem_solving', false);
}

/**
 * Generate learning adaptation description
 */
async function generateLearningAdaptationDescription(
  analytics: BScCsY1Analytics,
  context: BScCsY1AIContext,
  aiGateway: AIGateway
): Promise<BScCsY1AIDescriptions['learning_adaptation']> {
  const prompt = `You are helping a B.Sc Computer Science Year-1 student understand their learning adaptation patterns in India.

CRITICAL RULES (YEAR-1 SPECIFIC):
- Do NOT recommend, predict outcomes, or guarantee success
- Use REASSURING + HONEST tone (normalize uncertainty, no urgency)
- NO urgency language
- NO comparison language
- Explain what this learning pattern typically means for Year-1 CS students

STUDENT CONTEXT:
- Learning Adaptation: ${analytics.learning_adaptation}
- Learning Adaptation Band: ${context.foundation_profile.learning_adaptation_band}
- Learning Adaptation Score: ${analytics.indices.learning_adaptation_score}%
- Dominant Learning Style: ${context.learning_patterns.learning_style}
- CS Archetype: ${context.learning_patterns.cs_archetype}
- Year: 1 (First year of B.Sc CS)

TASK:
Generate a brief summary (2-3 sentences) and a structured 5-section explanation.

Return ONLY valid JSON:
{
  "summary": "Brief 2-3 sentence summary",
  "structured": {
    "what_this_means": ["point 1", "point 2", "point 3"],
    "who_typically_shows_this": ["point 1", "point 2", "point 3"],
    "what_it_typically_indicates": ["point 1", "point 2", "point 3"],
    "what_to_be_mindful_of": ["point 1", "point 2", "point 3"],
    "how_it_can_evolve": ["point 1", "point 2", "point 3"]
  }
}

Be factual, neutral, reassuring. No urgency, no predictions. Focus on B.Sc CS Year-1 student context in India.`;

  return generateEnhancedCSDescriptionY1(prompt, 'Your learning adaptation is developing. Year 1 is about finding your learning style.', context, 'learning_adaptation', false);
}

/**
 * Generate career orientation description (with Perplexity integration)
 */
async function generateCareerOrientationDescription(
  analytics: BScCsY1Analytics,
  context: BScCsY1AIContext,
  aiGateway: AIGateway
): Promise<BScCsY1AIDescriptions['career_orientation']> {
  const prompt = `You are helping a B.Sc Computer Science Year-1 student understand their career orientation in India.

CRITICAL RULES (YEAR-1 SPECIFIC):
- Do NOT recommend, predict outcomes, or guarantee success
- Use REASSURING + HONEST tone (normalize uncertainty, no urgency)
- NO urgency language
- NO comparison language
- Explain what this career orientation pattern typically means for Year-1 CS students

STUDENT CONTEXT:
- Career Orientation: ${analytics.career_orientation}
- Career Clarity Band: ${context.foundation_profile.learning_adaptation_band}
- Career Clarity Score: ${analytics.indices.career_clarity}%
- Top Career Clusters: ${context.career_alignment.top_clusters.map(c => c.cluster_id).join(', ')}
- Research vs Industry Clarity: ${context.career_alignment.research_vs_industry_clarity}
- Higher Studies Interest: ${context.career_alignment.higher_studies_interest}
- Year: 1 (First year of B.Sc CS - exploration phase)

TASK:
Generate a brief summary (2-3 sentences) and a structured 5-section explanation.

Return ONLY valid JSON:
{
  "summary": "Brief 2-3 sentence summary",
  "structured": {
    "what_this_means": ["point 1", "point 2", "point 3"],
    "who_typically_shows_this": ["point 1", "point 2", "point 3"],
    "what_it_typically_indicates": ["point 1", "point 2", "point 3"],
    "what_to_be_mindful_of": ["point 1", "point 2", "point 3"],
    "how_it_can_evolve": ["point 1", "point 2", "point 3"]
  }
}

Be factual, neutral, reassuring. No urgency, no predictions. Focus on B.Sc CS Year-1 student context in India.`;

  return generateEnhancedCSDescriptionY1(prompt, 'Your career orientation is developing. Year 1 is about exploration.', context, 'career_orientation', true);
}

/**
 * Generate financial reality description
 */
async function generateFinancialRealityDescription(
  analytics: BScCsY1Analytics,
  context: BScCsY1AIContext,
  aiGateway: AIGateway
): Promise<BScCsY1AIDescriptions['financial_reality']> {
  const prompt = `You are helping a B.Sc Computer Science Year-1 student understand their financial reality context in India.

CRITICAL RULES (YEAR-1 SPECIFIC):
- Do NOT recommend, predict outcomes, or guarantee success
- Use REASSURING + HONEST tone (normalize uncertainty, no urgency)
- NO urgency language
- NO comparison language
- Be sensitive and respectful about financial constraints
- Explain what this financial pattern typically means for Year-1 CS students

STUDENT CONTEXT:
- Financial Reality: ${analytics.financial_reality}
- Financial Pressure Band: ${context.constraint_profile.financial_band}
- Financial Pressure Index: ${analytics.indices.financial_pressure_index}%
- Resource Access: ${context.constraint_profile.resource_access}
- Family Support: ${context.constraint_profile.family_support}
- Opportunity Accessibility: ${context.constraint_profile.opportunity_accessibility}
- Year: 1 (First year of B.Sc CS)

TASK:
Generate a brief summary (2-3 sentences) and a structured 5-section explanation.

Return ONLY valid JSON:
{
  "summary": "Brief 2-3 sentence summary",
  "structured": {
    "what_this_means": ["point 1", "point 2", "point 3"],
    "who_typically_shows_this": ["point 1", "point 2", "point 3"],
    "what_it_typically_indicates": ["point 1", "point 2", "point 3"],
    "what_to_be_mindful_of": ["point 1", "point 2", "point 3"],
    "how_it_can_evolve": ["point 1", "point 2", "point 3"]
  }
}

Be factual, neutral, reassuring, and sensitive. No urgency, no predictions. Focus on B.Sc CS Year-1 student context in India.`;

  return generateEnhancedCSDescriptionY1(prompt, 'Financial considerations are part of career planning. Year 1 is about understanding options.', context, 'financial_reality', false);
}

/**
 * Generate intrinsic motivation description
 */
async function generateIntrinsicMotivationDescription(
  analytics: BScCsY1Analytics,
  context: BScCsY1AIContext,
  aiGateway: AIGateway
): Promise<BScCsY1AIDescriptions['intrinsic_motivation']> {
  const prompt = `You are helping a B.Sc Computer Science Year-1 student understand their intrinsic motivation patterns in India.

CRITICAL RULES (YEAR-1 SPECIFIC):
- Do NOT recommend, predict outcomes, or guarantee success
- Use REASSURING + HONEST tone (normalize uncertainty, no urgency)
- NO urgency language
- NO comparison language
- Explain what this motivation pattern typically means for Year-1 CS students

STUDENT CONTEXT:
- Intrinsic Motivation: ${analytics.intrinsic_motivation_text}
- Motivation Band: ${analytics.indices.motivation_band}
- Intrinsic Motivation Score: ${analytics.indices.intrinsic_motivation}%
- Choice Clarity: ${(analytics.signals.choice_clarity * 100).toFixed(0)}%
- Career Optimism: ${(analytics.signals.career_optimism * 100).toFixed(0)}%
- Year: 1 (First year of B.Sc CS)

TASK:
Generate a brief summary (2-3 sentences) and a structured 5-section explanation.

Return ONLY valid JSON:
{
  "summary": "Brief 2-3 sentence summary",
  "structured": {
    "what_this_means": ["point 1", "point 2", "point 3"],
    "who_typically_shows_this": ["point 1", "point 2", "point 3"],
    "what_it_typically_indicates": ["point 1", "point 2", "point 3"],
    "what_to_be_mindful_of": ["point 1", "point 2", "point 3"],
    "how_it_can_evolve": ["point 1", "point 2", "point 3"]
  }
}

Be factual, neutral, reassuring. No urgency, no predictions. Focus on B.Sc CS Year-1 student context in India.`;

  return generateEnhancedCSDescriptionY1(prompt, 'Your motivation patterns are developing. Year 1 is about discovering what drives you.', context, 'intrinsic_motivation', false);
}

/**
 * Generate confidence and self-perception description
 */
async function generateConfidenceSelfPerceptionDescription(
  analytics: BScCsY1Analytics,
  context: BScCsY1AIContext,
  aiGateway: AIGateway
): Promise<BScCsY1AIDescriptions['confidence_self_perception']> {
  const prompt = `You are helping a B.Sc Computer Science Year-1 student understand their confidence and self-perception patterns in India.

CRITICAL RULES (YEAR-1 SPECIFIC):
- Do NOT recommend, predict outcomes, or guarantee success
- Use REASSURING + HONEST tone (normalize uncertainty, no urgency)
- NO urgency language
- NO comparison language
- Be sensitive about confidence issues
- Explain what this confidence pattern typically means for Year-1 CS students

STUDENT CONTEXT:
- Confidence & Self-Perception: ${analytics.confidence_self_perception}
- Confidence Band: ${context.foundation_profile.confidence_band}
- Confidence Score: ${analytics.indices.confidence_score}%
- Programming Confidence: ${(analytics.signals.programming_confidence * 100).toFixed(0)}%
- Academic Confidence: ${(analytics.signals.academic_confidence * 100).toFixed(0)}%
- Year: 1 (First year of B.Sc CS)

TASK:
Generate a brief summary (2-3 sentences) and a structured 5-section explanation.

Return ONLY valid JSON:
{
  "summary": "Brief 2-3 sentence summary",
  "structured": {
    "what_this_means": ["point 1", "point 2", "point 3"],
    "who_typically_shows_this": ["point 1", "point 2", "point 3"],
    "what_it_typically_indicates": ["point 1", "point 2", "point 3"],
    "what_to_be_mindful_of": ["point 1", "point 2", "point 3"],
    "how_it_can_evolve": ["point 1", "point 2", "point 3"]
  }
}

Be factual, neutral, reassuring, and sensitive. No urgency, no predictions. Focus on B.Sc CS Year-1 student context in India.`;

  return generateEnhancedCSDescriptionY1(prompt, 'Your confidence is developing. Year 1 is about building self-belief in CS.', context, 'confidence_self_perception', false);
}

/**
 * Generate resource and opportunity description
 */
async function generateResourceOpportunityDescription(
  analytics: BScCsY1Analytics,
  context: BScCsY1AIContext,
  aiGateway: AIGateway
): Promise<BScCsY1AIDescriptions['resource_opportunity']> {
  const prompt = `You are helping a B.Sc Computer Science Year-1 student understand their resource and opportunity access in India.

CRITICAL RULES (YEAR-1 SPECIFIC):
- Do NOT recommend, predict outcomes, or guarantee success
- Use REASSURING + HONEST tone (normalize uncertainty, no urgency)
- NO urgency language
- NO comparison language
- Be sensitive about resource constraints
- Explain what this resource pattern typically means for Year-1 CS students

STUDENT CONTEXT:
- Resource & Opportunity: ${analytics.resource_opportunity}
- Resource Band: ${analytics.indices.resource_band}
- Resource Opportunity Score: ${analytics.indices.resource_opportunity_score}%
- Resource Access: ${context.constraint_profile.resource_access}
- Opportunity Accessibility: ${context.constraint_profile.opportunity_accessibility}
- Geographic Flexibility: ${(analytics.signals.geographic_flexibility * 100).toFixed(0)}%
- Year: 1 (First year of B.Sc CS)

TASK:
Generate a brief summary (2-3 sentences) and a structured 5-section explanation.

Return ONLY valid JSON:
{
  "summary": "Brief 2-3 sentence summary",
  "structured": {
    "what_this_means": ["point 1", "point 2", "point 3"],
    "who_typically_shows_this": ["point 1", "point 2", "point 3"],
    "what_it_typically_indicates": ["point 1", "point 2", "point 3"],
    "what_to_be_mindful_of": ["point 1", "point 2", "point 3"],
    "how_it_can_evolve": ["point 1", "point 2", "point 3"]
  }
}

Be factual, neutral, reassuring, and sensitive. No urgency, no predictions. Focus on B.Sc CS Year-1 student context in India.`;

  return generateEnhancedCSDescriptionY1(prompt, 'Resource awareness is developing. Year 1 is about discovering available opportunities.', context, 'resource_opportunity', false);
}

// =====================================================
// MAIN ORCHESTRATOR
// =====================================================

/**
 * Generate all B.Sc CS Year 1 AI descriptions
 */
export async function generateAllBScCsY1AIDescriptions(
  analytics: BScCsY1Analytics,
  signals: BScCsY1Signals
): Promise<BScCsY1AIDescriptions> {
  try {
    const context = buildBScCsY1AIContext(analytics, signals);
    const aiGateway = new AIGateway();

    const [
      computational_foundation,
      debugging_problem_solving,
      learning_adaptation,
      career_orientation,
      financial_reality,
      intrinsic_motivation,
      confidence_self_perception,
      resource_opportunity,
    ] = await Promise.all([
      generateComputationalFoundationDescription(analytics, context, aiGateway),
      generateDebuggingProblemSolvingDescription(analytics, context, aiGateway),
      generateLearningAdaptationDescription(analytics, context, aiGateway),
      generateCareerOrientationDescription(analytics, context, aiGateway),
      generateFinancialRealityDescription(analytics, context, aiGateway),
      generateIntrinsicMotivationDescription(analytics, context, aiGateway),
      generateConfidenceSelfPerceptionDescription(analytics, context, aiGateway),
      generateResourceOpportunityDescription(analytics, context, aiGateway),
    ]);
    
    return {
      computational_foundation,
      debugging_problem_solving,
      learning_adaptation,
      career_orientation,
      financial_reality,
      intrinsic_motivation,
      confidence_self_perception,
      resource_opportunity,
    };
  } catch (error) {
    logger.error('[BScCsY1AI] Error generating descriptions', error as Error);
    // Return complete fallback instead of throwing
    return {
      computational_foundation: getCompleteFallbackY1('computational_foundation'),
      debugging_problem_solving: getCompleteFallbackY1('debugging_problem_solving'),
      learning_adaptation: getCompleteFallbackY1('learning_adaptation'),
      career_orientation: getCompleteFallbackY1('career_orientation'),
      financial_reality: getCompleteFallbackY1('financial_reality'),
      intrinsic_motivation: getCompleteFallbackY1('intrinsic_motivation'),
      confidence_self_perception: getCompleteFallbackY1('confidence_self_perception'),
      resource_opportunity: getCompleteFallbackY1('resource_opportunity'),
    };
  }
}

