/**
 * B.Sc Biotechnology Year 2 Analytics Engine
 * Computes analytics for second-year biotechnology students
 * Focus: Specialization, Research Readiness, Competitive Positioning, Skill Building
 */

export interface BScBioY2Signals {
  // S1: Specialization Discovery
  specialization_clarity: number;
  molecular_biology_affinity: number;
  biochemistry_affinity: number;
  microbiology_affinity: number;
  applied_biotech_affinity: number;
  bioinformatics_affinity: number;
  theoretical_orientation: number;
  applied_orientation: number;
  computational_orientation: number;
  depth_vs_breadth_preference: number;
  interdisciplinary_interest: number;
  career_path_orientation: number;

  // S2: Research Readiness
  research_project_experience: number;
  professor_mentor_interaction: number;
  scientific_literature_reading: number;
  research_question_formulation: number;
  academic_path_commitment: number;
  scientific_writing_comfort: number;
  research_enthusiasm: number;
  research_engagement_level: number;

  // S3: Advanced Foundations
  advanced_lab_techniques_comfort: number;
  biochemistry_molecular_bio_depth: number;
  data_analysis_statistics_comfort: number;
  bioinformatics_tools_familiarity: number;
  foundation_strength_self_assessment: number;

  // S4: Skill Building Momentum
  self_learning_activity: number;
  coding_programming_skills: number;
  internship_industry_exposure: number;
  skill_investment_level: number;
  portfolio_project_building: number;
  skill_building_momentum: number;

  // S5: Competitive Positioning
  exam_preparation_intensity: number;
  mock_test_performance: number;
  top_tier_confidence: number;
  strategic_planning: number;
  stress_resilience_exams: number;
  competitive_readiness: number;

  // S6: Financial & Career Planning
  financial_pressure_level: number;
  family_support_higher_studies: number;
  stipend_acceptance: number;
  career_timeline_patience: number;
  masters_vs_job_decision_factors: number;
  job_market_awareness: number;

  // S7: Trajectory & Resilience
  academic_performance_satisfaction: number;
  biotechnology_commitment: number;
  pivot_consideration: number;
  long_term_career_vision_clarity: number;
  trajectory_health: number;
}

export interface BScBioY2Indices {
  // Specialization Profile
  specialization_clarity_index: number; // 0-100
  specialization_clarity_band: 'high' | 'moderate' | 'low';
  specialization_archetype: 'theoretical' | 'applied' | 'computational' | 'balanced';
  
  // Research Readiness Index
  research_readiness_index: number; // 0-100
  research_readiness_band: 'research-ready' | 'developing' | 'early' | 'not-yet';
  
  // Advanced Foundations Score
  advanced_foundations_score: number; // 0-100
  advanced_foundations_band: 'strong' | 'adequate' | 'shaky' | 'critical';
  
  // Skill Building Momentum
  skill_building_momentum_index: number; // 0-100
  skill_building_momentum_band: 'high' | 'moderate' | 'low';
  
  // Competitive Positioning
  competitive_readiness_index: number; // 0-100
  competitive_readiness_band: 'top-tier' | 'competitive' | 'developing' | 'needs-work';
  competitive_percentile_estimate: number; // 0-100
  
  // Financial Planning
  financial_pressure_index: number; // 0-100 (inverted for display)
  financial_pressure_band: 'low' | 'moderate' | 'high';
  
  // Academic Path Commitment
  academic_path_commitment_index: number; // 0-100
  academic_path_commitment_band: 'very-committed' | 'committed' | 'uncertain' | 'not-committed';
  
  // Trajectory Health
  trajectory_health_index: number; // 0-100
  trajectory_status: 'on-track' | 'drifting' | 'off-track';
  
  // Overall Confidence Score
  confidence_score: number; // 0-100
}

export interface BScBioY2PrimaryAnalytics {
  specialization_discovery: {
    clarity: string;
    top_areas: Array<{ area: string; affinity: number }>;
    orientation: string;
    description: string;
  };
  
  research_readiness: {
    score: number;
    band: string;
    indicators: {
      project_experience: string;
      literature_reading: string;
      scientific_writing: string;
    };
    description: string;
  };
  
  advanced_foundations: {
    score: number;
    band: string;
    strengths: string[];
    gaps: string[];
    description: string;
  };
  
  skill_building_momentum: {
    momentum_level: string;
    active_skills: string[];
    portfolio_status: string;
    description: string;
  };
  
  competitive_positioning: {
    readiness_level: string;
    exam_preparation: string;
    confidence_level: string;
    description: string;
  };
  
  financial_planning: {
    pressure_level: string;
    family_support: string;
    stipend_acceptance: string;
    description: string;
  };
  
  career_path_clarity: {
    clarity_level: string;
    masters_vs_job: string;
    timeline_patience: string;
    description: string;
  };
  
  trajectory_health: {
    status: string;
    commitment_level: string;
    pivot_consideration: string;
    description: string;
  };
}

export interface BScBioY2EnhancedAnalytics {
  specialization_roadmap: {
    if_theoretical: string[];
    if_applied: string[];
    if_computational: string[];
  };
  
  exam_preparation_timeline: {
    for_gate: {
      topics: string[];
      timeline: string;
    };
    for_csir_net: {
      topics: string[];
      timeline: string;
    };
  };
  
  risk_mitigation_plan: {
    risk_no_top_program: string;
    risk_phd_struggles: string;
    risk_no_jobs: string;
    backup_plans: string[];
  };
  
  career_recommendations: Array<{
    path: string;
    overall_score: number;
    alignment_score: number;
    feasibility_score: number;
    financial_feasibility: number;
    rationale: {
      strengths: string[];
      considerations: string[];
    };
  }>;
  
  focus_areas: Array<{
    area: string;
    priority: 'high' | 'medium' | 'low';
    rationale: string;
    action_items: string[];
  }>;
}

export interface BScBioY2Analytics {
  indices: BScBioY2Indices;
  primary_analytics: BScBioY2PrimaryAnalytics;
  enhanced_analytics: BScBioY2EnhancedAnalytics;
  confidence_score: number;
}

/**
 * Main analytics computation function
 */
export function computeBScBioY2Analytics(
  signals: BScBioY2Signals
): BScBioY2Analytics {
  // Compute indices
  const indices = computeBScBioY2Indices(signals);

  // Compute primary analytics
  const primary_analytics = computePrimaryAnalytics(signals, indices);

  // Compute enhanced analytics
  const enhanced_analytics = computeEnhancedAnalytics(signals, indices);

  // Overall confidence score
  const confidence_score = computeConfidenceScore(signals, indices);

  return {
    indices,
    primary_analytics,
    enhanced_analytics,
    confidence_score,
  };
}

/**
 * Compute all indices
 */
export function computeBScBioY2Indices(signals: BScBioY2Signals): BScBioY2Indices {
  // 1. Specialization Clarity Index
  const specialization_clarity_index = Math.round(
    (signals.specialization_clarity * 0.4 +
      signals.career_path_orientation * 0.3 +
      signals.long_term_career_vision_clarity * 0.3) *
      100
  );

  const specialization_clarity_band: 'high' | 'moderate' | 'low' =
    specialization_clarity_index >= 70
      ? 'high'
      : specialization_clarity_index >= 40
      ? 'moderate'
      : 'low';

  // Determine specialization archetype
  const theoretical_score = signals.theoretical_orientation;
  const applied_score = signals.applied_orientation;
  const computational_score = signals.computational_orientation;

  const specialization_archetype: 'theoretical' | 'applied' | 'computational' | 'balanced' =
    theoretical_score > applied_score && theoretical_score > computational_score
      ? 'theoretical'
      : applied_score > computational_score
      ? 'applied'
      : computational_score > 0.5
      ? 'computational'
      : 'balanced';

  // 2. Research Readiness Index
  const research_readiness_index = Math.round(
    (signals.research_project_experience * 0.25 +
      signals.professor_mentor_interaction * 0.2 +
      signals.scientific_literature_reading * 0.2 +
      signals.research_question_formulation * 0.15 +
      signals.scientific_writing_comfort * 0.1 +
      signals.research_enthusiasm * 0.1) *
      100
  );

  const research_readiness_band: 'research-ready' | 'developing' | 'early' | 'not-yet' =
    research_readiness_index >= 75
      ? 'research-ready'
      : research_readiness_index >= 50
      ? 'developing'
      : research_readiness_index >= 25
      ? 'early'
      : 'not-yet';

  // 3. Advanced Foundations Score
  const advanced_foundations_score = Math.round(
    (signals.advanced_lab_techniques_comfort * 0.3 +
      signals.biochemistry_molecular_bio_depth * 0.3 +
      signals.data_analysis_statistics_comfort * 0.2 +
      signals.bioinformatics_tools_familiarity * 0.1 +
      signals.foundation_strength_self_assessment * 0.1) *
      100
  );

  const advanced_foundations_band: 'strong' | 'adequate' | 'shaky' | 'critical' =
    advanced_foundations_score >= 75
      ? 'strong'
      : advanced_foundations_score >= 50
      ? 'adequate'
      : advanced_foundations_score >= 25
      ? 'shaky'
      : 'critical';

  // 4. Skill Building Momentum Index
  const skill_building_momentum_index = Math.round(
    (signals.self_learning_activity * 0.25 +
      signals.coding_programming_skills * 0.2 +
      signals.skill_investment_level * 0.2 +
      signals.portfolio_project_building * 0.15 +
      signals.internship_industry_exposure * 0.1 +
      signals.skill_building_momentum * 0.1) *
      100
  );

  const skill_building_momentum_band: 'high' | 'moderate' | 'low' =
    skill_building_momentum_index >= 70
      ? 'high'
      : skill_building_momentum_index >= 40
      ? 'moderate'
      : 'low';

  // 5. Competitive Readiness Index
  const competitive_readiness_index = Math.round(
    (signals.exam_preparation_intensity * 0.3 +
      signals.mock_test_performance * 0.25 +
      signals.top_tier_confidence * 0.2 +
      signals.strategic_planning * 0.15 +
      signals.stress_resilience_exams * 0.1) *
      100
  );

  const competitive_readiness_band: 'top-tier' | 'competitive' | 'developing' | 'needs-work' =
    competitive_readiness_index >= 75
      ? 'top-tier'
      : competitive_readiness_index >= 50
      ? 'competitive'
      : competitive_readiness_index >= 25
      ? 'developing'
      : 'needs-work';

  // Competitive percentile estimate
  const competitive_percentile_estimate = Math.round(
    (competitive_readiness_index * 0.6 +
      advanced_foundations_score * 0.3 +
      research_readiness_index * 0.1) *
      0.01
  );

  // 6. Financial Pressure Index (inverted for display)
  const financial_pressure_index = Math.round(
    (signals.financial_pressure_level * 0.5 +
      (1 - signals.family_support_higher_studies) * 0.3 +
      (1 - signals.stipend_acceptance) * 0.2) *
      100
  );

  const financial_pressure_band: 'low' | 'moderate' | 'high' =
    financial_pressure_index < 30
      ? 'low'
      : financial_pressure_index < 60
      ? 'moderate'
      : 'high';

  // 7. Academic Path Commitment Index
  const academic_path_commitment_index = Math.round(
    (signals.academic_path_commitment * 0.4 +
      signals.research_enthusiasm * 0.25 +
      signals.career_timeline_patience * 0.2 +
      signals.family_support_higher_studies * 0.15) *
      100
  );

  const academic_path_commitment_band: 'very-committed' | 'committed' | 'uncertain' | 'not-committed' =
    academic_path_commitment_index >= 75
      ? 'very-committed'
      : academic_path_commitment_index >= 50
      ? 'committed'
      : academic_path_commitment_index >= 25
      ? 'uncertain'
      : 'not-committed';

  // 8. Trajectory Health Index
  const trajectory_health_index = Math.round(
    (signals.biotechnology_commitment * 0.3 +
      signals.academic_performance_satisfaction * 0.25 +
      (1 - signals.pivot_consideration) * 0.2 +
      signals.long_term_career_vision_clarity * 0.15 +
      signals.trajectory_health * 0.1) *
      100
  );

  const trajectory_status: 'on-track' | 'drifting' | 'off-track' =
    trajectory_health_index >= 70
      ? 'on-track'
      : trajectory_health_index >= 40
      ? 'drifting'
      : 'off-track';

  // 9. Overall Confidence Score
  const confidence_score = Math.round(
    (specialization_clarity_index * 0.2 +
      research_readiness_index * 0.2 +
      advanced_foundations_score * 0.2 +
      competitive_readiness_index * 0.15 +
      skill_building_momentum_index * 0.15 +
      trajectory_health_index * 0.1) *
      0.01
  );

  return {
    specialization_clarity_index,
    specialization_clarity_band,
    specialization_archetype,
    research_readiness_index,
    research_readiness_band,
    advanced_foundations_score,
    advanced_foundations_band,
    skill_building_momentum_index,
    skill_building_momentum_band,
    competitive_readiness_index,
    competitive_readiness_band,
    competitive_percentile_estimate,
    financial_pressure_index,
    financial_pressure_band,
    academic_path_commitment_index,
    academic_path_commitment_band,
    trajectory_health_index,
    trajectory_status,
    confidence_score,
  };
}

/**
 * Compute primary analytics (8 cards)
 */
function computePrimaryAnalytics(
  signals: BScBioY2Signals,
  indices: BScBioY2Indices
): BScBioY2PrimaryAnalytics {
  return {
    specialization_discovery: generateSpecializationDiscovery(signals, indices),
    research_readiness: generateResearchReadiness(signals, indices),
    advanced_foundations: generateAdvancedFoundations(signals, indices),
    skill_building_momentum: generateSkillBuildingMomentum(signals, indices),
    competitive_positioning: generateCompetitivePositioning(signals, indices),
    financial_planning: generateFinancialPlanning(signals, indices),
    career_path_clarity: generateCareerPathClarity(signals, indices),
    trajectory_health: generateTrajectoryHealth(signals, indices),
  };
}

/**
 * Compute enhanced analytics
 */
function computeEnhancedAnalytics(
  signals: BScBioY2Signals,
  indices: BScBioY2Indices
): BScBioY2EnhancedAnalytics {
  return {
    specialization_roadmap: generateSpecializationRoadmap(signals, indices),
    exam_preparation_timeline: generateExamPreparationTimeline(signals, indices),
    risk_mitigation_plan: generateRiskMitigationPlan(signals, indices),
    career_recommendations: generateCareerRecommendations(signals, indices),
    focus_areas: generateFocusAreas(signals, indices),
  };
}

/**
 * Compute overall confidence score
 */
function computeConfidenceScore(
  signals: BScBioY2Signals,
  indices: BScBioY2Indices
): number {
  return indices.confidence_score;
}

// Helper functions for generating analytics descriptions
function generateSpecializationDiscovery(
  signals: BScBioY2Signals,
  indices: BScBioY2Indices
): BScBioY2PrimaryAnalytics['specialization_discovery'] {
  const topAreas = [
    { area: 'Molecular Biology & Genetics', affinity: signals.molecular_biology_affinity },
    { area: 'Biochemistry & Enzymology', affinity: signals.biochemistry_affinity },
    { area: 'Microbiology & Fermentation', affinity: signals.microbiology_affinity },
    { area: 'Applied Biotechnology', affinity: signals.applied_biotech_affinity },
    { area: 'Bioinformatics', affinity: signals.bioinformatics_affinity },
  ]
    .sort((a, b) => b.affinity - a.affinity)
    .slice(0, 3)
    .map(a => ({ area: a.area, affinity: Math.round(a.affinity * 100) }));

  const orientation =
    indices.specialization_archetype === 'theoretical'
      ? 'Theoretical focus on understanding mechanisms'
      : indices.specialization_archetype === 'applied'
      ? 'Applied focus on solving real-world problems'
      : indices.specialization_archetype === 'computational'
      ? 'Computational focus on bioinformatics and modeling'
      : 'Balanced approach across theoretical and applied';

  return {
    clarity: indices.specialization_clarity_band === 'high' 
      ? 'Clear specialization direction' 
      : indices.specialization_clarity_band === 'moderate'
      ? 'Emerging specialization interests'
      : 'Exploring different areas',
    top_areas: topAreas,
    orientation,
    description: `Your specialization profile shows ${indices.specialization_clarity_band} clarity with a ${orientation.toLowerCase()}.`,
  };
}

function generateResearchReadiness(
  signals: BScBioY2Signals,
  indices: BScBioY2Indices
): BScBioY2PrimaryAnalytics['research_readiness'] {
  return {
    score: indices.research_readiness_index,
    band: indices.research_readiness_band,
    indicators: {
      project_experience: signals.research_project_experience > 0.7 ? 'Active research involvement' : signals.research_project_experience > 0.3 ? 'Some research experience' : 'Limited research experience',
      literature_reading: signals.scientific_literature_reading > 0.7 ? 'Regular paper reading' : signals.scientific_literature_reading > 0.3 ? 'Occasional reading' : 'Rarely reads papers',
      scientific_writing: signals.scientific_writing_comfort > 0.7 ? 'Comfortable with writing' : signals.scientific_writing_comfort > 0.3 ? 'Developing skills' : 'Needs practice',
    },
    description: `Your research readiness is ${indices.research_readiness_band}, indicating ${indices.research_readiness_band === 'research-ready' ? 'strong preparation for research' : indices.research_readiness_band === 'developing' ? 'ongoing development' : 'early stage'}.`,
  };
}

function generateAdvancedFoundations(
  signals: BScBioY2Signals,
  indices: BScBioY2Indices
): BScBioY2PrimaryAnalytics['advanced_foundations'] {
  const strengths: string[] = [];
  const gaps: string[] = [];

  if (signals.advanced_lab_techniques_comfort > 0.7) {
    strengths.push('Advanced lab techniques');
  } else if (signals.advanced_lab_techniques_comfort < 0.4) {
    gaps.push('Advanced lab techniques');
  }

  if (signals.biochemistry_molecular_bio_depth > 0.7) {
    strengths.push('Biochemistry & molecular biology');
  } else if (signals.biochemistry_molecular_bio_depth < 0.4) {
    gaps.push('Biochemistry & molecular biology depth');
  }

  if (signals.data_analysis_statistics_comfort > 0.7) {
    strengths.push('Data analysis & statistics');
  } else if (signals.data_analysis_statistics_comfort < 0.4) {
    gaps.push('Data analysis skills');
  }

  if (signals.bioinformatics_tools_familiarity > 0.7) {
    strengths.push('Bioinformatics tools');
  } else if (signals.bioinformatics_tools_familiarity < 0.4) {
    gaps.push('Bioinformatics tools');
  }

  return {
    score: indices.advanced_foundations_score,
    band: indices.advanced_foundations_band,
    strengths: strengths.length > 0 ? strengths : ['Building foundation'],
    gaps: gaps.length > 0 ? gaps : ['Continue strengthening'],
    description: `Your advanced foundations are ${indices.advanced_foundations_band}, with ${strengths.length > 0 ? 'strengths in ' + strengths.join(', ') : 'ongoing development'}.`,
  };
}

function generateSkillBuildingMomentum(
  signals: BScBioY2Signals,
  indices: BScBioY2Indices
): BScBioY2PrimaryAnalytics['skill_building_momentum'] {
  const activeSkills: string[] = [];
  if (signals.coding_programming_skills > 0.5) activeSkills.push('Programming');
  if (signals.bioinformatics_tools_familiarity > 0.5) activeSkills.push('Bioinformatics');
  if (signals.advanced_lab_techniques_comfort > 0.5) activeSkills.push('Lab techniques');
  if (signals.scientific_writing_comfort > 0.5) activeSkills.push('Scientific writing');

  return {
    momentum_level: indices.skill_building_momentum_band,
    active_skills: activeSkills.length > 0 ? activeSkills : ['Exploring skills'],
    portfolio_status: signals.portfolio_project_building > 0.7 ? 'Active portfolio building' : signals.portfolio_project_building > 0.3 ? 'Started portfolio' : 'Not building portfolio',
    description: `Your skill building momentum is ${indices.skill_building_momentum_band}, with focus on ${activeSkills.length > 0 ? activeSkills.join(', ') : 'skill development'}.`,
  };
}

function generateCompetitivePositioning(
  signals: BScBioY2Signals,
  indices: BScBioY2Indices
): BScBioY2PrimaryAnalytics['competitive_positioning'] {
  return {
    readiness_level: indices.competitive_readiness_band,
    exam_preparation: signals.exam_preparation_intensity > 0.7 ? 'Intensive preparation' : signals.exam_preparation_intensity > 0.3 ? 'Moderate preparation' : 'Light preparation',
    confidence_level: signals.top_tier_confidence > 0.7 ? 'Very confident' : signals.top_tier_confidence > 0.3 ? 'Moderately confident' : 'Uncertain',
    description: `Your competitive positioning is ${indices.competitive_readiness_band}, with ${signals.exam_preparation_intensity > 0.7 ? 'intensive' : 'moderate'} exam preparation.`,
  };
}

function generateFinancialPlanning(
  signals: BScBioY2Signals,
  indices: BScBioY2Indices
): BScBioY2PrimaryAnalytics['financial_planning'] {
  return {
    pressure_level: indices.financial_pressure_band,
    family_support: signals.family_support_higher_studies > 0.7 ? 'Very supportive' : signals.family_support_higher_studies > 0.3 ? 'Somewhat supportive' : 'Limited support',
    stipend_acceptance: signals.stipend_acceptance > 0.7 ? 'Willing to accept' : signals.stipend_acceptance > 0.3 ? 'Conditional acceptance' : 'Prefer better support',
    description: `Financial pressure is ${indices.financial_pressure_band}, with ${signals.family_support_higher_studies > 0.7 ? 'strong' : 'moderate'} family support.`,
  };
}

function generateCareerPathClarity(
  signals: BScBioY2Signals,
  indices: BScBioY2Indices
): BScBioY2PrimaryAnalytics['career_path_clarity'] {
  const mastersVsJob = 
    signals.academic_path_commitment > 0.7 && signals.research_enthusiasm > 0.6
      ? 'Strongly leaning toward M.Sc/PhD'
      : signals.academic_path_commitment < 0.3 || signals.financial_pressure_level > 0.7
      ? 'Considering job options'
      : 'Exploring both paths';

  return {
    clarity_level: indices.academic_path_commitment_band,
    masters_vs_job: mastersVsJob,
    timeline_patience: signals.career_timeline_patience > 0.7 ? 'Patient with long timeline' : signals.career_timeline_patience > 0.3 ? 'Moderately patient' : 'Want to start earning',
    description: `Career path clarity is ${indices.academic_path_commitment_band}, ${mastersVsJob.toLowerCase()}.`,
  };
}

function generateTrajectoryHealth(
  signals: BScBioY2Signals,
  indices: BScBioY2Indices
): BScBioY2PrimaryAnalytics['trajectory_health'] {
  return {
    status: indices.trajectory_status,
    commitment_level: signals.biotechnology_commitment > 0.7 ? 'Very committed' : signals.biotechnology_commitment > 0.3 ? 'Committed' : 'Uncertain',
    pivot_consideration: signals.pivot_consideration > 0.7 ? 'Actively considering pivot' : signals.pivot_consideration > 0.3 ? 'Briefly considered' : 'Staying in biotechnology',
    description: `Your trajectory is ${indices.trajectory_status}, with ${signals.biotechnology_commitment > 0.7 ? 'strong' : 'moderate'} commitment to biotechnology.`,
  };
}

// Enhanced analytics generators
function generateSpecializationRoadmap(
  signals: BScBioY2Signals,
  indices: BScBioY2Indices
): BScBioY2EnhancedAnalytics['specialization_roadmap'] {
  return {
    if_theoretical: [
      'Focus on molecular mechanisms and pathways',
      'Build strong foundation in biochemistry',
      'Consider research-oriented M.Sc programs',
      'Develop scientific writing skills',
    ],
    if_applied: [
      'Gain industry exposure through internships',
      'Build practical lab skills',
      'Consider applied M.Sc or industry jobs',
      'Network with biotech professionals',
    ],
    if_computational: [
      'Strengthen programming skills (Python, R)',
      'Learn bioinformatics tools and databases',
      'Consider computational biology programs',
      'Build portfolio of computational projects',
    ],
  };
}

function generateExamPreparationTimeline(
  signals: BScBioY2Signals,
  indices: BScBioY2Indices
): BScBioY2EnhancedAnalytics['exam_preparation_timeline'] {
  return {
    for_gate: {
      topics: ['Biochemistry', 'Molecular Biology', 'Microbiology', 'Biotechnology'],
      timeline: indices.competitive_readiness_index >= 70 ? '6-8 months' : '10-12 months',
    },
    for_csir_net: {
      topics: ['Life Sciences', 'Biochemistry', 'Molecular Biology', 'Cell Biology'],
      timeline: indices.competitive_readiness_index >= 70 ? '8-10 months' : '12-15 months',
    },
  };
}

function generateRiskMitigationPlan(
  signals: BScBioY2Signals,
  indices: BScBioY2Indices
): BScBioY2EnhancedAnalytics['risk_mitigation_plan'] {
  return {
    risk_no_top_program: 'Consider tier-2 programs or industry R&D positions',
    risk_phd_struggles: 'Build strong M.Sc foundation, consider industry after M.Sc',
    risk_no_jobs: 'Develop diverse skills (bioinformatics, data analysis), consider startups',
    backup_plans: [
      'Industry internships during M.Sc',
      'Skill diversification (coding, data science)',
      'Consider alternative career paths',
      'Build strong network in biotech industry',
    ],
  };
}

function generateCareerRecommendations(
  signals: BScBioY2Signals,
  indices: BScBioY2Indices
): BScBioY2EnhancedAnalytics['career_recommendations'] {
  const recommendations = [];

  // M.Sc Research Path
  if (signals.academic_path_commitment > 0.6 && signals.research_enthusiasm > 0.6) {
    recommendations.push({
      path: 'M.Sc → PhD (Research)',
      overall_score: Math.round((indices.academic_path_commitment_index + indices.research_readiness_index) / 2),
      alignment_score: indices.research_readiness_index,
      feasibility_score: indices.advanced_foundations_score,
      financial_feasibility: 100 - indices.financial_pressure_index,
      rationale: {
        strengths: ['Strong research interest', 'Academic commitment', 'Research readiness'],
        considerations: ['Long timeline', 'Financial planning needed'],
      },
    });
  }

  // Industry R&D Path
  if (signals.applied_orientation > 0.6 || signals.internship_industry_exposure > 0.5) {
    recommendations.push({
      path: 'M.Sc → Industry R&D',
      overall_score: Math.round((signals.applied_orientation * 100 + indices.skill_building_momentum_index) / 2),
      alignment_score: Math.round(signals.applied_orientation * 100),
      feasibility_score: indices.skill_building_momentum_index,
      financial_feasibility: 100 - indices.financial_pressure_index,
      rationale: {
        strengths: ['Applied orientation', 'Industry exposure', 'Skill building'],
        considerations: ['Competitive job market', 'Need strong skills'],
      },
    });
  }

  // Job Path
  if (signals.financial_pressure_level > 0.7 || signals.career_timeline_patience < 0.3) {
    recommendations.push({
      path: 'Direct Job Entry',
      overall_score: Math.round((indices.skill_building_momentum_index + (100 - indices.financial_pressure_index)) / 2),
      alignment_score: Math.round((100 - signals.financial_pressure_level) * 100),
      feasibility_score: indices.skill_building_momentum_index,
      financial_feasibility: 100 - indices.financial_pressure_index,
      rationale: {
        strengths: ['Financial urgency', 'Skill development', 'Early career start'],
        considerations: ['Limited growth without M.Sc', 'Competitive entry-level market'],
      },
    });
  }

  return recommendations.sort((a, b) => b.overall_score - a.overall_score).slice(0, 3);
}

function generateFocusAreas(
  signals: BScBioY2Signals,
  indices: BScBioY2Indices
): BScBioY2EnhancedAnalytics['focus_areas'] {
  const areas: BScBioY2EnhancedAnalytics['focus_areas'] = [];

  if (indices.advanced_foundations_score < 50) {
    areas.push({
      area: 'Strengthen Advanced Foundations',
      priority: 'high' as const,
      rationale: 'Foundation gaps need immediate attention',
      action_items: [
        'Review biochemistry and molecular biology fundamentals',
        'Practice advanced lab techniques',
        'Improve data analysis skills',
      ],
    });
  }

  if (indices.research_readiness_index < 50 && signals.academic_path_commitment > 0.5) {
    areas.push({
      area: 'Build Research Readiness',
      priority: 'high' as const,
      rationale: 'Research skills needed for academic path',
      action_items: [
        'Start reading scientific papers regularly',
        'Seek research project opportunities',
        'Improve scientific writing',
      ],
    });
  }

  if (indices.competitive_readiness_index < 50) {
    areas.push({
      area: 'Enhance Competitive Exam Preparation',
      priority: 'medium' as const,
      rationale: 'Competitive positioning needs improvement',
      action_items: [
        'Create strategic exam preparation plan',
        'Take regular mock tests',
        'Focus on weak subject areas',
      ],
    });
  }

  if (indices.skill_building_momentum_index < 50) {
    areas.push({
      area: 'Accelerate Skill Building',
      priority: 'medium' as const,
      rationale: 'Skill development momentum is low',
      action_items: [
        'Set up regular skill-building schedule',
        'Build portfolio of projects',
        'Seek internship opportunities',
      ],
    });
  }

  return areas;
}
