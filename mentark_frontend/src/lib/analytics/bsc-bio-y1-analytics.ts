/**
 * B.Sc Biotechnology Year 1 Analytics Engine
 * Computes all analytics for first-year biotechnology students
 */

export interface BScBioY1Signals {
  // S1: Identity & Choice
  choice_clarity: number;
  intrinsic_interest: number;
  career_awareness_entry: number;
  identity_coherence: number;

  // S2: Lab Readiness & Literacy
  lab_literacy_entry: number;
  lab_comfort: number;
  lab_manual_processing: number;
  procedure_following: number;
  lab_observation_skills: number;
  lab_safety_awareness: number;
  instrument_handling: number;
  experimental_troubleshooting: number;
  lab_data_recording: number;
  lab_report_writing: number;

  // S3: Biological Thinking & Processes
  biological_process_entry: number;
  cell_structure_understanding: number;
  biochemical_process_comprehension: number;
  enzyme_understanding: number;
  metabolism_comprehension: number;
  microbiology_interest: number;
  biological_pathway_tracing: number;
  molecular_understanding: number;
  cell_division_comprehension: number;
  biological_systems_thinking: number;
  biological_diversity_understanding: number;
  theory_lab_connection: number;

  // S4: Learning Style & Cognitive
  visual_learning: number;
  conceptual_learning: number;
  example_based_learning: number;
  memorization_tendency: number;
  terminology_processing: number;
  abstraction_tolerance: number;
  comparative_reasoning: number;
  systems_thinking_entry: number;

  // S5: Persistence & Resilience
  problem_persistence: number;
  confusion_tolerance: number;
  failure_resilience: number;
  learning_patience: number;
  overwhelm_management: number;
  stress_reactivity: number;
  effort_sustainability: number;
  intellectual_endurance: number;

  // S6: Career Orientation
  research_interest: number;
  industry_interest: number;
  pharmaceutical_interest: number;
  agricultural_biotech_interest: number;
  medical_diagnostics_interest: number;
  environmental_biotech_interest: number;
  teaching_interest: number;
  research_vs_industry_clarity: number;
  higher_studies_interest: number;
  career_exploration_readiness: number;

  // S7: Financial & Practical
  financial_pressure: number;
  financial_planning: number;
  resource_access: number;
  family_responsibility_interference: number;
  opportunity_accessibility: number;
  geographic_flexibility: number;
  family_support: number;

  // S8: Interests & Motivation
  scientific_curiosity: number;
  nature_interest: number;
  creative_activities: number;
  learning_engagement: number;
  intrinsic_motivation: number;
  external_motivation: number;

  // S9: Confidence & Self-Perception
  academic_confidence: number;
  academic_judgment_trust: number;
  confidence_stability: number;
  peer_comparison_impact: number;
  exam_pressure_response: number;

  // S10: Workload & Commitment Management
  commitment_energy_response: number;
  workload_planning: number;
  lab_work_energy_pattern: number;
  repetitive_work_tolerance: number;
  study_approach_reflection: number;
}

export interface BScBioY1Indices {
  // Core Indices (0-100)
  lab_readiness_score: number;
  biological_thinking_score: number;
  learning_resilience: number;
  career_clarity: number;
  financial_pressure_index: number;
  intrinsic_motivation: number;
  foundation_readiness_score: number;
  confidence_stability_score: number;

  // Derived Bands
  lab_readiness_band: 'strong' | 'building' | 'needs_work';
  biological_thinking_band: 'advanced' | 'developing' | 'foundational';
  resilience_band: 'high' | 'moderate' | 'low';
  career_clarity_band: 'clear' | 'emerging' | 'exploring';
  financial_pressure_band: 'low' | 'moderate' | 'high';
  motivation_band: 'intrinsic' | 'mixed' | 'external';
  foundation_readiness_band: 'strong' | 'building' | 'needs_work';
  
  // Learning Profile
  dominant_learning_style: 'visual' | 'conceptual' | 'example_based' | 'memorization';
  biological_archetype: 'researcher' | 'practitioner' | 'educator' | 'balanced';
}

export interface BScBioY1Analytics {
  // Primary Analytics (8 Cards)
  identity_clarity: string;
  lab_readiness: string;
  biological_thinking: string;
  learning_orientation: string;
  career_awareness: string;
  financial_reality: string;
  resilience_persistence: string;
  foundation_strength: string;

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
  signals: BScBioY1Signals;
  indices: BScBioY1Indices;
  confidence_score: number;
}

/**
 * Compute all indices from signals
 */
export function computeBScBioY1Indices(signals: BScBioY1Signals): BScBioY1Indices {
  // 1. Lab Readiness Score
  const lab_readiness_score = Math.round(
    (signals.lab_literacy_entry * 0.25 +
      signals.lab_comfort * 0.2 +
      signals.procedure_following * 0.15 +
      signals.lab_observation_skills * 0.15 +
      signals.instrument_handling * 0.1 +
      signals.lab_safety_awareness * 0.1 +
      signals.experimental_troubleshooting * 0.05) *
      100
  );

  const lab_readiness_band: 'strong' | 'building' | 'needs_work' =
    lab_readiness_score >= 70 ? 'strong' : lab_readiness_score >= 40 ? 'building' : 'needs_work';

  // 2. Biological Thinking Score
  const biological_thinking_score = Math.round(
    (signals.biological_process_entry * 0.2 +
      signals.cell_structure_understanding * 0.15 +
      signals.biochemical_process_comprehension * 0.15 +
      signals.enzyme_understanding * 0.1 +
      signals.metabolism_comprehension * 0.1 +
      signals.biological_pathway_tracing * 0.1 +
      signals.biological_systems_thinking * 0.1 +
      signals.theory_lab_connection * 0.1) *
      100
  );

  const biological_thinking_band: 'advanced' | 'developing' | 'foundational' =
    biological_thinking_score >= 70
      ? 'advanced'
      : biological_thinking_score >= 40
      ? 'developing'
      : 'foundational';

  // 3. Learning Resilience Index
  const learning_resilience = Math.round(
    (signals.problem_persistence * 0.25 +
      signals.confusion_tolerance * 0.2 +
      signals.failure_resilience * 0.2 +
      signals.learning_patience * 0.15 +
      signals.overwhelm_management * 0.1 +
      signals.intellectual_endurance * 0.1) *
      100
  );

  const resilience_band: 'high' | 'moderate' | 'low' =
    learning_resilience >= 70 ? 'high' : learning_resilience >= 40 ? 'moderate' : 'low';

  // 4. Career Clarity Index
  const career_interests_avg =
    (signals.research_interest +
      signals.industry_interest +
      signals.pharmaceutical_interest +
      signals.agricultural_biotech_interest +
      signals.medical_diagnostics_interest +
      signals.environmental_biotech_interest +
      signals.teaching_interest) /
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
      signals.family_responsibility_interference * 0.15) *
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
    (signals.intrinsic_interest * 0.3 +
      signals.scientific_curiosity * 0.25 +
      signals.learning_engagement * 0.2 +
      signals.choice_clarity * 0.15 +
      (1 - signals.external_motivation) * 0.1) *
      100
  );

  const motivation_band: 'intrinsic' | 'mixed' | 'external' =
    intrinsic_motivation >= 70 ? 'intrinsic' : intrinsic_motivation >= 40 ? 'mixed' : 'external';

  // 7. Foundation Readiness Score
  const foundation_readiness_score = Math.round(
    (lab_readiness_score * 0.3 +
      biological_thinking_score * 0.3 +
      learning_resilience * 0.2 +
      signals.academic_confidence * 0.1 +
      signals.terminology_processing * 0.1) *
      0.01
  );

  const foundation_readiness_band: 'strong' | 'building' | 'needs_work' =
    foundation_readiness_score >= 70
      ? 'strong'
      : foundation_readiness_score >= 40
      ? 'building'
      : 'needs_work';

  // 8. Confidence Stability Score
  const confidence_stability_score = Math.round(
    (signals.academic_confidence * 0.4 +
      signals.academic_judgment_trust * 0.3 +
      signals.confidence_stability * 0.3) *
      100
  );

  // 9. Determine Biological Archetype
  const research_score = signals.research_interest + signals.higher_studies_interest;
  const industry_score =
    signals.industry_interest +
    signals.pharmaceutical_interest +
    signals.agricultural_biotech_interest +
    signals.medical_diagnostics_interest;
  const teaching_score = signals.teaching_interest;

  const max_score = Math.max(research_score, industry_score, teaching_score);
  const score_diff_threshold = 0.3;

  let biological_archetype: 'researcher' | 'practitioner' | 'educator' | 'balanced' = 'balanced';

  if (
    Math.abs(research_score - industry_score) < score_diff_threshold &&
    Math.abs(research_score - teaching_score) < score_diff_threshold &&
    Math.abs(industry_score - teaching_score) < score_diff_threshold
  ) {
    biological_archetype = 'balanced';
  } else if (research_score === max_score && research_score >= 1.0) {
    biological_archetype = 'researcher';
  } else if (industry_score === max_score && industry_score >= 1.0) {
    biological_archetype = 'practitioner';
  } else if (teaching_score === max_score && teaching_score >= 0.5) {
    biological_archetype = 'educator';
  }

  // 10. Determine Dominant Learning Style
  const learning_styles = [
    { name: 'visual' as const, score: signals.visual_learning },
    { name: 'conceptual' as const, score: signals.conceptual_learning },
    { name: 'example_based' as const, score: signals.example_based_learning },
    { name: 'memorization' as const, score: signals.memorization_tendency },
  ];

  const dominant_learning_style =
    learning_styles.sort((a, b) => b.score - a.score)[0].name;

  return {
    lab_readiness_score,
    biological_thinking_score,
    learning_resilience,
    career_clarity,
    financial_pressure_index,
    intrinsic_motivation,
    foundation_readiness_score,
    confidence_stability_score,
    lab_readiness_band,
    biological_thinking_band,
    resilience_band,
    career_clarity_band,
    financial_pressure_band,
    motivation_band,
    foundation_readiness_band,
    dominant_learning_style,
    biological_archetype,
  };
}

/**
 * Generate primary analytics strings
 */
export function generateBScBioY1Analytics(
  signals: BScBioY1Signals,
  indices: BScBioY1Indices
): Omit<BScBioY1Analytics, 'signals' | 'indices' | 'confidence_score'> {
  // Identity Clarity
  const identity_clarity = generateIdentityClarity(signals, indices);

  // Lab Readiness
  const lab_readiness = generateLabReadiness(signals, indices);

  // Biological Thinking
  const biological_thinking = generateBiologicalThinking(signals, indices);

  // Learning Orientation
  const learning_orientation = generateLearningOrientation(signals, indices);

  // Career Awareness
  const career_awareness = generateCareerAwareness(signals, indices);

  // Financial Reality
  const financial_reality = generateFinancialReality(signals, indices);

  // Resilience & Persistence
  const resilience_persistence = generateResilience(signals, indices);

  // Foundation Strength
  const foundation_strength = generateFoundationStrength(signals, indices);

  // Foundation Readiness (Enhanced)
  const foundation_readiness = generateFoundationReadiness(signals, indices);

  // Career Clusters Preview
  const career_clusters_preview = generateCareerClustersPreview(signals, indices);

  // Learning Recommendations
  const learning_recommendations = generateLearningRecommendations(signals, indices);

  return {
    identity_clarity,
    lab_readiness,
    biological_thinking,
    learning_orientation,
    career_awareness,
    financial_reality,
    resilience_persistence,
    foundation_strength,
    foundation_readiness,
    career_clusters_preview,
    learning_recommendations,
  };
}

/**
 * Compute complete analytics
 */
export function computeBScBioY1Analytics(signals: BScBioY1Signals): BScBioY1Analytics {
  const indices = computeBScBioY1Indices(signals);
  const analytics = generateBScBioY1Analytics(signals, indices);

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

function generateIdentityClarity(
  signals: BScBioY1Signals,
  indices: BScBioY1Indices
): string {
  if (indices.career_clarity >= 70) {
    return `Clear sense of purpose in biotechnology. Strong alignment between interest and choice.`;
  } else if (indices.career_clarity >= 40) {
    return `Developing clarity about biotechnology path. Exploring interests and possibilities.`;
  } else {
    return `Early exploration phase. Building understanding of biotechnology and career options.`;
  }
}

function generateLabReadiness(
  signals: BScBioY1Signals,
  indices: BScBioY1Indices
): string {
  if (indices.lab_readiness_band === 'strong') {
    return `Strong lab readiness. Comfortable with procedures, observations, and safety protocols.`;
  } else if (indices.lab_readiness_band === 'building') {
    return `Building lab skills. Developing comfort with procedures and equipment.`;
  } else {
    return `Developing lab literacy. Focus on understanding procedures and building confidence.`;
  }
}

function generateBiologicalThinking(
  signals: BScBioY1Signals,
  indices: BScBioY1Indices
): string {
  if (indices.biological_thinking_band === 'advanced') {
    return `Advanced biological thinking. Strong grasp of processes, pathways, and systems.`;
  } else if (indices.biological_thinking_band === 'developing') {
    return `Developing biological thinking. Building understanding of processes and connections.`;
  } else {
    return `Foundational biological thinking. Focus on understanding basic processes and concepts.`;
  }
}

function generateLearningOrientation(
  signals: BScBioY1Signals,
  indices: BScBioY1Indices
): string {
  const style = indices.dominant_learning_style;
  const styleMap: Record<string, string> = {
    visual: 'Visual learner. Benefits from diagrams, images, and visual representations.',
    conceptual: 'Conceptual learner. Understands principles first, then details.',
    example_based: 'Example-based learner. Learns through examples and case studies.',
    memorization: 'Memorization-focused. Relies on repetition and structured learning.',
  };
  return styleMap[style] || 'Developing learning style. Exploring different approaches.';
}

function generateCareerAwareness(
  signals: BScBioY1Signals,
  indices: BScBioY1Indices
): string {
  if (indices.career_clarity_band === 'clear') {
    return `Clear career direction. Strong awareness of biotechnology career paths.`;
  } else if (indices.career_clarity_band === 'emerging') {
    return `Emerging career awareness. Exploring different biotechnology career options.`;
  } else {
    return `Exploring career options. Building awareness of biotechnology career paths.`;
  }
}

function generateFinancialReality(
  signals: BScBioY1Signals,
  indices: BScBioY1Indices
): string {
  if (indices.financial_pressure_band === 'low') {
    return `Low financial pressure. Good support and resource access.`;
  } else if (indices.financial_pressure_band === 'moderate') {
    return `Moderate financial considerations. Some planning needed for opportunities.`;
  } else {
    return `High financial pressure. Significant constraints affecting decisions.`;
  }
}

function generateResilience(
  signals: BScBioY1Signals,
  indices: BScBioY1Indices
): string {
  if (indices.resilience_band === 'high') {
    return `High resilience. Strong persistence and ability to handle challenges.`;
  } else if (indices.resilience_band === 'moderate') {
    return `Moderate resilience. Building persistence and coping strategies.`;
  } else {
    return `Developing resilience. Focus on building persistence and stress management.`;
  }
}

function generateFoundationStrength(
  signals: BScBioY1Signals,
  indices: BScBioY1Indices
): string {
  if (indices.foundation_readiness_band === 'strong') {
    return `Strong foundation. Well-prepared for Year 1 biotechnology studies.`;
  } else if (indices.foundation_readiness_band === 'building') {
    return `Building foundation. Developing core skills and knowledge.`;
  } else {
    return `Developing foundation. Focus on core concepts and lab skills.`;
  }
}

function generateFoundationReadiness(
  signals: BScBioY1Signals,
  indices: BScBioY1Indices
): {
  score: number;
  band: string;
  priority_areas: string[];
  strengths: string[];
} {
  const priority_areas: string[] = [];
  const strengths: string[] = [];

  if (indices.lab_readiness_score < 50) {
    priority_areas.push('Lab skills and procedures');
  } else {
    strengths.push('Lab readiness');
  }

  if (indices.biological_thinking_score < 50) {
    priority_areas.push('Biological process understanding');
  } else {
    strengths.push('Biological thinking');
  }

  if (indices.learning_resilience < 50) {
    priority_areas.push('Persistence and resilience');
  } else {
    strengths.push('Learning resilience');
  }

  if (signals.terminology_processing < 0.5) {
    priority_areas.push('Biological terminology');
  } else {
    strengths.push('Terminology processing');
  }

  return {
    score: indices.foundation_readiness_score,
    band: indices.foundation_readiness_band,
    priority_areas: priority_areas.length > 0 ? priority_areas : ['Continue building all areas'],
    strengths: strengths.length > 0 ? strengths : ['Developing across all areas'],
  };
}

function generateCareerClustersPreview(
  signals: BScBioY1Signals,
  indices: BScBioY1Indices
): Array<{
  cluster_id: string;
  name: string;
  fit_score: number;
  band: 'high' | 'moderate' | 'low';
}> {
  const clusters = [
    {
      cluster_id: 'research',
      name: 'Research & Development',
      fit_score: signals.research_interest + signals.higher_studies_interest,
    },
    {
      cluster_id: 'pharmaceutical',
      name: 'Pharmaceutical Industry',
      fit_score: signals.pharmaceutical_interest + signals.industry_interest * 0.5,
    },
    {
      cluster_id: 'agricultural',
      name: 'Agricultural Biotechnology',
      fit_score: signals.agricultural_biotech_interest + signals.industry_interest * 0.5,
    },
    {
      cluster_id: 'medical',
      name: 'Medical Diagnostics',
      fit_score: signals.medical_diagnostics_interest + signals.industry_interest * 0.5,
    },
    {
      cluster_id: 'environmental',
      name: 'Environmental Biotechnology',
      fit_score: signals.environmental_biotech_interest + signals.industry_interest * 0.5,
    },
    {
      cluster_id: 'teaching',
      name: 'Teaching & Education',
      fit_score: signals.teaching_interest,
    },
  ];

  return clusters
    .map((c) => ({
      ...c,
      fit_score: Math.round(c.fit_score * 50), // Scale to 0-100
      band: c.fit_score >= 1.0 ? 'high' as const : c.fit_score >= 0.5 ? 'moderate' as const : 'low' as const,
    }))
    .sort((a, b) => b.fit_score - a.fit_score)
    .slice(0, 4);
}

function generateLearningRecommendations(
  signals: BScBioY1Signals,
  indices: BScBioY1Indices
): {
  primary_style: string;
  resources: string[];
  focus_areas: string[];
} {
  const style = indices.dominant_learning_style;
  const resources: string[] = [];
  const focus_areas: string[] = [];

  if (style === 'visual') {
    resources.push('Visual diagrams and animations', 'Video tutorials', 'Interactive simulations');
    focus_areas.push('Use visual aids for biological processes', 'Create concept maps');
  } else if (style === 'conceptual') {
    resources.push('Conceptual explanations', 'Theory-first approach', 'Case studies');
    focus_areas.push('Understand principles before details', 'Connect concepts to applications');
  } else if (style === 'example_based') {
    resources.push('Example problems', 'Case studies', 'Real-world applications');
    focus_areas.push('Learn through examples', 'Practice with similar problems');
  } else {
    resources.push('Structured notes', 'Flashcards', 'Repetition-based learning');
    focus_areas.push('Organize information systematically', 'Regular review');
  }

  if (indices.lab_readiness_score < 50) {
    focus_areas.push('Practice lab procedures', 'Review lab safety protocols');
  }

  if (indices.biological_thinking_score < 50) {
    focus_areas.push('Focus on understanding biological processes', 'Connect theory to lab work');
  }

  return {
    primary_style: style,
    resources: resources.length > 0 ? resources : ['Explore different learning resources'],
    focus_areas: focus_areas.length > 0 ? focus_areas : ['Continue building all areas'],
  };
}



