/**
 * Year-Wise Output Generator
 * 
 * Formats career path output based on academic year (1-4).
 * Each year has distinct output structure following the year-wise strategy.
 */

import { AffinityOutput } from '../affinity/types';
import { ExplanationOutput } from '../explanation/types';
import { CareerTranslationOutput, CareerPathStage } from '../explanation/careerTranslationTypes';
import { getBranchTaxonomy, BranchTaxonomy } from './branchTaxonomies';
import {
  YearWiseOutput,
  Year1ExplorationOutput,
  Year2SkillBuildingOutput,
  Year3InternshipOutput,
  Year4CareerCommitmentOutput,
} from './yearWiseOutputTypes';

export interface YearWiseOutputGeneratorParams {
  year: number; // 1-4
  branch: string;
  selectedAffinityOutput: AffinityOutput; // Strong alignment affinity output
  careerTranslationOutput?: CareerTranslationOutput; // Optional: career translation output with career paths
  explanationOutput?: ExplanationOutput; // Optional: explanation output
}

/**
 * Year-Wise Output Generator
 */
export class YearWiseOutputGenerator {
  /**
   * Generate year-specific output
   */
  generate(params: YearWiseOutputGeneratorParams): YearWiseOutput {
    const { year, branch, selectedAffinityOutput, careerTranslationOutput, explanationOutput } = params;

    // Validate year
    if (year < 1 || year > 4) {
      throw new Error(`Invalid year: ${year} (must be 1-4)`);
    }

    // Get branch taxonomy
    const taxonomy = getBranchTaxonomy(branch);
    if (!taxonomy) {
      throw new Error(`No taxonomy found for branch: ${branch}`);
    }

    // Route to year-specific generator
    switch (year) {
      case 1:
        return this.generateYear1Output(params, taxonomy);
      case 2:
        return this.generateYear2Output(params, taxonomy);
      case 3:
        return this.generateYear3Output(params, taxonomy);
      case 4:
        return this.generateYear4Output(params, taxonomy);
      default:
        throw new Error(`Invalid year: ${year}`);
    }
  }

  /**
   * Generate Year 1: Exploration Mode Output
   */
  private generateYear1Output(
    params: YearWiseOutputGeneratorParams,
    taxonomy: BranchTaxonomy
  ): Year1ExplorationOutput {
    const { careerTranslationOutput } = params;

    // Get career path stages from strong alignment (if available)
    const strongCareerPathStages = careerTranslationOutput?.career_paths?.strong || [];
    
    // Select domain from taxonomy (first domain as default, could be enhanced with mapping logic)
    const selectedDomain = taxonomy.year1_domains[0] || {
      domain_id: 'default',
      domain_name: 'Technology Systems',
      domain_description: 'Technology and engineering systems',
      corporate_roles: [],
      subjects: [],
    };

    // Extract role information from career path stages (limit to 4-6 roles)
    const corporateRoles = this.extractRolesFromStages(strongCareerPathStages, selectedDomain.corporate_roles);

    // Extract subjects from taxonomy and career path stages
    const subjectsToExplore = this.extractSubjects(strongCareerPathStages, selectedDomain.subjects);

    return {
      mode: 'exploration',
      domain_track: {
        domain_name: selectedDomain.domain_name,
        domain_description: selectedDomain.domain_description,
        corporate_roles: corporateRoles.slice(0, 6), // Ensure max 6 roles
        subjects_to_explore: subjectsToExplore,
      },
      tone: 'exploratory',
    };
  }

  /**
   * Generate Year 2: Skill-Building Mode Output
   */
  private generateYear2Output(
    params: YearWiseOutputGeneratorParams,
    taxonomy: BranchTaxonomy
  ): Year2SkillBuildingOutput {
    const { careerTranslationOutput } = params;

    // Get career path stages from strong alignment (if available)
    const strongCareerPathStages = careerTranslationOutput?.career_paths?.strong || [];

    // Select project types from taxonomy (3-5 projects)
    const selectedProjectTypes = taxonomy.year2_project_types.slice(0, 5);

    // Extract direction name from first career stage or taxonomy
    const directionName = this.extractDirectionName(strongCareerPathStages, taxonomy);

    // Build project suggestions
    const projectSuggestions = selectedProjectTypes.map(projectType => ({
      project_type: projectType.project_type,
      project_description: projectType.project_description,
      aligned_with: {
        academic_performance: this.extractAcademicSubjects(strongCareerPathStages),
        cognitive_strengths: this.extractCognitiveSkills(strongCareerPathStages),
        branch_fundamentals: taxonomy.year1_domains.flatMap(d => d.subjects).slice(0, 5),
      },
    }));

    // Extract tools from project types
    const toolsToPractice = Array.from(
      new Set(selectedProjectTypes.flatMap(pt => pt.tools))
    ).slice(0, 10); // Limit to 10 tools

    return {
      mode: 'skill_building',
      skill_direction: {
        direction_name: directionName,
        direction_description: `Skill development direction focusing on ${directionName.toLowerCase()}`,
        project_suggestions: projectSuggestions.slice(0, 5), // Ensure max 5 projects
        tools_to_practice: toolsToPractice,
      },
      tone: 'encouraging',
    };
  }

  /**
   * Generate Year 3: Pre-Professional Mode Output
   */
  private generateYear3Output(
    params: YearWiseOutputGeneratorParams,
    taxonomy: BranchTaxonomy
  ): Year3InternshipOutput {
    const { careerTranslationOutput } = params;

    // Get career path stages from strong alignment (if available)
    const strongCareerPathStages = careerTranslationOutput?.career_paths?.strong || [];

    // Select internship category from taxonomy
    const internshipCategory = taxonomy.year3_internship_categories[0] || {
      category_id: 'default',
      internship_role_category: 'Engineering Internship',
      company_type_context: 'Technology companies',
      skill_areas: [],
    };

    // Find internship stage (stage 0, typically first stage)
    const internshipStage = strongCareerPathStages[0] || null;

    // Build skill readiness checklist from career path stages
    const skillReadinessChecklist = this.buildSkillReadinessChecklist(
      strongCareerPathStages,
      internshipCategory.skill_areas
    );

    // Determine preparation focus
    const preparationFocus = internshipStage
      ? `Prepares you for ${internshipStage.typical_role_title} roles, focusing on ${internshipStage.role_description}`
      : `Prepares you for professional roles in ${internshipCategory.internship_role_category}`;

    return {
      mode: 'pre_professional',
      internship_direction: {
        internship_role_category: internshipCategory.internship_role_category,
        company_type_context: internshipCategory.company_type_context,
        skill_readiness_checklist: skillReadinessChecklist,
        preparation_focus: preparationFocus,
      },
      tone: 'reassuring',
    };
  }

  /**
   * Generate Year 4: Career Commitment Mode Output
   */
  private generateYear4Output(
    params: YearWiseOutputGeneratorParams,
    taxonomy: BranchTaxonomy
  ): Year4CareerCommitmentOutput {
    const { careerTranslationOutput } = params;

    // Get career path stages from strong alignment (if available)
    const strongCareerPathStages = careerTranslationOutput?.career_paths?.strong || [];

    // Select role path from taxonomy
    const rolePath = taxonomy.year4_role_paths[0] || {
      path_id: 'default',
      final_role_path: 'Engineering Career Path',
      typical_stages: [],
    };

    // Build promotion ladder from career path stages
    const promotionLadder = this.buildPromotionLadder(strongCareerPathStages);

    // Extract work-life context from career block (if available)
    const workLifeContext = careerTranslationOutput?.career_blocks?.strong?.typical_working_style || 
      'Stable career path with structured progression and professional growth opportunities';

    // Extract next 12-month focus from early career stages
    const next12MonthFocus = this.extractNext12MonthFocus(strongCareerPathStages);

    return {
      mode: 'career_commitment',
      career_path: {
        final_role_path: rolePath.final_role_path,
        promotion_ladder: promotionLadder,
        work_life_context: workLifeContext,
        next_12_month_focus: next12MonthFocus,
      },
      tone: 'confident',
    };
  }

  /**
   * Extract roles from career path stages
   */
  private extractRolesFromStages(
    stages: CareerPathStage[],
    fallbackRoles: string[]
  ): Array<{ role_title: string; role_description: string; general_skills: string[] }> {
    if (stages.length === 0 && fallbackRoles.length === 0) {
      return [];
    }

    // Use stages if available, otherwise use fallback roles
    if (stages.length > 0) {
      return stages.slice(0, 6).map(stage => ({
        role_title: stage.typical_role_title,
        role_description: stage.role_description,
        general_skills: [
          ...stage.cognitive_skills_used,
          ...stage.academic_skills_strengthened,
          ...stage.soft_skills_developed,
        ].slice(0, 5),
      }));
    }

    // Fallback to taxonomy roles
    return fallbackRoles.slice(0, 6).map(roleTitle => ({
      role_title: roleTitle,
      role_description: `Professional role in ${roleTitle.toLowerCase()}`,
      general_skills: ['Problem Solving', 'Communication', 'Technical Skills'],
    }));
  }

  /**
   * Extract subjects from stages and taxonomy
   */
  private extractSubjects(stages: CareerPathStage[], fallbackSubjects: string[]): string[] {
    const subjectsFromStages = stages.flatMap(stage => stage.academic_skills_strengthened);
    const allSubjects = Array.from(new Set([...subjectsFromStages, ...fallbackSubjects]));
    return allSubjects.slice(0, 8); // Limit to 8 subjects
  }

  /**
   * Extract direction name from stages or taxonomy
   */
  private extractDirectionName(stages: CareerPathStage[], taxonomy: BranchTaxonomy): string {
    if (stages.length > 0 && stages[0].typical_role_title) {
      // Extract direction from role title (e.g., "Backend Engineer" -> "Backend Systems")
      const roleTitle = stages[0].typical_role_title;
      if (roleTitle.includes('Backend')) return 'Backend Systems';
      if (roleTitle.includes('Frontend')) return 'Frontend Development';
      if (roleTitle.includes('Data')) return 'Data Analytics';
      if (roleTitle.includes('Full-Stack')) return 'Full-Stack Development';
    }

    // Fallback to first domain name from taxonomy
    if (taxonomy.year1_domains.length > 0) {
      return taxonomy.year1_domains[0].domain_name;
    }

    return 'Technology Systems';
  }

  /**
   * Extract academic subjects from stages
   */
  private extractAcademicSubjects(stages: CareerPathStage[]): string[] {
    const subjects = stages.flatMap(stage => stage.academic_skills_strengthened || []);
    return Array.from(new Set(subjects)).slice(0, 5);
  }

  /**
   * Extract cognitive skills from stages
   */
  private extractCognitiveSkills(stages: CareerPathStage[]): string[] {
    const skills = stages.flatMap(stage => stage.cognitive_skills_used || []);
    return Array.from(new Set(skills)).slice(0, 5);
  }

  /**
   * Build skill readiness checklist
   */
  private buildSkillReadinessChecklist(
    stages: CareerPathStage[],
    skillAreas: string[]
  ): Array<{ skill_area: string; readiness_level: 'developing' | 'ready' | 'strong' }> {
    const checklist: Array<{ skill_area: string; readiness_level: 'developing' | 'ready' | 'strong' }> = [];

    // Use skill areas from taxonomy if available
    if (skillAreas.length > 0) {
      // First skill area is 'ready', others are 'developing'
      skillAreas.forEach((area, index) => {
        checklist.push({
          skill_area: area,
          readiness_level: index === 0 ? 'ready' : 'developing',
        });
      });
    } else if (stages.length > 0) {
      // Extract from first stage (internship stage)
      const firstStage = stages[0];
      const allSkills = [
        ...(firstStage.tool_stack || []),
        ...firstStage.cognitive_skills_used,
      ];

      allSkills.slice(0, 5).forEach((skill, index) => {
        checklist.push({
          skill_area: skill,
          readiness_level: index === 0 ? 'ready' : 'developing',
        });
      });
    }

    return checklist.slice(0, 6); // Limit to 6 skills
  }

  /**
   * Build promotion ladder from career path stages
   */
  private buildPromotionLadder(
    stages: CareerPathStage[]
  ): Array<{ stage: number; role_title: string; typical_timeline: string }> {
    if (stages.length === 0) {
      return [];
    }

    const timelineRanges = [
      [0, 2],   // Stage 0-1: Years 0-2
      [2, 4],   // Stage 2: Years 2-4
      [4, 7],   // Stage 3: Years 4-7
      [7, 10],  // Stage 4+: Years 7-10
    ];

      return stages.map((stage, index) => ({
        stage: index,
        role_title: stage.typical_role_title,
        typical_timeline: index < timelineRanges.length
          ? `Years ${timelineRanges[index][0]}-${timelineRanges[index][1]}`
          : `Years ${7 + index * 3}+`,
      }));
  }

  /**
   * Extract next 12-month focus from early career stages
   */
  private extractNext12MonthFocus(stages: CareerPathStage[]): string[] {
    if (stages.length === 0) {
      return ['Develop core technical skills', 'Build project portfolio', 'Prepare for interviews'];
    }

    // Extract from first 1-2 stages (early career)
    const earlyStages = stages.slice(0, 2);
    const focusItems: string[] = [];

    // Extract skills to develop
    earlyStages.forEach(stage => {
      if (stage.tool_stack && stage.tool_stack.length > 0) {
        focusItems.push(`Master ${stage.tool_stack[0]}`);
      }
      if (stage.cognitive_skills_used && stage.cognitive_skills_used.length > 0) {
        focusItems.push(`Develop ${stage.cognitive_skills_used[0]} skills`);
      }
    });

    // Add generic focus items if not enough
    if (focusItems.length < 3) {
      focusItems.push('Build practical experience', 'Strengthen problem-solving abilities');
    }

    return focusItems.slice(0, 5); // Limit to 5 items
  }
}

/**
 * Generate year-wise output (convenience function)
 */
export function generateYearWiseOutput(params: YearWiseOutputGeneratorParams): YearWiseOutput {
  const generator = new YearWiseOutputGenerator();
  return generator.generate(params);
}

