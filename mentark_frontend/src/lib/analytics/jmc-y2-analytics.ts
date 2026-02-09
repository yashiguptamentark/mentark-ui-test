/**
 * JOURNALISM & MASS COMMUNICATION YEAR-2 ANALYTICS ENGINE
 * 
 * Computes Year-2 exploration & foundation-building analytics for JMC students.
 * Focus: Media work style discovery, creative patterns, resilience building,
 * portfolio development readiness, industry exposure, and path exploration readiness.
 * All logic is deterministic - no AI, no inference, no interpretation.
 * 
 * Year 2 Framing: Exploratory, permission-giving, building-focused (not decision-focused)
 */

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface JMCY2Signals {
  // Master Signal Groups (S1-S7 for Year 2)
  field_vs_desk: number;
  communication_mode_strength: number;
  creative_output_patterns: number;
  resilience_building: number;
  structure_self_direction: number;
  values_interest_alignment: number;
  skill_building_readiness: number;
}

export interface JMCY2Indices {
  field_desk_orientation: number;
  communication_strength: number;
  creative_patterns: number;
  resilience: number;
  structure_need: number;
  values_alignment: number;
  skill_readiness: number;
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

export type IndustryExperienceType =
  | 'internships'
  | 'workshops'
  | 'guest_lectures'
  | 'online_courses'
  | 'networking'
  | 'none';

export interface PortfolioDevelopmentReadiness {
  score: number; // 0-100
  band: 'starting' | 'building' | 'ready_to_showcase';
  current_state: PortfolioWorkType[];
  priority_actions: PortfolioPriority[];
  confidence_level: 'high' | 'moderate' | 'low';
}

export interface IndustryExposureLearning {
  exposure_level: 'exploring' | 'moderate' | 'active';
  experience_types: IndustryExperienceType[];
  learning_sources: string[];
  understanding_level: 'clear' | 'basic' | 'confused' | 'unclear';
}

export interface PathExplorationReadiness {
  readiness_score: number; // 0-100
  openness_level: 'high' | 'moderate' | 'low';
  suggested_exploration_areas: string[];
}

export interface CareerCluster {
  cluster_id: string;
  name: string;
  fit_score: number;
  exploration_priority: 'high' | 'moderate' | 'low';
  why_explore: string[];
  evidence: string[];
}

export interface JMCY2Analytics {
  // Primary User-Facing Analytics (6 Cards - Year 2 Discovery Focus)
  work_style_discovery: string; // Derived from S1 + S2
  creative_energy_patterns: string; // Derived from S3
  resilience_building_journey: string; // Derived from S4
  structure_direction_needs: string; // Derived from S5
  interest_value_alignment: string; // Derived from S6
  skill_building_readiness: string; // Derived from S7
  
  // Niche Interests
  top_niches: NicheInterest[];
  
  // Enhanced Analytics (3 New for Year 2)
  portfolio_development: PortfolioDevelopmentReadiness;
  industry_exposure: IndustryExposureLearning;
  path_exploration: PathExplorationReadiness;
  
  // Career Clusters (exploration-focused)
  career_clusters: CareerCluster[];
  
  // Parent Conversation Points (Year 2 - foundation building focus)
  parent_conversation_points: string[];
  
  // Internal signals (for stimulation selection)
  signals: JMCY2Signals;
  indices: JMCY2Indices;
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
 * Compute Year-2 indices from signals
 */
export function computeJMCY2Indices(signals: JMCY2Signals): JMCY2Indices {
  return {
    field_desk_orientation: normalizeSignal(signals.field_vs_desk),
    communication_strength: normalizeSignal(signals.communication_mode_strength),
    creative_patterns: normalizeSignal(signals.creative_output_patterns),
    resilience: normalizeSignal(signals.resilience_building),
    structure_need: normalizeSignal(signals.structure_self_direction),
    values_alignment: normalizeSignal(signals.values_interest_alignment),
    skill_readiness: normalizeSignal(signals.skill_building_readiness),
  };
}

/**
 * Extract niche interests from multi-select response (Q32)
 */
export function extractNicheInterests(response: string | string[]): NicheInterest[] {
  if (!response) return [];
  
  const responses = Array.isArray(response) ? response : [response];
  const interests: NicheInterest[] = [];
  
  const interestMap: Record<string, NicheInterest> = {
    'JMC_Y2_Q32_A': 'politics_policy',
    'JMC_Y2_Q32_B': 'society_development',
    'JMC_Y2_Q32_C': 'culture_arts',
    'JMC_Y2_Q32_D': 'sports',
    'JMC_Y2_Q32_E': 'entertainment',
    'JMC_Y2_Q32_F': 'business_economy',
    'JMC_Y2_Q32_G': 'technology',
    'JMC_Y2_Q32_H': 'environment',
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
 * Compute Portfolio Development Readiness (Year 2 - building focus)
 */
export function computePortfolioDevelopment(
  q37Response: string | string[], // Portfolio work
  q38Response: string, // Building activity
  q39Response: string | string[], // Priority areas
  q40Response: string // Confidence level
): PortfolioDevelopmentReadiness {
  // Extract portfolio work types
  const currentState: PortfolioWorkType[] = [];
  const q37Array = Array.isArray(q37Response) ? q37Response : [q37Response];
  
  const workTypeMap: Record<string, PortfolioWorkType> = {
    'JMC_Y2_Q37_A': 'blog',
    'JMC_Y2_Q37_B': 'college',
    'JMC_Y2_Q37_C': 'internship',
    'JMC_Y2_Q37_D': 'freelance',
    'JMC_Y2_Q37_E': 'social',
    'JMC_Y2_Q37_F': 'none',
  };
  
  q37Array.forEach((r) => {
    const workType = workTypeMap[r];
    if (workType && workType !== 'none') {
      currentState.push(workType);
    }
  });
  
  // Extract priority areas
  const priorities: PortfolioPriority[] = [];
  const q39Array = Array.isArray(q39Response) ? q39Response : [q39Response];
  
  const priorityMap: Record<string, PortfolioPriority> = {
    'JMC_Y2_Q39_A': 'writing',
    'JMC_Y2_Q39_B': 'video',
    'JMC_Y2_Q39_C': 'audio',
    'JMC_Y2_Q39_D': 'design',
    'JMC_Y2_Q39_E': 'photography',
    'JMC_Y2_Q39_F': 'research',
    'JMC_Y2_Q39_G': 'social',
  };
  
  q39Array.forEach((r) => {
    const priority = priorityMap[r];
    if (priority) {
      priorities.push(priority);
    }
  });
  
  // Calculate score (Year 2 - more lenient, building-focused)
  let score = 0;
  
  // Current state (30 points - Year 2 values any work)
  if (currentState.length >= 2) score += 30;
  else if (currentState.length === 1) score += 20;
  else score += 10; // Even no work gets points (starting is valid)
  
  // Building activity (35 points)
  if (q38Response === 'JMC_Y2_Q38_A') score += 35;
  else if (q38Response === 'JMC_Y2_Q38_B') score += 25;
  else if (q38Response === 'JMC_Y2_Q38_C') score += 15;
  else score += 5;
  
  // Priority clarity (20 points)
  if (priorities.length >= 2) score += 20;
  else if (priorities.length === 1) score += 15;
  else score += 10;
  
  // Confidence (15 points)
  if (q40Response === 'JMC_Y2_Q40_A') score += 15;
  else if (q40Response === 'JMC_Y2_Q40_B') score += 12;
  else if (q40Response === 'JMC_Y2_Q40_C') score += 8;
  else score += 5;
  
  // Determine band (Year 2 bands are more encouraging)
  let band: 'starting' | 'building' | 'ready_to_showcase';
  if (score >= 70) band = 'ready_to_showcase';
  else if (score >= 40) band = 'building';
  else band = 'starting';
  
  // Confidence level
  let confidence: 'high' | 'moderate' | 'low';
  if (q40Response === 'JMC_Y2_Q40_A') confidence = 'high';
  else if (q40Response === 'JMC_Y2_Q40_B') confidence = 'moderate';
  else confidence = 'low';
  
  return {
    score,
    band,
    current_state: currentState,
    priority_actions: priorities,
    confidence_level: confidence,
  };
}

/**
 * Compute Industry Exposure & Learning
 */
export function computeIndustryExposure(
  q41Response: string | string[], // Industry experience
  q42Response: string, // Learning sources
  q43Response: string // Understanding level
): IndustryExposureLearning {
  // Extract experience types
  const experienceTypes: IndustryExperienceType[] = [];
  const q41Array = Array.isArray(q41Response) ? q41Response : [q41Response];
  
  const experienceMap: Record<string, IndustryExperienceType> = {
    'JMC_Y2_Q41_A': 'internships',
    'JMC_Y2_Q41_B': 'workshops',
    'JMC_Y2_Q41_C': 'guest_lectures',
    'JMC_Y2_Q41_D': 'online_courses',
    'JMC_Y2_Q41_E': 'networking',
    'JMC_Y2_Q41_F': 'none',
  };
  
  q41Array.forEach((r) => {
    const exp = experienceMap[r];
    if (exp && exp !== 'none') {
      experienceTypes.push(exp);
    }
  });
  
  // Exposure level
  let exposureLevel: 'exploring' | 'moderate' | 'active';
  if (experienceTypes.length >= 2) exposureLevel = 'active';
  else if (experienceTypes.length === 1) exposureLevel = 'moderate';
  else exposureLevel = 'exploring';
  
  // Learning sources
  const learningSources: string[] = [];
  if (q42Response === 'JMC_Y2_Q42_A') learningSources.push('Internships and projects');
  else if (q42Response === 'JMC_Y2_Q42_B') learningSources.push('College courses and faculty');
  else if (q42Response === 'JMC_Y2_Q42_C') learningSources.push('Online research and media');
  else if (q42Response === 'JMC_Y2_Q42_D') learningSources.push('Networking and conversations');
  
  // Understanding level
  let understandingLevel: 'clear' | 'basic' | 'confused' | 'unclear';
  if (q43Response === 'JMC_Y2_Q43_A') understandingLevel = 'clear';
  else if (q43Response === 'JMC_Y2_Q43_B') understandingLevel = 'basic';
  else if (q43Response === 'JMC_Y2_Q43_C') understandingLevel = 'confused';
  else understandingLevel = 'unclear';
  
  return {
    exposure_level: exposureLevel,
    experience_types: experienceTypes,
    learning_sources: learningSources,
    understanding_level: understandingLevel,
  };
}

/**
 * Compute Path Exploration Readiness
 */
export function computePathExploration(
  q44Response: string, // Openness to explore
  q45Response: string // Intent state (for context)
): PathExplorationReadiness {
  // Readiness score
  let readinessScore = 0;
  if (q44Response === 'JMC_Y2_Q44_A') readinessScore = 85; // Very open
  else if (q44Response === 'JMC_Y2_Q44_B') readinessScore = 65; // Somewhat open
  else if (q44Response === 'JMC_Y2_Q44_C') readinessScore = 40; // Not very open
  else readinessScore = 20; // Not open (already decided)
  
  // Openness level
  let opennessLevel: 'high' | 'moderate' | 'low';
  if (q44Response === 'JMC_Y2_Q44_A') opennessLevel = 'high';
  else if (q44Response === 'JMC_Y2_Q44_B') opennessLevel = 'moderate';
  else opennessLevel = 'low';
  
  // Suggested exploration areas (based on openness)
  const suggestedAreas: string[] = [];
  if (opennessLevel === 'high') {
    suggestedAreas.push('Multiple media formats', 'Different industry sectors', 'Various career paths');
  } else if (opennessLevel === 'moderate') {
    suggestedAreas.push('2-3 specific paths', 'Related media formats');
  } else {
    suggestedAreas.push('Deep dive into chosen path', 'Related skills');
  }
  
  return {
    readiness_score: readinessScore,
    openness_level: opennessLevel,
    suggested_exploration_areas: suggestedAreas,
  };
}

/**
 * Generate descriptive work style discovery from signals (Year 2 - exploratory)
 */
function generateWorkStyleDiscovery(signals: JMCY2Signals, indices: JMCY2Indices): string {
  const fieldScore = indices.field_desk_orientation;
  const commScore = indices.communication_strength;
  
  if (fieldScore > 0.6 && commScore > 0.5) {
    return 'You\'re exploring field-based work more than desk roles. This suggests on-ground interaction energizes you.';
  } else if (fieldScore < 0.4 && commScore > 0.5) {
    return 'You\'re exploring desk-based, reflective media work. This suggests you prefer time for research and editing.';
  } else if (commScore > 0.6) {
    return 'You\'re discovering strength in structured expression and long-form work.';
  } else {
    return 'You\'re exploring a balance of field exposure and structured desk work.';
  }
}

/**
 * Generate descriptive creative energy patterns from signals (Year 2 - pattern-focused)
 */
function generateCreativeEnergyPatterns(signals: JMCY2Signals, indices: JMCY2Indices): string {
  const creativeScore = indices.creative_patterns;
  
  if (creativeScore > 0.7) {
    return 'Your creative energy flows well with consistent output. You\'re building sustainable creative habits.';
  } else if (creativeScore > 0.4) {
    return 'Your creative energy works better with some structure than constant pressure. You\'re learning what supports your flow.';
  } else {
    return 'Your creative energy benefits from external structure and clear deadlines. You\'re discovering what helps you create consistently.';
  }
}

/**
 * Generate descriptive resilience building journey from signals (Year 2 - growth-focused)
 */
function generateResilienceBuildingJourney(signals: JMCY2Signals, indices: JMCY2Indices): string {
  const resilienceScore = indices.resilience;
  
  if (resilienceScore > 0.7) {
    return 'You\'re building strong resilience. Feedback and rejection affect you less over time, and you recover well.';
  } else if (resilienceScore > 0.4) {
    return 'You\'re learning to handle feedback and rejection better. It affects you initially, but you\'re developing recovery skills.';
  } else {
    return 'You\'re building resilience gradually. Public response affects you, but you\'re learning to manage it with support.';
  }
}

/**
 * Generate descriptive structure needs from signals (Year 2 - discovery-focused)
 */
function generateStructureDirectionNeeds(signals: JMCY2Signals, indices: JMCY2Indices): string {
  const structureScore = indices.structure_need;
  
  if (structureScore > 0.6) {
    return 'You work better when you have some structure to follow. Defined timelines and expectations help you function well.';
  } else if (structureScore < 0.4) {
    return 'You adapt well without constant supervision. You\'re discovering you prefer self-directed work.';
  } else {
    return 'You work well with moderate structure. You\'re finding the balance between guidance and independence.';
  }
}

/**
 * Generate descriptive interest alignment from signals (Year 2 - exploration-focused)
 */
function generateInterestValueAlignment(signals: JMCY2Signals, indices: JMCY2Indices): string {
  const valuesScore = indices.values_alignment;
  
  if (valuesScore > 0.7) {
    return 'You show strong interest in social issues and policy-related topics. Meaning and impact matter deeply to you.';
  } else if (valuesScore > 0.4) {
    return 'You\'re exploring a balance between meaningful work and practical considerations.';
  } else {
    return 'You\'re exploring what matters to you. Stability and structure are important considerations.';
  }
}

/**
 * Generate descriptive skill building readiness from signals (Year 2 - building-focused)
 */
function generateSkillBuildingReadiness(signals: JMCY2Signals, indices: JMCY2Indices): string {
  const skillScore = indices.skill_readiness;
  
  if (skillScore > 0.7) {
    return 'You\'re actively building skills and eager to learn. You\'re ready to focus on specific areas that interest you.';
  } else if (skillScore > 0.4) {
    return 'You\'re building skills when time permits. You\'re discovering what you enjoy learning most.';
  } else {
    return 'You\'re starting to build skills. Consider exploring different areas to discover what energizes you.';
  }
}

/**
 * Compute career cluster exploration fit scores (Year 2 - exploration-focused)
 */
export function computeCareerClusterExploration(
  indices: JMCY2Indices,
  portfolio: PortfolioDevelopmentReadiness,
  industry: IndustryExposureLearning,
  exploration: PathExplorationReadiness,
  niches: NicheInterest[]
): CareerCluster[] {
  const clusters: CareerCluster[] = [];
  
  // Core Journalism & News (exploration focus)
  let journalismScore = 
    indices.field_desk_orientation * 0.3 +
    indices.resilience * 0.3 +
    indices.values_alignment * 0.2 +
    exploration.readiness_score / 100 * 0.2;
  
  clusters.push({
    cluster_id: 'core_journalism_news',
    name: 'Core Journalism & News',
    fit_score: journalismScore,
    exploration_priority: journalismScore > 0.6 ? 'high' : journalismScore > 0.4 ? 'moderate' : 'low',
    why_explore: [],
    evidence: [],
  });
  
  // Content, Media & Digital Creation (exploration focus)
  let contentScore =
    indices.communication_strength * 0.3 +
    indices.creative_patterns * 0.3 +
    portfolio.score / 100 * 0.2 +
    exploration.readiness_score / 100 * 0.2;
  
  clusters.push({
    cluster_id: 'content_media_digital',
    name: 'Content, Media & Digital Creation',
    fit_score: contentScore,
    exploration_priority: contentScore > 0.6 ? 'high' : contentScore > 0.4 ? 'moderate' : 'low',
    why_explore: [],
    evidence: [],
  });
  
  // PR, Corporate Communication & Strategy (exploration focus)
  let prScore =
    indices.communication_strength * 0.3 +
    indices.structure_need * 0.3 +
    (1 - indices.values_alignment) * 0.2 +
    exploration.readiness_score / 100 * 0.2;
  
  clusters.push({
    cluster_id: 'pr_corporate_strategy',
    name: 'PR, Corporate Communication & Strategy',
    fit_score: prScore,
    exploration_priority: prScore > 0.6 ? 'high' : prScore > 0.4 ? 'moderate' : 'low',
    why_explore: [],
    evidence: [],
  });
  
  // Policy, NGO & Development Communication (exploration focus)
  let policyScore =
    indices.values_alignment * 0.4 +
    indices.structure_need * 0.3 +
    (niches.length > 0 ? 0.3 : 0.1); // Use niche interests count as proxy
  
  clusters.push({
    cluster_id: 'policy_ngo_development',
    name: 'Policy, NGO & Development Communication',
    fit_score: policyScore,
    exploration_priority: policyScore > 0.6 ? 'high' : policyScore > 0.4 ? 'moderate' : 'low',
    why_explore: [],
    evidence: [],
  });
  
  // Academic & Specialization Paths (exploration focus)
  let academicScore =
    indices.structure_need * 0.4 +
    indices.values_alignment * 0.3 +
    indices.skill_readiness * 0.3;
  
  clusters.push({
    cluster_id: 'academic_specialization',
    name: 'Academic & Specialization Paths',
    fit_score: academicScore,
    exploration_priority: academicScore > 0.6 ? 'high' : academicScore > 0.4 ? 'moderate' : 'low',
    why_explore: [],
    evidence: [],
  });
  
  // Transition & Hybrid Paths (exploration focus)
  let transitionScore =
    indices.structure_need * 0.3 +
    indices.skill_readiness * 0.3 +
    (1 - indices.values_alignment) * 0.2 +
    exploration.readiness_score / 100 * 0.2;
  
  clusters.push({
    cluster_id: 'transition_hybrid',
    name: 'Transition & Hybrid Paths',
    fit_score: transitionScore,
    exploration_priority: transitionScore > 0.6 ? 'high' : transitionScore > 0.4 ? 'moderate' : 'low',
    why_explore: [],
    evidence: [],
  });
  
  // Sort by score
  clusters.sort((a, b) => b.fit_score - a.fit_score);
  
  return clusters;
}

/**
 * Generate parent conversation points for Year 2 JMC students
 * Focus: Foundation building, skill development, portfolio growth, exploration value
 */
export function generateJMCY2ParentConversationPoints(
  indices: JMCY2Indices,
  portfolioDevelopment: PortfolioDevelopmentReadiness,
  industryExposure: IndustryExposureLearning,
  pathExploration: PathExplorationReadiness
): string[] {
  const points: string[] = [];
  
  // Core Year 2 message - foundation building
  points.push('Year 2 in JMC is about building foundations and gaining practical experience, preparing me for focused opportunities in Year 3.');
  
  // Based on portfolio development
  if (portfolioDevelopment.band === 'ready_to_showcase') {
    points.push('I\'m building a strong portfolio that demonstrates my growing skills and readiness for professional work.');
  } else if (portfolioDevelopment.band === 'building') {
    points.push('I\'m actively building my portfolio through practical projects - this foundation will support my career growth.');
  } else {
    points.push('I\'m starting to build my portfolio, which is an important step in my professional development.');
  }
  
  // Based on industry exposure
  if (industryExposure.exposure_level === 'active') {
    points.push('I\'m gaining valuable industry exposure through internships and workshops, understanding how the media industry works.');
  } else if (industryExposure.exposure_level === 'moderate') {
    points.push('I\'m building industry connections and learning how the media field operates through various experiences.');
  } else {
    points.push('I\'m beginning to explore industry exposure - this is an important part of Year 2 growth.');
  }
  
  // Based on path exploration
  if (pathExploration.openness_level === 'high') {
    points.push('I\'m keeping my options open and exploring different paths within media - this exploration will help me make informed decisions.');
  } else if (pathExploration.openness_level === 'moderate') {
    points.push('I\'m developing clarity about my interests while staying open to possibilities in the media field.');
  } else {
    points.push('I\'m beginning to understand the various career paths in media and what might fit me best.');
  }
  
  // Based on structure need
  if (indices.structure_need > 0.6) {
    points.push('I\'m drawn to more structured career paths that offer stability and clear progression, like PR or institutional media.');
  } else if (indices.structure_need < 0.4) {
    points.push('I\'m interested in more flexible, creative paths that allow for exploration and adaptation.');
  }
  
  // Based on values alignment
  if (indices.values_alignment > 0.6) {
    points.push('I\'m aligning my media work with values that matter to me - this creates more meaningful career possibilities.');
  }
  
  // Skill development message
  points.push('The skills I\'m developing in Year 2 - communication, creativity, and media production - are valuable across many career paths.');
  
  // Timeline expectation
  points.push('Year 2 is for building foundations. By Year 3, I\'ll be ready for competitive internships and focused career preparation.');
  
  return points;
}

/**
 * Main analytics computation function
 */
export function computeJMCY2Analytics(
  signals: JMCY2Signals,
  userResponses: Record<string, string | string[]>
): JMCY2Analytics {
  // Compute indices
  const indices = computeJMCY2Indices(signals);
  
  // Extract niche interests
  const niches = extractNicheInterests(userResponses['JMC_Y2_Q32']);
  
  // Compute enhanced analytics
  const portfolioDevelopment = computePortfolioDevelopment(
    userResponses['JMC_Y2_Q37'],
    userResponses['JMC_Y2_Q38'] as string,
    userResponses['JMC_Y2_Q39'],
    userResponses['JMC_Y2_Q40'] as string
  );
  
  const industryExposure = computeIndustryExposure(
    userResponses['JMC_Y2_Q41'],
    userResponses['JMC_Y2_Q42'] as string,
    userResponses['JMC_Y2_Q43'] as string
  );
  
  const pathExploration = computePathExploration(
    userResponses['JMC_Y2_Q44'] as string,
    userResponses['JMC_Y2_Q45'] as string
  );
  
  // Generate descriptive analytics (Year 2 - discovery/exploration language)
  const workStyleDiscovery = generateWorkStyleDiscovery(signals, indices);
  const creativeEnergyPatterns = generateCreativeEnergyPatterns(signals, indices);
  const resilienceBuildingJourney = generateResilienceBuildingJourney(signals, indices);
  const structureDirectionNeeds = generateStructureDirectionNeeds(signals, indices);
  const interestValueAlignment = generateInterestValueAlignment(signals, indices);
  const skillBuildingReadiness = generateSkillBuildingReadiness(signals, indices);
  
  // Compute career clusters (exploration-focused)
  const careerClusters = computeCareerClusterExploration(
    indices,
    portfolioDevelopment,
    industryExposure,
    pathExploration,
    niches
  );
  
  // Generate parent conversation points
  const parentConversationPoints = generateJMCY2ParentConversationPoints(
    indices,
    portfolioDevelopment,
    industryExposure,
    pathExploration
  );
  
  return {
    work_style_discovery: workStyleDiscovery,
    creative_energy_patterns: creativeEnergyPatterns,
    resilience_building_journey: resilienceBuildingJourney,
    structure_direction_needs: structureDirectionNeeds,
    interest_value_alignment: interestValueAlignment,
    skill_building_readiness: skillBuildingReadiness,
    top_niches: niches,
    portfolio_development: portfolioDevelopment,
    industry_exposure: industryExposure,
    path_exploration: pathExploration,
    career_clusters: careerClusters,
    parent_conversation_points: parentConversationPoints,
    signals,
    indices,
  };
}

