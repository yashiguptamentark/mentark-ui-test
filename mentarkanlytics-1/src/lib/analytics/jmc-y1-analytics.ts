/**
 * JOURNALISM & MASS COMMUNICATION YEAR-1 ANALYTICS ENGINE
 * 
 * Computes Year-1 orientation & discovery analytics for JMC students.
 * Focus: Media field orientation, communication discovery, creative exploration,
 * resilience awareness, structure needs, and interest alignment.
 * All logic is deterministic - no AI, no inference, no interpretation.
 * 
 * Year 1 Framing: Orientation, permission-giving, discovery-focused (not decision-focused)
 */

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface JMCY1Signals {
  // Master Signal Groups (S1-S6 for Year 1 - simplified from Y2/Y3)
  field_vs_desk_orientation: number;
  communication_discovery: number;
  creative_exploration: number;
  resilience_awareness: number;
  structure_needs: number;
  interest_alignment: number;
}

export interface JMCY1Indices {
  field_desk_orientation: number;
  communication_strength: number;
  creative_exploration: number;
  resilience_awareness: number;
  structure_need: number;
  interest_alignment: number;
}

export type MediaInterestArea =
  | 'news_journalism'
  | 'entertainment'
  | 'sports'
  | 'business'
  | 'technology'
  | 'lifestyle'
  | 'social_issues'
  | 'culture_arts'
  | 'none';

export interface MediaOrientationSnapshot {
  orientation_type: 'field_focused' | 'desk_focused' | 'balanced' | 'exploring';
  communication_preference: 'writing' | 'visual' | 'audio' | 'multimedia' | 'exploring';
  creative_energy: 'high' | 'moderate' | 'building' | 'uncertain';
  resilience_level: 'strong' | 'developing' | 'needs_support' | 'uncertain';
}

export interface InterestDiscovery {
  top_interests: MediaInterestArea[];
  exploration_readiness: 'high' | 'moderate' | 'low';
  clarity_level: 'clear' | 'moderate' | 'unclear';
}

export interface FoundationBuildingReadiness {
  readiness_score: number; // 0-100
  band: 'ready' | 'building' | 'starting';
  priority_areas: string[];
  support_needs: string[];
}

export interface JMCY1Analytics {
  // Primary User-Facing Analytics (6 Cards - Year 1 Orientation Focus)
  media_orientation: string; // Derived from S1
  communication_discovery: string; // Derived from S2
  creative_exploration: string; // Derived from S3
  resilience_awareness: string; // Derived from S4
  structure_needs: string; // Derived from S5
  interest_alignment: string; // Derived from S6
  
  // Enhanced Analytics (3 for Year 1)
  orientation_snapshot: MediaOrientationSnapshot;
  interest_discovery: InterestDiscovery;
  foundation_readiness: FoundationBuildingReadiness;
  
  // Parent Conversation Points (Year 1 - exploration focus)
  parent_conversation_points: string[];
  
  // Internal signals (for future use)
  signals: JMCY1Signals;
  indices: JMCY1Indices;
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
 * Compute Year-1 indices from signals
 */
export function computeJMCY1Indices(signals: JMCY1Signals): JMCY1Indices {
  return {
    field_desk_orientation: normalizeSignal(signals.field_vs_desk_orientation),
    communication_strength: normalizeSignal(signals.communication_discovery),
    creative_exploration: normalizeSignal(signals.creative_exploration),
    resilience_awareness: normalizeSignal(signals.resilience_awareness),
    structure_need: normalizeSignal(signals.structure_needs),
    interest_alignment: normalizeSignal(signals.interest_alignment),
  };
}

/**
 * Extract media interests from multi-select response
 */
export function extractMediaInterests(response: string | string[]): MediaInterestArea[] {
  if (!response) return [];
  
  const responses = Array.isArray(response) ? response : [response];
  const interests: MediaInterestArea[] = [];
  
  const interestMap: Record<string, MediaInterestArea> = {
    'JMC_Y1_Q30_A': 'news_journalism',
    'JMC_Y1_Q30_B': 'entertainment',
    'JMC_Y1_Q30_C': 'sports',
    'JMC_Y1_Q30_D': 'business',
    'JMC_Y1_Q30_E': 'technology',
    'JMC_Y1_Q30_F': 'lifestyle',
    'JMC_Y1_Q30_G': 'social_issues',
    'JMC_Y1_Q30_H': 'culture_arts',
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
 * Compute Media Orientation Snapshot
 */
export function computeMediaOrientationSnapshot(
  indices: JMCY1Indices,
  q1Response: string, // Field vs desk preference
  q7Response: string // Communication mode
): MediaOrientationSnapshot {
  // Orientation type
  let orientationType: 'field_focused' | 'desk_focused' | 'balanced' | 'exploring';
  if (indices.field_desk_orientation > 0.6) {
    orientationType = 'field_focused';
  } else if (indices.field_desk_orientation < 0.4) {
    orientationType = 'desk_focused';
  } else if (indices.field_desk_orientation >= 0.4 && indices.field_desk_orientation <= 0.6) {
    orientationType = 'balanced';
  } else {
    orientationType = 'exploring';
  }
  
  // Communication preference
  let communicationPreference: 'writing' | 'visual' | 'audio' | 'multimedia' | 'exploring';
  if (q7Response === 'JMC_Y1_Q7_A') communicationPreference = 'writing';
  else if (q7Response === 'JMC_Y1_Q7_B') communicationPreference = 'visual';
  else if (q7Response === 'JMC_Y1_Q7_C') communicationPreference = 'audio';
  else if (q7Response === 'JMC_Y1_Q7_D') communicationPreference = 'multimedia';
  else communicationPreference = 'exploring';
  
  // Creative energy
  let creativeEnergy: 'high' | 'moderate' | 'building' | 'uncertain';
  if (indices.creative_exploration > 0.7) creativeEnergy = 'high';
  else if (indices.creative_exploration > 0.4) creativeEnergy = 'moderate';
  else if (indices.creative_exploration > 0.2) creativeEnergy = 'building';
  else creativeEnergy = 'uncertain';
  
  // Resilience level
  let resilienceLevel: 'strong' | 'developing' | 'needs_support' | 'uncertain';
  if (indices.resilience_awareness > 0.7) resilienceLevel = 'strong';
  else if (indices.resilience_awareness > 0.4) resilienceLevel = 'developing';
  else if (indices.resilience_awareness > 0.2) resilienceLevel = 'needs_support';
  else resilienceLevel = 'uncertain';
  
  return {
    orientation_type: orientationType,
    communication_preference: communicationPreference,
    creative_energy: creativeEnergy,
    resilience_level: resilienceLevel,
  };
}

/**
 * Compute Interest Discovery
 */
export function computeInterestDiscovery(
  interests: MediaInterestArea[],
  q31Response: string // Clarity level
): InterestDiscovery {
  // Exploration readiness
  let explorationReadiness: 'high' | 'moderate' | 'low';
  if (interests.length >= 3) explorationReadiness = 'high';
  else if (interests.length >= 2) explorationReadiness = 'moderate';
  else explorationReadiness = 'low';
  
  // Clarity level
  let clarityLevel: 'clear' | 'moderate' | 'unclear';
  if (q31Response === 'JMC_Y1_Q31_A') clarityLevel = 'clear';
  else if (q31Response === 'JMC_Y1_Q31_B') clarityLevel = 'moderate';
  else clarityLevel = 'unclear';
  
  return {
    top_interests: interests.slice(0, 3), // Top 3
    exploration_readiness: explorationReadiness,
    clarity_level: clarityLevel,
  };
}

/**
 * Compute Foundation Building Readiness
 */
export function computeFoundationReadiness(
  indices: JMCY1Indices,
  q32Response: string, // Skill building interest
  q33Response: string // Support needs
): FoundationBuildingReadiness {
  let score = 0;
  
  // Communication strength (30 points)
  if (indices.communication_strength > 0.7) score += 30;
  else if (indices.communication_strength > 0.4) score += 20;
  else score += 10;
  
  // Creative exploration (25 points)
  if (indices.creative_exploration > 0.7) score += 25;
  else if (indices.creative_exploration > 0.4) score += 15;
  else score += 5;
  
  // Structure need (20 points - inverse, less structure need = more readiness)
  if (indices.structure_need < 0.4) score += 20;
  else if (indices.structure_need < 0.6) score += 15;
  else score += 10;
  
  // Skill building interest (15 points)
  if (q32Response === 'JMC_Y1_Q32_A') score += 15;
  else if (q32Response === 'JMC_Y1_Q32_B') score += 10;
  else score += 5;
  
  // Resilience (10 points)
  if (indices.resilience_awareness > 0.5) score += 10;
  else if (indices.resilience_awareness > 0.3) score += 7;
  else score += 5;
  
  // Determine band
  let band: 'ready' | 'building' | 'starting';
  if (score >= 70) band = 'ready';
  else if (score >= 40) band = 'building';
  else band = 'starting';
  
  // Priority areas
  const priorityAreas: string[] = [];
  if (indices.communication_strength < 0.5) priorityAreas.push('Communication skills');
  if (indices.creative_exploration < 0.5) priorityAreas.push('Creative exploration');
  if (indices.resilience_awareness < 0.5) priorityAreas.push('Resilience building');
  if (indices.structure_need > 0.6) priorityAreas.push('Time management');
  
  // Support needs
  const supportNeeds: string[] = [];
  if (q33Response === 'JMC_Y1_Q33_A') supportNeeds.push('Mentorship');
  if (q33Response === 'JMC_Y1_Q33_B') supportNeeds.push('Skill workshops');
  if (q33Response === 'JMC_Y1_Q33_C') supportNeeds.push('Industry exposure');
  if (q33Response === 'JMC_Y1_Q33_D') supportNeeds.push('Peer community');
  
  return {
    readiness_score: score,
    band,
    priority_areas: priorityAreas.length > 0 ? priorityAreas : ['General exploration'],
    support_needs: supportNeeds.length > 0 ? supportNeeds : ['General guidance'],
  };
}

/**
 * Generate descriptive media orientation from signals (Year 1 - orientation-focused)
 */
function generateMediaOrientation(signals: JMCY1Signals, indices: JMCY1Indices): string {
  const fieldScore = indices.field_desk_orientation;
  
  if (fieldScore > 0.6) {
    return 'You\'re discovering that field-based, on-ground media work interests you more than desk roles. This suggests you enjoy interaction and real-world observation.';
  } else if (fieldScore < 0.4) {
    return 'You\'re discovering that desk-based, reflective media work feels more natural. This suggests you prefer time for research, editing, and thoughtful expression.';
  } else {
    return 'You\'re exploring both field and desk work. This suggests you\'re open to different types of media roles and finding what fits.';
  }
}

/**
 * Generate descriptive communication discovery from signals (Year 1 - discovery-focused)
 */
function generateCommunicationDiscovery(signals: JMCY1Signals, indices: JMCY1Indices): string {
  const commScore = indices.communication_strength;
  
  if (commScore > 0.7) {
    return 'You\'re discovering strength in expressing ideas clearly. Communication feels natural and energizing to you.';
  } else if (commScore > 0.4) {
    return 'You\'re exploring different ways to express ideas. Communication is developing as you practice and learn.';
  } else {
    return 'You\'re discovering what communication styles work for you. This is normal in Year 1 - keep exploring different formats.';
  }
}

/**
 * Generate descriptive creative exploration from signals (Year 1 - exploration-focused)
 */
function generateCreativeExploration(signals: JMCY1Signals, indices: JMCY1Indices): string {
  const creativeScore = indices.creative_exploration;
  
  if (creativeScore > 0.7) {
    return 'You\'re exploring creative expression actively. Creating content energizes you and feels natural.';
  } else if (creativeScore > 0.4) {
    return 'You\'re discovering your creative interests. Some formats feel more natural than others, which is normal.';
  } else {
    return 'You\'re beginning to explore creative expression. Year 1 is about trying different formats and finding what you enjoy.';
  }
}

/**
 * Generate descriptive resilience awareness from signals (Year 1 - awareness-focused)
 */
function generateResilienceAwareness(signals: JMCY1Signals, indices: JMCY1Indices): string {
  const resilienceScore = indices.resilience_awareness;
  
  if (resilienceScore > 0.7) {
    return 'You\'re aware that media work involves feedback and public response. You\'re building resilience early, which is valuable.';
  } else if (resilienceScore > 0.4) {
    return 'You\'re becoming aware of how feedback affects you. This awareness helps you build resilience gradually.';
  } else {
    return 'You\'re learning about the media field\'s demands. Building resilience takes time - be patient with yourself.';
  }
}

/**
 * Generate descriptive structure needs from signals (Year 1 - discovery-focused)
 */
function generateStructureNeeds(signals: JMCY1Signals, indices: JMCY1Indices): string {
  const structureScore = indices.structure_need;
  
  if (structureScore > 0.6) {
    return 'You work better when you have clear structure and deadlines. Defined timelines help you function well.';
  } else if (structureScore < 0.4) {
    return 'You adapt well to flexible work. You\'re discovering you can manage projects with less constant supervision.';
  } else {
    return 'You work well with moderate structure. You\'re finding the balance between guidance and independence.';
  }
}

/**
 * Generate descriptive interest alignment from signals (Year 1 - discovery-focused)
 */
function generateInterestAlignment(signals: JMCY1Signals, indices: JMCY1Indices): string {
  const interestScore = indices.interest_alignment;
  
  if (interestScore > 0.7) {
    return 'You\'re discovering strong interest in specific media areas. This clarity helps guide your exploration.';
  } else if (interestScore > 0.4) {
    return 'You\'re exploring different media interests. You\'re finding what topics and formats energize you.';
  } else {
    return 'You\'re beginning to explore media interests. Year 1 is about trying different areas and discovering what matters to you.';
  }
}

/**
 * Generate parent conversation points based on Year 1 JMC analytics
 * Focus: exploration, discovery, not decisions, flexibility, skill building
 */
export function generateJMCY1ParentConversationPoints(
  orientationSnapshot: MediaOrientationSnapshot,
  interestDiscovery: InterestDiscovery,
  foundationReadiness: FoundationBuildingReadiness
): string[] {
  const points: string[] = [];
  
  // Core Year 1 message - exploration, not decisions
  points.push('Year 1 in JMC is about discovering what areas of media interest me, not making final career decisions.');
  
  // Based on orientation type
  if (orientationSnapshot.orientation_type === 'field_focused') {
    points.push('I\'m exploring field-based media work like reporting and ground-level storytelling to see if it fits me.');
  } else if (orientationSnapshot.orientation_type === 'desk_focused') {
    points.push('I\'m exploring desk-based media work like writing, editing, and content creation to see if it fits me.');
  } else {
    points.push('I\'m exploring different types of media work to understand what energizes me most.');
  }
  
  // Based on communication preference
  if (orientationSnapshot.communication_preference === 'writing') {
    points.push('I\'m discovering that written expression comes naturally to me, which is valuable in many media careers.');
  } else if (orientationSnapshot.communication_preference === 'visual') {
    points.push('I\'m discovering interest in visual communication, which opens up video and design opportunities.');
  } else if (orientationSnapshot.communication_preference === 'audio') {
    points.push('I\'m discovering interest in audio communication, which is growing with podcasts and audio content.');
  } else if (orientationSnapshot.communication_preference === 'multimedia') {
    points.push('I\'m exploring multiple formats, which builds versatility for the modern media landscape.');
  } else {
    points.push('I\'m still exploring different communication formats to find what suits me best.');
  }
  
  // Based on interest clarity
  if (interestDiscovery.clarity_level === 'clear') {
    points.push('I\'m developing clear interests in specific media areas, which helps focus my exploration.');
  } else if (interestDiscovery.clarity_level === 'moderate') {
    points.push('I\'m building clarity about my media interests through exploration, which is exactly what Year 1 is for.');
  } else {
    points.push('I\'m exploring broadly to discover my interests - this uncertainty is normal and valuable in Year 1.');
  }
  
  // Based on foundation readiness
  if (foundationReadiness.band === 'ready') {
    points.push('I\'m building strong foundations that will help in any media direction I choose.');
  } else if (foundationReadiness.band === 'building') {
    points.push('I\'m building foundational skills in communication and media that are valuable regardless of path.');
  } else {
    points.push('I\'m starting to build media foundations - Year 1 is the right time to begin.');
  }
  
  // Reassurance about flexibility
  points.push('The skills I\'m building in Year 1 - communication, creativity, and media awareness - are valuable in any career direction.');
  
  // Timeline expectation
  points.push('Year 1 is for exploration. By Year 2, I\'ll have more clarity, and by Year 3, I can start focusing on specific opportunities.');
  
  return points;
}

/**
 * Main analytics computation function
 */
export function computeJMCY1Analytics(
  signals: JMCY1Signals,
  userResponses: Record<string, string | string[]>
): JMCY1Analytics {
  const indices = computeJMCY1Indices(signals);
  
  // Extract interests
  const interests = extractMediaInterests(userResponses['JMC_Y1_Q30']);
  
  // Compute enhanced analytics
  const orientationSnapshot = computeMediaOrientationSnapshot(
    indices,
    userResponses['JMC_Y1_Q1'] as string,
    userResponses['JMC_Y1_Q7'] as string
  );
  
  const interestDiscovery = computeInterestDiscovery(
    interests,
    userResponses['JMC_Y1_Q31'] as string
  );
  
  const foundationReadiness = computeFoundationReadiness(
    indices,
    userResponses['JMC_Y1_Q32'] as string,
    userResponses['JMC_Y1_Q33'] as string
  );
  
  // Generate parent conversation points
  const parentConversationPoints = generateJMCY1ParentConversationPoints(
    orientationSnapshot,
    interestDiscovery,
    foundationReadiness
  );
  
  return {
    // Primary analytics (descriptive strings)
    media_orientation: generateMediaOrientation(signals, indices),
    communication_discovery: generateCommunicationDiscovery(signals, indices),
    creative_exploration: generateCreativeExploration(signals, indices),
    resilience_awareness: generateResilienceAwareness(signals, indices),
    structure_needs: generateStructureNeeds(signals, indices),
    interest_alignment: generateInterestAlignment(signals, indices),
    
    // Enhanced analytics
    orientation_snapshot: orientationSnapshot,
    interest_discovery: interestDiscovery,
    foundation_readiness: foundationReadiness,
    
    // Parent conversation points
    parent_conversation_points: parentConversationPoints,
    
    // Internal
    signals,
    indices,
  };
}


