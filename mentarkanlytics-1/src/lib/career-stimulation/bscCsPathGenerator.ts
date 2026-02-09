/**
 * B.SC COMPUTER SCIENCE CAREER PATH GENERATOR
 * 
 * Generates personalized career path slides for B.Sc CS students
 * Year 1: All Gemini (cost-effective, exploratory phase)
 */

import { AIGateway } from '../orchestration/aiGateway';
import { logger } from '../utils/logger';
import type { BScMathAnalytics, PathTemplate, GeneratedPath, GeneratedSlide, PathSlideTemplate } from './bscMathPathGenerator';
import type { BScCsY1Analytics } from '@/lib/analytics/bsc-cs-y1-analytics';
import type { BScCsY2Analytics } from '@/lib/analytics/bsc-cs-y2-analytics';
import type { BScCsY3Analytics } from '@/lib/analytics/bsc-cs-y3-analytics';
import { getCsTemplateVariables, getCsTemplateVariablesY2, getCsTemplateVariablesY3 } from './bscCsAnalyticsTransformer';

// Re-export types
export type { PathTemplate, GeneratedPath, GeneratedSlide, PathSlideTemplate } from './bscMathPathGenerator';

// ==============================================================================
// AI GATEWAY
// ==============================================================================

const aiGateway = new AIGateway();

// ==============================================================================
// AI MODEL SELECTION LOGIC (Year 1: Always Gemini)
// ==============================================================================

function selectAIModel(
  year: 1 | 2 | 3,
  slideNum: number,
  pathPreference: string
): "gemini" | "gpt4o" {
  // YEAR 1: Always Gemini (exploratory phase, cost-effective)
  if (year === 1) {
    logger.info('[BScCS] Year 1 → Gemini (exploratory)');
    return "gemini";
  }
  
  // YEAR 2: Use path preference (defaults to GPT-4o for decision-critical phase)
  if (year === 2) {
    if (pathPreference === 'gemini') {
      logger.info('[BScCS] Year 2 → Gemini (path preference)');
      return "gemini";
    }
    logger.info('[BScCS] Year 2 → GPT-4o (decision-critical)');
    return "gpt4o";
  }
  
  // Year 3: Default to GPT-4o (when implemented)
  return "gpt4o";
}

// ==============================================================================
// PROMPT PERSONALIZATION (CS-Specific Variables)
// ==============================================================================

function personalizePrompt(
  promptTemplate: string,
  analytics: BScMathAnalytics,
  csAnalytics: BScCsY1Analytics | BScCsY2Analytics | BScCsY3Analytics
): string {
  let prompt = promptTemplate;
  
  // Get CS-specific template variables (use appropriate function based on year)
  const csVariables = analytics.year === 1
    ? getCsTemplateVariables(csAnalytics as BScCsY1Analytics)
    : analytics.year === 2
    ? getCsTemplateVariablesY2(csAnalytics as BScCsY2Analytics)
    : getCsTemplateVariablesY3(csAnalytics as BScCsY3Analytics);
  
  // Base replacements (from transformed analytics)
  const replacements: Record<string, string> = {
    '{{AGE}}': analytics.age.toString(),
    '{{COMPETITIVE_POSITION}}': analytics.competitive_position,
    '{{FINANCIAL_PRESSURE}}': analytics.financial_pressure_level,
    '{{TOP_WEAKNESSES}}': analytics.top_weaknesses.join(', ') || 'None identified',
    '{{TOP_STRENGTHS}}': analytics.top_strengths.join(', ') || 'None identified',
  };
  
  // Add CS-specific variables
  Object.entries(csVariables).forEach(([key, value]) => {
    replacements[`{{${key}}}`] = String(value);
  });
  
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
  analytics: BScMathAnalytics,
  csAnalytics: BScCsY1Analytics | BScCsY2Analytics | BScCsY3Analytics
): Promise<GeneratedSlide> {
  const startTime = Date.now();
  
  // Personalize prompt with CS-specific variables
  const personalizedPrompt = personalizePrompt(template.aiPrompt, analytics, csAnalytics);
  
  // Select AI model (Year 1: always Gemini)
  const model = selectAIModel(
    analytics.year,
    slideNum,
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
    logger.error(`[BScCS] AI call failed for slide ${slideNum}`, {
      error: response.error,
      pathId: pathTemplate.id,
    });
    throw new Error(response.error || `Failed to generate content for slide ${slideNum}`);
  }
  
  // Parse stats and callout with CS variables
  const stats = template.stats?.map(stat => ({
    label: stat.label,
    value: personalizePrompt(stat.value, analytics, csAnalytics),
    icon: stat.icon,
  }));
  
  const callout = template.callout ? {
    type: template.callout.type,
    text: personalizePrompt(template.callout.text, analytics, csAnalytics),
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

export async function generateBScCsPath(
  pathTemplate: PathTemplate,
  analytics: BScMathAnalytics,
  csAnalytics: BScCsY1Analytics | BScCsY2Analytics | BScCsY3Analytics
): Promise<GeneratedPath> {
  const startTime = Date.now();
  const aiModelsUsed: Array<{ slide: number; model: string }> = [];
  
  try {
    // Generate all slides in parallel
    const slides = await Promise.all([
      generateSlide(pathTemplate.slides.slide1, pathTemplate, 1, analytics, csAnalytics).then(slide => {
        aiModelsUsed.push({ slide: 1, model: selectAIModel(analytics.year, 1, pathTemplate.aiModelPreference) });
        return slide;
      }),
      generateSlide(pathTemplate.slides.slide2, pathTemplate, 2, analytics, csAnalytics).then(slide => {
        aiModelsUsed.push({ slide: 2, model: selectAIModel(analytics.year, 2, pathTemplate.aiModelPreference) });
        return slide;
      }),
      generateSlide(pathTemplate.slides.slide3, pathTemplate, 3, analytics, csAnalytics).then(slide => {
        aiModelsUsed.push({ slide: 3, model: selectAIModel(analytics.year, 3, pathTemplate.aiModelPreference) });
        return slide;
      }),
      generateSlide(pathTemplate.slides.slide4, pathTemplate, 4, analytics, csAnalytics).then(slide => {
        aiModelsUsed.push({ slide: 4, model: selectAIModel(analytics.year, 4, pathTemplate.aiModelPreference) });
        return slide;
      }),
      generateSlide(pathTemplate.slides.slide5, pathTemplate, 5, analytics, csAnalytics).then(slide => {
        aiModelsUsed.push({ slide: 5, model: selectAIModel(analytics.year, 5, pathTemplate.aiModelPreference) });
        return slide;
      }),
    ]);
    
    const generationTime = Date.now() - startTime;
    
    // Estimate cost (rough calculation)
    // Gemini: ~$0.004 per slide, GPT-4o: ~$0.02 per slide
    const totalCostUsd = aiModelsUsed.reduce((cost, usage) => {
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
    logger.error('[BScCS] Path generation failed', error);
    throw error;
  }
}



