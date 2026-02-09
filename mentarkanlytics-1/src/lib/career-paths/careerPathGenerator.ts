/**
 * Career Path Generator
 * 
 * Generates industry-typical career paths using AI.
 * AI acts as a translator, not a recommender.
 */

import { AIGateway } from '../orchestration/aiGateway';
import { CareerPathsResponse, CareerPathGenerationRequest } from './types';
import { logger } from '../utils/logger';

/**
 * Generate career paths for a selected alignment
 */
export async function generateCareerPaths(
  request: CareerPathGenerationRequest
): Promise<CareerPathsResponse> {
  const { branch, year, psychological_indices, academic_indices, selected_alignment } = request;

  // Build AI prompt following strict safety rules
  const prompt = buildCareerPathPrompt(request);

  // Call AI Gateway
  const aiGateway = new AIGateway();
  
  try {
    const response = await aiGateway.callAI({
      prompt,
      role: 'explanation', // Use 'explanation' role for career path explanations
      model_preference: 'openai', // Use OpenAI as per FIX 2
    });

    if (!response.success || !response.content) {
      throw new Error(response.error || 'AI generation failed');
    }

    // Parse and validate JSON response
    const parsed = parseAndValidateResponse(response.content, selected_alignment);

    return parsed;
  } catch (error) {
    logger.error('[CareerPathGenerator] Error generating paths', error as Error);
    
    // Return safe fallback
    return generateFallbackPaths(request);
  }
}

/**
 * Build AI prompt for career path generation
 */
function buildCareerPathPrompt(request: CareerPathGenerationRequest): string {
  const { branch, year, psychological_indices, academic_indices, selected_alignment } = request;
  
  const alignmentContext = {
    strong: {
      description: 'Strongly Aligned - paths with lower friction, faster early contribution, using existing strengths',
      tone: 'These paths typically align well with the profile',
    },
    moderate: {
      description: 'Moderately Aligned - paths requiring some adaptation, balanced learning pressure',
      tone: 'These paths often involve adaptation and balanced skill development',
    },
    exploratory: {
      description: 'Exploratory - paths with higher uncertainty, skill reorientation, learning-heavy early stages',
      tone: 'These paths offer exploratory opportunities with learning-focused early stages',
    },
  };

  const context = alignmentContext[selected_alignment];
  const includeInternship = year === 1 || year === 2;

  return `You are a career path explainer. Your role is to translate patterns into industry-typical career paths, NOT to recommend or rank careers.

CONTEXT:
- Branch: ${branch}
- Academic Year: ${year}
- Alignment Category: ${selected_alignment} (${context.description})

PSYCHOLOGICAL INDICES (0.0 - 1.0):
${Object.entries(psychological_indices).map(([key, value]) => `- ${key}: ${(value * 100).toFixed(0)}%`).join('\n')}

ACADEMIC INDICES (0.0 - 1.0):
${Object.entries(academic_indices).map(([key, value]) => `- ${key}: ${(value * 100).toFixed(0)}%`).join('\n')}

TASK:
Generate ${includeInternship ? '3-4' : '2-3'} industry-typical career paths for the ${selected_alignment} alignment category.

REQUIREMENTS:
1. Each path must have ${includeInternship ? '4-5' : '3-4'} stages (${includeInternship ? 'Stage 0 = internship for Year 1-2, then ' : ''}Stage 1+ = full-time roles)
2. Use global-standard job titles (e.g., "Junior Backend Engineer", not regional variants)
3. List explicit tools (Docker, Linux, SQL, JavaScript, Python, etc.)
4. Reference cognitive skills from psychological indices
5. Reference academic readiness from academic indices
6. Use neutral, explanatory language ONLY

ALIGNMENT DIFFERENTIATION:
- ${context.tone}
- Paths should reflect the alignment characteristics (friction level, learning curve, adaptation needs)

LANGUAGE RULES (STRICT):
ALLOWED:
- "This path often involves..."
- "People in this environment typically..."
- "This role usually requires..."
- "Profiles like this tend to find... manageable"

FORBIDDEN:
- "You should"
- "Best career"
- "Guaranteed success"
- "Perfect fit"
- "Recommended for you"
- Any ranking language
- Any prescriptive language

OUTPUT FORMAT (STRICT JSON):
{
  "alignment": "${selected_alignment}",
  "career_paths": [
    {
      "path_name": "Backend Engineering Path",
      "why_this_path_aligns": "Neutral explanation referencing cognitive/academic patterns",
      "career_stages": [
        ${includeInternship ? `{
          "stage": 0,
          "role_title": "Software Engineering Intern",
          "role_description": "Typically involves...",
          "tools_used": ["tool1", "tool2"],
          "technical_skills_developed": ["skill1", "skill2"],
          "cognitive_skills_used": ["problem_solving", "logical_structuring"],
          "soft_skills_used": ["communication", "learning"]
        },` : ''}
        {
          "stage": ${includeInternship ? '1' : '1'},
          "role_title": "Junior Backend Engineer",
          "role_description": "Typically involves...",
          "tools_used": ["Java", "Spring Boot", "PostgreSQL", "Git"],
          "technical_skills_developed": ["API design fundamentals", "Database querying"],
          "cognitive_skills_used": ["problem_solving", "logical_structuring"],
          "soft_skills_used": ["communication", "attention to detail"]
        },
        {
          "stage": ${includeInternship ? '2' : '2'},
          "role_title": "Backend Engineer",
          "role_description": "...",
          "tools_used": [...],
          "technical_skills_developed": [...],
          "cognitive_skills_used": [...],
          "soft_skills_used": [...]
        },
        {
          "stage": ${includeInternship ? '3' : '3'},
          "role_title": "Senior Backend Engineer",
          "role_description": "...",
          "tools_used": [...],
          "technical_skills_developed": [...],
          "cognitive_skills_used": [...],
          "soft_skills_used": [...]
        }
      ],
      "learning_curve_summary": "Typical learning progression description",
      "potential_friction_points": ["Point 1", "Point 2"]
    }
  ]
}

Generate ${includeInternship ? '3' : '2-3'} distinct career paths. Each path must represent a different industry-typical trajectory within the ${selected_alignment} alignment category.

Return ONLY valid JSON, no markdown, no explanations outside the JSON structure.`;
}

/**
 * Parse and validate AI response
 */
function parseAndValidateResponse(
  content: string,
  expectedAlignment: 'strong' | 'moderate' | 'exploratory'
): CareerPathsResponse {
  // Extract JSON from response (handle markdown code blocks if present)
  let jsonContent = content.trim();
  if (jsonContent.startsWith('```json')) {
    jsonContent = jsonContent.replace(/```json\n?/g, '').replace(/```\n?$/g, '').trim();
  } else if (jsonContent.startsWith('```')) {
    jsonContent = jsonContent.replace(/```\n?/g, '').trim();
  }

  try {
    const parsed = JSON.parse(jsonContent) as CareerPathsResponse;

    // Validate structure
    if (!parsed.alignment || !parsed.career_paths || !Array.isArray(parsed.career_paths)) {
      throw new Error('Invalid response structure');
    }

    if (parsed.alignment !== expectedAlignment) {
      throw new Error(`Alignment mismatch: expected ${expectedAlignment}, got ${parsed.alignment}`);
    }

    if (parsed.career_paths.length < 2 || parsed.career_paths.length > 3) {
      throw new Error(`Invalid number of paths: expected 2-3, got ${parsed.career_paths.length}`);
    }

    // Validate each path
    for (const path of parsed.career_paths) {
      if (!path.path_name || !path.career_stages || !Array.isArray(path.career_stages)) {
        throw new Error('Invalid path structure');
      }

      if (path.career_stages.length < 3 || path.career_stages.length > 5) {
        throw new Error(`Invalid number of stages: expected 3-5, got ${path.career_stages.length}`);
      }

      // Validate each stage
      for (const stage of path.career_stages) {
        if (!stage.role_title || !stage.role_description || !stage.tools_used || !Array.isArray(stage.tools_used)) {
          throw new Error('Invalid stage structure');
        }
      }
    }

    return parsed;
  } catch (error) {
    logger.error('[CareerPathGenerator] Failed to parse response', error as Error);
    throw new Error(`Failed to parse AI response: ${error instanceof Error ? error.message : String(error)}`);
  }
}

/**
 * Generate fallback paths when AI fails
 */
function generateFallbackPaths(request: CareerPathGenerationRequest): CareerPathsResponse {
  const { branch, selected_alignment } = request;
  
  return {
    alignment: selected_alignment,
    career_paths: [
      {
        path_name: `${branch} Career Path`,
        why_this_path_aligns: 'Career path information could not be generated at this time.',
        career_stages: [
          {
            stage: 1,
            role_title: 'Junior Engineer',
            role_description: 'Entry-level role in the field.',
            tools_used: ['Industry-standard tools'],
            technical_skills_developed: ['Core technical skills'],
            cognitive_skills_used: ['problem_solving'],
            soft_skills_used: ['communication'],
          },
        ],
        learning_curve_summary: 'Typical progression through career stages.',
        potential_friction_points: ['Learning new technologies'],
      },
    ],
  };
}

