/**
 * Career Path Tree Generator
 * 
 * Generates a tree structure with exactly one path per alignment category.
 * Ensures all three paths are different from each other.
 */

import { AIGateway } from '../orchestration/aiGateway';
import { CareerPath, CareerPathGenerationRequest } from './types';
import { logger } from '../utils/logger';

export interface CareerPathTreeResponse {
  strongly_aligned: CareerPath; // Exactly one path
  moderately_aligned: CareerPath; // Exactly one path
  exploratory: CareerPath; // Exactly one path
}

/**
 * Generate career path tree with one path per alignment
 */
export async function generateCareerPathTree(
  request: Omit<CareerPathGenerationRequest, 'selected_alignment'>
): Promise<CareerPathTreeResponse> {
  // Build AI prompt for all three alignments at once
  const prompt = buildCareerPathTreePrompt(request);

  // Call AI Gateway
  const aiGateway = new AIGateway();
  
  try {
    const response = await aiGateway.callAI({
      prompt,
      role: 'explanation',
      model_preference: 'openai',
    });

    if (!response.success || !response.content) {
      throw new Error(response.error || 'AI generation failed');
    }

    // Parse and validate response
    const parsed = parseAndValidateTreeResponse(response.content);

    // Ensure all paths are different
    const validated = ensureUniquePaths(parsed);

    return validated;
  } catch (error) {
    logger.error('[CareerPathTreeGenerator] Error generating tree', error as Error);
    
    // Return safe fallback
    return generateFallbackTree(request);
  }
}

/**
 * Build AI prompt for career path tree generation
 */
function buildCareerPathTreePrompt(request: Omit<CareerPathGenerationRequest, 'selected_alignment'>): string {
  const { branch, year, psychological_indices, academic_indices } = request;
  
  const includeInternship = year === 1 || year === 2;

  // Branch-specific examples
  const branchExamples: Record<string, { strong: string[], moderate: string[], exploratory: string[] }> = {
    'CSE': {
      strong: ['Backend Engineering', 'Systems Programming', 'Algorithm Development', 'Core Software Engineering'],
      moderate: ['Full-Stack Development', 'DevOps Engineering', 'Cloud Architecture', 'Technical Consulting'],
      exploratory: ['Product Management', 'Technical Program Management', 'Solutions Architecture', 'Research & Development']
    },
    'MECHANICAL': {
      strong: ['Mechanical Design Engineering', 'CAD Engineering', 'Automotive Engineering'],
      moderate: ['Manufacturing Engineering', 'Quality Engineering', 'Project Engineering'],
      exploratory: ['Technical Sales Engineering', 'Technical Program Management', 'R&D Engineering']
    },
    'ELECTRICAL': {
      strong: ['Power Systems Engineering', 'Circuit Design Engineering', 'Electrical Systems Engineering'],
      moderate: ['Embedded Systems Engineering', 'Control Systems Engineering', 'Instrumentation Engineering'],
      exploratory: ['Technical Consulting', 'Project Management', 'Energy Management']
    },
    'ELECTRONICS': {
      strong: ['Electronics Design Engineering', 'VLSI Design', 'Hardware Engineering'],
      moderate: ['Embedded Systems Engineering', 'IoT Engineering', 'Signal Processing Engineering'],
      exploratory: ['Technical Sales', 'Product Management', 'Technical Writing']
    }
  };

  const examples = branchExamples[branch.toUpperCase()] || branchExamples['CSE'];

  return `You are a career path explainer. Your role is to translate patterns into industry-typical career paths, NOT to recommend or rank careers.

IMPORTANT: You MUST generate THREE COMPLETELY DIFFERENT career paths. Each path must have:
- Different path_name (cannot repeat)
- Different role titles at each stage (cannot reuse roles)
- Different tools and technologies
- Different skill focus areas

CONTEXT:
- Branch: ${branch}
- Academic Year: ${year}

PSYCHOLOGICAL INDICES (0.0 - 1.0):
${Object.entries(psychological_indices).map(([key, value]) => `- ${key}: ${(value * 100).toFixed(0)}%`).join('\n')}

ACADEMIC INDICES (0.0 - 1.0):
${Object.entries(academic_indices).map(([key, value]) => `- ${key}: ${(value * 100).toFixed(0)}%`).join('\n')}

CRITICAL REQUIREMENTS (MANDATORY):
1. Generate EXACTLY THREE DISTINCT career paths - one for each alignment category
2. ALL THREE PATHS MUST BE COMPLETELY DIFFERENT:
   - Different path_name (e.g., "Backend Engineering" vs "Frontend Development" vs "DevOps")
   - Different role titles at each stage (cannot reuse the same role across paths)
   - Different tools and technologies
   - Different skill sets and focus areas
   - Different career trajectories
3. Each path must have ${includeInternship ? '4-5' : '3-4'} stages
4. Use global-standard job titles
5. Reference cognitive/academic indices in alignment explanations

ALIGNMENT CATEGORIES WITH DISTINCT EXAMPLES:

1. STRONGLY ALIGNED (Technical Core Path):
   - Path with lower friction, faster early contribution, using existing strengths
   - Typically aligns well with the profile
   - Lower learning curve in early stages
   - For ${branch}: Choose ONE from: ${examples.strong.join(', ')}
   - Focus: Deep technical expertise in core ${branch} domains
   - Example path_name: "${examples.strong[0]} Path"

2. MODERATELY ALIGNED (Hybrid/Balanced Path):
   - Path requiring some adaptation, balanced learning pressure
   - Often involves adaptation and balanced skill development
   - Moderate learning curve
   - MUST BE COMPLETELY DIFFERENT from strongly aligned path (different path_name, different roles)
   - For ${branch}: Choose ONE from: ${examples.moderate.join(', ')}
   - Focus: Broader skill set, multiple domains, integration of different technologies
   - Example path_name: "${examples.moderate[0]} Path"
   - DO NOT reuse any role titles from strongly_aligned path

3. EXPLORATORY (Alternative/Cross-functional Path):
   - Path with higher uncertainty, skill reorientation, learning-heavy early stages
   - Offers exploratory opportunities with learning-focused early stages
   - Higher learning curve in early stages
   - MUST BE COMPLETELY DIFFERENT from both strongly and moderately aligned paths (different path_name, different roles)
   - For ${branch}: Choose ONE from: ${examples.exploratory.join(', ')}
   - Focus: Cross-functional skills, business-technical interface, different domain application
   - Example path_name: "${examples.exploratory[0]} Path"
   - DO NOT reuse any role titles from strongly_aligned OR moderately_aligned paths
   - Example path_name: "${examples.exploratory[0]} Path"
   - DO NOT reuse any role titles from strongly_aligned OR moderately_aligned paths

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
  "strongly_aligned": {
    "path_name": "Backend Engineering Path",
    "why_this_path_aligns": "Neutral explanation referencing cognitive/academic patterns - this path typically aligns well because...",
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
    "learning_curve_summary": "Typical learning progression description - lower friction path",
    "potential_friction_points": ["Point 1", "Point 2"]
  },
  "moderately_aligned": {
    "path_name": "Full-Stack Development Path",
    "why_this_path_aligns": "Neutral explanation - this path often involves balanced adaptation because...",
    "career_stages": [...],
    "learning_curve_summary": "Moderate learning curve with balanced adaptation",
    "potential_friction_points": [...]
  },
  "exploratory": {
    "path_name": "Product Management Path",
    "why_this_path_aligns": "Neutral explanation - this path offers exploratory opportunities because...",
    "career_stages": [...],
    "learning_curve_summary": "Learning-heavy early stages with reorientation",
    "potential_friction_points": [...]
  }
}

CRITICAL UNIQUENESS REQUIREMENTS:
- Each path_name must be unique and represent a completely different career trajectory
- Role titles (e.g., "Junior Backend Engineer" vs "Junior Frontend Developer") must be different across paths
- Tools and technologies should not overlap significantly (e.g., if one uses Java/Spring, another should use different stack like React/Node.js)
- Career stages should reflect different progression paths
- NO DUPLICATION: If you use "${examples.strong[0]}" for strongly_aligned, use completely different paths like "${examples.moderate[0]}" and "${examples.exploratory[0]}" for the other two

EXAMPLE OF THREE DIFFERENT PATHS FOR ${branch}:
- strongly_aligned: "${examples.strong[0]} Path" → Use roles specific to ${examples.strong[0]} (e.g., Junior ${examples.strong[0]}, ${examples.strong[0]}, Senior ${examples.strong[0]})
- moderately_aligned: "${examples.moderate[0]} Path" → Use roles specific to ${examples.moderate[0]} (e.g., Junior ${examples.moderate[0]}, ${examples.moderate[0]}, Senior ${examples.moderate[0]})
- exploratory: "${examples.exploratory[0]} Path" → Use roles specific to ${examples.exploratory[0]} (e.g., Associate ${examples.exploratory[0]}, ${examples.exploratory[0]}, Senior ${examples.exploratory[0]})

DO NOT REPEAT THE SAME PATH NAME OR ROLES ACROSS CATEGORIES. Each path must be genuinely different.

Return ONLY valid JSON, no markdown, no explanations outside the JSON structure.`;
}

/**
 * Parse and validate AI response for tree structure
 */
function parseAndValidateTreeResponse(content: string): CareerPathTreeResponse {
  // Extract JSON from response
  let jsonContent = content.trim();
  if (jsonContent.startsWith('```json')) {
    jsonContent = jsonContent.replace(/```json\n?/g, '').replace(/```\n?$/g, '').trim();
  } else if (jsonContent.startsWith('```')) {
    jsonContent = jsonContent.replace(/```\n?/g, '').trim();
  }

  try {
    const parsed = JSON.parse(jsonContent) as CareerPathTreeResponse;

    // Validate structure
    if (!parsed.strongly_aligned || !parsed.moderately_aligned || !parsed.exploratory) {
      throw new Error('Missing alignment categories in response');
    }

    // Validate each path
    const paths = [parsed.strongly_aligned, parsed.moderately_aligned, parsed.exploratory];
    for (const path of paths) {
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
    logger.error('[CareerPathTreeGenerator] Failed to parse response', error as Error);
    throw new Error(`Failed to parse AI response: ${error instanceof Error ? error.message : String(error)}`);
  }
}

/**
 * Ensure all paths are unique (different path names and role titles)
 */
function ensureUniquePaths(tree: CareerPathTreeResponse): CareerPathTreeResponse {
  const pathNames = [
    tree.strongly_aligned.path_name,
    tree.moderately_aligned.path_name,
    tree.exploratory.path_name
  ];

  // Check for duplicate path names
  const uniqueNames = new Set(pathNames.map(name => name.toLowerCase().trim()));
  const hasDuplicateNames = uniqueNames.size < 3;
  
  // Check for duplicate role titles across paths
  const allRoleTitles: string[] = [];
  [tree.strongly_aligned, tree.moderately_aligned, tree.exploratory].forEach(path => {
    path.career_stages.forEach(stage => {
      allRoleTitles.push(stage.role_title.toLowerCase().trim());
    });
  });
  const uniqueRoleTitles = new Set(allRoleTitles);
  const hasDuplicateRoles = uniqueRoleTitles.size < allRoleTitles.length;

  if (hasDuplicateNames || hasDuplicateRoles) {
    logger.warn('[CareerPathTreeGenerator] Duplicate paths detected', {
      duplicateNames: hasDuplicateNames,
      duplicateRoles: hasDuplicateRoles,
      pathNames,
      roleTitles: allRoleTitles
    });
    
    // If duplicates found, we need to regenerate or use fallback
    // For now, append distinct suffixes to ensure uniqueness
    const adjusted = { ...tree };

    // Generate unique path names based on branch and alignment
    const branchPrefix = adjusted.strongly_aligned.path_name.split(' ')[0] || 'Career';
    
    if (hasDuplicateNames) {
      adjusted.strongly_aligned.path_name = `${branchPrefix} - Core Engineering Path`;
      adjusted.moderately_aligned.path_name = `${branchPrefix} - Full-Stack Development Path`;
      adjusted.exploratory.path_name = `${branchPrefix} - Product Management Path`;
    }

    // If roles are duplicated, try to differentiate them
    if (hasDuplicateRoles) {
      // Modify role titles to be unique
      adjusted.strongly_aligned.career_stages = adjusted.strongly_aligned.career_stages.map((stage, idx) => ({
        ...stage,
        role_title: stage.role_title.includes('Backend') ? stage.role_title :
          stage.role_title.includes('Engineer') ? `Core ${stage.role_title}` :
          stage.role_title.includes('Developer') ? `Backend ${stage.role_title}` :
          `${stage.role_title} (Core)`
      }));

      adjusted.moderately_aligned.career_stages = adjusted.moderately_aligned.career_stages.map((stage, idx) => ({
        ...stage,
        role_title: stage.role_title.includes('Full-Stack') ? stage.role_title :
          stage.role_title.includes('Engineer') ? `Full-Stack ${stage.role_title}` :
          stage.role_title.includes('Developer') ? `${stage.role_title} (Full-Stack)` :
          `${stage.role_title} (Hybrid)`
      }));

      adjusted.exploratory.career_stages = adjusted.exploratory.career_stages.map((stage, idx) => ({
        ...stage,
        role_title: stage.role_title.includes('Product') ? stage.role_title :
          stage.role_title.includes('Manager') ? `${stage.role_title} (Product)` :
          stage.role_title.includes('Engineer') ? `Technical ${stage.role_title}` :
          `${stage.role_title} (Exploratory)`
      }));
    }

    return adjusted;
  }

  return tree;
}

/**
 * Generate fallback tree when AI fails
 */
function generateFallbackTree(request: Omit<CareerPathGenerationRequest, 'selected_alignment'>): CareerPathTreeResponse {
  const { branch } = request;
  
  const basePath: CareerPath = {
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
  };

  return {
    strongly_aligned: {
      ...basePath,
      path_name: `${branch} - Strongly Aligned Path`,
      why_this_path_aligns: 'This path typically aligns well with your cognitive and academic profile.',
    },
    moderately_aligned: {
      ...basePath,
      path_name: `${branch} - Moderately Aligned Path`,
      why_this_path_aligns: 'This path often involves balanced adaptation and skill development.',
    },
    exploratory: {
      ...basePath,
      path_name: `${branch} - Exploratory Path`,
      why_this_path_aligns: 'This path offers exploratory opportunities with learning-focused early stages.',
    },
  };
}

