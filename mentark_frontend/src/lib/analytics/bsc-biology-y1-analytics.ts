/**
 * B.Sc Biology Year 1 Analytics Engine
 * Computes all analytics for first-year biology students
 * Mirrors B.Sc Physics/Chemistry Y1 structure with Biology-specific signals
 * NOTE: Separate from B.Sc Biotechnology (bsc-bio) - this is for pure Biology
 */

export interface BScBiologyY1Signals {
  // S1: Identity & Choice (generic psychological signals)
  choice_clarity: number;
  intrinsic_interest: number;
  medical_backup: number; // Did they attempt medical/professional courses before choosing Biology?
  career_awareness_entry: number;

  // S2: Biology Triangle (equivalent to Physics/Chemistry Triangle)
  theoretical_biology_curiosity: number;    // Concepts, principles
  experimental_lab_affinity: number;        // Microscopy, lab work
  systems_thinking_biology: number;         // Holistic understanding

  // S3: Biological Foundation (Biology-specific academic signals from migration 081)
  cell_structure_understanding: number;
  organelle_function_comprehension: number;
  biomolecule_understanding: number;
  metabolic_pathway_basics: number;
  taxonomic_reasoning: number;
  diversity_comprehension: number;
  microscopy_skills: number;
  observation_accuracy: number;
  photosynthesis_reasoning: number;
  respiration_process_understanding: number;

  // S4: Learning Style (generic psychological signals)
  visual_learning: number;
  conceptual_learning: number;
  problem_solving_learning: number;
  derivation_learning: number;

  // S5: Lab & Experimental
  lab_comfort: number;
  instrument_handling: number;
  data_analysis_interest: number;
  error_analysis_patience: number;

  // S6: Persistence & Resilience (generic psychological signals)
  problem_persistence: number;
  confusion_tolerance: number;
  failure_resilience: number;
  learning_patience: number;

  // S7: Career Orientation
  research_interest: number;
  teaching_interest: number;
  industry_interest: number;
  tech_interest: number;

  // S8: Financial & Practical (generic psychological signals)
  financial_pressure: number;
  masters_planning: number;
  geographic_flexibility: number;
  scholarship_awareness: number;
  family_support: number;
}

export interface BScBiologyY1Indices {
  // Core Indices (0-100)
  theoretical_biology_score: number;
  experimental_biology_score: number;
  systems_thinking_score: number;
  foundation_readiness: number;
  learning_resilience: number;
  career_clarity: number;
  financial_pressure_index: number;
  intrinsic_motivation: number;

  // Derived Bands
  foundation_readiness_band: 'strong' | 'building' | 'needs_work';
  resilience_band: 'high' | 'moderate' | 'low';
  career_clarity_band: 'clear' | 'emerging' | 'exploring';
  financial_pressure_band: 'low' | 'moderate' | 'high';
  motivation_band: 'intrinsic' | 'mixed' | 'external';

  // Biology Triangle Position
  biology_archetype: 'theorist' | 'experimental' | 'systems_thinker' | 'balanced';
  dominant_learning_style: 'visual' | 'conceptual' | 'problem_solving' | 'derivation';
}

export interface BScBiologyY1Analytics {
  // Primary Analytics (8 Cards)
  identity_clarity: string;
  biology_triangle_position: string;
  biological_foundation: string;
  learning_orientation: string;
  lab_experimental_readiness: string;
  career_awareness: string;
  financial_reality: string;
  resilience_persistence: string;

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
  signals: BScBiologyY1Signals;
  indices: BScBiologyY1Indices;
  confidence_score: number;
}

/**
 * Compute all indices from signals
 */
export function computeBScBiologyY1Indices(signals: BScBiologyY1Signals): BScBiologyY1Indices {
  // 1. Biology Triangle Scores
  const theoretical_biology_score = Math.round(
    (signals.theoretical_biology_curiosity * 0.3 +
      signals.conceptual_learning * 0.25 +
      signals.cell_structure_understanding * 0.15 +
      signals.biomolecule_understanding * 0.15 +
      signals.metabolic_pathway_basics * 0.15) *
      100
  );

  const experimental_biology_score = Math.round(
    (signals.experimental_lab_affinity * 0.3 +
      signals.lab_comfort * 0.25 +
      signals.microscopy_skills * 0.2 +
      signals.observation_accuracy * 0.15 +
      signals.instrument_handling * 0.1) *
      100
  );

  const systems_thinking_score = Math.round(
    (signals.systems_thinking_biology * 0.35 +
      signals.taxonomic_reasoning * 0.2 +
      signals.diversity_comprehension * 0.2 +
      signals.organelle_function_comprehension * 0.15 +
      signals.photosynthesis_reasoning * 0.05 +
      signals.respiration_process_understanding * 0.05) *
      100
  );

  // 2. Foundation Readiness Index
  const foundation_readiness = Math.round(
    (signals.cell_structure_understanding * 0.15 +
      signals.organelle_function_comprehension * 0.15 +
      signals.biomolecule_understanding * 0.15 +
      signals.metabolic_pathway_basics * 0.15 +
      signals.taxonomic_reasoning * 0.1 +
      signals.diversity_comprehension * 0.1 +
      signals.microscopy_skills * 0.1 +
      signals.observation_accuracy * 0.1) *
      100
  );

  const foundation_readiness_band: 'strong' | 'building' | 'needs_work' =
    foundation_readiness >= 70 ? 'strong' : foundation_readiness >= 40 ? 'building' : 'needs_work';

  // 3. Learning Resilience Index
  const learning_resilience = Math.round(
    (signals.problem_persistence * 0.3 +
      signals.confusion_tolerance * 0.25 +
      signals.failure_resilience * 0.25 +
      signals.learning_patience * 0.2) *
      100
  );

  const resilience_band: 'high' | 'moderate' | 'low' =
    learning_resilience >= 70 ? 'high' : learning_resilience >= 40 ? 'moderate' : 'low';

  // 4. Career Clarity Index
  const career_interests_avg =
    (signals.research_interest +
      signals.industry_interest +
      signals.teaching_interest +
      signals.tech_interest) /
    4;

  const career_clarity = Math.round(
    (signals.career_awareness_entry * 0.3 +
      career_interests_avg * 0.4 +
      signals.scholarship_awareness * 0.15 +
      signals.choice_clarity * 0.15) *
      100
  );

  const career_clarity_band: 'clear' | 'emerging' | 'exploring' =
    career_clarity >= 70 ? 'clear' : career_clarity >= 40 ? 'emerging' : 'exploring';

  // 5. Financial Pressure Index
  const financial_pressure_index = Math.round(
    (signals.financial_pressure * 0.5 +
      (1 - signals.family_support) * 0.3 +
      (1 - signals.masters_planning) * 0.2) *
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
      signals.theoretical_biology_curiosity * 0.25 +
      signals.choice_clarity * 0.2 +
      (1 - signals.medical_backup) * 0.2) *
      100
  );

  const motivation_band: 'intrinsic' | 'mixed' | 'external' =
    intrinsic_motivation >= 70 ? 'intrinsic' : intrinsic_motivation >= 40 ? 'mixed' : 'external';

  // 7. Determine Biology Archetype
  const max_triangle_score = Math.max(theoretical_biology_score, experimental_biology_score, systems_thinking_score);
  const score_diff_threshold = 15;

  let biology_archetype: 'theorist' | 'experimental' | 'systems_thinker' | 'balanced' = 'balanced';

  if (
    Math.abs(theoretical_biology_score - experimental_biology_score) < score_diff_threshold &&
    Math.abs(theoretical_biology_score - systems_thinking_score) < score_diff_threshold &&
    Math.abs(experimental_biology_score - systems_thinking_score) < score_diff_threshold
  ) {
    biology_archetype = 'balanced';
  } else if (theoretical_biology_score === max_triangle_score && theoretical_biology_score >= 60) {
    biology_archetype = 'theorist';
  } else if (experimental_biology_score === max_triangle_score && experimental_biology_score >= 60) {
    biology_archetype = 'experimental';
  } else if (systems_thinking_score === max_triangle_score && systems_thinking_score >= 60) {
    biology_archetype = 'systems_thinker';
  }

  // 8. Determine Dominant Learning Style
  const learning_styles = [
    { name: 'visual' as const, score: signals.visual_learning },
    { name: 'conceptual' as const, score: signals.conceptual_learning },
    { name: 'problem_solving' as const, score: signals.problem_solving_learning },
    { name: 'derivation' as const, score: signals.derivation_learning },
  ];

  const dominant_learning_style =
    learning_styles.sort((a, b) => b.score - a.score)[0].name;

  return {
    theoretical_biology_score,
    experimental_biology_score,
    systems_thinking_score,
    foundation_readiness,
    learning_resilience,
    career_clarity,
    financial_pressure_index,
    intrinsic_motivation,
    foundation_readiness_band,
    resilience_band,
    career_clarity_band,
    financial_pressure_band,
    motivation_band,
    biology_archetype,
    dominant_learning_style,
  };
}

/**
 * Compute full analytics from signals
 */
export function computeBScBiologyY1Analytics(signals: BScBiologyY1Signals): BScBiologyY1Analytics {
  const indices = computeBScBiologyY1Indices(signals);

  // Generate primary analytics strings
  const identity_clarity = generateIdentityClarity(signals, indices);
  const biology_triangle_position = generateBiologyTrianglePosition(indices);
  const biological_foundation = generateBiologicalFoundation(signals, indices);
  const learning_orientation = generateLearningOrientation(signals, indices);
  const lab_experimental_readiness = generateLabReadiness(signals, indices);
  const career_awareness = generateCareerAwareness(signals, indices);
  const financial_reality = generateFinancialReality(signals, indices);
  const resilience_persistence = generateResilience(signals, indices);

  // Enhanced analytics
  const foundation_readiness = generateFoundationReadiness(signals, indices);
  const career_clusters_preview = generateCareerClustersPreview(signals, indices);
  const learning_recommendations = generateLearningRecommendations(signals, indices);

  // Confidence score (based on signal completeness and consistency)
  const signal_count = Object.values(signals).filter(v => v > 0).length;
  const total_signals = Object.keys(signals).length;
  const confidence_score = Math.round((signal_count / total_signals) * 100);

  return {
    identity_clarity,
    biology_triangle_position,
    biological_foundation,
    learning_orientation,
    lab_experimental_readiness,
    career_awareness,
    financial_reality,
    resilience_persistence,
    foundation_readiness,
    career_clusters_preview,
    learning_recommendations,
    signals,
    indices,
    confidence_score,
  };
}

/**
 * Helper: Generate Identity Clarity
 */
function generateIdentityClarity(
  signals: BScBiologyY1Signals,
  indices: BScBiologyY1Indices
): string {
  const { intrinsic_motivation, motivation_band } = indices;
  const { medical_backup, choice_clarity } = signals;

  if (motivation_band === 'intrinsic' && choice_clarity >= 0.7) {
    return 'True Believer - Your curiosity drives you';
  } else if (medical_backup >= 0.7) {
    return 'Medical Backup - Finding your biology path';
  } else if (choice_clarity < 0.4) {
    return 'Exploring - Discovering your direction';
  } else {
    return 'Building Clarity - Your path is emerging';
  }
}

/**
 * Helper: Generate Biology Triangle Position
 */
function generateBiologyTrianglePosition(indices: BScBiologyY1Indices): string {
  const { biology_archetype, theoretical_biology_score, experimental_biology_score, systems_thinking_score } = indices;

  const archetypeDescriptions = {
    theorist: `Theoretical Biologist (Score: ${theoretical_biology_score}/100) - Concepts and mechanisms drive you`,
    experimental: `Experimental Biologist (Score: ${experimental_biology_score}/100) - Labs and hands-on work energize you`,
    systems_thinker: `Systems Thinker (Score: ${systems_thinking_score}/100) - Holistic understanding and integration excite you`,
    balanced: `Balanced Biologist (Theory: ${theoretical_biology_score}, Experimental: ${experimental_biology_score}, Systems: ${systems_thinking_score}) - You blend all three beautifully`,
  };

  return archetypeDescriptions[biology_archetype];
}

/**
 * Helper: Generate Biological Foundation
 */
function generateBiologicalFoundation(
  signals: BScBiologyY1Signals,
  indices: BScBiologyY1Indices
): string {
  const { foundation_readiness, foundation_readiness_band } = indices;

  if (foundation_readiness_band === 'strong') {
    return `Strong Foundation (${foundation_readiness}/100) - Lean into advanced biology`;
  } else if (foundation_readiness_band === 'building') {
    return `Building Foundation (${foundation_readiness}/100) - You're on the right track`;
  } else {
    return `Foundation Needs Attention (${foundation_readiness}/100) - Focus on core biological concepts`;
  }
}

/**
 * Helper: Generate Learning Orientation
 */
function generateLearningOrientation(
  signals: BScBiologyY1Signals,
  indices: BScBiologyY1Indices
): string {
  const { dominant_learning_style } = indices;

  const styleDescriptions = {
    visual: 'Visual Learner - Use diagrams, animations, and 3D models (cell structures, biological processes)',
    conceptual: 'Conceptual Thinker - You grasp principles first, then details',
    problem_solving: 'Problem Solver - You learn by doing practice problems and case studies',
    derivation: 'Derivation Learner - You need to work through every step yourself',
  };

  return styleDescriptions[dominant_learning_style];
}

/**
 * Helper: Generate Lab Readiness
 */
function generateLabReadiness(
  signals: BScBiologyY1Signals,
  indices: BScBiologyY1Indices
): string {
  const { experimental_biology_score } = indices;
  const { lab_comfort, error_analysis_patience } = signals;

  if (experimental_biology_score >= 70 && lab_comfort >= 0.7) {
    return `Lab is Your Strength (${experimental_biology_score}/100) - Seek experimental biology opportunities`;
  } else if (experimental_biology_score >= 50 && error_analysis_patience >= 0.6) {
    return `Developing Lab Skills (${experimental_biology_score}/100) - You're patient with experiments`;
  } else if (lab_comfort < 0.4) {
    return `Theory-Focused (${experimental_biology_score}/100) - Lab work isn't your preference`;
  } else {
    return `Building Lab Comfort (${experimental_biology_score}/100) - Practicals are a learning curve`;
  }
}

/**
 * Helper: Generate Career Awareness
 */
function generateCareerAwareness(
  signals: BScBiologyY1Signals,
  indices: BScBiologyY1Indices
): string {
  const { career_clarity, career_clarity_band } = indices;
  const { scholarship_awareness } = signals;

  if (career_clarity_band === 'clear' && scholarship_awareness >= 0.7) {
    return `Clear Direction (${career_clarity}/100) - You know your options and pathways`;
  } else if (career_clarity_band === 'emerging') {
    return `Emerging Clarity (${career_clarity}/100) - Your path is taking shape`;
  } else if (scholarship_awareness < 0.3) {
    return `Limited Awareness (${career_clarity}/100) - Expand your horizon beyond "Professor or Nothing"`;
  } else {
    return `Exploring Phase (${career_clarity}/100) - That's okay, let's discover together`;
  }
}

/**
 * Helper: Generate Financial Reality
 */
function generateFinancialReality(
  signals: BScBiologyY1Signals,
  indices: BScBiologyY1Indices
): string {
  const { financial_pressure_band, financial_pressure_index } = indices;
  const { masters_planning } = signals;

  if (financial_pressure_band === 'low' && masters_planning >= 0.7) {
    return `Low Financial Pressure (${financial_pressure_index}/100) - You can afford the research path (M.Sc → PhD)`;
  } else if (financial_pressure_band === 'moderate') {
    return `Moderate Pressure (${financial_pressure_index}/100) - Plan smart: M.Sc with scholarship, then reassess`;
  } else if (financial_pressure_band === 'high') {
    return `High Financial Pressure (${financial_pressure_index}/100) - Consider bridge careers (Pharma Industry, Applied Biology)`;
  } else {
    return `Financial Reality (${financial_pressure_index}/100) - Balance passion with practical planning`;
  }
}

/**
 * Helper: Generate Resilience
 */
function generateResilience(
  signals: BScBiologyY1Signals,
  indices: BScBiologyY1Indices
): string {
  const { learning_resilience, resilience_band } = indices;

  if (resilience_band === 'high') {
    return `High Resilience (${learning_resilience}/100) - You bounce back from setbacks`;
  } else if (resilience_band === 'moderate') {
    return `Building Resilience (${learning_resilience}/100) - You're developing grit`;
  } else {
    return `Resilience Challenge (${learning_resilience}/100) - Work on persistence with tough problems`;
  }
}

/**
 * Helper: Generate Foundation Readiness
 */
function generateFoundationReadiness(
  signals: BScBiologyY1Signals,
  indices: BScBiologyY1Indices
): {
  score: number;
  band: string;
  priority_areas: string[];
  strengths: string[];
} {
  const { foundation_readiness, learning_resilience, intrinsic_motivation } = indices;

  const foundation_score = Math.round(
    (foundation_readiness * 0.5 + learning_resilience * 0.3 + intrinsic_motivation * 0.2)
  );

  const band =
    foundation_score >= 70 ? 'Solid Foundation' : foundation_score >= 50 ? 'Building Phase' : 'Needs Reinforcement';

  const priority_areas: string[] = [];
  const strengths: string[] = [];

  // Identify priority areas
  if (foundation_readiness < 60) priority_areas.push('Biological Foundation (Cell Biology, Molecular Biology)');
  if (learning_resilience < 60) priority_areas.push('Problem-Solving Persistence');
  if (intrinsic_motivation < 60) priority_areas.push('Passion & Interest Cultivation');
  if (signals.lab_comfort < 0.5) priority_areas.push('Lab Comfort & Experimental Skills');
  if (signals.career_awareness_entry < 0.5) priority_areas.push('Career Path Exploration');

  // Identify strengths
  if (foundation_readiness >= 70) strengths.push('Strong Biological Foundation');
  if (learning_resilience >= 70) strengths.push('High Learning Resilience');
  if (intrinsic_motivation >= 70) strengths.push('Intrinsically Motivated');
  if (indices.experimental_biology_score >= 70) strengths.push('Lab & Experimental Affinity');
  if (signals.theoretical_biology_curiosity >= 0.7) strengths.push('Deep Theoretical Curiosity');
  if (indices.systems_thinking_score >= 70) strengths.push('Systems Thinking Ability');

  return {
    score: foundation_score,
    band,
    priority_areas: priority_areas.length > 0 ? priority_areas : ['Continue building all areas'],
    strengths: strengths.length > 0 ? strengths : ['Your foundation is emerging'],
  };
}

/**
 * Helper: Generate Career Clusters Preview
 */
function generateCareerClustersPreview(
  signals: BScBiologyY1Signals,
  indices: BScBiologyY1Indices
): Array<{
  cluster_id: string;
  name: string;
  fit_score: number;
  band: 'high' | 'moderate' | 'low';
}> {
  const clusters = [
    {
      cluster_id: 'research_academia',
      name: 'Academic Research & PhD',
      fit_score: Math.round(
        (signals.research_interest * 0.4 +
          indices.intrinsic_motivation / 100 * 0.3 +
          (1 - signals.financial_pressure) * 0.2 +
          signals.masters_planning * 0.1) *
          100
      ),
    },
    {
      cluster_id: 'teaching_education',
      name: 'Teaching & Education',
      fit_score: Math.round(
        (signals.teaching_interest * 0.5 +
          signals.research_interest * 0.2 +
          indices.intrinsic_motivation / 100 * 0.2 +
          signals.conceptual_learning * 0.1) *
          100
      ),
    },
    {
      cluster_id: 'pharma_biotech',
      name: 'Pharmaceutical & Biotech Industry',
      fit_score: Math.round(
        (signals.industry_interest * 0.4 +
          indices.experimental_biology_score / 100 * 0.3 +
          signals.data_analysis_interest * 0.2 +
          signals.problem_solving_learning * 0.1) *
          100
      ),
    },
    {
      cluster_id: 'medical_diagnostics',
      name: 'Medical Diagnostics & Healthcare',
      fit_score: Math.round(
        (indices.experimental_biology_score / 100 * 0.4 +
          signals.observation_accuracy * 0.3 +
          signals.microscopy_skills * 0.2 +
          signals.problem_solving_learning * 0.1) *
          100
      ),
    },
    {
      cluster_id: 'environmental_biology',
      name: 'Environmental Biology & Conservation',
      fit_score: Math.round(
        (indices.systems_thinking_score / 100 * 0.4 +
          signals.taxonomic_reasoning * 0.3 +
          signals.diversity_comprehension * 0.2 +
          signals.research_interest * 0.1) *
          100
      ),
    },
    {
      cluster_id: 'data_science_tech',
      name: 'Data Science & Bioinformatics',
      fit_score: Math.round(
        (signals.tech_interest * 0.4 +
          indices.systems_thinking_score / 100 * 0.3 +
          signals.industry_interest * 0.2 +
          signals.problem_solving_learning * 0.1) *
          100
      ),
    },
  ];

  return clusters.map(cluster => ({
    ...cluster,
    band: cluster.fit_score >= 70 ? 'high' : cluster.fit_score >= 40 ? 'moderate' : 'low',
  }));
}

/**
 * Helper: Generate Learning Recommendations
 */
function generateLearningRecommendations(
  signals: BScBiologyY1Signals,
  indices: BScBiologyY1Indices
): {
  primary_style: string;
  resources: string[];
  focus_areas: string[];
} {
  const { dominant_learning_style, foundation_readiness, biology_archetype } = indices;

  const styleResources: Record<string, string[]> = {
    visual: [
      '3D cell structure animations (Khan Academy, YouTube)',
      'Interactive biology diagrams (BioRender, Visible Body)',
      'Microscopy image databases',
      'Crash Course Biology videos',
    ],
    conceptual: [
      'Textbooks: "Campbell Biology" by Urry et al.',
      'MIT OpenCourseWare Biology lectures',
      'Conceptual biology problem sets',
      'Biology podcasts and discussions',
    ],
    problem_solving: [
      'Practice problem sets from textbooks',
      'Biology Olympiad problems',
      'Case studies in biology',
      'Online biology problem banks',
    ],
    derivation: [
      'Step-by-step process explanations',
      'Metabolic pathway diagrams',
      'Detailed mechanism workbooks',
      'Solution manuals with explanations',
    ],
  };

  const resources = styleResources[dominant_learning_style] || styleResources.visual;

  const focus_areas: string[] = [];
  if (foundation_readiness < 60) {
    focus_areas.push('Cell structure and organelle functions');
    focus_areas.push('Biomolecule structure-function relationships');
    focus_areas.push('Basic metabolic pathways');
  }
  if (indices.systems_thinking_score < 60) {
    focus_areas.push('Systems-level thinking in biology');
    focus_areas.push('Connecting molecular to organismal levels');
  }
  if (indices.experimental_biology_score < 60) {
    focus_areas.push('Microscopy techniques');
    focus_areas.push('Lab safety and protocols');
    focus_areas.push('Experimental observation skills');
  }
  if (biology_archetype === 'theorist' && indices.experimental_biology_score < 50) {
    focus_areas.push('Bridge theory to practical applications');
  }
  if (focus_areas.length === 0) {
    focus_areas.push('Continue building depth in your strengths');
    focus_areas.push('Explore interdisciplinary connections');
  }

  return {
    primary_style: `Your learning style is ${dominant_learning_style.replace('_', ' ')}`,
    resources,
    focus_areas,
  };
}

