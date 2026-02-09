/**
 * ENGINEERING YEAR 4 ANALYTICS ENGINE
 * 
 * Computes Year 4 analytics for Engineering students (CSE, ME, ECE, EE).
 * Works with generic cognitive and academic indices from /api/analytics/page1
 * 
 * Year 4 Focus: Placement readiness, final decisions, career launch, professional readiness
 */

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface EngineeringY4Signals {
  // Academic indices (from /api/analytics/page1)
  academic_readiness_index: number;
  conceptual_integration_index: number;
  problem_solving_flexibility_index: number;
  learning_stability_index: number;
  subject_mastery_index: number;
  
  // Cognitive indices (from /api/analytics/page1)
  cognitive_structuring_index: number;
  cognitive_flexibility_index: number;
  cognitive_depth_index: number;
  cognitive_speed_index: number;
  cognitive_persistence_index: number;
}

export interface EngineeringY4Analytics {
  indices: {
    academic_readiness: number;
    conceptual_integration: number;
    problem_solving: number;
    learning_stability: number;
    subject_mastery: number;
    cognitive_structuring: number;
    cognitive_flexibility: number;
    cognitive_depth: number;
    cognitive_speed: number;
    cognitive_persistence: number;
  };
  
  placement_readiness: {
    overall_score: number; // 0-100
    band: 'excellent' | 'good' | 'average' | 'needs_improvement';
    technical_skills: 'strong' | 'good' | 'average' | 'weak';
    communication: 'strong' | 'good' | 'average' | 'weak';
    problem_solving: 'strong' | 'good' | 'average' | 'weak';
    teamwork: 'strong' | 'good' | 'average' | 'weak';
    interview_readiness: 'ready' | 'preparing' | 'needs_work';
    portfolio_readiness: 'strong' | 'moderate' | 'weak';
  };
  
  career_launch_readiness: {
    score: number;
    band: 'ready' | 'preparing' | 'not_ready';
    job_market_awareness: number;
    salary_expectations_alignment: number;
    location_flexibility: number;
    company_type_preference: 'startup' | 'midsize' | 'large' | 'mixed' | 'unclear';
  };
  
  specialization_confidence: {
    score: number;
    band: 'confident' | 'moderate' | 'uncertain';
    specialization_clarity: number;
    skill_alignment: number;
    career_path_alignment: number;
  };
  
  professional_skills: {
    technical_mastery: number;
    communication_effectiveness: number;
    leadership_potential: number;
    adaptability: number;
    work_ethic: number;
  };
  
  career_clusters: Array<{
    cluster_id: string;
    name: string;
    fit_score: number;
    access_friction: 'low' | 'medium' | 'high';
    why_fit: string[];
    evidence: string[];
    salary_expectation: 'high' | 'medium' | 'low';
  }>;
  
  primary_risk: {
    category: string;
    score: number;
    description: string;
    mitigation: string[];
  };
  
  next_steps: {
    immediate_actions: string[];
    short_term_goals: string[];
    long_term_considerations: string[];
  };
}

/**
 * Compute Engineering Year 4 analytics from generic indices
 */
export function computeEngineeringY4Analytics(
  signals: EngineeringY4Signals,
  branch: 'CSE' | 'ME' | 'ECE' | 'EE' = 'CSE'
): EngineeringY4Analytics {
  // Extract indices from signals
  const indices = {
    academic_readiness: signals.academic_readiness_index || 0,
    conceptual_integration: signals.conceptual_integration_index || 0,
    problem_solving: signals.problem_solving_flexibility_index || 0,
    learning_stability: signals.learning_stability_index || 0,
    subject_mastery: signals.subject_mastery_index || 0,
    cognitive_structuring: signals.cognitive_structuring_index || 0,
    cognitive_flexibility: signals.cognitive_flexibility_index || 0,
    cognitive_depth: signals.cognitive_depth_index || 0,
    cognitive_speed: signals.cognitive_speed_index || 0,
    cognitive_persistence: signals.cognitive_persistence_index || 0,
  };
  
  // Compute placement readiness
  const placementReadiness = computePlacementReadiness(indices);
  
  // Compute career launch readiness
  const careerLaunchReadiness = computeCareerLaunchReadiness(indices);
  
  // Compute specialization confidence
  const specializationConfidence = computeSpecializationConfidence(indices);
  
  // Compute professional skills
  const professionalSkills = computeProfessionalSkills(indices);
  
  // Compute career clusters
  const careerClusters = computeCareerClusters(indices, branch);
  
  // Identify primary risk
  const primaryRisk = identifyPrimaryRisk(indices, placementReadiness);
  
  // Generate next steps
  const nextSteps = generateNextSteps(indices, placementReadiness, primaryRisk);
  
  return {
    indices,
    placement_readiness: placementReadiness,
    career_launch_readiness: careerLaunchReadiness,
    specialization_confidence: specializationConfidence,
    professional_skills: professionalSkills,
    career_clusters: careerClusters,
    primary_risk: primaryRisk,
    next_steps: nextSteps,
  };
}

/**
 * Compute placement readiness
 */
function computePlacementReadiness(
  indices: EngineeringY4Analytics['indices']
): EngineeringY4Analytics['placement_readiness'] {
  const overallScore = (
    indices.academic_readiness * 0.25 +
    indices.problem_solving * 0.25 +
    indices.cognitive_flexibility * 0.2 +
    indices.cognitive_persistence * 0.15 +
    indices.subject_mastery * 0.15
  ) * 100;
  
  let band: 'excellent' | 'good' | 'average' | 'needs_improvement';
  if (overallScore >= 80) band = 'excellent';
  else if (overallScore >= 65) band = 'good';
  else if (overallScore >= 50) band = 'average';
  else band = 'needs_improvement';
  
  const technicalSkills = getScoreLevel((indices.academic_readiness + indices.subject_mastery) / 2);
  const communication = getScoreLevel(indices.cognitive_flexibility);
  const problemSolving = getScoreLevel(indices.problem_solving);
  const teamwork = getScoreLevel((indices.cognitive_flexibility + indices.cognitive_persistence) / 2);
  
  const interviewScore = (indices.problem_solving + indices.cognitive_flexibility) / 2;
  let interviewReadiness: 'ready' | 'preparing' | 'needs_work';
  if (interviewScore >= 0.7) interviewReadiness = 'ready';
  else if (interviewScore >= 0.5) interviewReadiness = 'preparing';
  else interviewReadiness = 'needs_work';
  
  const portfolioScore = (indices.problem_solving + indices.cognitive_persistence) / 2;
  let portfolioReadiness: 'strong' | 'moderate' | 'weak';
  if (portfolioScore >= 0.7) portfolioReadiness = 'strong';
  else if (portfolioScore >= 0.5) portfolioReadiness = 'moderate';
  else portfolioReadiness = 'weak';
  
  return {
    overall_score: Math.round(overallScore),
    band,
    technical_skills: technicalSkills,
    communication: communication,
    problem_solving: problemSolving,
    teamwork: teamwork,
    interview_readiness: interviewReadiness,
    portfolio_readiness: portfolioReadiness,
  };
}

/**
 * Compute career launch readiness
 */
function computeCareerLaunchReadiness(
  indices: EngineeringY4Analytics['indices']
): EngineeringY4Analytics['career_launch_readiness'] {
  const score = (
    indices.academic_readiness * 0.3 +
    indices.problem_solving * 0.3 +
    indices.cognitive_flexibility * 0.2 +
    indices.cognitive_persistence * 0.2
  );
  
  let band: 'ready' | 'preparing' | 'not_ready';
  if (score >= 0.7) band = 'ready';
  else if (score >= 0.5) band = 'preparing';
  else band = 'not_ready';
  
  const jobMarketAwareness = indices.cognitive_flexibility;
  const salaryExpectationsAlignment = indices.academic_readiness; // Proxy
  const locationFlexibility = indices.cognitive_flexibility;
  
  // Determine company type preference (simplified)
  let companyTypePreference: 'startup' | 'midsize' | 'large' | 'mixed' | 'unclear';
  if (indices.cognitive_flexibility > 0.7 && indices.cognitive_persistence > 0.7) {
    companyTypePreference = 'startup';
  } else if (indices.academic_readiness > 0.7) {
    companyTypePreference = 'large';
  } else if (indices.cognitive_flexibility > 0.6) {
    companyTypePreference = 'mixed';
  } else {
    companyTypePreference = 'unclear';
  }
  
  return {
    score,
    band,
    job_market_awareness: jobMarketAwareness,
    salary_expectations_alignment: salaryExpectationsAlignment,
    location_flexibility: locationFlexibility,
    company_type_preference: companyTypePreference,
  };
}

/**
 * Compute specialization confidence
 */
function computeSpecializationConfidence(
  indices: EngineeringY4Analytics['indices']
): EngineeringY4Analytics['specialization_confidence'] {
  const score = (
    indices.cognitive_structuring * 0.4 +
    indices.subject_mastery * 0.3 +
    indices.academic_readiness * 0.3
  );
  
  let band: 'confident' | 'moderate' | 'uncertain';
  if (score >= 0.7) band = 'confident';
  else if (score >= 0.5) band = 'moderate';
  else band = 'uncertain';
  
  const specializationClarity = indices.cognitive_structuring;
  const skillAlignment = indices.subject_mastery;
  const careerPathAlignment = indices.academic_readiness;
  
  return {
    score,
    band,
    specialization_clarity: specializationClarity,
    skill_alignment: skillAlignment,
    career_path_alignment: careerPathAlignment,
  };
}

/**
 * Compute professional skills
 */
function computeProfessionalSkills(
  indices: EngineeringY4Analytics['indices']
): EngineeringY4Analytics['professional_skills'] {
  return {
    technical_mastery: (indices.academic_readiness + indices.subject_mastery) / 2,
    communication_effectiveness: indices.cognitive_flexibility,
    leadership_potential: (indices.cognitive_flexibility + indices.cognitive_persistence) / 2,
    adaptability: indices.cognitive_flexibility,
    work_ethic: indices.cognitive_persistence,
  };
}

/**
 * Compute career clusters (similar to Y3 but with salary expectations)
 */
function computeCareerClusters(
  indices: EngineeringY4Analytics['indices'],
  branch: 'CSE' | 'ME' | 'ECE' | 'EE'
): EngineeringY4Analytics['career_clusters'] {
  const clusters: EngineeringY4Analytics['career_clusters'] = [];
  
  if (branch === 'CSE') {
    clusters.push({
      cluster_id: 'software_engineering',
      name: 'Software Engineering & Development',
      fit_score: (indices.academic_readiness + indices.problem_solving) / 2,
      access_friction: 'low',
      why_fit: ['Strong coding skills', 'Problem-solving ability'],
      evidence: ['Technical foundation', 'Problem-solving skills'],
      salary_expectation: 'high',
    });
    clusters.push({
      cluster_id: 'data_science',
      name: 'Data Science & Analytics',
      fit_score: (indices.academic_readiness + indices.cognitive_depth) / 2,
      access_friction: 'medium',
      why_fit: ['Analytical thinking', 'Mathematical foundation'],
      evidence: ['Deep analytical thinking', 'Data-driven approach'],
      salary_expectation: 'high',
    });
  } else if (branch === 'ME') {
    clusters.push({
      cluster_id: 'design_engineering',
      name: 'Design & Manufacturing Engineering',
      fit_score: (indices.academic_readiness + indices.conceptual_integration) / 2,
      access_friction: 'low',
      why_fit: ['CAD/CAM skills', 'Design thinking'],
      evidence: ['Design thinking', 'Manufacturing knowledge'],
      salary_expectation: 'medium',
    });
  } else if (branch === 'ECE' || branch === 'EE') {
    clusters.push({
      cluster_id: 'embedded_systems',
      name: 'Embedded Systems & IoT',
      fit_score: (indices.academic_readiness + indices.problem_solving) / 2,
      access_friction: 'low',
      why_fit: ['Hardware knowledge', 'Programming skills'],
      evidence: ['Hardware knowledge', 'System integration'],
      salary_expectation: 'medium',
    });
  }
  
  // Sort by fit score
  clusters.sort((a, b) => b.fit_score - a.fit_score);
  
  return clusters;
}

/**
 * Get score level from 0-1 score
 */
function getScoreLevel(score: number): 'strong' | 'good' | 'average' | 'weak' {
  if (score >= 0.75) return 'strong';
  if (score >= 0.55) return 'good';
  if (score >= 0.35) return 'average';
  return 'weak';
}

/**
 * Identify primary risk
 */
function identifyPrimaryRisk(
  indices: EngineeringY4Analytics['indices'],
  placementReadiness: EngineeringY4Analytics['placement_readiness']
): EngineeringY4Analytics['primary_risk'] {
  const risks = [
    {
      category: 'Placement Readiness',
      score: 1 - (placementReadiness.overall_score / 100),
      description: 'Low placement readiness may limit job opportunities',
      mitigation: ['Focus on technical interview preparation', 'Build portfolio projects', 'Practice problem-solving'],
    },
    {
      category: 'Technical Skills',
      score: 1 - (indices.academic_readiness + indices.subject_mastery) / 2,
      description: 'Weak technical skills may affect placement success',
      mitigation: ['Strengthen core technical concepts', 'Practice coding problems', 'Build practical projects'],
    },
    {
      category: 'Communication',
      score: 1 - indices.cognitive_flexibility,
      description: 'Weak communication skills may limit non-technical roles',
      mitigation: ['Practice technical communication', 'Participate in group projects', 'Improve presentation skills'],
    },
  ];
  
  // Sort by score (highest risk first)
  risks.sort((a, b) => b.score - a.score);
  
  return risks[0];
}

/**
 * Generate next steps
 */
function generateNextSteps(
  indices: EngineeringY4Analytics['indices'],
  placementReadiness: EngineeringY4Analytics['placement_readiness'],
  primaryRisk: EngineeringY4Analytics['primary_risk']
): EngineeringY4Analytics['next_steps'] {
  const immediateActions: string[] = [];
  const shortTermGoals: string[] = [];
  const longTermConsiderations: string[] = [];
  
  // Immediate actions based on placement readiness
  if (placementReadiness.band === 'needs_improvement') {
    immediateActions.push('Focus on strengthening technical skills');
    immediateActions.push('Start interview preparation');
  } else if (placementReadiness.band === 'average') {
    immediateActions.push('Continue skill building');
    immediateActions.push('Begin interview practice');
  } else {
    immediateActions.push('Maintain current momentum');
    immediateActions.push('Start applying to companies');
  }
  
  // Short-term goals
  if (placementReadiness.interview_readiness === 'needs_work') {
    shortTermGoals.push('Complete interview preparation within 1 month');
  }
  if (placementReadiness.portfolio_readiness === 'weak') {
    shortTermGoals.push('Build 2-3 portfolio projects');
  }
  shortTermGoals.push('Network with industry professionals');
  
  // Long-term considerations
  longTermConsiderations.push('Consider specialization vs. generalist path');
  longTermConsiderations.push('Plan for career growth trajectory');
  if (indices.cognitive_depth > 0.7) {
    longTermConsiderations.push('Consider advanced studies or research');
  }
  
  return {
    immediate_actions: immediateActions,
    short_term_goals: shortTermGoals,
    long_term_considerations: longTermConsiderations,
  };
}
