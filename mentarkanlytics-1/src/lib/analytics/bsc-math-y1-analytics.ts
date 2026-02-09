/**
 * B.Sc Mathematics Year 1 Analytics Engine
 * Computes all analytics for first-year mathematics students
 */

export interface BScMathY1Signals {
  // S1: Academic Signals (Year 1)
  logic_first_reasoning: number;
  symbolic_decomposition: number;
  conceptual_derivation_focus: number;
  structural_thinking_entry: number;
  stepwise_proof_processing: number;

  // S2: Psychological Signals (Year 1)
  example_scaffold_dependence: number;
  alternative_path_seeking: number;
  practice_driven_confidence: number;
  procedural_computation_focus: number;

  // S3: Hidden/Negative Signals (for inverse weighting)
  formula_reliance: number;
  proof_self_doubt: number;
  proof_avoidance: number;
  exam_oriented_revision: number;
  notation_example_dependency: number;
  notation_overwhelm: number;
  surface_symbol_learning: number;
  formula_memory_strategy: number;
  method_recall_dependence: number;
  model_following_preference: number;
  delayed_engagement: number;

  // S4: Financial & Practical Signals (optional, defaults to 0 if not available)
  financial_pressure?: number;
  masters_planning?: number;
  family_support?: number;
  scholarship_awareness?: number;
}

export interface BScMathY1Indices {
  // Core Indices (0-100)
  abstraction_readiness: number; // Mathematical Entry Abstraction Readiness
  learning_stability: number; // Learning Stability (Year-1 Mathematics)
  proof_comfort: number; // Early Proof Comfort

  // Derived Bands
  abstraction_readiness_band: 'strong' | 'building' | 'needs_work';
  learning_stability_band: 'high' | 'moderate' | 'low';
  proof_comfort_band: 'high' | 'moderate' | 'low';

  // Mathematical Thinking Style
  thinking_style: 'logical_first' | 'example_driven' | 'balanced' | 'computation_focused';
  dominant_approach: 'conceptual' | 'procedural' | 'structural' | 'proof_based';

  // Financial Pressure Index
  financial_pressure_index: number;
  financial_pressure_band: 'low' | 'moderate' | 'high';
}

export interface BScMathY1Analytics {
  // Primary Analytics (6-8 Cards)
  abstraction_readiness_assessment: string;
  proof_comfort_level: string;
  learning_stability_pattern: string;
  mathematical_thinking_style: string;
  foundation_strength: string;
  transition_readiness: string;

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
  signals: BScMathY1Signals;
  indices: BScMathY1Indices;
  confidence_score: number;
}

/**
 * Compute all indices from signals
 */
export function computeBScMathY1Indices(signals: BScMathY1Signals): BScMathY1Indices {
  // 1. Mathematical Entry Abstraction Readiness
  const abstraction_readiness = Math.round(
    (signals.logic_first_reasoning * 0.25 +
      signals.symbolic_decomposition * 0.2 +
      signals.conceptual_derivation_focus * 0.25 +
      signals.structural_thinking_entry * 0.15 +
      signals.stepwise_proof_processing * 0.15) *
      100
  );

  const abstraction_readiness_band: 'strong' | 'building' | 'needs_work' =
    abstraction_readiness >= 70 ? 'strong' : abstraction_readiness >= 40 ? 'building' : 'needs_work';

  // 2. Learning Stability (Year-1 Mathematics)
  const learning_stability = Math.round(
    (signals.practice_driven_confidence * 0.3 +
      signals.procedural_computation_focus * 0.25 +
      (1 - signals.exam_oriented_revision) * 0.2 +
      (1 - signals.formula_reliance) * 0.25) *
      100
  );

  const learning_stability_band: 'high' | 'moderate' | 'low' =
    learning_stability >= 70 ? 'high' : learning_stability >= 40 ? 'moderate' : 'low';

  // 3. Early Proof Comfort
  const proof_comfort = Math.round(
    (signals.stepwise_proof_processing * 0.4 +
      (1 - signals.proof_avoidance) * 0.3 +
      (1 - signals.proof_self_doubt) * 0.3) *
      100
  );

  const proof_comfort_band: 'high' | 'moderate' | 'low' =
    proof_comfort >= 70 ? 'high' : proof_comfort >= 40 ? 'moderate' : 'low';

  // 4. Determine Mathematical Thinking Style
  const logical_score = signals.logic_first_reasoning;
  const example_score = signals.example_scaffold_dependence;
  const computation_score = signals.procedural_computation_focus;
  const conceptual_score = signals.conceptual_derivation_focus;

  const max_style_score = Math.max(logical_score, example_score, computation_score, conceptual_score);
  const score_diff_threshold = 0.15;

  let thinking_style: 'logical_first' | 'example_driven' | 'balanced' | 'computation_focused' = 'balanced';
  let dominant_approach: 'conceptual' | 'procedural' | 'structural' | 'proof_based' = 'conceptual';

  if (
    Math.abs(logical_score - example_score) < score_diff_threshold &&
    Math.abs(logical_score - computation_score) < score_diff_threshold &&
    Math.abs(logical_score - conceptual_score) < score_diff_threshold
  ) {
    thinking_style = 'balanced';
    dominant_approach = 'conceptual';
  } else if (logical_score === max_style_score && logical_score >= 0.6) {
    thinking_style = 'logical_first';
    dominant_approach = 'proof_based';
  } else if (example_score === max_style_score && example_score >= 0.6) {
    thinking_style = 'example_driven';
    dominant_approach = 'procedural';
  } else if (computation_score === max_style_score && computation_score >= 0.6) {
    thinking_style = 'computation_focused';
    dominant_approach = 'procedural';
  } else if (conceptual_score === max_style_score && conceptual_score >= 0.6) {
    thinking_style = 'logical_first';
    dominant_approach = 'conceptual';
  } else if (signals.structural_thinking_entry >= 0.6) {
    dominant_approach = 'structural';
  }

  // 5. Financial Pressure Index
  const financial_pressure_raw = signals.financial_pressure ?? 0.5; // Default to moderate if not available
  const family_support_raw = signals.family_support ?? 0.7; // Default to high if not available
  const masters_planning_raw = signals.masters_planning ?? 0.5; // Default to moderate if not available

  const financial_pressure_index = Math.round(
    (financial_pressure_raw * 0.5 +
      (1 - family_support_raw) * 0.3 +
      (1 - masters_planning_raw) * 0.2) *
      100
  );

  const financial_pressure_band: 'low' | 'moderate' | 'high' =
    financial_pressure_index < 30
      ? 'low'
      : financial_pressure_index < 60
      ? 'moderate'
      : 'high';

  return {
    abstraction_readiness,
    learning_stability,
    proof_comfort,
    abstraction_readiness_band,
    learning_stability_band,
    proof_comfort_band,
    thinking_style,
    dominant_approach,
    financial_pressure_index,
    financial_pressure_band,
  };
}

/**
 * Generate primary analytics strings
 */
export function generateBScMathY1Analytics(
  signals: BScMathY1Signals,
  indices: BScMathY1Indices
): Omit<BScMathY1Analytics, 'signals' | 'indices' | 'confidence_score'> {
  // Abstraction Readiness Assessment
  const abstraction_readiness_assessment = generateAbstractionReadiness(signals, indices);

  // Proof Comfort Level
  const proof_comfort_level = generateProofComfort(signals, indices);

  // Learning Stability Pattern
  const learning_stability_pattern = generateLearningStability(signals, indices);

  // Mathematical Thinking Style
  const mathematical_thinking_style = generateThinkingStyle(signals, indices);

  // Foundation Strength
  const foundation_strength = generateFoundationStrength(signals, indices);

  // Transition Readiness
  const transition_readiness = generateTransitionReadiness(signals, indices);

  // Foundation Readiness (Enhanced)
  const foundation_readiness = generateFoundationReadiness(signals, indices);

  // Career Clusters Preview
  const career_clusters_preview = generateCareerClustersPreview(signals, indices);

  // Learning Recommendations
  const learning_recommendations = generateLearningRecommendations(signals, indices);

  return {
    abstraction_readiness_assessment,
    proof_comfort_level,
    learning_stability_pattern,
    mathematical_thinking_style,
    foundation_strength,
    transition_readiness,
    foundation_readiness,
    career_clusters_preview,
    learning_recommendations,
  };
}

/**
 * Helper: Generate Abstraction Readiness Assessment
 */
function generateAbstractionReadiness(
  signals: BScMathY1Signals,
  indices: BScMathY1Indices
): string {
  const { abstraction_readiness, abstraction_readiness_band } = indices;
  const { notation_overwhelm, surface_symbol_learning } = signals;

  if (abstraction_readiness_band === 'strong') {
    return `Strong Abstraction Readiness (${abstraction_readiness}/100) - You think logically before examples`;
  } else if (abstraction_readiness_band === 'building' && notation_overwhelm < 0.5) {
    return `Building Abstraction Skills (${abstraction_readiness}/100) - You're developing logical thinking`;
  } else if (notation_overwhelm >= 0.6 || surface_symbol_learning >= 0.6) {
    return `Abstraction Challenge (${abstraction_readiness}/100) - Focus on understanding logic, not just symbols`;
  } else {
    return `Abstraction Needs Work (${abstraction_readiness}/100) - Prioritize logical reasoning over memorization`;
  }
}

/**
 * Helper: Generate Proof Comfort Level
 */
function generateProofComfort(
  signals: BScMathY1Signals,
  indices: BScMathY1Indices
): string {
  const { proof_comfort, proof_comfort_band } = indices;
  const { proof_self_doubt, proof_avoidance } = signals;

  if (proof_comfort_band === 'high') {
    return `High Proof Comfort (${proof_comfort}/100) - You enjoy working through proofs step-by-step`;
  } else if (proof_comfort_band === 'moderate' && proof_self_doubt < 0.5) {
    return `Building Proof Skills (${proof_comfort}/100) - You're developing comfort with proofs`;
  } else if (proof_self_doubt >= 0.6 || proof_avoidance >= 0.6) {
    return `Proof Anxiety Present (${proof_comfort}/100) - Work on proof confidence or it'll limit you in Year 2`;
  } else {
    return `Proof Needs Attention (${proof_comfort}/100) - Start with simple proofs, build gradually`;
  }
}

/**
 * Helper: Generate Learning Stability Pattern
 */
function generateLearningStability(
  signals: BScMathY1Signals,
  indices: BScMathY1Indices
): string {
  const { learning_stability, learning_stability_band } = indices;
  const { practice_driven_confidence, formula_reliance } = signals;

  if (learning_stability_band === 'high' && formula_reliance < 0.4) {
    return `Stable Learning Pattern (${learning_stability}/100) - You build confidence through practice`;
  } else if (learning_stability_band === 'moderate') {
    return `Developing Stability (${learning_stability}/100) - Your learning habits are forming`;
  } else if (formula_reliance >= 0.6) {
    return `Formula-Dependent Learning (${learning_stability}/100) - Shift from memorization to understanding`;
  } else {
    return `Building Learning Habits (${learning_stability}/100) - Focus on consistent practice`;
  }
}

/**
 * Helper: Generate Mathematical Thinking Style
 */
function generateThinkingStyle(
  signals: BScMathY1Signals,
  indices: BScMathY1Indices
): string {
  const { thinking_style, dominant_approach } = indices;

  const styleDescriptions = {
    logical_first: `Logical-First Thinker - You understand ideas before examples`,
    example_driven: `Example-Driven Learner - You learn from solved problems`,
    balanced: `Balanced Approach - You blend logic, examples, and computation`,
    computation_focused: `Computation-Focused - You prefer numerical problem-solving`,
  };

  const approachDescriptions = {
    conceptual: 'Conceptual - You grasp principles first',
    procedural: 'Procedural - You follow methods step-by-step',
    structural: 'Structural - You see how concepts connect',
    proof_based: 'Proof-Based - You think through logical steps',
  };

  return `${styleDescriptions[thinking_style]} (${approachDescriptions[dominant_approach]})`;
}

/**
 * Helper: Generate Foundation Strength
 */
function generateFoundationStrength(
  signals: BScMathY1Signals,
  indices: BScMathY1Indices
): string {
  const { abstraction_readiness, learning_stability, proof_comfort } = indices;
  const foundation_score = Math.round(
    (abstraction_readiness * 0.4 + learning_stability * 0.3 + proof_comfort * 0.3)
  );

  if (foundation_score >= 70) {
    return `Strong Foundation (${foundation_score}/100) - You're well-prepared for advanced mathematics`;
  } else if (foundation_score >= 50) {
    return `Building Foundation (${foundation_score}/100) - Continue strengthening core skills`;
  } else {
    return `Foundation Needs Reinforcement (${foundation_score}/100) - Focus on abstraction, proofs, and learning habits`;
  }
}

/**
 * Helper: Generate Transition Readiness
 */
function generateTransitionReadiness(
  signals: BScMathY1Signals,
  indices: BScMathY1Indices
): string {
  const { abstraction_readiness, proof_comfort } = indices;
  const transition_score = Math.round((abstraction_readiness * 0.6 + proof_comfort * 0.4));

  if (transition_score >= 70) {
    return `Ready for Year 2 (${transition_score}/100) - You have strong abstraction and proof skills`;
  } else if (transition_score >= 50) {
    return `Preparing for Year 2 (${transition_score}/100) - Build abstraction and proof comfort`;
  } else {
    return `Needs Preparation (${transition_score}/100) - Focus on abstraction and proofs before Year 2`;
  }
}

/**
 * Helper: Generate Foundation Readiness
 */
function generateFoundationReadiness(
  signals: BScMathY1Signals,
  indices: BScMathY1Indices
): {
  score: number;
  band: string;
  priority_areas: string[];
  strengths: string[];
} {
  const { abstraction_readiness, learning_stability, proof_comfort } = indices;

  const foundation_score = Math.round(
    (abstraction_readiness * 0.4 + learning_stability * 0.3 + proof_comfort * 0.3)
  );

  const band =
    foundation_score >= 70 ? 'Solid Foundation' : foundation_score >= 50 ? 'Building Phase' : 'Needs Reinforcement';

  const priority_areas: string[] = [];
  const strengths: string[] = [];

  // Identify priority areas
  if (abstraction_readiness < 60) priority_areas.push('Abstraction & Logical Reasoning');
  if (proof_comfort < 60) priority_areas.push('Proof Comfort & Confidence');
  if (learning_stability < 60) priority_areas.push('Learning Habits & Consistency');
  if (signals.formula_reliance >= 0.6) priority_areas.push('Move from Memorization to Understanding');
  if (signals.proof_avoidance >= 0.6) priority_areas.push('Engage with Proofs Regularly');

  // Identify strengths
  if (abstraction_readiness >= 70) strengths.push('Strong Abstraction Readiness');
  if (proof_comfort >= 70) strengths.push('High Proof Comfort');
  if (learning_stability >= 70) strengths.push('Stable Learning Pattern');
  if (signals.logic_first_reasoning >= 0.7) strengths.push('Logical-First Thinking');
  if (signals.conceptual_derivation_focus >= 0.7) strengths.push('Deep Conceptual Understanding');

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
  signals: BScMathY1Signals,
  indices: BScMathY1Indices
): Array<{
  cluster_id: string;
  name: string;
  fit_score: number;
  band: 'high' | 'moderate' | 'low';
}> {
  const clusters = [
    {
      cluster_id: 'pure_mathematics_research',
      name: 'Pure Mathematics Research',
      fit_score: Math.round(
        (signals.logic_first_reasoning * 0.3 +
          signals.conceptual_derivation_focus * 0.3 +
          indices.proof_comfort / 100 * 0.3 +
          indices.abstraction_readiness / 100 * 0.1) *
          100
      ),
    },
    {
      cluster_id: 'applied_mathematics',
      name: 'Applied Mathematics & Industry',
      fit_score: Math.round(
        (signals.procedural_computation_focus * 0.3 +
          signals.practice_driven_confidence * 0.2 +
          indices.abstraction_readiness / 100 * 0.3 +
          (1 - signals.proof_avoidance) * 0.2) *
          100
      ),
    },
    {
      cluster_id: 'data_science_tech',
      name: 'Data Science & Tech',
      fit_score: Math.round(
        (signals.procedural_computation_focus * 0.4 +
          signals.practice_driven_confidence * 0.3 +
          indices.abstraction_readiness / 100 * 0.2 +
          signals.structural_thinking_entry * 0.1) *
          100
      ),
    },
    {
      cluster_id: 'teaching_education',
      name: 'Teaching & Education',
      fit_score: Math.round(
        (signals.conceptual_derivation_focus * 0.3 +
          signals.example_scaffold_dependence * 0.3 +
          indices.proof_comfort / 100 * 0.2 +
          signals.alternative_path_seeking * 0.2) *
          100
      ),
    },
    {
      cluster_id: 'actuarial_finance',
      name: 'Actuarial Science & Finance',
      fit_score: Math.round(
        (signals.procedural_computation_focus * 0.4 +
          signals.practice_driven_confidence * 0.3 +
          signals.structural_thinking_entry * 0.2 +
          indices.learning_stability / 100 * 0.1) *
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
  signals: BScMathY1Signals,
  indices: BScMathY1Indices
): {
  primary_style: string;
  resources: string[];
  focus_areas: string[];
} {
  const { thinking_style, abstraction_readiness_band } = indices;

  const styleResources = {
    logical_first: [
      'How to Prove It (Velleman) - Logical reasoning',
      'Book of Proof (Hammack) - Free online proof textbook',
      '3Blue1Brown (YouTube) - Visual mathematical intuition',
    ],
    example_driven: [
      'Khan Academy - Step-by-step examples',
      'Paul\'s Online Math Notes - Solved examples',
      'MIT OCW - Lecture notes with examples',
    ],
    balanced: [
      'Spivak\'s Calculus - Rigorous with examples',
      'Apostol\'s Calculus - Theory and applications',
      '3Blue1Brown + Practice Problems',
    ],
    computation_focused: [
      'Stewart\'s Calculus - Computation-heavy',
      'Schaum\'s Outlines - Practice problems',
      'Wolfram Alpha - Computational verification',
    ],
  };

  const focus_areas: string[] = [];

  if (abstraction_readiness_band === 'needs_work') {
    focus_areas.push('Strengthen logical reasoning and abstraction immediately');
  }
  if (signals.proof_avoidance >= 0.6) {
    focus_areas.push('Engage with proofs regularly, start with simple ones');
  }
  if (signals.formula_reliance >= 0.6) {
    focus_areas.push('Move from memorization to understanding derivations');
  }
  if (indices.proof_comfort >= 70) {
    focus_areas.push('Explore advanced proof techniques and abstract algebra');
  }
  if (signals.structural_thinking_entry >= 0.7) {
    focus_areas.push('Explore connections between different mathematical areas');
  }

  return {
    primary_style: thinking_style,
    resources: styleResources[thinking_style],
    focus_areas: focus_areas.length > 0 ? focus_areas : ['Continue building all mathematical skills'],
  };
}

/**
 * Main function: Compute full analytics
 */
export function computeBScMathY1Analytics(signals: BScMathY1Signals): BScMathY1Analytics {
  const indices = computeBScMathY1Indices(signals);
  const analytics = generateBScMathY1Analytics(signals, indices);

  // Compute confidence score
  const confidence_score = Math.round(
    (indices.abstraction_readiness * 0.4 +
      indices.proof_comfort * 0.3 +
      indices.learning_stability * 0.3)
  );

  return {
    ...analytics,
    signals,
    indices,
    confidence_score,
  };
}

