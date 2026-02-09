/**
 * JOURNALISM & MASS COMMUNICATION YEAR-3 ANALYTICS ENGINE
 * 
 * Computes Year-3 positioning & career analytics for JMC students.
 * Focus: Media work style, creative sustainability, resilience, portfolio readiness,
 * access reality, location leverage, and technology readiness.
 * All logic is deterministic - no AI, no inference, no interpretation.
 */

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface JMCY3Signals {
  // Master Signal Groups (S1-S8)
  field_vs_desk: number;
  communication_mode_strength: number;
  creative_output_sustainability: number;
  psychological_resilience: number;
  structure_self_direction: number;
  values_ethics: number;
  financial_risk_urgency: number;
  niche_subject_alignment: number;
}

export interface JMCY3Indices {
  field_desk_orientation: number;
  communication_strength: number;
  creative_sustainability: number;
  resilience: number;
  structure_need: number;
  values_alignment: number;
  financial_urgency: number;
  niche_alignment: number;
}

export type NicheInterest =
  | 'politics_policy'
  | 'society_development'
  | 'culture_arts'
  | 'sports'
  | 'entertainment'
  | 'business_economy'
  | 'technology'
  | 'environment'
  | 'none';

export type PortfolioWorkType =
  | 'blog'
  | 'college'
  | 'internship'
  | 'freelance'
  | 'social'
  | 'none';

export type PortfolioPriority =
  | 'writing'
  | 'video'
  | 'audio'
  | 'design'
  | 'photography'
  | 'research'
  | 'social';

export type IndustryConnection =
  | 'family'
  | 'internship'
  | 'college'
  | 'events'
  | 'online'
  | 'none';

export type PreferredCity =
  | 'mumbai'
  | 'delhi'
  | 'bangalore'
  | 'hyderabad'
  | 'chennai'
  | 'kolkata'
  | 'pune'
  | 'ahmedabad'
  | 'regional'
  | 'remote';

export type DigitalTool =
  | 'video_editing'
  | 'audio_editing'
  | 'graphic_design'
  | 'cms'
  | 'social_media'
  | 'seo'
  | 'basic'
  | 'none';

export type TechPriority =
  | 'video'
  | 'audio'
  | 'digital_marketing'
  | 'data_analytics'
  | 'web_development'
  | 'ai_tools'
  | 'social_media';

export interface PortfolioReadiness {
  score: number; // 0-100
  band: 'ready' | 'building' | 'needs_focus';
  evidence: PortfolioWorkType[];
  gaps: string[];
  priority_actions: PortfolioPriority[];
}

export interface AccessReality {
  network_density: 'high' | 'moderate' | 'low';
  campus_leverage: 'strong' | 'moderate' | 'weak' | 'none';
  self_initiative_dependency: 'high' | 'moderate' | 'low';
  industry_exposure: 'regular' | 'occasional' | 'rare' | 'none';
  mentor_access: 'available' | 'limited' | 'none';
}

export interface LocationLeverage {
  metro_necessity: 'critical' | 'helpful' | 'optional';
  flexibility_level: 'high' | 'moderate' | 'low';
  recommended_cities: PreferredCity[];
  reasoning: string;
  constraint_impact: 'high' | 'moderate' | 'low';
}

export interface TechnologyReadiness {
  comfort_level: 'high' | 'moderate' | 'low';
  digital_tools_familiarity: 'strong' | 'moderate' | 'basic';
  learning_curve_estimate: 'quick' | 'moderate' | 'steep';
  recommended_focus: TechPriority[];
}

export interface CareerCluster {
  cluster_id: string;
  name: string;
  fit_score: number;
  access_friction: 'low' | 'medium' | 'high';
  why_fit: string[];
  evidence: string[];
}

export interface JMCY3Analytics {
  // Primary User-Facing Analytics (5 Cards)
  work_style: string; // Derived from S1 + S2
  creative_rhythm: string; // Derived from S3
  pressure_tolerance: string; // Derived from S4
  structure_needs: string; // Derived from S5
  financial_reality: string; // Derived from S7
  
  // Niche Interests
  top_niches: NicheInterest[];
  
  // Enhanced Analytics (4 New)
  portfolio_readiness: PortfolioReadiness;
  access_reality: AccessReality;
  location_leverage: LocationLeverage;
  technology_readiness: TechnologyReadiness;
  
  // Career Clusters
  career_clusters: CareerCluster[];
  
  // Parent Conversation Points (Year 3 - decision support, transition readiness)
  parent_conversation_points: string[];
  
  // Internal signals (for stimulation selection)
  signals: JMCY3Signals;
  indices: JMCY3Indices;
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
 */
export function computeJMCY3Indices(signals: JMCY3Signals): JMCY3Indices {
  return {
    field_desk_orientation: normalizeSignal(signals.field_vs_desk),
    communication_strength: normalizeSignal(signals.communication_mode_strength),
    creative_sustainability: normalizeSignal(signals.creative_output_sustainability),
    resilience: normalizeSignal(signals.psychological_resilience),
    structure_need: normalizeSignal(signals.structure_self_direction),
    values_alignment: normalizeSignal(signals.values_ethics),
    financial_urgency: normalizeSignal(signals.financial_risk_urgency),
    niche_alignment: normalizeSignal(signals.niche_subject_alignment),
  };
}

/**
 * Extract niche interests from multi-select response (Q35)
 */
export function extractNicheInterests(response: string | string[]): NicheInterest[] {
  if (!response) return [];
  
  const responses = Array.isArray(response) ? response : [response];
  const interests: NicheInterest[] = [];
  
  const interestMap: Record<string, NicheInterest> = {
    'JMC_Y3_Q35_POLITICS': 'politics_policy',
    'JMC_Y3_Q35_SOCIETY': 'society_development',
    'JMC_Y3_Q35_CULTURE': 'culture_arts',
    'JMC_Y3_Q35_SPORTS': 'sports',
    'JMC_Y3_Q35_ENTERTAINMENT': 'entertainment',
    'JMC_Y3_Q35_BUSINESS': 'business_economy',
    'JMC_Y3_Q35_TECHNOLOGY': 'technology',
    'JMC_Y3_Q35_ENVIRONMENT': 'environment',
  };
  
  responses.forEach((r) => {
    const interest = interestMap[r];
    if (interest) {
      interests.push(interest);
    }
  });
  
  return interests.length > 0 ? interests : [];
}

/**
 * Compute Portfolio Readiness
 */
export function computePortfolioReadiness(
  q41Response: string | string[], // Published work
  q42Response: string, // Building activity
  q43Response: string, // Portfolio gaps
  q44Response: string | string[] // Priority areas
): PortfolioReadiness {
  // Extract published work types
  const publishedWork: PortfolioWorkType[] = [];
  const q41Array = Array.isArray(q41Response) ? q41Response : [q41Response];
  
  const workTypeMap: Record<string, PortfolioWorkType> = {
    'JMC_Y3_Q41_BLOG': 'blog',
    'JMC_Y3_Q41_COLLEGE': 'college',
    'JMC_Y3_Q41_INTERNSHIP': 'internship',
    'JMC_Y3_Q41_FREELANCE': 'freelance',
    'JMC_Y3_Q41_SOCIAL': 'social',
    'JMC_Y3_Q41_NONE': 'none',
  };
  
  q41Array.forEach((r) => {
    const workType = workTypeMap[r];
    if (workType && workType !== 'none') {
      publishedWork.push(workType);
    }
  });
  
  // Extract priority areas
  const priorities: PortfolioPriority[] = [];
  const q44Array = Array.isArray(q44Response) ? q44Response : [q44Response];
  
  const priorityMap: Record<string, PortfolioPriority> = {
    'JMC_Y3_Q44_WRITING': 'writing',
    'JMC_Y3_Q44_VIDEO': 'video',
    'JMC_Y3_Q44_AUDIO': 'audio',
    'JMC_Y3_Q44_DESIGN': 'design',
    'JMC_Y3_Q44_PHOTOGRAPHY': 'photography',
    'JMC_Y3_Q44_RESEARCH': 'research',
    'JMC_Y3_Q44_SOCIAL': 'social',
  };
  
  q44Array.forEach((r) => {
    const priority = priorityMap[r];
    if (priority) {
      priorities.push(priority);
    }
  });
  
  // Determine gaps
  const gaps: string[] = [];
  if (q43Response === 'JMC_Y3_Q43_A') gaps.push('Published work samples');
  else if (q43Response === 'JMC_Y3_Q43_B') gaps.push('Diversity of formats');
  else if (q43Response === 'JMC_Y3_Q43_C') gaps.push('Niche specialization');
  else if (q43Response === 'JMC_Y3_Q43_D') gaps.push('Professional presentation');
  
  // Calculate score
  let score = 0;
  
  // Published work (40 points)
  if (publishedWork.length >= 2) score += 40;
  else if (publishedWork.length === 1) score += 25;
  else if (publishedWork.length === 0) score += 10;
  
  // Building activity (30 points)
  if (q42Response === 'JMC_Y3_Q42_A') score += 30;
  else if (q42Response === 'JMC_Y3_Q42_B') score += 20;
  else if (q42Response === 'JMC_Y3_Q42_C') score += 10;
  else score += 5;
  
  // Gap awareness (15 points)
  if (q43Response !== 'JMC_Y3_Q43_E') score += 15;
  else score += 5;
  
  // Priority clarity (15 points)
  if (priorities.length >= 2) score += 15;
  else if (priorities.length === 1) score += 10;
  else score += 5;
  
  // Determine band
  let band: 'ready' | 'building' | 'needs_focus';
  if (score >= 70) band = 'ready';
  else if (score >= 40) band = 'building';
  else band = 'needs_focus';
  
  return {
    score,
    band,
    evidence: publishedWork,
    gaps,
    priority_actions: priorities,
  };
}

/**
 * Compute Access Reality
 */
export function computeAccessReality(
  q45Response: string | string[], // Industry connections
  q46Response: string, // Campus leverage
  q47Response: string, // Networking activity
  q48Response: string // Mentor access
): AccessReality {
  // Extract connections
  const connections: IndustryConnection[] = [];
  const q45Array = Array.isArray(q45Response) ? q45Response : [q45Response];
  
  const connectionMap: Record<string, IndustryConnection> = {
    'JMC_Y3_Q45_FAMILY': 'family',
    'JMC_Y3_Q45_INTERNSHIP': 'internship',
    'JMC_Y3_Q45_COLLEGE': 'college',
    'JMC_Y3_Q45_EVENTS': 'events',
    'JMC_Y3_Q45_ONLINE': 'online',
    'JMC_Y3_Q45_NONE': 'none',
  };
  
  q45Array.forEach((r) => {
    const conn = connectionMap[r];
    if (conn && conn !== 'none') {
      connections.push(conn);
    }
  });
  
  // Network density
  let networkDensity: 'high' | 'moderate' | 'low';
  if (connections.length >= 2) networkDensity = 'high';
  else if (connections.length === 1) networkDensity = 'moderate';
  else networkDensity = 'low';
  
  // Campus leverage
  let campusLeverage: 'strong' | 'moderate' | 'weak' | 'none';
  if (q46Response === 'JMC_Y3_Q46_A') campusLeverage = 'strong';
  else if (q46Response === 'JMC_Y3_Q46_B') campusLeverage = 'moderate';
  else if (q46Response === 'JMC_Y3_Q46_C') campusLeverage = 'weak';
  else campusLeverage = 'none';
  
  // Self-initiative dependency
  let selfInitiative: 'high' | 'moderate' | 'low';
  if (q47Response === 'JMC_Y3_Q47_A') selfInitiative = 'high';
  else if (q47Response === 'JMC_Y3_Q47_B') selfInitiative = 'moderate';
  else if (q47Response === 'JMC_Y3_Q47_C') selfInitiative = 'low';
  else selfInitiative = 'low';
  
  // Industry exposure (inferred from networking)
  let industryExposure: 'regular' | 'occasional' | 'rare' | 'none';
  if (q47Response === 'JMC_Y3_Q47_A') industryExposure = 'regular';
  else if (q47Response === 'JMC_Y3_Q47_B') industryExposure = 'occasional';
  else if (q47Response === 'JMC_Y3_Q47_C') industryExposure = 'rare';
  else industryExposure = 'none';
  
  // Mentor access
  let mentorAccess: 'available' | 'limited' | 'none';
  if (q48Response === 'JMC_Y3_Q48_A') mentorAccess = 'available';
  else if (q48Response === 'JMC_Y3_Q48_B') mentorAccess = 'available';
  else if (q48Response === 'JMC_Y3_Q48_C') mentorAccess = 'limited';
  else mentorAccess = 'none';
  
  return {
    network_density: networkDensity,
    campus_leverage: campusLeverage,
    self_initiative_dependency: selfInitiative,
    industry_exposure: industryExposure,
    mentor_access: mentorAccess,
  };
}

/**
 * Compute Location Leverage
 */
export function computeLocationLeverage(
  q49Response: string | string[], // Location constraints
  q50Response: string, // Metro necessity
  q51Response: string | string[], // Preferred cities
  q52Response: string // Constraint impact
): LocationLeverage {
  // Extract constraints
  const constraints = Array.isArray(q49Response) ? q49Response : [q49Response];
  const hasConstraints = !constraints.includes('JMC_Y3_Q49_NONE') && !constraints.includes('JMC_Y3_Q49_FLEXIBLE');
  
  // Flexibility level
  let flexibilityLevel: 'high' | 'moderate' | 'low';
  if (constraints.includes('JMC_Y3_Q49_FLEXIBLE')) flexibilityLevel = 'high';
  else if (constraints.includes('JMC_Y3_Q49_NONE')) flexibilityLevel = 'high';
  else if (constraints.length >= 2) flexibilityLevel = 'low';
  else flexibilityLevel = 'moderate';
  
  // Metro necessity
  let metroNecessity: 'critical' | 'helpful' | 'optional';
  if (q50Response === 'JMC_Y3_Q50_A') metroNecessity = 'critical';
  else if (q50Response === 'JMC_Y3_Q50_B') metroNecessity = 'helpful';
  else if (q50Response === 'JMC_Y3_Q50_C') metroNecessity = 'optional';
  else metroNecessity = 'optional';
  
  // Extract preferred cities
  const cities: PreferredCity[] = [];
  const q51Array = Array.isArray(q51Response) ? q51Response : [q51Response];
  
  const cityMap: Record<string, PreferredCity> = {
    'JMC_Y3_Q51_MUMBAI': 'mumbai',
    'JMC_Y3_Q51_DELHI': 'delhi',
    'JMC_Y3_Q51_BANGALORE': 'bangalore',
    'JMC_Y3_Q51_HYDERABAD': 'hyderabad',
    'JMC_Y3_Q51_CHENNAI': 'chennai',
    'JMC_Y3_Q51_KOLKATA': 'kolkata',
    'JMC_Y3_Q51_PUNE': 'pune',
    'JMC_Y3_Q51_AHMEDABAD': 'ahmedabad',
    'JMC_Y3_Q51_REGIONAL': 'regional',
    'JMC_Y3_Q51_REMOTE': 'remote',
  };
  
  q51Array.forEach((r) => {
    const city = cityMap[r];
    if (city) {
      cities.push(city);
    }
  });
  
  // Constraint impact
  let constraintImpact: 'high' | 'moderate' | 'low';
  if (q52Response === 'JMC_Y3_Q52_A') constraintImpact = 'high';
  else if (q52Response === 'JMC_Y3_Q52_B') constraintImpact = 'moderate';
  else constraintImpact = 'low';
  
  // Generate reasoning
  let reasoning = '';
  if (metroNecessity === 'critical' && flexibilityLevel === 'low') {
    reasoning = 'Metro cities are critical for your career path, but location constraints may limit opportunities. Consider remote-first paths or building strong portfolio before moving.';
  } else if (metroNecessity === 'critical' && flexibilityLevel === 'high') {
    reasoning = 'Metro cities offer the best opportunities for your interests. Your flexibility allows you to leverage major media hubs.';
  } else if (metroNecessity === 'optional') {
    reasoning = 'Media opportunities exist beyond metros. Your flexibility allows you to explore regional or remote-first paths.';
  } else {
    reasoning = 'Metro cities are helpful but not essential. Consider a mix of metro and regional opportunities.';
  }
  
  return {
    metro_necessity: metroNecessity,
    flexibility_level: flexibilityLevel,
    recommended_cities: cities.length > 0 ? cities : ['mumbai', 'delhi', 'bangalore'],
    reasoning,
    constraint_impact: constraintImpact,
  };
}

/**
 * Compute Technology Readiness
 */
export function computeTechnologyReadiness(
  q53Response: string | string[], // Digital tools
  q54Response: string, // Learning comfort
  q55Response: string | string[] // Tech priorities
): TechnologyReadiness {
  // Extract tools
  const tools: DigitalTool[] = [];
  const q53Array = Array.isArray(q53Response) ? q53Response : [q53Response];
  
  const toolMap: Record<string, DigitalTool> = {
    'JMC_Y3_Q53_VIDEO_EDITING': 'video_editing',
    'JMC_Y3_Q53_AUDIO_EDITING': 'audio_editing',
    'JMC_Y3_Q53_GRAPHIC_DESIGN': 'graphic_design',
    'JMC_Y3_Q53_CMS': 'cms',
    'JMC_Y3_Q53_SOCIAL_MEDIA': 'social_media',
    'JMC_Y3_Q53_SEO': 'seo',
    'JMC_Y3_Q53_BASIC': 'basic',
    'JMC_Y3_Q53_NONE': 'none',
  };
  
  q53Array.forEach((r) => {
    const tool = toolMap[r];
    if (tool && tool !== 'none' && tool !== 'basic') {
      tools.push(tool);
    }
  });
  
  // Digital tools familiarity
  let familiarity: 'strong' | 'moderate' | 'basic';
  if (tools.length >= 3) familiarity = 'strong';
  else if (tools.length >= 1) familiarity = 'moderate';
  else familiarity = 'basic';
  
  // Comfort level
  let comfortLevel: 'high' | 'moderate' | 'low';
  if (q54Response === 'JMC_Y3_Q54_A') comfortLevel = 'high';
  else if (q54Response === 'JMC_Y3_Q54_B') comfortLevel = 'moderate';
  else if (q54Response === 'JMC_Y3_Q54_C') comfortLevel = 'low';
  else comfortLevel = 'low';
  
  // Learning curve estimate
  let learningCurve: 'quick' | 'moderate' | 'steep';
  if (comfortLevel === 'high' && familiarity === 'strong') learningCurve = 'quick';
  else if (comfortLevel === 'high' || familiarity === 'strong') learningCurve = 'moderate';
  else learningCurve = 'steep';
  
  // Extract tech priorities
  const priorities: TechPriority[] = [];
  const q55Array = Array.isArray(q55Response) ? q55Response : [q55Response];
  
  const priorityMap: Record<string, TechPriority> = {
    'JMC_Y3_Q55_VIDEO': 'video',
    'JMC_Y3_Q55_AUDIO': 'audio',
    'JMC_Y3_Q55_DIGITAL_MARKETING': 'digital_marketing',
    'JMC_Y3_Q55_DATA_ANALYTICS': 'data_analytics',
    'JMC_Y3_Q55_WEB_DEVELOPMENT': 'web_development',
    'JMC_Y3_Q55_AI_TOOLS': 'ai_tools',
    'JMC_Y3_Q55_SOCIAL_MEDIA': 'social_media',
  };
  
  q55Array.forEach((r) => {
    const priority = priorityMap[r];
    if (priority) {
      priorities.push(priority);
    }
  });
  
  return {
    comfort_level: comfortLevel,
    digital_tools_familiarity: familiarity,
    learning_curve_estimate: learningCurve,
    recommended_focus: priorities.length > 0 ? priorities : ['social_media', 'video'],
  };
}

/**
 * Generate descriptive work style from signals
 */
function generateWorkStyle(signals: JMCY3Signals, indices: JMCY3Indices): string {
  const fieldScore = indices.field_desk_orientation;
  const commScore = indices.communication_strength;
  
  if (fieldScore > 0.6 && commScore > 0.5) {
    return 'You engage better through on-ground interaction and field reporting than desk-only roles.';
  } else if (fieldScore < 0.4 && commScore > 0.5) {
    return 'You prefer desk-based, reflective media work with time for research and editing.';
  } else if (commScore > 0.6) {
    return 'Your communication strength lies in structured expression and long-form work.';
  } else {
    return 'You work best with a balance of field exposure and structured desk work.';
  }
}

/**
 * Generate descriptive creative rhythm from signals
 */
function generateCreativeRhythm(signals: JMCY3Signals, indices: JMCY3Indices): string {
  const creativeScore = indices.creative_sustainability;
  
  if (creativeScore > 0.7) {
    return 'You sustain creative output well over time and enjoy consistent content creation.';
  } else if (creativeScore > 0.4) {
    return 'Creative work affects you emotionally if unmanaged, but you recover with purpose.';
  } else {
    return 'Creative output requires more structure and external motivation to maintain consistency.';
  }
}

/**
 * Generate descriptive pressure tolerance from signals
 */
function generatePressureTolerance(signals: JMCY3Signals, indices: JMCY3Indices): string {
  const resilienceScore = indices.resilience;
  
  if (resilienceScore > 0.7) {
    return 'You recover steadily from rejection and feedback, maintaining confidence through challenges.';
  } else if (resilienceScore > 0.4) {
    return 'Public response and criticism affect you initially, but you adapt with support.';
  } else {
    return 'Public response strongly affects your confidence. Consider paths with clearer feedback loops.';
  }
}

/**
 * Generate descriptive structure needs from signals
 */
function generateStructureNeeds(signals: JMCY3Signals, indices: JMCY3Indices): string {
  const structureScore = indices.structure_need;
  
  if (structureScore > 0.6) {
    return 'You function best with defined timelines and clear expectations.';
  } else if (structureScore < 0.4) {
    return 'You adapt well without constant supervision and prefer self-directed work.';
  } else {
    return 'You work well with moderate structure and occasional guidance.';
  }
}

/**
 * Generate descriptive financial reality from signals
 */
function generateFinancialReality(signals: JMCY3Signals, indices: JMCY3Indices): string {
  const financialScore = indices.financial_urgency;
  
  if (financialScore > 0.7) {
    return 'Short-term financial certainty matters right now. Consider paths with clearer income stability.';
  } else if (financialScore > 0.4) {
    return 'You have moderate time to stabilize income, allowing some exploration.';
  } else {
    return 'You have flexibility to invest time in building portfolio and skills before income becomes urgent.';
  }
}

/**
 * Compute career cluster fit scores
 */
export function computeCareerClusterFit(
  indices: JMCY3Indices,
  portfolio: PortfolioReadiness,
  access: AccessReality,
  location: LocationLeverage,
  tech: TechnologyReadiness,
  niches: NicheInterest[]
): CareerCluster[] {
  const clusters: CareerCluster[] = [];
  
  // Core Journalism & News
  let journalismScore = 
    indices.field_desk_orientation * 0.3 +
    indices.resilience * 0.3 +
    indices.values_alignment * 0.2 +
    (1 - indices.financial_urgency) * 0.2;
  
  clusters.push({
    cluster_id: 'core_journalism_news',
    name: 'Core Journalism & News',
    fit_score: journalismScore,
    access_friction: access.campus_leverage === 'strong' ? 'low' : access.self_initiative_dependency === 'high' ? 'medium' : 'high',
    why_fit: [],
    evidence: [],
  });
  
  // Content, Media & Digital Creation
  let contentScore =
    indices.communication_strength * 0.3 +
    indices.creative_sustainability * 0.3 +
    (tech.comfort_level === 'high' ? 0.2 : 0.1) +
    indices.financial_urgency * 0.2;
  
  clusters.push({
    cluster_id: 'content_media_digital',
    name: 'Content, Media & Digital Creation',
    fit_score: contentScore,
    access_friction: tech.comfort_level === 'high' ? 'low' : 'medium',
    why_fit: [],
    evidence: [],
  });
  
  // PR, Corporate Communication & Strategy
  let prScore =
    indices.communication_strength * 0.3 +
    indices.financial_urgency * 0.3 +
    indices.structure_need * 0.2 +
    (1 - indices.values_alignment) * 0.2;
  
  clusters.push({
    cluster_id: 'pr_corporate_strategy',
    name: 'PR, Corporate Communication & Strategy',
    fit_score: prScore,
    access_friction: location.metro_necessity === 'critical' ? 'medium' : 'low',
    why_fit: [],
    evidence: [],
  });
  
  // Policy, NGO & Development Communication
  let policyScore =
    indices.values_alignment * 0.4 +
    indices.structure_need * 0.3 +
    indices.niche_alignment * 0.3;
  
  clusters.push({
    cluster_id: 'policy_ngo_development',
    name: 'Policy, NGO & Development Communication',
    fit_score: policyScore,
    access_friction: 'medium',
    why_fit: [],
    evidence: [],
  });
  
  // Academic & Specialization Paths
  let academicScore =
    indices.structure_need * 0.4 +
    indices.values_alignment * 0.3 +
    (1 - indices.financial_urgency) * 0.3;
  
  clusters.push({
    cluster_id: 'academic_specialization',
    name: 'Academic & Specialization Paths',
    fit_score: academicScore,
    access_friction: 'low',
    why_fit: [],
    evidence: [],
  });
  
  // Transition & Hybrid Paths
  let transitionScore =
    indices.structure_need * 0.3 +
    indices.financial_urgency * 0.3 +
    (1 - indices.values_alignment) * 0.2 +
    indices.resilience * 0.2;
  
  clusters.push({
    cluster_id: 'transition_hybrid',
    name: 'Transition & Hybrid Paths',
    fit_score: transitionScore,
    access_friction: 'medium',
    why_fit: [],
    evidence: [],
  });
  
  // Sort by score
  clusters.sort((a, b) => b.fit_score - a.fit_score);
  
  return clusters;
}

/**
 * Main analytics computation function
 */
/**
 * Generate parent conversation points for Year 3 JMC students
 * Focus: Decision support, career readiness, transition preparation, realistic expectations
 */
export function generateJMCY3ParentConversationPoints(
  indices: JMCY3Indices,
  portfolioReadiness: PortfolioReadiness,
  accessReality: AccessReality,
  careerClusters: CareerCluster[]
): string[] {
  const points: string[] = [];
  
  // Core Year 3 message - decision support and transition
  points.push('Year 3 is about making career decisions and preparing for the transition to professional work. I have a clearer picture now than in previous years.');
  
  // Based on portfolio readiness
  if (portfolioReadiness.band === 'ready') {
    points.push('I\'ve built a strong portfolio that demonstrates my professional capability and readiness for media careers.');
  } else if (portfolioReadiness.band === 'building') {
    points.push('I\'m finalizing my portfolio with work samples that show my skills and potential to employers.');
  } else {
    points.push('I\'m focused on building portfolio pieces that will help me in job applications.');
  }
  
  // Based on top career cluster
  if (careerClusters.length > 0) {
    const topCluster = careerClusters[0];
    points.push(`Based on my skills and interests, I\'m focusing on ${topCluster.name} which aligns well with my strengths.`);
  }
  
  // Based on access reality
  if (accessReality.network_density === 'high') {
    points.push('I\'ve built a strong network of industry connections who can help with job opportunities and guidance.');
  } else if (accessReality.network_density === 'moderate') {
    points.push('I\'m actively building industry connections that will help in my job search.');
  } else {
    points.push('I\'m working on expanding my professional network in the media industry.');
  }
  
  // Based on structure need
  if (indices.structure_need > 0.6) {
    points.push('I\'m drawn to more structured career paths like PR or corporate communication that offer stability and clear progression.');
  } else if (indices.structure_need < 0.4) {
    points.push('I\'m interested in more flexible, creative paths that allow for exploration and adaptability.');
  }
  
  // Based on financial urgency
  if (indices.financial_urgency > 0.6) {
    points.push('I understand the financial realities and am prioritizing paths with stable income potential while building my career.');
  } else {
    points.push('I\'m balancing career passion with financial sustainability in my decisions.');
  }
  
  // Realistic expectations
  points.push('I have realistic expectations about entry-level positions and understand that career growth takes time and consistent effort.');
  
  // Skill transferability
  points.push('The skills I\'ve built - communication, creativity, and media production - are valuable across many industries, giving me flexibility.');
  
  // Timeline
  points.push('My plan is to secure an entry position by graduation, build expertise in the first 2-3 years, and grow from there.');
  
  return points;
}

export function computeJMCY3Analytics(
  signals: JMCY3Signals,
  userResponses: Record<string, string | string[]>
): JMCY3Analytics {
  // Compute indices
  const indices = computeJMCY3Indices(signals);
  
  // Extract niche interests
  const niches = extractNicheInterests(userResponses['JMC_Y3_Q35']);
  
  // Compute enhanced analytics
  const portfolioReadiness = computePortfolioReadiness(
    userResponses['JMC_Y3_Q41'],
    userResponses['JMC_Y3_Q42'] as string,
    userResponses['JMC_Y3_Q43'] as string,
    userResponses['JMC_Y3_Q44']
  );
  
  const accessReality = computeAccessReality(
    userResponses['JMC_Y3_Q45'],
    userResponses['JMC_Y3_Q46'] as string,
    userResponses['JMC_Y3_Q47'] as string,
    userResponses['JMC_Y3_Q48'] as string
  );
  
  const locationLeverage = computeLocationLeverage(
    userResponses['JMC_Y3_Q49'],
    userResponses['JMC_Y3_Q50'] as string,
    userResponses['JMC_Y3_Q51'],
    userResponses['JMC_Y3_Q52'] as string
  );
  
  const technologyReadiness = computeTechnologyReadiness(
    userResponses['JMC_Y3_Q53'],
    userResponses['JMC_Y3_Q54'] as string,
    userResponses['JMC_Y3_Q55']
  );
  
  // Generate descriptive analytics
  const workStyle = generateWorkStyle(signals, indices);
  const creativeRhythm = generateCreativeRhythm(signals, indices);
  const pressureTolerance = generatePressureTolerance(signals, indices);
  const structureNeeds = generateStructureNeeds(signals, indices);
  const financialReality = generateFinancialReality(signals, indices);
  
  // Compute career clusters
  const careerClusters = computeCareerClusterFit(
    indices,
    portfolioReadiness,
    accessReality,
    locationLeverage,
    technologyReadiness,
    niches
  );
  
  // Generate parent conversation points
  const parentConversationPoints = generateJMCY3ParentConversationPoints(
    indices,
    portfolioReadiness,
    accessReality,
    careerClusters
  );
  
  return {
    work_style: workStyle,
    creative_rhythm: creativeRhythm,
    pressure_tolerance: pressureTolerance,
    structure_needs: structureNeeds,
    financial_reality: financialReality,
    top_niches: niches,
    portfolio_readiness: portfolioReadiness,
    access_reality: accessReality,
    location_leverage: locationLeverage,
    technology_readiness: technologyReadiness,
    career_clusters: careerClusters,
    parent_conversation_points: parentConversationPoints,
    signals,
    indices,
  };
}


