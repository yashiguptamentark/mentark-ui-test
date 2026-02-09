/**
 * B.Sc Chemistry Career Path Generator
 * Enhanced with: Parallel execution, State container, Math injection, Consensus for critical slides
 */

import { AIGateway } from '@/lib/orchestration/aiGateway';
import { logger } from '@/lib/utils/logger';
import { selectAIModel, AITaskType } from '@/lib/ai/aiModelRouter';
import { executeParallel, type ParallelTask } from '@/lib/ai/parallelExecution';
import { getSimulationState, saveSimulationState, createInitialState, updateStateWithChoice } from '@/lib/ai/stateContainer';
import { SlideBodySchema } from '@/lib/ai/schemas/simulation-schemas';
import { calculateCostFromResponse } from './bsc/cost-calculator';

export interface BScChemistryAnalytics {
  user_id: string;
  year: 1 | 2 | 3;
  indices: {
    theoretical_chemistry_score?: number;
    quantitative_score?: number;
    experimental_chemistry_score?: number;
    foundation_readiness?: number;
    career_clarity?: number;
    chemistry_archetype?: string;
    // Year 2 specific fields
    organic_score?: number;
    inorganic_score?: number;
    physical_score?: number;
    analytical_score?: number;
    specialization_archetype?: string;
    advanced_foundations_score?: number;
    research_readiness?: number;
    competitive_percentile_estimate?: number;
    competitive_tier?: string;
    trajectory_health?: number;
    trajectory_status?: string;
    pivot_feasibility?: number;
    msc_score?: number;
    mtech_score?: number;
    job_score?: number;
    recommended_path?: string;
  };
  specialization_archetype?: string;
  research_readiness?: number;
  skills?: string;
  // Year 2 specific signals
  signals?: {
    organic_chemistry_affinity?: number;
    inorganic_chemistry_affinity?: number;
    physical_chemistry_affinity?: number;
    analytical_chemistry_affinity?: number;
    chemistry_commitment?: number;
    financial_pressure?: number;
    exam_preparation_intensity?: number;
    competitive_readiness?: number;
    // Year 3 specific signals
    organic_specialization_interest?: number;
    inorganic_specialization_interest?: number;
    physical_specialization_interest?: number;
    analytical_specialization_interest?: number;
    research_interest_very_high?: number;
    research_interest_high?: number;
    research_interest_medium?: number;
    research_interest_low?: number;
    phd_interest_very_high?: number;
    phd_interest_conditional?: number;
    phd_interest_uncertain?: number;
    phd_interest_low?: number;
    research_experience_yes?: number;
    competitive_readiness_score?: number;
    application_readiness_score?: number;
    time_pressure_very_high?: number;
    time_pressure_high?: number;
    time_pressure_medium?: number;
    time_pressure_low?: number;
    income_urgency_very_high?: number;
    income_urgency_high?: number;
    income_urgency_medium?: number;
    income_urgency_low?: number;
    pg_support_high?: number;
    pg_support_medium?: number;
    pg_support_low?: number;
    loan_burden_high?: number;
    loan_burden_medium?: number;
    loan_burden_low?: number;
    financial_risk_tolerance_high?: number;
    financial_risk_tolerance_medium?: number;
    financial_risk_tolerance_low?: number;
    support_system_strong?: number;
    support_system_medium?: number;
    support_system_weak?: number;
    industry_interest_very_high?: number;
    industry_interest_high?: number;
    industry_interest_medium?: number;
    industry_interest_low?: number;
    work_env_academic?: number;
    work_env_industry_rd?: number;
    work_env_pharma?: number;
    work_env_teaching?: number;
    portfolio_strength_high?: number;
    portfolio_strength_medium?: number;
    portfolio_strength_low?: number;
    coding_proficiency_high?: number;
    coding_proficiency_medium?: number;
    coding_proficiency_low?: number;
    vision_teaching?: number;
    pivot_data_science_openness?: number;
    pivot_tech_openness?: number;
    pivot_pharma_industry_openness?: number;
    [key: string]: any; // Allow any other signals
  };

  // Year 3 specific context (optional, populated only for Year 3)
  y3Context?: {
    // Specialization & Decision
    specialization_clarity: string;
    specialization_clarity_band: string;
    decision_clarity: string;
    decision_confidence: string;
    decision_clarity_band: string;
    chemistry_commitment: string;
    career_commitment_band: string;

    // Competitive Exams
    competitive_readiness: string;
    competitive_readiness_band: string;
    gate_readiness: string;
    csir_readiness: string;
    gate_confidence_tier: string;
    csir_confidence_tier: string;
    exam_preparation_status: string;

    // Financial
    financial_feasibility: string;
    financial_feasibility_band: string;
    pg_financial_feasibility: string;
    family_support: string;
    income_urgency: string;
    loan_impact: string;
    risk_tolerance: string;

    // Application & Portfolio
    application_readiness: string;
    application_readiness_band: string;
    portfolio_strength: string;
    portfolio_band: string;
    github_presence: string;
    coding_proficiency: string;
    research_experience: string;

    // Research vs Industry
    research_vs_industry_clarity: string;
    research_vs_industry_band: string;
    research_interest: string;
    industry_interest: string;
    phd_interest: string;
    industry_job_interest: string;

    // Path Readiness
    msc_readiness: string;
    phd_readiness: string;
    industry_readiness: string;
    teaching_readiness: string;
    overall_transition_readiness: string;

    // Geographic & Mobility
    geographic_flexibility: string;
    mobility_level: string;
    location_constraints: string;

    // Pressure & Anxiety
    decision_anxiety: string;
    time_pressure: string;
    decision_paralysis: string;
    support_system: string;
    primary_worries: string;
  };
}

export interface PathTemplate {
  id: string;
  title: string;
  icon: string;
  gradient: string;
  slides: {
    slide1: { title: string; promptTemplate: string };
    slide2: { title: string; promptTemplate: string };
    slide3: { title: string; promptTemplate: string };
    slide4: { title: string; promptTemplate: string };
    slide5: { title: string; promptTemplate: string };
  };
  aiModelPreference?: 'openai' | 'gemini';
}

export interface GeneratedSlide {
  title: string;
  content: string;
  visual: string;
  action?: string;
}

export interface GeneratedPath {
  pathId: string;
  title: string;
  icon: string;
  gradient: string;
  slides: GeneratedSlide[];
  metadata: {
    generated_at: string;
    ai_models_used: Array<{ slide: number; model: string }>;
    total_cost_usd: number;
    generation_time_ms: number;
  };
}

function personalizePrompt(
  template: string, 
  analytics: BScChemistryAnalytics,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): string {
  const age = analytics.year === 1 ? 19 : analytics.year === 2 ? 20 : 21;
  const agePlus1 = age + 1;
  const agePlus2 = age + 2;
  const agePlus3 = age + 3;
  const agePlus4 = age + 4;
  const agePlus5 = age + 5;
  const agePlus6 = age + 6;
  const agePlus8 = age + 8;
  const agePlus10 = age + 10;
  const agePlus12 = age + 12;
  const agePlus14 = age + 14;
  
  // Year 2 specific values
  const organicScore = analytics.indices.organic_score || analytics.indices.experimental_chemistry_score || 50;
  const inorganicScore = analytics.indices.inorganic_score || 50;
  const physicalScore = analytics.indices.physical_score || analytics.indices.theoretical_chemistry_score || 50;
  const analyticalScore = analytics.indices.analytical_score || analytics.indices.quantitative_score || 50;
  const specialization = analytics.indices.specialization_archetype || analytics.specialization_archetype || 'general';
  const advancedFoundations = analytics.indices.advanced_foundations_score || analytics.indices.foundation_readiness || 50;
  const researchReadiness = analytics.indices.research_readiness || analytics.research_readiness || 50;
  const competitiveTier = analytics.indices.competitive_tier || 'top-40';
  const trajectoryStatus = analytics.indices.trajectory_status || 'on-track';
  const recommendedPath = analytics.indices.recommended_path || 'undecided';
  const financialPressure = analytics.signals?.financial_pressure || 0.5;
  const chemistryCommitment = analytics.signals?.chemistry_commitment || 0.5;
  const examPrepIntensity = analytics.signals?.exam_preparation_intensity || 0.5;
  
  return template
    .replace(/\{user_id\}/g, analytics.user_id)
    .replace(/\{year\}/g, analytics.year.toString())
    .replace(/\{age\}/g, age.toString())
    .replace(/\{age_plus_3\}/g, agePlus3.toString())
    .replace(/\{age_plus_5\}/g, agePlus5.toString())
    .replace(/\{age_plus_8\}/g, agePlus8.toString())
    .replace(/\{age_plus_10\}/g, agePlus10.toString())
    .replace(/\{theoretical_score\}/g, (analytics.indices.theoretical_chemistry_score || physicalScore).toString())
    .replace(/\{quantitative_score\}/g, (analytics.indices.quantitative_score || analyticalScore).toString())
    .replace(/\{experimental_score\}/g, (analytics.indices.experimental_chemistry_score || organicScore).toString())
    .replace(/\{foundation_readiness\}/g, advancedFoundations.toString())
    .replace(/\{career_clarity\}/g, (analytics.indices.career_clarity || 50).toString())
    .replace(/\{archetype\}/g, analytics.indices.chemistry_archetype || 'balanced')
    .replace(/\{specialization\}/g, specialization)
    .replace(/\{research_readiness\}/g, researchReadiness.toString())
    .replace(/\{skills\}/g, analytics.skills || 'Basic chemistry knowledge')
    // Year 2 specific placeholders
    .replace(/\{organic_score\}/g, organicScore.toString())
    .replace(/\{inorganic_score\}/g, inorganicScore.toString())
    .replace(/\{physical_score\}/g, physicalScore.toString())
    .replace(/\{analytical_score\}/g, analyticalScore.toString())
    .replace(/\{advanced_foundations\}/g, advancedFoundations.toString())
    .replace(/\{competitive_tier\}/g, competitiveTier)
    .replace(/\{trajectory_status\}/g, trajectoryStatus)
    .replace(/\{recommended_path\}/g, recommendedPath)
    .replace(/\{financial_pressure\}/g, (financialPressure * 100).toFixed(0))
    .replace(/\{chemistry_commitment\}/g, (chemistryCommitment * 100).toFixed(0))
    .replace(/\{exam_preparation_intensity\}/g, (examPrepIntensity * 100).toFixed(0))
    .replace(/\{msc_score\}/g, (analytics.indices.msc_score || 50).toString())
    .replace(/\{mtech_score\}/g, (analytics.indices.mtech_score || 50).toString())
    .replace(/\{job_score\}/g, (analytics.indices.job_score || 50).toString())
    // Year 3 specific placeholders
    .replace(/\{agePlus1\}/g, agePlus1.toString())
    .replace(/\{agePlus2\}/g, agePlus2.toString())
    .replace(/\{agePlus4\}/g, agePlus4.toString())
    .replace(/\{agePlus6\}/g, agePlus6.toString())
    .replace(/\{agePlus12\}/g, agePlus12.toString())
    .replace(/\{agePlus14\}/g, agePlus14.toString())
    .replace(/\{research_interest_level\}/g, getResearchInterestLevel(analytics))
    .replace(/\{phd_interest\}/g, getPhDInterest(analytics))
    .replace(/\{research_experience\}/g, getResearchExperience(analytics))
    .replace(/\{competitive_readiness\}/g, '50')
    .replace(/\{application_readiness\}/g, '50')
    .replace(/\{time_pressure_level\}/g, getTimePressureLevel(analytics))
    .replace(/\{financial_feasibility\}/g, getFinancialFeasibility(analytics))
    .replace(/\{income_urgency_level\}/g, getIncomeUrgencyLevel(analytics))
    .replace(/\{family_support_level\}/g, getFamilySupportLevel(analytics))
    .replace(/\{loan_impact\}/g, getLoanImpact(analytics))
    .replace(/\{risk_tolerance\}/g, getRiskTolerance(analytics))
    .replace(/\{decision_clarity\}/g, '50')
    .replace(/\{support_system_strength\}/g, getSupportSystemStrength(analytics))
    .replace(/\{primary_worries\}/g, getPrimaryWorries(analytics))
    .replace(/\{industry_interest_level\}/g, getIndustryInterestLevel(analytics))
    .replace(/\{work_env_preference\}/g, getWorkEnvPreference(analytics))
    .replace(/\{portfolio_strength\}/g, getPortfolioStrength(analytics))
    .replace(/\{coding_proficiency\}/g, getCodingProficiency(analytics))
    .replace(/\{skill_gaps\}/g, getSkillGaps(analytics))
    .replace(/\{teaching_interest\}/g, getTeachingInterest(analytics))
    .replace(/\{pivot_openness\}/g, getPivotOpenness(analytics))
    .replace(/\{theoretical_score\}/g, (analytics.indices.theoretical_chemistry_score || physicalScore).toString());
}

// Helper functions for Year 3 placeholders
function getResearchInterestLevel(analytics: BScChemistryAnalytics): string {
  const signals = analytics.signals || {};
  if ((signals.research_interest_very_high || 0) > 0.5) return 'very_high';
  if ((signals.research_interest_high || 0) > 0.5) return 'high';
  if ((signals.research_interest_medium || 0) > 0.5) return 'medium';
  return 'low';
}

function getPhDInterest(analytics: BScChemistryAnalytics): string {
  const signals = analytics.signals || {};
  if ((signals.phd_interest_very_high || 0) > 0.5) return 'very_high';
  if ((signals.phd_interest_conditional || 0) > 0.5) return 'conditional';
  if ((signals.phd_interest_uncertain || 0) > 0.5) return 'uncertain';
  return 'low';
}

function getResearchExperience(analytics: BScChemistryAnalytics): string {
  const signals = analytics.signals || {};
  return (signals.research_experience_yes || 0) > 0.5 ? 'Yes' : 'No';
}

function getTimePressureLevel(analytics: BScChemistryAnalytics): string {
  const signals = analytics.signals || {};
  if ((signals.time_pressure_very_high || 0) > 0.5) return 'very_high';
  if ((signals.time_pressure_high || 0) > 0.5) return 'high';
  if ((signals.time_pressure_medium || 0) > 0.5) return 'medium';
  return 'low';
}

function getFinancialFeasibility(analytics: BScChemistryAnalytics): string {
  // Map from financial_feasibility_score to band
  const financialScore = analytics.indices.foundation_readiness || 50; // Approximate mapping
  if (financialScore >= 60) return 'feasible';
  if (financialScore >= 40) return 'challenging';
  return 'not_feasible';
}

function getIncomeUrgencyLevel(analytics: BScChemistryAnalytics): string {
  const signals = analytics.signals || {};
  if ((signals.income_urgency_very_high || 0) > 0.5) return 'very_high';
  if ((signals.income_urgency_high || 0) > 0.5) return 'high';
  if ((signals.income_urgency_medium || 0) > 0.5) return 'medium';
  return 'low';
}

function getFamilySupportLevel(analytics: BScChemistryAnalytics): string {
  const signals = analytics.signals || {};
  if ((signals.pg_support_high || 0) > 0.5) return 'high';
  if ((signals.pg_support_medium || 0) > 0.5) return 'medium';
  if ((signals.pg_support_low || 0) > 0.5) return 'low';
  return 'none';
}

function getLoanImpact(analytics: BScChemistryAnalytics): string {
  const signals = analytics.signals || {};
  if ((signals.loan_burden_high || 0) > 0.5) return 'high';
  if ((signals.loan_burden_medium || 0) > 0.5) return 'medium';
  if ((signals.loan_burden_low || 0) > 0.5) return 'low';
  return 'none';
}

function getRiskTolerance(analytics: BScChemistryAnalytics): string {
  const signals = analytics.signals || {};
  if ((signals.financial_risk_tolerance_high || 0) > 0.5) return 'high';
  if ((signals.financial_risk_tolerance_medium || 0) > 0.5) return 'medium';
  return 'low';
}

function getSupportSystemStrength(analytics: BScChemistryAnalytics): string {
  const signals = analytics.signals || {};
  if ((signals.support_system_strong || 0) > 0.5) return 'strong';
  if ((signals.support_system_medium || 0) > 0.5) return 'medium';
  return 'weak';
}

function getPrimaryWorries(analytics: BScChemistryAnalytics): string {
  // Extract from signals or return default
  const signals = analytics.signals || {};
  const worries: string[] = [];
  if ((signals.worry_financial || 0) > 0.3) worries.push('financial');
  if ((signals.worry_exam_failure || 0) > 0.3) worries.push('exam');
  if ((signals.worry_wrong_choice || 0) > 0.3) worries.push('career');
  if ((signals.worry_time_waste || 0) > 0.3) worries.push('time');
  if ((signals.worry_family || 0) > 0.3) worries.push('family');
  if ((signals.worry_comparison || 0) > 0.3) worries.push('comparison');
  return worries.length > 0 ? worries.join(', ') : 'general_uncertainty';
}

function getIndustryInterestLevel(analytics: BScChemistryAnalytics): string {
  const signals = analytics.signals || {};
  if ((signals.industry_interest_very_high || 0) > 0.5) return 'very_high';
  if ((signals.industry_interest_high || 0) > 0.5) return 'high';
  if ((signals.industry_interest_medium || 0) > 0.5) return 'medium';
  return 'low';
}

function getWorkEnvPreference(analytics: BScChemistryAnalytics): string {
  const signals = analytics.signals || {};
  if ((signals.work_env_academic || 0) > 0.5) return 'academic';
  if ((signals.work_env_industry_rd || 0) > 0.5) return 'industry_rd';
  if ((signals.work_env_pharma || 0) > 0.5) return 'pharma';
  if ((signals.work_env_teaching || 0) > 0.5) return 'teaching';
  return 'unclear';
}

function getPortfolioStrength(analytics: BScChemistryAnalytics): string {
  const signals = analytics.signals || {};
  if ((signals.portfolio_strength_high || 0) > 0.5) return 'strong';
  if ((signals.portfolio_strength_medium || 0) > 0.5) return 'moderate';
  return 'weak';
}

function getCodingProficiency(analytics: BScChemistryAnalytics): string {
  const signals = analytics.signals || {};
  if ((signals.coding_proficiency_high || 0) > 0.5) return 'high';
  if ((signals.coding_proficiency_medium || 0) > 0.5) return 'medium';
  if ((signals.coding_proficiency_low || 0) > 0.5) return 'low';
  return 'none';
}

function getSkillGaps(analytics: BScChemistryAnalytics): string {
  // Extract skill gaps from signals
  const signals = analytics.signals || {};
  const gaps: string[] = [];
  if ((signals.coding_proficiency_none || 0) > 0.5 || (signals.coding_proficiency_low || 0) > 0.5) gaps.push('coding');
  if ((signals.research_exposure_none || 0) > 0.5) gaps.push('research_experience');
  if (!(signals.internship_experience_yes > 0.5 || signals.internship_attempted > 0.5 || signals.internship_planned > 0.5)) gaps.push('industry_exposure');
  if ((signals.portfolio_strength_low || 0) > 0.5) gaps.push('portfolio');
  return gaps.length > 0 ? gaps.join(', ') : 'none';
}

function getTeachingInterest(analytics: BScChemistryAnalytics): string {
  const signals = analytics.signals || {};
  if ((signals.vision_teaching || 0) > 0.5) return 'high';
  return 'low';
}

function getPivotOpenness(analytics: BScChemistryAnalytics): string {
  const signals = analytics.signals || {};
  const pivotScore = (signals.pivot_data_science_openness || 0) + 
                     (signals.pivot_tech_openness || 0) + 
                     (signals.pivot_pharma_industry_openness || 0);
  return (pivotScore / 3).toFixed(2);
}

async function generateSlide(
  slideNum: number,
  slideTemplate: PathTemplate['slides'][keyof PathTemplate['slides']],
  analytics: BScChemistryAnalytics,
  pathGradient: string,
  userId?: string,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<{ slide: GeneratedSlide; model_used: string; cost_usd: number }> {
  const basePrompt = personalizePrompt(slideTemplate.promptTemplate, analytics, profile);
  
  // Math injection: Add calculated data as immutable facts
  const calculatedData = {
    year: analytics.year,
    theoretical_score: analytics.indices.theoretical_chemistry_score || 50,
    quantitative_score: analytics.indices.quantitative_score || 50,
    experimental_score: analytics.indices.experimental_chemistry_score || 50,
    foundation_readiness: analytics.indices.foundation_readiness || 50,
    career_clarity: analytics.indices.career_clarity || 50,
  };
  
  // Build profile context string
  const profileContext = profile ? `
**Student Profile:**
${profile.full_name ? `Name: ${profile.full_name}` : ''}
${profile.gender ? `Gender: ${profile.gender}` : ''}
${profile.college_name || profile.institution_name ? `Institution: ${profile.college_name || profile.institution_name}` : ''}
${profile.city_name || profile.city_state ? `Location: ${profile.city_state ? `${profile.city_name}, ${profile.city_state}` : profile.city_name}` : ''}
` : '';

  const prompt = `${basePrompt}${profileContext}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}`;

  // Load state if userId provided
  let state = null;
  if (userId) {
    state = await getSimulationState(userId);
    if (!state) {
      state = createInitialState(userId, 'chemistry', analytics.year, analytics);
      await saveSimulationState(userId, state);
    }
  }

  const models = selectAIModelsForSlide(analytics.year, slideNum, analytics);
  const criticalSlides = [1, 3]; // slide1 (reality check), slide3 (financial reality)
  const isCritical = criticalSlides.includes(slideNum);
  
  const aiGateway = new AIGateway();
  
  // Parallel execution
  const tasks: Array<ParallelTask<{content: string, model_used: string, token_usage?: any}>> = models.map(model => ({
    name: `${model.provider}-${model.model}`,
    execute: async () => {
      const response = await aiGateway.callAI({
        prompt,
        role: 'narrative',
        provider: model.provider,
        model: model.model,
      });
      
      if (!response.success || !response.content) {
        throw new Error(`Failed: ${response.error}`);
      }
      
      return {
        content: response.content,
        model_used: response.model_used || model.model,
        token_usage: response.token_usage,
      };
    },
  }));
  
  // Use consensus for critical slides, race for others
  const strategy = isCritical ? 'consensus' : 'race';
  const result = await executeParallel(tasks, strategy);
  
  if (!result.success || !result.data) {
    logger.error(`[BScChemistry] Failed to generate slide ${slideNum}`, { 
      errors: result.errors,
      path_id: analytics.user_id,
    });
    return {
      slide: {
        title: slideTemplate.title,
        content: `Career path content for ${slideTemplate.title} - personalized based on your chemistry profile.`,
        visual: 'Default visualization',
      },
      model_used: 'fallback',
      cost_usd: 0,
    };
  }
  
  // Validate body content
  const bodyValidation = SlideBodySchema.safeParse(result.data.content);
  if (!bodyValidation.success) {
    logger.warn(`[BScChemistry] Slide body validation failed, using content anyway`, {
      slideNum,
      length: result.data.content.length,
    });
  }
  
  // Update state
  if (userId && state) {
    await updateStateWithChoice(userId, analytics.user_id, `slide${slideNum}`);
  }
  
  const cost = calculateCostFromResponse(result.data.model_used, result.data.token_usage);
  const modelUsed = result.data.model_used.includes('gpt') ? 'gpt4o' : 'gemini';

  return {
    slide: {
      title: slideTemplate.title,
      content: result.data.content,
      visual: `Chemistry career visualization for ${slideTemplate.title}`,
    },
    model_used: modelUsed,
    cost_usd: cost,
  };
}

interface AIModelConfig {
  provider: 'openai' | 'gemini';
  model: string;
}

function selectAIModelsForSlide(
  year: number,
  slideNum: number,
  analytics: BScChemistryAnalytics,
  preference?: 'openai' | 'gemini'
): AIModelConfig[] {
  // Critical slides (financial, reality checks) use consensus
  const criticalSlides = [1, 3]; // slide1 (reality check), slide3 (financial reality)
  const isCritical = criticalSlides.includes(slideNum);
  
  // Year-based model selection
  if (year === 1) {
    if (isCritical) {
      return [
        { provider: 'openai', model: 'gpt-4o' },
        { provider: 'gemini', model: 'gemini-2.5-pro' },
      ];
    }
    return [
      { provider: 'gemini', model: 'gemini-2.5-flash' },
      { provider: 'openai', model: 'gpt-4o-mini' },
    ];
  }
  
  if (year === 2) {
    if (isCritical) {
      return [
        { provider: 'openai', model: 'gpt-4o' },
        { provider: 'gemini', model: 'gemini-2.5-pro' },
      ];
    }
    return [
      { provider: 'gemini', model: 'gemini-2.5-flash' },
      { provider: 'openai', model: 'gpt-4o-mini' },
    ];
  }
  
  // Year 3: Always parallel, consensus for critical
  if (isCritical) {
    return [
      { provider: 'openai', model: 'gpt-4o' },
      { provider: 'gemini', model: 'gemini-2.5-pro' },
    ];
  }
  return [
    { provider: 'gemini', model: 'gemini-2.5-flash' },
    { provider: 'openai', model: 'gpt-4o-mini' },
  ];
}

export async function generateBScChemistryPath(
  pathTemplate: PathTemplate,
  analytics: BScChemistryAnalytics,
  userId?: string,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<GeneratedPath> {
  const startTime = Date.now();
  
  logger.info('[BScChemistry] Starting path generation', {
    path_id: pathTemplate.id,
    user_id: analytics.user_id,
    year: analytics.year,
  });

  const slides: GeneratedSlide[] = [];
  const modelsUsed: Array<{ slide: number; model: string }> = [];
  let totalCost = 0;

  // Generate all 5 slides
  for (let i = 1; i <= 5; i++) {
    const slideTemplate = pathTemplate.slides[`slide${i}` as keyof typeof pathTemplate.slides];

    const { slide, model_used, cost_usd } = await generateSlide(
      i,
      slideTemplate,
      analytics,
      pathTemplate.gradient,
      userId || analytics.user_id, // Use provided userId or fallback to analytics.user_id
      profile
    );

    slides.push(slide);
    modelsUsed.push({ slide: i, model: model_used });
    totalCost += cost_usd;
  }

  const generationTime = Date.now() - startTime;

  logger.info('[BScChemistry] Path generation complete', {
    path_id: pathTemplate.id,
    total_slides: slides.length,
    total_cost_usd: totalCost.toFixed(3),
    generation_time_ms: generationTime,
  });

  return {
    pathId: pathTemplate.id,
    title: pathTemplate.title,
    icon: pathTemplate.icon,
    gradient: pathTemplate.gradient,
    slides,
    metadata: {
      generated_at: new Date().toISOString(),
      ai_models_used: modelsUsed,
      total_cost_usd: parseFloat(totalCost.toFixed(3)),
      generation_time_ms: generationTime,
    },
  };
}

export async function generateAllBScChemistryPaths(
  pathTemplates: PathTemplate[],
  analytics: BScChemistryAnalytics,
  userId?: string,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<GeneratedPath[]> {
  logger.info('[BScChemistry] Generating all paths', {
    user_id: analytics.user_id,
    year: analytics.year,
    template_count: pathTemplates.length,
  });

  const paths = await Promise.all(
    pathTemplates.map(template => generateBScChemistryPath(template, analytics, userId || analytics.user_id, profile))
  );

  const totalCost = paths.reduce((sum, path) => sum + path.metadata.total_cost_usd, 0);

  logger.info('[BScChemistry] All paths generated', {
    path_count: paths.length,
    total_cost_usd: totalCost.toFixed(2),
  });

  return paths;
}


