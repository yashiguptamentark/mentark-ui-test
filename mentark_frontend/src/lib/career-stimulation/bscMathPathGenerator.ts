/**
 * B.SC MATHEMATICS CAREER PATH GENERATOR
 * 
 * Intelligent AI model selection based on:
 * - Year (1 = exploratory, 2 = critical)
 * - Slide type (factual vs emotional vs analytical)
 * - Student profile (anxiety, pressure, gaps)
 * 
 * Year 1: Primarily Gemini (cost-effective, exploratory)
 */

import { AIGateway } from '../orchestration/aiGateway';
import { logger } from '../utils/logger';

// ==============================================================================
// TYPES
// ==============================================================================

export interface BScMathAnalytics {
  // Core scores
  scores: {
    abstraction_readiness: number;
    proof_comfort: number;
    learning_stability: number;
    conceptual_understanding: number;
    computational_skills: number;
  };
  
  // Competitive positioning
  competitive_position: string; // "Top 25%", "Top 50%", etc.
  competitive_percentile: number;
  
  // Risk factors
  financial_pressure: number; // 0-1
  financial_pressure_level: string; // "LOW", "MODERATE", "HIGH"
  
  // Weaknesses
  top_weaknesses: string[];
  top_strengths: string[];
  
  // Metadata
  age: number;
  year: 1 | 2 | 3;
  user_id: string;
  
  // Year 2 specific context (optional, populated only for Year 2)
  y2Context?: {
    // Specialization & Research
    specialization_clarity: string; // percentage as string
    research_readiness: string;
    research_orientation: string;
    teaching_interest: string;
    academic_path_commitment: string;
    masters_intention: string;
    mentorship_seeking: string;
    
    // Computational & Skills
    computational_readiness: string;
    applied_math_affinity: string;
    data_science_orientation: string;
    statistics_data_science_orientation: string;
    cs_interdisciplinary: string;
    finance_interdisciplinary: string;
    portfolio_status: string;
    coding_proficiency: string;
    skill_building_momentum: string;
    skill_investment_level: string;
    self_learning_activity: string;
    autonomous_learning: string;
    
    // Competitive
    competitive_readiness: string;
    exam_preparation: string;
    exam_preparation_intensity: string;
    top_tier_confidence: string;
    stress_resilience: string;
    
    // Financial & Timeline
    stipend_acceptance: string;
    family_support: string;
    career_timeline_patience: string;
    financial_independence_urgency: string;
  };

  // Year 3 specific context (optional, populated only for Year 3)
  y3Context?: {
    // Specialization & Decision
    specialization_clarity: string; // percentage as string
    specialization_clarity_band: string;
    decision_clarity: string;
    decision_confidence: string;
    decision_clarity_band: string;
    math_commitment: string;
    career_commitment_band: string;

    // Competitive Exams
    competitive_readiness: string;
    competitive_readiness_band: string;
    jam_readiness: string;
    net_readiness: string;
    jam_confidence_tier: string;
    net_confidence_tier: string;
    jam_prep_status: string;
    gate_prep_status: string;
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
    teaching_interest: string;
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
    pressure_tolerance: string;

    // Additional computed fields
    computational_readiness: string;
    data_science_orientation: string;
    finance_interest: string;
  };
}

export interface PathSlideTemplate {
  heading: string;
  subheading?: string;
  aiPrompt: string; // Template string with {{VARIABLES}}
  stats?: Array<{
    label: string;
    value: string; // Can include {{VARIABLES}}
    icon?: string;
  }>;
  callout?: {
    type: "warning" | "info" | "success";
    text: string; // Can include {{VARIABLES}}
  };
}

export interface PathTemplate {
  id: string;
  title: string;
  name: string;
  icon: string;
  gradient: string;
  description: string;
  aiModelPreference: "gemini" | "gpt4o" | "mixed"; // Default preference
  slides: {
    slide1: PathSlideTemplate;
    slide2: PathSlideTemplate;
    slide3: PathSlideTemplate;
    slide4: PathSlideTemplate;
    slide5: PathSlideTemplate;
  };
}

export interface GeneratedSlide {
  id: number;
  title: string;
  emoji: string;
  gradient: string;
  content: {
    heading: string;
    subheading?: string;
    body: string;
    stats?: Array<{ label: string; value: string; icon?: string }>;
    callout?: { type: "warning" | "info" | "success"; text: string };
  };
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

// ==============================================================================
// AI GATEWAY
// ==============================================================================

const aiGateway = new AIGateway();

// ==============================================================================
// AI MODEL SELECTION LOGIC
// ==============================================================================

function selectAIModel(
  year: 1 | 2 | 3,
  slideNum: number,
  analytics: BScMathAnalytics,
  pathPreference: string
): "gemini" | "gpt4o" {
  // YEAR 1: Always Gemini (exploratory phase, low stakes)
  if (year === 1) {
    logger.info('[BScMath] Year 1 → Gemini (exploratory)');
    return "gemini";
  }
  
  // YEAR 2: Smart selection based on slide type and student profile
  if (year === 2) {
    // HIGH PRESSURE STUDENTS: Use GPT-4o for all slides (they need empathy)
    if (analytics.financial_pressure > 0.8 || 
        analytics.top_weaknesses.length > 2) {
      logger.info('[BScMath] Year 2 → GPT-4o (high pressure student)');
      return "gpt4o";
    }
    
    // SLIDE-SPECIFIC SELECTION:
    // Slides 1, 2, 4, 5 = Emotional/Critical → GPT-4o
    // Slide 3 = Timeline/Factual → Gemini
    
    if ([1, 2, 4, 5].includes(slideNum)) {
      logger.info(`[BScMath] Year 2, Slide ${slideNum} → GPT-4o (critical content)`);
      return "gpt4o";
    } else {
      logger.info(`[BScMath] Year 2, Slide ${slideNum} → Gemini (factual content)`);
      return "gemini";
    }
  }
  
  // YEAR 3: Maximum GPT-4o use (THE decision year, maximum quality needed)
  if (year === 3) {
    // HIGH PRESSURE STUDENTS: Use GPT-4o for all slides
    if (analytics.financial_pressure > 0.7 || 
        analytics.top_weaknesses.length > 1) {
      logger.info('[BScMath] Year 3 → GPT-4o (high pressure student)');
      return "gpt4o";
    }
    
    // DEFAULT: GPT-4o for all slides (decision year needs maximum quality)
    logger.info(`[BScMath] Year 3, Slide ${slideNum} → GPT-4o (decision year)`);
    return "gpt4o";
  }
  
  return "gemini"; // Fallback
}

// ==============================================================================
// PROMPT PERSONALIZATION
// ==============================================================================

function personalizePrompt(
  promptTemplate: string,
  analytics: BScMathAnalytics
): string {
  let prompt = promptTemplate;
  
  // Replace variables
  const replacements: Record<string, string> = {
    '{{ABSTRACTION_READINESS}}': `${analytics.scores.abstraction_readiness}%`,
    '{{PROOF_COMFORT}}': `${analytics.scores.proof_comfort}%`,
    '{{LEARNING_STABILITY}}': `${analytics.scores.learning_stability}%`,
    '{{CONCEPTUAL_UNDERSTANDING}}': `${analytics.scores.conceptual_understanding}%`,
    '{{COMPUTATIONAL_SKILLS}}': `${analytics.scores.computational_skills}%`,
    '{{COMPETITIVE_POSITION}}': analytics.competitive_position,
    '{{FINANCIAL_PRESSURE}}': analytics.financial_pressure_level,
    '{{TOP_WEAKNESSES}}': analytics.top_weaknesses.join(', ') || 'None identified',
    '{{TOP_STRENGTHS}}': analytics.top_strengths.join(', ') || 'None identified',
    '{{AGE}}': analytics.age.toString(),
    '{{AGE_PLUS_3}}': (analytics.age + 3).toString(),
    '{{AGE_PLUS_5}}': (analytics.age + 5).toString(),
    '{{AGE_PLUS_6}}': (analytics.age + 6).toString(),
    '{{AGE_PLUS_8}}': (analytics.age + 8).toString(),
  };
  
  // Add Year 2 specific variables if available
  if (analytics.y2Context) {
    const y2Replacements: Record<string, string> = {
      '{{SPECIALIZATION_CLARITY}}': analytics.y2Context.specialization_clarity,
      '{{RESEARCH_READINESS}}': analytics.y2Context.research_readiness,
      '{{RESEARCH_ORIENTATION}}': analytics.y2Context.research_orientation,
      '{{TEACHING_INTEREST}}': analytics.y2Context.teaching_interest,
      '{{ACADEMIC_PATH_COMMITMENT}}': analytics.y2Context.academic_path_commitment,
      '{{MASTERS_INTENTION}}': analytics.y2Context.masters_intention,
      '{{MENTORSHIP_SEEKING}}': analytics.y2Context.mentorship_seeking,
      '{{COMPUTATIONAL_READINESS}}': analytics.y2Context.computational_readiness,
      '{{APPLIED_MATH_AFFINITY}}': analytics.y2Context.applied_math_affinity,
      '{{DATA_SCIENCE_ORIENTATION}}': analytics.y2Context.data_science_orientation,
      '{{STATISTICS_DATA_SCIENCE_ORIENTATION}}': analytics.y2Context.statistics_data_science_orientation,
      '{{CS_INTERDISCIPLINARY}}': analytics.y2Context.cs_interdisciplinary,
      '{{FINANCE_INTERDISCIPLINARY}}': analytics.y2Context.finance_interdisciplinary,
      '{{PORTFOLIO_STATUS}}': analytics.y2Context.portfolio_status,
      '{{CODING_PROFICIENCY}}': analytics.y2Context.coding_proficiency,
      '{{SKILL_BUILDING_MOMENTUM}}': analytics.y2Context.skill_building_momentum,
      '{{SKILL_INVESTMENT_LEVEL}}': analytics.y2Context.skill_investment_level,
      '{{SELF_LEARNING_ACTIVITY}}': analytics.y2Context.self_learning_activity,
      '{{AUTONOMOUS_LEARNING}}': analytics.y2Context.autonomous_learning,
      '{{COMPETITIVE_READINESS}}': analytics.y2Context.competitive_readiness,
      '{{EXAM_PREPARATION}}': analytics.y2Context.exam_preparation,
      '{{EXAM_PREPARATION_INTENSITY}}': analytics.y2Context.exam_preparation_intensity,
      '{{TOP_TIER_CONFIDENCE}}': analytics.y2Context.top_tier_confidence,
      '{{STRESS_RESILIENCE}}': analytics.y2Context.stress_resilience,
      '{{STIPEND_ACCEPTANCE}}': analytics.y2Context.stipend_acceptance,
      '{{FAMILY_SUPPORT}}': analytics.y2Context.family_support,
      '{{CAREER_TIMELINE_PATIENCE}}': analytics.y2Context.career_timeline_patience,
      '{{FINANCIAL_INDEPENDENCE_URGENCY}}': analytics.y2Context.financial_independence_urgency,
      '{{INDUSTRY_ORIENTATION}}': analytics.y2Context.data_science_orientation, // Map data science orientation to industry orientation
    };
    Object.assign(replacements, y2Replacements);
  }
  
  // Add Year 3 specific variables if available
  if (analytics.y3Context) {
    const y3Replacements: Record<string, string> = {
      // Specialization & Decision
      '{{SPECIALIZATION_CLARITY}}': analytics.y3Context.specialization_clarity,
      '{{DECISION_CLARITY}}': analytics.y3Context.decision_clarity,
      '{{DECISION_CONFIDENCE}}': analytics.y3Context.decision_confidence,
      '{{MATH_COMMITMENT}}': analytics.y3Context.math_commitment,
      
      // Competitive Exams
      '{{COMPETITIVE_READINESS}}': analytics.y3Context.competitive_readiness,
      '{{JAM_READINESS}}': analytics.y3Context.jam_readiness,
      '{{NET_READINESS}}': analytics.y3Context.net_readiness,
      '{{JAM_CONFIDENCE_TIER}}': analytics.y3Context.jam_confidence_tier.replace(/_/g, ' '),
      '{{NET_CONFIDENCE_TIER}}': analytics.y3Context.net_confidence_tier.replace(/_/g, ' '),
      '{{JAM_PREP_STATUS}}': analytics.y3Context.jam_prep_status,
      '{{GATE_PREP_STATUS}}': analytics.y3Context.gate_prep_status,
      '{{EXAM_PREPARATION_STATUS}}': analytics.y3Context.exam_preparation_status,
      
      // Financial
      '{{FINANCIAL_FEASIBILITY}}': analytics.y3Context.financial_feasibility_band,
      '{{PG_FINANCIAL_FEASIBILITY}}': analytics.y3Context.pg_financial_feasibility.replace(/_/g, ' '),
      '{{FAMILY_SUPPORT}}': analytics.y3Context.family_support,
      '{{INCOME_URGENCY}}': analytics.y3Context.income_urgency,
      '{{LOAN_IMPACT}}': analytics.y3Context.loan_impact,
      '{{RISK_TOLERANCE}}': analytics.y3Context.risk_tolerance,
      
      // Application & Portfolio
      '{{APPLICATION_READINESS}}': analytics.y3Context.application_readiness,
      '{{PORTFOLIO_STRENGTH}}': analytics.y3Context.portfolio_strength,
      '{{PORTFOLIO_BAND}}': analytics.y3Context.portfolio_band,
      '{{GITHUB_PRESENCE}}': analytics.y3Context.github_presence,
      '{{CODING_PROFICIENCY}}': analytics.y3Context.coding_proficiency,
      '{{RESEARCH_EXPERIENCE}}': analytics.y3Context.research_experience,
      
      // Research vs Industry
      '{{RESEARCH_VS_INDUSTRY_CLARITY}}': analytics.y3Context.research_vs_industry_clarity,
      '{{RESEARCH_INTEREST}}': analytics.y3Context.research_interest,
      '{{INDUSTRY_INTEREST}}': analytics.y3Context.industry_interest,
      '{{PHD_INTEREST}}': analytics.y3Context.phd_interest,
      '{{INDUSTRY_JOB_INTEREST}}': analytics.y3Context.industry_job_interest,
      
      // Path Readiness
      '{{MSC_READINESS}}': analytics.y3Context.msc_readiness,
      '{{PHD_READINESS}}': analytics.y3Context.phd_readiness,
      '{{INDUSTRY_READINESS}}': analytics.y3Context.industry_readiness,
      '{{TEACHING_READINESS}}': analytics.y3Context.teaching_readiness,
      '{{TEACHING_INTEREST}}': analytics.y3Context.teaching_interest,
      '{{OVERALL_TRANSITION_READINESS}}': analytics.y3Context.overall_transition_readiness,
      
      // Geographic & Mobility
      '{{GEOGRAPHIC_FLEXIBILITY}}': analytics.y3Context.geographic_flexibility,
      '{{MOBILITY_LEVEL}}': analytics.y3Context.mobility_level,
      '{{LOCATION_CONSTRAINTS}}': analytics.y3Context.location_constraints,
      
      // Pressure & Anxiety
      '{{DECISION_ANXIETY}}': analytics.y3Context.decision_anxiety,
      '{{TIME_PRESSURE}}': analytics.y3Context.time_pressure,
      '{{DECISION_PARALYSIS}}': analytics.y3Context.decision_paralysis,
      '{{SUPPORT_SYSTEM}}': analytics.y3Context.support_system,
      '{{PRIMARY_WORRIES}}': analytics.y3Context.primary_worries,
      '{{PRESSURE_TOLERANCE}}': analytics.y3Context.pressure_tolerance,
      
      // Additional computed fields
      '{{COMPUTATIONAL_READINESS}}': analytics.y3Context.computational_readiness,
      '{{DATA_SCIENCE_ORIENTATION}}': analytics.y3Context.data_science_orientation,
      '{{FINANCE_INTEREST}}': analytics.y3Context.finance_interest,
      '{{RESEARCH_READINESS}}': analytics.y3Context.phd_readiness, // Use PhD readiness as proxy for research readiness
    };
    Object.assign(replacements, y3Replacements);
  }
  
  // Add age calculations for Year 3
  if (analytics.year === 3) {
    replacements['{{AGE_PLUS_2}}'] = (analytics.age + 2).toString();
    replacements['{{AGE_PLUS_12}}'] = (analytics.age + 12).toString();
    replacements['{{AGE_PLUS_9}}'] = (analytics.age + 9).toString();
    replacements['{{AGE_PLUS_10}}'] = (analytics.age + 10).toString();
  }
  
  // Replace all variables
  for (const [key, value] of Object.entries(replacements)) {
    prompt = prompt.replace(new RegExp(key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), value);
  }
  
  return prompt;
}

// ==============================================================================
// SLIDE GENERATION
// ==============================================================================

async function generateSlide(
  template: PathSlideTemplate,
  pathTemplate: PathTemplate,
  slideNum: number,
  analytics: BScMathAnalytics
): Promise<GeneratedSlide> {
  const startTime = Date.now();
  
  // Personalize prompt
  const personalizedPrompt = personalizePrompt(template.aiPrompt, analytics);
  
  // Select AI model
  const model = selectAIModel(
    analytics.year,
    slideNum,
    analytics,
    pathTemplate.aiModelPreference
  );
  
  // Generate content
  // Map 'gpt4o' to 'openai' for AIGateway compatibility
  const modelPreference = model === 'gpt4o' ? 'openai' : model;
  
  const response = await aiGateway.callAI({
    prompt: personalizedPrompt,
    model_preference: modelPreference,
    role: 'narrative',
  });
  
  const generationTime = Date.now() - startTime;
  
  // Check if AI call was successful
  if (!response.success || !response.content) {
    logger.error(`[BScMath] AI call failed for slide ${slideNum}`, {
      error: response.error,
      pathId: pathTemplate.id,
    });
    throw new Error(response.error || `Failed to generate content for slide ${slideNum}`);
  }
  
  // Parse stats and callout
  const stats = template.stats?.map(stat => ({
    label: stat.label,
    value: personalizePrompt(stat.value, analytics),
    icon: stat.icon,
  }));
  
  const callout = template.callout ? {
    type: template.callout.type,
    text: personalizePrompt(template.callout.text, analytics),
  } : undefined;
  
  return {
    id: slideNum,
    title: template.heading,
    emoji: pathTemplate.icon,
    gradient: pathTemplate.gradient,
    content: {
      heading: template.heading,
      subheading: template.subheading,
      body: response.content,
      stats,
      callout,
    },
  };
}

// ==============================================================================
// PATH GENERATION
// ==============================================================================

export async function generateBScMathPath(
  pathTemplate: PathTemplate,
  analytics: BScMathAnalytics
): Promise<GeneratedPath> {
  const startTime = Date.now();
  const aiModelsUsed: Array<{ slide: number; model: string }> = [];
  
  try {
    // Generate all slides
    const slides = await Promise.all([
      generateSlide(pathTemplate.slides.slide1, pathTemplate, 1, analytics).then(slide => {
        aiModelsUsed.push({ slide: 1, model: selectAIModel(analytics.year, 1, analytics, pathTemplate.aiModelPreference) });
        return slide;
      }),
      generateSlide(pathTemplate.slides.slide2, pathTemplate, 2, analytics).then(slide => {
        aiModelsUsed.push({ slide: 2, model: selectAIModel(analytics.year, 2, analytics, pathTemplate.aiModelPreference) });
        return slide;
      }),
      generateSlide(pathTemplate.slides.slide3, pathTemplate, 3, analytics).then(slide => {
        aiModelsUsed.push({ slide: 3, model: selectAIModel(analytics.year, 3, analytics, pathTemplate.aiModelPreference) });
        return slide;
      }),
      generateSlide(pathTemplate.slides.slide4, pathTemplate, 4, analytics).then(slide => {
        aiModelsUsed.push({ slide: 4, model: selectAIModel(analytics.year, 4, analytics, pathTemplate.aiModelPreference) });
        return slide;
      }),
      generateSlide(pathTemplate.slides.slide5, pathTemplate, 5, analytics).then(slide => {
        aiModelsUsed.push({ slide: 5, model: selectAIModel(analytics.year, 5, analytics, pathTemplate.aiModelPreference) });
        return slide;
      }),
    ]);
    
    const generationTime = Date.now() - startTime;
    
    // Estimate cost (rough calculation)
    const totalCostUsd = aiModelsUsed.reduce((cost, usage) => {
      // Rough estimates: Gemini ~$0.02 per path, GPT-4o ~$0.10 per path
      return cost + (usage.model === 'gpt4o' ? 0.02 : 0.004);
    }, 0);
    
    return {
      pathId: pathTemplate.id,
      title: pathTemplate.title,
      icon: pathTemplate.icon,
      gradient: pathTemplate.gradient,
      slides,
      metadata: {
        generated_at: new Date().toISOString(),
        ai_models_used: aiModelsUsed,
        total_cost_usd: totalCostUsd,
        generation_time_ms: generationTime,
      },
    };
  } catch (error) {
    logger.error('[BScMath] Path generation failed', error);
    throw error;
  }
}

// Types are already exported as interfaces above


