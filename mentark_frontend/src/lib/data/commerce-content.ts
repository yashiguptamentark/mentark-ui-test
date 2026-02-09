/**
 * COMMERCE CONTENT
 * 
 * Static text templates for B.Com Year-3 analytics dashboard.
 * All text is pattern-based, not predictive. No advice, no rankings.
 */

export interface CareerCluster {
  id: string;
  name: string;
  icon: string;
  gradient: string;
  description: string;
  whoFits: string;
  commonTradeoff: string;
}

export interface SpecialisationReadinessState {
  id: string;
  label: string;
  color: string;
  description: string;
}

export interface MastersVsJobState {
  id: string;
  label: string;
  icon: string;
  description: string;
  warning?: string;
}

export interface GeographicCategory {
  id: string;
  label: string;
  description: string;
  examples: string[];
}

export interface PrimaryRisk {
  id: string;
  label: string;
  description: string;
  color: string;
}

// =====================================================
// CAREER CLUSTERS (6 Total)
// =====================================================

export const careerClusters: CareerCluster[] = [
  {
    id: 'finance_accounting',
    name: 'Finance & Accounting Track',
    icon: '📊',
    gradient: 'from-blue-500 to-cyan-500',
    description: 'Structured roles involving financial records, compliance, reporting, and accuracy-driven work.',
    whoFits: 'Detail-oriented thinkers comfortable with rules, structure, and lower tolerance for ambiguity.',
    commonTradeoff: 'Slower creative freedom, stronger long-term stability.',
  },
  {
    id: 'operations_support',
    name: 'Operations & Business Support',
    icon: '⚙️',
    gradient: 'from-emerald-500 to-teal-500',
    description: 'Execution-heavy roles supporting systems, people, and processes.',
    whoFits: 'Reliable executors with organized thinking and low chaos tolerance.',
    commonTradeoff: 'Recognition comes later, not immediately.',
  },
  {
    id: 'sales_growth',
    name: 'Sales, Growth & Client Roles',
    icon: '📈',
    gradient: 'from-rose-500 to-pink-500',
    description: 'People-facing roles focused on persuasion, growth, and relationship-driven outcomes.',
    whoFits: 'Confident communicators with risk tolerance and comfort with rejection.',
    commonTradeoff: 'Emotional volatility before stability.',
  },
  {
    id: 'analytics_data',
    name: 'Analytics & Data-Adjacent Roles',
    icon: '📉',
    gradient: 'from-purple-500 to-violet-500',
    description: 'Insight-oriented roles translating data into decisions.',
    whoFits: 'Analytical thinkers with pattern recognition and moderate risk tolerance.',
    commonTradeoff: 'Steep learning curve before confidence.',
  },
  {
    id: 'entrepreneurial',
    name: 'Entrepreneurial / Family Business',
    icon: '🚀',
    gradient: 'from-orange-500 to-amber-500',
    description: 'Ownership-driven roles with autonomy and ambiguity.',
    whoFits: 'High risk appetite, self-directed learners comfortable with uncertainty.',
    commonTradeoff: 'Lack of structure and delayed stability.',
  },
  {
    id: 'safe_corporate',
    name: 'Safe Corporate / Back-Office',
    icon: '🏢',
    gradient: 'from-slate-500 to-gray-500',
    description: 'Large-organisation roles with defined growth ladders.',
    whoFits: 'Stability-seeking profiles with high constraint sensitivity.',
    commonTradeoff: 'Limited acceleration.',
  },
];

// =====================================================
// SPECIALISATION READINESS STATES (3)
// =====================================================

export const specialisationReadinessStates: SpecialisationReadinessState[] = [
  {
    id: 'ready_now',
    label: 'Ready to Specialise Now',
    color: 'from-green-500 to-emerald-500',
    description: 'Your profile suggests high execution, clear direction, and stable confidence. Specialising now would likely compound your strengths without premature narrowing.',
  },
  {
    id: 'generalist_first',
    label: 'Generalist First, Specialise Later',
    color: 'from-blue-500 to-cyan-500',
    description: 'Your profile suggests building broad exposure before committing to a specialisation. This reduces risk of premature narrowing and allows for informed choice.',
  },
  {
    id: 'avoid_for_now',
    label: 'Avoid Specialisation for Now',
    color: 'from-yellow-500 to-orange-500',
    description: 'Your profile shows low execution or high confusion. Specialising now carries risk of burnout or misalignment. Focus on foundational clarity first.',
  },
];

// =====================================================
// MASTERS VS JOB STATES (4)
// =====================================================

export const mastersVsJobStates: MastersVsJobState[] = [
  {
    id: 'masters_accelerator',
    label: 'Masters as Accelerator',
    icon: '🎓',
    description: 'Your profile shows clear direction, strong base, and strategic intent. A masters degree would likely accelerate your trajectory without being an escape mechanism.',
  },
  {
    id: 'masters_escape_risk',
    label: 'Masters as Escape Risk',
    icon: '⚠️',
    description: 'Your profile shows low clarity and high pressure. A masters degree might serve as avoidance rather than acceleration. Real-world exposure may be more valuable.',
    warning: 'This pattern commonly leads to increased pressure rather than reduced pressure.',
  },
  {
    id: 'job_first_masters_later',
    label: 'Job-First, Masters Later',
    icon: '💼',
    description: 'Your execution strength and moderate direction suggest real-world exposure would compound better than immediate academic acceleration. A masters degree later would be more strategic.',
  },
  {
    id: 'job_only_optimal',
    label: 'Job-Only Optimal (for now)',
    icon: '🔨',
    description: 'Your profile suggests practical learning and low academic stamina. Direct work experience would likely compound faster than formal education at this stage.',
  },
];

// =====================================================
// GEOGRAPHIC CATEGORIES (4)
// =====================================================

export const geographicCategories: GeographicCategory[] = [
  {
    id: 'metro_heavy',
    label: 'Metro-Heavy Growth',
    description: 'High risk appetite, low constraints, fast learning curve. Cities with rapid pace and high upside.',
    examples: ['Mumbai', 'Delhi NCR', 'Bangalore (Metro zones)'],
  },
  {
    id: 'tier1_balanced',
    label: 'Tier-1 Balanced',
    description: 'Moderate risk, structured growth. Cities offering balance between pace and cost.',
    examples: ['Pune', 'Bangalore', 'Hyderabad', 'Chennai'],
  },
  {
    id: 'tier2_compounding',
    label: 'Tier-2 Compounding',
    description: 'Cost-efficient, slower but steadier. Cities with lower cost of living and moderate growth.',
    examples: ['Ahmedabad', 'Jaipur', 'Chandigarh', 'Kochi'],
  },
  {
    id: 'stay_local',
    label: 'Stay-Local Optimal',
    description: 'High constraints, family business or local leverage. Staying in home city offers comfort and familiarity.',
    examples: ['Home city', 'Family business location'],
  },
];

// =====================================================
// PRIMARY RISKS (12-18 Month Horizon)
// =====================================================

export const primaryRisks: PrimaryRisk[] = [
  {
    id: 'confidence_drift',
    label: 'Confidence Drift',
    description: 'Based on your signals, the most likely friction point in the next 12-18 months is confidence erosion when progress feels slow. This is common during transition phases.',
    color: 'from-yellow-500 to-amber-500',
  },
  {
    id: 'execution_fatigue',
    label: 'Execution Fatigue',
    description: 'Your profile suggests risk of burnout from sustained execution without visible results. Pacing and recovery become critical.',
    color: 'from-orange-500 to-red-500',
  },
  {
    id: 'direction_confusion',
    label: 'Direction Confusion',
    description: 'Your profile shows low directional clarity. The primary risk is decision paralysis or frequent path changes without commitment.',
    color: 'from-red-500 to-rose-500',
  },
  {
    id: 'constraint_pressure',
    label: 'Constraint Pressure',
    description: 'Your profile shows high constraint sensitivity. External pressures (family, financial, geographic) may compress optionality more than expected.',
    color: 'from-amber-500 to-orange-500',
  },
  {
    id: 'opportunity_blindness',
    label: 'Opportunity Blindness',
    description: 'Your profile shows low opportunity awareness. The primary risk is missing compounding paths due to limited exposure or research.',
    color: 'from-slate-500 to-gray-500',
  },
];

// =====================================================
// HELPER FUNCTIONS
// =====================================================

export function getClusterById(id: string): CareerCluster | undefined {
  return careerClusters.find(c => c.id === id);
}

export function getSpecialisationStateById(id: string): SpecialisationReadinessState | undefined {
  return specialisationReadinessStates.find(s => s.id === id);
}

export function getMastersVsJobStateById(id: string): MastersVsJobState | undefined {
  return mastersVsJobStates.find(s => s.id === id);
}

export function getGeographicCategoryById(id: string): GeographicCategory | undefined {
  return geographicCategories.find(g => g.id === id);
}

export function getPrimaryRiskById(id: string): PrimaryRisk | undefined {
  return primaryRisks.find(r => r.id === id);
}

// =====================================================
// SIMULATION PATH TEMPLATES (5 Total)
// =====================================================

export interface SimulationPath {
  id: string;
  name: string;
  icon: string;
  gradient: string;
  description: string;
  eligibility: {
    execution?: 'high' | 'moderate' | 'low';
    direction?: 'high' | 'moderate' | 'low';
    confidence?: 'high' | 'moderate' | 'low';
    riskAppetite?: 'high' | 'moderate' | 'low';
    constraintSensitivity?: 'high' | 'moderate' | 'low';
    mastersVsJob?: string;
    geographicFlexibility?: 'high' | 'moderate' | 'low';
    opportunityAwareness?: 'high' | 'moderate' | 'low';
    motivationSource?: 'high' | 'moderate' | 'low';
    commercialOrientation?: 'high' | 'moderate' | 'low';
  };
  slides: {
    slide1: string; // Short-Term Experience (0–6 months) or Path Context
    slide2: string; // Mid-Term Pattern (6–18 months) or Short-Term
    slide3: string; // Hidden Cost or Mid-Term
    slide4: string; // What Typically Breaks First or Hidden Cost
    slide5?: string; // What Typically Breaks First (Year 1 only)
  };
}

export const simulationPaths: SimulationPath[] = [
  {
    id: 'job_first_build',
    name: 'Job-First Build',
    icon: '💼',
    gradient: 'from-blue-500 to-cyan-500',
    description: 'Enter work directly after graduation to build real-world experience',
    eligibility: {
      execution: 'moderate',
      direction: 'moderate',
      mastersVsJob: 'job_first_masters_later',
    },
    slides: {
      slide1: 'People who enter work directly after graduation often experience a sharp shift in routine and expectations. Initial weeks feel grounding but demanding as theory meets reality.',
      slide2: 'Over time, clarity tends to improve through exposure. Confidence grows from real responsibility, though growth may feel slower compared to peers pursuing higher studies.',
      slide3: 'The hidden cost of this path is delayed academic leverage. Without intentional upskilling, progress can plateau quietly.',
      slide4: 'Patience. People sometimes underestimate how long compounding takes without credentials.',
    },
  },
  {
    id: 'masters_first_strategy',
    name: 'Masters-First Strategy',
    icon: '🎓',
    gradient: 'from-purple-500 to-pink-500',
    description: 'Pursue higher studies immediately to accelerate your trajectory',
    eligibility: {
      direction: 'high',
      confidence: 'moderate',
      mastersVsJob: 'masters_accelerator',
    },
    slides: {
      slide1: 'This path often brings immediate relief and structure. There is a sense of moving forward with clarity and external validation.',
      slide2: 'Progress becomes focused and academically intense. Motivation stays high if the specialisation aligns; drops sharply if it doesn\'t.',
      slide3: 'The hidden cost is dependency on credentials. If direction was unclear at entry, pressure increases rather than reduces.',
      slide4: 'Confidence — when expectations don\'t match outcomes.',
    },
  },
  {
    id: 'safe_corporate_entry',
    name: 'Safe Corporate Entry',
    icon: '🏢',
    gradient: 'from-slate-500 to-gray-500',
    description: 'Enter large organizations with defined growth ladders',
    eligibility: {
      riskAppetite: 'low',
      constraintSensitivity: 'high',
    },
    slides: {
      slide1: 'This path often feels stable and reassuring. Predictable routines reduce immediate stress.',
      slide2: 'Growth tends to be linear and structured. Learning is steady but exposure remains limited.',
      slide3: 'Ambition may quietly compress. Opportunities are fewer but safer.',
      slide4: 'Motivation — especially when peers advance faster.',
    },
  },
  {
    id: 'aggressive_upside_chase',
    name: 'Aggressive Upside Chase',
    icon: '🚀',
    gradient: 'from-orange-500 to-red-500',
    description: 'Pursue high-growth, high-risk opportunities for maximum upside',
    eligibility: {
      riskAppetite: 'high',
      confidence: 'high',
      execution: 'moderate',
    },
    slides: {
      slide1: 'This path feels energising and bold. Progress can be rapid but uneven.',
      slide2: 'Volatility increases. Some periods feel rewarding; others feel chaotic.',
      slide3: 'Emotional fatigue. The nervous system takes more hits than expected.',
      slide4: 'Consistency — not capability.',
    },
  },
  {
    id: 'stay_local_family',
    name: 'Stay-Local / Family Leverage',
    icon: '🏠',
    gradient: 'from-emerald-500 to-teal-500',
    description: 'Leverage local connections and family business opportunities',
    eligibility: {
      constraintSensitivity: 'high',
      geographicFlexibility: 'low',
    },
    slides: {
      slide1: 'This path offers comfort and familiarity. Decision friction is low.',
      slide2: 'Growth depends heavily on self-initiative. Learning can stagnate without exposure.',
      slide3: 'Reduced optionality. External opportunities narrow quietly.',
      slide4: 'Expansion potential.',
    },
  },
];

export function getSimulationPathById(id: string): SimulationPath | undefined {
  // DEPRECATED: Old static simulation paths removed
  // Use new AI-powered path stimulation system instead
  // Search in remaining simulation paths (Year 3 only, for backward compatibility)
  return simulationPaths.find(p => p.id === id);
}

export function getEligibleSimulationPaths(analytics: {
  indices: {
    execution_consistency: number;
    directional_clarity: number;
    confidence_stability: number;
    risk_appetite: number;
    constraint_sensitivity: number;
  };
  masters_vs_job: string;
  geographic_leverage: string;
}): SimulationPath[] {
  return simulationPaths.filter(path => {
    const { eligibility } = path;
    let matchScore = 0;
    let totalChecks = 0;

    // Check execution (more lenient)
    if (eligibility.execution) {
      totalChecks++;
      const score = analytics.indices.execution_consistency;
      if (eligibility.execution === 'high' && score >= 0.6) matchScore++;
      else if (eligibility.execution === 'moderate' && score >= 0.3 && score <= 0.9) matchScore++;
      else if (eligibility.execution === 'low' && score <= 0.7) matchScore++;
    }

    // Check direction
    if (eligibility.direction) {
      totalChecks++;
      const score = analytics.indices.directional_clarity;
      if (eligibility.direction === 'high' && score >= 0.6) matchScore++;
      else if (eligibility.direction === 'moderate' && score >= 0.3 && score <= 0.9) matchScore++;
      else if (eligibility.direction === 'low' && score <= 0.7) matchScore++;
    }

    // Check confidence
    if (eligibility.confidence) {
      totalChecks++;
      const score = analytics.indices.confidence_stability;
      if (eligibility.confidence === 'high' && score >= 0.6) matchScore++;
      else if (eligibility.confidence === 'moderate' && score >= 0.3 && score <= 0.9) matchScore++;
      else if (eligibility.confidence === 'low' && score <= 0.7) matchScore++;
    }

    // Check risk appetite
    if (eligibility.riskAppetite) {
      totalChecks++;
      const score = analytics.indices.risk_appetite;
      if (eligibility.riskAppetite === 'high' && score >= 0.6) matchScore++;
      else if (eligibility.riskAppetite === 'moderate' && score >= 0.3 && score <= 0.9) matchScore++;
      else if (eligibility.riskAppetite === 'low' && score <= 0.7) matchScore++;
    }

    // Check constraint sensitivity
    if (eligibility.constraintSensitivity) {
      totalChecks++;
      const score = analytics.indices.constraint_sensitivity;
      if (eligibility.constraintSensitivity === 'high' && score >= 0.6) matchScore++;
      else if (eligibility.constraintSensitivity === 'moderate' && score >= 0.3 && score <= 0.9) matchScore++;
      else if (eligibility.constraintSensitivity === 'low' && score <= 0.7) matchScore++;
    }

    // Check masters vs job (exact match required)
    if (eligibility.mastersVsJob) {
      totalChecks++;
      if (analytics.masters_vs_job === eligibility.mastersVsJob) matchScore++;
    }

    // Check geographic leverage
    if (eligibility.geographicFlexibility) {
      totalChecks++;
      const isFlexible = analytics.geographic_leverage === 'metro_heavy' || analytics.geographic_leverage === 'tier1_balanced';
      if (eligibility.geographicFlexibility === 'high' && isFlexible) matchScore++;
      else if (eligibility.geographicFlexibility === 'low' && !isFlexible) matchScore++;
    }

    // Path is eligible if it matches at least 50% of criteria
    return totalChecks > 0 && matchScore / totalChecks >= 0.5;
  });
}

// =====================================================
// OLD YEAR-2 SIMULATION PATHS - DEPRECATED
// =====================================================
// NOTE: Year 2 simulation paths removed. Use new AI-powered path stimulation:
// - /api/career-stimulation/commerce-y2
// - /lib/career-stimulation/commerce/path-definitions/year2-paths.ts

// =====================================================
// OLD SIMULATION PATHS - DEPRECATED
// =====================================================
// NOTE: These old static simulation paths have been replaced by the new
// AI-powered path stimulation system. See:
// - /lib/career-stimulation/commerce/path-definitions/year1-paths.ts
// - /lib/career-stimulation/commerce/path-definitions/year2-paths.ts
// - /lib/career-stimulation/commerce/path-definitions/year3-paths.ts
// 
// Old simulation paths removed. Use new path stimulation API endpoints instead:
// - /api/career-stimulation/commerce-y1
// - /api/career-stimulation/commerce-y2
// - /api/career-stimulation/commerce-y3

