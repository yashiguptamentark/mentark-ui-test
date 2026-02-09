/**
 * ENGINEERING YEAR 2 ANALYTICS ENGINE
 * 
 * Computes Year 2 analytics for Engineering students (CSE, ME, ECE, EE).
 * Works with generic cognitive and academic indices from /api/analytics/page1
 * 
 * Year 2 Focus: Skill building, specialization discovery, capability testing, exposure
 */

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface EngineeringY2Signals {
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

export interface EngineeringY2Analytics {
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
  
  specialization_readiness: {
    score: number;
    band: 'high' | 'moderate' | 'low';
    clarity: number;
    exploration_comfort: number;
    recommendations: string[];
  };
  
  skill_building_momentum: {
    score: number;
    band: 'strong' | 'developing' | 'needs_acceleration';
    technical_skills: number;
    problem_solving_skills: number;
    practical_application: number;
  };
  
  capability_profile: {
    theoretical_strength: number;
    practical_strength: number;
    analytical_strength: number;
    creative_strength: number;
    dominant_archetype: 'theorist' | 'practitioner' | 'analyst' | 'innovator' | 'balanced';
  };
  
  exposure_readiness: {
    score: number;
    band: 'ready' | 'preparing' | 'not_ready';
    internship_readiness: number;
    project_readiness: number;
    competition_readiness: number;
  };
  
  career_clusters_preview: Array<{
    cluster_id: string;
    name: string;
    fit_score: number;
    access_friction: 'low' | 'medium' | 'high';
    why_fit: string[];
  }>;
  
  primary_risk: {
    category: string;
    score: number;
    description: string;
  };
}

/**
 * Compute Engineering Year 2 analytics from generic indices
 */
export function computeEngineeringY2Analytics(
  signals: EngineeringY2Signals,
  branch: 'CSE' | 'ME' | 'ECE' | 'EE' = 'CSE'
): EngineeringY2Analytics {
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
  
  // Compute specialization readiness
  const specializationReadiness = computeSpecializationReadiness(indices);
  
  // Compute skill building momentum
  const skillBuildingMomentum = computeSkillBuildingMomentum(indices);
  
  // Compute capability profile
  const capabilityProfile = computeCapabilityProfile(indices);
  
  // Compute exposure readiness
  const exposureReadiness = computeExposureReadiness(indices);
  
  // Compute career clusters preview
  const careerClustersPreview = computeCareerClustersPreview(indices, branch);
  
  // Identify primary risk
  const primaryRisk = identifyPrimaryRisk(indices, specializationReadiness);
  
  return {
    indices,
    specialization_readiness: specializationReadiness,
    skill_building_momentum: skillBuildingMomentum,
    capability_profile: capabilityProfile,
    exposure_readiness: exposureReadiness,
    career_clusters_preview: careerClustersPreview,
    primary_risk: primaryRisk,
  };
}

/**
 * Compute specialization readiness
 */
function computeSpecializationReadiness(
  indices: EngineeringY2Analytics['indices']
): EngineeringY2Analytics['specialization_readiness'] {
  const score = (
    indices.cognitive_flexibility * 0.3 +
    indices.cognitive_depth * 0.3 +
    indices.academic_readiness * 0.2 +
    indices.subject_mastery * 0.2
  );
  
  let band: 'high' | 'moderate' | 'low';
  if (score >= 0.7) band = 'high';
  else if (score >= 0.5) band = 'moderate';
  else band = 'low';
  
  const clarity = indices.cognitive_structuring;
  const explorationComfort = indices.cognitive_flexibility;
  
  const recommendations: string[] = [];
  if (clarity < 0.5) {
    recommendations.push('Explore different specialization areas');
  }
  if (explorationComfort < 0.5) {
    recommendations.push('Build comfort with exploring new areas');
  }
  if (indices.subject_mastery < 0.5) {
    recommendations.push('Deepen understanding in core subjects');
  }
  
  return {
    score,
    band,
    clarity,
    exploration_comfort: explorationComfort,
    recommendations: recommendations.length > 0 ? recommendations : ['Continue exploring'],
  };
}

/**
 * Compute skill building momentum
 */
function computeSkillBuildingMomentum(
  indices: EngineeringY2Analytics['indices']
): EngineeringY2Analytics['skill_building_momentum'] {
  const score = (
    indices.problem_solving * 0.3 +
    indices.learning_stability * 0.3 +
    indices.cognitive_persistence * 0.2 +
    indices.subject_mastery * 0.2
  );
  
  let band: 'strong' | 'developing' | 'needs_acceleration';
  if (score >= 0.7) band = 'strong';
  else if (score >= 0.5) band = 'developing';
  else band = 'needs_acceleration';
  
  const technicalSkills = (indices.academic_readiness + indices.subject_mastery) / 2;
  const problemSolvingSkills = indices.problem_solving;
  const practicalApplication = (indices.problem_solving + indices.cognitive_flexibility) / 2;
  
  return {
    score,
    band,
    technical_skills: technicalSkills,
    problem_solving_skills: problemSolvingSkills,
    practical_application: practicalApplication,
  };
}

/**
 * Compute capability profile
 */
function computeCapabilityProfile(
  indices: EngineeringY2Analytics['indices']
): EngineeringY2Analytics['capability_profile'] {
  const theoreticalStrength = (indices.cognitive_depth + indices.conceptual_integration) / 2;
  const practicalStrength = (indices.problem_solving + indices.cognitive_flexibility) / 2;
  const analyticalStrength = (indices.cognitive_depth + indices.problem_solving) / 2;
  const creativeStrength = (indices.cognitive_flexibility + indices.cognitive_speed) / 2;
  
  // Determine dominant archetype
  const scores = {
    theorist: theoreticalStrength,
    practitioner: practicalStrength,
    analyst: analyticalStrength,
    innovator: creativeStrength,
  };
  
  const maxScore = Math.max(...Object.values(scores));
  const minScore = Math.min(...Object.values(scores));
  const range = maxScore - minScore;
  
  let dominantArchetype: 'theorist' | 'practitioner' | 'analyst' | 'innovator' | 'balanced';
  if (range < 0.2) {
    dominantArchetype = 'balanced';
  } else {
    const maxKey = Object.entries(scores).find(([_, v]) => v === maxScore)?.[0];
    dominantArchetype = (maxKey as any) || 'balanced';
  }
  
  return {
    theoretical_strength: theoreticalStrength,
    practical_strength: practicalStrength,
    analytical_strength: analyticalStrength,
    creative_strength: creativeStrength,
    dominant_archetype: dominantArchetype,
  };
}

/**
 * Compute exposure readiness
 */
function computeExposureReadiness(
  indices: EngineeringY2Analytics['indices']
): EngineeringY2Analytics['exposure_readiness'] {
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
  
  const internshipReadiness = (indices.academic_readiness + indices.problem_solving) / 2;
  const projectReadiness = (indices.problem_solving + indices.cognitive_flexibility) / 2;
  const competitionReadiness = (indices.problem_solving + indices.cognitive_persistence) / 2;
  
  return {
    score,
    band,
    internship_readiness: internshipReadiness,
    project_readiness: projectReadiness,
    competition_readiness: competitionReadiness,
  };
}

/**
 * Compute career clusters preview (simplified version for Y2)
 */
function computeCareerClustersPreview(
  indices: EngineeringY2Analytics['indices'],
  branch: 'CSE' | 'ME' | 'ECE' | 'EE'
): EngineeringY2Analytics['career_clusters_preview'] {
  const clusters: EngineeringY2Analytics['career_clusters_preview'] = [];
  
  // Get branch-specific clusters (simplified from Y3)
  if (branch === 'CSE') {
    clusters.push({
      cluster_id: 'software_engineering',
      name: 'Software Engineering',
      fit_score: (indices.academic_readiness + indices.problem_solving) / 2,
      access_friction: 'low',
      why_fit: ['Strong technical foundation', 'Problem-solving ability'],
    });
    clusters.push({
      cluster_id: 'data_science',
      name: 'Data Science',
      fit_score: (indices.academic_readiness + indices.cognitive_depth) / 2,
      access_friction: 'medium',
      why_fit: ['Analytical thinking', 'Mathematical foundation'],
    });
  } else if (branch === 'ME') {
    clusters.push({
      cluster_id: 'design_engineering',
      name: 'Design & Manufacturing',
      fit_score: (indices.academic_readiness + indices.conceptual_integration) / 2,
      access_friction: 'low',
      why_fit: ['Design thinking', 'Technical foundation'],
    });
  } else if (branch === 'ECE' || branch === 'EE') {
    clusters.push({
      cluster_id: 'embedded_systems',
      name: 'Embedded Systems & IoT',
      fit_score: (indices.academic_readiness + indices.problem_solving) / 2,
      access_friction: 'low',
      why_fit: ['Hardware knowledge', 'System integration'],
    });
  }
  
  // Sort by fit score
  clusters.sort((a, b) => b.fit_score - a.fit_score);
  
  return clusters.slice(0, 3);
}

/**
 * Identify primary risk
 */
function identifyPrimaryRisk(
  indices: EngineeringY2Analytics['indices'],
  specializationReadiness: EngineeringY2Analytics['specialization_readiness']
): EngineeringY2Analytics['primary_risk'] {
  const risks = [
    {
      category: 'Specialization Clarity',
      score: 1 - specializationReadiness.clarity,
      description: 'Low clarity on specialization may delay skill development',
    },
    {
      category: 'Skill Building',
      score: 1 - indices.problem_solving,
      description: 'Weak problem-solving skills may limit technical growth',
    },
    {
      category: 'Academic Foundation',
      score: 1 - indices.academic_readiness,
      description: 'Weak academic foundation may affect advanced coursework',
    },
  ];
  
  // Sort by score (highest risk first)
  risks.sort((a, b) => b.score - a.score);
  
  return risks[0];
}
