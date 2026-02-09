/**
 * B.Sc Computer Science Year 2 Analytics Engine
 * Computes analytics for second-year computer science students
 * Focus: Specialization Discovery, Advanced Skills, Competitive Positioning, Career Decision
 */

export interface BScCsY2Signals {
  // S1: Specialization Discovery (9 signals)
  specialization_clarity: number;
  systems_software_affinity: number;
  ai_ml_affinity: number;
  data_science_affinity: number;
  web_mobile_affinity: number;
  security_cybersecurity_affinity: number;
  theory_research_affinity: number;
  applied_industry_affinity: number;
  depth_vs_breadth_preference: number;

  // S2: Advanced Foundations (6 signals)
  advanced_algorithm_mastery: number;
  data_structure_depth: number;
  system_design_understanding: number;
  mathematical_foundation_cs: number;
  database_design_mastery: number;
  os_architecture_depth: number;

  // S3: Research & Academic Path (6 signals)
  research_project_experience: number;
  open_source_contribution: number;
  academic_paper_reading: number;
  github_activity_level: number;
  higher_studies_interest: number;
  technical_writing_comfort: number;

  // S4: Skill Building Momentum (9 signals)
  coding_proficiency: number;
  framework_library_learning: number;
  competitive_programming_activity: number;
  leetcode_hackerrank_activity: number;
  portfolio_project_building: number;
  internship_tech_company_pursuit: number;
  skill_investment_level: number;
  self_learning_activity: number;
  collaboration_tech_projects: number;

  // S5: Trajectory & Commitment (6 signals)
  academic_performance_satisfaction: number;
  cs_commitment: number;
  pivot_consideration_cs: number;
  imposter_syndrome_impact: number;
  career_uncertainty: number;
  academic_disengagement: number;

  // S6: Competitive Positioning (7 signals)
  gpa_competitive_standing: number;
  competitive_programming_ranking: number;
  internship_placement_confidence: number;
  coding_interview_readiness: number;
  top_tier_company_targeting: number;
  strategic_planning: number;
  stress_resilience_competitive: number;

  // S7: Financial & Time Pressure (6 signals)
  financial_pressure: number;
  family_job_expectation: number;
  higher_studies_financial_feasibility: number;
  loan_burden: number;
  financial_independence_urgency: number;
  tech_salary_expectations: number;

  // S8: Resilience & Adaptation (4 signals)
  peer_comparison_impact: number;
  technology_change_adaptation: number;
  long_term_patience: number;
  failure_recovery_coding: number;
}

export interface BScCsY2Indices {
  // Specialization Profile (5 scores - forms a polygon)
  systems_score: number; // 0-100
  ai_ml_score: number; // 0-100
  web_score: number; // 0-100
  data_science_score: number; // 0-100
  security_score: number; // 0-100
  specialization_archetype: string; // "systems" | "ai_ml" | "web" | "data" | "security" | "theory" | "balanced"

  // Advanced Foundations Score
  advanced_foundations_score: number; // 0-100
  advanced_foundations_band: string; // "strong" | "adequate" | "shaky" | "critical"

  // Research Readiness Index
  research_readiness: number; // 0-100
  research_readiness_band: string; // "research-ready" | "developing" | "early" | "not-yet"

  // Skill Building Momentum Index
  skill_building_momentum_index: number; // 0-100
  skill_building_momentum_band: string; // "high" | "moderate" | "low"

  // Competitive Positioning Index
  competitive_positioning_index: number; // 0-100
  competitive_positioning_band: string; // "top-tier" | "competitive" | "developing" | "needs-work"
  competitive_percentile_estimate: number; // 0-100

  // Trajectory Health Check
  trajectory_health: number; // 0-100
  trajectory_status: string; // "on-track" | "drifting" | "off-track"

  // Financial Pressure Index
  financial_pressure_index: number; // 0-100 (inverted for display)
  financial_pressure_band: string; // "low" | "moderate" | "high"

  // M.Tech vs Job Decision Scores
  mtech_score: number; // 0-100
  job_score: number; // 0-100
  recommended_path: string; // "mtech" | "job" | "undecided"

  // Overall Confidence Score
  confidence_score: number; // 0-100
}

export interface BScCsY2PrimaryAnalytics {
  specialization_profile: {
    systems: number;
    ai_ml: number;
    web: number;
    data_science: number;
    security: number;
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
      open_source: string;
      github_activity: string;
      paper_reading: string;
      technical_writing: string;
    };
    description: string;
  };

  skill_building_momentum: {
    momentum_level: string;
    active_skills: string[];
    portfolio_status: string;
    interview_readiness: string;
    description: string;
  };

  trajectory_health: {
    status: string;
    commitment_level: string;
    performance_trend: string;
    description: string;
  };

  competitive_positioning: {
    positioning_level: string;
    gpa_standing: string;
    coding_contest_performance: string;
    interview_readiness: string;
    description: string;
  };

  financial_decision: {
    pressure_level: string;
    feasibility_higher_studies: string;
    family_expectations: string;
    description: string;
  };

  career_decision_matrix: {
    mtech_score: number;
    job_score: number;
    recommendation: string;
    description: string;
  };
}

export interface BScCsY2EnhancedAnalytics {
  specialization_roadmap: {
    if_systems: string[];
    if_ai_ml: string[];
    if_web: string[];
    if_data_science: string[];
    if_security: string[];
    if_balanced: string[];
  };

  interview_preparation_timeline: {
    coding_interview_prep: {
      topics: string[];
      timeline: string;
      resources: string[];
    };
    system_design_prep: {
      topics: string[];
      timeline: string;
      resources: string[];
    };
  };

  risk_mitigation_plan: {
    risk_no_internship: string;
    risk_interview_failure: string;
    risk_skill_gaps: string;
    backup_plans: string[];
  };

  skill_gap_analysis: {
    for_mtech: string[];
    for_job_backend: string[];
    for_job_frontend: string[];
    for_job_fullstack: string[];
    for_job_ml: string[];
  };
}

export interface BScCsY2Analytics {
  indices: BScCsY2Indices;
  primary_analytics: BScCsY2PrimaryAnalytics;
  enhanced_analytics: BScCsY2EnhancedAnalytics;
  signals: BScCsY2Signals;
  confidence_score: number;
}

/**
 * Main analytics computation function
 */
export function computeBScCsY2Analytics(
  signals: BScCsY2Signals
): BScCsY2Analytics {
  // Compute indices
  const indices = computeIndices(signals);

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
    signals,
    confidence_score,
  };
}

/**
 * Compute all indices
 */
function computeIndices(signals: BScCsY2Signals): BScCsY2Indices {
  // 1. Specialization Profile (5-way polygon)
  const systems_score = Math.round(
    (signals.systems_software_affinity * 0.4 +
      signals.os_architecture_depth * 0.3 +
      signals.system_design_understanding * 0.2 +
      signals.applied_industry_affinity * 0.1) *
      100
  );

  const ai_ml_score = Math.round(
    (signals.ai_ml_affinity * 0.4 +
      signals.mathematical_foundation_cs * 0.25 +
      signals.research_project_experience * 0.2 +
      signals.theory_research_affinity * 0.15) *
      100
  );

  const web_score = Math.round(
    (signals.web_mobile_affinity * 0.4 +
      signals.framework_library_learning * 0.25 +
      signals.portfolio_project_building * 0.2 +
      signals.applied_industry_affinity * 0.15) *
      100
  );

  const data_science_score = Math.round(
    (signals.data_science_affinity * 0.4 +
      signals.mathematical_foundation_cs * 0.25 +
      signals.ai_ml_affinity * 0.2 +
      signals.academic_paper_reading * 0.15) *
      100
  );

  const security_score = Math.round(
    (signals.security_cybersecurity_affinity * 0.5 +
      signals.os_architecture_depth * 0.25 +
      signals.system_design_understanding * 0.25) *
      100
  );

  const specialization_archetype = determineSpecializationArchetype(
    systems_score,
    ai_ml_score,
    web_score,
    data_science_score,
    security_score,
    signals.theory_research_affinity
  );

  // 2. Advanced Foundations Score
  const advanced_foundations_score = Math.round(
    (signals.advanced_algorithm_mastery * 0.25 +
      signals.data_structure_depth * 0.25 +
      signals.system_design_understanding * 0.2 +
      signals.mathematical_foundation_cs * 0.15 +
      signals.database_design_mastery * 0.1 +
      signals.os_architecture_depth * 0.05) *
      100
  );

  const advanced_foundations_band = scoreToBand(
    advanced_foundations_score,
    [75, 50, 25],
    ["strong", "adequate", "shaky", "critical"]
  );

  // 3. Research Readiness Index
  const research_readiness = Math.round(
    (signals.research_project_experience * 0.25 +
      signals.open_source_contribution * 0.2 +
      signals.github_activity_level * 0.2 +
      signals.academic_paper_reading * 0.2 +
      signals.technical_writing_comfort * 0.15) *
      100
  );

  const research_readiness_band = scoreToBand(
    research_readiness,
    [75, 50, 25],
    ["research-ready", "developing", "early", "not-yet"]
  );

  // 4. Skill Building Momentum Index
  const skill_building_momentum_index = Math.round(
    (signals.coding_proficiency * 0.2 +
      signals.framework_library_learning * 0.15 +
      signals.competitive_programming_activity * 0.15 +
      signals.leetcode_hackerrank_activity * 0.15 +
      signals.portfolio_project_building * 0.15 +
      signals.self_learning_activity * 0.1 +
      signals.skill_investment_level * 0.1) *
      100
  );

  const skill_building_momentum_band = scoreToBand(
    skill_building_momentum_index,
    [70, 40],
    ["high", "moderate", "low"]
  );

  // 5. Competitive Positioning Index
  const competitive_positioning_index = Math.round(
    (signals.gpa_competitive_standing * 0.25 +
      signals.competitive_programming_ranking * 0.2 +
      signals.coding_interview_readiness * 0.25 +
      signals.top_tier_company_targeting * 0.15 +
      signals.strategic_planning * 0.15) *
      100
  );

  const competitive_positioning_band = percentileToTier(competitive_positioning_index);
  const competitive_percentile_estimate = competitive_positioning_index;

  // 6. Trajectory Health Check
  const trajectory_health = Math.round(
    (signals.cs_commitment * 0.3 +
      signals.academic_performance_satisfaction * 0.25 +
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

  // 7. Financial Pressure Index (inverted for display - lower pressure = higher score)
  const financial_pressure_index = Math.round(
    ((1 - signals.financial_pressure) * 0.4 +
      (1 - signals.financial_independence_urgency) * 0.3 +
      signals.higher_studies_financial_feasibility * 0.2 +
      (1 - signals.loan_burden) * 0.1) *
      100
  );

  const financial_pressure_band = scoreToBand(
    financial_pressure_index,
    [60, 30],
    ["low", "moderate", "high"]
  );

  // 8. M.Tech vs Job Decision Scores
  const mtech_score = Math.round(
    (signals.higher_studies_interest * 0.3 +
      signals.research_project_experience * 0.2 +
      signals.theory_research_affinity * 0.15 +
      signals.higher_studies_financial_feasibility * 0.15 +
      (1 - signals.financial_pressure) * 0.1 +
      signals.long_term_patience * 0.1) *
      100
  );

  const job_score = Math.round(
    (signals.financial_pressure * 0.25 +
      signals.family_job_expectation * 0.2 +
      signals.financial_independence_urgency * 0.2 +
      signals.coding_interview_readiness * 0.15 +
      signals.internship_tech_company_pursuit * 0.1 +
      signals.applied_industry_affinity * 0.1) *
      100
  );

  const recommended_path = determineMtechVsJobRecommendation(mtech_score, job_score);

  // 9. Overall Confidence Score
  const confidence_score = Math.round(
    (signals.specialization_clarity * 0.15 +
      advanced_foundations_score * 0.15 +
      research_readiness * 0.1 +
      skill_building_momentum_index * 0.15 +
      trajectory_health * 0.15 +
      competitive_positioning_index * 0.1 +
      (1 - signals.career_uncertainty) * 0.1 +
      (1 - signals.imposter_syndrome_impact) * 0.1) *
      100 / 100
  );

  return {
    systems_score,
    ai_ml_score,
    web_score,
    data_science_score,
    security_score,
    specialization_archetype,
    advanced_foundations_score,
    advanced_foundations_band,
    research_readiness,
    research_readiness_band,
    skill_building_momentum_index,
    skill_building_momentum_band,
    competitive_positioning_index,
    competitive_positioning_band,
    competitive_percentile_estimate,
    trajectory_health,
    trajectory_status,
    financial_pressure_index,
    financial_pressure_band,
    mtech_score,
    job_score,
    recommended_path,
    confidence_score,
  };
}

/**
 * Helper: Determine specialization archetype
 */
function determineSpecializationArchetype(
  systems: number,
  ai_ml: number,
  web: number,
  data_science: number,
  security: number,
  theory: number
): string {
  const scores = [
    { name: "systems", score: systems },
    { name: "ai_ml", score: ai_ml },
    { name: "web", score: web },
    { name: "data", score: data_science },
    { name: "security", score: security },
    { name: "theory", score: theory * 100 },
  ];

  scores.sort((a, b) => b.score - a.score);
  const top = scores[0];
  const second = scores[1];

  // If top score is significantly higher, it's the archetype
  if (top.score >= 70 && top.score - second.score >= 20) {
    return top.name;
  }

  // If two scores are close, it's balanced
  if (top.score >= 60 && top.score - second.score < 15) {
    const topTwo = [top.name, second.name].sort().join("_");
    if (topTwo === "ai_ml_data" || topTwo === "data_ai_ml") return "ai_data_balanced";
    if (topTwo === "systems_security" || topTwo === "security_systems") return "systems_security_balanced";
    return "balanced";
  }

  // Default to balanced if nothing stands out
  return "balanced";
}

/**
 * Helper: Convert score to band
 */
function scoreToBand(
  score: number,
  thresholds: number[],
  bands: string[]
): string {
  for (let i = 0; i < thresholds.length; i++) {
    if (score >= thresholds[i]) {
      return bands[i];
    }
  }
  return bands[bands.length - 1];
}

/**
 * Helper: Convert percentile to tier
 */
function percentileToTier(percentile: number): string {
  if (percentile >= 80) return "top-tier";
  if (percentile >= 60) return "competitive";
  if (percentile >= 40) return "developing";
  return "needs-work";
}

/**
 * Helper: Determine M.Tech vs Job recommendation
 */
function determineMtechVsJobRecommendation(
  mtechScore: number,
  jobScore: number
): string {
  const diff = Math.abs(mtechScore - jobScore);
  if (diff < 15) return "undecided";
  return mtechScore > jobScore ? "mtech" : "job";
}

/**
 * Compute primary analytics cards
 */
function computePrimaryAnalytics(
  signals: BScCsY2Signals,
  indices: BScCsY2Indices
): BScCsY2PrimaryAnalytics {
  return {
    specialization_profile: {
      systems: indices.systems_score,
      ai_ml: indices.ai_ml_score,
      web: indices.web_score,
      data_science: indices.data_science_score,
      security: indices.security_score,
      archetype: indices.specialization_archetype,
      description: generateSpecializationDescription(indices),
    },

    advanced_foundations: {
      score: indices.advanced_foundations_score,
      band: indices.advanced_foundations_band,
      strengths: identifyFoundationStrengths(signals),
      gaps: identifyFoundationGaps(signals),
      description: generateFoundationsDescription(indices),
    },

    research_readiness: {
      score: indices.research_readiness,
      band: indices.research_readiness_band,
      indicators: {
        open_source: signals.open_source_contribution > 0.6 ? "active" : signals.open_source_contribution > 0.3 ? "moderate" : "inactive",
        github_activity: signals.github_activity_level > 0.6 ? "high" : signals.github_activity_level > 0.3 ? "moderate" : "low",
        paper_reading: signals.academic_paper_reading > 0.6 ? "regular" : signals.academic_paper_reading > 0.3 ? "occasional" : "rare",
        technical_writing: signals.technical_writing_comfort > 0.6 ? "comfortable" : signals.technical_writing_comfort > 0.3 ? "moderate" : "uncomfortable",
      },
      description: generateResearchReadinessDescription(indices),
    },

    skill_building_momentum: {
      momentum_level: indices.skill_building_momentum_band,
      active_skills: identifyActiveSkills(signals),
      portfolio_status: signals.portfolio_project_building > 0.6 ? "building actively" : signals.portfolio_project_building > 0.3 ? "occasional projects" : "minimal",
      interview_readiness: signals.coding_interview_readiness > 0.7 ? "ready" : signals.coding_interview_readiness > 0.4 ? "getting ready" : "needs preparation",
      description: generateSkillMomentumDescription(indices, signals),
    },

    trajectory_health: {
      status: indices.trajectory_status,
      commitment_level: signals.cs_commitment > 0.7 ? "very committed" : signals.cs_commitment > 0.4 ? "committed" : "uncertain",
      performance_trend: signals.academic_performance_satisfaction > 0.6 ? "satisfied" : signals.academic_performance_satisfaction > 0.3 ? "moderate" : "dissatisfied",
      description: generateTrajectoryDescription(indices, signals),
    },

    competitive_positioning: {
      positioning_level: indices.competitive_positioning_band,
      gpa_standing: signals.gpa_competitive_standing > 0.7 ? "top tier" : signals.gpa_competitive_standing > 0.4 ? "above average" : "average or below",
      coding_contest_performance: signals.competitive_programming_ranking > 0.7 ? "strong" : signals.competitive_programming_ranking > 0.4 ? "moderate" : "beginner",
      interview_readiness: signals.coding_interview_readiness > 0.7 ? "well prepared" : signals.coding_interview_readiness > 0.4 ? "moderately prepared" : "needs work",
      description: generateCompetitiveDescription(indices, signals),
    },

    financial_decision: {
      pressure_level: indices.financial_pressure_band,
      feasibility_higher_studies: signals.higher_studies_financial_feasibility > 0.7 ? "very feasible" : signals.higher_studies_financial_feasibility > 0.4 ? "feasible" : "challenging",
      family_expectations: signals.family_job_expectation > 0.7 ? "expect job" : signals.family_job_expectation < 0.3 ? "support higher studies" : "flexible",
      description: generateFinancialDescription(indices, signals),
    },

    career_decision_matrix: {
      mtech_score: indices.mtech_score,
      job_score: indices.job_score,
      recommendation: indices.recommended_path,
      description: generateCareerDecisionDescription(indices),
    },
  };
}

/**
 * Compute enhanced analytics
 */
function computeEnhancedAnalytics(
  signals: BScCsY2Signals,
  indices: BScCsY2Indices
): BScCsY2EnhancedAnalytics {
  return {
    specialization_roadmap: {
      if_systems: [
        "Deep dive into Operating Systems, Distributed Systems, Computer Networks",
        "Build system-level projects (OS modules, network protocols, databases)",
        "Target: M.Tech in Systems/Networks or SDE roles in infrastructure teams",
      ],
      if_ai_ml: [
        "Focus on Machine Learning, Deep Learning, Data Mining courses",
        "Build ML projects, contribute to open-source ML frameworks",
        "Target: M.Tech in AI/ML or Data Scientist/ML Engineer roles",
      ],
      if_web: [
        "Master full-stack development (React, Node.js, databases)",
        "Build web applications and deploy them",
        "Target: Frontend/Backend/Full-stack Developer roles",
      ],
      if_data_science: [
        "Learn statistics, data analysis tools (Python/R), visualization",
        "Build data analysis and visualization projects",
        "Target: Data Analyst/Data Scientist roles or M.Tech in Data Science",
      ],
      if_security: [
        "Study cybersecurity, cryptography, network security",
        "Participate in CTF competitions, security research",
        "Target: Security Engineer, Penetration Tester, or M.Tech in Cybersecurity",
      ],
      if_balanced: [
        "Explore multiple areas to find your true interest",
        "Build projects across different domains",
        "Keep options open - specialize in Year 3 or after graduation",
      ],
    },

    interview_preparation_timeline: {
      coding_interview_prep: {
        topics: [
          "Data Structures (Arrays, Linked Lists, Trees, Graphs, Hash Tables)",
          "Algorithms (Sorting, Searching, Dynamic Programming, Greedy)",
          "Problem-solving patterns (Two Pointers, Sliding Window, Backtracking)",
          "System Design basics (scalability, databases, caching)",
        ],
        timeline: "Start 3-4 months before placements, practice daily",
        resources: ["LeetCode (150+ problems)", "GeeksforGeeks", "Cracking the Coding Interview", "Practice on CodeChef/CodeForces"],
      },
      system_design_prep: {
        topics: [
          "Load balancing, caching strategies",
          "Database design (SQL, NoSQL)",
          "Distributed systems basics",
          "API design and microservices",
        ],
        timeline: "Start 2-3 months before, focus after coding interview prep",
        resources: ["System Design Primer", "High Scalability blog", "Designing Data-Intensive Applications book"],
      },
    },

    risk_mitigation_plan: {
      risk_no_internship: "Apply to startups, small companies, remote internships, build portfolio projects",
      risk_interview_failure: "Practice regularly on LeetCode, join interview prep groups, mock interviews",
      risk_skill_gaps: "Identify gaps early, take online courses, build projects to fill gaps",
      backup_plans: [
        "Apply to multiple companies (FAANG + mid-size + startups)",
        "Consider M.Tech as backup if job market is tough",
        "Build strong portfolio and GitHub profile",
        "Network with alumni and industry professionals",
      ],
    },

    skill_gap_analysis: {
      for_mtech: identifyMTechGaps(signals),
      for_job_backend: identifyBackendJobGaps(signals),
      for_job_frontend: identifyFrontendJobGaps(signals),
      for_job_fullstack: identifyFullstackJobGaps(signals),
      for_job_ml: identifyMLJobGaps(signals),
    },
  };
}

/**
 * Compute overall confidence score
 */
function computeConfidenceScore(
  signals: BScCsY2Signals,
  indices: BScCsY2Indices
): number {
  return indices.confidence_score;
}

// =====================================================
// HELPER FUNCTIONS FOR DESCRIPTION GENERATION
// =====================================================

function generateSpecializationDescription(indices: BScCsY2Indices): string {
  const arch = indices.specialization_archetype;
  if (arch === "systems") return "You show strong interest in systems software and infrastructure.";
  if (arch === "ai_ml") return "You are drawn to artificial intelligence and machine learning.";
  if (arch === "web") return "You have a clear preference for web and mobile development.";
  if (arch === "data") return "You are interested in data science and analytics.";
  if (arch === "security") return "You have an affinity for cybersecurity and security engineering.";
  if (arch === "theory") return "You prefer theoretical computer science and research.";
  return "You have balanced interests across multiple CS domains.";
}

function generateFoundationsDescription(indices: BScCsY2Indices): string {
  const band = indices.advanced_foundations_band;
  if (band === "strong") return "Your advanced CS foundations are strong and ready for specialized work.";
  if (band === "adequate") return "Your foundations are adequate, but some areas need strengthening.";
  if (band === "shaky") return "Your foundations need significant work before specialization.";
  return "Your foundations require urgent attention and focused learning.";
}

function generateResearchReadinessDescription(indices: BScCsY2Indices): string {
  const band = indices.research_readiness_band;
  if (band === "research-ready") return "You are ready to engage in research projects and higher studies.";
  if (band === "developing") return "You are developing research skills but need more experience.";
  if (band === "early") return "You are in early stages of research readiness.";
  return "Research readiness needs significant development.";
}

function generateSkillMomentumDescription(indices: BScCsY2Indices, signals: BScCsY2Signals): string {
  const momentum = indices.skill_building_momentum_band;
  if (momentum === "high") return "You are actively building skills and maintaining strong momentum.";
  if (momentum === "moderate") return "You have moderate skill-building activity, consider increasing pace.";
  return "Skill-building momentum is low - consider ramping up activity.";
}

function generateTrajectoryDescription(indices: BScCsY2Indices, signals: BScCsY2Signals): string {
  const status = indices.trajectory_status;
  if (status === "on-track") return "Your career trajectory is on track with good commitment and performance.";
  if (status === "drifting") return "Your trajectory shows some drift - consider refocusing your efforts.";
  return "Your trajectory needs attention - consider reassessing your path and commitments.";
}

function generateCompetitiveDescription(indices: BScCsY2Indices, signals: BScCsY2Signals): string {
  const positioning = indices.competitive_positioning_band;
  if (positioning === "top-tier") return "You are positioned for top-tier opportunities and companies.";
  if (positioning === "competitive") return "You are competitively positioned with good preparation.";
  if (positioning === "developing") return "Your competitive positioning is developing - keep building skills.";
  return "Your competitive positioning needs significant improvement - focus on skill development.";
}

function generateFinancialDescription(indices: BScCsY2Indices, signals: BScCsY2Signals): string {
  const pressure = indices.financial_pressure_band;
  if (pressure === "low") return "Low financial pressure allows you flexibility in career decisions.";
  if (pressure === "moderate") return "Moderate financial considerations may influence your path choices.";
  return "High financial pressure may require prioritizing job opportunities over higher studies.";
}

function generateCareerDecisionDescription(indices: BScCsY2Indices): string {
  const rec = indices.recommended_path;
  if (rec === "mtech") return "M.Tech aligns better with your profile - research interests and financial feasibility support this path.";
  if (rec === "job") return "Starting with a job aligns better with your profile - financial needs and industry focus support this path.";
  return "You are in a good position for either path - consider both options and decide based on opportunities.";
}

// =====================================================
// HELPER FUNCTIONS FOR IDENTIFYING STRENGTHS/GAPS
// =====================================================

function identifyFoundationStrengths(signals: BScCsY2Signals): string[] {
  const strengths: string[] = [];
  if (signals.advanced_algorithm_mastery > 0.7) strengths.push("Advanced Algorithms");
  if (signals.data_structure_depth > 0.7) strengths.push("Data Structures");
  if (signals.system_design_understanding > 0.7) strengths.push("System Design");
  if (signals.mathematical_foundation_cs > 0.7) strengths.push("Mathematical Foundations");
  if (signals.database_design_mastery > 0.7) strengths.push("Database Design");
  if (signals.os_architecture_depth > 0.7) strengths.push("OS & Architecture");
  return strengths.length > 0 ? strengths : ["Keep building foundational skills"];
}

function identifyFoundationGaps(signals: BScCsY2Signals): string[] {
  const gaps: string[] = [];
  if (signals.advanced_algorithm_mastery < 0.5) gaps.push("Advanced Algorithms");
  if (signals.data_structure_depth < 0.5) gaps.push("Data Structures");
  if (signals.system_design_understanding < 0.5) gaps.push("System Design");
  if (signals.mathematical_foundation_cs < 0.5) gaps.push("Mathematical Foundations");
  if (signals.database_design_mastery < 0.5) gaps.push("Database Design");
  if (signals.os_architecture_depth < 0.5) gaps.push("OS & Architecture");
  return gaps.length > 0 ? gaps : ["Foundations are solid"];
}

function identifyActiveSkills(signals: BScCsY2Signals): string[] {
  const skills: string[] = [];
  if (signals.competitive_programming_activity > 0.5) skills.push("Competitive Programming");
  if (signals.framework_library_learning > 0.5) skills.push("Framework Learning");
  if (signals.portfolio_project_building > 0.5) skills.push("Project Building");
  if (signals.leetcode_hackerrank_activity > 0.5) skills.push("Interview Prep (LeetCode)");
  if (signals.open_source_contribution > 0.5) skills.push("Open Source Contribution");
  return skills.length > 0 ? skills : ["Focus on building active skill development"];
}

function identifyMTechGaps(signals: BScCsY2Signals): string[] {
  const gaps: string[] = [];
  if (signals.research_project_experience < 0.5) gaps.push("Research project experience");
  if (signals.academic_paper_reading < 0.5) gaps.push("Academic paper reading habit");
  if (signals.mathematical_foundation_cs < 0.6) gaps.push("Stronger mathematical foundations");
  if (signals.technical_writing_comfort < 0.5) gaps.push("Technical writing skills");
  if (signals.github_activity_level < 0.5) gaps.push("Active GitHub profile");
  return gaps.length > 0 ? gaps : ["M.Tech readiness looks good"];
}

function identifyBackendJobGaps(signals: BScCsY2Signals): string[] {
  const gaps: string[] = [];
  if (signals.system_design_understanding < 0.6) gaps.push("System design concepts");
  if (signals.database_design_mastery < 0.6) gaps.push("Database design and optimization");
  if (signals.coding_interview_readiness < 0.7) gaps.push("Coding interview preparation");
  if (signals.os_architecture_depth < 0.5) gaps.push("OS and system concepts");
  return gaps.length > 0 ? gaps : ["Backend skills look solid"];
}

function identifyFrontendJobGaps(signals: BScCsY2Signals): string[] {
  const gaps: string[] = [];
  if (signals.web_mobile_affinity < 0.6) gaps.push("Web/mobile development interest");
  if (signals.framework_library_learning < 0.6) gaps.push("Frontend framework proficiency");
  if (signals.portfolio_project_building < 0.6) gaps.push("Frontend project portfolio");
  return gaps.length > 0 ? gaps : ["Frontend skills look solid"];
}

function identifyFullstackJobGaps(signals: BScCsY2Signals): string[] {
  const gaps: string[] = [];
  if (signals.web_mobile_affinity < 0.6) gaps.push("Full-stack development experience");
  if (signals.framework_library_learning < 0.6) gaps.push("Both frontend and backend frameworks");
  if (signals.database_design_mastery < 0.6) gaps.push("Database and API design");
  if (signals.portfolio_project_building < 0.6) gaps.push("Full-stack project portfolio");
  return gaps.length > 0 ? gaps : ["Full-stack skills look solid"];
}

function identifyMLJobGaps(signals: BScCsY2Signals): string[] {
  const gaps: string[] = [];
  if (signals.ai_ml_affinity < 0.6) gaps.push("ML/AI domain interest");
  if (signals.mathematical_foundation_cs < 0.7) gaps.push("Strong mathematical foundations (linear algebra, statistics)");
  if (signals.data_science_affinity < 0.6) gaps.push("Data science skills");
  if (signals.portfolio_project_building < 0.6) gaps.push("ML project portfolio");
  return gaps.length > 0 ? gaps : ["ML skills look solid"];
}


