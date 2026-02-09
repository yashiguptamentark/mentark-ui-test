/**
 * B.SC PHYSICS CAREER PATH GENERATOR
 * 
 * Intelligent AI model selection based on:
 * - Year (1 = exploratory, 2 = critical)
 * - Slide type (factual vs emotional vs analytical)
 * - Student profile (anxiety, pressure, gaps)
 * 
 * Year 1: Primarily Gemini (cost-effective, exploratory)
 * Year 2: Mix of Gemini + GPT-4o (quality where it matters)
 */

import { AIGateway } from '../orchestration/aiGateway';
import { logger } from '../utils/logger';

// ==============================================================================
// TYPES
// ==============================================================================

export interface BScPhysicsAnalytics {
  // Core scores
  scores: {
    math_readiness: number;
    research_engagement: number;
    experimental_score: number;
    theoretical_understanding: number;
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
  
  // Year 3 specific fields (optional)
  jam_prep_status?: string;
  gate_prep_status?: string;
  decision_clarity?: string;
  income_urgency?: string;
  teaching_interest?: string;
  coding_skills?: string;
  skills?: string;

  // Year 3 specific context (optional, populated only for Year 3)
  y3Context?: {
    // Specialization & Decision
    specialization_clarity: string;
    specialization_clarity_band: string;
    decision_clarity: string;
    decision_confidence: string;
    decision_clarity_band: string;
    physics_commitment: string;
    career_commitment_band: string;

    // Competitive Exams
    competitive_readiness: string;
    competitive_readiness_band: string;
    jam_readiness: string;
    gate_readiness: string;
    jam_confidence_tier: string;
    gate_confidence_tier: string;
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
  analytics: BScPhysicsAnalytics,
  pathPreference: string
): "gemini" | "gpt4o" {
  // YEAR 1: Always Gemini (exploratory phase, low stakes)
  if (year === 1) {
    logger.info('[BScPhysics] Year 1 → Gemini (exploratory)');
    return "gemini";
  }
  
  // YEAR 2: Smart selection based on slide type and student profile
  if (year === 2) {
    // HIGH PRESSURE STUDENTS: Use GPT-4o for all slides (they need empathy)
    if (analytics.financial_pressure > 0.8 || 
        analytics.top_weaknesses.length > 2) {
      logger.info('[BScPhysics] Year 2 → GPT-4o (high pressure student)');
      return "gpt4o";
    }
    
    // SLIDE-SPECIFIC SELECTION:
    // Slides 1, 2, 4, 5 = Emotional/Critical → GPT-4o
    // Slide 3 = Timeline/Factual → Gemini
    
    if ([1, 2, 4, 5].includes(slideNum)) {
      logger.info(`[BScPhysics] Year 2, Slide ${slideNum} → GPT-4o (critical content)`);
      return "gpt4o";
    } else {
      logger.info(`[BScPhysics] Year 2, Slide ${slideNum} → Gemini (factual content)`);
      return "gemini";
    }
  }
  
  // YEAR 3: Maximum GPT-4o use (THE decision year, maximum quality needed)
  if (year === 3) {
    // HIGH PRESSURE STUDENTS: Use GPT-4o for all slides
    if (analytics.financial_pressure > 0.7 || 
        analytics.top_weaknesses.length > 1) {
      logger.info('[BScPhysics] Year 3 → GPT-4o (high pressure student)');
      return "gpt4o";
    }
    
    // DEFAULT: GPT-4o for all slides (decision year needs maximum quality)
    logger.info(`[BScPhysics] Year 3, Slide ${slideNum} → GPT-4o (decision year)`);
    return "gpt4o";
  }
  
  return "gemini"; // Fallback
}

// ==============================================================================
// PROMPT PERSONALIZATION
// ==============================================================================

function personalizePrompt(
  promptTemplate: string,
  analytics: BScPhysicsAnalytics
): string {
  let prompt = promptTemplate;
  
  // Replace variables
  const replacements: Record<string, string> = {
    '{{MATH_READINESS}}': `${analytics.scores.math_readiness}%`,
    '{{RESEARCH_ENGAGEMENT}}': `${analytics.scores.research_engagement}%`,
    '{{COMPETITIVE_POSITION}}': analytics.competitive_position,
    '{{FINANCIAL_PRESSURE}}': analytics.financial_pressure_level,
    '{{TOP_WEAKNESSES}}': analytics.top_weaknesses.join(', ') || 'None identified',
    '{{TOP_STRENGTHS}}': analytics.top_strengths.join(', ') || 'None identified',
    '{{AGE}}': analytics.age.toString(),
    '{{AGE_PLUS_3}}': (analytics.age + 3).toString(),
    '{{AGE_PLUS_5}}': (analytics.age + 5).toString(),
    '{{AGE_PLUS_6}}': (analytics.age + 6).toString(),
    '{{AGE_PLUS_8}}': (analytics.age + 8).toString(),
    '{{AGE_PLUS_9}}': (analytics.age + 9).toString(),
    '{{AGE_PLUS_10}}': (analytics.age + 10).toString(),
    '{{AGE_PLUS_12}}': (analytics.age + 12).toString(),
    // Year 3 specific variables (with fallbacks)
    '{{JAM_PREP_STATUS}}': analytics.jam_prep_status || 'Not started',
    '{{GATE_PREP_STATUS}}': analytics.gate_prep_status || 'Not started',
    '{{DECISION_CLARITY}}': analytics.decision_clarity || 'Unclear',
    '{{INCOME_URGENCY}}': analytics.income_urgency || 'Medium',
    '{{TEACHING_INTEREST}}': analytics.teaching_interest || 'Moderate',
    '{{CODING_SKILLS}}': analytics.coding_skills || 'Basic',
    '{{SKILLS}}': analytics.skills || 'Basic physics knowledge',
  };
  
  Object.entries(replacements).forEach(([key, value]) => {
    prompt = prompt.replace(new RegExp(key, 'g'), value);
  });
  
  return prompt;
}

function personalizeStats(
  stats: Array<{ label: string; value: string; icon?: string }> | undefined,
  analytics: BScPhysicsAnalytics
): Array<{ label: string; value: string; icon?: string }> {
  if (!stats) return [];
  
  return stats.map(stat => ({
    ...stat,
    value: personalizePrompt(stat.value, analytics)
  }));
}

function personalizeCallout(
  callout: { type: "warning" | "info" | "success"; text: string } | undefined,
  analytics: BScPhysicsAnalytics
): { type: "warning" | "info" | "success"; text: string } | undefined {
  if (!callout) return undefined;
  
  return {
    ...callout,
    text: personalizePrompt(callout.text, analytics)
  };
}

// ==============================================================================
// SLIDE GENERATION
// ==============================================================================

async function generateSlideContent(
  promptTemplate: string,
  analytics: BScPhysicsAnalytics,
  aiModel: "gemini" | "gpt4o"
): Promise<string> {
  const personalizedPrompt = personalizePrompt(promptTemplate, analytics);
  
  try {
    logger.info('[BScPhysics] Generating slide content', {
      ai_model: aiModel,
      prompt_length: personalizedPrompt.length,
    });
    
    const response = await aiGateway.callAI({
      prompt: personalizedPrompt,
      role: 'narrative',
      model_preference: aiModel === 'gpt4o' ? 'openai' : 'gemini',
    });
    
    return response.content || 'Failed to generate content.';
  } catch (error) {
    logger.error('[BScPhysics] Slide generation failed', {
      error: (error as Error).message,
      ai_model: aiModel,
    });
    
    // Fallback to other model
    if (aiModel === 'gemini') {
      logger.info('[BScPhysics] Retrying with GPT-4o');
      return generateSlideContent(promptTemplate, analytics, 'gpt4o');
    }
    
    throw error;
  }
}

const SLIDE_EMOJIS = ['⚡', '💪', '📅', '💸', '⚠️'];
const SLIDE_TITLES = [
  'Reality Check',
  'The Grind',
  'Your Timeline',
  'Hidden Costs',
  'What Breaks First'
];

async function generateSlide(
  slideNum: number,
  slideTemplate: PathSlideTemplate,
  analytics: BScPhysicsAnalytics,
  pathGradient: string,
  aiModel: "gemini" | "gpt4o"
): Promise<{ slide: GeneratedSlide; model_used: string; cost_usd: number }> {
  const startTime = Date.now();
  
  // Generate main content
  const content = await generateSlideContent(
    slideTemplate.aiPrompt,
    analytics,
    aiModel
  );
  
  // Personalize stats and callout
  const stats = personalizeStats(slideTemplate.stats, analytics);
  const callout = personalizeCallout(slideTemplate.callout, analytics);
  
  const generationTime = Date.now() - startTime;
  
  // Calculate cost (approximate)
  const cost = aiModel === 'gpt4o' ? 0.08 : 0.015; // Per slide
  
  logger.info('[BScPhysics] Slide generated', {
    slide_num: slideNum,
    ai_model: aiModel,
    generation_time_ms: generationTime,
    cost_usd: cost,
  });
  
  return {
    slide: {
      id: slideNum,
      title: SLIDE_TITLES[slideNum - 1],
      emoji: SLIDE_EMOJIS[slideNum - 1],
      gradient: pathGradient,
      content: {
        heading: slideTemplate.heading,
        subheading: slideTemplate.subheading,
        body: content,
        stats,
        callout,
      },
    },
    model_used: aiModel,
    cost_usd: cost,
  };
}

// ==============================================================================
// MAIN PATH GENERATION FUNCTION
// ==============================================================================

export async function generateBScPhysicsPath(
  pathTemplate: PathTemplate,
  analytics: BScPhysicsAnalytics
): Promise<GeneratedPath> {
  const startTime = Date.now();
  
  logger.info('[BScPhysics] Starting path generation', {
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
    
    // Select AI model
    const aiModel = selectAIModel(
      analytics.year,
      i,
      analytics,
      pathTemplate.aiModelPreference
    );
    
    // Generate slide
    const { slide, model_used, cost_usd } = await generateSlide(
      i,
      slideTemplate,
      analytics,
      pathTemplate.gradient,
      aiModel
    );
    
    slides.push(slide);
    modelsUsed.push({ slide: i, model: model_used });
    totalCost += cost_usd;
  }
  
  const generationTime = Date.now() - startTime;
  
  logger.info('[BScPhysics] Path generation complete', {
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

// ==============================================================================
// BATCH GENERATION (Generate all eligible paths for a student)
// ==============================================================================

export async function generateAllBScPhysicsPaths(
  pathTemplates: PathTemplate[],
  analytics: BScPhysicsAnalytics
): Promise<GeneratedPath[]> {
  logger.info('[BScPhysics] Generating all paths', {
    user_id: analytics.user_id,
    year: analytics.year,
    template_count: pathTemplates.length,
  });
  
  // Generate paths in parallel
  const paths = await Promise.all(
    pathTemplates.map(template => generateBScPhysicsPath(template, analytics))
  );
  
  const totalCost = paths.reduce((sum, path) => sum + path.metadata.total_cost_usd, 0);
  
  logger.info('[BScPhysics] All paths generated', {
    path_count: paths.length,
    total_cost_usd: totalCost.toFixed(2),
  });
  
  return paths;
}


