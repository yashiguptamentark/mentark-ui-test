/**
 * B.Sc Computer Science Year 3 AI Language Layer
 * 
 * Generates AI-powered descriptions for B.Sc Computer Science Year-3 analytics.
 * Focus: Placement Readiness, Interview Performance, Offer Evaluation, Career Decisions.
 * 
 * TONE: Supportive + honest (Year 3 is about placement and career decisions)
 * 
 * Uses ensemble pattern: OpenAI (ChatGPT/GPT-4o) (primary) + Gemini (enrichment)
 */

import { AIGateway } from '../orchestration/aiGateway';
import { BScCsY3Analytics, BScCsY3Signals } from '../analytics/bsc-cs-y3-analytics';
import { buildBScCsY3AIContext, BScCsY3AIContext } from './bscCsY3AIContextBuilder';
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
import { getCSMarketData, getPlacementData, getHigherStudiesData } from './csPerplexityResearch';

// Re-export StructuredDescription for use in other files
export type { StructuredDescription };

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface BScCsY3AIDescriptions {
  placement_readiness: {
    summary: string;
    structured: StructuredDescription;
  };
  interview_performance: {
    summary: string;
    structured: StructuredDescription;
  };
  job_search_strategy: {
    summary: string;
    structured: StructuredDescription;
  };
  offer_evaluation: {
    summary: string;
    structured: StructuredDescription;
  };
  financial_decision: {
    summary: string;
    structured: StructuredDescription;
  };
  career_commitment: {
    summary: string;
    structured: StructuredDescription;
  };
  specialization_finalization: {
    summary: string;
    structured: StructuredDescription;
  };
  decision_anxiety: {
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
// ENHANCED DESCRIPTION HELPERS
// =====================================================

/**
 * Enhanced helper function with full 7-layer architecture
 * Uses consensus for critical decisions (placement, interview, offer evaluation, financial)
 */
async function generateEnhancedCSDescriptionY3(
  basePrompt: string,
  fallbackSummary: string,
  context: BScCsY3AIContext,
  category: string,
  useConsensus: boolean = false,
  usePerplexity: boolean = false
): Promise<{ summary: string; structured: StructuredDescription }> {
  try {
    // Layer 0: Perplexity for placement and financial decisions
    if (usePerplexity) {
      try {
        let marketData = null;
        if (category === 'placement_readiness' || category === 'job_search_strategy') {
          marketData = await getPlacementData();
        } else if (category === 'financial_decision') {
          marketData = await getHigherStudiesData();
        } else {
          marketData = await getCSMarketData();
        }
        
        if (marketData) {
          const enhancedPrompt = `${basePrompt}\n\nMARKET DATA CONTEXT: ${JSON.stringify(marketData)}`;
          basePrompt = enhancedPrompt;
        }
      } catch (perplexityError) {
        logger.warn('[BScCsY3] Perplexity Layer 0 failed, continuing with base prompt', { error: (perplexityError as Error).message });
      }
    }

    const gateway = new AIGateway();
    
    if (useConsensus) {
      // Consensus strategy: gpt-4o + gemini-2.5-pro for critical decisions
      const tasks: Array<ParallelTask<string>> = [
        {
          name: 'gpt-4o',
          execute: async () => {
            const response = await gateway.callAI({
              prompt: basePrompt,
              provider: 'openai',
              model: 'gpt-4o',
              role: 'explanation',
            });
            return response.content || '';
          },
        },
        {
          name: 'gemini-2.5-pro',
          execute: async () => {
            const response = await gateway.callAI({
              prompt: basePrompt,
              provider: 'gemini',
              model: 'gemini-2.5-pro',
              role: 'explanation',
            });
            return response.content || '';
          },
        },
      ];

      const result = await executeParallel(tasks, 'consensus');

      if (result.success && result.data) {
        const parsed = parseAIJSON<{ summary: string; structured: CSTructuredDescription }>(result.data);
        
        if (parsed && parsed.summary && parsed.structured) {
          if (validateStructuredDescription(parsed.structured)) {
            const transformed = transformToCSMentorTone(parsed.structured, {
              year: 3,
              category,
            });

            let enhancedSummary = parsed.summary;
            if (category) {
              enhancedSummary = injectCSExample(enhancedSummary, 3, category);
            }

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
    } else {
      // Race strategy: gpt-4o-mini + gemini-2.5-flash for non-critical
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
        const parsed = parseAIJSON<{ summary: string; structured: CSTructuredDescription }>(result.data);
        
        if (parsed && parsed.summary && parsed.structured) {
          if (validateStructuredDescription(parsed.structured)) {
            const transformed = transformToCSMentorTone(parsed.structured, {
              year: 3,
              category,
            });

            let enhancedSummary = parsed.summary;
            if (category) {
              enhancedSummary = injectCSExample(enhancedSummary, 3, category);
            }

            return {
              summary: enhancedSummary,
              structured: parsed.structured,
            };
          }
        }
      }
    }

    // Fallback
    logger.warn(`[BScCsY3] Failed to generate enhanced description for ${category}, using fallback`);
    return getCompleteFallbackY3(category);
  } catch (error) {
    logger.error(`[BScCsY3] Error generating enhanced description for ${category}`, error);
    return getCompleteFallbackY3(category);
  }
}

/**
 * Complete fallback for Year 3
 */
function getCompleteFallbackY3(category: string): { summary: string; structured: StructuredDescription } {
  const fallbacks: Record<string, { summary: string; structured: StructuredDescription }> = {
    placement_readiness: {
      summary: 'Your placement readiness is developing. Year 3 is about preparing for placement interviews.',
      structured: {
        what_this_means: ['Placement readiness patterns are forming', 'Year 3 is preparation phase', 'Multiple factors affect readiness'],
        who_typically_shows_this: ['Year 3 students preparing for placements', 'Those building interview skills', 'Students developing portfolios'],
        what_it_typically_indicates: ['Normal preparation phase', 'Building placement readiness', 'Developing interview skills'],
        what_to_be_mindful_of: ['Practice coding interviews', 'Build strong projects', 'Prepare for system design'],
        how_it_can_evolve: ['Through practice and preparation', 'By building projects', 'With interview experience'],
      },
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

// =====================================================
// AI DESCRIPTION GENERATORS
// =====================================================

/**
 * Generate placement readiness description (CRITICAL - uses consensus + Perplexity)
 */
async function generatePlacementReadinessDescription(
  analytics: BScCsY3Analytics,
  context: BScCsY3AIContext,
  aiGateway: AIGateway
): Promise<BScCsY3AIDescriptions['placement_readiness']> {
  const prompt = `You are helping a B.Sc Computer Science Year-3 student understand their placement readiness in India.

CRITICAL RULES (YEAR-3 SPECIFIC):
- Do NOT recommend, predict outcomes, rank options, or guarantee success
- Use SUPPORTIVE + HONEST tone (Year 3 is about placement decisions)
- NO urgency language (avoid prescriptive phrases like "must", "should", "act now")
- NO comparison language (avoid phrases like "better than", "worse than", "behind others")
- Explain what this placement readiness level typically means, who usually shows this pattern, what it indicates, what to be mindful of, and how it can evolve
- Use neutral, factual, non-promotional language
- Focus on explaining patterns, not making predictions
- Remember: Year-3 is about placement preparation and career decisions

STUDENT CONTEXT:
- Placement Readiness Score: ${context.placement_readiness.score}%
- Band: ${context.placement_readiness.band}
- Coding Readiness: ${context.placement_readiness.coding_readiness}
- System Design Readiness: ${context.placement_readiness.system_design_readiness}
- Portfolio Status: ${context.placement_readiness.portfolio_status}
- Interview Prep Level: ${context.placement_readiness.interview_prep_level}
- Confidence Score: ${(context.confidence_score * 100).toFixed(0)}%
- Year: 3 (Third year of B.Sc Computer Science - placement season)

CORE INDICES:
- Interview Performance: ${analytics.indices.interview_performance_score}%
- Job Search Strategy: ${analytics.indices.job_search_strategy_score}%
- Overall Placement Readiness: ${analytics.indices.overall_placement_readiness}%

YEAR-3 CONTEXT: Third year is about placement preparation and career decisions. This student is preparing for placement interviews and making important career choices. The core question is: "Are you ready for placement interviews and what does your readiness level mean?"

TASK:
Generate a brief summary (2-3 sentences) and a structured 5-section explanation of what this placement readiness means for a B.Sc Computer Science Year-3 student in India.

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

Be factual, neutral, supportive, and respectful. No motivational language, no promises, no predictions, NO URGENCY. Focus on B.Sc Computer Science Year-3 student context in India.`;

  return generateEnhancedCSDescriptionY3(
    prompt,
    'Your placement readiness is developing. Year 3 is about preparing for placement interviews.',
    context,
    'placement_readiness',
    true, // Use consensus for critical decision
    true  // Use Perplexity for placement data
  );
}

/**
 * Generate interview performance description
 */
async function generateInterviewPerformanceDescription(
  analytics: BScCsY3Analytics,
  context: BScCsY3AIContext,
  aiGateway: AIGateway
): Promise<BScCsY3AIDescriptions['interview_performance']> {
  const prompt = `You are helping a B.Sc Computer Science Year-3 student understand their interview performance in India.

CRITICAL RULES (YEAR-3 SPECIFIC):
- Do NOT recommend, predict outcomes, or guarantee success
- Use SUPPORTIVE + HONEST tone
- NO urgency language
- Explain what this interview performance level typically means

STUDENT CONTEXT:
- Interview Performance Score: ${context.interview_performance.score}%
- Band: ${context.interview_performance.band}
- Coding Performance: ${context.interview_performance.coding_performance}
- Behavioral Comfort: ${context.interview_performance.behavioral_comfort}
- Weaknesses: ${context.interview_performance.weaknesses.join(', ') || 'None identified'}
- Resilience Level: ${context.interview_performance.resilience_level}
- Rounds Cleared: ${context.interview_performance.rounds_cleared}
- Year: 3

YEAR-3 CONTEXT: Third year CS students are actively participating in placement interviews. Interview performance is critical for placement success.

TASK:
Generate a brief summary (2-3 sentences) and a structured 5-section explanation about interview performance for CS students.

Return ONLY valid JSON with the same structure as before.`;

  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT: Provide India-specific insights about CS interview performance (coding rounds, behavioral rounds, system design) and what interview performance means for Indian CS students.`;

  const taskType: AITaskType = AITaskType.CAREER_PATH_EXPLANATION;
  const modelSelection = selectAIModel(taskType);

  return generateEnhancedCSDescriptionY3(
    prompt,
    'Your interview performance is developing. Year 3 is about building interview skills.',
    context,
    'interview_performance',
    true, // Use consensus for critical decision
    false
  );
}

/**
 * Generate job search strategy description
 */
async function generateJobSearchStrategyDescription(
  analytics: BScCsY3Analytics,
  context: BScCsY3AIContext,
  aiGateway: AIGateway
): Promise<BScCsY3AIDescriptions['job_search_strategy']> {
  const prompt = `You are helping a B.Sc Computer Science Year-3 student understand their job search strategy in India.

CRITICAL RULES (YEAR-3 SPECIFIC):
- Do NOT recommend, predict outcomes, or guarantee success
- Use SUPPORTIVE + HONEST tone
- NO urgency language
- Explain what this job search strategy level typically means

STUDENT CONTEXT:
- Job Search Strategy Score: ${context.job_search_strategy.score}%
- Band: ${context.job_search_strategy.band}
- Targeting Tier: ${context.job_search_strategy.targeting_tier}
- Application Volume: ${context.job_search_strategy.application_volume}
- Networking Activity: ${context.job_search_strategy.networking_activity}
- Resume Quality: ${context.job_search_strategy.resume_quality}
- Search Focus: ${context.job_search_strategy.search_focus}
- Year: 3

TASK:
Generate a brief summary (2-3 sentences) and a structured 5-section explanation about job search strategy for CS students.

Return ONLY valid JSON with the same structure as before.`;

  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT: Provide India-specific insights about CS job search strategies (campus vs off-campus, networking, targeting tiers) and what job search strategy means for Indian CS students.`;

  const taskType: AITaskType = AITaskType.CAREER_PATH_EXPLANATION;
  const modelSelection = selectAIModel(taskType);

  return generateEnhancedCSDescriptionY3(
    prompt,
    'Your job search strategy is developing. Year 3 is about optimizing your job search approach.',
    context,
    'job_search_strategy',
    true, // Use consensus for critical decision
    true  // Use Perplexity for market data
  );
}

/**
 * Generate offer evaluation description
 */
async function generateOfferEvaluationDescription(
  analytics: BScCsY3Analytics,
  context: BScCsY3AIContext,
  aiGateway: AIGateway
): Promise<BScCsY3AIDescriptions['offer_evaluation']> {
  const prompt = `You are helping a B.Sc Computer Science Year-3 student understand their offer evaluation readiness in India.

CRITICAL RULES (YEAR-3 SPECIFIC):
- Do NOT recommend, predict outcomes, or guarantee success
- Use SUPPORTIVE + HONEST tone
- NO urgency language
- Explain what this offer evaluation readiness level typically means

STUDENT CONTEXT:
- Offer Evaluation Readiness: ${context.offer_evaluation.readiness}%
- Band: ${context.offer_evaluation.band}
- Salary Expectations: ${context.offer_evaluation.salary_expectations}
- Negotiation Comfort: ${context.offer_evaluation.negotiation_comfort}
- Decision Process: ${context.offer_evaluation.decision_process}
- Location Importance: ${context.offer_evaluation.location_importance}
- Offers Received: ${context.offer_evaluation.offers_received}
- Year: 3

TASK:
Generate a brief summary (2-3 sentences) and a structured 5-section explanation about offer evaluation for CS students.

Return ONLY valid JSON with the same structure as before.`;

  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT: Provide India-specific insights about CS offer evaluation (salary expectations, negotiation, company factors) and what offer evaluation means for Indian CS students.`;

  const taskType: AITaskType = AITaskType.CAREER_PATH_EXPLANATION;
  const modelSelection = selectAIModel(taskType);

  return generateEnhancedCSDescriptionY3(
    prompt,
    'Your offer evaluation readiness is developing. Year 3 is about making informed career decisions.',
    context,
    'offer_evaluation',
    true, // Use consensus for critical decision
    false
  );
}

/**
 * Generate financial decision description
 */
async function generateFinancialDecisionDescription(
  analytics: BScCsY3Analytics,
  context: BScCsY3AIContext,
  aiGateway: AIGateway
): Promise<BScCsY3AIDescriptions['financial_decision']> {
  const prompt = `You are helping a B.Sc Computer Science Year-3 student understand their financial decision clarity in India.

CRITICAL RULES (YEAR-3 SPECIFIC):
- Do NOT recommend, predict outcomes, or guarantee success
- Use SUPPORTIVE + HONEST tone
- NO urgency language
- Explain what this financial decision clarity level typically means

STUDENT CONTEXT:
- Financial Decision Clarity: ${context.financial_decision.clarity}%
- Band: ${context.financial_decision.band}
- Pressure Level: ${context.financial_decision.pressure_level}
- Loan Burden: ${context.financial_decision.loan_burden}
- Family Expectations: ${context.financial_decision.family_expectations}
- Salary Realism: ${context.financial_decision.salary_realism}
- Independence Urgency: ${context.financial_decision.independence_urgency}
- Year: 3

TASK:
Generate a brief summary (2-3 sentences) and a structured 5-section explanation about financial decisions for CS students.

Return ONLY valid JSON with the same structure as before.`;

  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT: Provide India-specific insights about CS financial decisions (salary expectations, loan burden, family expectations) and what financial decision clarity means for Indian CS students.`;

  const taskType: AITaskType = AITaskType.CAREER_PATH_EXPLANATION;
  const modelSelection = selectAIModel(taskType);

  return generateEnhancedCSDescriptionY3(
    prompt,
    'Your financial decision clarity is developing. Year 3 is about understanding financial factors.',
    context,
    'financial_decision',
    true, // Use consensus for critical decision
    true  // Use Perplexity for ROI data
  );
}

/**
 * Generate career commitment description
 */
async function generateCareerCommitmentDescription(
  analytics: BScCsY3Analytics,
  context: BScCsY3AIContext,
  aiGateway: AIGateway
): Promise<BScCsY3AIDescriptions['career_commitment']> {
  const prompt = `You are helping a B.Sc Computer Science Year-3 student understand their career commitment in India.

CRITICAL RULES (YEAR-3 SPECIFIC):
- Do NOT recommend, predict outcomes, or guarantee success
- Use SUPPORTIVE + HONEST tone
- NO urgency language
- Explain what this career commitment level typically means

STUDENT CONTEXT:
- Career Commitment Score: ${context.career_commitment.score}%
- Band: ${context.career_commitment.band}
- Tech Commitment Level: ${context.career_commitment.tech_commitment_level}
- M.Tech Consideration: ${context.career_commitment.mtech_consideration}
- Pivot Consideration: ${context.career_commitment.pivot_consideration}
- Satisfaction: ${context.career_commitment.satisfaction}
- Long-term Vision: ${context.career_commitment.long_term_vision}
- Year: 3

TASK:
Generate a brief summary (2-3 sentences) and a structured 5-section explanation about career commitment for CS students.

Return ONLY valid JSON with the same structure as before.`;

  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT: Provide India-specific insights about CS career commitment (tech career, M.Tech consideration, pivot options) and what career commitment means for Indian CS students.`;

  const taskType: AITaskType = AITaskType.CAREER_PATH_EXPLANATION;
  const modelSelection = selectAIModel(taskType);

  return generateEnhancedCSDescriptionY3(
    prompt,
    'Your career commitment is developing. Year 3 is about making long-term career decisions.',
    context,
    'career_commitment',
    true, // Use consensus for critical decision
    false
  );
}

/**
 * Generate specialization finalization description
 */
async function generateSpecializationFinalizationDescription(
  analytics: BScCsY3Analytics,
  context: BScCsY3AIContext,
  aiGateway: AIGateway
): Promise<BScCsY3AIDescriptions['specialization_finalization']> {
  const prompt = `You are helping a B.Sc Computer Science Year-3 student understand their specialization finalization in India.

CRITICAL RULES (YEAR-3 SPECIFIC):
- Do NOT recommend, predict outcomes, or guarantee success
- Use SUPPORTIVE + HONEST tone
- NO urgency language
- Explain what this specialization finalization level typically means

STUDENT CONTEXT:
- Specialization Finalization Score: ${context.specialization_finalization.score}%
- Band: ${context.specialization_finalization.band}
- Specialization Choice: ${context.specialization_finalization.specialization_choice}
- Confidence Level: ${context.specialization_finalization.confidence_level}
- Skills Alignment: ${context.specialization_finalization.skills_alignment}
- Flexibility: ${context.specialization_finalization.flexibility}
- Job Alignment Importance: ${context.specialization_finalization.job_alignment_importance}
- Year: 3

TASK:
Generate a brief summary (2-3 sentences) and a structured 5-section explanation about specialization finalization for CS students.

Return ONLY valid JSON with the same structure as before.`;

  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT: Provide India-specific insights about CS specialization finalization (Systems, AI/ML, Web, Data Science, Security) and what specialization finalization means for Indian CS students.`;

  const taskType: AITaskType = AITaskType.CAREER_PATH_EXPLANATION;
  const modelSelection = selectAIModel(taskType);

  return generateEnhancedCSDescriptionY3(
    prompt,
    'Your specialization finalization is developing. Year 3 is about committing to a specialization.',
    context,
    'specialization_finalization',
    false, // Race strategy
    false
  );
}

/**
 * Generate decision anxiety description
 */
async function generateDecisionAnxietyDescription(
  analytics: BScCsY3Analytics,
  context: BScCsY3AIContext,
  aiGateway: AIGateway
): Promise<BScCsY3AIDescriptions['decision_anxiety']> {
  const prompt = `You are helping a B.Sc Computer Science Year-3 student understand their decision anxiety during placement season in India.

CRITICAL RULES (YEAR-3 SPECIFIC):
- Do NOT recommend, predict outcomes, or guarantee success
- Use SUPPORTIVE + HONEST tone
- NO urgency language
- Be sensitive and empathetic about anxiety
- Explain what this decision anxiety level typically means

STUDENT CONTEXT:
- Anxiety Level: ${context.decision_anxiety.anxiety_level}
- Band: ${context.decision_anxiety.band}
- Peer Comparison Impact: ${context.decision_anxiety.peer_comparison_impact}
- Time Pressure: ${context.decision_anxiety.time_pressure}
- Support System: ${context.decision_anxiety.support_system}
- Goals Clarity: ${context.decision_anxiety.goals_clarity}
- Decision Paralysis Handling: ${context.decision_anxiety.decision_paralysis_handling}
- Year: 3

TASK:
Generate a brief summary (2-3 sentences) and a structured 5-section explanation about decision anxiety during placement season for CS students.

Return ONLY valid JSON with the same structure as before.`;

  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT: Provide India-specific insights about CS placement anxiety (peer comparison, time pressure, support systems) and what decision anxiety means for Indian CS students during placement season.`;

  const taskType: AITaskType = AITaskType.CAREER_PATH_EXPLANATION;
  const modelSelection = selectAIModel(taskType);

  return generateEnhancedCSDescriptionY3(
    prompt,
    'Your decision anxiety is being addressed. Year 3 placement season can be stressful.',
    context,
    'decision_anxiety',
    false, // Race strategy
    false
  );
}

// =====================================================
// MAIN FUNCTION
// =====================================================

/**
 * Generate all AI descriptions for B.Sc CS Year 3 analytics
 */
export async function generateBScCsY3AIDescriptions(
  analytics: BScCsY3Analytics,
  signals: BScCsY3Signals
): Promise<BScCsY3AIDescriptions> {
  const aiGateway = new AIGateway();
  const context = buildBScCsY3AIContext(analytics, signals);

  logger.info('[BScCsY3] Generating AI descriptions using ensemble pattern (OpenAI + Gemini)');

  try {
    const [
      placement_readiness,
      interview_performance,
      job_search_strategy,
      offer_evaluation,
      financial_decision,
      career_commitment,
      specialization_finalization,
      decision_anxiety,
    ] = await Promise.all([
      generatePlacementReadinessDescription(analytics, context, aiGateway),
      generateInterviewPerformanceDescription(analytics, context, aiGateway),
      generateJobSearchStrategyDescription(analytics, context, aiGateway),
      generateOfferEvaluationDescription(analytics, context, aiGateway),
      generateFinancialDecisionDescription(analytics, context, aiGateway),
      generateCareerCommitmentDescription(analytics, context, aiGateway),
      generateSpecializationFinalizationDescription(analytics, context, aiGateway),
      generateDecisionAnxietyDescription(analytics, context, aiGateway),
    ]);

    logger.info('[BScCsY3] Successfully generated all AI descriptions');

    return {
      placement_readiness,
      interview_performance,
      job_search_strategy,
      offer_evaluation,
      financial_decision,
      career_commitment,
      specialization_finalization,
      decision_anxiety,
    };
  } catch (error) {
    logger.error('[BScCsY3] Error generating AI descriptions', { error });
    // Return complete fallback instead of throwing
    return {
      placement_readiness: getCompleteFallbackY3('placement_readiness'),
      interview_performance: getCompleteFallbackY3('interview_performance'),
      job_search_strategy: getCompleteFallbackY3('job_search_strategy'),
      offer_evaluation: getCompleteFallbackY3('offer_evaluation'),
      financial_decision: getCompleteFallbackY3('financial_decision'),
      career_commitment: getCompleteFallbackY3('career_commitment'),
      specialization_finalization: getCompleteFallbackY3('specialization_finalization'),
      decision_anxiety: getCompleteFallbackY3('decision_anxiety'),
    };
  }
}






