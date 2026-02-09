/**
 * B.Sc Physics Year 1 Analytics Engine
 * Computes all analytics for first-year physics students
 */

export interface BScPhysicsY1Signals {
  // S1: Identity & Choice
  choice_clarity: number;
  intrinsic_interest: number;
  engineering_backup: number;
  career_awareness_entry: number;

  // S2: The Physics Triangle
  theoretical_curiosity: number;
  mathematical_comfort: number;
  experimental_affinity: number;
  abstract_visualization: number;

  // S3: Mathematical Foundation
  calculus_comfort: number;
  algebra_strength: number;
  math_anxiety: number;
  derivation_patience: number;

  // S4: Learning Style
  visual_learning: number;
  derivation_learning: number;
  problem_solving_learning: number;
  conceptual_learning: number;

  // S5: Lab & Experimental
  lab_comfort: number;
  instrument_handling: number;
  data_analysis_interest: number;
  error_analysis_patience: number;

  // S6: Persistence & Frustration
  problem_persistence: number;
  confusion_tolerance: number;
  failure_resilience: number;
  learning_patience: number;

  // S7: Career Orientation
  research_interest: number;
  teaching_interest: number;
  industry_interest: number;
  tech_interest: number;
  space_astronomy_passion: number;
  quantum_fascination: number;

  // S8: Financial & Practical
  financial_pressure: number;
  masters_planning: number;
  geographic_flexibility: number;
  scholarship_awareness: number;
  family_support: number;
}

export interface BScPhysicsY1Indices {
  // Core Indices (0-100)
  theoretical_score: number;
  mathematical_score: number;
  experimental_score: number;
  math_readiness: number;
  learning_resilience: number;
  career_clarity: number;
  financial_pressure_index: number;
  intrinsic_motivation: number;

  // Derived Bands
  math_readiness_band: 'strong' | 'building' | 'needs_work';
  resilience_band: 'high' | 'moderate' | 'low';
  career_clarity_band: 'clear' | 'emerging' | 'exploring';
  financial_pressure_band: 'low' | 'moderate' | 'high';
  motivation_band: 'intrinsic' | 'mixed' | 'external';
  
  // Triangle Position
  physics_archetype: 'theorist' | 'mathematician' | 'experimenter' | 'balanced';
  dominant_learning_style: 'visual' | 'derivation' | 'problem_solving' | 'conceptual';
}

export interface BScPhysicsY1Analytics {
  // Primary Analytics (8 Cards)
  identity_clarity: string;
  physics_triangle_position: string;
  mathematical_foundation: string;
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
  signals: BScPhysicsY1Signals;
  indices: BScPhysicsY1Indices;
  confidence_score: number;
}

/**
 * Compute all indices from signals
 */
export function computeBScPhysicsY1Indices(signals: BScPhysicsY1Signals): BScPhysicsY1Indices {
  // 1. Physics Triangle Scores
  const theoretical_score = Math.round(
    (signals.theoretical_curiosity * 0.4 +
      signals.conceptual_learning * 0.3 +
      signals.space_astronomy_passion * 0.15 +
      signals.quantum_fascination * 0.15) *
      100
  );

  const mathematical_score = Math.round(
    (signals.mathematical_comfort * 0.35 +
      signals.calculus_comfort * 0.25 +
      signals.derivation_patience * 0.2 +
      signals.algebra_strength * 0.2) *
      100
  );

  const experimental_score = Math.round(
    (signals.experimental_affinity * 0.3 +
      signals.lab_comfort * 0.25 +
      signals.instrument_handling * 0.2 +
      signals.data_analysis_interest * 0.15 +
      signals.error_analysis_patience * 0.1) *
      100
  );

  // 2. Math Readiness Index
  const math_readiness = Math.round(
    (signals.calculus_comfort * 0.3 +
      signals.algebra_strength * 0.2 +
      signals.derivation_patience * 0.2 +
      signals.mathematical_comfort * 0.2 +
      (1 - signals.math_anxiety) * 0.1) *
      100
  );

  const math_readiness_band: 'strong' | 'building' | 'needs_work' =
    math_readiness >= 70 ? 'strong' : math_readiness >= 40 ? 'building' : 'needs_work';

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
    (signals.masters_planning +
      signals.research_interest +
      signals.industry_interest +
      signals.teaching_interest +
      signals.tech_interest) /
    5;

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
      signals.theoretical_curiosity * 0.25 +
      signals.choice_clarity * 0.2 +
      (1 - signals.engineering_backup) * 0.2) *
      100
  );

  const motivation_band: 'intrinsic' | 'mixed' | 'external' =
    intrinsic_motivation >= 70 ? 'intrinsic' : intrinsic_motivation >= 40 ? 'mixed' : 'external';

  // 7. Determine Physics Archetype
  const max_triangle_score = Math.max(theoretical_score, mathematical_score, experimental_score);
  const score_diff_threshold = 15;

  let physics_archetype: 'theorist' | 'mathematician' | 'experimenter' | 'balanced' = 'balanced';

  if (
    Math.abs(theoretical_score - mathematical_score) < score_diff_threshold &&
    Math.abs(theoretical_score - experimental_score) < score_diff_threshold &&
    Math.abs(mathematical_score - experimental_score) < score_diff_threshold
  ) {
    physics_archetype = 'balanced';
  } else if (theoretical_score === max_triangle_score && theoretical_score >= 60) {
    physics_archetype = 'theorist';
  } else if (mathematical_score === max_triangle_score && mathematical_score >= 60) {
    physics_archetype = 'mathematician';
  } else if (experimental_score === max_triangle_score && experimental_score >= 60) {
    physics_archetype = 'experimenter';
  }

  // 8. Determine Dominant Learning Style
  const learning_styles = [
    { name: 'visual' as const, score: signals.visual_learning },
    { name: 'derivation' as const, score: signals.derivation_learning },
    { name: 'problem_solving' as const, score: signals.problem_solving_learning },
    { name: 'conceptual' as const, score: signals.conceptual_learning },
  ];

  const dominant_learning_style =
    learning_styles.sort((a, b) => b.score - a.score)[0].name;

  return {
    theoretical_score,
    mathematical_score,
    experimental_score,
    math_readiness,
    learning_resilience,
    career_clarity,
    financial_pressure_index,
    intrinsic_motivation,
    math_readiness_band,
    resilience_band,
    career_clarity_band,
    financial_pressure_band,
    motivation_band,
    physics_archetype,
    dominant_learning_style,
  };
}

/**
 * Generate primary analytics strings
 */
export function generateBScPhysicsY1Analytics(
  signals: BScPhysicsY1Signals,
  indices: BScPhysicsY1Indices
): Omit<BScPhysicsY1Analytics, 'signals' | 'indices' | 'confidence_score'> {
  // Identity Clarity
  const identity_clarity = generateIdentityClarity(signals, indices);

  // Physics Triangle Position
  const physics_triangle_position = generatePhysicsTrianglePosition(indices);

  // Mathematical Foundation
  const mathematical_foundation = generateMathematicalFoundation(signals, indices);

  // Learning Orientation
  const learning_orientation = generateLearningOrientation(signals, indices);

  // Lab & Experimental Readiness
  const lab_experimental_readiness = generateLabReadiness(signals, indices);

  // Career Awareness
  const career_awareness = generateCareerAwareness(signals, indices);

  // Financial Reality
  const financial_reality = generateFinancialReality(signals, indices);

  // Resilience & Persistence
  const resilience_persistence = generateResilience(signals, indices);

  // Foundation Readiness (Enhanced)
  const foundation_readiness = generateFoundationReadiness(signals, indices);

  // Career Clusters Preview
  const career_clusters_preview = generateCareerClustersPreview(signals, indices);

  // Learning Recommendations
  const learning_recommendations = generateLearningRecommendations(signals, indices);

  return {
    identity_clarity,
    physics_triangle_position,
    mathematical_foundation,
    learning_orientation,
    lab_experimental_readiness,
    career_awareness,
    financial_reality,
    resilience_persistence,
    foundation_readiness,
    career_clusters_preview,
    learning_recommendations,
  };
}

/**
 * Helper: Generate Identity Clarity
 */
function generateIdentityClarity(
  signals: BScPhysicsY1Signals,
  indices: BScPhysicsY1Indices
): string {
  const { intrinsic_motivation, motivation_band } = indices;
  const { engineering_backup, choice_clarity } = signals;

  if (motivation_band === 'intrinsic' && choice_clarity >= 0.7) {
    return 'True Believer - Your curiosity drives you';
  } else if (engineering_backup >= 0.7) {
    return 'Engineering Backup - Finding your physics path';
  } else if (choice_clarity < 0.4) {
    return 'Exploring - Discovering your direction';
  } else {
    return 'Building Clarity - Your path is emerging';
  }
}

/**
 * Helper: Generate Physics Triangle Position
 */
function generatePhysicsTrianglePosition(indices: BScPhysicsY1Indices): string {
  const { physics_archetype, theoretical_score, mathematical_score, experimental_score } = indices;

  const archetypeDescriptions = {
    theorist: `Theoretical Thinker (Score: ${theoretical_score}/100) - Concepts and "why" drive you`,
    mathematician: `Mathematical Physicist (Score: ${mathematical_score}/100) - Equations and derivations excite you`,
    experimenter: `Experimental Explorer (Score: ${experimental_score}/100) - Labs and hands-on work energize you`,
    balanced: `Balanced Physicist (Theory: ${theoretical_score}, Math: ${mathematical_score}, Experiment: ${experimental_score}) - You blend all three beautifully`,
  };

  return archetypeDescriptions[physics_archetype];
}

/**
 * Helper: Generate Mathematical Foundation
 */
function generateMathematicalFoundation(
  signals: BScPhysicsY1Signals,
  indices: BScPhysicsY1Indices
): string {
  const { math_readiness, math_readiness_band } = indices;
  const { math_anxiety } = signals;

  if (math_readiness_band === 'strong') {
    return `Math is Your Superpower (${math_readiness}/100) - Lean into theoretical physics`;
  } else if (math_readiness_band === 'building' && math_anxiety < 0.5) {
    return `Math Foundation Building (${math_readiness}/100) - You're on the right track`;
  } else if (math_anxiety >= 0.6) {
    return `Math Anxiety Present (${math_readiness}/100) - Focus here or it'll haunt you in Year 2`;
  } else {
    return `Math Needs Attention (${math_readiness}/100) - Prioritize calculus and algebra now`;
  }
}

/**
 * Helper: Generate Learning Orientation
 */
function generateLearningOrientation(
  signals: BScPhysicsY1Signals,
  indices: BScPhysicsY1Indices
): string {
  const { dominant_learning_style } = indices;

  const styleDescriptions = {
    visual: 'Visual Learner - Use diagrams, animations, and YouTube (3Blue1Brown, Physics Girl)',
    derivation: 'Derivation Learner - You need to work through every step yourself',
    problem_solving: 'Problem Solver - You learn by doing practice problems',
    conceptual: 'Conceptual Thinker - You grasp principles first, then details',
  };

  return styleDescriptions[dominant_learning_style];
}

/**
 * Helper: Generate Lab Readiness
 */
function generateLabReadiness(
  signals: BScPhysicsY1Signals,
  indices: BScPhysicsY1Indices
): string {
  const { experimental_score } = indices;
  const { lab_comfort, error_analysis_patience } = signals;

  if (experimental_score >= 70 && lab_comfort >= 0.7) {
    return `Lab is Your Strength (${experimental_score}/100) - Seek experimental physics internships`;
  } else if (experimental_score >= 50 && error_analysis_patience >= 0.6) {
    return `Developing Lab Skills (${experimental_score}/100) - You're patient with experiments`;
  } else if (lab_comfort < 0.4) {
    return `Theory-Focused (${experimental_score}/100) - Lab work isn't your preference`;
  } else {
    return `Building Lab Comfort (${experimental_score}/100) - Practicals are a learning curve`;
  }
}

/**
 * Helper: Generate Career Awareness
 */
function generateCareerAwareness(
  signals: BScPhysicsY1Signals,
  indices: BScPhysicsY1Indices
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
  signals: BScPhysicsY1Signals,
  indices: BScPhysicsY1Indices
): string {
  const { financial_pressure_band, financial_pressure_index } = indices;
  const { masters_planning } = signals;

  if (financial_pressure_band === 'low' && masters_planning >= 0.7) {
    return `Low Financial Pressure (${financial_pressure_index}/100) - You can afford the research path (M.Sc → PhD)`;
  } else if (financial_pressure_band === 'moderate') {
    return `Moderate Pressure (${financial_pressure_index}/100) - Plan smart: M.Sc with scholarship, then reassess`;
  } else if (financial_pressure_band === 'high') {
    return `High Financial Pressure (${financial_pressure_index}/100) - Consider bridge careers (Data Science, Applied Physics)`;
  } else {
    return `Financial Reality (${financial_pressure_index}/100) - Balance passion with practical planning`;
  }
}

/**
 * Helper: Generate Resilience
 */
function generateResilience(
  signals: BScPhysicsY1Signals,
  indices: BScPhysicsY1Indices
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
  signals: BScPhysicsY1Signals,
  indices: BScPhysicsY1Indices
): {
  score: number;
  band: string;
  priority_areas: string[];
  strengths: string[];
} {
  const { math_readiness, learning_resilience, intrinsic_motivation } = indices;

  const foundation_score = Math.round(
    (math_readiness * 0.5 + learning_resilience * 0.3 + intrinsic_motivation * 0.2)
  );

  const band =
    foundation_score >= 70 ? 'Solid Foundation' : foundation_score >= 50 ? 'Building Phase' : 'Needs Reinforcement';

  const priority_areas: string[] = [];
  const strengths: string[] = [];

  // Identify priority areas
  if (math_readiness < 60) priority_areas.push('Mathematical Foundation (Calculus, Algebra)');
  if (learning_resilience < 60) priority_areas.push('Problem-Solving Persistence');
  if (intrinsic_motivation < 60) priority_areas.push('Passion & Interest Cultivation');
  if (signals.lab_comfort < 0.5) priority_areas.push('Lab Comfort & Experimental Skills');
  if (signals.career_awareness_entry < 0.5) priority_areas.push('Career Path Exploration');

  // Identify strengths
  if (math_readiness >= 70) strengths.push('Strong Mathematical Foundation');
  if (learning_resilience >= 70) strengths.push('High Learning Resilience');
  if (intrinsic_motivation >= 70) strengths.push('Intrinsically Motivated');
  if (indices.experimental_score >= 70) strengths.push('Lab & Experimental Affinity');
  if (signals.theoretical_curiosity >= 0.7) strengths.push('Deep Theoretical Curiosity');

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
  signals: BScPhysicsY1Signals,
  indices: BScPhysicsY1Indices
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
      cluster_id: 'data_science_tech',
      name: 'Data Science & Tech',
      fit_score: Math.round(
        (signals.tech_interest * 0.4 +
          indices.mathematical_score / 100 * 0.3 +
          signals.industry_interest * 0.2 +
          signals.problem_solving_learning * 0.1) *
          100
      ),
    },
    {
      cluster_id: 'space_astronomy',
      name: 'Space & Astronomy',
      fit_score: Math.round(
        (signals.space_astronomy_passion * 0.5 +
          signals.research_interest * 0.3 +
          indices.theoretical_score / 100 * 0.2) *
          100
      ),
    },
    {
      cluster_id: 'industry_applied',
      name: 'Industry R&D & Applied Physics',
      fit_score: Math.round(
        (signals.industry_interest * 0.4 +
          indices.experimental_score / 100 * 0.3 +
          signals.data_analysis_interest * 0.2 +
          signals.problem_solving_learning * 0.1) *
          100
      ),
    },
  ];

  return clusters
    .map((cluster) => ({
      ...cluster,
      band: (cluster.fit_score >= 70 ? 'high' : cluster.fit_score >= 50 ? 'moderate' : 'low') as
        | 'high'
        | 'moderate'
        | 'low',
    }))
    .sort((a, b) => b.fit_score - a.fit_score);
}

/**
 * Helper: Generate Learning Recommendations
 */
function generateLearningRecommendations(
  signals: BScPhysicsY1Signals,
  indices: BScPhysicsY1Indices
): {
  primary_style: string;
  resources: string[];
  focus_areas: string[];
} {
  const { dominant_learning_style, math_readiness_band } = indices;

  const styleResources = {
    visual: [
      '3Blue1Brown (YouTube) - Visual Math & Physics',
      'Physics Girl (YouTube) - Conceptual Physics',
      'MIT OCW - Video Lectures',
    ],
    derivation: [
      'Griffiths - Introduction to Quantum Mechanics',
      'MIT OCW - Lecture Notes with Full Derivations',
      'Physics Stack Exchange - Derivation Discussions',
    ],
    problem_solving: [
      'HC Verma - Concepts of Physics (Problem Sets)',
      'Resnick & Halliday - Practice Problems',
      'Physics Olympiad Problems',
    ],
    conceptual: [
      'Feynman Lectures on Physics',
      'The Elegant Universe (Brian Greene)',
      'Khan Academy - Conceptual Physics',
    ],
  };

  const focus_areas: string[] = [];

  if (math_readiness_band === 'needs_work') {
    focus_areas.push('Strengthen Calculus & Algebra immediately');
  }
  if (signals.theoretical_curiosity >= 0.7) {
    focus_areas.push('Explore Quantum Mechanics & Astrophysics early');
  }
  if (indices.experimental_score >= 70) {
    focus_areas.push('Seek summer lab internships');
  }
  if (signals.career_awareness_entry < 0.5) {
    focus_areas.push('Research career paths beyond teaching');
  }

  return {
    primary_style: dominant_learning_style,
    resources: styleResources[dominant_learning_style],
    focus_areas,
  };
}

/**
 * Main function: Compute full analytics
 */
export function computeBScPhysicsY1Analytics(
  signals: BScPhysicsY1Signals
): BScPhysicsY1Analytics {
  const indices = computeBScPhysicsY1Indices(signals);
  const analytics = generateBScPhysicsY1Analytics(signals, indices);

  // Compute confidence score
  const confidence_score = Math.round(
    (indices.intrinsic_motivation * 0.3 +
      indices.math_readiness * 0.3 +
      indices.learning_resilience * 0.2 +
      indices.career_clarity * 0.2)
  );

  return {
    ...analytics,
    signals,
    indices,
    confidence_score,
  };
}


