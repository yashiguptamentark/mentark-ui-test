/**
 * B.Sc Biotechnology Year 2 AI Context Builder
 * 
 * Builds rich, structured context for AI prompts from B.Sc Biotechnology Year 2 analytics.
 * Converts raw signals and analytics into meaningful, contextual information.
 */

import { BScBioY2Analytics, BScBioY2Signals } from '../analytics/bsc-bio-y2-analytics';

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface BScBioY2AIContext {
  specialization_profile: {
    specialization_clarity_band: 'high' | 'moderate' | 'low';
    specialization_archetype: 'theoretical' | 'applied' | 'computational' | 'balanced';
    top_areas: Array<{ area: string; affinity: number }>;
    theoretical_orientation: 'strong' | 'moderate' | 'weak';
    applied_orientation: 'strong' | 'moderate' | 'weak';
    computational_orientation: 'strong' | 'moderate' | 'weak';
  };
  research_readiness_profile: {
    research_readiness_band: 'research-ready' | 'developing' | 'early' | 'not-yet';
    project_experience: 'active' | 'some' | 'limited' | 'none';
    literature_reading: 'regular' | 'occasional' | 'rare';
    scientific_writing: 'comfortable' | 'developing' | 'needs_practice';
    mentorship_activity: 'proactive' | 'moderate' | 'passive';
    academic_path_commitment: 'very-committed' | 'committed' | 'uncertain' | 'not-committed';
  };
  advanced_foundations_profile: {
    advanced_foundations_band: 'strong' | 'adequate' | 'shaky' | 'critical';
    lab_techniques_comfort: 'high' | 'moderate' | 'low';
    biochemistry_depth: 'strong' | 'good' | 'adequate' | 'weak';
    data_analysis_comfort: 'high' | 'moderate' | 'low';
    bioinformatics_familiarity: 'high' | 'moderate' | 'low';
  };
  skill_building_profile: {
    skill_building_momentum_band: 'high' | 'moderate' | 'low';
    self_learning_activity: 'high' | 'moderate' | 'low';
    coding_proficiency: 'proficient' | 'basic' | 'beginner' | 'none';
    portfolio_status: 'active' | 'started' | 'planning' | 'none';
    internship_exposure: 'completed' | 'applying' | 'planning' | 'none';
  };
  competitive_profile: {
    competitive_readiness_band: 'top-tier' | 'competitive' | 'developing' | 'needs-work';
    exam_preparation_intensity: 'intensive' | 'moderate' | 'light' | 'none';
    mock_test_performance: 'above_average' | 'average' | 'below_average' | 'none';
    confidence_level: 'very_confident' | 'moderately_confident' | 'uncertain' | 'not_confident';
    stress_resilience: 'high' | 'moderate' | 'low';
  };
  financial_profile: {
    financial_pressure_band: 'low' | 'moderate' | 'high';
    family_support: 'very_supportive' | 'somewhat_supportive' | 'limited' | 'not_supportive';
    stipend_acceptance: 'willing' | 'conditional' | 'prefer_better';
    career_timeline_patience: 'very_patient' | 'moderately_patient' | 'somewhat_impatient' | 'want_earning';
  };
  trajectory_profile: {
    trajectory_status: 'on-track' | 'drifting' | 'off-track';
    biotechnology_commitment: 'very_committed' | 'committed' | 'uncertain' | 'planning_switch';
    pivot_consideration: 'none' | 'briefly_considered' | 'actively_considering' | 'definitely_pivoting';
    long_term_vision_clarity: 'very_clear' | 'somewhat_clear' | 'uncertain' | 'not_clear';
  };
  year_context: {
    year: 2;
    emphasis: 'Specialization, Research Readiness, Competitive Positioning';
    key_question: 'How ready are you for specialization and competitive exams?';
  };
  confidence_score: number; // Meta-signal: reliability of diagnosis
}

// =====================================================
// HELPER FUNCTIONS
// =====================================================

function getBand(value: number): 'low' | 'moderate' | 'high' {
  if (value < 0.33) return 'low';
  if (value < 0.67) return 'moderate';
  return 'high';
}

function getOrientationStrength(value: number): 'strong' | 'moderate' | 'weak' {
  if (value > 0.67) return 'strong';
  if (value > 0.33) return 'moderate';
  return 'weak';
}

function getProjectExperience(value: number): 'active' | 'some' | 'limited' | 'none' {
  if (value > 0.7) return 'active';
  if (value > 0.5) return 'some';
  if (value > 0.2) return 'limited';
  return 'none';
}

function getLiteratureReading(value: number): 'regular' | 'occasional' | 'rare' {
  if (value > 0.7) return 'regular';
  if (value > 0.3) return 'occasional';
  return 'rare';
}

function getScientificWriting(value: number): 'comfortable' | 'developing' | 'needs_practice' {
  if (value > 0.7) return 'comfortable';
  if (value > 0.3) return 'developing';
  return 'needs_practice';
}

function getMentorshipActivity(value: number): 'proactive' | 'moderate' | 'passive' {
  if (value > 0.67) return 'proactive';
  if (value > 0.33) return 'moderate';
  return 'passive';
}

function getLabTechniquesComfort(value: number): 'high' | 'moderate' | 'low' {
  if (value > 0.67) return 'high';
  if (value > 0.33) return 'moderate';
  return 'low';
}

function getBiochemistryDepth(value: number): 'strong' | 'good' | 'adequate' | 'weak' {
  if (value > 0.75) return 'strong';
  if (value > 0.5) return 'good';
  if (value > 0.25) return 'adequate';
  return 'weak';
}

function getCodingProficiency(value: number): 'proficient' | 'basic' | 'beginner' | 'none' {
  if (value > 0.7) return 'proficient';
  if (value > 0.4) return 'basic';
  if (value > 0.1) return 'beginner';
  return 'none';
}

function getPortfolioStatus(value: number): 'active' | 'started' | 'planning' | 'none' {
  if (value > 0.7) return 'active';
  if (value > 0.3) return 'started';
  if (value > 0.1) return 'planning';
  return 'none';
}

function getInternshipExposure(value: number): 'completed' | 'applying' | 'planning' | 'none' {
  if (value > 0.7) return 'completed';
  if (value > 0.5) return 'applying';
  if (value > 0.2) return 'planning';
  return 'none';
}

function getExamPreparationIntensity(value: number): 'intensive' | 'moderate' | 'light' | 'none' {
  if (value > 0.7) return 'intensive';
  if (value > 0.3) return 'moderate';
  if (value > 0.1) return 'light';
  return 'none';
}

function getMockTestPerformance(value: number): 'above_average' | 'average' | 'below_average' | 'none' {
  if (value > 0.67) return 'above_average';
  if (value > 0.33) return 'average';
  if (value > 0) return 'below_average';
  return 'none';
}

function getConfidenceLevel(value: number): 'very_confident' | 'moderately_confident' | 'uncertain' | 'not_confident' {
  if (value > 0.7) return 'very_confident';
  if (value > 0.3) return 'moderately_confident';
  if (value > 0.1) return 'uncertain';
  return 'not_confident';
}

function getFamilySupport(value: number): 'very_supportive' | 'somewhat_supportive' | 'limited' | 'not_supportive' {
  if (value > 0.7) return 'very_supportive';
  if (value > 0.3) return 'somewhat_supportive';
  if (value > 0.1) return 'limited';
  return 'not_supportive';
}

function getStipendAcceptance(value: number): 'willing' | 'conditional' | 'prefer_better' {
  if (value > 0.7) return 'willing';
  if (value > 0.3) return 'conditional';
  return 'prefer_better';
}

function getTimelinePatience(value: number): 'very_patient' | 'moderately_patient' | 'somewhat_impatient' | 'want_earning' {
  if (value > 0.7) return 'very_patient';
  if (value > 0.3) return 'moderately_patient';
  if (value > 0.1) return 'somewhat_impatient';
  return 'want_earning';
}

function getCommitmentLevel(value: number): 'very_committed' | 'committed' | 'uncertain' | 'planning_switch' {
  if (value > 0.7) return 'very_committed';
  if (value > 0.3) return 'committed';
  if (value > 0.1) return 'uncertain';
  return 'planning_switch';
}

function getPivotConsideration(value: number): 'none' | 'briefly_considered' | 'actively_considering' | 'definitely_pivoting' {
  if (value < 0.2) return 'none';
  if (value < 0.4) return 'briefly_considered';
  if (value < 0.7) return 'actively_considering';
  return 'definitely_pivoting';
}

function getVisionClarity(value: number): 'very_clear' | 'somewhat_clear' | 'uncertain' | 'not_clear' {
  if (value > 0.7) return 'very_clear';
  if (value > 0.3) return 'somewhat_clear';
  if (value > 0.1) return 'uncertain';
  return 'not_clear';
}

// =====================================================
// MAIN CONTEXT BUILDER
// =====================================================

/**
 * Build AI context from B.Sc Biotechnology Year 2 analytics
 */
export function buildBScBioY2AIContext(
  analytics: BScBioY2Analytics,
  signals: BScBioY2Signals
): BScBioY2AIContext {
  const { indices, primary_analytics } = analytics;

  // Specialization Profile
  const specialization_profile = {
    specialization_clarity_band: indices.specialization_clarity_band,
    specialization_archetype: indices.specialization_archetype,
    top_areas: primary_analytics.specialization_discovery.top_areas,
    theoretical_orientation: getOrientationStrength(signals.theoretical_orientation),
    applied_orientation: getOrientationStrength(signals.applied_orientation),
    computational_orientation: getOrientationStrength(signals.computational_orientation),
  };

  // Research Readiness Profile
  const research_readiness_profile = {
    research_readiness_band: indices.research_readiness_band,
    project_experience: getProjectExperience(signals.research_project_experience),
    literature_reading: getLiteratureReading(signals.scientific_literature_reading),
    scientific_writing: getScientificWriting(signals.scientific_writing_comfort),
    mentorship_activity: getMentorshipActivity(signals.professor_mentor_interaction),
    academic_path_commitment: indices.academic_path_commitment_band,
  };

  // Advanced Foundations Profile
  const advanced_foundations_profile = {
    advanced_foundations_band: indices.advanced_foundations_band,
    lab_techniques_comfort: getLabTechniquesComfort(signals.advanced_lab_techniques_comfort),
    biochemistry_depth: getBiochemistryDepth(signals.biochemistry_molecular_bio_depth),
    data_analysis_comfort: getBand(signals.data_analysis_statistics_comfort),
    bioinformatics_familiarity: getBand(signals.bioinformatics_tools_familiarity),
  };

  // Skill Building Profile
  const skill_building_profile = {
    skill_building_momentum_band: indices.skill_building_momentum_band,
    self_learning_activity: getBand(signals.self_learning_activity),
    coding_proficiency: getCodingProficiency(signals.coding_programming_skills),
    portfolio_status: getPortfolioStatus(signals.portfolio_project_building),
    internship_exposure: getInternshipExposure(signals.internship_industry_exposure),
  };

  // Competitive Profile
  const competitive_profile = {
    competitive_readiness_band: indices.competitive_readiness_band,
    exam_preparation_intensity: getExamPreparationIntensity(signals.exam_preparation_intensity),
    mock_test_performance: getMockTestPerformance(signals.mock_test_performance),
    confidence_level: getConfidenceLevel(signals.top_tier_confidence),
    stress_resilience: getBand(signals.stress_resilience_exams),
  };

  // Financial Profile
  const financial_profile = {
    financial_pressure_band: indices.financial_pressure_band,
    family_support: getFamilySupport(signals.family_support_higher_studies),
    stipend_acceptance: getStipendAcceptance(signals.stipend_acceptance),
    career_timeline_patience: getTimelinePatience(signals.career_timeline_patience),
  };

  // Trajectory Profile
  const trajectory_profile = {
    trajectory_status: indices.trajectory_status,
    biotechnology_commitment: getCommitmentLevel(signals.biotechnology_commitment),
    pivot_consideration: getPivotConsideration(signals.pivot_consideration),
    long_term_vision_clarity: getVisionClarity(signals.long_term_career_vision_clarity),
  };

  // Year Context
  const year_context = {
    year: 2 as const,
    emphasis: 'Specialization, Research Readiness, Competitive Positioning' as const,
    key_question: 'How ready are you for specialization and competitive exams?' as const,
  };

  return {
    specialization_profile,
    research_readiness_profile,
    advanced_foundations_profile,
    skill_building_profile,
    competitive_profile,
    financial_profile,
    trajectory_profile,
    year_context,
    confidence_score: indices.confidence_score / 100, // Normalize to 0-1
  };
}


