/**
 * B.Sc Chemistry Year 1 Analytics Engine
 * Computes all analytics for first-year chemistry students
 * Mirrors B.Sc Physics Y1 structure with Chemistry-specific signals
 */

export interface BScChemistryY1Signals {
  // S1: Identity & Choice (generic psychological signals)
  choice_clarity: number;
  intrinsic_interest: number;
  career_awareness_entry: number;

  // S2: Chemistry Triangle (equivalent to Physics Triangle)
  theoretical_chemistry_curiosity: number;  // Conceptual chemistry interest
  quantitative_reasoning: number;           // Stoichiometry, calculations
  experimental_lab_affinity: number;        // Lab work, hands-on

  // S3: Chemical Foundation (Chemistry-specific academic signals)
  chemical_concept_entry: number;
  reaction_mechanism_understanding: number;
  stoichiometric_reasoning: number;
  lab_safety_awareness: number;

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

export interface BScChemistryY1Indices {
  // Core Indices (0-100)
  theoretical_chemistry_score: number;
  quantitative_score: number;
  experimental_chemistry_score: number;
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

  // Chemistry Triangle Position
  chemistry_archetype: 'theorist' | 'quantitative' | 'experimental' | 'balanced';
  dominant_learning_style: 'visual' | 'conceptual' | 'problem_solving' | 'derivation';
}

export interface BScChemistryY1Analytics {
  // Primary Analytics (8 Cards)
  identity_clarity: string;
  chemistry_triangle_position: string;
  chemical_foundation: string;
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
  signals: BScChemistryY1Signals;
  indices: BScChemistryY1Indices;
  confidence_score: number;
}

/**
 * Compute all indices from signals
 */
export function computeBScChemistryY1Indices(signals: BScChemistryY1Signals): BScChemistryY1Indices {
  // 1. Chemistry Triangle Scores
  const theoretical_chemistry_score = Math.round(
    (signals.theoretical_chemistry_curiosity * 0.4 +
      signals.conceptual_learning * 0.3 +
      signals.chemical_concept_entry * 0.2 +
      signals.reaction_mechanism_understanding * 0.1) *
      100
  );

  const quantitative_score = Math.round(
    (signals.quantitative_reasoning * 0.4 +
      signals.stoichiometric_reasoning * 0.35 +
      signals.problem_solving_learning * 0.15 +
      signals.derivation_learning * 0.1) *
      100
  );

  const experimental_chemistry_score = Math.round(
    (signals.experimental_lab_affinity * 0.3 +
      signals.lab_comfort * 0.25 +
      signals.lab_safety_awareness * 0.2 +
      signals.instrument_handling * 0.15 +
      signals.data_analysis_interest * 0.1) *
      100
  );

  // 2. Foundation Readiness Index
  const foundation_readiness = Math.round(
    (signals.chemical_concept_entry * 0.25 +
      signals.reaction_mechanism_understanding * 0.2 +
      signals.stoichiometric_reasoning * 0.2 +
      signals.lab_safety_awareness * 0.15 +
      signals.quantitative_reasoning * 0.2) *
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
      signals.theoretical_chemistry_curiosity * 0.25 +
      signals.choice_clarity * 0.2 +
      signals.experimental_lab_affinity * 0.2) *
      100
  );

  const motivation_band: 'intrinsic' | 'mixed' | 'external' =
    intrinsic_motivation >= 70 ? 'intrinsic' : intrinsic_motivation >= 40 ? 'mixed' : 'external';

  // 7. Determine Chemistry Archetype
  const max_triangle_score = Math.max(theoretical_chemistry_score, quantitative_score, experimental_chemistry_score);
  const score_diff_threshold = 15;

  let chemistry_archetype: 'theorist' | 'quantitative' | 'experimental' | 'balanced' = 'balanced';

  if (
    Math.abs(theoretical_chemistry_score - quantitative_score) < score_diff_threshold &&
    Math.abs(theoretical_chemistry_score - experimental_chemistry_score) < score_diff_threshold &&
    Math.abs(quantitative_score - experimental_chemistry_score) < score_diff_threshold
  ) {
    chemistry_archetype = 'balanced';
  } else if (theoretical_chemistry_score === max_triangle_score && theoretical_chemistry_score >= 60) {
    chemistry_archetype = 'theorist';
  } else if (quantitative_score === max_triangle_score && quantitative_score >= 60) {
    chemistry_archetype = 'quantitative';
  } else if (experimental_chemistry_score === max_triangle_score && experimental_chemistry_score >= 60) {
    chemistry_archetype = 'experimental';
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
    theoretical_chemistry_score,
    quantitative_score,
    experimental_chemistry_score,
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
    chemistry_archetype,
    dominant_learning_style,
  };
}

/**
 * Compute full analytics from signals
 */
export function computeBScChemistryY1Analytics(signals: BScChemistryY1Signals): BScChemistryY1Analytics {
  const indices = computeBScChemistryY1Indices(signals);

  // Generate primary analytics strings
  const identity_clarity = generateIdentityClarity(signals, indices);
  const chemistry_triangle_position = generateChemistryTrianglePosition(indices);
  const chemical_foundation = generateChemicalFoundation(signals, indices);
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
    chemistry_triangle_position,
    chemical_foundation,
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
  signals: BScChemistryY1Signals,
  indices: BScChemistryY1Indices
): string {
  const { intrinsic_motivation, motivation_band } = indices;
  const { choice_clarity } = signals;

  if (motivation_band === 'intrinsic' && choice_clarity >= 0.7) {
    return 'True Believer - Your curiosity drives you';
  } else if (choice_clarity < 0.4) {
    return 'Exploring - Discovering your direction';
  } else {
    return 'Building Clarity - Your path is emerging';
  }
}

/**
 * Helper: Generate Chemistry Triangle Position
 */
function generateChemistryTrianglePosition(indices: BScChemistryY1Indices): string {
  const { chemistry_archetype, theoretical_chemistry_score, quantitative_score, experimental_chemistry_score } = indices;

  const archetypeDescriptions = {
    theorist: `Theoretical Chemist (Score: ${theoretical_chemistry_score}/100) - Concepts and mechanisms drive you`,
    quantitative: `Quantitative Chemist (Score: ${quantitative_score}/100) - Calculations and stoichiometry excite you`,
    experimental: `Experimental Chemist (Score: ${experimental_chemistry_score}/100) - Labs and hands-on work energize you`,
    balanced: `Balanced Chemist (Theory: ${theoretical_chemistry_score}, Quantitative: ${quantitative_score}, Experimental: ${experimental_chemistry_score}) - You blend all three beautifully`,
  };

  return archetypeDescriptions[chemistry_archetype];
}

/**
 * Helper: Generate Chemical Foundation
 */
function generateChemicalFoundation(
  signals: BScChemistryY1Signals,
  indices: BScChemistryY1Indices
): string {
  const { foundation_readiness, foundation_readiness_band } = indices;

  if (foundation_readiness_band === 'strong') {
    return `Strong Foundation (${foundation_readiness}/100) - Lean into advanced chemistry`;
  } else if (foundation_readiness_band === 'building') {
    return `Building Foundation (${foundation_readiness}/100) - You're on the right track`;
  } else {
    return `Foundation Needs Attention (${foundation_readiness}/100) - Focus on core concepts`;
  }
}

/**
 * Helper: Generate Learning Orientation
 */
function generateLearningOrientation(
  signals: BScChemistryY1Signals,
  indices: BScChemistryY1Indices
): string {
  const { dominant_learning_style } = indices;

  const styleDescriptions = {
    visual: 'Visual Learner - Use diagrams, molecular models, and visualization tools',
    conceptual: 'Conceptual Thinker - You grasp principles first, then details',
    problem_solving: 'Problem Solver - You learn by doing practice problems and solving equations',
    derivation: 'Derivation Learner - You need to work through every step yourself',
  };

  return styleDescriptions[dominant_learning_style];
}

/**
 * Helper: Generate Lab Readiness
 */
function generateLabReadiness(
  signals: BScChemistryY1Signals,
  indices: BScChemistryY1Indices
): string {
  const { experimental_chemistry_score } = indices;
  const { lab_comfort, error_analysis_patience } = signals;

  if (experimental_chemistry_score >= 70 && lab_comfort >= 0.7) {
    return `Lab is Your Strength (${experimental_chemistry_score}/100) - Seek experimental chemistry opportunities`;
  } else if (experimental_chemistry_score >= 50 && error_analysis_patience >= 0.6) {
    return `Developing Lab Skills (${experimental_chemistry_score}/100) - You're patient with experiments`;
  } else if (lab_comfort < 0.4) {
    return `Theory-Focused (${experimental_chemistry_score}/100) - Lab work isn't your preference`;
  } else {
    return `Building Lab Comfort (${experimental_chemistry_score}/100) - Practicals are a learning curve`;
  }
}

/**
 * Helper: Generate Career Awareness
 */
function generateCareerAwareness(
  signals: BScChemistryY1Signals,
  indices: BScChemistryY1Indices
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
  signals: BScChemistryY1Signals,
  indices: BScChemistryY1Indices
): string {
  const { financial_pressure_band, financial_pressure_index } = indices;
  const { masters_planning } = signals;

  if (financial_pressure_band === 'low' && masters_planning >= 0.7) {
    return `Low Financial Pressure (${financial_pressure_index}/100) - You can afford the research path (M.Sc → PhD)`;
  } else if (financial_pressure_band === 'moderate') {
    return `Moderate Pressure (${financial_pressure_index}/100) - Plan smart: M.Sc with scholarship, then reassess`;
  } else if (financial_pressure_band === 'high') {
    return `High Financial Pressure (${financial_pressure_index}/100) - Consider bridge careers (Pharma Industry, Applied Chemistry)`;
  } else {
    return `Financial Reality (${financial_pressure_index}/100) - Balance passion with practical planning`;
  }
}

/**
 * Helper: Generate Resilience
 */
function generateResilience(
  signals: BScChemistryY1Signals,
  indices: BScChemistryY1Indices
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
  signals: BScChemistryY1Signals,
  indices: BScChemistryY1Indices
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
  if (foundation_readiness < 60) priority_areas.push('Chemical Foundation (Core Concepts, Mechanisms)');
  if (learning_resilience < 60) priority_areas.push('Problem-Solving Persistence');
  if (intrinsic_motivation < 60) priority_areas.push('Passion & Interest Cultivation');
  if (signals.lab_comfort < 0.5) priority_areas.push('Lab Comfort & Experimental Skills');
  if (signals.career_awareness_entry < 0.5) priority_areas.push('Career Path Exploration');

  // Identify strengths
  if (foundation_readiness >= 70) strengths.push('Strong Chemical Foundation');
  if (learning_resilience >= 70) strengths.push('High Learning Resilience');
  if (intrinsic_motivation >= 70) strengths.push('Intrinsically Motivated');
  if (indices.experimental_chemistry_score >= 70) strengths.push('Lab & Experimental Affinity');
  if (signals.theoretical_chemistry_curiosity >= 0.7) strengths.push('Deep Theoretical Curiosity');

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
  signals: BScChemistryY1Signals,
  indices: BScChemistryY1Indices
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
      cluster_id: 'pharma_industry',
      name: 'Pharmaceutical & Chemical Industry',
      fit_score: Math.round(
        (signals.industry_interest * 0.4 +
          indices.experimental_chemistry_score / 100 * 0.3 +
          signals.data_analysis_interest * 0.2 +
          signals.problem_solving_learning * 0.1) *
          100
      ),
    },
    {
      cluster_id: 'analytical_chemistry',
      name: 'Analytical & Quality Control',
      fit_score: Math.round(
        (indices.quantitative_score / 100 * 0.4 +
          signals.data_analysis_interest * 0.3 +
          signals.experimental_lab_affinity * 0.2 +
          signals.problem_solving_learning * 0.1) *
          100
      ),
    },
    {
      cluster_id: 'data_science_tech',
      name: 'Data Science & Tech',
      fit_score: Math.round(
        (signals.tech_interest * 0.4 +
          indices.quantitative_score / 100 * 0.3 +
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
  signals: BScChemistryY1Signals,
  indices: BScChemistryY1Indices
): {
  primary_style: string;
  resources: string[];
  focus_areas: string[];
} {
  const { dominant_learning_style, foundation_readiness, chemistry_archetype } = indices;

  const styleResources: Record<string, string[]> = {
    visual: [
      'Molecular visualization apps (Molecules, ChemDraw)',
      '3D molecular models and animations',
      'Khan Academy Chemistry videos',
      'Crash Course Chemistry YouTube series',
    ],
    conceptual: [
      'Textbooks: "Principles of Chemistry" by Zumdahl',
      'MIT OpenCourseWare Chemistry lectures',
      'Conceptual chemistry problem sets',
      'Chemistry podcasts and discussions',
    ],
    problem_solving: [
      'Practice problem sets from textbooks',
      'ACS Chemistry Olympiad problems',
      'Stoichiometry and equilibrium practice',
      'Online chemistry problem banks',
    ],
    derivation: [
      'Step-by-step mechanism explanations',
      'Thermodynamics derivations',
      'Kinetics derivation workbooks',
      'Detailed solution manuals',
    ],
  };

  const resources = styleResources[dominant_learning_style] || styleResources.visual;

  const focus_areas: string[] = [];
  if (foundation_readiness < 60) {
    focus_areas.push('Core chemical bonding and periodic trends');
    focus_areas.push('Balancing equations and stoichiometry');
  }
  if (indices.quantitative_score < 60) {
    focus_areas.push('Mathematical problem-solving in chemistry');
    focus_areas.push('Unit conversions and calculations');
  }
  if (indices.experimental_chemistry_score < 60) {
    focus_areas.push('Lab safety protocols');
    focus_areas.push('Experimental techniques');
  }
  if (chemistry_archetype === 'theorist' && indices.experimental_chemistry_score < 50) {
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

