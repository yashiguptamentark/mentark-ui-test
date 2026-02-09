/**
 * Graduate Analytics AI Language Layer
 * 
 * Generates personalized, year-wise, degree-aware, context-aware descriptions
 * for cognitive patterns and academic readiness in graduate analytics.
 * 
 * ROBUST ERROR HANDLING:
 * - Retry logic with exponential backoff
 * - Multiple provider fallbacks (OpenAI → Gemini → Gemini Research)
 * - Timeout protection (30s max)
 * - Robust JSON parsing
 * - Data validation before AI calls
 * - Structured error responses
 */

import { AIGateway } from '../orchestration/aiGateway';
import { Page1AnalyticsPayload } from '../analytics/types';
import { getYearContext } from '../analytics/config/yearContext';
import { logger } from '../utils/logger';
import { selectAIModel, AITaskType } from './aiModelRouter';

export interface GraduateAnalyticsAIDescriptions {
  cognitivePatterns: {
    summary: string;
    description: string;
  };
  academicReadiness: {
    summary: string;
    description: string;
  };
}

interface GenerationResult {
  summary: string;
  description: string;
  success: boolean;
  error?: string;
}

/**
 * Generate personalized descriptions for cognitive patterns and academic readiness
 */
export async function generateGraduateAnalyticsAIDescriptions(
  analytics: Page1AnalyticsPayload,
  branch: string,
  year: number,
  stream?: string | null
): Promise<GraduateAnalyticsAIDescriptions> {
  const yearConfig = getYearContext(year as 1 | 2 | 3 | 4);
  const aiGateway = new AIGateway();

  // Validate data before AI calls
  const cognitiveIndices = analytics.cognitiveOverview?.indices || [];
  const academicSkills = analytics.academicReadiness?.skills || [];

  if (cognitiveIndices.length === 0 && academicSkills.length === 0) {
    logger.warn('[GraduateAnalyticsAI] No cognitive or academic data available');
    throw new Error('No analytics data available for generating descriptions');
  }

  // Build cognitive indices summary
  const topCognitiveIndices = cognitiveIndices.length > 0
    ? cognitiveIndices
        .sort((a, b) => b.score - a.score)
        .slice(0, 5)
        .map(i => `${i.label}: ${Math.round(i.score * 100)}%`)
        .join(', ')
    : 'No cognitive data available';

  // Build academic skills summary
  const academicSummary = academicSkills.length > 0
    ? academicSkills
        .map(s => `${s.name.replace(/academic_|_index/g, '').replace(/_/g, ' ')}: ${Math.round(s.score * 100)}% (${s.readinessLevel})`)
        .join(', ')
    : 'No academic data available';

  // Get branch label - comprehensive mapping for all degrees
  const branchLabels: Record<string, string> = {
    // Engineering streams
    'CSE': 'Computer Science Engineering',
    'Mechanical': 'Mechanical Engineering',
    'Electrical': 'Electrical Engineering',
    'Electronics': 'Electronics Engineering',
    'ECE': 'Electronics & Communication Engineering',
    'EE': 'Electrical Engineering',
    'ME': 'Mechanical Engineering',
    // Science streams
    'BSC': 'B.Sc',
    'MATH': 'B.Sc Mathematics',
    'PHYSICS': 'B.Sc Physics',
    'BSC_PHYSICS': 'B.Sc Physics',
    // Arts streams
    'BA': 'BA',
    'BA_GENERAL': 'BA General',
    'Arts': 'Arts',
    'JMC': 'Journalism & Mass Communication',
    // Commerce streams
    'BBA': 'BBA',
    'BBA_GENERAL': 'BBA',
    'BCOM': 'B.Com',
    'BCom': 'B.Com',
    // Pharmacy
    'Pharmacy': 'B.Pharm',
    'PHARMACY': 'B.Pharm',
  };
  const branchLabel = branchLabels[branch] || branch;

  // Enhanced prompt for cognitive patterns with better context
  const cognitivePrompt = `You are an expert academic advisor for ${branchLabel} students in Year ${year}. Explain and describe their cognitive patterns based on the data provided.

STUDENT CONTEXT:
- Academic Year: Year ${year} (${yearConfig.emphasis})
- Branch: ${branchLabel}
- Year Focus: ${yearConfig.focusAreas?.join(', ') || 'General development'}
${stream ? `- Stream: ${stream}` : ''}

COGNITIVE INDICES (0-100%):
${topCognitiveIndices}

YEAR-SPECIFIC CONTEXT:
- Year ${year} Emphasis: ${yearConfig.emphasis}
- Focus Areas: ${yearConfig.focusAreas?.join(', ') || 'General development'}
- Typical Year ${year} Focus: ${yearConfig.emphasis}

CRITICAL RULES:
- Be personalized and specific to their actual cognitive scores
- Reference the specific indices by name (e.g., "Pattern Recognition Index", "Analytical Thinking Index")
- Make it year-aware (Year ${year} context: ${yearConfig.emphasis})
- Make it degree-aware (${branchLabel} specific)
- Connect cognitive patterns to how they learn and process information
- Use descriptive language, not prescriptive
- No recommendations or career advice
- Focus on explaining what these patterns mean for their learning style
- Keep it concise (2-3 sentences)
- Be encouraging and validating

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary highlighting key cognitive strengths",
  "description": "2-3 sentence personalized description explaining their cognitive patterns in context of Year ${year} ${branchLabel} studies"
}

Tone: Descriptive, personalized, context-aware, encouraging, validating.`;

  // Enhanced prompt for academic readiness with better context
  const academicPrompt = `You are an expert academic advisor for ${branchLabel} students in Year ${year}. Explain and describe their academic readiness based on the data provided.

STUDENT CONTEXT:
- Academic Year: Year ${year} (${yearConfig.emphasis})
- Branch: ${branchLabel}
- Year Focus: ${yearConfig.focusAreas?.join(', ') || 'General development'}
${stream ? `- Stream: ${stream}` : ''}

ACADEMIC READINESS SKILLS:
${academicSummary}

YEAR-SPECIFIC CONTEXT:
- Year ${year} Emphasis: ${yearConfig.emphasis}
- Focus Areas: ${yearConfig.focusAreas?.join(', ') || 'General development'}
- Typical Year ${year} Focus: ${yearConfig.emphasis}

CRITICAL RULES:
- Be personalized and specific to their actual academic scores
- Reference the specific skills by name (e.g., "Problem Solving Readiness", "Conceptual Readiness")
- Make it year-aware (Year ${year} context: ${yearConfig.emphasis})
- Make it degree-aware (${branchLabel} specific)
- Connect readiness levels to their academic foundation and potential
- Use descriptive language, not prescriptive
- No recommendations or career advice
- Focus on explaining what these readiness levels mean for their academic foundation
- Keep it concise (2-3 sentences)
- Be encouraging and validating

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary highlighting key academic readiness areas",
  "description": "2-3 sentence personalized description explaining their academic readiness in context of Year ${year} ${branchLabel} studies"
}

Tone: Descriptive, personalized, context-aware, encouraging, validating.`;

  try {
    // Generate both descriptions in parallel using Promise.allSettled for partial success handling
    const [cognitiveSettled, academicSettled] = await Promise.allSettled([
      generateDescriptionWithRetry(cognitivePrompt, aiGateway, 'cognitive', topCognitiveIndices, branchLabel, year),
      generateDescriptionWithRetry(academicPrompt, aiGateway, 'academic', academicSummary, branchLabel, year),
    ]);

    // Extract results from settled promises
    const cognitiveResult = cognitiveSettled.status === 'fulfilled' 
      ? cognitiveSettled.value 
      : { summary: '', description: '', success: false, error: cognitiveSettled.reason?.message || 'Unknown error' };
    
    const academicResult = academicSettled.status === 'fulfilled'
      ? academicSettled.value
      : { summary: '', description: '', success: false, error: academicSettled.reason?.message || 'Unknown error' };

    // If both failed, throw error to trigger fallback
    if (!cognitiveResult.success && !academicResult.success) {
      throw new Error(`Both descriptions failed: Cognitive: ${cognitiveResult.error}, Academic: ${academicResult.error}`);
    }

    // Log partial failures
    if (!cognitiveResult.success) {
      logger.warn('[GraduateAnalyticsAI] Cognitive description failed, using fallback', { error: cognitiveResult.error });
    }
    if (!academicResult.success) {
      logger.warn('[GraduateAnalyticsAI] Academic description failed, using fallback', { error: academicResult.error });
    }

    // Generate fallbacks for failed descriptions
    const finalCognitive = cognitiveResult.success 
      ? { summary: cognitiveResult.summary, description: cognitiveResult.description }
      : generateFallbackDescription('cognitive', topCognitiveIndices, branchLabel, year, cognitiveIndices);
    
    const finalAcademic = academicResult.success
      ? { summary: academicResult.summary, description: academicResult.description }
      : generateFallbackDescription('academic', academicSummary, branchLabel, year, academicSkills);

    return {
      cognitivePatterns: finalCognitive,
      academicReadiness: finalAcademic,
    };
  } catch (error) {
    logger.error('[GraduateAnalyticsAI] Failed to generate descriptions', error instanceof Error ? error : new Error(String(error)));
    
    // Return personalized fallback descriptions (not static)
    return {
      cognitivePatterns: generateFallbackDescription('cognitive', topCognitiveIndices, branchLabel, year, cognitiveIndices),
      academicReadiness: generateFallbackDescription('academic', academicSummary, branchLabel, year, academicSkills),
    };
  }
}

/**
 * Generate description with enhanced task-specific model chains
 */
async function generateDescriptionWithRetry(
  prompt: string,
  aiGateway: AIGateway,
  type: 'cognitive' | 'academic',
  dataSummary: string,
  branchLabel: string,
  year: number
): Promise<GenerationResult> {
  // Use enhanced AI caller with task-specific models
  const { callAIWithTaskSpecificFallback, buildEnhancedPrompt } = await import('@/lib/ai/enhancedAICaller');
  const { TaskComplexity } = await import('@/lib/ai/modelStrategy');
  
  // Enhance prompt with context
  const enhancedPrompt = buildEnhancedPrompt(prompt, {
    taskType: `graduate-${type}-description`,
    examType: 'graduate',
    year,
    branch: branchLabel,
  });
  
  const response = await callAIWithTaskSpecificFallback(
    {
      role: 'explanation',
      prompt: enhancedPrompt,
      constraints: {
        forbidden_patterns: ['recommend', 'should', 'must', 'best', 'ideal'],
        required_tone: 'descriptive, personalized, context-aware',
      },
    },
    {
      complexity: TaskComplexity.SIMPLE, // Simple JSON generation
      taskType: `graduate-${type}-description`,
      enhancedPrompt: true,
    }
  );
  
  if (response.success && response.content) {
    try {
      // Parse JSON response
      let content = response.content.trim();
      
      // Remove markdown code blocks if present
      if (content.startsWith('```json')) {
        content = content.replace(/^```json\s*/, '').replace(/\s*```$/, '');
      } else if (content.startsWith('```')) {
        content = content.replace(/^```\s*/, '').replace(/\s*```$/, '');
      }
      
      const parsed = JSON.parse(content);
      if (parsed && parsed.summary && parsed.description) {
        return {
          summary: parsed.summary,
          description: parsed.description,
          success: true,
        };
      }
    } catch (parseError) {
      logger.warn(`[GraduateAnalyticsAI] Failed to parse ${type} response:`, {
        error: parseError instanceof Error ? parseError.message : String(parseError),
        contentPreview: response.content?.substring(0, 200),
      });
    }
  }
  
  // Fallback if all models failed
  return {
    summary: '',
    description: '',
    success: false,
    error: response.error || 'All models failed',
  };
}

/**
 * Generate description with specific provider
 */
async function generateDescriptionWithProvider(
  prompt: string,
  aiGateway: AIGateway,
  provider: 'openai' | 'gemini', // Removed 'perplexity', use 'gemini' for research
  type: 'cognitive' | 'academic'
): Promise<GenerationResult> {
  try {
    // Use aiModelRouter to select the appropriate model based on task type
    const taskType = provider === 'openai' 
      ? AITaskType.CAREER_PATH_EXPLANATION  // Use gpt-5.2 (mapped to gpt-4o)
      : type === 'cognitive' 
        ? AITaskType.DASHBOARD_EXPLANATION   // Use gemini-2.5-flash-lite
        : AITaskType.CAREER_DEEP_RESEARCH;   // Use gemini-3-flash-preview for research
    
    const modelConfig = selectAIModel(taskType);
    
    const response = await aiGateway.callAI({
      prompt,
      role: 'explanation',
      provider: modelConfig.provider,
      model: modelConfig.model,
    } as any);

    if (response.success && response.content) {
      const parsed = parseJSONResponse(response.content);
      if (parsed && parsed.summary && parsed.description) {
        return {
          summary: parsed.summary,
          description: parsed.description,
          success: true,
        };
      } else {
        return {
          summary: '',
          description: '',
          success: false,
          error: 'Invalid JSON structure: missing summary or description',
        };
      }
    } else {
      return {
        summary: '',
        description: '',
        success: false,
        error: response.error || 'AI Gateway returned unsuccessful response',
      };
    }
  } catch (error) {
    return {
      summary: '',
      description: '',
      success: false,
      error: error instanceof Error ? error.message : String(error),
    };
  }
}

/**
 * Robust JSON parsing - handles markdown, extra text, etc.
 */
function parseJSONResponse(content: string): { summary?: string; description?: string } | null {
  try {
    // Try direct JSON parse first
    return JSON.parse(content);
  } catch {
    // Try to extract JSON from markdown code blocks
    const jsonMatch = content.match(/```(?:json)?\s*(\{[\s\S]*?\})\s*```/);
    if (jsonMatch) {
      try {
        return JSON.parse(jsonMatch[1]);
      } catch {
        // Continue to next attempt
      }
    }

    // Try to find JSON object in text
    const jsonObjectMatch = content.match(/\{[\s\S]*"summary"[\s\S]*"description"[\s\S]*\}/);
    if (jsonObjectMatch) {
      try {
        return JSON.parse(jsonObjectMatch[0]);
      } catch {
        // Continue to next attempt
      }
    }

    // Try to extract just the JSON part
    const startIdx = content.indexOf('{');
    const endIdx = content.lastIndexOf('}');
    if (startIdx !== -1 && endIdx !== -1 && endIdx > startIdx) {
      try {
        return JSON.parse(content.substring(startIdx, endIdx + 1));
      } catch {
        // Last attempt failed
      }
    }

    return null;
  }
}

/**
 * Generate personalized fallback description (not static)
 */
function generateFallbackDescription(
  type: 'cognitive' | 'academic',
  dataSummary: string,
  branchLabel: string,
  year: number,
  data: Array<{ label?: string; name?: string; score: number; readinessLevel?: string }>
): { summary: string; description: string } {
  if (type === 'cognitive') {
    const topIndices = data
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map(d => d.label || '')
      .filter(Boolean);

    if (topIndices.length > 0) {
      return {
        summary: `Your cognitive profile shows strong patterns in ${topIndices.join(', ')}.`,
        description: `These cognitive patterns indicate how you process information and approach problem-solving in your Year ${year} ${branchLabel} studies. Your strengths in these areas support your learning style and academic development.`,
      };
    }
  } else {
    const topSkills = data
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map(d => {
        const name = d.name?.replace(/academic_|_index/g, '').replace(/_/g, ' ') || '';
        return `${name} (${d.readinessLevel || 'developing'})`;
      })
      .filter(Boolean);

    if (topSkills.length > 0) {
      return {
        summary: `Your academic readiness includes ${data.length} skill areas, with particular strengths in ${topSkills.join(', ')}.`,
        description: `This reflects your current academic foundation in Year ${year} ${branchLabel} studies. Your readiness levels indicate areas where you have strong capabilities and areas where continued development will support your academic growth.`,
      };
    }
  }

  // Ultimate fallback (should rarely be reached)
  return {
    summary: `Your ${type === 'cognitive' ? 'cognitive patterns' : 'academic readiness'} profile for Year ${year} ${branchLabel} studies.`,
    description: `This provides insights into your ${type === 'cognitive' ? 'learning and thinking patterns' : 'academic capabilities'} as you progress through your ${branchLabel} program.`,
  };
}
