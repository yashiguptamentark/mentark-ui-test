/**
 * Year-Wise Path Formatter
 * 
 * Formats selected paths into year-specific output structures
 * compatible with existing CareerPath interface.
 */

import { CareerPath, CareerStage, Alignment, Year, BranchCode } from './types';
import { getPathDefinition, DomainDefinition, ProjectTypeDefinition, InternshipCategoryDefinition, JobPathDefinition } from './branchPathRegistry';

/**
 * Build Year 1 domain exploration path
 */
export function buildYear1Path(
  branch: BranchCode,
  pathId: string,
  academic_signals: Record<string, number>,
  cognitive_signals: Record<string, number>
): CareerPath {
  const domain = getPathDefinition(branch, 1, pathId) as DomainDefinition;
  
  // Build neutral explanation based on signals
  const matchingCognitive = domain.strong_alignment_cognitive_signals
    .filter(sig => cognitive_signals[sig] !== undefined && cognitive_signals[sig] > 0.5);
  const matchingAcademic = domain.strong_alignment_academic_signals
    .filter(sig => academic_signals[sig] !== undefined && academic_signals[sig] > 0.5);
  
  let whyThisPath = `This domain involves areas where `;
  if (matchingCognitive.length > 0) {
    whyThisPath += `your cognitive patterns in ${matchingCognitive.join(', ')} `;
  } else {
    whyThisPath += `your cognitive patterns `;
  }
  if (matchingAcademic.length > 0) {
    whyThisPath += `and academic readiness in ${matchingAcademic.join(', ')} `;
  }
  whyThisPath += `align with typical learning patterns in this field.`;
  
  // Convert domain to career stages (informational only, not actual jobs)
  const career_stages: CareerStage[] = domain.corporate_roles_examples.slice(0, 4).map((role, idx) => ({
    stage: idx,
    role_title: role,
    role_description: `This role typically exists in the ${domain.domain_name} domain. These are examples to show the breadth of opportunities.`,
    tools_used: [],
    technical_skills_developed: [],
    cognitive_skills_used: matchingCognitive,
    soft_skills_used: ['Communication', 'Learning', 'Curiosity'],
  }));
  
  return {
    path_name: `${domain.domain_name} Exploration`,
    why_this_path_aligns: whyThisPath,
    career_stages,
    learning_curve_summary: `Exploring ${domain.domain_name} involves understanding foundational concepts and observing how they apply in corporate environments. This is an exploration phase, not a commitment.`,
    potential_friction_points: [],
  };
}

/**
 * Build Year 2 project suggestion path
 */
export function buildYear2Path(
  branch: BranchCode,
  pathId: string,
  academic_signals: Record<string, number>,
  cognitive_signals: Record<string, number>,
  alignment: Alignment
): CareerPath {
  const project = getPathDefinition(branch, 2, pathId) as ProjectTypeDefinition;
  
  // Determine aligned skills based on alignment
  let alignedAcademic: string[] = [];
  let whyThisPath: string;
  
  if (alignment === 'strong') {
    alignedAcademic = project.strong_alignment_academic_signals.filter(
      sig => academic_signals[sig] !== undefined && academic_signals[sig] > 0.5
    );
    whyThisPath = `This project type aligns with your strengths in ${alignedAcademic.join(', ') || 'academic readiness'}.`;
  } else if (alignment === 'moderate') {
    alignedAcademic = project.moderate_alignment_improves_weak_academic;
    whyThisPath = `This project type helps develop skills in areas that may benefit from additional practice.`;
  } else {
    whyThisPath = `This project type offers broad exposure suitable for exploring different areas.`;
  }
  
  // Convert project to career stages (project-focused, not job-focused)
  const career_stages: CareerStage[] = [{
    stage: 0,
    role_title: project.project_category,
    role_description: project.project_description,
    tools_used: project.tools_technologies,
    technical_skills_developed: alignedAcademic,
    cognitive_skills_used: ['problem_solving', 'analytical_thinking'],
    soft_skills_used: ['Project Management', 'Learning', 'Persistence'],
  }];
  
  return {
    path_name: project.project_category,
    why_this_path_aligns: whyThisPath,
    career_stages,
    learning_curve_summary: `Building ${project.project_category.toLowerCase()} projects helps convert interests into practical capabilities through hands-on implementation.`,
    potential_friction_points: [],
  };
}

/**
 * Build Year 3 internship path
 */
export function buildYear3Path(
  branch: BranchCode,
  pathId: string,
  academic_signals: Record<string, number>,
  cognitive_signals: Record<string, number>,
  alignment: Alignment
): CareerPath {
  const internship = getPathDefinition(branch, 3, pathId) as InternshipCategoryDefinition;
  
  // Build skill readiness checklist
  const skillReadiness = internship.skill_areas.map((skill, idx) => {
    // Determine readiness based on signals (simplified logic)
    let readiness: 'developing' | 'ready' | 'strong' = 'developing';
    // If skill matches strong academic/cognitive signal → 'ready' or 'strong'
    // For now, use simple heuristic: first skill is 'ready', others are 'developing'
    if (idx === 0) readiness = 'ready';
    return { skill_area: skill, readiness_level: readiness };
  });
  
  // Build why_this_internship explanation
  let whyThisPath: string;
  if (alignment === 'strong') {
    whyThisPath = `This internship aligns with your cognitive patterns and academic readiness.`;
  } else if (alignment === 'moderate') {
    whyThisPath = `This internship offers opportunities to develop skills in areas that may require additional focus.`;
  } else {
    whyThisPath = `This internship provides broad exposure to professional work environments.`;
  }
  
  // Build career stages: Internship (stage 0) + 2-3 future role previews
  const career_stages: CareerStage[] = [
    {
      stage: 0,
      role_title: internship.role_category,
      role_description: internship.role_description,
      tools_used: [],
      technical_skills_developed: internship.skill_areas,
      cognitive_skills_used: internship.strong_alignment_cognitive_signals,
      soft_skills_used: ['Professional Communication', 'Learning', 'Adaptability'],
    },
    // Add 2-3 generic future role previews (NOT promotion ladder)
    ...internship.prepares_for_role_titles.slice(0, 2).map((roleTitle, idx) => ({
      stage: idx + 1,
      role_title: roleTitle,
      role_description: `Entry-level role typically following internship experience. This internship prepares you for such roles.`,
      tools_used: [],
      technical_skills_developed: [],
      cognitive_skills_used: [],
      soft_skills_used: [],
    })),
  ];
  
  return {
    path_name: internship.role_category,
    why_this_path_aligns: whyThisPath,
    career_stages,
    learning_curve_summary: `This internship prepares you for ${internship.prepares_for_role_titles.join(' or ')} roles by providing practical experience and industry context.`,
    potential_friction_points: skillReadiness
      .filter(s => s.readiness_level === 'developing')
      .map(s => `Focus on developing ${s.skill_area}`),
  };
}

/**
 * Build Year 4 job path
 */
export function buildYear4Path(
  branch: BranchCode,
  pathId: string,
  academic_signals: Record<string, number>,
  cognitive_signals: Record<string, number>,
  alignment: Alignment
): CareerPath {
  const jobPath = getPathDefinition(branch, 4, pathId) as JobPathDefinition;
  
  // Build why_this_path explanation
  let whyThisPath: string;
  if (alignment === 'strong') {
    whyThisPath = `This career path aligns with your cognitive patterns, academic readiness, and offers stable corporate opportunities.`;
  } else if (alignment === 'moderate') {
    whyThisPath = `This career path offers good cognitive fit with opportunities to develop skills in adjacent areas.`;
  } else {
    whyThisPath = `This career path provides a stable, generalist route with broad opportunities.`;
  }
  
  // Convert promotion ladder to career stages
  const career_stages: CareerStage[] = jobPath.promotion_ladder.map((stage, idx) => ({
    stage: stage.stage,
    role_title: stage.role_title,
    role_description: stage.role_description,
    tools_used: stage.tools_technologies,
    technical_skills_developed: stage.skills_required,
    cognitive_skills_used: jobPath.strong_alignment_cognitive_signals,
    soft_skills_used: ['Professional Communication', 'Leadership', 'Strategic Thinking'],
  }));
  
  return {
    path_name: jobPath.career_path_name,
    why_this_path_aligns: whyThisPath,
    career_stages,
    learning_curve_summary: jobPath.work_life_context,
    potential_friction_points: jobPath.next_12_month_focus.map(focus => `Focus on: ${focus}`),
  };
}

/**
 * Get tone for year
 */
export function getToneForYear(year: Year): 'exploratory' | 'growth' | 'preparatory' | 'confident' {
  switch (year) {
    case 1: return 'exploratory';
    case 2: return 'growth';
    case 3: return 'preparatory';
    case 4: return 'confident';
    default: return 'exploratory';
  }
}


