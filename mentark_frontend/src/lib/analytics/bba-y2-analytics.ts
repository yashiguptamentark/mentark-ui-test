/**
 * BBA YEAR-2 ANALYTICS ENGINE
 * 
 * Computes Year-2 trajectory formation analytics for BBA students.
 * Focus: Career path clarity, job readiness, skill gaps, action planning.
 * All logic is deterministic - no AI, no inference, no interpretation.
 */

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface BBAY2Signals {
  academic_execution_consistency: number;
  academic_directional_clarity: number;
  academic_opportunity_awareness: number;
  academic_confidence_stability: number;
  academic_risk_appetite: number;
  academic_constraint_sensitivity: number;
  academic_motivation_source: number;
  academic_analytical_operational_fit: number;
}

export interface BBAY2Indices {
  execution_consistency: number;
  directional_clarity: number;
  opportunity_awareness: number;
  confidence_stability: number;
  risk_appetite: number;
  constraint_sensitivity: number;
  motivation_source: number;
  analytical_operational_fit: number;
}

export type CareerIntention = 
  | 'internship'
  | 'mba'
  | 'job'
  | 'pg'
  | 'entrepreneurship'
  | 'government'
  | 'exploring'
  | 'unsure';

export type SkillType =
  | 'excel_data'
  | 'presentation'
  | 'digital_marketing'
  | 'financial_modeling'
  | 'programming'
  | 'design'
  | 'content_writing'
  | 'project_management'
  | 'networking'
  | 'research_analysis'
  | 'leadership'
  | 'none';

export interface CareerPathRequirements {
  internship: SkillType[];
  mba: SkillType[];
  job: SkillType[];
  pg: SkillType[];
  entrepreneurship: SkillType[];
  government: SkillType[];
}

export interface SkillGap {
  skill: SkillType;
  skill_name: string;
  priority: 'high' | 'medium' | 'low';
  reason: string;
  career_paths: CareerIntention[];
}

export interface JobReadiness {
  overall_score: number; // 0-100
  band: 'ready' | 'almost_ready' | 'needs_work' | 'early_stage';
  resume_readiness: number; // 0-100
  interview_readiness: number; // 0-100
  networking_readiness: number; // 0-100
  portfolio_readiness: number; // 0-100
  gaps: string[];
}

export type AlignmentLevel = 'strong' | 'moderate' | 'exploratory';

export interface BBAY2CareerPathResult {
  path_id: CareerIntention;
  fit_score: number;
  alignment: AlignmentLevel;
  blocked: boolean;
  why_fit: string[];
  what_demands: string[];
  what_to_watch: string[];
}

export interface BBAY2Analytics {
  indices: BBAY2Indices;
  career_intentions: CareerIntention[];
  current_skills: SkillType[];
  career_path_clarity: {
    score: number; // 0-100
    band: 'clear' | 'forming' | 'scattered' | 'unclear';
    primary_path?: CareerIntention;
    alignment_score: number; // How aligned actions are with intentions
  };
  career_paths: BBAY2CareerPathResult[];
  job_readiness: JobReadiness;
  skill_gaps: SkillGap[];
  positioning_momentum: 'compounding' | 'neutral' | 'drifting';
  exposure_gap: 'ahead' | 'on_track' | 'lagging';
  initiative_pattern: 'self_driven' | 'mixed' | 'passive';
  skill_direction_health: 'focused' | 'broad' | 'scattered';
  future_optionality: 'expanding' | 'stable' | 'shrinking';
  primary_insight: string;
  focus_areas: Array<{
    area: string;
    priority: 'high' | 'medium' | 'low';
    reason: string;
  }>;
  action_timeline: Array<{
    timeframe: 'immediate' | '1_month' | '3_months' | '6_months';
    actions: string[];
    priority: 'high' | 'medium' | 'low';
  }>;
}

// =====================================================
// CORE ANALYTICS FUNCTIONS
// =====================================================

/**
 * Normalize signals to 0-1 scale
 */
function normalizeSignal(rawScore: number, min: number = -10, max: number = 10): number {
  const normalized = (rawScore - min) / (max - min);
  return Math.max(0, Math.min(1, normalized));
}

/**
 * Compute Year-2 indices from signals
 * Year-2 weights: Execution Consistency (4), Directional Clarity (3), Confidence Stability (3),
 * Risk Appetite (3), Motivation Source (3), Analytical vs Operational (2),
 * Opportunity Awareness (3), Constraint Sensitivity (1)
 */
export function computeBBAY2Indices(signals: BBAY2Signals): BBAY2Indices {
  return {
    execution_consistency: normalizeSignal(signals.academic_execution_consistency),
    directional_clarity: normalizeSignal(signals.academic_directional_clarity),
    opportunity_awareness: normalizeSignal(signals.academic_opportunity_awareness),
    confidence_stability: normalizeSignal(signals.academic_confidence_stability),
    risk_appetite: normalizeSignal(signals.academic_risk_appetite),
    constraint_sensitivity: normalizeSignal(signals.academic_constraint_sensitivity),
    motivation_source: normalizeSignal(signals.academic_motivation_source),
    analytical_operational_fit: normalizeSignal(signals.academic_analytical_operational_fit),
  };
}

/**
 * Extract career intentions from multi-select response (Q7)
 */
export function extractCareerIntentions(response: string | string[]): CareerIntention[] {
  if (!response) return [];
  
  const responses = Array.isArray(response) ? response : [response];
  const intentions: CareerIntention[] = [];
  
  responses.forEach((r) => {
    if (r.includes('BBA_Y2_Q7_A')) intentions.push('internship');
    if (r.includes('BBA_Y2_Q7_B')) intentions.push('mba');
    if (r.includes('BBA_Y2_Q7_C')) intentions.push('job');
    if (r.includes('BBA_Y2_Q7_D')) intentions.push('pg');
    if (r.includes('BBA_Y2_Q7_E')) intentions.push('entrepreneurship');
    if (r.includes('BBA_Y2_Q7_F')) intentions.push('government');
    if (r.includes('BBA_Y2_Q7_G')) intentions.push('exploring');
    if (r.includes('BBA_Y2_Q7_H')) intentions.push('unsure');
  });
  
  return intentions.length > 0 ? intentions : ['exploring'];
}

/**
 * Extract current skills from multi-select response (Q32)
 */
export function extractCurrentSkills(response: string | string[]): SkillType[] {
  if (!response) return [];
  
  const responses = Array.isArray(response) ? response : [response];
  const skills: SkillType[] = [];
  
  const skillMap: Record<string, SkillType> = {
    'BBA_Y2_Q32_A': 'excel_data',
    'BBA_Y2_Q32_B': 'presentation',
    'BBA_Y2_Q32_C': 'digital_marketing',
    'BBA_Y2_Q32_D': 'financial_modeling',
    'BBA_Y2_Q32_E': 'programming',
    'BBA_Y2_Q32_F': 'design',
    'BBA_Y2_Q32_G': 'content_writing',
    'BBA_Y2_Q32_H': 'project_management',
    'BBA_Y2_Q32_I': 'networking',
    'BBA_Y2_Q32_J': 'research_analysis',
    'BBA_Y2_Q32_K': 'leadership',
    'BBA_Y2_Q32_L': 'none',
  };
  
  responses.forEach((r) => {
    const skill = skillMap[r];
    if (skill && skill !== 'none') {
      skills.push(skill);
    }
  });
  
  return skills;
}

/**
 * Career path skill requirements
 */
const CAREER_PATH_REQUIREMENTS: CareerPathRequirements = {
  internship: ['excel_data', 'presentation', 'research_analysis'],
  mba: ['excel_data', 'presentation', 'research_analysis', 'financial_modeling'],
  job: ['excel_data', 'presentation', 'networking', 'project_management'],
  pg: ['research_analysis', 'excel_data', 'research_analysis'],
  entrepreneurship: ['networking', 'digital_marketing', 'content_writing', 'project_management'],
  government: ['research_analysis', 'presentation', 'content_writing'],
};

/**
 * Get blocker signals for each career intention
 */
function getIntentionBlockers(intention: CareerIntention): (keyof BBAY2Indices)[] {
  const blockers: Record<CareerIntention, (keyof BBAY2Indices)[]> = {
    internship: ['execution_consistency'], // Low execution blocks internship readiness
    mba: ['execution_consistency', 'directional_clarity'], // Low execution and clarity block MBA prep
    job: ['execution_consistency', 'confidence_stability'], // Low execution and confidence block job readiness
    pg: ['execution_consistency', 'analytical_operational_fit'], // Low execution and analytical fit block PG
    entrepreneurship: ['risk_appetite', 'execution_consistency'], // Low risk appetite and execution block entrepreneurship
    government: ['execution_consistency'], // Low execution blocks government exam prep
    exploring: [], // No blockers for exploring
    unsure: [], // No blockers for unsure
  };
  
  return blockers[intention] || [];
}

/**
 * Check if an intention is blocked based on indices
 */
function isIntentionBlocked(
  intention: CareerIntention,
  indices: BBAY2Indices
): boolean {
  if (intention === 'exploring' || intention === 'unsure') return false;
  
  const blockers = getIntentionBlockers(intention);
  
  for (const blocker of blockers) {
    const value = indices[blocker];
    // Block if value is very low (< 0.3)
    if (value < 0.3) {
      return true;
    }
  }
  
  return false;
}

/**
 * Get why_fit reasons for an intention
 */
function getWhyFit(
  intention: CareerIntention,
  indices: BBAY2Indices,
  skills: SkillType[]
): string[] {
  const reasons: string[] = [];
  
  if (intention === 'exploring' || intention === 'unsure') {
    return ['Your profile shows exploratory fit. Continue exploring to build clarity.'];
  }
  
  switch (intention) {
    case 'internship':
      if (indices.execution_consistency >= 0.6) reasons.push('Strong execution consistency supports internship readiness');
      if (indices.opportunity_awareness >= 0.6) reasons.push('Opportunity awareness helps in finding and securing internships');
      if (skills.includes('excel_data') || skills.includes('presentation')) reasons.push('Relevant skills align with internship requirements');
      break;
    case 'mba':
      if (indices.execution_consistency >= 0.6) reasons.push('Execution consistency supports MBA preparation');
      if (indices.directional_clarity >= 0.6) reasons.push('Directional clarity aligns with MBA goal-setting');
      if (skills.includes('excel_data') || skills.includes('financial_modeling')) reasons.push('Business skills align with MBA requirements');
      break;
    case 'job':
      if (indices.execution_consistency >= 0.6) reasons.push('Execution consistency supports job readiness');
      if (indices.confidence_stability >= 0.6) reasons.push('Confidence stability helps in job applications and interviews');
      if (skills.includes('presentation') || skills.includes('networking')) reasons.push('Communication and networking skills align with job requirements');
      break;
    case 'pg':
      if (indices.execution_consistency >= 0.6) reasons.push('Execution consistency supports postgraduate preparation');
      if (indices.analytical_operational_fit >= 0.6) reasons.push('Analytical fit aligns with postgraduate academic work');
      if (skills.includes('research_analysis')) reasons.push('Research skills align with postgraduate requirements');
      break;
    case 'entrepreneurship':
      if (indices.risk_appetite >= 0.6) reasons.push('Risk appetite aligns with entrepreneurial ventures');
      if (indices.execution_consistency >= 0.6) reasons.push('Execution consistency supports business building');
      if (skills.includes('networking') || skills.includes('digital_marketing')) reasons.push('Business skills align with entrepreneurship');
      break;
    case 'government':
      if (indices.execution_consistency >= 0.6) reasons.push('Execution consistency supports government exam preparation');
      if (skills.includes('research_analysis') || skills.includes('presentation')) reasons.push('Relevant skills align with government roles');
      break;
  }
  
  return reasons.length > 0 ? reasons : ['Your profile shows exploratory fit with this path. Continue building skills and clarity.'];
}

/**
 * Get what_to_watch warnings for an intention
 */
function getWhatToWatch(
  intention: CareerIntention,
  indices: BBAY2Indices,
  skills: SkillType[]
): string[] {
  const warnings: string[] = [];
  
  if (intention === 'exploring' || intention === 'unsure') {
    return [];
  }
  
  switch (intention) {
    case 'internship':
      if (indices.execution_consistency < 0.4) warnings.push('Internships require consistent execution and follow-through');
      if (!skills.includes('excel_data') && !skills.includes('presentation')) warnings.push('Basic business skills (Excel, presentation) are typically expected');
      break;
    case 'mba':
      if (indices.execution_consistency < 0.4) warnings.push('MBA preparation requires consistent study and preparation');
      if (indices.directional_clarity < 0.4) warnings.push('MBA benefits from clear career goals and direction');
      if (!skills.includes('excel_data') && !skills.includes('financial_modeling')) warnings.push('Business and analytical skills are important for MBA');
      break;
    case 'job':
      if (indices.execution_consistency < 0.4) warnings.push('Job applications require consistent effort and follow-through');
      if (indices.confidence_stability < 0.4) warnings.push('Job interviews require confidence and stability');
      if (!skills.includes('presentation') && !skills.includes('networking')) warnings.push('Communication and networking skills are essential for job search');
      break;
    case 'pg':
      if (indices.execution_consistency < 0.4) warnings.push('Postgraduate preparation requires consistent study');
      if (indices.analytical_operational_fit < 0.4) warnings.push('Postgraduate work requires strong analytical thinking');
      if (!skills.includes('research_analysis')) warnings.push('Research skills are essential for postgraduate work');
      break;
    case 'entrepreneurship':
      if (indices.risk_appetite < 0.4) warnings.push('Entrepreneurship involves significant financial and career risk');
      if (indices.execution_consistency < 0.4) warnings.push('Entrepreneurship requires consistent execution and follow-through');
      break;
    case 'government':
      if (indices.execution_consistency < 0.4) warnings.push('Government exam preparation requires consistent study and discipline');
      break;
  }
  
  return warnings;
}

/**
 * Determine alignment level from fit score
 */
function determineAlignment(fitScore: number, blocked: boolean): AlignmentLevel {
  if (blocked) return 'exploratory';
  if (fitScore >= 0.7) return 'strong';
  if (fitScore >= 0.5) return 'moderate';
  return 'exploratory';
}

/**
 * Compute fit score for a career intention
 */
function computeIntentionFitScore(
  intention: CareerIntention,
  indices: BBAY2Indices,
  skills: SkillType[]
): number {
  if (intention === 'exploring' || intention === 'unsure') {
    return 0.5; // Neutral fit for exploring/unsure
  }
  
  const requiredSkills = CAREER_PATH_REQUIREMENTS[intention] || [];
  const skillMatch = requiredSkills.filter(skill => skills.includes(skill)).length;
  const skillScore = requiredSkills.length > 0 ? skillMatch / requiredSkills.length : 0.5;
  
  let fitScore = 0;
  
  switch (intention) {
    case 'internship':
      fitScore = (
        indices.execution_consistency * 0.4 +
        indices.opportunity_awareness * 0.3 +
        skillScore * 0.3
      );
      break;
    case 'mba':
      fitScore = (
        indices.execution_consistency * 0.3 +
        indices.directional_clarity * 0.3 +
        skillScore * 0.4
      );
      break;
    case 'job':
      fitScore = (
        indices.execution_consistency * 0.3 +
        indices.confidence_stability * 0.3 +
        skillScore * 0.4
      );
      break;
    case 'pg':
      fitScore = (
        indices.execution_consistency * 0.3 +
        indices.analytical_operational_fit * 0.4 +
        skillScore * 0.3
      );
      break;
    case 'entrepreneurship':
      fitScore = (
        indices.risk_appetite * 0.4 +
        indices.execution_consistency * 0.3 +
        skillScore * 0.3
      );
      break;
    case 'government':
      fitScore = (
        indices.execution_consistency * 0.5 +
        skillScore * 0.5
      );
      break;
  }
  
  return Math.max(0, Math.min(1, fitScore));
}

/**
 * Get what_demands requirements for each intention
 */
function getIntentionDemands(intention: CareerIntention): string[] {
  const demands: Record<CareerIntention, string[]> = {
    internship: [
      'Build consistent execution and follow-through',
      'Develop basic business skills (Excel, presentation)',
      'Explore internship opportunities and applications',
      'Build networking and professional connections',
    ],
    mba: [
      'Build consistent study and preparation habits',
      'Develop clear career goals and direction',
      'Build business and analytical skills',
      'Prepare for entrance exams and applications',
    ],
    job: [
      'Build consistent job application efforts',
      'Develop confidence and interview skills',
      'Build communication and networking skills',
      'Create portfolio and professional presence',
    ],
    pg: [
      'Build consistent study and research habits',
      'Develop analytical thinking and research skills',
      'Explore postgraduate programs and requirements',
      'Build academic writing and research experience',
    ],
    entrepreneurship: [
      'Build comfort with risk and uncertainty',
      'Develop consistent execution and business skills',
      'Explore business ideas and market validation',
      'Build networking and business development skills',
    ],
    government: [
      'Build consistent study and exam preparation',
      'Develop discipline and routine',
      'Explore government exam options and requirements',
      'Build subject knowledge and exam skills',
    ],
    exploring: [
      'Continue exploring different career options',
      'Build foundational skills across areas',
      'Gain exposure through internships or projects',
      'Develop clarity through experience',
    ],
    unsure: [
      'Take time to understand your interests',
      'Build foundational skills',
      'Explore different options without pressure',
      'Seek guidance and mentorship',
    ],
  };
  
  return demands[intention] || [];
}

/**
 * Compute career path results with alignment, blockers, and structured content
 */
export function computeCareerPathResults(
  intentions: CareerIntention[],
  indices: BBAY2Indices,
  skills: SkillType[]
): BBAY2CareerPathResult[] {
  // All possible career intentions (excluding exploring/unsure for main results)
  const allIntentions: CareerIntention[] = [
    'internship',
    'mba',
    'job',
    'pg',
    'entrepreneurship',
    'government',
  ];
  
  const results: BBAY2CareerPathResult[] = [];
  
  for (const intention of allIntentions) {
    const fitScore = computeIntentionFitScore(intention, indices, skills);
    const blocked = isIntentionBlocked(intention, indices);
    const alignment = determineAlignment(fitScore, blocked);
    
    const whyFit = getWhyFit(intention, indices, skills);
    const whatToWatch = getWhatToWatch(intention, indices, skills);
    const whatDemands = getIntentionDemands(intention);
    
    results.push({
      path_id: intention,
      fit_score: fitScore,
      alignment,
      blocked,
      why_fit: whyFit,
      what_demands: whatDemands,
      what_to_watch: whatToWatch,
    });
  }
  
  // Sort by fit score (descending)
  results.sort((a, b) => b.fit_score - a.fit_score);
  
  return results;
}

/**
 * Compute career path clarity
 */
export function computeCareerPathClarity(
  intentions: CareerIntention[],
  indices: BBAY2Indices,
  skills: SkillType[]
): BBAY2Analytics['career_path_clarity'] {
  // If no clear intentions or too many, clarity is low
  const filteredIntentions = intentions.filter(i => i !== 'exploring' && i !== 'unsure');
  
  if (filteredIntentions.length === 0) {
    return {
      score: Math.round(indices.directional_clarity * 30), // Max 30 if no clear intention
      band: 'unclear',
      alignment_score: 0,
    };
  }
  
  if (filteredIntentions.length > 3) {
    return {
      score: Math.round(indices.directional_clarity * 50), // Scattered
      band: 'scattered',
      alignment_score: 0.3,
    };
  }
  
  // Primary path is the first non-exploring intention
  const primaryPath = filteredIntentions[0];
  
  // Check alignment: do skills match intentions?
  const requiredSkills = filteredIntentions.flatMap(intention => 
    CAREER_PATH_REQUIREMENTS[intention] || []
  );
  const uniqueRequired = [...new Set(requiredSkills)];
  const skillMatch = uniqueRequired.filter(skill => skills.includes(skill)).length;
  const alignmentScore = uniqueRequired.length > 0 ? skillMatch / uniqueRequired.length : 0;
  
  // Clarity score based on directional clarity + alignment
  const clarityScore = Math.round(
    (indices.directional_clarity * 60 + alignmentScore * 40)
  );
  
  let band: 'clear' | 'forming' | 'scattered' | 'unclear';
  if (clarityScore >= 70) {
    band = 'clear';
  } else if (clarityScore >= 50) {
    band = 'forming';
  } else if (clarityScore >= 30) {
    band = 'scattered';
  } else {
    band = 'unclear';
  }
  
  return {
    score: clarityScore,
    band,
    primary_path: primaryPath,
    alignment_score: alignmentScore,
  };
}

/**
 * Compute job readiness score
 */
export function computeJobReadiness(
  resumeScore: number, // 0-1 from Q33
  interviewScore: number, // 0-1 from Q34
  networkingScore: number, // 0-1 from Q35
  portfolioScore: number, // 0-1 from Q36
  indices: BBAY2Indices
): JobReadiness {
  // Weighted combination
  const overallScore = Math.round(
    (resumeScore * 0.25 +
      interviewScore * 0.30 +
      networkingScore * 0.25 +
      portfolioScore * 0.20) * 100
  );
  
  // Adjust based on execution and confidence
  const adjustedScore = Math.min(100, Math.round(
    overallScore * 0.7 + 
    (indices.execution_consistency * 0.15 + indices.confidence_stability * 0.15) * 100
  ));
  
  let band: 'ready' | 'almost_ready' | 'needs_work' | 'early_stage';
  if (adjustedScore >= 75) {
    band = 'ready';
  } else if (adjustedScore >= 60) {
    band = 'almost_ready';
  } else if (adjustedScore >= 40) {
    band = 'needs_work';
  } else {
    band = 'early_stage';
  }
  
  const gaps: string[] = [];
  if (resumeScore < 0.7) gaps.push('Resume needs improvement');
  if (interviewScore < 0.7) gaps.push('Interview preparation needed');
  if (networkingScore < 0.7) gaps.push('Networking activity low');
  if (portfolioScore < 0.7) gaps.push('Portfolio/projects missing');
  
  return {
    overall_score: adjustedScore,
    band,
    resume_readiness: Math.round(resumeScore * 100),
    interview_readiness: Math.round(interviewScore * 100),
    networking_readiness: Math.round(networkingScore * 100),
    portfolio_readiness: Math.round(portfolioScore * 100),
    gaps,
  };
}

/**
 * Compute skill gaps
 */
export function computeSkillGaps(
  intentions: CareerIntention[],
  currentSkills: SkillType[]
): SkillGap[] {
  if (intentions.length === 0 || intentions.includes('unsure') || intentions.includes('exploring')) {
    // Generic skill recommendations
    return [
      {
        skill: 'excel_data',
        skill_name: 'Excel/Data Analysis',
        priority: 'high',
        reason: 'Essential for most business roles',
        career_paths: ['internship', 'job', 'mba'],
      },
      {
        skill: 'presentation',
        skill_name: 'Presentation/Communication',
        priority: 'high',
        reason: 'Critical for professional success',
        career_paths: ['internship', 'job', 'mba'],
      },
      {
        skill: 'networking',
        skill_name: 'Networking/Business Development',
        priority: 'medium',
        reason: 'Opens opportunities and builds relationships',
        career_paths: ['internship', 'job', 'entrepreneurship'],
      },
    ];
  }
  
  // Get required skills for all intentions
  const requiredSkills = intentions.flatMap(intention => {
    if (intention === 'exploring' || intention === 'unsure') {
      return [];
    }
    return CAREER_PATH_REQUIREMENTS[intention] || [];
  });
  const uniqueRequired = [...new Set(requiredSkills)];
  
  // Find missing skills
  const missingSkills = uniqueRequired.filter(skill => !currentSkills.includes(skill));
  
  // Map to skill gaps with priorities
  const skillNameMap: Record<SkillType, string> = {
    excel_data: 'Excel/Data Analysis',
    presentation: 'Presentation/Communication',
    digital_marketing: 'Digital Marketing',
    financial_modeling: 'Financial Modeling',
    programming: 'Programming (Python/SQL)',
    design: 'Design (Canva/Figma)',
    content_writing: 'Content Writing',
    project_management: 'Project Management',
    networking: 'Networking/Business Development',
    research_analysis: 'Research & Analysis',
    leadership: 'Leadership/Team Management',
    none: 'None',
  };
  
  const gaps: SkillGap[] = missingSkills.map(skill => {
    // Determine priority based on how many paths need it
    const pathsNeedingSkill = intentions.filter(intention => {
      if (intention === 'exploring' || intention === 'unsure') {
        return false;
      }
      return (CAREER_PATH_REQUIREMENTS[intention] || []).includes(skill);
    });
    
    let priority: 'high' | 'medium' | 'low';
    if (pathsNeedingSkill.length >= 3) {
      priority = 'high';
    } else if (pathsNeedingSkill.length >= 2) {
      priority = 'medium';
    } else {
      priority = 'low';
    }
    
    return {
      skill,
      skill_name: skillNameMap[skill],
      priority,
      reason: `Required for ${pathsNeedingSkill.length} of your career paths`,
      career_paths: pathsNeedingSkill,
    };
  });
  
  // Sort by priority
  const priorityOrder = { high: 3, medium: 2, low: 1 };
  gaps.sort((a, b) => priorityOrder[b.priority] - priorityOrder[a.priority]);
  
  // Return top 5 gaps
  return gaps.slice(0, 5);
}

/**
 * Compute positioning momentum
 */
function computePositioningMomentum(indices: BBAY2Indices): 'compounding' | 'neutral' | 'drifting' {
  const score = (
    indices.execution_consistency * 0.4 +
    indices.directional_clarity * 0.3 +
    indices.motivation_source * 0.3
  );
  
  if (score >= 0.65) return 'compounding';
  if (score >= 0.45) return 'neutral';
  return 'drifting';
}

/**
 * Compute exposure gap
 */
function computeExposureGap(indices: BBAY2Indices): 'ahead' | 'on_track' | 'lagging' {
  const score = (
    indices.opportunity_awareness * 0.5 +
    indices.risk_appetite * 0.5
  );
  
  if (score >= 0.65) return 'ahead';
  if (score >= 0.45) return 'on_track';
  return 'lagging';
}

/**
 * Compute initiative pattern
 */
function computeInitiativePattern(indices: BBAY2Indices): 'self_driven' | 'mixed' | 'passive' {
  const score = (
    indices.motivation_source * 0.5 +
    indices.risk_appetite * 0.5
  );
  
  if (score >= 0.65) return 'self_driven';
  if (score >= 0.45) return 'mixed';
  return 'passive';
}

/**
 * Compute skill direction health
 */
function computeSkillDirectionHealth(
  skills: SkillType[],
  intentions: CareerIntention[],
  indices: BBAY2Indices
): 'focused' | 'broad' | 'scattered' {
  if (skills.length === 0) return 'scattered';
  
  // Check alignment
  const requiredSkills = intentions.flatMap(intention => {
    if (intention === 'exploring' || intention === 'unsure') {
      return [];
    }
    return CAREER_PATH_REQUIREMENTS[intention] || [];
  });
  const uniqueRequired = [...new Set(requiredSkills)];
  const alignedSkills = skills.filter(skill => uniqueRequired.includes(skill));
  const alignmentRatio = uniqueRequired.length > 0 ? alignedSkills.length / uniqueRequired.length : 0;
  
  // Check coherence (not too many unrelated skills)
  const coherenceScore = indices.execution_consistency * 0.6 + alignmentRatio * 0.4;
  
  if (coherenceScore >= 0.65) return 'focused';
  if (coherenceScore >= 0.45) return 'broad';
  return 'scattered';
}

/**
 * Compute future optionality
 */
function computeFutureOptionality(indices: BBAY2Indices): 'expanding' | 'stable' | 'shrinking' {
  const score = (
    indices.opportunity_awareness * 0.4 +
    indices.risk_appetite * 0.3 +
    indices.execution_consistency * 0.3
  );
  
  if (score >= 0.65) return 'expanding';
  if (score >= 0.45) return 'stable';
  return 'shrinking';
}

/**
 * Compute primary insight
 */
function computePrimaryInsight(
  indices: BBAY2Indices,
  careerClarity: BBAY2Analytics['career_path_clarity'],
  jobReadiness: JobReadiness
): string {
  // Priority order for insights
  if (careerClarity.band === 'unclear' && indices.directional_clarity < 0.4) {
    return 'Career direction needs clarity - explore options intentionally';
  }
  
  if (jobReadiness.band === 'early_stage' && indices.execution_consistency < 0.5) {
    return 'Job readiness needs work - start building skills and portfolio now';
  }
  
  if (indices.execution_consistency < 0.4 && indices.motivation_source < 0.5) {
    return 'Execution gap - interest without follow-through limits progress';
  }
  
  if (indices.opportunity_awareness < 0.4 && indices.risk_appetite < 0.4) {
    return 'Exposure gap - low initiative reduces opportunities';
  }
  
  if (indices.confidence_stability < 0.4) {
    return 'Confidence instability - comparison pressure affects momentum';
  }
  
  return 'Momentum is forming - continue building skills and exploring intentionally';
}

/**
 * Compute focus areas
 */
function computeFocusAreas(
  indices: BBAY2Indices,
  skillGaps: SkillGap[],
  jobReadiness: JobReadiness
): BBAY2Analytics['focus_areas'] {
  const areas: BBAY2Analytics['focus_areas'] = [];
  
  // Top skill gaps
  const topSkillGaps = skillGaps.slice(0, 3);
  topSkillGaps.forEach(gap => {
    areas.push({
      area: gap.skill_name,
      priority: gap.priority,
      reason: gap.reason,
    });
  });
  
  // Job readiness gaps
  if (jobReadiness.band === 'needs_work' || jobReadiness.band === 'early_stage') {
    if (jobReadiness.resume_readiness < 70) {
      areas.push({
        area: 'Resume Development',
        priority: 'high',
        reason: 'Resume needs improvement for job applications',
      });
    }
    if (jobReadiness.interview_readiness < 70) {
      areas.push({
        area: 'Interview Preparation',
        priority: 'high',
        reason: 'Interview confidence needs building',
      });
    }
  }
  
  // Execution consistency
  if (indices.execution_consistency < 0.5) {
    areas.push({
      area: 'Consistent Execution',
      priority: 'medium',
      reason: 'Building regular habits will accelerate progress',
    });
  }
  
  return areas.slice(0, 5); // Top 5 focus areas
}

/**
 * Compute action timeline
 */
function computeActionTimeline(
  indices: BBAY2Indices,
  skillGaps: SkillGap[],
  jobReadiness: JobReadiness,
  careerClarity: BBAY2Analytics['career_path_clarity']
): BBAY2Analytics['action_timeline'] {
  const timeline: BBAY2Analytics['action_timeline'] = [];
  
  // Immediate actions
  const immediateActions: string[] = [];
  if (jobReadiness.resume_readiness < 70) {
    immediateActions.push('Update and polish your resume');
  }
  if (skillGaps.length > 0 && skillGaps[0].priority === 'high') {
    immediateActions.push(`Start learning ${skillGaps[0].skill_name}`);
  }
  if (indices.execution_consistency < 0.5) {
    immediateActions.push('Establish a daily routine for skill-building');
  }
  
  if (immediateActions.length > 0) {
    timeline.push({
      timeframe: 'immediate',
      actions: immediateActions,
      priority: 'high',
    });
  }
  
  // 1 month actions
  const oneMonthActions: string[] = [];
  if (jobReadiness.networking_readiness < 70) {
    oneMonthActions.push('Start networking - connect with 5 professionals this month');
  }
  if (skillGaps.length > 1) {
    oneMonthActions.push(`Continue building ${skillGaps[1].skill_name}`);
  }
  if (careerClarity.band === 'unclear' || careerClarity.band === 'scattered') {
    oneMonthActions.push('Research and narrow down career options');
  }
  
  if (oneMonthActions.length > 0) {
    timeline.push({
      timeframe: '1_month',
      actions: oneMonthActions,
      priority: 'high',
    });
  }
  
  // 3 months actions
  const threeMonthActions: string[] = [];
  if (jobReadiness.portfolio_readiness < 70) {
    threeMonthActions.push('Build 2-3 portfolio projects to showcase skills');
  }
  if (indices.opportunity_awareness < 0.6) {
    threeMonthActions.push('Apply for internships or projects');
  }
  threeMonthActions.push('Complete skill-building courses for top 2 gaps');
  
  timeline.push({
    timeframe: '3_months',
    actions: threeMonthActions,
    priority: 'medium',
  });
  
  // 6 months actions
  timeline.push({
    timeframe: '6_months',
    actions: [
      'Secure internship or project experience',
      'Build strong professional network (20+ connections)',
      'Prepare for target career path (interviews, applications, or exams)',
    ],
    priority: 'medium',
  });
  
  return timeline;
}

/**
 * Main analytics computation function
 */
export function computeBBAY2Analytics(
  signals: BBAY2Signals,
  userResponses: Record<string, string | string[]>
): BBAY2Analytics {
  // Compute indices
  const indices = computeBBAY2Indices(signals);
  
  // Extract career intentions and skills
  const careerIntentions = extractCareerIntentions(userResponses['BBA_Y2_Q7']);
  const currentSkills = extractCurrentSkills(userResponses['BBA_Y2_Q32']);
  
  // Extract job readiness scores from responses
  const resumeScore = extractScoreFromResponse(userResponses['BBA_Y2_Q33']);
  const interviewScore = extractScoreFromResponse(userResponses['BBA_Y2_Q34']);
  const networkingScore = extractScoreFromResponse(userResponses['BBA_Y2_Q35']);
  const portfolioScore = extractScoreFromResponse(userResponses['BBA_Y2_Q36']);
  
  // Compute derived analytics
  const careerPathClarity = computeCareerPathClarity(careerIntentions, indices, currentSkills);
  const careerPaths = computeCareerPathResults(careerIntentions, indices, currentSkills);
  const jobReadiness = computeJobReadiness(resumeScore, interviewScore, networkingScore, portfolioScore, indices);
  const skillGaps = computeSkillGaps(careerIntentions, currentSkills);
  const positioningMomentum = computePositioningMomentum(indices);
  const exposureGap = computeExposureGap(indices);
  const initiativePattern = computeInitiativePattern(indices);
  const skillDirectionHealth = computeSkillDirectionHealth(currentSkills, careerIntentions, indices);
  const futureOptionality = computeFutureOptionality(indices);
  const primaryInsight = computePrimaryInsight(indices, careerPathClarity, jobReadiness);
  const focusAreas = computeFocusAreas(indices, skillGaps, jobReadiness);
  const actionTimeline = computeActionTimeline(indices, skillGaps, jobReadiness, careerPathClarity);

  return {
    indices,
    career_intentions: careerIntentions,
    current_skills: currentSkills,
    career_path_clarity: careerPathClarity,
    career_paths: careerPaths,
    job_readiness: jobReadiness,
    skill_gaps: skillGaps,
    positioning_momentum: positioningMomentum,
    exposure_gap: exposureGap,
    initiative_pattern: initiativePattern,
    skill_direction_health: skillDirectionHealth,
    future_optionality: futureOptionality,
    primary_insight: primaryInsight,
    focus_areas: focusAreas,
    action_timeline: actionTimeline,
  };
}

/**
 * Helper: Extract score (0-1) from response option
 */
function extractScoreFromResponse(response: string | string[]): number {
  if (!response) return 0.3; // Default to low if not answered
  
  const resp = Array.isArray(response) ? response[0] : response;
  
  // Map option IDs to scores (A = high, B = medium, C = low, D = very low)
  if (resp.includes('_A')) return 0.9;
  if (resp.includes('_B')) return 0.7;
  if (resp.includes('_C')) return 0.5;
  if (resp.includes('_D')) return 0.3;
  
  return 0.5; // Default
}

