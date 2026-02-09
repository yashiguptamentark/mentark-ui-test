/**
 * B.Sc Biology Year 3 AI Language Layer
 * Multi-model ensemble: OpenAI (empathy, career guidance) + Gemini (technical, factual) + Perplexity (market data)
 * Enhanced with: Parallel execution, Math injection, Schema validation, Consensus for critical
 * NEW: Full 7-layer architecture, conversational tone, real-life examples, robust JSON parsing
 * Tone: Directive, urgent - "Decision time is NOW"
 * Year 3 Focus: Specialization Clarity, Competitive Exams, Financial Reality, Career Commitment
 */

import { AIGateway } from '../orchestration/aiGateway';
import { BScBiologyY3Analytics, BScBiologyY3Signals } from '../analytics/bsc-biology-y3-analytics';
import { buildBScBiologyY3AIContext, BScBiologyY3AIContext } from './bscBiologyY3AIContextBuilder';
import { StructuredDescription } from './commerceY2AILanguageLayer';
import { executeEnsemblePattern, validateAndNormalizeGeminiOutput } from './multiModelSynthesis';
import { selectAIModel, AITaskType } from './aiModelRouter';
import { logger } from '../utils/logger';
import { executeParallel, type ParallelTask } from './parallelExecution';
import { validateAndRepair } from './repairAgent';
import { z } from 'zod';
import { parseAIJSON } from './jsonHelper';
import {
  transformToBiologyMentorTone,
  injectBiologyExample,
  addBiologyMarketDataInsights,
  combineBiologyTransformedDescription,
} from './biologyToneTransformer';
import {
  getBiologyMarketData,
  getGateLifeSciencesData,
  getCsirNetLifeSciencesData,
  getBiologyMastersVsJobData
} from './biologyPerplexityResearch';

// =====================================================
// TYPE DEFINITIONS & SCHEMAS
// =====================================================

// Define a simple schema for Year 3 text responses
const TextResponseSchema = z.string().min(50); // Expecting a string of at least 50 characters

/**
 * Build profile context string for personalization
 */
function buildProfileContextString(profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }): string {
  if (!profile) return '';

  const parts = [];
  if (profile.full_name) parts.push(`Name: ${profile.full_name}`);
  if (profile.gender) parts.push(`Gender: ${profile.gender}`);
  if (profile.city_name && profile.city_state) {
    parts.push(`Location: ${profile.city_name}, ${profile.city_state}`);
  } else if (profile.city_name) {
    parts.push(`Location: ${profile.city_name}`);
  }
  if (profile.college_name) parts.push(`College: ${profile.college_name}`);
  if (profile.institution_name) parts.push(`Institution: ${profile.institution_name}`);

  return parts.length > 0 ? `\nSTUDENT PROFILE:\n${parts.join('\n')}\n` : '';
}

// Structured description schema
const StructuredDescriptionSchema = z.object({
  what_this_means: z.array(z.string()).min(1),
  who_typically_shows_this: z.array(z.string()).min(1),
  what_it_indicates: z.array(z.string()).min(1),
  what_to_be_mindful_of: z.array(z.string()).min(1),
  how_it_can_evolve: z.array(z.string()).min(1),
});

/**
 * Enhanced helper function with full 7-layer architecture for Year 3
 * Uses gpt-4o + gemini-2.5-pro with consensus/race + Perplexity + tone transformation
 * Critical decisions: Specialization, GATE/CSIR-NET, Financial, Masters vs Job, Career Path
 */
async function generateEnhancedBiologyDescriptionY3(
  basePrompt: string,
  fallbackSummary: string,
  context: BScBiologyY3AIContext,
  category: string,
  isCritical: boolean = false,
  perplexityType?: 'market' | 'gate' | 'csir' | 'masters_vs_job'
): Promise<string> {
  try {
    // Step 1: Generate structured description with parallel execution
    const structuredPrompt = `${basePrompt}

**CRITICAL: Return response as a JSON object with this exact structure:**
{
  "what_this_means": ["2-3 bullet points explaining what this pattern means"],
  "who_typically_shows_this": ["1-2 examples of students who show this pattern"],
  "what_it_indicates": ["2-3 insights about their biology journey and readiness"],
  "what_to_be_mindful_of": ["1-2 cautions or urgent things to address"],
  "how_it_can_evolve": ["1-2 paths forward based on their decisions"]
}

**Return ONLY the JSON object, no markdown, no explanation.**`;

    const gateway = new AIGateway();

    // Always use gpt-4o + gemini-2.5-pro for Year 3
    // Critical decisions use consensus, others use race
    const tasks: Array<ParallelTask<string>> = [
      {
        name: 'gpt-4o',
        execute: async () => {
          const response = await gateway.callAI({
            prompt: structuredPrompt,
            provider: 'openai',
            model: 'gpt-4o',
            role: 'narrative',
          });
          return response.content || '';
        },
      },
      {
        name: 'gemini-2.5-pro',
        execute: async () => {
          const response = await gateway.callAI({
            prompt: structuredPrompt,
            provider: 'gemini',
            model: 'gemini-2.5-pro',
            role: 'narrative',
          });
          return response.content || '';
        },
      },
    ];

    const parallelResult = await executeParallel(tasks, isCritical ? 'consensus' : 'race');

    if (!parallelResult.success || !parallelResult.data) {
      logger.error('[BioY3Enhanced] All parallel tasks failed, using fallback');
      return fallbackSummary;
    }

    // Step 2: Parse JSON with robust parsing
    const parsed = parseAIJSON<StructuredDescription>(parallelResult.data);
    if (!parsed) {
      logger.error('[BioY3Enhanced] Failed to parse JSON, using fallback');
      return fallbackSummary;
    }

    // Step 3: Transform to conversational tone (urgent, directive for Year 3)
    const transformed = transformToBiologyMentorTone(
      parsed,
      {
        year: 3,
        category,
        studentArchetype: context.specialization_profile?.specialization_affinity?.[0] || 'Exploring',
        financialPressure: context.financial_profile?.feasibility_band as 'low' | 'moderate' | 'high',
      }
    );

    // Step 4: Combine into final narrative
    let finalDescription = combineBiologyTransformedDescription(transformed);

    // Step 5: Inject biology example (Year 3 specific)
    finalDescription = injectBiologyExample(finalDescription, 3, category);

    // Step 6: Add Perplexity data based on type
    if (perplexityType) {
      let perplexityData: string = '';

      if (perplexityType === 'gate') {
        const gateData = await getGateLifeSciencesData();
        if (gateData) {
          perplexityData = `\n\n🎯 **GATE Life Sciences Reality Check:** Recent cutoffs: ${gateData.recent_cutoffs}. Success rate: ${gateData.success_rate}. Top institutes: ${gateData.top_institutes.slice(0, 3).join(', ')}. Preparation timeline: ${gateData.preparation_timeline}.`;
        }
      } else if (perplexityType === 'csir') {
        const csirData = await getCsirNetLifeSciencesData();
        if (csirData) {
          perplexityData = `\n\n🎓 **CSIR-NET Life Sciences Reality Check:** JRF cutoff: ${csirData.jrf_cutoff}. LS cutoff: ${csirData.ls_cutoff}. JRF stipend: ${csirData.stipend_amount}. Success rate: ${csirData.success_rate}.`;
        }
      } else if (perplexityType === 'masters_vs_job') {
        perplexityData = `\n\n${await getBiologyMastersVsJobData()}`;
      } else if (perplexityType === 'market') {
        const marketData = await getBiologyMarketData(category, 3);
        finalDescription = addBiologyMarketDataInsights(finalDescription, marketData);
      }

      if (perplexityData) {
        finalDescription += perplexityData;
      }
    }

    return finalDescription;
  } catch (error) {
    logger.error('[BioY3Enhanced] Enhanced generation failed', error);
    return fallbackSummary;
  }
}

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface BScBiologyY3AIDescriptions {
  specializationClarity: {
    summary: string;
    structured: StructuredDescription;
  };
  competitiveExamReadiness: {
    summary: string;
    structured: StructuredDescription;
  };
  financialFeasibility: {
    summary: string;
    structured: StructuredDescription;
  };
  careerCommitment: {
    summary: string;
    structured: StructuredDescription;
  };
  applicationReadiness: {
    summary: string;
    structured: StructuredDescription;
  };
  researchVsIndustry: {
    summary: string;
    structured: StructuredDescription;
  };
  pathRecommendations: Array<{
    path_id: string;
    path_name: string;
    summary: string;
    structured: StructuredDescription;
  }>;
  decisionClarity: {
    summary: string;
    structured: StructuredDescription;
  };
  personalizedRecommendations: Array<{
    recommendation: string;
    summary: string;
    structured: StructuredDescription;
  }>;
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
// POST-PROCESSING FILTERS
// =====================================================

function filterStructuredDescription(
  description: StructuredDescription,
  context: BScBiologyY3AIContext
): StructuredDescription {
  const filtered = { ...description };
  
  // If low confidence, remove pressure-heavy language
  if (context.confidence_score < 0.4) {
    filtered.what_to_be_mindful_of = filtered.what_to_be_mindful_of.filter(
      item => !item.toLowerCase().includes('urgent') && 
              !item.toLowerCase().includes('must') &&
              !item.toLowerCase().includes('critical') &&
              !item.toLowerCase().includes('impossible')
    );
  }
  
  // If financial constraints, soften language
  if (context.financial_profile.feasibility_band === 'not_feasible') {
    filtered.what_this_means = filtered.what_this_means.map(item =>
      item.replace(/can't/g, 'may find it challenging to')
          .replace(/won't/g, 'might not')
          .replace(/impossible/g, 'difficult')
    );
  }
  
  return filtered;
}

// =====================================================
// MAIN GENERATION FUNCTION
// =====================================================

/**
 * Generate all AI descriptions for Biology Y3 analytics
 */
export async function generateBScBiologyY3AIDescriptions(
  analytics: BScBiologyY3Analytics,
  signals: BScBiologyY3Signals,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<BScBiologyY3AIDescriptions> {
  const context = buildBScBiologyY3AIContext(analytics, signals, profile);
  
  try {
    const [
      specializationClarity,
      competitiveExamReadiness,
      financialFeasibility,
      careerCommitment,
      applicationReadiness,
      researchVsIndustry,
      pathRecommendations,
      decisionClarity,
      personalizedRecommendations,
      resourceSearches,
    ] = await Promise.all([
      generateSpecializationClarityDescription(analytics, context),
      generateCompetitiveExamReadinessDescription(analytics, context),
      generateFinancialFeasibilityDescription(analytics, context),
      generateCareerCommitmentDescription(analytics, context),
      generateApplicationReadinessDescription(analytics, context),
      generateResearchVsIndustryDescription(analytics, context),
      generatePathRecommendations(analytics, context),
      generateDecisionClarityDescription(analytics, context),
      generatePersonalizedRecommendations(analytics, context),
      generateResourceSearches(analytics, context),
    ]);

    return {
      specializationClarity,
      competitiveExamReadiness,
      financialFeasibility,
      careerCommitment,
      applicationReadiness,
      researchVsIndustry,
      pathRecommendations,
      decisionClarity,
      personalizedRecommendations,
      resourceSearches,
    };
  } catch (error) {
    logger.error('[BScBiologyY3AI] Failed to generate descriptions', error);
    throw error;
  }
}

// =====================================================
// INDIVIDUAL GENERATION FUNCTIONS
// =====================================================

/**
 * Generate specialization clarity description
 */
async function generateSpecializationClarityDescription(
  analytics: BScBiologyY3Analytics,
  context: BScBiologyY3AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  // Math injection: All calculations already done
  const calculatedData = {
    specialization_clarity_band: context.specialization_profile.clarity_band,
    dominant_specialization: context.specialization_profile.specialization_affinity?.[0] || 'Exploring',
    subject_fatigue: Math.round(context.specialization_profile.subject_fatigue * 100),
    biology_commitment_level: context.specialization_profile.biology_commitment_level,
    decision_confidence: Math.round(context.confidence_score * 100),
  };

  const prompt = `You are analyzing a B.Sc Biology Year 3 student's specialization clarity.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString((context as any).profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Your Task:**
Analyze their specialization clarity - CRITICAL for M.Sc. applications.

**Clarity Band:** ${context.specialization_profile.clarity_band}
**Dominant Specialization:** ${context.specialization_profile.specialization_affinity?.[0] || 'Exploring'}
**Subject Fatigue:** ${Math.round(context.specialization_profile.subject_fatigue * 100)}%

Focus on: M.Sc. specialization choice, application implications, urgency of decision`;

  const fallback = `Your specialization clarity is ${context.specialization_profile.clarity_band}. Your strongest area is ${context.specialization_profile.specialization_affinity?.[0] || 'Exploring'}. Focus on this for M.Sc applications.`;

  try {
    // Use consensus for critical specialization decision + market data
    const enhancedDescription = await generateEnhancedBiologyDescriptionY3(prompt, fallback, context, 'specialization_commitment', true, 'market');

    // Convert to the expected format
    return {
      summary: fallback,
      structured: {
        what_this_means: [`Your specialization clarity is ${context.specialization_profile.clarity_band}, indicating ${context.specialization_profile.specialization_affinity?.[0] || 'Exploring'} as your strongest area`],
        who_typically_shows_this: ['Year 3 biology students preparing for specialization choices', 'Students considering M.Sc. applications'],
        what_it_typically_indicates: ['Decision time for M.Sc. specialization', 'Career path clarity for biology field'],
        what_to_be_mindful_of: ['M.Sc. application deadlines', 'Specialization-specific requirements'],
        how_it_can_evolve: ['Through focused exploration', 'Based on career goals and interests']
      }
    };
  } catch (error) {
    logger.error('[BioY3] Enhanced specialization generation failed, using fallback', error);
    return {
      summary: fallback,
      structured: {
        what_this_means: [fallback],
        who_typically_shows_this: ['Biology students at specialization crossroads'],
        what_it_typically_indicates: ['Need for career clarity in biology field'],
        what_to_be_mindful_of: ['M.Sc. application timelines'],
        how_it_can_evolve: ['Through informed decision making']
      }
    };
  }
}

/**
 * Generate competitive exam readiness description
 */
async function generateCompetitiveExamReadinessDescription(
  analytics: BScBiologyY3Analytics,
  context: BScBiologyY3AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  const gateCsir = analytics.indices.gate_csir_readiness;
  
  const prompt = `You are an expert career advisor for B.Sc Biology Year 3 students. Generate a structured description for competitive exam readiness (GATE Life Sciences, CSIR-NET).

STUDENT CONTEXT:
- GATE readiness: ${gateCsir.gate_readiness_score}/100 (${gateCsir.gate_confidence_tier})
- CSIR-NET readiness: ${gateCsir.csir_readiness_score}/100 (${gateCsir.csir_confidence_tier})
- Overall readiness: ${gateCsir.overall_readiness}
- Competitive readiness score: ${analytics.indices.competitive_readiness_score}/100
- Decision confidence: ${Math.round(context.confidence_score * 100)}%

CRITICAL RULES:
- Be realistic about exam preparation without discouraging
- Explain that readiness can be built over time
- No "too late" or "impossible" language
- Focus on preparation strategies
- Acknowledge that exam success is one path, not the only path
- No pressure or urgency if preparation is early

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of their competitive exam readiness",
  "structured": {
    "what_this_means": ["3-4 bullet points explaining what this readiness level means"],
    "who_typically_shows_this": ["2-3 bullet points describing typical student patterns"],
    "what_it_typically_indicates": ["2-3 bullet points about what this suggests"],
    "what_to_be_mindful_of": ["2-3 bullet points about exam preparation"],
    "how_it_can_evolve": ["2-3 bullet points about how readiness can improve"]
  }
}

Tone: Realistic, supportive, strategic.`;

  return await executeEnsemblePattern(
    async () => {
      const gateway = new AIGateway();
      const openaiModel = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION);
      return await gateway.callAI({ 
        role: 'explanation', 
        prompt, 
        provider: 'openai', 
        model: openaiModel.model 
      } as any);
    },
    async () => {
      const gateway = new AIGateway();
      const geminiModel = selectAIModel(AITaskType.DASHBOARD_EXPLANATION);
      const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific context on GATE Life Sciences and CSIR-NET
- Consider regional variations in exam preparation resources
- Include broader perspective on competitive exams in Indian biology context`;
      return await gateway.callAI({ 
        role: 'explanation', 
        prompt: geminiPrompt, 
        provider: 'gemini', 
        model: geminiModel.model 
      } as any);
    },
    (content: string) => {
      const parsed = parseAIJSON<any>(content);
      if (!parsed || !validateStructuredDescription(parsed.structured)) {
        logger.error('[BScBiologyY3] Failed to parse or validate structured description', { contentSnippet: content.substring(0, 200) });
        throw new Error('Invalid structured description format');
      }
      const filtered = filterStructuredDescription(parsed.structured, context);
      return {
        summary: parsed.summary || analytics.competitive_exam_readiness,
        structured: filtered,
      };
    },
    { mergeEnrichment: true, useGeminiFallback: true }
  );
}

/**
 * Generate financial feasibility description
 */
async function generateFinancialFeasibilityDescription(
  analytics: BScBiologyY3Analytics,
  context: BScBiologyY3AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  const financial = analytics.indices.financial_feasibility_analysis;
  
  const prompt = `You are an expert career advisor for B.Sc Biology Year 3 students. Generate a structured description for financial feasibility.

STUDENT CONTEXT:
- Financial feasibility: ${financial.pg_financial_feasibility} (${analytics.indices.financial_feasibility_score}/100)
- Family support: ${financial.family_support_level}
- Income urgency: ${financial.income_urgency_level}
- Loan impact: ${financial.loan_impact}
- Risk tolerance: ${financial.risk_tolerance}
- Decision confidence: ${Math.round(context.confidence_score * 100)}%

CRITICAL RULES:
- Be sensitive about financial constraints
- Explain that financial feasibility is about options, not worth
- No "you can't afford" or "impossible" language
- Focus on alternative paths (scholarships, part-time, industry jobs)
- Acknowledge that financial constraints are real but not permanent
- No pressure or judgment about financial situation

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of their financial feasibility",
  "structured": {
    "what_this_means": ["3-4 bullet points explaining what this feasibility level means"],
    "who_typically_shows_this": ["2-3 bullet points describing typical student patterns"],
    "what_it_typically_indicates": ["2-3 bullet points about what this suggests"],
    "what_to_be_mindful_of": ["2-3 bullet points about financial planning"],
    "how_it_can_evolve": ["2-3 bullet points about financial options and alternatives"]
  }
}

Tone: Sensitive, supportive, solution-focused.`;

  return await executeEnsemblePattern(
    async () => {
      const gateway = new AIGateway();
      const openaiModel = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION);
      return await gateway.callAI({ 
        role: 'explanation', 
        prompt, 
        provider: 'openai', 
        model: openaiModel.model 
      } as any);
    },
    async () => {
      const gateway = new AIGateway();
      const geminiModel = selectAIModel(AITaskType.DASHBOARD_EXPLANATION);
      const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific context on postgraduate funding options
- Consider regional variations in scholarship availability
- Include broader perspective on financial planning for biology students in India`;
      return await gateway.callAI({ 
        role: 'explanation', 
        prompt: geminiPrompt, 
        provider: 'gemini', 
        model: geminiModel.model 
      } as any);
    },
    (content: string) => {
      const parsed = parseAIJSON<any>(content);
      if (!parsed || !validateStructuredDescription(parsed.structured)) {
        logger.error('[BScBiologyY3] Failed to parse or validate structured description', { contentSnippet: content.substring(0, 200) });
        throw new Error('Invalid structured description format');
      }
      const filtered = filterStructuredDescription(parsed.structured, context);
      return {
        summary: parsed.summary || analytics.financial_reality,
        structured: filtered,
      };
    },
    { mergeEnrichment: true, useGeminiFallback: true }
  );
}

/**
 * Generate career commitment description
 */
async function generateCareerCommitmentDescription(
  analytics: BScBiologyY3Analytics,
  context: BScBiologyY3AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  const prompt = `You are an expert career advisor for B.Sc Biology Year 3 students. Generate a structured description for career commitment.

STUDENT CONTEXT:
- Career commitment: ${context.specialization_profile.biology_commitment_level} (${analytics.indices.career_commitment_score}/100)
- Specialization clarity: ${context.specialization_profile.clarity_band}
- Pivot openness: ${context.career_alignment.pivot_openness.join(', ') || 'none'}
- Vision clarity: Research=${Math.round(context.career_alignment.vision_clarity.research * 100)}%, Industry=${Math.round(context.career_alignment.vision_clarity.industry_rd * 100)}%, Pharma=${Math.round(context.career_alignment.vision_clarity.pharma * 100)}%

CRITICAL RULES:
- Be supportive of exploration if commitment is low
- Explain that commitment can develop over time
- No judgment about pivoting or exploring
- Focus on alignment, not pressure
- Acknowledge that biology identity can evolve
- No "you're not committed enough" language

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of their career commitment",
  "structured": {
    "what_this_means": ["3-4 bullet points explaining what this commitment level means"],
    "who_typically_shows_this": ["2-3 bullet points describing typical student patterns"],
    "what_it_typically_indicates": ["2-3 bullet points about what this suggests"],
    "what_to_be_mindful_of": ["2-3 bullet points about commitment and exploration"],
    "how_it_can_evolve": ["2-3 bullet points about how commitment can develop"]
  }
}

Tone: Supportive, exploratory, non-judgmental.`;

  return await executeEnsemblePattern(
    async () => {
      const gateway = new AIGateway();
      const openaiModel = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION);
      return await gateway.callAI({ 
        role: 'explanation', 
        prompt, 
        provider: 'openai', 
        model: openaiModel.model 
      } as any);
    },
    async () => {
      const gateway = new AIGateway();
      const geminiModel = selectAIModel(AITaskType.DASHBOARD_EXPLANATION);
      const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific context on biology career commitment
- Consider regional variations in career paths
- Include broader perspective on biology identity in Indian context`;
      return await gateway.callAI({ 
        role: 'explanation', 
        prompt: geminiPrompt, 
        provider: 'gemini', 
        model: geminiModel.model 
      } as any);
    },
    (content: string) => {
      const parsed = parseAIJSON<any>(content);
      if (!parsed || !validateStructuredDescription(parsed.structured)) {
        logger.error('[BScBiologyY3] Failed to parse or validate structured description', { contentSnippet: content.substring(0, 200) });
        throw new Error('Invalid structured description format');
      }
      const filtered = filterStructuredDescription(parsed.structured, context);
      return {
        summary: parsed.summary || analytics.career_commitment,
        structured: filtered,
      };
    },
    { mergeEnrichment: true, useGeminiFallback: true }
  );
}

/**
 * Generate application readiness description
 */
async function generateApplicationReadinessDescription(
  analytics: BScBiologyY3Analytics,
  context: BScBiologyY3AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  const portfolio = analytics.indices.application_portfolio;
  
  const prompt = `You are an expert career advisor for B.Sc Biology Year 3 students. Generate a structured description for application readiness.

STUDENT CONTEXT:
- Portfolio strength: ${portfolio.portfolio_band} (${portfolio.portfolio_strength_score}/100)
- Application readiness: ${analytics.indices.application_readiness_band} (${analytics.indices.application_readiness_score}/100)
- Skill gaps: ${portfolio.skill_gaps.join(', ') || 'none'}
- Project types: ${portfolio.project_types.join(', ')}
- Coding proficiency: ${context.application_readiness.coding_proficiency}
- Research experience: ${context.application_readiness.research_experience}
- Internship experience: ${context.application_readiness.internship_experience}

CRITICAL RULES:
- Be encouraging about building portfolio
- Explain that portfolio can be built over time
- No "too late" or "impossible" language
- Focus on actionable steps
- Acknowledge that everyone starts somewhere
- No pressure or urgency if portfolio is weak

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of their application readiness",
  "structured": {
    "what_this_means": ["3-4 bullet points explaining what this readiness level means"],
    "who_typically_shows_this": ["2-3 bullet points describing typical student patterns"],
    "what_it_typically_indicates": ["2-3 bullet points about what this suggests"],
    "what_to_be_mindful_of": ["2-3 bullet points about portfolio building"],
    "how_it_can_evolve": ["2-3 bullet points about how to improve readiness"]
  }
}

Tone: Encouraging, actionable, growth-focused.`;

  return await executeEnsemblePattern(
    async () => {
      const gateway = new AIGateway();
      const openaiModel = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION);
      return await gateway.callAI({ 
        role: 'explanation', 
        prompt, 
        provider: 'openai', 
        model: openaiModel.model 
      } as any);
    },
    async () => {
      const gateway = new AIGateway();
      const geminiModel = selectAIModel(AITaskType.DASHBOARD_EXPLANATION);
      const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific context on application portfolios for biology students
- Consider regional variations in internship and research opportunities
- Include broader perspective on portfolio building in Indian context`;
      return await gateway.callAI({ 
        role: 'explanation', 
        prompt: geminiPrompt, 
        provider: 'gemini', 
        model: geminiModel.model 
      } as any);
    },
    (content: string) => {
      const parsed = parseAIJSON<any>(content);
      if (!parsed || !validateStructuredDescription(parsed.structured)) {
        logger.error('[BScBiologyY3] Failed to parse or validate structured description', { contentSnippet: content.substring(0, 200) });
        throw new Error('Invalid structured description format');
      }
      const filtered = filterStructuredDescription(parsed.structured, context);
      return {
        summary: parsed.summary || analytics.application_readiness,
        structured: filtered,
      };
    },
    { mergeEnrichment: true, useGeminiFallback: true }
  );
}

/**
 * Generate research vs industry description
 */
async function generateResearchVsIndustryDescription(
  analytics: BScBiologyY3Analytics,
  context: BScBiologyY3AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  const prompt = `You are an expert career advisor for B.Sc Biology Year 3 students. Generate a structured description for research vs industry clarity.

STUDENT CONTEXT:
- Research vs Industry: ${context.career_alignment.research_vs_industry} (${analytics.indices.research_vs_industry_clarity}/100)
- Research interest: ${Math.round(context.career_alignment.vision_clarity.research * 100)}%
- Industry interest: ${Math.round(context.career_alignment.vision_clarity.industry_rd * 100)}%
- Pharma interest: ${Math.round(context.career_alignment.vision_clarity.pharma * 100)}%
- Teaching interest: ${Math.round(context.career_alignment.vision_clarity.teaching * 100)}%

CRITICAL RULES:
- Be supportive of exploration if clarity is low
- Explain that both paths are valid
- No ranking or comparison (research vs industry)
- Focus on alignment, not judgment
- Acknowledge that clarity can develop
- No "you must choose" language

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of their research vs industry clarity",
  "structured": {
    "what_this_means": ["3-4 bullet points explaining what this clarity level means"],
    "who_typically_shows_this": ["2-3 bullet points describing typical student patterns"],
    "what_it_typically_indicates": ["2-3 bullet points about what this suggests"],
    "what_to_be_mindful_of": ["2-3 bullet points about exploring both paths"],
    "how_it_can_evolve": ["2-3 bullet points about how clarity can develop"]
  }
}

Tone: Balanced, exploratory, supportive.`;

  return await executeEnsemblePattern(
    async () => {
      const gateway = new AIGateway();
      const openaiModel = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION);
      return await gateway.callAI({ 
        role: 'explanation', 
        prompt, 
        provider: 'openai', 
        model: openaiModel.model 
      } as any);
    },
    async () => {
      const gateway = new AIGateway();
      const geminiModel = selectAIModel(AITaskType.DASHBOARD_EXPLANATION);
      const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific context on research vs industry paths
- Consider regional variations in research and industry opportunities
- Include broader perspective on biology career paths in Indian context`;
      return await gateway.callAI({ 
        role: 'explanation', 
        prompt: geminiPrompt, 
        provider: 'gemini', 
        model: geminiModel.model 
      } as any);
    },
    (content: string) => {
      const parsed = parseAIJSON<any>(content);
      if (!parsed || !validateStructuredDescription(parsed.structured)) {
        logger.error('[BScBiologyY3] Failed to parse or validate structured description', { contentSnippet: content.substring(0, 200) });
        throw new Error('Invalid structured description format');
      }
      const filtered = filterStructuredDescription(parsed.structured, context);
      return {
        summary: parsed.summary || analytics.research_vs_industry_clarity,
        structured: filtered,
      };
    },
    { mergeEnrichment: true, useGeminiFallback: true }
  );
}

/**
 * Generate path recommendations
 */
async function generatePathRecommendations(
  analytics: BScBiologyY3Analytics,
  context: BScBiologyY3AIContext
): Promise<Array<{ path_id: string; path_name: string; summary: string; structured: StructuredDescription }>> {
  const paths = analytics.recommended_paths;
  
  const descriptions = await Promise.all(
    paths.map(async (path) => {
      const prompt = `You are an expert career advisor for B.Sc Biology Year 3 students. Generate a structured description for a career path recommendation.

STUDENT CONTEXT:
- Path: ${path.path_name}
- Fit score: ${path.fit_score}/100
- Feasibility score: ${path.feasibility_score}/100
- Confidence: ${path.confidence}
- Specialization: ${context.specialization_profile.specialization_affinity.join(', ')}
- Financial feasibility: ${context.financial_profile.feasibility_band}
- Research vs Industry: ${context.career_alignment.research_vs_industry}
- Application readiness: ${context.application_readiness.portfolio_band}

CRITICAL RULES:
- Be realistic about fit and feasibility
- Explain why this path aligns with their profile
- No "guaranteed success" or "perfect fit" language
- Focus on alignment, not promises
- Acknowledge both strengths and challenges
- No ranking or comparison with other paths

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of why this path fits",
  "structured": {
    "what_this_means": ["3-4 bullet points explaining what this path means"],
    "who_typically_shows_this": ["2-3 bullet points describing typical student patterns"],
    "what_it_typically_indicates": ["2-3 bullet points about what this suggests"],
    "what_to_be_mindful_of": ["2-3 bullet points about challenges and considerations"],
    "how_it_can_evolve": ["2-3 bullet points about how to pursue this path"]
  }
}

Tone: Realistic, aligned, supportive.`;

      return await executeEnsemblePattern(
        async () => {
          const gateway = new AIGateway();
          const openaiModel = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION);
          return await gateway.callAI({ 
            role: 'explanation', 
            prompt, 
            provider: 'openai', 
            model: openaiModel.model 
          } as any);
        },
        async () => {
          const gateway = new AIGateway();
          const geminiModel = selectAIModel(AITaskType.DASHBOARD_EXPLANATION);
          const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific context on this biology career path
- Consider regional variations in opportunities
- Include broader perspective on this path in Indian context`;
          return await gateway.callAI({ 
            role: 'explanation', 
            prompt: geminiPrompt, 
            provider: 'gemini', 
            model: geminiModel.model 
          } as any);
        },
        (content: string) => {
          const parsed = parseAIJSON<any>(content);
          if (!parsed || !validateStructuredDescription(parsed.structured)) {
            logger.error('[BScBiologyY3] Failed to parse or validate structured description', { contentSnippet: content.substring(0, 200) });
            throw new Error('Invalid structured description format');
          }
          const filtered = filterStructuredDescription(parsed.structured, context);
          return {
            path_id: path.path_id,
            path_name: path.path_name,
            summary: parsed.summary || path.description,
            structured: filtered,
          };
        },
        { mergeEnrichment: true, useGeminiFallback: true }
      );
    })
  );

  return descriptions;
}

/**
 * Generate decision clarity description
 */
async function generateDecisionClarityDescription(
  analytics: BScBiologyY3Analytics,
  context: BScBiologyY3AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  const decision = analytics.indices.decision_clarity_analysis;
  
  const prompt = `You are an expert career advisor for B.Sc Biology Year 3 students. Generate a structured description for decision clarity.

STUDENT CONTEXT:
- Decision clarity: ${decision.clarity_band} (${decision.clarity_score}/100)
- Primary worries: ${decision.primary_worries.join(', ')}
- Support system: ${decision.support_system_strength}
- Overall confidence: ${Math.round(context.confidence_score * 100)}%
- Specialization clarity: ${context.specialization_profile.clarity_band}
- Financial feasibility: ${context.financial_profile.feasibility_band}

CRITICAL RULES:
- Be supportive if clarity is low
- Explain that uncertainty is normal
- No pressure or urgency
- Focus on exploration and support
- Acknowledge that decisions can evolve
- No "you must decide now" language

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of their decision clarity",
  "structured": {
    "what_this_means": ["3-4 bullet points explaining what this clarity level means"],
    "who_typically_shows_this": ["2-3 bullet points describing typical student patterns"],
    "what_it_typically_indicates": ["2-3 bullet points about what this suggests"],
    "what_to_be_mindful_of": ["2-3 bullet points about decision-making"],
    "how_it_can_evolve": ["2-3 bullet points about how clarity can develop"]
  }
}

Tone: Supportive, patient, exploratory.`;

  return await executeEnsemblePattern(
    async () => {
      const gateway = new AIGateway();
      const openaiModel = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION);
      return await gateway.callAI({ 
        role: 'explanation', 
        prompt, 
        provider: 'openai', 
        model: openaiModel.model 
      } as any);
    },
    async () => {
      const gateway = new AIGateway();
      const geminiModel = selectAIModel(AITaskType.DASHBOARD_EXPLANATION);
      const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific context on decision-making for biology students
- Consider regional variations in support systems
- Include broader perspective on decision clarity in Indian context`;
      return await gateway.callAI({ 
        role: 'explanation', 
        prompt: geminiPrompt, 
        provider: 'gemini', 
        model: geminiModel.model 
      } as any);
    },
    (content: string) => {
      const parsed = parseAIJSON<any>(content);
      if (!parsed || !validateStructuredDescription(parsed.structured)) {
        logger.error('[BScBiologyY3] Failed to parse or validate structured description', { contentSnippet: content.substring(0, 200) });
        throw new Error('Invalid structured description format');
      }
      const filtered = filterStructuredDescription(parsed.structured, context);
      return {
        summary: parsed.summary || analytics.decision_anxiety,
        structured: filtered,
      };
    },
    { mergeEnrichment: true, useGeminiFallback: true }
  );
}

/**
 * Generate personalized recommendations
 */
async function generatePersonalizedRecommendations(
  analytics: BScBiologyY3Analytics,
  context: BScBiologyY3AIContext
): Promise<Array<{ recommendation: string; summary: string; structured: StructuredDescription }>> {
  // Generate 3-5 key recommendations based on analytics
  const recommendations: string[] = [];
  
  if (context.specialization_profile.clarity_band === 'unclear') {
    recommendations.push('Explore different biology specializations through projects and courses');
  }
  if (context.competitive_readiness.overall_readiness === 'not_ready') {
    recommendations.push('Start competitive exam preparation with a structured plan');
  }
  if (context.financial_profile.feasibility_band === 'not_feasible') {
    recommendations.push('Research scholarship opportunities and alternative funding sources');
  }
  if (context.application_readiness.portfolio_band === 'weak') {
    recommendations.push('Build application portfolio through internships and research projects');
  }
  if (context.career_alignment.research_vs_industry === 'unclear') {
    recommendations.push('Explore both research and industry paths through internships and talks');
  }
  
  // Default recommendations if none generated
  if (recommendations.length === 0) {
    recommendations.push('Continue building specialization depth');
    recommendations.push('Strengthen application portfolio');
    recommendations.push('Explore career paths through networking');
  }

  const descriptions = await Promise.all(
    recommendations.slice(0, 5).map(async (rec) => {
      const prompt = `You are an expert career advisor for B.Sc Biology Year 3 students. Generate a structured description for a personalized recommendation.

STUDENT CONTEXT:
- Recommendation: ${rec}
- Specialization clarity: ${context.specialization_profile.clarity_band}
- Financial feasibility: ${context.financial_profile.feasibility_band}
- Application readiness: ${context.application_readiness.portfolio_band}
- Decision confidence: ${Math.round(context.confidence_score * 100)}%

CRITICAL RULES:
- Be actionable and specific
- Explain why this recommendation matters
- No pressure or urgency
- Focus on practical steps
- Acknowledge that progress takes time
- No "you must do this now" language

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of this recommendation",
  "structured": {
    "what_this_means": ["3-4 bullet points explaining what this recommendation means"],
    "who_typically_shows_this": ["2-3 bullet points describing typical student patterns"],
    "what_it_typically_indicates": ["2-3 bullet points about what this suggests"],
    "what_to_be_mindful_of": ["2-3 bullet points about implementation"],
    "how_it_can_evolve": ["2-3 bullet points about how to act on this recommendation"]
  }
}

Tone: Actionable, supportive, practical.`;

      return await executeEnsemblePattern(
        async () => {
          const gateway = new AIGateway();
          const openaiModel = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION);
          return await gateway.callAI({ 
            role: 'explanation', 
            prompt, 
            provider: 'openai', 
            model: openaiModel.model 
          } as any);
        },
        async () => {
          const gateway = new AIGateway();
          const geminiModel = selectAIModel(AITaskType.DASHBOARD_EXPLANATION);
          const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific context on this recommendation
- Consider regional variations in opportunities
- Include broader perspective on this recommendation in Indian context`;
          return await gateway.callAI({ 
            role: 'explanation', 
            prompt: geminiPrompt, 
            provider: 'gemini', 
            model: geminiModel.model 
          } as any);
        },
        (content: string) => {
          const parsed = parseAIJSON<any>(content);
          if (!parsed || !validateStructuredDescription(parsed.structured)) {
            logger.error('[BScBiologyY3] Failed to parse or validate structured description', { contentSnippet: content.substring(0, 200) });
            throw new Error('Invalid structured description format');
          }
          const filtered = filterStructuredDescription(parsed.structured, context);
          return {
            recommendation: rec,
            summary: parsed.summary || rec,
            structured: filtered,
          };
        },
        { mergeEnrichment: true, useGeminiFallback: true }
      );
    })
  );

  return descriptions;
}

/**
 * Generate resource searches (using Perplexity for research)
 */
async function generateResourceSearches(
  analytics: BScBiologyY3Analytics,
  context: BScBiologyY3AIContext
): Promise<Array<{ query: string; description: string }>> {
  const searches: Array<{ query: string; description: string }> = [];
  
  // Generate context-aware search queries
  if (context.specialization_profile.clarity_band === 'unclear') {
    searches.push({
      query: `biology specializations career paths ${context.specialization_profile.specialization_affinity.join(' ')}`,
      description: 'Explore biology specialization options and career paths',
    });
  }
  
  if (context.competitive_readiness.overall_readiness === 'not_ready') {
    searches.push({
      query: 'GATE Life Sciences CSIR-NET preparation strategy biology',
      description: 'Competitive exam preparation resources and strategies',
    });
  }
  
  if (context.financial_profile.feasibility_band === 'not_feasible') {
    searches.push({
      query: 'biology postgraduate scholarships funding India M.Sc M.Tech',
      description: 'Scholarship and funding opportunities for biology students',
    });
  }
  
  if (context.application_readiness.portfolio_band === 'weak') {
    searches.push({
      query: `biology internship research opportunities ${context.specialization_profile.specialization_affinity.join(' ')}`,
      description: 'Internship and research opportunities to build portfolio',
    });
  }
  
  if (context.career_alignment.research_vs_industry === 'unclear') {
    searches.push({
      query: 'biology research vs industry career paths India',
      description: 'Research vs industry career paths for biology graduates',
    });
  }
  
  // Default searches
  if (searches.length === 0) {
    searches.push({
      query: `biology career paths ${context.specialization_profile.specialization_affinity.join(' ')} India`,
      description: 'Biology career paths and opportunities',
    });
  }

  return searches.slice(0, 5);
}

