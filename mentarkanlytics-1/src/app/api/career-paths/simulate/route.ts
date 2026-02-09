/**
 * Career Path Simulation API (Transition-Based)
 * 
 * Uses the CareerContinuityEngine to generate realistic career paths
 * with actual transitions, checkpoints, and role changes based on user profile.
 */

import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { Orchestrator } from "@/lib/orchestration";
import { buildCognitiveMapFromDB } from "@/lib/orchestration/dbCognitiveMapBuilder";
import { CareerContinuityPath } from "@/lib/simulation/types";
import { CareerPathsResponse, CareerPath, CareerStage, ActionableInsight } from "@/lib/career-paths/types";
import { AIGateway } from "@/lib/orchestration/aiGateway";
import { AIGatewayRequest } from "@/lib/orchestration/types";
import { 
  calculateStrongAlignmentScore, 
  calculateModerateAlignmentScore, 
  calculateExploratoryAlignmentScore,
  categorizePath 
} from "@/lib/simulation/alignmentCalculator";
import { AlignmentStrategy } from "@/lib/simulation/alignmentRoleSelector";
import { logger } from "@/lib/utils/logger";
import { callAIWithTaskSpecificFallback, buildEnhancedPrompt } from "@/lib/ai/enhancedAICaller";
import { TaskComplexity } from "@/lib/ai/modelStrategy";
import { rateLimitMiddleware, RATE_LIMITS } from '@/lib/middleware/rateLimit';

/**
 * Call AI with task-specific fallback chain
 * Uses optimized model chains based on task complexity
 */
async function callAIWithFallback(
  request: AIGatewayRequest,
  functionName: string,
  complexity: TaskComplexity = TaskComplexity.SIMPLE
): Promise<{ success: boolean; content?: string; error?: string; model_used?: string }> {
  // Enhance prompt if needed
  const enhancedRequest: AIGatewayRequest = {
    ...request,
    prompt: buildEnhancedPrompt(request.prompt, {
      taskType: functionName,
      examType: 'graduate',
    }),
  };
  
  const result = await callAIWithTaskSpecificFallback(enhancedRequest, {
    complexity,
    taskType: functionName,
    enhancedPrompt: true,
  });
  
  return result;
}

/**
 * Transform CareerContinuityPath to CareerPathsResponse format
 */
async function transformContinuityPathToCareerPaths(
  continuityPath: CareerContinuityPath,
  alignment: 'strong' | 'moderate' | 'exploratory'
): Promise<CareerPathsResponse> {
  const roles = continuityPath.career_path.roles;
  
  if (roles.length === 0) {
    throw new Error('No roles found in continuity path');
  }

  // Build career stages from roles (with async role descriptions)
  const careerStages: CareerStage[] = await Promise.all(
    roles.map(async (roleEntry, index) => {
      const role = roleEntry.role;
      const tenure = roleEntry.tenure;
      const checkpoint = roleEntry.checkpoint;

      // Use AI to generate realistic role description
      // This is research/explanation, not decision-making
      let roleDescription: string;
      try {
        roleDescription = await generateRoleDescription(role, tenure, checkpoint);
      } catch (error) {
        logger.warn('[transformContinuityPathToCareerPaths] Failed to generate role description, using fallback', {
          error: error instanceof Error ? error.message : String(error),
          role: role.job_title,
        });
        // Fallback description
        roleDescription = `As a ${role.job_title} in ${role.industry || 'Technology'}, you'll work on ${role.next_role_preparation?.cognitive_growth_areas?.[0] || 'industry-standard projects'}.`;
      }

      // Generate actionable insights for this role
      let insights: ActionableInsight;
      try {
        insights = await generateActionableInsights(
          role,
          tenure,
          checkpoint,
          index < roles.length - 1 ? roles[index + 1] : null
        );
      } catch (error) {
        logger.warn('[transformContinuityPathToCareerPaths] Failed to generate actionable insights, using fallback', {
          error: error instanceof Error ? error.message : String(error),
          role: role.job_title,
        });
        // Fallback insights
        insights = {
          what_to_learn: role.next_role_preparation?.skills_developed?.slice(0, 5) || ['Industry-standard skills'],
          skills_to_develop: (index < roles.length - 1 ? roles[index + 1].role.skill_prerequisites?.slice(0, 5) : []) || ['Core competencies'],
          transition_timing: `After ${role.transition_checkpoint || 2} years when core responsibilities are mastered`,
          market_readiness: 'medium' as const,
          transition_readiness_score: checkpoint?.selection_confidence || 0.6,
        };
      }

      return {
        stage: index + 1,
        role_title: role.job_title,
        role_description: roleDescription,
        tools_used: extractToolsFromRole(role),
        technical_skills_developed: tenure.skills_acquired,
        cognitive_skills_used: Object.keys(tenure.cognitive_growth),
        soft_skills_used: extractSoftSkillsFromRole(role),
        actionable_insights: insights,
      };
    })
  );

  // Generate path name and alignment explanation using AI
  const pathName = await generatePathName(roles);
  const alignmentExplanation = await generateAlignmentExplanation(
    continuityPath,
    alignment
  );

  // Generate learning curve summary
  const learningCurveSummary = generateLearningCurveSummary(roles);

  // Generate friction points
  const frictionPoints = generateFrictionPoints(continuityPath, roles);

  const careerPath: CareerPath = {
    path_name: pathName,
    why_this_path_aligns: alignmentExplanation,
    career_stages: careerStages,
    learning_curve_summary: learningCurveSummary,
    potential_friction_points: frictionPoints,
  };

  return {
    alignment,
    career_paths: [careerPath],
  };
}

/**
 * Generate role description using AI (research/explanation only)
 */
async function generateRoleDescription(
  role: any,
  tenure: any,
  checkpoint: any
): Promise<string> {
  // Enhanced prompt for role description with research focus
  const basePrompt = `Research actual job postings and industry standards for: ${role.job_title} in ${role.industry} industry (${role.company_type} company type).

Based on real job postings (LinkedIn, Glassdoor, company career pages), provide a factual, neutral description in JSON format:
{
  "description": "2-3 sentences covering day-to-day responsibilities, tools/technologies, deliverables, and team structure based on actual job postings"
}

Requirements:
- Base description on actual job postings, not generic descriptions
- Include specific tools/technologies mentioned in real job postings
- Only factual information from job market data
- No recommendations, "you should", or "best for" language
- Focus on what the role actually involves in the current job market
- Be specific to ${role.industry} industry and ${role.company_type} company type
- Use current industry terminology and real-world context

Return JSON only.`;

  // Use task-specific fallback chain (RESEARCH complexity for industry knowledge)
  const response = await callAIWithFallback(
    {
      role: 'research',
      prompt: basePrompt,
      constraints: {
        forbidden_patterns: ['recommend', 'should', 'best', 'ideal', 'perfect'],
        required_tone: 'factual, neutral, descriptive',
      },
    },
    'generateRoleDescription',
    TaskComplexity.RESEARCH
  );

  if (response.success && response.content) {
    try {
      // Parse JSON response - handle both raw JSON and wrapped JSON
      let content = response.content.trim();
      
      // Remove markdown code blocks if present
      if (content.startsWith('```json')) {
        content = content.replace(/^```json\s*/, '').replace(/\s*```$/, '');
      } else if (content.startsWith('```')) {
        content = content.replace(/^```\s*/, '').replace(/\s*```$/, '');
      }
      
      const parsed = JSON.parse(content);
      let description = parsed.description || parsed.role_description || parsed.text || content;
      
      // Ensure description is a string
      if (typeof description !== 'string') {
        description = content;
      }
      
      // Add transition context if available
      if (checkpoint?.selection_reasoning) {
        description += ` Transition Note: This role was selected based on your evolved profile, accumulated skills, and forward-compatibility with future career opportunities.`;
      }
      
      return description.trim();
    } catch (parseError) {
      // If JSON parsing fails, try to extract description from raw content
      logger.warn('[generateRoleDescription] JSON parse failed, using raw content', {
        error: parseError instanceof Error ? parseError.message : String(parseError),
        contentPreview: response.content.substring(0, 200),
        role: role.job_title,
      });
      
      let description = response.content.trim();
      // Remove markdown code blocks if present
      if (description.startsWith('```')) {
        description = description.replace(/^```[a-z]*\s*/, '').replace(/\s*```$/, '');
      }
      
      if (checkpoint?.selection_reasoning) {
        description += ` Transition Note: This role was selected based on your evolved profile, accumulated skills, and forward-compatibility with future career opportunities.`;
      }
      
      return description.trim();
    }
  } else {
    logger.warn('[generateRoleDescription] All AI models failed, using fallback:', {
      error: response.error,
      role: role.job_title,
    });
  }

  // Fallback: deterministic description
  const industry = role.industry || 'Technology';
  const companyType = role.company_type || 'Corporate';
  const skills = tenure.skills_acquired.length > 0 
    ? tenure.skills_acquired.slice(0, 3).join(', ')
    : 'industry-standard tools and practices';
  
  return `As a ${role.job_title} in ${industry} (${companyType}), you'll work with ${skills}. This role focuses on ${role.next_role_preparation.cognitive_growth_areas.slice(0, 2).join(' and ')} development and prepares you for future career transitions.`;
}

/**
 * Extract tools from role
 */
function extractToolsFromRole(role: any): string[] {
  // Extract from skills developed or use industry standards
  const tools: string[] = [];
  
  // Add industry-specific tools based on role
  if (role.industry === 'Technology' || role.job_title.toLowerCase().includes('engineer')) {
    tools.push('Git', 'Docker', 'Linux', 'SQL');
  }
  
  // Add from skills if available
  if (role.next_role_preparation?.skills_developed) {
    tools.push(...role.next_role_preparation.skills_developed.slice(0, 4));
  }
  
  return tools.length > 0 ? tools : ['Industry-standard tools'];
}

/**
 * Extract soft skills from role
 */
function extractSoftSkillsFromRole(role: any): string[] {
  const softSkills: string[] = [];
  
  // Based on cognitive requirements
  if (role.cognitive_requirements?.problem_decomposition_skill) {
    softSkills.push('Problem Solving');
  }
  if (role.cognitive_requirements?.learning_speed) {
    softSkills.push('Learning Agility');
  }
  if (role.cognitive_requirements?.cognitive_decision_speed) {
    softSkills.push('Decision Making');
  }
  
  return softSkills.length > 0 ? softSkills : ['Communication', 'Collaboration'];
}

/**
 * Generate path name using AI (research/explanation)
 */
async function generatePathName(roles: any[]): Promise<string> {
  if (roles.length === 0) return 'Career Path';
  
  const firstRole = roles[0].role;
  const lastRole = roles[roles.length - 1].role;
  
  // Enhanced prompt for path name generation
  const basePrompt = `Based on these career transitions, generate a concise, descriptive career path name (max 5 words):
  
  Starting role: ${firstRole.job_title} (${firstRole.industry})
  Ending role: ${lastRole.job_title} (${lastRole.industry})
  Number of transitions: ${roles.length - 1}
  Industries covered: ${[...new Set(roles.map(r => r.role.industry))].join(', ')}
  
  Return JSON format:
  {
    "path_name": "concise career path name (max 5 words, descriptive and professional)"
  }
  
  Requirements:
  - Use industry-standard terminology
  - Reflect the progression from start to end role
  - Be specific and meaningful
  - Examples: {"path_name": "Data Engineering Career Path"} or {"path_name": "Software Development Progression"}
  
  Return JSON only.`;

  // Use task-specific fallback chain (SIMPLE complexity for JSON generation)
  const response = await callAIWithFallback(
    {
      role: 'explanation',
      prompt: basePrompt,
      constraints: {
        forbidden_patterns: ['recommend', 'should', 'best'],
        required_tone: 'neutral, descriptive',
      },
    },
    'generatePathName',
    TaskComplexity.SIMPLE
  );

  if (response.success && response.content) {
    try {
      // Parse JSON response - handle both raw JSON and wrapped JSON
      let content = response.content.trim();
      
      // Remove markdown code blocks if present
      if (content.startsWith('```json')) {
        content = content.replace(/^```json\s*/, '').replace(/\s*```$/, '');
      } else if (content.startsWith('```')) {
        content = content.replace(/^```\s*/, '').replace(/\s*```$/, '');
      }
      
      const parsed = JSON.parse(content);
      const pathName = parsed.path_name || parsed.name || parsed.title || content;
      
      // Ensure pathName is a string and clean it
      if (typeof pathName !== 'string') {
        return content.replace(/['"]/g, '').trim();
      }
      
      return pathName.replace(/['"]/g, '').trim();
    } catch (parseError) {
      // If JSON parsing fails, try to extract path name from raw content
      logger.warn('[generatePathName] JSON parse failed, using raw content', {
        error: parseError instanceof Error ? parseError.message : String(parseError),
        contentPreview: response.content.substring(0, 200),
      });
      
      let content = response.content.trim();
      // Remove markdown code blocks if present
      if (content.startsWith('```')) {
        content = content.replace(/^```[a-z]*\s*/, '').replace(/\s*```$/, '');
      }
      
      return content.replace(/['"]/g, '').trim();
    }
  } else {
    logger.warn('[generatePathName] All AI models failed, using fallback:', {
      error: response.error,
    });
  }

  // Fallback: deterministic name
  return `${firstRole.industry} Career Path`;
}

/**
 * Generate alignment explanation using AI
 */
async function generateAlignmentExplanation(
  continuityPath: CareerContinuityPath,
  alignment: 'strong' | 'moderate' | 'exploratory'
): Promise<string> {
  const roles = continuityPath.career_path.roles;
  const checkpoints = continuityPath.checkpoints;
  
  // Enhanced prompt for alignment explanation
  const basePrompt = `Explain why this career path aligns ${alignment} with the user's profile. 
  
  Path details:
  - Number of roles: ${roles.length}
  - Number of transitions: ${checkpoints.length}
  - Industries: ${[...new Set(roles.map(r => r.role.industry))].join(', ')}
  - Role progression: ${roles.map((r, i) => `${i + 1}. ${r.role.job_title}`).join(' → ')}
  
  Alignment level: ${alignment}
  
  Return JSON format:
  {
    "explanation": "2-3 sentences explaining alignment, being factual and explanatory (not prescriptive), focusing on how the path matches cognitive and academic patterns, mentioning transition safety and forward-compatibility"
  }
  
  Requirements:
  - Be factual and explanatory, not prescriptive
  - Focus on how the path matches cognitive and academic patterns
  - Mention transition safety and forward-compatibility
  - Reference specific role transitions and their alignment
  - No recommendations or "best" language
  - 2-3 sentences maximum, clear and concise
  
  Return JSON only.`;

  // Use task-specific fallback chain (COMPLEX complexity for nuanced explanations)
  const response = await callAIWithFallback(
    {
      role: 'explanation',
      prompt: basePrompt,
      constraints: {
        forbidden_patterns: ['recommend', 'should', 'best', 'ideal', 'perfect'],
        required_tone: 'explanatory, neutral, factual',
      },
    },
    'generateAlignmentExplanation',
    TaskComplexity.COMPLEX
  );

  if (response.success && response.content) {
    try {
      // Parse JSON response - handle both raw JSON and wrapped JSON
      let content = response.content.trim();
      
      // Remove markdown code blocks if present
      if (content.startsWith('```json')) {
        content = content.replace(/^```json\s*/, '').replace(/\s*```$/, '');
      } else if (content.startsWith('```')) {
        content = content.replace(/^```\s*/, '').replace(/\s*```$/, '');
      }
      
      const parsed = JSON.parse(content);
      const explanation = parsed.explanation || parsed.alignment_explanation || parsed.text || parsed.description || content;
      
      // Ensure explanation is a string
      if (typeof explanation !== 'string') {
        return content.trim();
      }
      
      return explanation.trim();
    } catch (parseError) {
      // If JSON parsing fails, try to extract explanation from raw content
      logger.warn('[generateAlignmentExplanation] JSON parse failed, using raw content', {
        error: parseError instanceof Error ? parseError.message : String(parseError),
        contentPreview: response.content.substring(0, 200),
        alignment,
      });
      
      let content = response.content.trim();
      // Remove markdown code blocks if present
      if (content.startsWith('```')) {
        content = content.replace(/^```[a-z]*\s*/, '').replace(/\s*```$/, '');
      }
      
      return content.trim();
    }
  } else {
    logger.warn('[generateAlignmentExplanation] All AI models failed, using fallback:', {
      error: response.error,
      alignment,
    });
  }

  // Fallback: deterministic explanation
  return `This career path shows ${alignment} alignment with your cognitive patterns and academic readiness. The transitions are designed to be cognitively sustainable and forward-compatible.`;
}

/**
 * Generate learning curve summary
 */
function generateLearningCurveSummary(roles: any[]): string {
  if (roles.length === 0) return 'Learning progression varies by individual.';
  
  const transitions = roles.length - 1;
  const avgTenure = roles.reduce((sum, r) => {
    const tenure = r.tenure.end_year && r.tenure.start_year
      ? r.tenure.end_year - r.tenure.start_year
      : 2.5;
    return sum + tenure;
  }, 0) / roles.length;

  return `This path involves ${transitions} transition${transitions !== 1 ? 's' : ''} over approximately ${Math.round(avgTenure * roles.length)} years, with each role building skills and experience for the next transition. Learning accelerates as you gain experience and your profile evolves.`;
}

/**
 * Generate actionable insights for a role
 */
async function generateActionableInsights(
  role: any,
  tenure: any,
  checkpoint: any,
  nextRole: any | null
): Promise<ActionableInsight> {
  // Enhanced prompt for actionable insights
  const basePrompt = `Based on the role: ${role.job_title} in ${role.industry} (${role.company_type}), provide actionable insights in JSON format:
{
  "what_to_learn": ["skill/topic 1", "skill/topic 2", ...],
  "skills_to_develop": ["skill 1", "skill 2", ...],
  "transition_timing": "description of when to consider transitioning",
  "market_readiness": "high" | "medium" | "low",
  "transition_readiness_score": 0.0-1.0
}

Requirements:
- what_to_learn: 3-5 key skills/topics to focus on in this role (based on actual role requirements and industry standards)
- skills_to_develop: 3-5 skills to develop for next transition${nextRole ? ` (next role: ${nextRole.role.job_title} in ${nextRole.role.industry})` : ' (general career progression)'}
- transition_timing: When to consider transitioning (e.g., "After 2-3 years when you've mastered core responsibilities")
- market_readiness: Current market readiness for next role transition (based on job market data and industry trends)
- transition_readiness_score: 0.0-1.0 score indicating readiness (based on skills acquired, tenure, market conditions)

Role details:
- Current role: ${role.job_title}
- Industry: ${role.industry}
- Company type: ${role.company_type}
- Skills acquired: ${tenure.skills_acquired.join(', ') || 'None specified'}
- Years in role: ${checkpoint?.years_in_role || (tenure.end_year && tenure.start_year ? tenure.end_year - tenure.start_year : 0)}
- Cognitive growth areas: ${Object.keys(tenure.cognitive_growth || {}).join(', ') || 'None specified'}
${nextRole ? `- Next role: ${nextRole.role.job_title} (${nextRole.role.industry})` : ''}
${nextRole ? `- Next role prerequisites: ${nextRole.role.skill_prerequisites?.slice(0, 5).join(', ') || 'None specified'}` : ''}

Provide JSON only, no explanation.`;

  // Use task-specific fallback chain (STRUCTURED complexity for JSON with arrays)
  const response = await callAIWithFallback(
    {
      role: 'research',
      prompt: basePrompt,
      constraints: {
        forbidden_patterns: ['recommend', 'should', 'must', 'best', 'ideal'],
        required_tone: 'factual, actionable, neutral',
      },
    },
    'generateActionableInsights',
    TaskComplexity.STRUCTURED
  );

  if (response.success && response.content) {
    try {
      // Parse JSON response - handle both raw JSON and wrapped JSON
      let content = response.content.trim();
      
      // Remove markdown code blocks if present
      if (content.startsWith('```json')) {
        content = content.replace(/^```json\s*/, '').replace(/\s*```$/, '');
      } else if (content.startsWith('```')) {
        content = content.replace(/^```\s*/, '').replace(/\s*```$/, '');
      }
      
      const parsed = JSON.parse(content);
      
      // Validate and extract fields with fallbacks
      const whatToLearn = Array.isArray(parsed.what_to_learn) 
        ? parsed.what_to_learn 
        : Array.isArray(parsed.whatToLearn)
        ? parsed.whatToLearn
        : role.next_role_preparation?.skills_developed?.slice(0, 5) || [];
      
      const skillsToDevelop = Array.isArray(parsed.skills_to_develop)
        ? parsed.skills_to_develop
        : Array.isArray(parsed.skillsToDevelop)
        ? parsed.skillsToDevelop
        : (nextRole ? nextRole.role.skill_prerequisites?.slice(0, 5) : []) || [];
      
      const transitionTiming = typeof parsed.transition_timing === 'string'
        ? parsed.transition_timing
        : typeof parsed.transitionTiming === 'string'
        ? parsed.transitionTiming
        : `After ${role.transition_checkpoint || 2} years when core responsibilities are mastered`;
      
      const marketReadiness = ['high', 'medium', 'low'].includes(parsed.market_readiness)
        ? parsed.market_readiness
        : ['high', 'medium', 'low'].includes(parsed.marketReadiness)
        ? parsed.marketReadiness
        : 'medium';
      
      const readinessScore = typeof parsed.transition_readiness_score === 'number'
        ? Math.max(0.0, Math.min(1.0, parsed.transition_readiness_score))
        : typeof parsed.transitionReadinessScore === 'number'
        ? Math.max(0.0, Math.min(1.0, parsed.transitionReadinessScore))
        : checkpoint?.selection_confidence || 0.6;
      
      return {
        what_to_learn: whatToLearn,
        skills_to_develop: skillsToDevelop,
        transition_timing: transitionTiming,
        market_readiness: marketReadiness,
        transition_readiness_score: readinessScore,
      };
    } catch (parseError) {
      // If JSON parsing fails, log and use fallback
      logger.warn('[generateActionableInsights] JSON parse failed, using fallback:', {
        error: parseError instanceof Error ? parseError.message : String(parseError),
        contentPreview: response.content?.substring(0, 200),
        role: role.job_title,
      });
      // Will fall through to deterministic fallback below
    }
  } else {
    logger.warn('[generateActionableInsights] All AI models failed, using fallback:', {
      error: response.error,
      role: role.job_title,
    });
  }

  // Fallback: deterministic insights
  const yearsInRole = checkpoint?.years_in_role || (tenure.end_year && tenure.start_year ? tenure.end_year - tenure.start_year : 0);
  const transitionTiming = yearsInRole >= role.transition_checkpoint 
    ? `Ready for transition after ${yearsInRole.toFixed(1)} years`
    : `Consider transition after ${role.transition_checkpoint} years`;

  return {
    what_to_learn: role.next_role_preparation.skills_developed.slice(0, 5),
    skills_to_develop: nextRole ? nextRole.role.skill_prerequisites.slice(0, 5) : [],
    transition_timing: transitionTiming,
    market_readiness: checkpoint?.market_research?.market_demand === 'high' ? 'high' : 
                     checkpoint?.market_research?.market_demand === 'low' ? 'low' : 'medium',
    transition_readiness_score: checkpoint?.selection_confidence || 0.6,
  };
}

/**
 * Generate friction points
 */
function generateFrictionPoints(continuityPath: CareerContinuityPath, roles: any[]): string[] {
  const frictionPoints: string[] = [];
  
  // Check for high stress roles
  const highStressRoles = roles.filter(r => r.role.stress_risk > 0.7);
  if (highStressRoles.length > 0) {
    frictionPoints.push('Some roles may involve higher stress levels - ensure adequate support systems.');
  }
  
  // Check for skill gaps
  for (let i = 1; i < roles.length; i++) {
    const prevRole = roles[i - 1];
    const currRole = roles[i];
    const missingSkills = currRole.role.skill_prerequisites.filter(
      (skill: string) => !prevRole.tenure.skills_acquired.includes(skill)
    );
    if (missingSkills.length > 0) {
      frictionPoints.push(`Transition to ${currRole.role.job_title} may require developing: ${missingSkills.slice(0, 3).join(', ')}`);
    }
  }
  
  // Check for cognitive misalignment
  const misalignedRoles = roles.filter(r => {
    const requirements = Object.keys(r.role.cognitive_requirements);
    return requirements.some(req => {
      const userValue = continuityPath.final_profile.evolved_cognitive_signals[req] || 0.5;
      const requiredValue = r.role.cognitive_requirements[req];
      return userValue < requiredValue * 0.8; // 20% below requirement
    });
  });
  
  if (misalignedRoles.length > 0) {
    frictionPoints.push('Some roles may require cognitive adaptation - allow time for skill development.');
  }
  
  return frictionPoints.length > 0 ? frictionPoints : ['Career transitions require continuous learning and adaptation.'];
}

export async function POST(req: NextRequest) {
  // Rate limiting: 20 requests per minute
  const rateLimitConfig = RATE_LIMITS['career-paths'];
  const rateLimitResult = await rateLimitMiddleware(req, rateLimitConfig.limit, rateLimitConfig.windowSeconds, {
    endpoint: 'career-paths',
    strategy: rateLimitConfig.strategy,
  });

  if (rateLimitResult) {
    return rateLimitResult;
  }

  const startTime = Date.now();

  try {
    if (!supabaseAdmin) {
      return NextResponse.json(
        { error: "Database not configured" },
        { status: 500 }
      );
    }

    const body = await req.json();
    const { user_id, branch, year, selected_alignment } = body;

    // Validate required fields (selected_alignment is now optional)
    if (!user_id || !branch || !year) {
      return NextResponse.json(
        { error: "Missing required fields: user_id, branch, year" },
        { status: 400 }
      );
    }

    // Validate year type and range
    const yearNum = typeof year === 'string' ? parseInt(year, 10) : year;
    if (isNaN(yearNum) || yearNum < 1 || yearNum > 4) {
      return NextResponse.json(
        { error: "Invalid year. Must be a number between 1 and 4" },
        { status: 400 }
      );
    }

    // Validate year based on branch duration
    const { validateYearForBranch } = await import('@/lib/utils/streamMapper');
    const yearValidation = validateYearForBranch(branch, yearNum);
    if (!yearValidation.valid) {
      return NextResponse.json(
        { error: yearValidation.error },
        { status: 400 }
      );
    }

    // Validate alignment if provided
    if (selected_alignment && !['strong', 'moderate', 'exploratory'].includes(selected_alignment)) {
      return NextResponse.json(
        { error: "Invalid selected_alignment. Must be 'strong', 'moderate', or 'exploratory'" },
        { status: 400 }
      );
    }

    logger.info("[career-paths/simulate] Starting transition-based career simulation", {
      user_id,
      branch,
      year: yearNum,
      selected_alignment: selected_alignment || 'auto',
    });

    // Step 1: Build cognitive map from database
    const cognitiveMap = await buildCognitiveMapFromDB(user_id);
    
    if (Object.keys(cognitiveMap.signals).length === 0) {
      return NextResponse.json(
        { error: "No signals found. Please complete the questions first." },
        { status: 404 }
      );
    }

    // Extract cognitive and academic signals for alignment calculation
    const cognitiveSignals = cognitiveMap.signals;
    const academicSignals = cognitiveMap.indices || {};

    // Step 2: Generate paths based on whether alignment is specified
    const { CareerContinuityEngine } = await import('@/lib/simulation/continuityEngine');
    const { CorporateRoleRegistry } = await import('@/lib/simulation/roleRegistry');
    
    // Load role registry from database
    const roleRegistry = await CorporateRoleRegistry.createFromDatabase();
    
    // Validate branch has roles available
    const branchRoles = roleRegistry.getRolesForBranch(branch as any);
    if (branchRoles.length === 0) {
      logger.warn(`[career-paths/simulate] No roles found for branch ${branch}, using all roles as fallback`);
      // Continue with all roles - the engine will filter appropriately
    } else {
      logger.info(`[career-paths/simulate] Found ${branchRoles.length} roles for branch ${branch}`);
    }
    
    const continuityEngine = new CareerContinuityEngine();

    let careerPathsResponse: CareerPathsResponse;

    if (selected_alignment) {
      // Single path mode: generate one path for specified alignment
      logger.info(`[career-paths/simulate] Generating single path for alignment: ${selected_alignment}`);
      
      const continuityPath = await continuityEngine.execute(
        cognitiveMap,
        roleRegistry,
        5,
        branch,
        selected_alignment as AlignmentStrategy
      );

      careerPathsResponse = await transformContinuityPathToCareerPaths(
        continuityPath,
        selected_alignment
      );
      
      // Ensure the path has alignment property set
      if (careerPathsResponse.career_paths.length > 0) {
        careerPathsResponse.career_paths[0].alignment = selected_alignment;
      }
    } else {
      // Auto mode: generate 3 paths with different strategies, then categorize
      logger.info(`[career-paths/simulate] Generating 3 paths for auto-categorization`);
      
      const strategies: AlignmentStrategy[] = ['strong', 'moderate', 'exploratory'];
      const continuityPaths: CareerContinuityPath[] = [];

      // Generate paths with different strategies
      for (const strategy of strategies) {
        try {
          const path = await continuityEngine.execute(
            cognitiveMap,
            roleRegistry,
            5,
            branch,
            strategy
          );
          continuityPaths.push(path);
          logger.info(`[career-paths/simulate] Generated path for ${strategy} strategy with ${path.career_path.roles.length} roles`);
        } catch (error) {
          logger.error(`[career-paths/simulate] Failed to generate path for ${strategy}`, error);
        }
      }

      if (continuityPaths.length === 0) {
        throw new Error('Failed to generate any career paths');
      }

      // Calculate alignment scores and categorize each path
      const categorizedPaths: Array<{ path: CareerContinuityPath; alignment: 'strong' | 'moderate' | 'exploratory'; score: number }> = [];

      for (const path of continuityPaths) {
        const strongScore = calculateStrongAlignmentScore(path, cognitiveSignals, academicSignals);
        const moderateScore = calculateModerateAlignmentScore(path, cognitiveSignals, academicSignals);
        const exploratoryScore = calculateExploratoryAlignmentScore(path, cognitiveSignals, academicSignals);

        // Determine actual alignment based on scores
        const alignment = categorizePath(path, cognitiveSignals, academicSignals);
        const score = alignment === 'strong' ? strongScore : alignment === 'moderate' ? moderateScore : exploratoryScore;

        categorizedPaths.push({ path, alignment, score });
      }

      // Sort by score (descending) and ensure we have one of each alignment if possible
      categorizedPaths.sort((a, b) => b.score - a.score);

      // Group by alignment and pick best of each
      const strongPaths = categorizedPaths.filter(p => p.alignment === 'strong');
      const moderatePaths = categorizedPaths.filter(p => p.alignment === 'moderate');
      const exploratoryPaths = categorizedPaths.filter(p => p.alignment === 'exploratory');

      const selectedPaths: Array<{ path: CareerContinuityPath; alignment: 'strong' | 'moderate' | 'exploratory' }> = [];
      
      if (strongPaths.length > 0) {
        selectedPaths.push({ path: strongPaths[0].path, alignment: 'strong' });
      }
      if (moderatePaths.length > 0) {
        selectedPaths.push({ path: moderatePaths[0].path, alignment: 'moderate' });
      }
      if (exploratoryPaths.length > 0) {
        selectedPaths.push({ path: exploratoryPaths[0].path, alignment: 'exploratory' });
      }

      // If we don't have all three, fill with best remaining
      while (selectedPaths.length < 3 && categorizedPaths.length > selectedPaths.length) {
        const remaining = categorizedPaths.filter(
          p => !selectedPaths.some(sp => sp.path === p.path)
        );
        if (remaining.length > 0) {
          selectedPaths.push({ path: remaining[0].path, alignment: remaining[0].alignment });
        } else {
          break;
        }
      }

      // Transform all selected paths
      const careerPaths: CareerPath[] = await Promise.all(
        selectedPaths.map(async ({ path, alignment }) => {
          const transformed = await transformContinuityPathToCareerPaths(
            path,
            alignment
          );
          return transformed.career_paths[0];
        })
      );

      // Add alignment to each path
      careerPaths.forEach((path, index) => {
        path.alignment = selectedPaths[index].alignment;
      });

      careerPathsResponse = {
        alignment: 'auto',
        career_paths: careerPaths,
      };
    }

    logger.info(`[career-paths/simulate] Transformation completed in ${Date.now() - startTime}ms`);

    return NextResponse.json({
      success: true,
      data: careerPathsResponse,
      metadata: {
        execution_time_ms: Date.now() - startTime,
        user_id,
        branch,
        year: yearNum,
        alignment: selected_alignment || 'auto',
        total_paths: careerPathsResponse.career_paths.length,
      },
    });

  } catch (error) {
    logger.error("[career-paths/simulate] Error", error);
    const errorMessage = error instanceof Error ? error.message : String(error);
    
    return NextResponse.json(
      {
        success: false,
        error: "Failed to simulate career paths",
        details: errorMessage,
      },
      { status: 500 }
    );
  }
}

