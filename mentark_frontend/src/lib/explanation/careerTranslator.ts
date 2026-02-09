/**
 * AI Career Simulation Translator
 * 
 * EXPLANATORY ONLY - NO DECISION POWER
 * 
 * Translates unified AI payload into structured, explainable outputs.
 * Never ranks, predicts, recommends, or evaluates.
 */

import { UnifiedAIPayload } from '../analytics/types';
import { CareerTranslationOutput } from './careerTranslationTypes';
import { AIGateway } from '../orchestration/aiGateway';
import { selectAIModel, AITaskType } from '../ai/aiModelRouter';
import { logger } from '../utils/logger';

/**
 * Career Translator
 */
export class CareerTranslator {
  private aiGateway: AIGateway;

  constructor() {
    this.aiGateway = new AIGateway();
  }

  /**
   * Pre-flight validation
   * Validates payload before generating any content
   */
  validatePayload(payload: UnifiedAIPayload): { valid: boolean; error?: string } {
    // 1. Verify all required fields exist
    if (!payload.branch || !payload.year) {
      return { valid: false, error: 'Missing required fields: branch or year' };
    }

    if (!payload.psychological_indices || Object.keys(payload.psychological_indices).length === 0) {
      return { valid: false, error: 'Missing or empty psychological_indices' };
    }

    // Academic indices are conditionally required:
    // - If academic_data_status is NOT "insufficient_data", academic_indices must exist and be valid
    // - If academic_data_status IS "insufficient_data", academic_indices may be empty (handled gracefully)
    const hasInsufficientAcademicData = payload.academic_data_status === 'insufficient_data';
    
    if (!hasInsufficientAcademicData) {
      // If academic data is expected to be sufficient, validate it
      if (!payload.academic_indices || Object.keys(payload.academic_indices).length === 0) {
        return { valid: false, error: 'Missing or empty academic_indices (and academic_data_status is not "insufficient_data")' };
      }
    }

    if (!payload.career_environment) {
      return { valid: false, error: 'Missing career_environment' };
    }

    // 2. Verify all index values are in range [0.0 - 1.0]
    for (const [key, value] of Object.entries(payload.psychological_indices)) {
      if (typeof value !== 'number' || value < 0.0 || value > 1.0) {
        return { valid: false, error: `Invalid psychological index value: ${key} = ${value} (must be 0.0-1.0)` };
      }
    }

    // Only validate academic index values if they exist (may be empty if insufficient_data)
    if (payload.academic_indices && Object.keys(payload.academic_indices).length > 0) {
      for (const [key, value] of Object.entries(payload.academic_indices)) {
        if (typeof value !== 'number' || value < 0.0 || value > 1.0) {
          return { valid: false, error: `Invalid academic index value: ${key} = ${value} (must be 0.0-1.0)` };
        }
      }
    }

    // 3. Verify career_environment is valid
    const validEnvironments = ['Strongly Aligned', 'Moderately Aligned', 'Exploratory'];
    if (!validEnvironments.includes(payload.career_environment)) {
      return { valid: false, error: `Invalid career_environment: ${payload.career_environment} (must be one of: ${validEnvironments.join(', ')})` };
    }

    // 4. Verify branch and year are present (already checked above, but ensure they're valid)
    if (typeof payload.year !== 'number' || payload.year < 1 || payload.year > 4) {
      return { valid: false, error: `Invalid year: ${payload.year} (must be 1-4)` };
    }

    return { valid: true };
  }

  /**
   * Generate career translation from unified payload
   */
  async translate(payload: UnifiedAIPayload): Promise<CareerTranslationOutput> {
    // Pre-flight validation
    const validation = this.validatePayload(payload);
    if (!validation.valid) {
      throw new Error(`INVALID_PAYLOAD: ${validation.error}`);
    }

    // Generate all four layers
    const dashboardSummary = await this.generateDashboardSummary(payload);
    const careerBlocks = await this.generateCareerBlocks(payload);
    const careerPaths = await this.generateCareerPaths(payload, careerBlocks);
    const skillInsights = await this.generateSkillInsights(payload, careerPaths);

    return {
      dashboard_summary: dashboardSummary,
      career_blocks: careerBlocks,
      career_paths: careerPaths,
      skill_insights: skillInsights,
      metadata: {
        generated_at: new Date().toISOString(),
        payload_version: '1.0.0',
      },
    };
  }

  /**
   * Generate dashboard summary (Layer 1)
   * 
   * DASHBOARD EXPLANATION LAYER - EXPLANATORY ONLY
   * 
   * This layer:
   * - Describes psychological & academic indices ONLY
   * - Uses GPT-4o-mini for fast, cost-effective explanations
   * - NEVER generates career paths
   * - NEVER gives advice or recommendations
   * - NEVER mentions jobs, roles, or careers
   * 
   * Input: ONLY psychological_indices, academic_indices
   * Output: Neutral descriptions of cognitive tendencies, academic readiness, learning patterns
   */
  private async generateDashboardSummary(payload: UnifiedAIPayload): Promise<any> {
    // Select AI model via router - ALWAYS uses GPT-4o-mini for dashboard explanations
    const modelSelection = selectAIModel(AITaskType.DASHBOARD_EXPLANATION);
    
    const prompt = this.buildDashboardSummaryPrompt(payload);

    // GUARD: Career keywords to detect in output
    const careerKeywords = ['job', 'role', 'career', 'position', 'profession', 'occupation'];
    
    try {
      // Map router provider to model_preference for AIGateway compatibility
      const modelPreference = modelSelection.provider === 'gemini' ? 'gemini' 
                            : modelSelection.provider === 'perplexity' ? 'perplexity'
                            : undefined; // undefined = default to OpenAI
      
      const response = await this.aiGateway.callAI({
        role: 'explanation',
        prompt,
        model_preference: modelPreference,
        // Store model info for logging/debugging (non-standard field, ignored by AIGateway)
        ...({ provider: modelSelection.provider, model: modelSelection.model } as any),
        constraints: {
          forbidden_patterns: [
            'you are good at',
            'you lack',
            'you should improve',
            'best suited',
            'you should',
            'you must',
            'recommended',
            'best career',
            'job',
            'role',
            'career',
          ],
          required_tone: 'neutral',
        },
      });

      if (response.success && response.content) {
        // GUARD: Detect career-related words in output (should never appear in dashboard explanations)
        const lowerContent = response.content.toLowerCase();
        const foundCareerWords = careerKeywords.filter(keyword => lowerContent.includes(keyword));
        
        if (foundCareerWords.length > 0) {
          logger.error('[generateDashboardSummary] Career-related words detected in dashboard explanation', new Error('Career words detected'), { foundCareerWords });
          // Fallback to template to avoid career content
          // Continue to fallback template below
        } else {
          try {
            const parsed = JSON.parse(response.content);
            // Double-check parsed content for career words
            const parsedString = JSON.stringify(parsed).toLowerCase();
            const parsedCareerWords = careerKeywords.filter(keyword => parsedString.includes(keyword));
            if (parsedCareerWords.length > 0) {
              logger.error('[generateDashboardSummary] Career-related words in parsed JSON', new Error('Career words in JSON'), { parsedCareerWords });
              // Fallback to template
            } else {
              return parsed;
            }
          } catch (parseError) {
            // If JSON parsing fails, check if content is safe before wrapping
            const wrappedContent = response.content.toLowerCase();
            const wrappedCareerWords = careerKeywords.filter(keyword => wrappedContent.includes(keyword));
            if (wrappedCareerWords.length === 0) {
              return {
                cognitive_tendencies: response.content,
                academic_readiness: '',
                learning_patterns: '',
              };
            }
            // Career words found, fallback to template
          }
        }
      }
    } catch (error) {
      logger.error('[generateDashboardSummary] Error generating dashboard summary', error);
      // Fallback to template on any error
    }

    // Fallback template - safe, explain-only content (no career references)
    // Handle insufficient academic data with descriptive language only
    const hasInsufficientAcademicData = payload.academic_data_status === 'insufficient_data';
    
    let academic_readiness: string;
    if (hasInsufficientAcademicData) {
      // Use descriptive language only - avoid specific academic claims
      academic_readiness = 'Academic readiness patterns are being assessed. Further analysis may be needed to provide detailed academic insights.';
    } else {
      // Use available academic indices (should exist if not insufficient_data)
      const conceptualReadiness = payload.academic_indices?.conceptual_readiness ?? 0.5;
      const problemSolvingReadiness = payload.academic_indices?.problem_solving_readiness ?? 0.5;
      academic_readiness = `In academic settings, this pattern often experiences conceptual readiness at ${(conceptualReadiness * 100).toFixed(0)}% and problem-solving readiness at ${(problemSolvingReadiness * 100).toFixed(0)}%.`;
    }
    
    return {
      cognitive_tendencies: `This profile tends to show problem-solving capabilities at ${(payload.psychological_indices.problem_solving * 100).toFixed(0)}% and stress resilience at ${(payload.psychological_indices.stress_resilience * 100).toFixed(0)}%.`,
      academic_readiness,
      learning_patterns: `Learning adaptability is observed at ${(payload.psychological_indices.learning_adaptability * 100).toFixed(0)}%, indicating patterns in how new information is processed and integrated.`,
    };
  }

  /**
   * Generate career blocks (Layer 2) - EXACTLY 3 blocks
   * 
   * CAREER PATH EXPLANATION LAYER - EXPLANATORY ONLY
   * 
   * This layer:
   * - Explains career environments that are ALREADY decided by backend simulation
   * - Uses GPT-4o for high-quality, nuanced explanations
   * - NEVER decides or recommends paths
   * - NEVER ranks environments
   * - NEVER predicts outcomes
   * 
   * Input: UnifiedAIPayload (branch, year, psychological_indices, academic_indices, career_environment)
   * Output: Exactly 3 career environment blocks (Strongly Aligned, Moderately Aligned, Exploratory)
   */
  private async generateCareerBlocks(payload: UnifiedAIPayload): Promise<any> {
    // Select AI model via router - ALWAYS uses GPT-4o for career path explanations
    const modelSelection = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION);
    
    const prompt = this.buildCareerBlocksPrompt(payload);

    // Map router provider to model_preference for AIGateway compatibility
    const modelPreference = modelSelection.provider === 'gemini' ? 'gemini' 
                          : modelSelection.provider === 'perplexity' ? 'perplexity'
                          : undefined; // undefined = default to OpenAI

    const response = await this.aiGateway.callAI({
      role: 'explanation',
      prompt,
      model_preference: modelPreference,
      ...({ provider: modelSelection.provider, model: modelSelection.model } as any),
      constraints: {
        forbidden_patterns: [
          'you should',
          'you must',
          'recommended',
          'best career',
          'best role for you',
          'you will become',
          'you should pursue',
          'perfect fit',
          'guaranteed',
          'will succeed',
          'will fail',
          'ranking',
          'top choice',
          'ideal',
        ],
        required_tone: 'neutral',
      },
    });

    if (response.success && response.content) {
      // VALIDATION: Check for forbidden recommendation/ranking/prediction language
      const forbiddenPatterns = [
        'you should', 'you must', 'recommended', 'best', 'ranking', 'ranked',
        'top choice', 'ideal', 'perfect fit', 'guaranteed', 'will succeed', 'will fail'
      ];
      const lowerContent = response.content.toLowerCase();
      const foundViolations = forbiddenPatterns.filter(pattern => lowerContent.includes(pattern));
      
      if (foundViolations.length > 0) {
        logger.error('[generateCareerBlocks] Forbidden patterns detected', new Error('Forbidden patterns'), { foundViolations });
        // Fall through to template
      } else {
        try {
          const parsed = JSON.parse(response.content);
          // Ensure exactly 3 blocks exist with correct structure
          if (parsed.strong && parsed.moderate && parsed.exploratory) {
            // Validate structure of each block
            const requiredFields = ['environment_description', 'typical_working_style', 'learning_pressure_pace', 'uncertainty_level'];
            const hasAllFields = ['strong', 'moderate', 'exploratory'].every(key => 
              requiredFields.every(field => parsed[key] && parsed[key][field])
            );
            if (hasAllFields) {
              return parsed;
            }
          }
        } catch (parseError) {
          logger.error('[generateCareerBlocks] JSON parse error', parseError);
          // Fall through to template
        }
      }
    }

    // Fallback template - always returns exactly 3 blocks
    return {
      strong: {
        environment_description: `${payload.branch} environments with strong alignment typically involve structured problem-solving and gradual responsibility increase.`,
        typical_working_style: 'Systematic approach with clear milestones and defined processes.',
        learning_pressure_pace: 'Moderate to high learning pressure with steady pace of skill development.',
        uncertainty_level: 'Low to moderate uncertainty with established career paths.',
      },
      moderate: {
        environment_description: `${payload.branch} environments with moderate alignment often involve varied problem-solving approaches and flexible responsibility structures.`,
        typical_working_style: 'Adaptive approach with evolving milestones and flexible processes.',
        learning_pressure_pace: 'Variable learning pressure with adaptive pace of skill development.',
        uncertainty_level: 'Moderate uncertainty with multiple potential career paths.',
      },
      exploratory: {
        environment_description: `${payload.branch} environments with exploratory alignment typically involve experimental problem-solving and emerging responsibility structures.`,
        typical_working_style: 'Experimental approach with emerging milestones and evolving processes.',
        learning_pressure_pace: 'High learning pressure with rapid pace of skill development.',
        uncertainty_level: 'High uncertainty with emerging and evolving career paths.',
      },
    };
  }

  /**
   * Generate career paths (Layer 3) - 3-4 stages per environment
   * 
   * CAREER PATH EXPLANATION LAYER - EXPLANATORY ONLY
   * 
   * This layer:
   * - Explains career paths for environments ALREADY determined by backend
   * - Uses GPT-4o for detailed, nuanced path explanations
   * - Generates exactly 3-4 stages per environment
   * - NEVER recommends paths
   * - NEVER predicts promotions or outcomes
   * - NEVER ranks stages
   * 
   * Input: UnifiedAIPayload + careerBlocks context
   * Output: Career paths with 3-4 stages for each of 3 environments
   */
  private async generateCareerPaths(
    payload: UnifiedAIPayload,
    careerBlocks: any
  ): Promise<any> {
    // Select AI model via router - ALWAYS uses GPT-4o for career path explanations
    const modelSelection = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION);
    
    const prompt = this.buildCareerPathsPrompt(payload, careerBlocks);

    // Map router provider to model_preference for AIGateway compatibility
    const modelPreference = modelSelection.provider === 'gemini' ? 'gemini' 
                          : modelSelection.provider === 'perplexity' ? 'perplexity'
                          : undefined; // undefined = default to OpenAI

    const response = await this.aiGateway.callAI({
      role: 'explanation',
      prompt,
      model_preference: modelPreference,
      ...({ provider: modelSelection.provider, model: modelSelection.model } as any),
      constraints: {
        forbidden_patterns: [
          'you will become',
          'you will get promoted',
          'guaranteed growth',
          'you should',
          'you must',
          'recommended',
          'best path',
          'ideal career',
          'perfect fit',
          'will succeed',
          'will fail',
          'guaranteed',
          'ranking',
        ],
        required_tone: 'neutral',
      },
    });

    if (response.success && response.content) {
      // VALIDATION: Check for forbidden recommendation/ranking/prediction language
      const forbiddenPatterns = [
        'you will become', 'you will get', 'guaranteed', 'will succeed', 'will fail',
        'you should', 'you must', 'recommended', 'best path', 'ideal', 'perfect fit', 'ranking'
      ];
      const lowerContent = response.content.toLowerCase();
      const foundViolations = forbiddenPatterns.filter(pattern => lowerContent.includes(pattern));
      
      if (foundViolations.length > 0) {
        logger.error('[generateCareerPaths] Forbidden patterns detected', new Error('Forbidden patterns'), { foundViolations });
        // Fall through to template
      } else {
        try {
          const parsed = JSON.parse(response.content);
          // Ensure all three paths exist and each has 3-4 stages
          if (parsed.strong && parsed.moderate && parsed.exploratory) {
            const strongStages = Array.isArray(parsed.strong) ? parsed.strong.length : 0;
            const moderateStages = Array.isArray(parsed.moderate) ? parsed.moderate.length : 0;
            const exploratoryStages = Array.isArray(parsed.exploratory) ? parsed.exploratory.length : 0;
            
            // Validate each path has 3-4 stages
            if (strongStages >= 3 && strongStages <= 4 &&
                moderateStages >= 3 && moderateStages <= 4 &&
                exploratoryStages >= 3 && exploratoryStages <= 4) {
              return parsed;
            } else {
              logger.warn('[generateCareerPaths] Invalid stage count', { error: 'Invalid stage count', strongStages, moderateStages, exploratoryStages });
            }
          }
        } catch (parseError) {
          logger.error('[generateCareerPaths] JSON parse error', parseError);
          // Fall through to template
        }
      }
    }

    // Fallback template - generates differentiated paths
    return {
      strong: this.generateStrongPath(payload),
      moderate: this.generateModeratePath(payload),
      exploratory: this.generateExploratoryPath(payload),
    };
  }

  /**
   * Generate skill insights (Layer 4)
   * 
   * CAREER PATH EXPLANATION LAYER - EXPLANATORY ONLY
   * 
   * This layer:
   * - Explains skill evolution and friction for paths ALREADY determined
   * - Uses GPT-4o for nuanced skill narratives
   * - NEVER recommends skills to develop
   * - NEVER ranks skills
   * - NEVER predicts skill outcomes
   * 
   * Input: UnifiedAIPayload + careerPaths context
   * Output: Skill evolution & friction narrative
   */
  private async generateSkillInsights(
    payload: UnifiedAIPayload,
    careerPaths: any
  ): Promise<any> {
    // Select AI model via router - ALWAYS uses GPT-4o for career path explanations
    const modelSelection = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION);
    
    const prompt = this.buildSkillInsightsPrompt(payload, careerPaths);

    // Map router provider to model_preference for AIGateway compatibility
    const modelPreference = modelSelection.provider === 'gemini' ? 'gemini' 
                          : modelSelection.provider === 'perplexity' ? 'perplexity'
                          : undefined; // undefined = default to OpenAI

    const response = await this.aiGateway.callAI({
      role: 'explanation',
      prompt,
      model_preference: modelPreference,
      ...({ provider: modelSelection.provider, model: modelSelection.model } as any),
      constraints: {
        forbidden_patterns: [
          'you should',
          'you must',
          'recommended',
          'you need to',
          'best skill',
          'ideal skill',
          'must develop',
          'should learn',
        ],
        required_tone: 'neutral',
      },
    });

    if (response.success && response.content) {
      // VALIDATION: Check for forbidden recommendation language
      const forbiddenPatterns = [
        'you should', 'you must', 'recommended', 'you need to', 'best skill',
        'ideal skill', 'must develop', 'should learn'
      ];
      const lowerContent = response.content.toLowerCase();
      const foundViolations = forbiddenPatterns.filter(pattern => lowerContent.includes(pattern));
      
      if (foundViolations.length > 0) {
        logger.error('[generateSkillInsights] Forbidden patterns detected', new Error('Forbidden patterns'), { foundViolations });
        // Fall through to template
      } else {
        try {
          const parsed = JSON.parse(response.content);
          // Validate structure has expected fields
          if (parsed.skills_commonly_built || parsed.existing_strengths_support || 
              parsed.potential_friction || parsed.learning_pressure_description) {
            return parsed;
          }
        } catch (parseError) {
          logger.error('[generateSkillInsights] JSON parse error', parseError);
          // Fall through to template
        }
      }
    }

    // Fallback template - safe, explain-only content
    // Handle insufficient academic data with descriptive language only
    const hasInsufficientAcademicData = payload.academic_data_status === 'insufficient_data';
    
    let existing_strengths_support: string;
    if (hasInsufficientAcademicData) {
      // Use descriptive language only - avoid specific academic claims
      existing_strengths_support = `Decision confidence at ${(payload.psychological_indices.decision_confidence * 100).toFixed(0)}% typically supports these paths. Cognitive patterns observed in problem-solving contexts may also provide support.`;
    } else {
      // Use available academic indices (should exist if not insufficient_data)
      const problemSolvingReadiness = payload.academic_indices?.problem_solving_readiness ?? 0.5;
      existing_strengths_support = `Problem-solving readiness at ${(problemSolvingReadiness * 100).toFixed(0)}% and decision confidence at ${(payload.psychological_indices.decision_confidence * 100).toFixed(0)}% typically support these paths.`;
    }
    
    return {
      skills_commonly_built: 'Technical problem-solving, system design, and collaborative development skills are commonly developed in these environments.',
      existing_strengths_support,
      potential_friction: `Stress resilience at ${(payload.psychological_indices.stress_resilience * 100).toFixed(0)}% may create friction during high-load periods.`,
      learning_pressure_description: 'This environment often requires sustained focus, which may feel demanding during high-load periods.',
    };
  }

  /**
   * Build prompts for each layer
   */
  private buildDashboardSummaryPrompt(payload: UnifiedAIPayload): string {
    // Extract top signals (highest scoring indices) for context
    const topPsychSignals = Object.entries(payload.psychological_indices)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 3)
      .map(([name]) => name);
    
    const hasInsufficientAcademicData = payload.academic_data_status === 'insufficient_data';
    const topAcademicSignals = hasInsufficientAcademicData 
      ? [] 
      : Object.entries(payload.academic_indices || {})
          .sort(([, a], [, b]) => b - a)
          .slice(0, 3)
          .map(([name]) => name);

    // Build academic indices section conditionally
    const academicIndicesSection = hasInsufficientAcademicData
      ? '\n- Academic indices: INSUFFICIENT DATA (use descriptive language only, avoid specific academic claims)'
      : `\n- Academic indices: ${JSON.stringify(payload.academic_indices || {})}`;

    const academicReadinessInstruction = hasInsufficientAcademicData
      ? 'academic_readiness: Use descriptive language only. State that academic readiness patterns are being assessed. DO NOT make specific academic claims or reference academic indices.'
      : 'academic_readiness: Describe patterns in conceptual readiness, problem-solving readiness, practical application, learning stability (reference the indices provided)';

    return `You are an AI Dashboard Explanation Generator (EXPLANATORY ONLY).

CRITICAL: This is a DASHBOARD explanation layer. You describe indices ONLY. You NEVER mention:
- Jobs, roles, careers, positions, professions, occupations
- Career paths or career recommendations
- Industry-specific advice
- Future predictions about careers

Generate a neutral dashboard summary describing ONLY psychological and academic patterns:
- Psychological indices: ${JSON.stringify(payload.psychological_indices)}
${academicIndicesSection}
- Top psychological signals: ${topPsychSignals.join(', ')}
${topAcademicSignals.length > 0 ? `- Top academic signals: ${topAcademicSignals.join(', ')}` : '- Top academic signals: Not available (insufficient data)'}

Return JSON with exactly: { cognitive_tendencies, academic_readiness, learning_patterns }

cognitive_tendencies: Describe patterns in problem-solving, stress resilience, learning adaptability, decision confidence (reference the indices provided)
${academicReadinessInstruction}
learning_patterns: Describe how the learning patterns typically manifest based on the indices

Use non-judgmental, descriptive language only. Never say "you are", "you should", or mention careers/jobs/roles.`;
  }

  private buildCareerBlocksPrompt(payload: UnifiedAIPayload): string {
    return `You are an AI Career Path Explanation Generator (EXPLANATORY ONLY).

CRITICAL: Career environments are ALREADY determined by backend simulation. Your role is ONLY to explain them.

Generate EXACTLY 3 career environment blocks for ${payload.branch} branch:
- Strongly Aligned (strong)
- Moderately Aligned (moderate)  
- Exploratory (exploratory)

Context:
- Branch: ${payload.branch}
- Year: ${payload.year}
- Career Environment Classification: ${payload.career_environment}
- Psychological indices: ${JSON.stringify(payload.psychological_indices)}
- Academic indices: ${JSON.stringify(payload.academic_indices)}

Each block must include:
- environment_description: Describe what this environment typically involves (NOT a job recommendation)
- typical_working_style: Describe typical working patterns
- learning_pressure_pace: Describe learning pressure and pace patterns
- uncertainty_level: Describe uncertainty characteristics

Return JSON: { strong: {...}, moderate: {...}, exploratory: {...} }

FORBIDDEN LANGUAGE:
❌ "you should", "you must", "recommended", "best", "ideal", "perfect fit"
❌ "guaranteed", "will succeed", "will fail"
❌ Ranking language ("top choice", "best option")
❌ Prediction language ("you will become")

ONLY USE:
✅ "This environment typically..."
✅ "People in this environment often..."
✅ "Common patterns include..."
✅ Descriptive, neutral language`;
  }

  private buildCareerPathsPrompt(payload: UnifiedAIPayload, careerBlocks: any): string {
    return `You are an AI Career Path Explanation Generator (EXPLANATORY ONLY).

CRITICAL: Career paths are ALREADY determined by backend simulation. Your role is ONLY to explain typical progression patterns.

Generate career paths (EXACTLY 3-4 stages each) for ${payload.branch} branch.

Context:
- Branch: ${payload.branch}
- Year: ${payload.year}
- Career Environment: ${payload.career_environment}
- Psychological indices: ${JSON.stringify(payload.psychological_indices)}
- Academic indices: ${JSON.stringify(payload.academic_indices)}

For EACH environment (strong, moderate, exploratory), create 3-4 stages with:
- typical_role_title: Industry-typical role title
- role_description: What this role typically involves (descriptive, not prescriptive)
- tool_stack: Explicit list (e.g., Git, Linux, Docker, SQL, Cloud platforms)
- cognitive_skills_used: Cognitive abilities commonly engaged (reference provided indices)
- academic_skills_strengthened: Academic skills typically strengthened
- soft_skills_developed: Soft skills commonly developed

Paths MUST DIFFER between strong/moderate/exploratory in:
- Tool stack (different technologies/complexity)
- Pace (faster/balanced/slower progression)
- Responsibility (clearer/balanced/emerging ownership)
- Uncertainty (lower/moderate/higher)
- Learning curve (steady/adaptive/steep)

Return JSON: { strong: [...], moderate: [...], exploratory: [...] }

FORBIDDEN LANGUAGE:
❌ "you will become", "you will get promoted", "guaranteed growth"
❌ "you should", "you must", "recommended", "best path"
❌ Prediction language ("will succeed", "will fail")
❌ Ranking language ("ideal", "perfect", "top choice")

ONLY USE:
✅ "People in this role typically..."
✅ "This stage usually involves..."
✅ "Common patterns include..."
✅ Descriptive, neutral language about typical progression`;
  }

  private buildSkillInsightsPrompt(payload: UnifiedAIPayload, careerPaths: any): string {
    const hasInsufficientAcademicData = payload.academic_data_status === 'insufficient_data';
    
    // Build academic indices section conditionally
    const academicIndicesSection = hasInsufficientAcademicData
      ? '- Academic indices: INSUFFICIENT DATA (use descriptive language only, avoid specific academic claims)'
      : `- Academic indices: ${JSON.stringify(payload.academic_indices || {})}`;

    const existingStrengthsInstruction = hasInsufficientAcademicData
      ? '- existing_strengths_support: Reference psychological indices only. Use descriptive language about cognitive patterns. DO NOT reference academic indices or make specific academic claims.'
      : '- existing_strengths_support: Which existing strengths typically support these paths (reference provided indices - both psychological and academic)';

    return `You are an AI Career Path Explanation Generator (EXPLANATORY ONLY).

CRITICAL: Skill insights explain patterns for paths ALREADY determined by backend. Your role is ONLY to describe typical skill evolution.

Generate skill evolution & friction narrative for ${payload.branch} branch.

Context:
- Branch: ${payload.branch}
- Year: ${payload.year}
- Career Environment: ${payload.career_environment}
- Psychological indices: ${JSON.stringify(payload.psychological_indices)}
${academicIndicesSection}

Explain (descriptive only):
- skills_commonly_built: What skills are commonly developed in these environments (NOT recommendations)
${existingStrengthsInstruction}
- potential_friction: Where friction may typically occur (descriptive, not predictive)
- learning_pressure_description: What learning pressure typically feels like (descriptive patterns)

Return JSON structure with these exact fields.

FORBIDDEN LANGUAGE:
❌ "you should", "you must", "recommended", "you need to"
❌ "best skill", "ideal skill", "must develop", "should learn"
❌ Recommendation or directive language

ONLY USE:
✅ "Skills commonly built include..."
✅ "These patterns typically support..."
✅ "Friction often occurs when..."
✅ Descriptive, neutral language about typical patterns`;
  }

  /**
   * Generate fallback paths (differentiated)
   */
  private generateStrongPath(payload: UnifiedAIPayload): any[] {
    return [
      {
        typical_role_title: 'Junior Software Engineer',
        role_description: 'People in this environment often experience structured onboarding with clear technical expectations.',
        tool_stack: ['Git', 'Linux', 'SQL', 'Docker', 'CI/CD'],
        cognitive_skills_used: ['problem_solving', 'analytical_thinking'],
        academic_skills_strengthened: ['conceptual_readiness', 'problem_solving_readiness'],
        soft_skills_developed: ['collaboration', 'communication'],
      },
      {
        typical_role_title: 'Software Engineer',
        role_description: 'This stage usually emphasizes independent problem-solving with moderate supervision.',
        tool_stack: ['Kubernetes', 'AWS', 'Microservices', 'Testing Frameworks'],
        cognitive_skills_used: ['decision_confidence', 'stress_resilience'],
        academic_skills_strengthened: ['practical_application', 'learning_stability'],
        soft_skills_developed: ['mentoring', 'technical leadership'],
      },
      {
        typical_role_title: 'Senior Software Engineer',
        role_description: 'People in this environment often experience architectural decision-making and cross-team collaboration.',
        tool_stack: ['System Design', 'Architecture Patterns', 'Performance Optimization'],
        cognitive_skills_used: ['learning_adaptability', 'pattern_recognition'],
        academic_skills_strengthened: ['conceptual_readiness', 'problem_solving_readiness'],
        soft_skills_developed: ['strategic thinking', 'stakeholder management'],
      },
    ];
  }

  private generateModeratePath(payload: UnifiedAIPayload): any[] {
    return [
      {
        typical_role_title: 'Associate Developer',
        role_description: 'People in this environment often experience flexible onboarding with varied technical expectations.',
        tool_stack: ['Git', 'Cloud Platforms', 'APIs', 'Agile Tools'],
        cognitive_skills_used: ['exploratory_thinking', 'adaptability'],
        academic_skills_strengthened: ['learning_stability', 'practical_application'],
        soft_skills_developed: ['adaptability', 'communication'],
      },
      {
        typical_role_title: 'Developer',
        role_description: 'This stage usually emphasizes collaborative problem-solving with evolving responsibilities.',
        tool_stack: ['Multiple Frameworks', 'DevOps Tools', 'API Integration'],
        cognitive_skills_used: ['stress_resilience', 'decision_confidence'],
        academic_skills_strengthened: ['problem_solving_readiness', 'conceptual_readiness'],
        soft_skills_developed: ['teamwork', 'flexibility'],
      },
      {
        typical_role_title: 'Tech Lead',
        role_description: 'People in this environment often experience varied decision-making and adaptive collaboration.',
        tool_stack: ['Architecture Tools', 'Multiple Cloud Providers', 'Integration Patterns'],
        cognitive_skills_used: ['learning_adaptability', 'creative_problem_solving'],
        academic_skills_strengthened: ['practical_application', 'learning_stability'],
        soft_skills_developed: ['leadership', 'negotiation'],
      },
    ];
  }

  private generateExploratoryPath(payload: UnifiedAIPayload): any[] {
    return [
      {
        typical_role_title: 'Junior Tech Explorer',
        role_description: 'People in this environment often experience experimental onboarding with emerging technical expectations.',
        tool_stack: ['Emerging Technologies', 'Prototyping Tools', 'Rapid Development'],
        cognitive_skills_used: ['exploratory_thinking', 'creative_problem_solving'],
        academic_skills_strengthened: ['learning_stability', 'practical_application'],
        soft_skills_developed: ['experimentation', 'resilience'],
      },
      {
        typical_role_title: 'Tech Innovator',
        role_description: 'This stage usually emphasizes experimental problem-solving with high uncertainty.',
        tool_stack: ['Cutting-edge Tools', 'Experimental Frameworks', 'Rapid Prototyping'],
        cognitive_skills_used: ['stress_resilience', 'learning_adaptability'],
        academic_skills_strengthened: ['conceptual_readiness', 'problem_solving_readiness'],
        soft_skills_developed: ['innovation', 'risk-taking'],
      },
      {
        typical_role_title: 'Tech Pioneer',
        role_description: 'People in this environment often experience pioneering work with high uncertainty and rapid change.',
        tool_stack: ['Next-gen Technologies', 'Research Tools', 'Innovation Platforms'],
        cognitive_skills_used: ['exploratory_thinking', 'pattern_recognition'],
        academic_skills_strengthened: ['practical_application', 'learning_stability'],
        soft_skills_developed: ['vision', 'persistence'],
      },
    ];
  }
}


