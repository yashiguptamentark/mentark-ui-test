/**
 * ENGINEERING YEAR 3 ANALYTICS ENGINE
 * 
 * Computes Year 3 analytics for Engineering students (CSE, ME, ECE, EE).
 * Works with generic cognitive and academic indices from /api/analytics/page1
 * 
 * Year 3 Focus: Placement preparation, specialization decisions, career path clarity
 */

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface EngineeringY3Signals {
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

export interface EngineeringY3Analytics {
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
  
  career_clusters: Array<{
    cluster_id: string;
    name: string;
    fit_score: number;
    access_friction: 'low' | 'medium' | 'high';
    why_fit: string[];
    evidence: string[];
  }>;
  
  specialization_fit: {
    core_technical: number;
    applied_technical: number;
    management_technical: number;
    research_academic: number;
  };
  
  placement_readiness: {
    technical_skills: 'strong' | 'good' | 'average' | 'weak';
    communication: 'strong' | 'good' | 'average' | 'weak';
    problem_solving: 'strong' | 'good' | 'average' | 'weak';
    teamwork: 'strong' | 'good' | 'average' | 'weak';
    overall_score: number; // 0-100
    band: 'excellent' | 'good' | 'average' | 'needs_improvement';
  };
  
  primary_risk: {
    category: string;
    score: number;
    description: string;
  };
}

/**
 * Compute Engineering Year 3 analytics from generic indices
 */
export function computeEngineeringY3Analytics(
  signals: EngineeringY3Signals,
  branch: 'CSE' | 'ME' | 'ECE' | 'EE' = 'CSE'
): EngineeringY3Analytics {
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
  
  // Compute career clusters based on indices
  const careerClusters = computeCareerClusters(indices, branch);
  
  // Compute specialization fit
  const specializationFit = computeSpecializationFit(indices);
  
  // Compute placement readiness
  const placementReadiness = computePlacementReadiness(indices);
  
  // Identify primary risk
  const primaryRisk = identifyPrimaryRisk(indices);
  
  return {
    indices,
    career_clusters: careerClusters,
    specialization_fit: specializationFit,
    placement_readiness: placementReadiness,
    primary_risk: primaryRisk,
  };
}

/**
 * Compute career clusters based on indices
 */
function computeCareerClusters(
  indices: EngineeringY3Analytics['indices'],
  branch: 'CSE' | 'ME' | 'ECE' | 'EE'
): EngineeringY3Analytics['career_clusters'] {
  const clusters: EngineeringY3Analytics['career_clusters'] = [];
  
  // Branch-specific clusters
  const branchClusters = getBranchClusters(branch);
  
  for (const cluster of branchClusters) {
    let fitScore = 0;
    const evidence: string[] = [];
    
    // Score based on relevant indices
    if (cluster.relevantIndices.includes('academic_readiness')) {
      fitScore += indices.academic_readiness * 0.3;
      if (indices.academic_readiness > 0.7) {
        evidence.push('Strong academic foundation');
      }
    }
    if (cluster.relevantIndices.includes('problem_solving')) {
      fitScore += indices.problem_solving * 0.3;
      if (indices.problem_solving > 0.7) {
        evidence.push('Strong problem-solving skills');
      }
    }
    if (cluster.relevantIndices.includes('cognitive_depth')) {
      fitScore += indices.cognitive_depth * 0.2;
      if (indices.cognitive_depth > 0.7) {
        evidence.push('Deep analytical thinking');
      }
    }
    if (cluster.relevantIndices.includes('cognitive_flexibility')) {
      fitScore += indices.cognitive_flexibility * 0.2;
      if (indices.cognitive_flexibility > 0.7) {
        evidence.push('Adaptable thinking style');
      }
    }
    
    fitScore = Math.min(1.0, Math.max(0.0, fitScore));
    
    clusters.push({
      cluster_id: cluster.id,
      name: cluster.name,
      fit_score: fitScore,
      access_friction: cluster.defaultAccessFriction,
      why_fit: cluster.whyFit,
      evidence: evidence.length > 0 ? evidence : ['Based on your profile'],
    });
  }
  
  // Sort by fit score (highest first)
  clusters.sort((a, b) => b.fit_score - a.fit_score);
  
  return clusters;
}

/**
 * Get branch-specific career clusters
 */
function getBranchClusters(branch: 'CSE' | 'ME' | 'ECE' | 'EE'): Array<{
  id: string;
  name: string;
  relevantIndices: string[];
  defaultAccessFriction: 'low' | 'medium' | 'high';
  whyFit: string[];
}> {
  if (branch === 'CSE') {
    return [
      {
        id: 'software_engineering',
        name: 'Software Engineering & Development',
        relevantIndices: ['academic_readiness', 'problem_solving', 'cognitive_flexibility'],
        defaultAccessFriction: 'low',
        whyFit: ['Strong coding skills', 'Problem-solving ability', 'Technical foundation'],
      },
      {
        id: 'data_science',
        name: 'Data Science & Analytics',
        relevantIndices: ['academic_readiness', 'cognitive_depth', 'conceptual_integration'],
        defaultAccessFriction: 'medium',
        whyFit: ['Analytical thinking', 'Mathematical foundation', 'Data-driven approach'],
      },
      {
        id: 'product_management',
        name: 'Product Management & Strategy',
        relevantIndices: ['cognitive_flexibility', 'cognitive_speed', 'cognitive_persistence'],
        defaultAccessFriction: 'high',
        whyFit: ['Strategic thinking', 'Communication skills', 'User focus'],
      },
      {
        id: 'system_design',
        name: 'System Design & Architecture',
        relevantIndices: ['cognitive_depth', 'conceptual_integration', 'problem_solving'],
        defaultAccessFriction: 'medium',
        whyFit: ['System thinking', 'Architecture skills', 'Technical depth'],
      },
    ];
  } else if (branch === 'ME') {
    return [
      {
        id: 'design_engineering',
        name: 'Design & Manufacturing Engineering',
        relevantIndices: ['academic_readiness', 'conceptual_integration', 'cognitive_depth'],
        defaultAccessFriction: 'low',
        whyFit: ['CAD/CAM skills', 'Design thinking', 'Manufacturing knowledge'],
      },
      {
        id: 'automotive',
        name: 'Automotive Engineering',
        relevantIndices: ['academic_readiness', 'problem_solving', 'cognitive_persistence'],
        defaultAccessFriction: 'medium',
        whyFit: ['Automotive systems', 'Problem-solving', 'Industry knowledge'],
      },
      {
        id: 'project_management',
        name: 'Project Management & Consulting',
        relevantIndices: ['cognitive_flexibility', 'cognitive_speed', 'cognitive_persistence'],
        defaultAccessFriction: 'high',
        whyFit: ['Leadership potential', 'Communication', 'Strategic thinking'],
      },
    ];
  } else if (branch === 'ECE' || branch === 'EE') {
    return [
      {
        id: 'embedded_systems',
        name: 'Embedded Systems & IoT',
        relevantIndices: ['academic_readiness', 'problem_solving', 'cognitive_depth'],
        defaultAccessFriction: 'low',
        whyFit: ['Hardware knowledge', 'Programming skills', 'System integration'],
      },
      {
        id: 'vlsi',
        name: 'VLSI Design & Chip Design',
        relevantIndices: ['academic_readiness', 'cognitive_depth', 'conceptual_integration'],
        defaultAccessFriction: 'medium',
        whyFit: ['Chip design skills', 'Analytical thinking', 'Technical precision'],
      },
      {
        id: 'power_systems',
        name: 'Power Systems & Energy',
        relevantIndices: ['academic_readiness', 'conceptual_integration', 'cognitive_persistence'],
        defaultAccessFriction: 'medium',
        whyFit: ['Power systems knowledge', 'Infrastructure focus', 'Technical depth'],
      },
    ];
  }
  
  return [];
}

/**
 * Compute specialization fit
 */
function computeSpecializationFit(
  indices: EngineeringY3Analytics['indices']
): EngineeringY3Analytics['specialization_fit'] {
  return {
    core_technical: (indices.academic_readiness + indices.conceptual_integration) / 2,
    applied_technical: (indices.problem_solving + indices.cognitive_flexibility) / 2,
    management_technical: (indices.cognitive_flexibility + indices.cognitive_speed) / 2,
    research_academic: (indices.cognitive_depth + indices.conceptual_integration) / 2,
  };
}

/**
 * Compute placement readiness
 */
function computePlacementReadiness(
  indices: EngineeringY3Analytics['indices']
): EngineeringY3Analytics['placement_readiness'] {
  const technicalSkills = getScoreLevel(
    (indices.academic_readiness + indices.subject_mastery) / 2
  );
  const communication = getScoreLevel(
    indices.cognitive_flexibility
  );
  const problemSolving = getScoreLevel(
    indices.problem_solving
  );
  const teamwork = getScoreLevel(
    (indices.cognitive_flexibility + indices.cognitive_persistence) / 2
  );
  
  const overallScore = (
    indices.academic_readiness * 0.3 +
    indices.problem_solving * 0.3 +
    indices.cognitive_flexibility * 0.2 +
    indices.cognitive_persistence * 0.2
  ) * 100;
  
  // Determine band based on overall score
  let band: 'excellent' | 'good' | 'average' | 'needs_improvement';
  if (overallScore >= 80) band = 'excellent';
  else if (overallScore >= 65) band = 'good';
  else if (overallScore >= 50) band = 'average';
  else band = 'needs_improvement';
  
  return {
    technical_skills: technicalSkills,
    communication: communication,
    problem_solving: problemSolving,
    teamwork: teamwork,
    overall_score: Math.round(overallScore),
    band,
  };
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
  indices: EngineeringY3Analytics['indices']
): EngineeringY3Analytics['primary_risk'] {
  const risks = [
    {
      category: 'Academic Foundation',
      score: 1 - indices.academic_readiness,
      description: 'Weak academic foundation may limit placement opportunities',
    },
    {
      category: 'Problem Solving',
      score: 1 - indices.problem_solving,
      description: 'Weak problem-solving skills may affect technical interviews',
    },
    {
      category: 'Communication',
      score: 1 - indices.cognitive_flexibility,
      description: 'Weak communication skills may limit non-technical roles',
    },
    {
      category: 'Persistence',
      score: 1 - indices.cognitive_persistence,
      description: 'Low persistence may affect long-term career growth',
    },
  ];
  
  // Sort by score (highest risk first)
  risks.sort((a, b) => b.score - a.score);
  
  return risks[0];
}
