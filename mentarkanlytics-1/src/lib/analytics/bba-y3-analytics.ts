/**
 * BBA YEAR-3 ANALYTICS ENGINE
 * 
 * Computes Year-3 positioning & access analytics for BBA students.
 * Focus: Career clusters, access reality, MBA dependence, strengths-based recommendations.
 * All logic is deterministic - no AI, no inference, no interpretation.
 */

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface BBAY3Signals {
  academic_execution_consistency: number;
  academic_directional_clarity: number;
  academic_confidence_stability: number;
  academic_risk_appetite: number;
  academic_constraint_sensitivity: number;
  academic_motivation_source: number;
  academic_analytical_operational_fit: number;
  academic_opportunity_awareness: number;
}

export interface BBAY3Indices {
  execution_consistency: number;
  directional_clarity: number;
  confidence_stability: number;
  risk_appetite: number;
  constraint_sensitivity: number;
  motivation_source: number;
  analytical_operational_fit: number;
  opportunity_awareness: number;
}

export type SubjectInterest =
  | 'marketing_brand'
  | 'finance_accounting'
  | 'hr_management'
  | 'operations_supply_chain'
  | 'strategy_consulting'
  | 'entrepreneurship'
  | 'data_analytics'
  | 'international_business'
  | 'digital_marketing'
  | 'organizational_behavior'
  | 'consumer_behavior'
  | 'financial_markets'
  | 'project_management'
  | 'sales_business_dev'
  | 'none';

export type ExtracurricularActivity =
  | 'sports'
  | 'cultural'
  | 'debating'
  | 'writing'
  | 'technical_clubs'
  | 'business_competitions'
  | 'social_service'
  | 'student_government'
  | 'internships'
  | 'freelancing'
  | 'none';

export interface CollegeEngagementProfile {
  academic_performance: 'strong' | 'good' | 'average' | 'struggling';
  club_participation: 'active' | 'moderate' | 'rare' | 'never';
  leadership_roles: 'often' | 'sometimes' | 'rarely' | 'never';
  event_participation: 'regularly' | 'occasionally' | 'rarely' | 'never';
  social_network: 'wide' | 'moderate' | 'small' | 'limited';
  help_seeking: 'regularly' | 'sometimes' | 'rarely' | 'never';
}

export interface SubjectInterestMap {
  primary_interests: SubjectInterest[];
  interest_coherence: 'high' | 'moderate' | 'scattered';
  career_alignment: Record<string, number>; // career cluster -> alignment score
}

export interface Strength {
  name: string;
  evidence: string[];
  career_relevance: string[];
  confidence: number;
}

export type AlignmentLevel = 'strong' | 'moderate' | 'exploratory';

export interface CareerCluster {
  cluster_id: string;
  name: string;
  fit_score: number;
  alignment: AlignmentLevel;
  blocked: boolean;
  access_friction: 'low' | 'medium' | 'high';
  why_fit: string[];
  what_demands: string[];
  what_to_watch: string[];
  evidence: string[];
  parent_conversation_points?: string[];
}

export interface BBAY3Analytics {
  indices: BBAY3Indices;
  subject_interests: SubjectInterest[];
  extracurricular_activities: ExtracurricularActivity[];
  college_engagement: CollegeEngagementProfile;
  subject_interest_map: SubjectInterestMap;
  strengths: Strength[];
  career_clusters: CareerCluster[];
  access_reality: {
    campus_leverage: 'high' | 'moderate' | 'low';
    network_density: 'high' | 'moderate' | 'low';
    recruiter_exposure: 'strong' | 'moderate' | 'weak' | 'none';
    self_initiative_dependency: 'high' | 'moderate' | 'low';
  };
  mba_dependence_risk: {
    score: number; // 0-100
    band: 'low' | 'moderate' | 'high';
    reason: string;
  };
  city_leverage: {
    potential: 'high' | 'moderate' | 'low';
    recommended_cities: string[];
    reasoning: string;
  };
  primary_risk: {
    risk_type: string;
    description: string;
    severity: 'low' | 'moderate' | 'high';
  };
  personalized_recommendations: Array<{
    recommendation: string;
    priority: 'high' | 'medium' | 'low';
    evidence: string[];
    action_items: string[];
  }>;
}

// =====================================================
// CORE ANALYTICS FUNCTIONS
// =====================================================

/**
 * Normalize signals to 0-1 scale
 */
function normalizeSignal(rawScore: number, min: number = -10, max: number = 10): number {
  const normalized = (rawScore - min) / (max - min);
  return Math.max(0, Math.min(1, normalized));
}

/**
 * Compute Year-3 indices from signals
 * Year-3 weights: Execution (4), Directional Clarity (4), Confidence (4),
 * Risk Appetite (3), Motivation (3), Analytical/Strategic (3),
 * Opportunity Awareness (3), Constraint Sensitivity (2)
 */
export function computeBBAY3Indices(signals: BBAY3Signals): BBAY3Indices {
  return {
    execution_consistency: normalizeSignal(signals.academic_execution_consistency),
    directional_clarity: normalizeSignal(signals.academic_directional_clarity),
    confidence_stability: normalizeSignal(signals.academic_confidence_stability),
    risk_appetite: normalizeSignal(signals.academic_risk_appetite),
    constraint_sensitivity: normalizeSignal(signals.academic_constraint_sensitivity),
    motivation_source: normalizeSignal(signals.academic_motivation_source),
    analytical_operational_fit: normalizeSignal(signals.academic_analytical_operational_fit),
    opportunity_awareness: normalizeSignal(signals.academic_opportunity_awareness),
  };
}

/**
 * Extract subject interests from multi-select response (Q45)
 */
export function extractSubjectInterests(response: string | string[]): SubjectInterest[] {
  if (!response) return [];
  
  const responses = Array.isArray(response) ? response : [response];
  const interests: SubjectInterest[] = [];
  
  const interestMap: Record<string, SubjectInterest> = {
    'BBA_Y3_Q45_A': 'marketing_brand',
    'BBA_Y3_Q45_B': 'finance_accounting',
    'BBA_Y3_Q45_C': 'hr_management',
    'BBA_Y3_Q45_D': 'operations_supply_chain',
    'BBA_Y3_Q45_E': 'strategy_consulting',
    'BBA_Y3_Q45_F': 'entrepreneurship',
    'BBA_Y3_Q45_G': 'data_analytics',
    'BBA_Y3_Q45_H': 'international_business',
    'BBA_Y3_Q45_I': 'digital_marketing',
    'BBA_Y3_Q45_J': 'organizational_behavior',
    'BBA_Y3_Q45_K': 'consumer_behavior',
    'BBA_Y3_Q45_L': 'financial_markets',
    'BBA_Y3_Q45_M': 'project_management',
    'BBA_Y3_Q45_N': 'sales_business_dev',
    'BBA_Y3_Q45_O': 'none',
  };
  
  responses.forEach((r) => {
    const interest = interestMap[r];
    if (interest && interest !== 'none') {
      interests.push(interest);
    }
  });
  
  return interests.length > 0 ? interests : [];
}

/**
 * Extract extracurricular activities from multi-select response (Q46)
 */
export function extractExtracurricularActivities(response: string | string[]): ExtracurricularActivity[] {
  if (!response) return [];
  
  const responses = Array.isArray(response) ? response : [response];
  const activities: ExtracurricularActivity[] = [];
  
  const activityMap: Record<string, ExtracurricularActivity> = {
    'BBA_Y3_Q46_A': 'sports',
    'BBA_Y3_Q46_B': 'cultural',
    'BBA_Y3_Q46_C': 'debating',
    'BBA_Y3_Q46_D': 'writing',
    'BBA_Y3_Q46_E': 'technical_clubs',
    'BBA_Y3_Q46_F': 'business_competitions',
    'BBA_Y3_Q46_G': 'social_service',
    'BBA_Y3_Q46_H': 'student_government',
    'BBA_Y3_Q46_I': 'internships',
    'BBA_Y3_Q46_J': 'freelancing',
    'BBA_Y3_Q46_K': 'none',
  };
  
  responses.forEach((r) => {
    const activity = activityMap[r];
    if (activity && activity !== 'none') {
      activities.push(activity);
    }
  });
  
  return activities;
}

/**
 * Subject to career cluster mapping
 */
const SUBJECT_TO_CLUSTER_MAP: Record<SubjectInterest, string[]> = {
  marketing_brand: ['marketing_brand_roles', 'sales_growth'],
  finance_accounting: ['corporate_management', 'safe_corporate'],
  hr_management: ['corporate_management', 'safe_corporate'],
  operations_supply_chain: ['operations_program_mgmt', 'corporate_management'],
  strategy_consulting: ['consulting_advisory', 'corporate_management'],
  entrepreneurship: ['startup_early_stage', 'sales_growth'],
  data_analytics: ['corporate_management', 'consulting_advisory'],
  international_business: ['corporate_management', 'sales_growth'],
  digital_marketing: ['marketing_brand_roles', 'startup_early_stage'],
  organizational_behavior: ['corporate_management', 'hr_management'],
  consumer_behavior: ['marketing_brand_roles', 'sales_growth'],
  financial_markets: ['corporate_management', 'consulting_advisory'],
  project_management: ['operations_program_mgmt', 'corporate_management'],
  sales_business_dev: ['sales_growth', 'startup_early_stage'],
  none: [],
};

/**
 * Compute subject interest map
 */
export function computeSubjectInterestMap(
  interests: SubjectInterest[],
  indices: BBAY3Indices
): SubjectInterestMap {
  if (interests.length === 0) {
    return {
      primary_interests: [],
      interest_coherence: 'scattered',
      career_alignment: {},
    };
  }
  
  // Get top 3 interests
  const primaryInterests = interests.slice(0, 3);
  
  // Calculate coherence (how focused vs scattered)
  const uniqueClusters = new Set<string>();
  interests.forEach(interest => {
    SUBJECT_TO_CLUSTER_MAP[interest]?.forEach(cluster => uniqueClusters.add(cluster));
  });
  
  let coherence: 'high' | 'moderate' | 'scattered';
  if (uniqueClusters.size <= 2) {
    coherence = 'high';
  } else if (uniqueClusters.size <= 4) {
    coherence = 'moderate';
  } else {
    coherence = 'scattered';
  }
  
  // Calculate career alignment scores
  const careerAlignment: Record<string, number> = {};
  uniqueClusters.forEach(cluster => {
    const matchingInterests = interests.filter(interest =>
      SUBJECT_TO_CLUSTER_MAP[interest]?.includes(cluster)
    );
    careerAlignment[cluster] = matchingInterests.length / interests.length;
  });
  
  return {
    primary_interests: primaryInterests,
    interest_coherence: coherence,
    career_alignment: careerAlignment,
  };
}

/**
 * Compute college engagement profile
 */
export function computeCollegeEngagementProfile(
  userResponses: Record<string, string | string[]>
): CollegeEngagementProfile {
  const getResponse = (qId: string): string => {
    const resp = userResponses[qId];
    return Array.isArray(resp) ? resp[0] : (resp || '');
  };
  
  const mapToBand = (option: string, questionId: string): 'strong' | 'good' | 'average' | 'struggling' | 'active' | 'moderate' | 'rare' | 'never' | 'often' | 'sometimes' | 'rarely' | 'wide' | 'small' | 'limited' | 'regularly' | 'occasionally' => {
    if (!option) return 'average';
    
    if (option.includes('_A')) {
      if (questionId.includes('Q39')) return 'strong';
      if (questionId.includes('Q40')) return 'active';
      if (questionId.includes('Q41')) return 'often';
      if (questionId.includes('Q42')) return 'regularly';
      if (questionId.includes('Q43')) return 'wide';
      if (questionId.includes('Q44')) return 'regularly';
    }
    if (option.includes('_B')) {
      if (questionId.includes('Q39')) return 'good';
      if (questionId.includes('Q40')) return 'moderate';
      if (questionId.includes('Q41')) return 'sometimes';
      if (questionId.includes('Q42')) return 'occasionally';
      if (questionId.includes('Q43')) return 'moderate';
      if (questionId.includes('Q44')) return 'sometimes';
    }
    if (option.includes('_C')) {
      if (questionId.includes('Q39')) return 'average';
      if (questionId.includes('Q40')) return 'rare';
      if (questionId.includes('Q41')) return 'rarely';
      if (questionId.includes('Q42')) return 'rarely';
      if (questionId.includes('Q43')) return 'small';
      if (questionId.includes('Q44')) return 'rarely';
    }
    if (option.includes('_D')) {
      if (questionId.includes('Q39')) return 'struggling';
      if (questionId.includes('Q40')) return 'never';
      if (questionId.includes('Q41')) return 'never';
      if (questionId.includes('Q42')) return 'never';
      if (questionId.includes('Q43')) return 'limited';
      if (questionId.includes('Q44')) return 'never';
    }
    return 'average';
  };
  
  return {
    academic_performance: mapToBand(getResponse('BBA_Y3_Q39'), 'BBA_Y3_Q39') as 'strong' | 'good' | 'average' | 'struggling',
    club_participation: mapToBand(getResponse('BBA_Y3_Q40'), 'BBA_Y3_Q40') as 'active' | 'moderate' | 'rare' | 'never',
    leadership_roles: mapToBand(getResponse('BBA_Y3_Q41'), 'BBA_Y3_Q41') as 'often' | 'sometimes' | 'rarely' | 'never',
    event_participation: mapToBand(getResponse('BBA_Y3_Q42'), 'BBA_Y3_Q42') as 'regularly' | 'occasionally' | 'rarely' | 'never',
    social_network: mapToBand(getResponse('BBA_Y3_Q43'), 'BBA_Y3_Q43') as 'wide' | 'moderate' | 'small' | 'limited',
    help_seeking: mapToBand(getResponse('BBA_Y3_Q44'), 'BBA_Y3_Q44') as 'regularly' | 'sometimes' | 'rarely' | 'never',
  };
  
}

/**
 * Compute strengths from all signals
 */
export function computeStrengths(
  indices: BBAY3Indices,
  subjectInterests: SubjectInterest[],
  extracurricularActivities: ExtracurricularActivity[],
  collegeEngagement: CollegeEngagementProfile
): Strength[] {
  const strengths: Strength[] = [];
  
  // Execution strength
  if (indices.execution_consistency >= 0.65) {
    strengths.push({
      name: 'Consistent Execution',
      evidence: [
        collegeEngagement.academic_performance === 'strong' ? 'Strong academic performance' : '',
        collegeEngagement.event_participation === 'regularly' ? 'Regular event participation' : '',
      ].filter(Boolean),
      career_relevance: ['Operations', 'Project Management', 'Corporate Management'],
      confidence: indices.execution_consistency,
    });
  }
  
  // Communication strength
  if (extracurricularActivities.includes('debating') || 
      extracurricularActivities.includes('cultural') ||
      collegeEngagement.leadership_roles === 'often') {
    strengths.push({
      name: 'Communication & Influence',
      evidence: [
        extracurricularActivities.includes('debating') ? 'Debating/Public Speaking' : '',
        extracurricularActivities.includes('cultural') ? 'Cultural events participation' : '',
        collegeEngagement.leadership_roles === 'often' ? 'Frequent leadership roles' : '',
      ].filter(Boolean),
      career_relevance: ['Sales & Growth', 'Marketing & Brand', 'Corporate Management'],
      confidence: 0.7,
    });
  }
  
  // Strategic thinking strength
  if (subjectInterests.includes('strategy_consulting') ||
      extracurricularActivities.includes('business_competitions')) {
    strengths.push({
      name: 'Strategic Thinking',
      evidence: [
        subjectInterests.includes('strategy_consulting') ? 'Interest in Strategy & Consulting' : '',
        extracurricularActivities.includes('business_competitions') ? 'Business competitions' : '',
      ].filter(Boolean),
      career_relevance: ['Consulting', 'Corporate Management', 'Startup Roles'],
      confidence: 0.7,
    });
  }
  
  // Analytical strength
  if (subjectInterests.includes('data_analytics') ||
      subjectInterests.includes('finance_accounting') ||
      extracurricularActivities.includes('technical_clubs')) {
    strengths.push({
      name: 'Analytical Capability',
      evidence: [
        subjectInterests.includes('data_analytics') ? 'Interest in Data Analytics' : '',
        subjectInterests.includes('finance_accounting') ? 'Interest in Finance' : '',
        extracurricularActivities.includes('technical_clubs') ? 'Technical clubs' : '',
      ].filter(Boolean),
      career_relevance: ['Corporate Management', 'Consulting', 'Operations'],
      confidence: 0.7,
    });
  }
  
  // Initiative strength
  if (extracurricularActivities.includes('internships') ||
      extracurricularActivities.includes('freelancing') ||
      collegeEngagement.club_participation === 'active') {
    strengths.push({
      name: 'Self-Initiative',
      evidence: [
        extracurricularActivities.includes('internships') ? 'Internships/Projects' : '',
        extracurricularActivities.includes('freelancing') ? 'Freelancing/Part-time work' : '',
        collegeEngagement.club_participation === 'active' ? 'Active club participation' : '',
      ].filter(Boolean),
      career_relevance: ['Startup Roles', 'Sales & Growth', 'All paths'],
      confidence: 0.7,
    });
  }
  
  return strengths.slice(0, 5); // Top 5 strengths
}

/**
 * Get blocker signals for each career cluster
 */
function getClusterBlockers(clusterId: string): (keyof BBAY3Indices)[] {
  const blockers: Record<string, (keyof BBAY3Indices)[]> = {
    corporate_management: ['execution_consistency'], // Low execution blocks corporate management
    sales_growth: ['confidence_stability', 'risk_appetite'], // Low confidence and risk appetite block sales
    marketing_brand_roles: [], // No strong blockers
    operations_program_mgmt: ['execution_consistency'], // Low execution blocks operations
    startup_early_stage: ['risk_appetite', 'execution_consistency'], // Low risk appetite and execution block startup
    consulting_advisory: ['analytical_operational_fit', 'confidence_stability'], // Low analytical fit and confidence block consulting
    safe_corporate: ['risk_appetite'], // High risk appetite blocks safe corporate
  };
  
  return blockers[clusterId] || [];
}

/**
 * Check if a cluster is blocked based on indices
 */
function isClusterBlocked(
  clusterId: string,
  indices: BBAY3Indices
): boolean {
  const blockers = getClusterBlockers(clusterId);
  
  for (const blocker of blockers) {
    const value = indices[blocker];
    // Block if value is very low (< 0.3)
    if (value < 0.3) {
      return true;
    }
  }
  
  return false;
}

/**
 * Determine alignment level from fit score
 */
function determineAlignment(fitScore: number, blocked: boolean): AlignmentLevel {
  if (blocked) return 'exploratory';
  if (fitScore >= 0.7) return 'strong';
  if (fitScore >= 0.5) return 'moderate';
  return 'exploratory';
}

/**
 * Get what_demands requirements for each cluster
 */
function getClusterDemands(clusterId: string): string[] {
  const demands: Record<string, string[]> = {
    corporate_management: [
      'Strong execution consistency and follow-through',
      'Clear directional thinking and goal-setting',
      'Building professional network and relationships',
      'Developing leadership and management skills',
    ],
    sales_growth: [
      'High confidence and comfort with risk',
      'Strong opportunity awareness and networking',
      'Building sales and business development skills',
      'Developing resilience and performance mindset',
    ],
    marketing_brand_roles: [
      'Staying updated with trends and opportunities',
      'Building creative and analytical marketing skills',
      'Creating portfolio of marketing work',
      'Understanding consumer behavior and markets',
    ],
    operations_program_mgmt: [
      'Strong execution consistency and process thinking',
      'Building analytical and operational skills',
      'Developing project management capabilities',
      'Understanding business operations and efficiency',
    ],
    startup_early_stage: [
      'High risk appetite and comfort with uncertainty',
      'Strong execution and self-initiative',
      'Building versatile business skills',
      'Developing adaptability and resource management',
    ],
    consulting_advisory: [
      'Strong analytical and strategic thinking',
      'Building confidence and communication skills',
      'Developing problem-solving and research capabilities',
      'Understanding business strategy and operations',
    ],
    safe_corporate: [
      'Consistent execution and reliability',
      'Building comfort with structured environments',
      'Developing administrative and process skills',
      'Understanding corporate operations and stability',
    ],
  };
  
  return demands[clusterId] || [];
}

/**
 * Get what_to_watch warnings for a cluster
 */
function getWhatToWatch(
  clusterId: string,
  indices: BBAY3Indices,
  accessFriction: 'low' | 'medium' | 'high'
): string[] {
  const warnings: string[] = [];
  
  switch (clusterId) {
    case 'corporate_management':
      if (indices.execution_consistency < 0.4) warnings.push('Corporate management requires strong execution consistency');
      if (accessFriction === 'high') warnings.push('Access may be limited depending on college tier and network');
      break;
    case 'sales_growth':
      if (indices.confidence_stability < 0.4) warnings.push('Sales roles require confidence and stability');
      if (indices.risk_appetite < 0.4) warnings.push('Sales involves performance-based risk and uncertainty');
      break;
    case 'marketing_brand_roles':
      if (indices.opportunity_awareness < 0.4) warnings.push('Marketing requires staying aware of trends and opportunities');
      break;
    case 'operations_program_mgmt':
      if (indices.execution_consistency < 0.4) warnings.push('Operations roles require strong execution consistency');
      break;
    case 'startup_early_stage':
      if (indices.risk_appetite < 0.4) warnings.push('Startups involve significant financial and career risk');
      if (indices.execution_consistency < 0.4) warnings.push('Startups require strong execution and self-initiative');
      break;
    case 'consulting_advisory':
      if (indices.analytical_operational_fit < 0.4) warnings.push('Consulting requires strong analytical thinking');
      if (accessFriction === 'high') warnings.push('Top consulting firms have high access barriers (college tier, network)');
      if (indices.confidence_stability < 0.4) warnings.push('Consulting requires confidence in client interactions');
      break;
    case 'safe_corporate':
      if (indices.risk_appetite >= 0.7) warnings.push('Safe corporate paths may feel limiting if you prefer risk and growth');
      break;
  }
  
  return warnings;
}

/**
 * Get parent conversation points for a cluster (Y3 specific)
 */
function getParentConversationPoints(
  clusterId: string,
  fitScore: number,
  accessFriction: 'low' | 'medium' | 'high'
): string[] {
  const points: string[] = [];
  
  switch (clusterId) {
    case 'corporate_management':
      points.push('This path offers structured growth and stability');
      if (accessFriction === 'high') {
        points.push('Access may require additional networking or self-initiative');
      }
      points.push('Salary progression is typically steady and predictable');
      points.push('Career growth follows organizational hierarchy');
      break;
    case 'sales_growth':
      points.push('This path offers performance-based earning potential');
      points.push('Success depends on confidence, networking, and resilience');
      points.push('Income can vary significantly based on performance');
      points.push('Requires comfort with risk and uncertainty');
      break;
    case 'marketing_brand_roles':
      points.push('This path offers creative and strategic work');
      points.push('Success depends on staying updated with trends');
      points.push('Career growth can be fast in digital marketing');
      points.push('Portfolio and results matter more than credentials');
      break;
    case 'operations_program_mgmt':
      points.push('This path offers stable, process-oriented work');
      points.push('Success depends on execution consistency and reliability');
      points.push('Career growth is steady and predictable');
      points.push('Good fit for detail-oriented and organized individuals');
      break;
    case 'startup_early_stage':
      points.push('This path offers high growth potential but involves risk');
      points.push('Success depends on execution, adaptability, and self-initiative');
      points.push('Income and job stability can vary significantly');
      points.push('Requires comfort with uncertainty and fast-paced environments');
      break;
    case 'consulting_advisory':
      points.push('This path offers high earning potential and prestige');
      if (accessFriction === 'high') {
        points.push('Top firms have high access barriers - may require MBA or top college');
      }
      points.push('Success depends on analytical thinking and communication');
      points.push('Work-life balance can be challenging, especially early career');
      break;
    case 'safe_corporate':
      points.push('This path offers maximum stability and predictability');
      points.push('Success depends on consistency and reliability');
      points.push('Career growth may be slower but steady');
      points.push('Good fit for those who value security over growth');
      break;
  }
  
  return points;
}

/**
 * Compute career clusters with fit scores
 */
export function computeCareerClusters(
  indices: BBAY3Indices,
  subjectInterestMap: SubjectInterestMap,
  strengths: Strength[],
  collegeType?: string
): CareerCluster[] {
  const clusters: CareerCluster[] = [];
  
  // Corporate Management Track
  const corporateFit = (
    indices.execution_consistency * 0.3 +
    indices.directional_clarity * 0.2 +
    (subjectInterestMap.career_alignment['corporate_management'] || 0) * 0.3 +
    (strengths.find(s => s.career_relevance.includes('Corporate Management')) ? 0.2 : 0)
  );
  
  const corporateAccessFriction = collegeType === 'top_tier' ? 'low' : collegeType === 'average' ? 'high' : 'medium';
  const corporateBlocked = isClusterBlocked('corporate_management', indices);
  const corporateAlignment = determineAlignment(corporateFit, corporateBlocked);
  
  clusters.push({
    cluster_id: 'corporate_management',
    name: 'Corporate Management Track',
    fit_score: corporateFit,
    alignment: corporateAlignment,
    blocked: corporateBlocked,
    access_friction: corporateAccessFriction,
    why_fit: [
      corporateFit >= 0.6 ? 'Strong execution consistency' : '',
      indices.directional_clarity >= 0.6 ? 'Clear direction' : '',
      subjectInterestMap.primary_interests.some(i => ['finance_accounting', 'hr_management'].includes(i)) ? 'Relevant subject interests' : '',
    ].filter(Boolean),
    what_demands: getClusterDemands('corporate_management'),
    what_to_watch: getWhatToWatch('corporate_management', indices, corporateAccessFriction),
    evidence: strengths.filter(s => s.career_relevance.includes('Corporate Management')).map(s => s.name),
    parent_conversation_points: getParentConversationPoints('corporate_management', corporateFit, corporateAccessFriction),
  });
  
  // Sales, Growth & Business Development
  const salesFit = (
    indices.risk_appetite * 0.3 +
    indices.opportunity_awareness * 0.3 +
    (subjectInterestMap.career_alignment['sales_growth'] || 0) * 0.2 +
    (strengths.find(s => s.career_relevance.includes('Sales & Growth')) ? 0.2 : 0)
  );
  
  const salesAccessFriction = 'medium'; // Sales is accessible from most colleges
  const salesBlocked = isClusterBlocked('sales_growth', indices);
  const salesAlignment = determineAlignment(salesFit, salesBlocked);
  
  clusters.push({
    cluster_id: 'sales_growth',
    name: 'Sales, Growth & Business Development',
    fit_score: salesFit,
    alignment: salesAlignment,
    blocked: salesBlocked,
    access_friction: salesAccessFriction,
    why_fit: [
      indices.risk_appetite >= 0.6 ? 'Comfortable with risk' : '',
      indices.opportunity_awareness >= 0.6 ? 'High opportunity awareness' : '',
      subjectInterestMap.primary_interests.includes('sales_business_dev') ? 'Interest in sales' : '',
    ].filter(Boolean),
    what_demands: getClusterDemands('sales_growth'),
    what_to_watch: getWhatToWatch('sales_growth', indices, salesAccessFriction),
    evidence: strengths.filter(s => s.career_relevance.includes('Sales & Growth')).map(s => s.name),
    parent_conversation_points: getParentConversationPoints('sales_growth', salesFit, salesAccessFriction),
  });
  
  // Marketing & Brand Roles
  const marketingFit = (
    indices.opportunity_awareness * 0.3 +
    (subjectInterestMap.career_alignment['marketing_brand_roles'] || 0) * 0.4 +
    (strengths.find(s => s.career_relevance.includes('Marketing & Brand')) ? 0.3 : 0)
  );
  
  const marketingAccessFriction = 'medium';
  const marketingBlocked = isClusterBlocked('marketing_brand_roles', indices);
  const marketingAlignment = determineAlignment(marketingFit, marketingBlocked);
  
  clusters.push({
    cluster_id: 'marketing_brand',
    name: 'Marketing & Brand Roles',
    fit_score: marketingFit,
    alignment: marketingAlignment,
    blocked: marketingBlocked,
    access_friction: marketingAccessFriction,
    why_fit: [
      subjectInterestMap.primary_interests.some(i => ['marketing_brand', 'digital_marketing', 'consumer_behavior'].includes(i)) ? 'Strong marketing interests' : '',
      strengths.find(s => s.career_relevance.includes('Marketing & Brand')) ? 'Communication strengths' : '',
    ].filter(Boolean),
    what_demands: getClusterDemands('marketing_brand_roles'),
    what_to_watch: getWhatToWatch('marketing_brand_roles', indices, marketingAccessFriction),
    evidence: strengths.filter(s => s.career_relevance.includes('Marketing & Brand')).map(s => s.name),
    parent_conversation_points: getParentConversationPoints('marketing_brand_roles', marketingFit, marketingAccessFriction),
  });
  
  // Operations & Program Management
  const operationsFit = (
    indices.execution_consistency * 0.4 +
    indices.analytical_operational_fit * 0.3 +
    (subjectInterestMap.career_alignment['operations_program_mgmt'] || 0) * 0.3
  );
  
  const operationsAccessFriction = 'medium';
  const operationsBlocked = isClusterBlocked('operations_program_mgmt', indices);
  const operationsAlignment = determineAlignment(operationsFit, operationsBlocked);
  
  clusters.push({
    cluster_id: 'operations_program_mgmt',
    name: 'Operations & Program Management',
    fit_score: operationsFit,
    alignment: operationsAlignment,
    blocked: operationsBlocked,
    access_friction: operationsAccessFriction,
    why_fit: [
      indices.execution_consistency >= 0.6 ? 'Strong execution consistency' : '',
      subjectInterestMap.primary_interests.includes('operations_supply_chain') ? 'Operations interest' : '',
    ].filter(Boolean),
    what_demands: getClusterDemands('operations_program_mgmt'),
    what_to_watch: getWhatToWatch('operations_program_mgmt', indices, operationsAccessFriction),
    evidence: strengths.filter(s => s.career_relevance.includes('Operations')).map(s => s.name),
    parent_conversation_points: getParentConversationPoints('operations_program_mgmt', operationsFit, operationsAccessFriction),
  });
  
  // Startup / Early-Stage Roles
  const startupFit = (
    indices.risk_appetite * 0.4 +
    indices.motivation_source * 0.3 +
    (subjectInterestMap.career_alignment['startup_early_stage'] || 0) * 0.3
  );
  
  const startupAccessFriction = 'low'; // Startups care less about college
  const startupBlocked = isClusterBlocked('startup_early_stage', indices);
  const startupAlignment = determineAlignment(startupFit, startupBlocked);
  
  clusters.push({
    cluster_id: 'startup_early_stage',
    name: 'Startup / Early-Stage Roles',
    fit_score: startupFit,
    alignment: startupAlignment,
    blocked: startupBlocked,
    access_friction: startupAccessFriction,
    why_fit: [
      indices.risk_appetite >= 0.6 ? 'High risk appetite' : '',
      subjectInterestMap.primary_interests.includes('entrepreneurship') ? 'Entrepreneurship interest' : '',
      strengths.find(s => s.name === 'Self-Initiative') ? 'Self-initiative strength' : '',
    ].filter(Boolean),
    what_demands: getClusterDemands('startup_early_stage'),
    what_to_watch: getWhatToWatch('startup_early_stage', indices, startupAccessFriction),
    evidence: strengths.filter(s => s.career_relevance.includes('Startup Roles')).map(s => s.name),
    parent_conversation_points: getParentConversationPoints('startup_early_stage', startupFit, startupAccessFriction),
  });
  
  // Consulting / Advisory (high filter)
  const consultingFit = (
    indices.analytical_operational_fit * 0.3 +
    indices.confidence_stability * 0.2 +
    (subjectInterestMap.career_alignment['consulting_advisory'] || 0) * 0.3 +
    (strengths.find(s => s.career_relevance.includes('Consulting')) ? 0.2 : 0)
  );
  
  const consultingAccessFriction = collegeType === 'top_tier' ? 'low' : 'high'; // High filter
  const consultingBlocked = isClusterBlocked('consulting_advisory', indices);
  const consultingAlignment = determineAlignment(consultingFit, consultingBlocked);
  
  clusters.push({
    cluster_id: 'consulting_advisory',
    name: 'Consulting / Advisory',
    fit_score: consultingFit,
    alignment: consultingAlignment,
    blocked: consultingBlocked,
    access_friction: consultingAccessFriction,
    why_fit: [
      subjectInterestMap.primary_interests.includes('strategy_consulting') ? 'Strategy interest' : '',
      indices.analytical_operational_fit >= 0.6 ? 'Analytical thinking' : '',
    ].filter(Boolean),
    what_demands: getClusterDemands('consulting_advisory'),
    what_to_watch: getWhatToWatch('consulting_advisory', indices, consultingAccessFriction),
    evidence: strengths.filter(s => s.career_relevance.includes('Consulting')).map(s => s.name),
    parent_conversation_points: getParentConversationPoints('consulting_advisory', consultingFit, consultingAccessFriction),
  });
  
  // Safe Corporate / Admin Track
  const safeCorporateFit = (
    (1 - indices.risk_appetite) * 0.4 +
    indices.execution_consistency * 0.3 +
    indices.constraint_sensitivity * 0.3
  );
  
  const safeCorporateAccessFriction = 'low';
  const safeCorporateBlocked = isClusterBlocked('safe_corporate', indices);
  const safeCorporateAlignment = determineAlignment(safeCorporateFit, safeCorporateBlocked);
  
  clusters.push({
    cluster_id: 'safe_corporate',
    name: 'Safe Corporate / Admin Track',
    fit_score: safeCorporateFit,
    alignment: safeCorporateAlignment,
    blocked: safeCorporateBlocked,
    access_friction: safeCorporateAccessFriction,
    why_fit: [
      indices.risk_appetite < 0.4 ? 'Preference for stability' : '',
      indices.execution_consistency >= 0.6 ? 'Consistent execution' : '',
    ].filter(Boolean),
    what_demands: getClusterDemands('safe_corporate'),
    what_to_watch: getWhatToWatch('safe_corporate', indices, safeCorporateAccessFriction),
    evidence: [],
    parent_conversation_points: getParentConversationPoints('safe_corporate', safeCorporateFit, safeCorporateAccessFriction),
  });
  
  // Sort by fit score and return top 3
  return clusters
    .sort((a, b) => b.fit_score - a.fit_score)
    .slice(0, 3);
}

/**
 * Compute access reality
 */
export function computeAccessReality(
  userResponses: Record<string, string | string[]>,
  collegeEngagement: CollegeEngagementProfile,
  indices: BBAY3Indices
): BBAY3Analytics['access_reality'] {
  const getResponse = (qId: string): string => {
    const resp = userResponses[qId];
    return Array.isArray(resp) ? resp[0] : (resp || '');
  };
  
  // Campus leverage
  const campusLeverageScore = (
    (collegeEngagement.club_participation === 'active' ? 0.3 : 0) +
    (collegeEngagement.event_participation === 'regularly' ? 0.3 : 0) +
    (collegeEngagement.help_seeking === 'regularly' ? 0.2 : 0) +
    (indices.opportunity_awareness * 0.2)
  );
  
  let campusLeverage: 'high' | 'moderate' | 'low';
  if (campusLeverageScore >= 0.6) campusLeverage = 'high';
  else if (campusLeverageScore >= 0.4) campusLeverage = 'moderate';
  else campusLeverage = 'low';
  
  // Network density
  const q23Response = getResponse('BBA_Y3_Q23');
  const networkScore = (
    (collegeEngagement.social_network === 'wide' ? 0.4 : 0) +
    (collegeEngagement.help_seeking === 'regularly' ? 0.3 : 0) +
    (q23Response && q23Response.includes('_A') ? 0.3 : 0)
  );
  
  let networkDensity: 'high' | 'moderate' | 'low';
  if (networkScore >= 0.6) networkDensity = 'high';
  else if (networkScore >= 0.4) networkDensity = 'moderate';
  else networkDensity = 'low';
  
  // Recruiter exposure (from Q24)
  const recruiterResponse = getResponse('BBA_Y3_Q24');
  let recruiterExposure: 'strong' | 'moderate' | 'weak' | 'none';
  if (recruiterResponse && recruiterResponse.includes('_A')) recruiterExposure = 'strong';
  else if (recruiterResponse && recruiterResponse.includes('_B')) recruiterExposure = 'moderate';
  else if (recruiterResponse && recruiterResponse.includes('_C')) recruiterExposure = 'weak';
  else recruiterExposure = 'none';
  
  // Self-initiative dependency
  const q25Response = getResponse('BBA_Y3_Q25');
  const q26Response = getResponse('BBA_Y3_Q26');
  const initiativeScore = (
    (q25Response && q25Response.includes('_A') ? 0.4 : 0) +
    (q26Response && q26Response.includes('_A') ? 0.3 : 0) +
    (indices.execution_consistency * 0.3)
  );
  
  let selfInitiativeDependency: 'high' | 'moderate' | 'low';
  if (initiativeScore >= 0.6) selfInitiativeDependency = 'high';
  else if (initiativeScore >= 0.4) selfInitiativeDependency = 'moderate';
  else selfInitiativeDependency = 'low';
  
  return {
    campus_leverage: campusLeverage,
    network_density: networkDensity,
    recruiter_exposure: recruiterExposure,
    self_initiative_dependency: selfInitiativeDependency,
  };
}

/**
 * Compute MBA dependence risk
 */
export function computeMBADependenceRisk(
  userResponses: Record<string, string | string[]>,
  indices: BBAY3Indices
): BBAY3Analytics['mba_dependence_risk'] {
  const getResponse = (qId: string): string => {
    const resp = userResponses[qId];
    return Array.isArray(resp) ? resp[0] : (resp || '');
  };
  
  let riskScore = 0;
  const reasons: string[] = [];
  
  // Q28: MBA feels like safety net or escape
  const q28 = getResponse('BBA_Y3_Q28');
  if (q28 && q28.includes('_C')) {
    riskScore += 30;
    reasons.push('MBA seen as safety net');
  }
  if (q28 && q28.includes('_D')) {
    riskScore += 40;
    reasons.push('MBA seen as escape');
  }
  
  // Q29: Without MBA feels limited or stuck
  const q29 = getResponse('BBA_Y3_Q29');
  if (q29 && q29.includes('_C')) {
    riskScore += 20;
    reasons.push('Feels limited without MBA');
  }
  if (q29 && q29.includes('_D')) {
    riskScore += 30;
    reasons.push('Feels stuck without MBA');
  }
  
  // Q30: MBA for brand/access or delay
  const q30 = getResponse('BBA_Y3_Q30');
  if (q30 && q30.includes('_B')) {
    riskScore += 15;
    reasons.push('MBA mainly for brand/access');
  }
  if (q30 && q30.includes('_C')) {
    riskScore += 25;
    reasons.push('MBA to delay decisions');
  }
  if (q30 && q30.includes('_D')) {
    riskScore += 20;
    reasons.push('MBA due to external pressure');
  }
  
  // Low confidence increases risk
  if (indices.confidence_stability < 0.4) {
    riskScore += 10;
  }
  
  // Low directional clarity increases risk
  if (indices.directional_clarity < 0.4) {
    riskScore += 10;
  }
  
  riskScore = Math.min(100, riskScore);
  
  let band: 'low' | 'moderate' | 'high';
  if (riskScore < 40) band = 'low';
  else if (riskScore < 70) band = 'moderate';
  else band = 'high';
  
  return {
    score: riskScore,
    band,
    reason: reasons.length > 0 ? reasons[0] : 'Low risk - MBA is strategic choice',
  };
}

/**
 * Compute city leverage
 */
export function computeCityLeverage(
  indices: BBAY3Indices,
  constraintSensitivity: number
): BBAY3Analytics['city_leverage'] {
  const mobilityResponse = ''; // Would come from Q36
  
  let potential: 'high' | 'moderate' | 'low';
  const recommendedCities: string[] = [];
  
  if (indices.risk_appetite >= 0.6 && constraintSensitivity < 0.5) {
    potential = 'high';
    recommendedCities.push('Mumbai', 'Bangalore', 'Delhi NCR');
  } else if (indices.risk_appetite >= 0.4) {
    potential = 'moderate';
    recommendedCities.push('Pune', 'Hyderabad', 'Chennai');
  } else {
    potential = 'low';
    recommendedCities.push('Local opportunities', 'Remote work');
  }
  
  return {
    potential,
    recommended_cities: recommendedCities,
    reasoning: potential === 'high' 
      ? 'High mobility and risk appetite enable access to major business hubs'
      : potential === 'moderate'
      ? 'Moderate mobility allows for tier-2 city opportunities'
      : 'Geographic constraints suggest focusing on local or remote opportunities',
  };
}

/**
 * Compute primary risk
 */
export function computePrimaryRisk(
  indices: BBAY3Indices,
  mbaDependence: BBAY3Analytics['mba_dependence_risk'],
  accessReality: BBAY3Analytics['access_reality']
): BBAY3Analytics['primary_risk'] {
  // Priority order
  if (mbaDependence.band === 'high') {
    return {
      risk_type: 'MBA Dependence',
      description: 'Over-reliance on MBA as solution may delay clarity and increase pressure',
      severity: 'high',
    };
  }
  
  if (accessReality.recruiter_exposure === 'none' && accessReality.self_initiative_dependency === 'low') {
    return {
      risk_type: 'Access Gap',
      description: 'Low recruiter exposure combined with low self-initiative creates access barriers',
      severity: 'high',
    };
  }
  
  if (indices.directional_clarity < 0.4 && indices.confidence_stability < 0.4) {
    return {
      risk_type: 'Clarity & Confidence Gap',
      description: 'Low clarity and confidence may lead to delayed decisions and missed opportunities',
      severity: 'moderate',
    };
  }
  
  if (indices.execution_consistency < 0.4) {
    return {
      risk_type: 'Execution Gap',
      description: 'Low execution consistency may limit progress despite good intentions',
      severity: 'moderate',
    };
  }
  
  return {
    risk_type: 'Low Risk Profile',
    description: 'Overall risk profile is manageable with continued focus',
    severity: 'low',
  };
}

/**
 * Compute personalized recommendations
 */
export function computePersonalizedRecommendations(
  indices: BBAY3Indices,
  strengths: Strength[],
  careerClusters: CareerCluster[],
  subjectInterests: SubjectInterest[],
  extracurricularActivities: ExtracurricularActivity[],
  accessReality: BBAY3Analytics['access_reality']
): BBAY3Analytics['personalized_recommendations'] {
  const recommendations: BBAY3Analytics['personalized_recommendations'] = [];
  
  // Top career cluster recommendation
  if (careerClusters.length > 0) {
    const topCluster = careerClusters[0];
    recommendations.push({
      recommendation: `Focus on ${topCluster.name}`,
      priority: 'high',
      evidence: [
        `Fit score: ${Math.round(topCluster.fit_score * 100)}%`,
        ...topCluster.why_fit,
        ...topCluster.evidence,
      ],
      action_items: [
        `Research roles in ${topCluster.name}`,
        `Build skills relevant to ${topCluster.name}`,
        accessReality.self_initiative_dependency === 'high' ? 'Focus on self-initiative to overcome access barriers' : '',
      ].filter(Boolean),
    });
  }
  
  // Strengths-based recommendation
  if (strengths.length > 0) {
    const topStrength = strengths[0];
    recommendations.push({
      recommendation: `Leverage your strength in ${topStrength.name}`,
      priority: 'high',
      evidence: topStrength.evidence,
      action_items: [
        `Highlight ${topStrength.name} in applications`,
        `Seek roles that value ${topStrength.name}`,
        `Continue building ${topStrength.name} through practice`,
      ],
    });
  }
  
  // Access reality recommendation
  if (accessReality.recruiter_exposure === 'none' || accessReality.recruiter_exposure === 'weak') {
    recommendations.push({
      recommendation: 'Build self-initiated access channels',
      priority: 'high',
      evidence: [
        'Low recruiter exposure in college',
        'Self-initiative dependency is high',
      ],
      action_items: [
        'Network directly with professionals',
        'Apply through online platforms',
        'Build portfolio and showcase work',
        'Attend industry events and meetups',
      ],
    });
  }
  
  // Subject interest recommendation
  if (subjectInterests.length > 0) {
    recommendations.push({
      recommendation: 'Deepen expertise in your interest areas',
      priority: 'medium',
      evidence: [
        `Strong interests in: ${subjectInterests.slice(0, 3).join(', ')}`,
      ],
      action_items: [
        'Take advanced courses in interest areas',
        'Build projects demonstrating expertise',
        'Connect with professionals in these fields',
      ],
    });
  }
  
  // Extracurricular recommendation
  if (extracurricularActivities.length === 0 || extracurricularActivities.includes('none')) {
    recommendations.push({
      recommendation: 'Build extracurricular experience',
      priority: 'medium',
      evidence: [
        'Limited extracurricular activities',
      ],
      action_items: [
        'Join relevant clubs or societies',
        'Participate in competitions or events',
        'Take on leadership roles',
        'Start personal projects',
      ],
    });
  }
  
  return recommendations.slice(0, 5); // Top 5 recommendations
}

/**
 * Main analytics computation function
 */
export function computeBBAY3Analytics(
  signals: BBAY3Signals,
  userResponses: Record<string, string | string[]>,
  collegeType?: string
): BBAY3Analytics {
  // Compute indices
  const indices = computeBBAY3Indices(signals);
  
  // Extract subject interests and extracurricular activities
  const subjectInterests = extractSubjectInterests(userResponses['BBA_Y3_Q45']);
  const extracurricularActivities = extractExtracurricularActivities(userResponses['BBA_Y3_Q46']);
  
  // Compute derived analytics
  const subjectInterestMap = computeSubjectInterestMap(subjectInterests, indices);
  const collegeEngagement = computeCollegeEngagementProfile(userResponses);
  const strengths = computeStrengths(indices, subjectInterests, extracurricularActivities, collegeEngagement);
  const careerClusters = computeCareerClusters(indices, subjectInterestMap, strengths, collegeType);
  const accessReality = computeAccessReality(userResponses, collegeEngagement, indices);
  const mbaDependence = computeMBADependenceRisk(userResponses, indices);
  const cityLeverage = computeCityLeverage(indices, indices.constraint_sensitivity);
  const primaryRisk = computePrimaryRisk(indices, mbaDependence, accessReality);
  const personalizedRecommendations = computePersonalizedRecommendations(
    indices,
    strengths,
    careerClusters,
    subjectInterests,
    extracurricularActivities,
    accessReality
  );
  
  return {
    indices,
    subject_interests: subjectInterests,
    extracurricular_activities: extracurricularActivities,
    college_engagement: collegeEngagement,
    subject_interest_map: subjectInterestMap,
    strengths,
    career_clusters: careerClusters,
    access_reality: accessReality,
    mba_dependence_risk: mbaDependence,
    city_leverage: cityLeverage,
    primary_risk: primaryRisk,
    personalized_recommendations: personalizedRecommendations,
  };
}

