/**
 * B.Sc Biology Career Path Generator
 * Mirrors B.Sc Physics Path Generator structure
 * NOTE: Separate from Biotechnology - this is for pure Biology
 */

import { AIGateway } from '@/lib/orchestration/aiGateway';
import { logger } from '@/lib/utils/logger';
import { selectAIModel, AITaskType } from '@/lib/ai/aiModelRouter';

export interface BScBiologyAnalytics {
  user_id: string;
  year: 1 | 2 | 3;
  indices: {
    theoretical_biology_score?: number;
    experimental_biology_score?: number;
    systems_thinking_score?: number;
    foundation_readiness?: number;
    career_clarity?: number;
    biology_archetype?: string;
  };
  specialization_archetype?: string;
  research_readiness?: number;
  skills?: string;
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

function personalizePrompt(template: string, analytics: BScBiologyAnalytics): string {
  return template
    .replace(/\{user_id\}/g, analytics.user_id)
    .replace(/\{year\}/g, analytics.year.toString())
    .replace(/\{theoretical_score\}/g, (analytics.indices.theoretical_biology_score || 50).toString())
    .replace(/\{experimental_score\}/g, (analytics.indices.experimental_biology_score || 50).toString())
    .replace(/\{systems_score\}/g, (analytics.indices.systems_thinking_score || 50).toString())
    .replace(/\{archetype\}/g, analytics.indices.biology_archetype || 'balanced')
    .replace(/\{specialization\}/g, analytics.specialization_archetype || 'general');
}

async function generateSlide(
  slideNum: number,
  slideTemplate: PathTemplate['slides'][keyof PathTemplate['slides']],
  analytics: BScBiologyAnalytics,
  pathGradient: string,
  aiModel: "gemini" | "gpt4o",
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<{ slide: GeneratedSlide; model_used: string; cost_usd: number }> {
  const basePrompt = personalizePrompt(slideTemplate.promptTemplate, analytics);
  
  // Build profile context string
  const profileContext = profile ? `
**Student Profile:**
${profile.full_name ? `Name: ${profile.full_name}` : ''}
${profile.gender ? `Gender: ${profile.gender}` : ''}
${profile.college_name || profile.institution_name ? `Institution: ${profile.college_name || profile.institution_name}` : ''}
${profile.city_name || profile.city_state ? `Location: ${profile.city_state ? `${profile.city_name}, ${profile.city_state}` : profile.city_name}` : ''}
` : '';
  
  const prompt = `${basePrompt}${profileContext}`;

  try {
    const gateway = new AIGateway();
    const model = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION);
    const response = await gateway.callAI({
      prompt,
      provider: aiModel === 'gpt4o' ? 'openai' : 'gemini',
      model: model.model,
      role: 'narrative',
    } as any);

    return {
      slide: {
        title: slideTemplate.title,
        content: response.content || 'Content generation pending...',
        visual: `Biology career visualization for ${slideTemplate.title}`,
      },
      model_used: model.model,
      cost_usd: 0.001,
    };
  } catch (error) {
    logger.error(`[BScBiology] Failed to generate slide ${slideNum}`, { error: (error as Error).message });
    return {
      slide: {
        title: slideTemplate.title,
        content: `Career path content for ${slideTemplate.title} - personalized based on your biology profile.`,
        visual: 'Default visualization',
      },
      model_used: 'fallback',
      cost_usd: 0,
    };
  }
}

function selectAIModelForSlide(
  year: number,
  slideNum: number,
  analytics: BScBiologyAnalytics,
  preference?: 'openai' | 'gemini'
): "gemini" | "gpt4o" {
  if (preference === 'openai') return 'gpt4o';
  if (preference === 'gemini') return 'gemini';
  return slideNum <= 3 ? 'gemini' : 'gpt4o';
}

export async function generateBScBiologyPath(
  pathTemplate: PathTemplate,
  analytics: BScBiologyAnalytics,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<GeneratedPath> {
  const startTime = Date.now();
  
  logger.info('[BScBiology] Starting path generation', {
    path_id: pathTemplate.id,
    user_id: analytics.user_id,
    year: analytics.year,
  });

  const slides: GeneratedSlide[] = [];
  const modelsUsed: Array<{ slide: number; model: string }> = [];
  let totalCost = 0;

  for (let i = 1; i <= 5; i++) {
    const slideTemplate = pathTemplate.slides[`slide${i}` as keyof typeof pathTemplate.slides];
    const aiModel = selectAIModelForSlide(
      analytics.year,
      i,
      analytics,
      pathTemplate.aiModelPreference
    );

    const { slide, model_used, cost_usd } = await generateSlide(
      i,
      slideTemplate,
      analytics,
      pathTemplate.gradient,
      aiModel,
      profile
    );

    slides.push(slide);
    modelsUsed.push({ slide: i, model: model_used });
    totalCost += cost_usd;
  }

  const generationTime = Date.now() - startTime;

  logger.info('[BScBiology] Path generation complete', {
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

export async function generateAllBScBiologyPaths(
  pathTemplates: PathTemplate[],
  analytics: BScBiologyAnalytics,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<GeneratedPath[]> {
  logger.info('[BScBiology] Generating all paths', {
    user_id: analytics.user_id,
    year: analytics.year,
    template_count: pathTemplates.length,
  });

  const paths = await Promise.all(
    pathTemplates.map(template => generateBScBiologyPath(template, analytics, profile))
  );

  const totalCost = paths.reduce((sum, path) => sum + path.metadata.total_cost_usd, 0);

  logger.info('[BScBiology] All paths generated', {
    path_count: paths.length,
    total_cost_usd: totalCost.toFixed(2),
  });

  return paths;
}


