/**
 * B.Sc Computer Science Year 1 Analytics Engine
 * 
 * Computes analytics, indices, and insights for B.Sc CS Year 1 students
 * Based on signal values from answered questions
 */

// =====================================================
// INTERFACES
// =====================================================

export interface BScCsY1Signals {
  // Identity & Choice
  choice_clarity: number;
  intrinsic_interest: number;
  career_awareness_entry: number;
  identity_coherence: number;
  engineering_backup: number;

  // Computational Foundation
  logic_orientation: number;
  algorithmic_reasoning_entry: number;
  abstraction_decomposition: number;
  math_to_computation_linking: number;
  systematic_debugging: number;
  problem_structuring_entry: number;
  systems_thinking_entry: number;
  code_organization_thinking: number;
  data_structure_comprehension: number;
  recursion_understanding: number;
  oop_comprehension: number;

  // Learning Style & Cognitive
  example_dependent_learning: number;
  trial_error_preference: number;
  analogy_based_understanding: number;
  procedural_following: number;
  practice_dependence: number;
  conceptual_learning: number;
  visual_learning: number;
  syntax_reliance: number;
  syntax_processing_approach: number;
  documentation_reading_preference: number;
  experimental_learning: number;
  rote_algorithm_learning: number;
  surface_learning_pattern: number;
  assessment_driven_learning: number;
  exam_centric_focus: number;
  fragmented_understanding: number;
  avoidant_engagement: number;

  // Persistence & Resilience
  problem_persistence: number;
  confusion_tolerance: number;
  debugging_resilience: number;
  learning_patience: number;
  overwhelm_management: number;
  error_recovery: number;
  intellectual_endurance: number;
  assignment_planning: number;
  workload_management: number;
  debugging_anxiety: number;
  task_avoidance: number;
  time_pressure_sensitivity: number;
  cognitive_overload_response: number;
  decision_delay_pattern: number;

  // Career Orientation
  research_interest: number;
  industry_interest: number;
  software_engineering_interest: number;
  data_science_interest: number;
  web_dev_interest: number;
  teaching_interest: number;
  startup_interest: number;
  research_vs_industry_clarity: number;
  higher_studies_interest: number;
  self_learning_activity: number;
  career_optimism: number;

  // Financial & Practical
  financial_pressure: number;
  financial_planning: number;
  resource_access: number;
  geographic_flexibility: number;
  family_support: number;
  opportunity_accessibility: number;

  // Confidence & Self-Perception
  academic_confidence: number;
  programming_confidence: number;
  confidence_stability: number;
  peer_comparison_impact: number;
  imposter_syndrome_awareness: number;
  self_doubt_activation: number;
  learning_from_peers: number;
  comparison_anxiety: number;
  academic_judgment_trust: number;
}

export interface BScCsY1Indices {
  // Core Indices (0-100)
  computational_foundation_score: number;
  debugging_resilience_score: number;
  learning_adaptation_score: number;
  career_clarity: number;
  financial_pressure_index: number;
  intrinsic_motivation: number;
  confidence_score: number;
  resource_opportunity_score: number;

  // Derived Bands
  computational_foundation_band: 'strong' | 'building' | 'needs_work';
  debugging_resilience_band: 'high' | 'moderate' | 'low';
  learning_adaptation_band: 'advanced' | 'developing' | 'foundational';
  career_clarity_band: 'clear' | 'emerging' | 'exploring';
  financial_pressure_band: 'low' | 'moderate' | 'high';
  motivation_band: 'intrinsic' | 'mixed' | 'external';
  confidence_band: 'high' | 'moderate' | 'low';
  resource_band: 'strong' | 'adequate' | 'limited';

  // Learning Profile
  dominant_learning_style: 'conceptual' | 'experimental' | 'example_based' | 'practice_driven';
  cs_archetype: 'problem_solver' | 'builder' | 'researcher' | 'balanced';
}

export interface BScCsY1Analytics {
  // Primary Analytics (8 Cards)
  computational_foundation: string;
  debugging_problem_solving: string;
  learning_adaptation: string;
  career_orientation: string;
  financial_reality: string;
  intrinsic_motivation_text: string;
  confidence_self_perception: string;
  resource_opportunity: string;

  // Enhanced Analytics
  foundation_readiness: {
    score: number;
    band: string;
    priority_areas: string[];
    strengths: string[];
  };

  career_clusters_preview: Array<{
    cluster_id: string;
    name: string;
    fit_score: number;
    band: 'high' | 'moderate' | 'low';
  }>;

  learning_recommendations: {
    primary_style: string;
    resources: string[];
    focus_areas: string[];
  };

  // Internal
  signals: BScCsY1Signals;
  indices: BScCsY1Indices;
  confidence_score: number;
}

// =====================================================
// INDICES COMPUTATION
// =====================================================

/**
 * Compute all indices from signals
 */
export function computeBScCsY1Indices(signals: BScCsY1Signals): BScCsY1Indices {
  // 1. Computational Foundation Score
  const computational_foundation_score = Math.round(
    (signals.logic_orientation * 0.15 +
      signals.algorithmic_reasoning_entry * 0.15 +
      signals.abstraction_decomposition * 0.12 +
      signals.data_structure_comprehension * 0.12 +
      signals.recursion_understanding * 0.1 +
      signals.oop_comprehension * 0.1 +
      signals.problem_structuring_entry * 0.1 +
      signals.systems_thinking_entry * 0.08 +
      signals.math_to_computation_linking * 0.08) *
      100
  );

  const computational_foundation_band: 'strong' | 'building' | 'needs_work' =
    computational_foundation_score >= 70
      ? 'strong'
      : computational_foundation_score >= 40
      ? 'building'
      : 'needs_work';

  // 2. Debugging & Problem-Solving Resilience Score
  const debugging_resilience_score = Math.round(
    (signals.systematic_debugging * 0.25 +
      signals.debugging_resilience * 0.2 +
      signals.problem_persistence * 0.2 +
      signals.error_recovery * 0.15 +
      signals.debugging_anxiety * -0.1 + // Negative weight for anxiety
      signals.confusion_tolerance * 0.1) *
      100
  );

  const debugging_resilience_band: 'high' | 'moderate' | 'low' =
    debugging_resilience_score >= 70
      ? 'high'
      : debugging_resilience_score >= 40
      ? 'moderate'
      : 'low';

  // 3. Learning Adaptation Score
  const learning_adaptation_score = Math.round(
    (signals.conceptual_learning * 0.2 +
      signals.experimental_learning * 0.2 +
      signals.documentation_reading_preference * 0.15 +
      signals.visual_learning * 0.1 +
      signals.procedural_following * 0.1 +
      signals.abstraction_decomposition * 0.1 +
      signals.practice_dependence * 0.1 +
      signals.example_dependent_learning * 0.05) *
      100
  );

  const learning_adaptation_band: 'advanced' | 'developing' | 'foundational' =
    learning_adaptation_score >= 70
      ? 'advanced'
      : learning_adaptation_score >= 40
      ? 'developing'
      : 'foundational';

  // 4. Career Clarity Index
  const career_interests_avg =
    (signals.research_interest +
      signals.industry_interest +
      signals.software_engineering_interest +
      signals.data_science_interest +
      signals.web_dev_interest +
      signals.teaching_interest +
      signals.startup_interest) /
    7;

  const career_clarity = Math.round(
    (signals.career_awareness_entry * 0.3 +
      career_interests_avg * 0.35 +
      signals.research_vs_industry_clarity * 0.2 +
      signals.choice_clarity * 0.15) *
      100
  );

  const career_clarity_band: 'clear' | 'emerging' | 'exploring' =
    career_clarity >= 70 ? 'clear' : career_clarity >= 40 ? 'emerging' : 'exploring';

  // 5. Financial Pressure Index
  const financial_pressure_index = Math.round(
    (signals.financial_pressure * 0.4 +
      (1 - signals.family_support) * 0.25 +
      (1 - signals.resource_access) * 0.2 +
      (1 - signals.opportunity_accessibility) * 0.15) *
      100
  );

  const financial_pressure_band: 'low' | 'moderate' | 'high' =
    financial_pressure_index < 30
      ? 'low'
      : financial_pressure_index < 60
      ? 'moderate'
      : 'high';

  // 6. Intrinsic Motivation Index
  const intrinsic_motivation = Math.round(
    (signals.intrinsic_interest * 0.35 +
      signals.choice_clarity * 0.25 +
      signals.career_optimism * 0.2 +
      (1 - signals.engineering_backup) * 0.2) *
      100
  );

  const motivation_band: 'intrinsic' | 'mixed' | 'external' =
    intrinsic_motivation >= 70 ? 'intrinsic' : intrinsic_motivation >= 40 ? 'mixed' : 'external';

  // 7. Confidence Score
  const confidence_score = Math.round(
    (signals.programming_confidence * 0.4 +
      signals.academic_confidence * 0.3 +
      signals.confidence_stability * 0.2 +
      signals.academic_judgment_trust * 0.1) *
      100
  );

  const confidence_band: 'high' | 'moderate' | 'low' =
    confidence_score >= 70 ? 'high' : confidence_score >= 40 ? 'moderate' : 'low';

  // 8. Resource & Opportunity Score
  const resource_opportunity_score = Math.round(
    (signals.resource_access * 0.35 +
      signals.opportunity_accessibility * 0.3 +
      signals.geographic_flexibility * 0.2 +
      signals.family_support * 0.15) *
      100
  );

  const resource_band: 'strong' | 'adequate' | 'limited' =
    resource_opportunity_score >= 70
      ? 'strong'
      : resource_opportunity_score >= 40
      ? 'adequate'
      : 'limited';

  // 9. Determine CS Archetype
  const problem_solving_score =
    signals.problem_persistence +
    signals.systematic_debugging +
    signals.problem_structuring_entry;
  const builder_score =
    signals.software_engineering_interest +
    signals.web_dev_interest +
    signals.experimental_learning;
  const researcher_score =
    signals.research_interest +
    signals.algorithmic_reasoning_entry +
    signals.abstraction_decomposition;

  const max_score = Math.max(problem_solving_score, builder_score, researcher_score);
  const score_diff_threshold = 0.5;

  let cs_archetype: 'problem_solver' | 'builder' | 'researcher' | 'balanced' = 'balanced';

  if (
    Math.abs(problem_solving_score - builder_score) < score_diff_threshold &&
    Math.abs(problem_solving_score - researcher_score) < score_diff_threshold &&
    Math.abs(builder_score - researcher_score) < score_diff_threshold
  ) {
    cs_archetype = 'balanced';
  } else if (problem_solving_score === max_score && problem_solving_score >= 2.0) {
    cs_archetype = 'problem_solver';
  } else if (builder_score === max_score && builder_score >= 2.0) {
    cs_archetype = 'builder';
  } else if (researcher_score === max_score && researcher_score >= 2.0) {
    cs_archetype = 'researcher';
  }

  // 10. Determine Dominant Learning Style
  const learning_styles = [
    { name: 'conceptual' as const, score: signals.conceptual_learning },
    { name: 'experimental' as const, score: signals.experimental_learning },
    { name: 'example_based' as const, score: signals.example_dependent_learning },
    { name: 'practice_driven' as const, score: signals.practice_dependence },
  ];

  const dominant_learning_style =
    learning_styles.sort((a, b) => b.score - a.score)[0].name;

  return {
    computational_foundation_score,
    debugging_resilience_score,
    learning_adaptation_score,
    career_clarity,
    financial_pressure_index,
    intrinsic_motivation,
    confidence_score,
    resource_opportunity_score,
    computational_foundation_band,
    debugging_resilience_band,
    learning_adaptation_band,
    career_clarity_band,
    financial_pressure_band,
    motivation_band,
    confidence_band,
    resource_band,
    dominant_learning_style,
    cs_archetype,
  };
}

/**
 * Generate primary analytics strings
 */
export function generateBScCsY1Analytics(
  signals: BScCsY1Signals,
  indices: BScCsY1Indices
): Omit<BScCsY1Analytics, 'signals' | 'indices' | 'confidence_score'> {
  // Computational Foundation
  const computational_foundation = generateComputationalFoundation(signals, indices);

  // Debugging & Problem-Solving
  const debugging_problem_solving = generateDebuggingProblemSolving(signals, indices);

  // Learning Adaptation
  const learning_adaptation = generateLearningAdaptation(signals, indices);

  // Career Orientation
  const career_orientation = generateCareerOrientation(signals, indices);

  // Financial Reality
  const financial_reality = generateFinancialReality(signals, indices);

  // Intrinsic Motivation
  const intrinsic_motivation_text = generateIntrinsicMotivation(signals, indices);

  // Confidence & Self-Perception
  const confidence_self_perception = generateConfidenceSelfPerception(signals, indices);

  // Resource & Opportunity
  const resource_opportunity = generateResourceOpportunity(signals, indices);

  // Foundation Readiness (Enhanced)
  const foundation_readiness = generateFoundationReadiness(signals, indices);

  // Career Clusters Preview
  const career_clusters_preview = generateCareerClustersPreview(signals, indices);

  // Learning Recommendations
  const learning_recommendations = generateLearningRecommendations(signals, indices);

  return {
    computational_foundation,
    debugging_problem_solving,
    learning_adaptation,
    career_orientation,
    financial_reality,
    intrinsic_motivation_text,
    confidence_self_perception,
    resource_opportunity,
    foundation_readiness,
    career_clusters_preview,
    learning_recommendations,
  };
}

/**
 * Compute complete analytics
 */
export function computeBScCsY1Analytics(signals: BScCsY1Signals): BScCsY1Analytics {
  const indices = computeBScCsY1Indices(signals);
  const analytics = generateBScCsY1Analytics(signals, indices);

  // Calculate confidence score (based on signal completeness and consistency)
  const signalCount = Object.keys(signals).length;
  const nonZeroSignals = Object.values(signals).filter((v) => v > 0).length;
  const confidence_score = Math.round((nonZeroSignals / signalCount) * 100);

  return {
    ...analytics,
    signals,
    indices,
    confidence_score,
  };
}

// =====================================================
// ANALYTICS GENERATION HELPERS
// =====================================================

function generateComputationalFoundation(
  signals: BScCsY1Signals,
  indices: BScCsY1Indices
): string {
  if (indices.computational_foundation_band === 'strong') {
    return `Strong computational foundation. Excellent grasp of logic, algorithms, data structures, and programming concepts.`;
  } else if (indices.computational_foundation_band === 'building') {
    return `Building computational foundation. Developing understanding of core programming and CS concepts.`;
  } else {
    return `Foundational computational skills. Focus on strengthening logic, algorithms, and programming fundamentals.`;
  }
}

function generateDebuggingProblemSolving(
  signals: BScCsY1Signals,
  indices: BScCsY1Indices
): string {
  if (indices.debugging_resilience_band === 'high') {
    return `Strong debugging and problem-solving skills. Methodical approach with good resilience to setbacks.`;
  } else if (indices.debugging_resilience_band === 'moderate') {
    return `Developing debugging skills. Building systematic approaches to problem-solving.`;
  } else {
    return `Building debugging resilience. Focus on systematic approaches and persistence with challenging problems.`;
  }
}

function generateLearningAdaptation(
  signals: BScCsY1Signals,
  indices: BScCsY1Indices
): string {
  const style = indices.dominant_learning_style;
  const styleMap: Record<string, string> = {
    conceptual: 'Conceptual learner. Understands programming principles and logic before implementation.',
    experimental: 'Experimental learner. Learns through hands-on coding and building projects.',
    example_based: 'Example-based learner. Benefits from seeing worked examples and code samples.',
    practice_driven: 'Practice-driven learner. Learns through repeated coding practice and exercises.',
  };

  if (indices.learning_adaptation_band === 'advanced') {
    return `${styleMap[style] || 'Adaptive learning approach.'} Strong ability to learn new programming concepts and technologies.`;
  } else if (indices.learning_adaptation_band === 'developing') {
    return `${styleMap[style] || 'Developing learning approach.'} Building comfort with different learning methods.`;
  } else {
    return `${styleMap[style] || 'Exploring learning approaches.'} Focus on finding effective learning strategies for programming.`;
  }
}

function generateCareerOrientation(
  signals: BScCsY1Signals,
  indices: BScCsY1Indices
): string {
  if (indices.career_clarity_band === 'clear') {
    return `Clear career direction in computer science. Strong awareness of career paths and interests.`;
  } else if (indices.career_clarity_band === 'emerging') {
    return `Emerging career awareness. Exploring different CS career options and possibilities.`;
  } else {
    return `Exploring career options. Building awareness of computer science career paths and opportunities.`;
  }
}

function generateFinancialReality(
  signals: BScCsY1Signals,
  indices: BScCsY1Indices
): string {
  if (indices.financial_pressure_band === 'low') {
    return `Low financial pressure. Good flexibility for career and educational choices.`;
  } else if (indices.financial_pressure_band === 'moderate') {
    return `Moderate financial considerations. Some constraints affecting career planning decisions.`;
  } else {
    return `High financial pressure. Significant constraints affecting career and educational choices.`;
  }
}

function generateIntrinsicMotivation(
  signals: BScCsY1Signals,
  indices: BScCsY1Indices
): string {
  if (indices.motivation_band === 'intrinsic') {
    return `Strong intrinsic motivation. Genuine interest and curiosity in computer science.`;
  } else if (indices.motivation_band === 'mixed') {
    return `Mixed motivation sources. Both internal interest and external factors drive engagement.`;
  } else {
    return `External motivation dominant. Building intrinsic interest and personal connection to CS.`;
  }
}

function generateConfidenceSelfPerception(
  signals: BScCsY1Signals,
  indices: BScCsY1Indices
): string {
  if (indices.confidence_band === 'high') {
    return `High confidence in programming and CS abilities. Strong self-belief and academic judgment.`;
  } else if (indices.confidence_band === 'moderate') {
    return `Moderate confidence. Building self-belief and trust in academic abilities.`;
  } else {
    return `Building confidence. Focus on recognizing progress and developing self-trust in CS skills.`;
  }
}

function generateResourceOpportunity(
  signals: BScCsY1Signals,
  indices: BScCsY1Indices
): string {
  if (indices.resource_band === 'strong') {
    return `Strong resource access. Good computer, internet, and family support for CS studies.`;
  } else if (indices.resource_band === 'adequate') {
    return `Adequate resources. Some limitations but manageable access to computing resources.`;
  } else {
    return `Limited resource access. Challenges with computer/internet access or family support.`;
  }
}

function generateFoundationReadiness(
  signals: BScCsY1Signals,
  indices: BScCsY1Indices
): {
  score: number;
  band: string;
  priority_areas: string[];
  strengths: string[];
} {
  const foundation_score = Math.round(
    (indices.computational_foundation_score * 0.4 +
      indices.debugging_resilience_score * 0.3 +
      indices.learning_adaptation_score * 0.2 +
      indices.confidence_score * 0.1) *
      0.01
  );

  const band =
    foundation_score >= 70
      ? 'strong'
      : foundation_score >= 40
      ? 'building'
      : 'needs_work';

  const priority_areas: string[] = [];
  const strengths: string[] = [];

  if (indices.computational_foundation_score < 50) {
    priority_areas.push('Strengthen core programming concepts (logic, algorithms, data structures)');
  } else {
    strengths.push('Strong computational foundation');
  }

  if (indices.debugging_resilience_score < 50) {
    priority_areas.push('Build systematic debugging and problem-solving skills');
  } else {
    strengths.push('Good debugging resilience');
  }

  if (indices.learning_adaptation_score < 50) {
    priority_areas.push('Develop effective learning strategies for programming');
  } else {
    strengths.push('Adaptive learning approach');
  }

  if (indices.confidence_score < 50) {
    priority_areas.push('Build confidence and self-trust in CS abilities');
  } else {
    strengths.push('Strong confidence');
  }

  return {
    score: foundation_score,
    band,
    priority_areas,
    strengths,
  };
}

function generateCareerClustersPreview(
  signals: BScCsY1Signals,
  indices: BScCsY1Indices
): Array<{
  cluster_id: string;
  name: string;
  fit_score: number;
  band: 'high' | 'moderate' | 'low';
}> {
  const clusters = [
    {
      cluster_id: 'software_engineering',
      name: 'Software Engineering',
      fit_score: signals.software_engineering_interest,
    },
    {
      cluster_id: 'research',
      name: 'Research & Academia',
      fit_score: signals.research_interest,
    },
    {
      cluster_id: 'data_science',
      name: 'Data Science & ML',
      fit_score: signals.data_science_interest,
    },
    {
      cluster_id: 'web_dev',
      name: 'Web Development',
      fit_score: signals.web_dev_interest,
    },
    {
      cluster_id: 'teaching',
      name: 'Teaching & Education',
      fit_score: signals.teaching_interest,
    },
  ];

  return clusters
    .map((cluster) => {
      const fitScore = Math.round(cluster.fit_score * 100);
      const band: 'high' | 'moderate' | 'low' =
        fitScore >= 70 ? 'high' : fitScore >= 40 ? 'moderate' : 'low';
      return {
        cluster_id: cluster.cluster_id,
        name: cluster.name,
        fit_score: fitScore,
        band,
      };
    })
    .sort((a, b) => b.fit_score - a.fit_score)
    .slice(0, 5);
}

function generateLearningRecommendations(
  signals: BScCsY1Signals,
  indices: BScCsY1Indices
): {
  primary_style: string;
  resources: string[];
  focus_areas: string[];
} {
  const style = indices.dominant_learning_style;
  const styleMap: Record<string, string> = {
    conceptual: 'Conceptual Learning',
    experimental: 'Experimental Learning',
    example_based: 'Example-Based Learning',
    practice_driven: 'Practice-Driven Learning',
  };

  const resources: string[] = [];
  const focus_areas: string[] = [];

  if (style === 'conceptual') {
    resources.push('Focus on understanding algorithms and data structures conceptually');
    resources.push('Read programming books and documentation');
    resources.push('Study computer science theory');
  } else if (style === 'experimental') {
    resources.push('Build projects to learn programming concepts');
    resources.push('Experiment with code and see what happens');
    resources.push('Try coding challenges and hackathons');
  } else if (style === 'example_based') {
    resources.push('Study worked examples and code samples');
    resources.push('Watch coding tutorials and demos');
    resources.push('Analyze existing codebases and projects');
  } else {
    resources.push('Practice coding problems regularly');
    resources.push('Solve exercises from textbooks');
    resources.push('Participate in competitive programming');
  }

  if (indices.computational_foundation_score < 60) {
    focus_areas.push('Strengthen programming fundamentals');
  }
  if (indices.debugging_resilience_score < 60) {
    focus_areas.push('Develop systematic debugging skills');
  }
  if (indices.learning_adaptation_score < 60) {
    focus_areas.push('Explore different learning methods');
  }

  return {
    primary_style: styleMap[style] || 'Adaptive Learning',
    resources,
    focus_areas: focus_areas.length > 0 ? focus_areas : ['Continue building on current strengths'],
  };
}

