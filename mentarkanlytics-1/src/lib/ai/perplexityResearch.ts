/**
 * Perplexity Deep Career Research Module
 * 
 * OPTIONAL enrichment layer for deep career research using Perplexity AI.
 * 
 * PURPOSE:
 * Provides real-world, up-to-date context about career paths without affecting
 * core simulation or recommendation logic.
 * 
 * Cache: 7d TTL (via fetchResearchData)
 */

import { fetchResearchData } from './researchUtils';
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
 * Perform deep career research using Perplexity AI
 */
export async function performDeepCareerResearch(
  input: DeepCareerResearchInput
): Promise<DeepCareerResearchOutput> {
  // Validate input
  if (!input.role_title || !input.career_environment || !input.branch) {
    return generateFallbackResearch(input);
  }

  const cacheKey = `perplexity:research:deep:${input.branch}:${input.role_title.toLowerCase().replace(/\s+/g, '_')}`;

  const prompt = `You are a career research assistant (CONTEXT ONLY - NO RECOMMENDATIONS).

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
- NO forbidden language (e.g., "you should", "best fit")

Return ONLY JSON:
{
  "typical_tools": ["tool1", "tool2", ...],
  "common_responsibilities": ["responsibility1", "responsibility2", ...],
  "learning_curve_description": "Description...",
  "additional_context": "Insights..."
}

Return ONLY valid JSON.`;

  const research = await fetchResearchData<any>({
    cacheKey,
    prompt,
    logContext: 'DeepCareerResearch',
    fallback: generateFallbackResearch(input),
    model: 'sonar-pro' // Explicitly use sonar-pro for deep research
  });

  return {
    ...research,
    metadata: {
      generated_at: new Date().toISOString(),
      source: 'perplexity_research',
      role_title: input.role_title,
      branch: input.branch,
    }
  };
}

/**
 * Generate fallback research output
 */
function generateFallbackResearch(input: DeepCareerResearchInput): DeepCareerResearchOutput {
  const branchToolMap: Record<string, string[]> = {
    'CSE': ['Version Control (Git)', 'Cloud Platforms', 'Development Frameworks'],
    'ME': ['CAD Software', 'Simulation Tools', 'Manufacturing Systems'],
    'EE': ['Circuit Design Tools', 'Embedded Systems', 'Testing Equipment'],
  };

  const branchResponsibilitiesMap: Record<string, string[]> = {
    'CSE': ['Software development', 'Code review', 'System design'],
    'ME': ['Product design', 'Technical analysis', 'Manufacturing optimization'],
    'EE': ['Circuit design', 'System integration', 'Testing'],
  };

  return {
    typical_tools: branchToolMap[input.branch] || ['Industry-standard tools'],
    common_responsibilities: branchResponsibilitiesMap[input.branch] || ['Role-specific responsibilities'],
    learning_curve_description: `The learning curve for ${input.role_title} typically involves progressive skill development.`,
    metadata: {
      generated_at: new Date().toISOString(),
      source: 'perplexity_research',
      role_title: input.role_title,
      branch: input.branch,
    },
  };
}
