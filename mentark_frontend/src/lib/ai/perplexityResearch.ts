/**
 * Perplexity Deep Career Research Module
 * 
 * OPTIONAL enrichment layer for deep career research using Perplexity AI.
 * 
 * PURPOSE:
 * Provides real-world, up-to-date context about career paths without affecting
 * core simulation or recommendation logic.
 * 
 * WHEN TO USE:
 * - User clicks "Explore this path deeper"
 * - Counselor/mentor view for additional context
 * - Optional enrichment layer (never required for core flow)
 * 
 * STRICT RULES:
 * - NO scoring or evaluation
 * - NO fit assessment
 * - NO recommendations or advice
 * - Context and information only
 * - Never affects core career simulation logic
 * 
 * USAGE:
 * ```typescript
 * const research = await performDeepCareerResearch({
 *   role_title: 'Software Engineer',
 *   career_environment: 'Strongly Aligned',
 *   branch: 'CSE'
 * });
 * ```
 */

import { selectAIModel, AITaskType } from './aiModelRouter';
import { AIGateway } from '../orchestration/aiGateway';
import { logger } from '../utils/logger';

/**
 * Input parameters for deep career research
 */
export interface DeepCareerResearchInput {
  /** Role title to research (e.g., "Software Engineer", "Data Scientist") */
  role_title: string;
  /** Career environment classification (Strongly Aligned, Moderately Aligned, Exploratory) */
  career_environment: string;
  /** Branch/specialization (e.g., "CSE", "ME", "EE") */
  branch: string;
}

/**
 * Output structure for deep career research
 */
export interface DeepCareerResearchOutput {
  /** Typical tools and technologies used in this role (current industry standards) */
  typical_tools: string[];
  /** Common responsibilities and day-to-day activities */
  common_responsibilities: string[];
  /** Description of typical learning curve for this role */
  learning_curve_description: string;
  /** Optional: Additional real-world context and insights */
  additional_context?: string;
  /** Metadata about the research */
  metadata: {
    generated_at: string;
    source: 'perplexity_research';
    role_title: string;
    branch: string;
  };
}

/**
 * Error response for failed research
 */
export interface ResearchError {
  error: string;
  details?: string;
  fallback_available: boolean;
}

/**
 * Perform deep career research using Perplexity AI
 * 
 * This function:
 * - Uses Perplexity Sonar Pro for real-time, up-to-date information
 * - Provides industry context without making recommendations
 * - Never evaluates fit or suitability
 * - Returns context-only information
 * 
 * @param input - Research parameters (role_title, career_environment, branch)
 * @returns Research output with tools, responsibilities, and learning curve info
 * 
 * @example
 * ```typescript
 * const research = await performDeepCareerResearch({
 *   role_title: 'Software Engineer',
 *   career_environment: 'Strongly Aligned',
 *   branch: 'CSE'
 * });
 * 
 * // Example usage:
 * // const research = await performDeepCareerResearch({ role: 'Backend Engineer', ... });
 * // research.typical_tools; // ['Git', 'Docker', 'Kubernetes', ...]
 * // research.common_responsibilities; // ['Code review', 'System design', ...]
 * ```
 */
export async function performDeepCareerResearch(
  input: DeepCareerResearchInput
): Promise<DeepCareerResearchOutput | ResearchError> {
  // Validate input
  if (!input.role_title || !input.career_environment || !input.branch) {
    return {
      error: 'Missing required input parameters',
      details: 'role_title, career_environment, and branch are required',
      fallback_available: true,
    };
  }

  // Select AI model via router - ALWAYS uses Perplexity for deep research
  const modelSelection = selectAIModel(AITaskType.CAREER_DEEP_RESEARCH);

  try {
    // Build research prompt (context-only, no recommendations)
    const prompt = buildResearchPrompt(input);

    // Initialize AI Gateway
    const aiGateway = new AIGateway();

    // Map router provider to model_preference for AIGateway compatibility
    const modelPreference = modelSelection.provider === 'gemini' ? 'gemini' 
                          : modelSelection.provider === 'perplexity' ? 'perplexity'
                          : undefined; // undefined = default to OpenAI (shouldn't happen here)

    // Call Perplexity via AIGateway
    const response = await aiGateway.callAI({
      role: 'explanation',
      prompt,
      model_preference: modelPreference,
      ...({ provider: modelSelection.provider, model: modelSelection.model } as any),
      constraints: {
        forbidden_patterns: [
          'you should',
          'you must',
          'recommended',
          'best fit',
          'ideal for',
          'perfect match',
          'guaranteed',
          'will succeed',
          'should pursue',
          'good choice',
          'right career',
        ],
        required_tone: 'neutral',
      },
    });

    if (response.success && response.content) {
      // VALIDATION: Check for forbidden recommendation/evaluation language
      const forbiddenPatterns = [
        'you should', 'you must', 'recommended', 'best fit', 'ideal for',
        'perfect match', 'guaranteed', 'will succeed', 'should pursue',
        'good choice', 'right career', 'evaluate', 'assess', 'score'
      ];
      const lowerContent = response.content.toLowerCase();
      const foundViolations = forbiddenPatterns.filter(pattern => lowerContent.includes(pattern));

      if (foundViolations.length > 0) {
        logger.error('[performDeepCareerResearch] Forbidden patterns detected', { violations: foundViolations });
        // Return fallback instead of violating content
        return generateFallbackResearch(input);
      }

      try {
        const parsed = JSON.parse(response.content);
        
        // Validate structure
        if (parsed.typical_tools && parsed.common_responsibilities && parsed.learning_curve_description) {
          return {
            typical_tools: Array.isArray(parsed.typical_tools) ? parsed.typical_tools : [],
            common_responsibilities: Array.isArray(parsed.common_responsibilities) ? parsed.common_responsibilities : [],
            learning_curve_description: String(parsed.learning_curve_description),
            additional_context: parsed.additional_context ? String(parsed.additional_context) : undefined,
            metadata: {
              generated_at: new Date().toISOString(),
              source: 'perplexity_research',
              role_title: input.role_title,
              branch: input.branch,
            },
          };
        }
      } catch (parseError) {
        logger.error('[performDeepCareerResearch] JSON parse error', parseError as Error);
        // Return fallback on parse error
        return generateFallbackResearch(input);
      }
    }

    // If AI call failed, return fallback
    return generateFallbackResearch(input);
  } catch (error) {
    logger.error('[performDeepCareerResearch] Error performing research', error as Error);
    return {
      error: 'Research failed',
      details: error instanceof Error ? error.message : String(error),
      fallback_available: true,
    };
  }
}

/**
 * Build research prompt (context-only, no recommendations)
 * 
 * The prompt explicitly instructs the AI to provide ONLY factual, current
 * information about the role without any evaluation or recommendation.
 */
function buildResearchPrompt(input: DeepCareerResearchInput): string {
  return `You are a career research assistant (CONTEXT ONLY - NO RECOMMENDATIONS).

Research the following role and provide REAL-WORLD, CURRENT industry context:

Role: ${input.role_title}
Branch/Specialization: ${input.branch}
Environment Classification: ${input.career_environment}

CRITICAL RULES:
- Provide FACTUAL information only
- Use CURRENT industry standards (2024-2025)
- Cite real-world practices
- NO evaluations, scores, or fit assessments
- NO recommendations or advice
- NO predictions about suitability

Return JSON with exactly these fields:
{
  "typical_tools": ["tool1", "tool2", ...],  // Current tools/technologies used in this role
  "common_responsibilities": ["responsibility1", "responsibility2", ...],  // Day-to-day activities
  "learning_curve_description": "Description of typical learning curve...",  // How people typically learn in this role
  "additional_context": "Optional: Additional industry insights..."  // Optional real-world context
}

FORBIDDEN LANGUAGE:
❌ "you should", "you must", "recommended", "best fit", "ideal for"
❌ "perfect match", "guaranteed", "will succeed", "should pursue"
❌ Evaluation language ("good for", "right choice", "suitable")
❌ Scoring or assessment language

ONLY USE:
✅ Factual descriptions ("Tools commonly used include...")
✅ Current industry practices ("Professionals in this role typically...")
✅ Descriptive information ("The learning curve typically involves...")
✅ Neutral, informative language

Focus on providing CURRENT, REAL-WORLD context that helps understand what this role actually involves in today's industry.`;
}

/**
 * Generate fallback research output
 * 
 * Returns a safe, generic fallback structure when Perplexity research
 * is unavailable or fails. This ensures the optional layer never breaks
 * core functionality.
 */
function generateFallbackResearch(input: DeepCareerResearchInput): DeepCareerResearchOutput {
  // Generic fallback based on branch - no specific recommendations
  const branchToolMap: Record<string, string[]> = {
    'CSE': ['Version Control (Git)', 'Cloud Platforms', 'Development Frameworks', 'Database Systems'],
    'ME': ['CAD Software', 'Simulation Tools', 'Manufacturing Systems', 'Analysis Software'],
    'EE': ['Circuit Design Tools', 'Embedded Systems', 'Testing Equipment', 'Simulation Software'],
    'ECE': ['Embedded Systems', 'Signal Processing Tools', 'Hardware Design Tools', 'Communication Protocols'],
  };

  const branchResponsibilitiesMap: Record<string, string[]> = {
    'CSE': ['Software development and maintenance', 'Code review and quality assurance', 'System design and architecture', 'Collaboration with cross-functional teams'],
    'ME': ['Product design and development', 'Technical analysis and testing', 'Project management', 'Manufacturing process optimization'],
    'EE': ['Circuit design and analysis', 'System integration', 'Testing and validation', 'Technical documentation'],
    'ECE': ['Hardware-software integration', 'Signal processing implementation', 'System testing', 'Technical problem-solving'],
  };

  const tools = branchToolMap[input.branch] || ['Industry-standard tools', 'Relevant technologies', 'Professional development platforms'];
  const responsibilities = branchResponsibilitiesMap[input.branch] || ['Role-specific responsibilities', 'Technical problem-solving', 'Project collaboration'];

  return {
    typical_tools: tools,
    common_responsibilities: responsibilities,
    learning_curve_description: `The learning curve for ${input.role_title} roles typically involves progressive skill development, with initial focus on foundational concepts followed by specialized knowledge and practical experience.`,
    metadata: {
      generated_at: new Date().toISOString(),
      source: 'perplexity_research',
      role_title: input.role_title,
      branch: input.branch,
    },
  };
}



