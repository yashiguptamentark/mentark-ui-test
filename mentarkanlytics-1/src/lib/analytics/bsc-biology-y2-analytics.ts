/**
 * B.Sc Biology Year 2 Analytics Engine
 * Computes analytics for second-year biology students
 * Focus: Specialization, Skills, Competitive Positioning
 * Mirrors B.Sc Chemistry Y2 structure with Biology-specific specializations
 */

export interface BScBiologyY2Signals {
  // S1: Specialization Discovery (Biology-specific)
  molecular_biology_affinity: number;
  genetics_affinity: number;
  ecology_affinity: number;
  microbiology_affinity: number;
  industrial_orientation: number;
  specialization_clarity: number;

  // S2: Advanced Biological Skills (Year 2 academic signals from migration 081)
  dna_replication_understanding: number;
  transcription_translation_mastery: number;
  gene_regulation_understanding: number;
  pcr_technique_comfort: number;
  gel_electrophoresis_understanding: number;
  sequence_analysis_comfort: number;
  immune_response_reasoning: number;
  systems_thinking_biology: number;
  recombinant_dna_comprehension: number;
  linkage_analysis_skills: number;
  experimental_design_biology: number;
  data_interpretation_biology: number;

  // S3: Research Maturity (generic psychological signals)
  research_engagement: number;
  project_enthusiasm: number;
  professor_interaction: number;
  question_formulation: number;
  scientific_writing_affinity: number;

  // S4: Skill Building Momentum
  coding_proficiency: number;
  self_learning_activity: number;
  portfolio_building: number;
  internship_pursuit: number;
  skill_investment_level: number;
  tech_pivot_readiness: number;

  // S5: Trajectory Calibration
  academic_disengagement: number;
  pivot_consideration: number;
  career_uncertainty: number;
  biology_commitment: number;
  performance_satisfaction: number;

  // S6: Competitive Positioning
  exam_preparation_intensity: number;
  competitive_readiness: number;
  top_tier_confidence: number;
  strategic_planning: number;
  stress_resilience: number;

  // S7: Financial & Time Pressure
  financial_pressure: number;
  family_job_expectation: number;
  stipend_acceptance: number;
  loan_burden: number;
  financial_independence_urgency: number;

  // S8: Resilience & Adaptation
  comparison_anxiety: number;
  pivot_openness: number;
  long_term_patience: number;
}

export interface BScBiologyY2Indices {
  // Specialization Profile (4 dimensions for Biology)
  molecular_biology_score: number;
  genetics_score: number;
  ecology_score: number;
  microbiology_score: number;
  specialization_archetype: string; // "molecular_biology" | "genetics" | "ecology" | "microbiology" | "industrial" | "balanced"

  // Advanced Foundations Score
  advanced_foundations_score: number;
  advanced_foundations_band: string; // "strong" | "adequate" | "shaky" | "critical"

  // Research Readiness Index
  research_readiness: number;
  research_readiness_band: string; // "research-ready" | "developing" | "early" | "not-yet"

  // Competitive Standing Estimate
  competitive_percentile_estimate: number;
  competitive_tier: string; // "top-5" | "top-20" | "top-40" | "below-40"

  // Trajectory Health Check
  trajectory_health: number;
  trajectory_status: string; // "on-track" | "drifting" | "off-track"

  // Pivot Feasibility Assessment
  pivot_feasibility: number;
  pivot_timeline: string; // "high-3-6mo" | "medium-6-9mo" | "low-12mo" | "too-late"

  // Masters vs Job Decision Score
  msc_score: number;
  mtech_score: number;
  job_score: number;
  recommended_path: string; // "msc" | "mtech" | "job" | "undecided"

  // Overall Confidence Score
  confidence_score: number;
}

export interface BScBiologyY2PrimaryAnalytics {
  specialization_profile: {
    molecular_biology: number;
    genetics: number;
    ecology: number;
    microbiology: number;
    archetype: string;
    description: string;
  };

  advanced_foundations: {
    score: number;
    band: string;
    strengths: string[];
    gaps: string[];
    description: string;
  };

  research_readiness: {
    score: number;
    band: string;
    indicators: {
      paper_reading: string;
      project_engagement: string;
      scientific_writing: string;
    };
    description: string;
  };

  skill_gap_analysis: {
    for_msc: string[];
    for_mtech: string[];
    for_data_science: string[];
    for_industry: string[];
    description: string;
  };

  trajectory_health: {
    status: string;
    year1_vs_year2: {
      commitment_change: string;
      performance_change: string;
      clarity_change: string;
    };
    description: string;
  };

  competitive_standing: {
    percentile_estimate: number;
    tier: string;
    exam_readiness: string;
    description: string;
  };

  pivot_feasibility: {
    score: number;
    timeline: string;
    readiness: string;
    description: string;
  };

  masters_vs_job_matrix: {
    msc_score: number;
    mtech_score: number;
    job_score: number;
    recommendation: string;
    description: string;
  };
}

export interface BScBiologyY2EnhancedAnalytics {
  specialization_roadmap: {
    if_molecular_biology: string[];
    if_genetics: string[];
    if_ecology: string[];
    if_microbiology: string[];
  };

  exam_preparation_timeline: {
    for_gate_life_sciences: {
      topics: string[];
      timeline: string;
      resources: string[];
    };
    for_csir_net: {
      topics: string[];
      timeline: string;
      resources: string[];
    };
  };

  risk_mitigation_plan: {
    risk_no_iit: string;
    risk_phd_failure: string;
    risk_no_jobs: string;
    backup_plans: string[];
  };
}

export interface BScBiologyY2Analytics {
  indices: BScBiologyY2Indices;
  primary_analytics: BScBiologyY2PrimaryAnalytics;
  enhanced_analytics: BScBiologyY2EnhancedAnalytics;
  signals: BScBiologyY2Signals;
  confidence_score: number;
}

/**
 * Main analytics computation function
 */
export function computeBScBiologyY2Analytics(
  signals: BScBiologyY2Signals
): BScBiologyY2Analytics {
  const indices = computeIndices(signals);
  const primary_analytics = computePrimaryAnalytics(signals, indices);
  const enhanced_analytics = computeEnhancedAnalytics(signals, indices);
  const confidence_score = computeConfidenceScore(signals, indices);

  return {
    indices,
    primary_analytics,
    enhanced_analytics,
    signals,
    confidence_score,
  };
}

/**
 * Compute all indices
 */
function computeIndices(signals: BScBiologyY2Signals): BScBiologyY2Indices {
  // 1. Specialization Profile
  const molecular_biology_score = Math.round(
    (signals.molecular_biology_affinity * 0.3 +
      signals.dna_replication_understanding * 0.2 +
      signals.transcription_translation_mastery * 0.2 +
      signals.gene_regulation_understanding * 0.15 +
      signals.pcr_technique_comfort * 0.15) *
      100
  );

  const genetics_score = Math.round(
    (signals.genetics_affinity * 0.3 +
      signals.linkage_analysis_skills * 0.25 +
      signals.recombinant_dna_comprehension * 0.2 +
      signals.gene_regulation_understanding * 0.15 +
      signals.sequence_analysis_comfort * 0.1) *
      100
  );

  const ecology_score = Math.round(
    (signals.ecology_affinity * 0.4 +
      signals.systems_thinking_biology * 0.3 +
      signals.data_interpretation_biology * 0.2 +
      signals.experimental_design_biology * 0.1) *
      100
  );

  const microbiology_score = Math.round(
    (signals.microbiology_affinity * 0.3 +
      signals.immune_response_reasoning * 0.25 +
      signals.pcr_technique_comfort * 0.2 +
      signals.gel_electrophoresis_understanding * 0.15 +
      signals.data_interpretation_biology * 0.1) *
      100
  );

  const specialization_archetype = determineSpecializationArchetype(
    molecular_biology_score,
    genetics_score,
    ecology_score,
    microbiology_score,
    signals.industrial_orientation
  );

  // 2. Advanced Foundations Score
  const advanced_foundations_score = Math.round(
    (signals.dna_replication_understanding * 0.12 +
      signals.transcription_translation_mastery * 0.12 +
      signals.gene_regulation_understanding * 0.12 +
      signals.pcr_technique_comfort * 0.1 +
      signals.gel_electrophoresis_understanding * 0.1 +
      signals.sequence_analysis_comfort * 0.1 +
      signals.recombinant_dna_comprehension * 0.1 +
      signals.linkage_analysis_skills * 0.08 +
      signals.experimental_design_biology * 0.08 +
      signals.data_interpretation_biology * 0.08) *
      100
  );

  const advanced_foundations_band = scoreToBand(
    advanced_foundations_score,
    [75, 50, 25],
    ["strong", "adequate", "shaky", "critical"]
  );

  // 3. Research Readiness Index
  const research_readiness = Math.round(
    (signals.research_engagement * 0.25 +
      signals.project_enthusiasm * 0.2 +
      signals.professor_interaction * 0.2 +
      signals.question_formulation * 0.2 +
      signals.scientific_writing_affinity * 0.15) *
      100
  );

  const research_readiness_band = scoreToBand(
    research_readiness,
    [75, 50, 25],
    ["research-ready", "developing", "early", "not-yet"]
  );

  // 4. Competitive Standing Estimate
  const competitive_percentile_estimate = Math.round(
    (signals.exam_preparation_intensity * 0.35 +
      signals.competitive_readiness * 0.3 +
      signals.top_tier_confidence * 0.15 +
      advanced_foundations_score / 100 * 0.2) *
      100
  );

  const competitive_tier = percentileToTier(competitive_percentile_estimate);

  // 5. Trajectory Health Check
  const trajectory_health = Math.round(
    (signals.biology_commitment * 0.3 +
      signals.performance_satisfaction * 0.25 +
      (1 - signals.career_uncertainty) * 0.2 +
      (1 - signals.academic_disengagement) * 0.15 +
      signals.specialization_clarity * 0.1) *
      100
  );

  const trajectory_status = scoreToBand(
    trajectory_health,
    [70, 40],
    ["on-track", "drifting", "off-track"]
  );

  // 6. Pivot Feasibility Assessment
  const pivot_feasibility = Math.round(
    (signals.tech_pivot_readiness * 0.3 +
      signals.coding_proficiency * 0.25 +
      signals.portfolio_building * 0.2 +
      signals.skill_investment_level * 0.15 +
      signals.pivot_openness * 0.1) *
      100
  );

  const pivot_timeline = determinePivotTimeline(pivot_feasibility, signals);

  // 7. Masters vs Job Decision Scores
  const msc_score = Math.round(
    (signals.research_engagement * 0.25 +
      signals.biology_commitment * 0.2 +
      signals.stipend_acceptance * 0.2 +
      (1 - signals.financial_pressure) * 0.15 +
      signals.long_term_patience * 0.2) *
      100
  );

  const mtech_score = Math.round(
    (signals.industrial_orientation * 0.25 +
      signals.sequence_analysis_comfort * 0.2 +
      signals.financial_pressure * 0.2 +
      signals.coding_proficiency * 0.15 +
      signals.strategic_planning * 0.2) *
      100
  );

  const job_score = Math.round(
    (signals.financial_pressure * 0.3 +
      signals.family_job_expectation * 0.2 +
      signals.financial_independence_urgency * 0.2 +
      signals.skill_investment_level * 0.15 +
      signals.internship_pursuit * 0.15) *
      100
  );

  const recommended_path = determineRecommendedPath(msc_score, mtech_score, job_score);

  // 8. Overall Confidence Score
  const confidence_score = Math.round(
    (signals.specialization_clarity * 0.15 +
      advanced_foundations_score * 0.15 +
      research_readiness * 0.1 +
      trajectory_health * 0.15 +
      (msc_score + mtech_score + job_score) / 3 * 0.15 +
      (1 - signals.career_uncertainty) * 0.15 +
      signals.stress_resilience * 0.15) *
      100 /
      100
  );

  return {
    molecular_biology_score,
    genetics_score,
    ecology_score,
    microbiology_score,
    specialization_archetype,
    advanced_foundations_score,
    advanced_foundations_band,
    research_readiness,
    research_readiness_band,
    competitive_percentile_estimate,
    competitive_tier,
    trajectory_health,
    trajectory_status,
    pivot_feasibility,
    pivot_timeline,
    msc_score,
    mtech_score,
    job_score,
    recommended_path,
    confidence_score,
  };
}

/**
 * Compute primary analytics cards
 */
function computePrimaryAnalytics(
  signals: BScBiologyY2Signals,
  indices: BScBiologyY2Indices
): BScBiologyY2PrimaryAnalytics {
  return {
    specialization_profile: {
      molecular_biology: indices.molecular_biology_score,
      genetics: indices.genetics_score,
      ecology: indices.ecology_score,
      microbiology: indices.microbiology_score,
      archetype: indices.specialization_archetype,
      description: `You show ${indices.specialization_archetype} specialization tendencies.`,
    },

    advanced_foundations: {
      score: indices.advanced_foundations_score,
      band: indices.advanced_foundations_band,
      strengths: identifyBiologyStrengths(signals),
      gaps: identifyBiologyGaps(signals),
      description: `Your advanced biology foundations are ${indices.advanced_foundations_band}.`,
    },

    research_readiness: {
      score: indices.research_readiness,
      band: indices.research_readiness_band,
      indicators: {
        paper_reading: signals.research_engagement > 0.6 ? "active" : "needs development",
        project_engagement: signals.project_enthusiasm > 0.6 ? "high" : "moderate",
        scientific_writing: signals.scientific_writing_affinity > 0.6 ? "comfortable" : "developing",
      },
      description: `You are ${indices.research_readiness_band} for research work.`,
    },

    skill_gap_analysis: {
      for_msc: identifyMScGaps(signals),
      for_mtech: identifyMTechGaps(signals),
      for_data_science: identifyDataScienceGaps(signals),
      for_industry: identifyIndustryGaps(signals),
      description: "Skills needed for different career paths.",
    },

    trajectory_health: {
      status: indices.trajectory_status,
      year1_vs_year2: {
        commitment_change: analyzeCommitmentChange(signals),
        performance_change: analyzePerformanceChange(signals),
        clarity_change: analyzeClarityChange(signals),
      },
      description: `Your career trajectory is ${indices.trajectory_status}.`,
    },

    competitive_standing: {
      percentile_estimate: indices.competitive_percentile_estimate,
      tier: indices.competitive_tier,
      exam_readiness: determineExamReadiness(signals),
      description: `Estimated competitive standing: ${indices.competitive_tier}.`,
    },

    pivot_feasibility: {
      score: indices.pivot_feasibility,
      timeline: indices.pivot_timeline,
      readiness: determinePivotReadiness(indices.pivot_feasibility),
      description: `Pivot to tech is ${determinePivotReadiness(indices.pivot_feasibility)}.`,
    },

    masters_vs_job_matrix: {
      msc_score: indices.msc_score,
      mtech_score: indices.mtech_score,
      job_score: indices.job_score,
      recommendation: indices.recommended_path,
      description: `Based on your profile, ${indices.recommended_path} aligns best.`,
    },
  };
}

/**
 * Compute enhanced analytics
 */
function computeEnhancedAnalytics(
  signals: BScBiologyY2Signals,
  indices: BScBiologyY2Indices
): BScBiologyY2EnhancedAnalytics {
  return {
    specialization_roadmap: {
      if_molecular_biology: [
        "Focus on Molecular Biology, Gene Expression",
        "M.Sc in Molecular Biology",
        "PhD → Academia/Pharma R&D",
      ],
      if_genetics: [
        "Focus on Genetics, Genomics, Genetic Engineering",
        "M.Sc in Genetics",
        "PhD → Research/Medical Genetics",
      ],
      if_ecology: [
        "Focus on Ecology, Environmental Biology",
        "M.Sc in Ecology/Environmental Biology",
        "PhD → Conservation/Research",
      ],
      if_microbiology: [
        "Focus on Microbiology, Immunology",
        "M.Sc in Microbiology",
        "PhD → Research/Pharma/Healthcare",
      ],
    },

    exam_preparation_timeline: {
      for_gate_life_sciences: {
        topics: ["Molecular Biology", "Genetics", "Ecology", "Microbiology", "Biochemistry"],
        timeline: "5-7 months intensive preparation",
        resources: ["GATE Life Sciences previous papers", "Standard reference books", "NPTEL lectures"],
      },
      for_csir_net: {
        topics: ["Core Biology Topics", "Mathematical Methods", "Research Methodology"],
        timeline: "6-8 months preparation",
        resources: ["CSIR-NET previous papers", "Subject-specific books", "Online coaching"],
      },
    },

    risk_mitigation_plan: {
      risk_no_iit: "Apply to IISER, NIT, good state universities as backup",
      risk_phd_failure: "Build industry skills as parallel track during M.Sc",
      risk_no_jobs: "Start building portfolio and internships NOW",
      backup_plans: [
        "Multiple college applications",
        "Parallel skill building",
        "Keep job options open",
      ],
    },
  };
}

/**
 * Compute overall confidence score
 */
function computeConfidenceScore(
  signals: BScBiologyY2Signals,
  indices: BScBiologyY2Indices
): number {
  return indices.confidence_score;
}

// =====================================================
// HELPER FUNCTIONS
// =====================================================

function determineSpecializationArchetype(
  molecular_biology: number,
  genetics: number,
  ecology: number,
  microbiology: number,
  industrial: number
): string {
  const scores = [
    { name: "molecular_biology", score: molecular_biology },
    { name: "genetics", score: genetics },
    { name: "ecology", score: ecology },
    { name: "microbiology", score: microbiology },
  ];

  scores.sort((a, b) => b.score - a.score);
  const max = scores[0].score;
  const diff = 15; // Threshold for "balanced"

  if (industrial > 0.7 && max < 70) return "industrial";
  if (scores[0].score - scores[3].score < diff) return "balanced";
  return scores[0].name;
}

function scoreToBand(score: number, thresholds: number[], labels: string[]): string {
  for (let i = 0; i < thresholds.length; i++) {
    if (score >= thresholds[i]) return labels[i];
  }
  return labels[labels.length - 1];
}

function percentileToTier(percentile: number): string {
  if (percentile >= 95) return "top-5";
  if (percentile >= 80) return "top-20";
  if (percentile >= 60) return "top-40";
  return "below-40";
}

function determinePivotTimeline(feasibility: number, signals: BScBiologyY2Signals): string {
  if (feasibility >= 70 && signals.coding_proficiency > 0.6) return "high-3-6mo";
  if (feasibility >= 50) return "medium-6-9mo";
  if (feasibility >= 30) return "low-12mo";
  return "too-late";
}

function determineRecommendedPath(msc: number, mtech: number, job: number): string {
  const max = Math.max(msc, mtech, job);
  if (max < 50) return "undecided";
  if (msc === max) return "msc";
  if (mtech === max) return "mtech";
  return "job";
}

function identifyBiologyStrengths(signals: BScBiologyY2Signals): string[] {
  const strengths: string[] = [];
  if (signals.dna_replication_understanding > 0.7) strengths.push("DNA Replication");
  if (signals.transcription_translation_mastery > 0.7) strengths.push("Gene Expression");
  if (signals.pcr_technique_comfort > 0.7) strengths.push("PCR Techniques");
  if (signals.systems_thinking_biology > 0.7) strengths.push("Systems Thinking");
  return strengths.length > 0 ? strengths : ["Building foundations"];
}

function identifyBiologyGaps(signals: BScBiologyY2Signals): string[] {
  const gaps: string[] = [];
  if (signals.dna_replication_understanding < 0.5) gaps.push("DNA replication needs practice");
  if (signals.transcription_translation_mastery < 0.5) gaps.push("Gene expression needs work");
  if (signals.pcr_technique_comfort < 0.5) gaps.push("PCR techniques need revision");
  if (signals.systems_thinking_biology < 0.5) gaps.push("Systems thinking needs building");
  return gaps.length > 0 ? gaps : ["Strong foundation"];
}

function identifyMScGaps(signals: BScBiologyY2Signals): string[] {
  const gaps: string[] = [];
  if (signals.research_engagement < 0.5) gaps.push("Start reading research papers");
  if (signals.scientific_writing_affinity < 0.5) gaps.push("Learn LaTeX, scientific writing");
  if (signals.project_enthusiasm < 0.5) gaps.push("Get involved in research projects");
  if (signals.professor_interaction < 0.5) gaps.push("Build mentor relationships");
  return gaps.length > 0 ? gaps : ["Well-prepared for M.Sc"];
}

function identifyMTechGaps(signals: BScBiologyY2Signals): string[] {
  const gaps: string[] = [];
  if (signals.coding_proficiency < 0.5) gaps.push("Learn Python/R for bioinformatics");
  if (signals.industrial_orientation < 0.4) gaps.push("Get more industry exposure");
  if (signals.sequence_analysis_comfort < 0.5) gaps.push("Focus on applied courses");
  return gaps.length > 0 ? gaps : ["Ready for M.Tech"];
}

function identifyDataScienceGaps(signals: BScBiologyY2Signals): string[] {
  const gaps: string[] = [];
  if (signals.coding_proficiency < 0.6) gaps.push("Learn Python, data structures");
  if (signals.portfolio_building < 0.4) gaps.push("Build 3-4 bioinformatics projects");
  if (signals.self_learning_activity < 0.5) gaps.push("Complete ML/DS online courses");
  if (signals.internship_pursuit < 0.4) gaps.push("Apply for DS internships");
  return gaps.length > 0 ? gaps : ["Pivot-ready"];
}

function identifyIndustryGaps(signals: BScBiologyY2Signals): string[] {
  const gaps: string[] = [];
  if (signals.industrial_orientation < 0.5) gaps.push("Get more industry exposure");
  if (signals.coding_proficiency < 0.4) gaps.push("Learn basic programming");
  if (signals.internship_pursuit < 0.3) gaps.push("Apply for industry internships");
  return gaps.length > 0 ? gaps : ["Industry-ready"];
}

function analyzeCommitmentChange(signals: BScBiologyY2Signals): string {
  if (signals.biology_commitment > 0.7) return "Strong and growing";
  if (signals.academic_disengagement > 0.6) return "Declining significantly";
  if (signals.pivot_consideration > 0.6) return "Reconsidering biology";
  return "Stable";
}

function analyzePerformanceChange(signals: BScBiologyY2Signals): string {
  if (signals.performance_satisfaction > 0.7) return "Improving or satisfactory";
  const avgSignalScore = (
    signals.dna_replication_understanding +
    signals.transcription_translation_mastery +
    signals.gene_regulation_understanding
  ) / 3;
  if (avgSignalScore < 0.4) return "Struggling with advanced concepts";
  return "Moderate, needs attention";
}

function analyzeClarityChange(signals: BScBiologyY2Signals): string {
  if (signals.specialization_clarity > 0.7) return "Much clearer now";
  if (signals.career_uncertainty > 0.7) return "Still very uncertain";
  return "Slowly gaining clarity";
}

function determineExamReadiness(signals: BScBiologyY2Signals): string {
  if (signals.exam_preparation_intensity > 0.7) return "Well-prepared";
  if (signals.exam_preparation_intensity > 0.4) return "Preparing, needs more focus";
  return "Under-prepared, urgent action needed";
}

function determinePivotReadiness(feasibility: number): string {
  if (feasibility >= 70) return "highly feasible";
  if (feasibility >= 50) return "moderately feasible";
  if (feasibility >= 30) return "challenging but possible";
  return "very difficult at this stage";
}

