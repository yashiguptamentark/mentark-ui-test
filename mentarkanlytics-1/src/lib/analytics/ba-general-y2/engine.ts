/**
 * MENTARK — BA GENERAL YEAR 2 (ENGINE)
 * 
 * Core analytics engine for BA Y2 students.
 * Computes domain scores, insight cards, and readiness indicators.
 * Focus: Exploration, foundation building, clarity development.
 */

import {
  BAY2Responses,
  BAY2DomainId,
  BAY2DomainScore,
  BAY2SignalId,
  BAY2InsightCard,
  BAY2InterestSnapshot,
  BAY2ReadinessIndicators,
  BAY2ParentSummary,
  BAY2Analytics,
} from './types';
import { baY2Questions } from './questions';
import { SIGNAL_TO_DOMAIN, SIGNAL_WEIGHTS, getDomainBand } from './signals';
import { computeCategories } from './categories';

// =====================================================
// SIGNAL CALCULATION
// =====================================================

export function calculateSignals(
  responses: BAY2Responses
): Record<BAY2SignalId, number> {
  const signals: Partial<Record<BAY2SignalId, number>> = {};
  
  // Process each response
  for (const question of baY2Questions) {
    const response = responses[question.id];
    if (!response) continue;
    
    // Handle multi-select
    const selectedOptions = Array.isArray(response) ? response : [response];
    
    for (const optionId of selectedOptions) {
      const option = question.options.find(o => o.id === optionId);
      if (!option) continue;
      
      // Add signal impacts
      for (const [signalId, impact] of Object.entries(option.signalImpacts)) {
        const sig = signalId as BAY2SignalId;
        signals[sig] = (signals[sig] || 0) + impact;
      }
    }
  }
  
  return signals as Record<BAY2SignalId, number>;
}

// =====================================================
// DOMAIN SCORING
// =====================================================

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function calculateDomainScores(
  signals: Record<BAY2SignalId, number>
): Record<BAY2DomainId, BAY2DomainScore> {
  const domainRawScores: Record<BAY2DomainId, number> = {
    academic_engagement: 0,
    exploration_curiosity: 0,
    initiative_self_direction: 0,
    social_orientation: 0,
    structure_discipline: 0,
    future_orientation: 0,
    interest_affinity: 0,
  };
  
  const domainSignals: Record<BAY2DomainId, Partial<Record<BAY2SignalId, number>>> = {
    academic_engagement: {},
    exploration_curiosity: {},
    initiative_self_direction: {},
    social_orientation: {},
    structure_discipline: {},
    future_orientation: {},
    interest_affinity: {},
  };
  
  // Aggregate signals into domains
  for (const [signalId, value] of Object.entries(signals)) {
    const sig = signalId as BAY2SignalId;
    const domain = SIGNAL_TO_DOMAIN[sig];
    if (!domain) continue;
    
    const weight = SIGNAL_WEIGHTS[sig] || 0;
    domainRawScores[domain] += value * weight;
    domainSignals[domain][sig] = value;
  }
  
  // Normalize to 0-100 scale (base 50, range -50 to +50)
  const BASE_SCORE = 50;
  
  const result: Record<BAY2DomainId, BAY2DomainScore> = {} as Record<BAY2DomainId, BAY2DomainScore>;
  
  for (const domain of Object.keys(domainRawScores) as BAY2DomainId[]) {
    // Normalize: clamp raw score, then scale
    const normalizedScore = clamp(
      BASE_SCORE + (domainRawScores[domain] * 2), // Scale factor
      0,
      100
    );
    
    result[domain] = {
      domainId: domain,
      score: Math.round(normalizedScore),
      band: getDomainBand(normalizedScore),
      signals: domainSignals[domain],
    };
  }
  
  return result;
}

// =====================================================
// INSIGHT CARD GENERATION
// =====================================================

function generateInsightCards(
  domainScores: Record<BAY2DomainId, BAY2DomainScore>,
  signals: Record<BAY2SignalId, number>
): BAY2InsightCard[] {
  const cards: BAY2InsightCard[] = [];
  
  // Card 1: Exploration Readiness
  const explorationScore = domainScores.exploration_curiosity;
  let explorationInsight = '';
  let explorationDescriptor = '';
  
  if (explorationScore.band === 'strong' || explorationScore.band === 'stable') {
    explorationInsight = 'You naturally explore and are comfortable with uncertainty. Year 2 is a great time to try new things and build breadth.';
    explorationDescriptor = 'High Explorer';
  } else if ((signals.moderate_exploration || 0) > 0 || (signals.focused_exploration || 0) > 0) {
    explorationInsight = 'You explore selectively, focusing on areas that interest you. Balance exploration with some depth building.';
    explorationDescriptor = 'Moderate Explorer';
  } else if ((signals.low_exploration || 0) > 0) {
    explorationInsight = 'You prefer focused exploration over broad experimentation. Consider narrowing your focus to 1-2 areas.';
    explorationDescriptor = 'Focused';
  } else {
    explorationInsight = 'Your exploration patterns are still forming. Try different activities to discover what engages you.';
    explorationDescriptor = 'Unclear';
  }
  
  cards.push({
    title: 'Exploration Readiness',
    insight: explorationInsight,
    descriptor: explorationDescriptor,
  });
  
  // Card 2: Foundation Building Momentum
  const initiativeScore = domainScores.initiative_self_direction;
  let foundationInsight = '';
  let foundationDescriptor = '';
  
  if ((signals.skill_building_active || 0) > 0 && (signals.self_starter_strong || 0) > 0) {
    foundationInsight = 'You\'re actively building skills and taking initiative. This momentum will serve you well in Year 3.';
    foundationDescriptor = 'Strong Momentum';
  } else if ((signals.skill_building_active || 0) > 0 || (signals.writing_initiative || 0) > 0 || (signals.research_initiative || 0) > 0) {
    foundationInsight = 'You\'re building foundation through various activities. Consider increasing consistency to accelerate growth.';
    foundationDescriptor = 'Building';
  } else if ((signals.skill_building_passive || 0) > 0 || (signals.situational_initiative || 0) > 0) {
    foundationInsight = 'You build foundation when needed, but could benefit from more proactive skill development.';
    foundationDescriptor = 'Slow Start';
  } else {
    foundationInsight = 'Foundation building is minimal. Start exploring activities and skills to build momentum for Year 3.';
    foundationDescriptor = 'Drifting';
  }
  
  cards.push({
    title: 'Foundation Building Momentum',
    insight: foundationInsight,
    descriptor: foundationDescriptor,
  });
  
  // Card 3: Learning Style Clarity
  const academicScore = domainScores.academic_engagement;
  let learningInsight = '';
  let learningDescriptor = '';
  
  if ((signals.subject_affinity_strong || 0) > 0 && (signals.learning_engagement_high || 0) > 0) {
    learningInsight = 'You have clear subject preferences and high engagement. Use this clarity to deepen your learning.';
    learningDescriptor = 'Clear';
  } else if ((signals.subject_affinity_moderate || 0) > 0 || (signals.learning_engagement_moderate || 0) > 0) {
    learningInsight = 'Your learning preferences are forming. Continue exploring to identify what engages you most.';
    learningDescriptor = 'Forming';
  } else if ((signals.subject_clarity_low || 0) > 0) {
    learningInsight = 'Your learning preferences are mixed. Try different subjects and activities to discover your style.';
    learningDescriptor = 'Mixed';
  } else {
    learningInsight = 'Your learning style is still unclear. Experiment with different approaches to find what works.';
    learningDescriptor = 'Unclear';
  }
  
  cards.push({
    title: 'Learning Style Clarity',
    insight: learningInsight,
    descriptor: learningDescriptor,
  });
  
  // Card 4: Social & Field Orientation
  const socialScore = domainScores.social_orientation;
  let socialInsight = '';
  let socialDescriptor = '';
  
  if ((signals.people_orientation_high || 0) > 0 || (signals.field_exposure_interest || 0) > 0) {
    socialInsight = 'You engage deeply with people and real-world contexts. Consider field exposure and social impact work.';
    socialDescriptor = 'High Orientation';
  } else if ((signals.people_orientation_moderate || 0) > 0 || (signals.field_exposure_tolerance || 0) > 0) {
    socialInsight = 'You can work with people but also value independent work. Balance both in your exploration.';
    socialDescriptor = 'Moderate';
  } else if ((signals.solo_orientation || 0) > 0 || (signals.desk_preference || 0) > 0) {
    socialInsight = 'You prefer independent, focused work over social interaction. Consider paths that value depth over breadth.';
    socialDescriptor = 'Low';
  } else {
    socialInsight = 'Your social orientation is still forming. Try both social and solo activities to discover your preference.';
    socialDescriptor = 'Avoidant';
  }
  
  cards.push({
    title: 'Social & Field Orientation',
    insight: socialInsight,
    descriptor: socialDescriptor,
  });
  
  // Card 5: Future Thinking Maturity
  const futureScore = domainScores.future_orientation;
  let futureInsight = '';
  let futureDescriptor = '';
  
  if ((signals.clarity_high || 0) > 0 && (signals.future_curiosity || 0) > 0) {
    futureInsight = 'You have good clarity about your future and think about it constructively. Use this to guide your Year 2 exploration.';
    futureDescriptor = 'Mature';
  } else if ((signals.clarity_moderate || 0) > 0 || (signals.future_neutral || 0) > 0) {
    futureInsight = 'Your future thinking is developing. Continue exploring to build clarity gradually.';
    futureDescriptor = 'Developing';
  } else if ((signals.clarity_low || 0) > 0 || (signals.future_anxiety || 0) > 0) {
    futureInsight = 'You\'re early in thinking about the future, which is normal for Year 2. Focus on exploration now, clarity will develop.';
    futureDescriptor = 'Early';
  } else {
    futureInsight = 'You avoid thinking about the future. This is okay for Year 2, but start exploring to build awareness.';
    futureDescriptor = 'Avoidant';
  }
  
  cards.push({
    title: 'Future Thinking Maturity',
    insight: futureInsight,
    descriptor: futureDescriptor,
  });
  
  return cards;
}

// =====================================================
// INTEREST SNAPSHOT GENERATION
// =====================================================

function generateInterestSnapshot(
  signals: Record<BAY2SignalId, number>
): BAY2InterestSnapshot {
  // Academic Interests
  let academicInterests = '';
  if ((signals.policy_interest || 0) > 0) {
    academicInterests = 'You engage with subjects related to society, governance, and policy.';
  } else if ((signals.content_interest || 0) > 0) {
    academicInterests = 'You engage with subjects related to writing, ideas, and communication.';
  } else if ((signals.education_interest || 0) > 0) {
    academicInterests = 'You engage with subjects related to teaching and mentoring.';
  } else if ((signals.management_interest || 0) > 0) {
    academicInterests = 'You engage with subjects related to management and leadership.';
  } else {
    academicInterests = 'Your academic interests are broad and still forming.';
  }
  
  // Exploration Activities
  let explorationActivities = '';
  if ((signals.writing_initiative || 0) > 0) {
    explorationActivities = 'You\'ve explored writing, blogging, or content creation.';
  } else if ((signals.research_initiative || 0) > 0) {
    explorationActivities = 'You\'ve explored research beyond your syllabus.';
  } else if ((signals.volunteering_initiative || 0) > 0) {
    explorationActivities = 'You\'ve explored volunteering or internships.';
  } else if ((signals.skill_learning_initiative || 0) > 0) {
    explorationActivities = 'You\'ve explored skill learning and development.';
  } else {
    explorationActivities = 'You\'re early in exploration activities. Consider trying different things.';
  }
  
  // Value-Driven Interests
  let valueDrivenInterests = '';
  if ((signals.meaning_priority || 0) > 0) {
    valueDrivenInterests = 'Meaningful work matters most to you.';
  } else if ((signals.security_priority || 0) > 0) {
    valueDrivenInterests = 'Stability and security matter most to you.';
  } else if ((signals.growth_priority || 0) > 0) {
    valueDrivenInterests = 'Growth and development matter most to you.';
  } else if ((signals.enjoyment_priority || 0) > 0) {
    valueDrivenInterests = 'Enjoyment and personal satisfaction matter most to you.';
  } else {
    valueDrivenInterests = 'Your values are still forming through exploration.';
  }
  
  // Skill-Building Interests
  let skillBuildingInterests = '';
  if ((signals.skill_building_active || 0) > 0) {
    skillBuildingInterests = 'You actively build skills and learn new things regularly.';
  } else if ((signals.skill_building_passive || 0) > 0) {
    skillBuildingInterests = 'You build skills when needed, but could be more proactive.';
  } else {
    skillBuildingInterests = 'Skill building is minimal. Start exploring skills relevant to your interests.';
  }
  
  return {
    academic_interests: academicInterests,
    exploration_activities: explorationActivities,
    value_driven_interests: valueDrivenInterests,
    skill_building_interests: skillBuildingInterests,
  };
}

// =====================================================
// READINESS INDICATORS
// =====================================================

function generateReadinessIndicators(
  domainScores: Record<BAY2DomainId, BAY2DomainScore>,
  signals: Record<BAY2SignalId, number>
): BAY2ReadinessIndicators {
  // Exploration Readiness
  const explorationScore = domainScores.exploration_curiosity.score;
  let explorationReadiness: 'High Explorer' | 'Moderate Explorer' | 'Focused' | 'Unclear' = 'Moderate Explorer';
  if (explorationScore >= 70) explorationReadiness = 'High Explorer';
  else if (explorationScore >= 50) explorationReadiness = 'Moderate Explorer';
  else if (explorationScore >= 35) explorationReadiness = 'Focused';
  else explorationReadiness = 'Unclear';
  
  // Foundation Building
  const foundationScore = domainScores.initiative_self_direction.score;
  let foundationBuilding: 'Strong Momentum' | 'Building' | 'Slow Start' | 'Drifting' = 'Building';
  if (foundationScore >= 70) foundationBuilding = 'Strong Momentum';
  else if (foundationScore >= 50) foundationBuilding = 'Building';
  else if (foundationScore >= 35) foundationBuilding = 'Slow Start';
  else foundationBuilding = 'Drifting';
  
  // Clarity Development
  const clarityScore = domainScores.future_orientation.score;
  let clarityDevelopment: 'Clear' | 'Forming' | 'Mixed' | 'Unclear' = 'Forming';
  if (clarityScore >= 70) clarityDevelopment = 'Clear';
  else if (clarityScore >= 50) clarityDevelopment = 'Forming';
  else if (clarityScore >= 35) clarityDevelopment = 'Mixed';
  else clarityDevelopment = 'Unclear';
  
  return {
    exploration_readiness: explorationReadiness,
    foundation_building: foundationBuilding,
    clarity_development: clarityDevelopment,
  };
}

// =====================================================
// PARENT SUMMARY GENERATION
// =====================================================

function generateParentSummary(
  signals: Record<BAY2SignalId, number>,
  readinessIndicators: BAY2ReadinessIndicators,
  categories: ReturnType<typeof computeCategories>
): BAY2ParentSummary {
  const bullets: string[] = [];
  
  // Based on key signals
  if ((signals.skill_building_active || 0) > 0) {
    bullets.push('Your child is actively building foundation through skills and activities.');
  }
  
  if ((signals.high_exploration || 0) > 0) {
    bullets.push('Your child is exploring broadly, which is valuable for Year 2.');
  }
  
  if ((signals.clarity_moderate || 0) > 0 || (signals.clarity_high || 0) > 0) {
    bullets.push('Your child is developing clarity about their interests and direction.');
  }
  
  if ((signals.future_anxiety || 0) > 0 || (signals.future_overwhelm || 0) > 0) {
    bullets.push('Your child may feel some anxiety about the future, which is normal for Year 2.');
  }
  
  if (bullets.length === 0) {
    bullets.push('Your child is in the exploration phase, building foundation and developing clarity.');
  }
  
  // Foundation building status
  let foundationStatus = '';
  if (readinessIndicators.foundation_building === 'Strong Momentum') {
    foundationStatus = 'Your child is building a strong foundation through active skill development and initiative.';
  } else if (readinessIndicators.foundation_building === 'Building') {
    foundationStatus = 'Your child is building foundation, with room to increase consistency.';
  } else {
    foundationStatus = 'Your child is early in foundation building. Encourage exploration and skill development.';
  }
  
  // Exploration value
  let explorationValue = '';
  if (readinessIndicators.exploration_readiness === 'High Explorer') {
    explorationValue = 'Your child is exploring broadly, which is valuable for discovering interests and building clarity.';
  } else {
    explorationValue = 'Your child is exploring selectively, which is normal. Encourage trying new things.';
  }
  
  // Clarity timeline
  let clarityTimeline = '';
  if (readinessIndicators.clarity_development === 'Clear') {
    clarityTimeline = 'Your child has good clarity for Year 2. This will help guide exploration in Year 3.';
  } else {
    clarityTimeline = 'Clarity typically develops over Year 2-3. Focus on exploration now, decisions can come later.';
  }
  
  return {
    summary_bullets: bullets,
    foundation_building_status: foundationStatus,
    exploration_value: explorationValue,
    clarity_timeline: clarityTimeline,
  };
}

// =====================================================
// ENHANCEMENT DATA GENERATION
// =====================================================

function generateExplorationTimeline(
  signals: Record<BAY2SignalId, number>
): BAY2Analytics['exploration_timeline'] {
  return {
    next_6_months: 'Focus on broad exploration: try different activities, subjects, and skills. Build breadth.',
    months_6_12: 'Start identifying patterns in what engages you. Begin narrowing to 2-3 areas of interest.',
    months_12_18: 'Deepen exploration in your areas of interest. Build skills and experiences in those areas.',
    months_18_24: 'Begin transitioning from exploration to focus. Prepare for Year 3 decision-making.',
  };
}

function generateFoundationBuildingChecklist(
  signals: Record<BAY2SignalId, number>
): BAY2Analytics['foundation_building_checklist'] {
  const skills: string[] = [];
  const activities: string[] = [];
  const experiences: string[] = [];
  const knowledge: string[] = [];
  
  if ((signals.writing_initiative || 0) > 0 || (signals.content_interest || 0) > 0) {
    skills.push('Writing and communication');
    activities.push('Start a blog or write articles');
  }
  
  if ((signals.research_initiative || 0) > 0 || (signals.policy_interest || 0) > 0) {
    skills.push('Research and analysis');
    activities.push('Conduct independent research projects');
    knowledge.push('Deepen understanding of policy/governance');
  }
  
  if ((signals.volunteering_initiative || 0) > 0 || (signals.field_exposure_interest || 0) > 0) {
    activities.push('Volunteer with NGOs or community organizations');
    experiences.push('Field exposure and ground work');
  }
  
  if ((signals.skill_learning_initiative || 0) > 0) {
    skills.push('Digital skills (data analysis, design, etc.)');
    activities.push('Take online courses or workshops');
  }
  
  if ((signals.education_interest || 0) > 0) {
    activities.push('Teaching or mentoring opportunities');
    experiences.push('Work with students or learners');
  }
  
  // Default suggestions if nothing specific
  if (skills.length === 0) {
    skills.push('Writing and communication', 'Research and analysis', 'Digital skills');
    activities.push('Start a blog', 'Volunteer', 'Take online courses');
    experiences.push('Field exposure', 'Internships', 'Networking');
    knowledge.push('Deepen subject knowledge', 'Stay updated on current affairs');
  }
  
  return {
    skills_to_explore: skills,
    activities_to_try: activities,
    experiences_to_gain: experiences,
    knowledge_to_build: knowledge,
  };
}

function generateClarityDevelopmentPath(
  signals: Record<BAY2SignalId, number>,
  readinessIndicators: BAY2ReadinessIndicators
): BAY2Analytics['clarity_development_path'] {
  let currentClarity = '';
  if (readinessIndicators.clarity_development === 'Clear') {
    currentClarity = 'You have good clarity for Year 2. Use this to guide focused exploration.';
  } else if (readinessIndicators.clarity_development === 'Forming') {
    currentClarity = 'Your clarity is forming. Continue exploring to strengthen it.';
  } else {
    currentClarity = 'Your clarity is still developing, which is normal for Year 2. Focus on exploration.';
  }
  
  return {
    current_clarity: currentClarity,
    how_clarity_develops: [
      'Through trying different activities and seeing what engages you',
      'By reflecting on what feels meaningful and what doesn\'t',
      'Through conversations with mentors, peers, and professionals',
      'By building skills and seeing what you enjoy learning',
    ],
    actions_to_increase_clarity: [
      'Try different activities and reflect on what engages you',
      'Talk to people in fields you\'re curious about',
      'Build skills in areas of interest and see what sticks',
      'Read and learn about different career paths',
      'Attend workshops, seminars, or events',
    ],
    timeline_expectations: 'Clarity typically develops gradually over Year 2-3. Don\'t rush it. Focus on exploration now.',
  };
}

// =====================================================
// MAIN ANALYTICS FUNCTION
// =====================================================

export function computeBAY2Analytics(
  responses: BAY2Responses
): BAY2Analytics {
  // 1. Calculate signals
  const signals = calculateSignals(responses);
  
  // 2. Calculate domain scores
  const domainScores = calculateDomainScores(signals);
  
  // 3. Generate insight cards
  const insightCards = generateInsightCards(domainScores, signals);
  
  // 4. Generate interest snapshot
  const interestSnapshot = generateInterestSnapshot(signals);
  
  // 5. Generate readiness indicators
  const readinessIndicators = generateReadinessIndicators(domainScores, signals);
  
  // 6. Compute categories
  const categories = computeCategories(domainScores, signals);
  
  // 7. Generate parent summary
  const parentSummary = generateParentSummary(signals, readinessIndicators, categories);
  
  // 8. Generate synthesis
  const synthesis = {
    title: 'Your Year 2 Foundation',
    bullets: [
      `You're ${readinessIndicators.exploration_readiness.toLowerCase()} with ${readinessIndicators.foundation_building.toLowerCase()} foundation building.`,
      `Your clarity is ${readinessIndicators.clarity_development.toLowerCase()}, which is normal for Year 2.`,
      'Focus on exploration and building foundation. Clarity will develop over time.',
      'Year 2 is about building, not deciding. Use this time to explore and learn.',
    ],
  };
  
  // 9. Generate enhancement data
  const explorationTimeline = generateExplorationTimeline(signals);
  const foundationChecklist = generateFoundationBuildingChecklist(signals);
  const clarityPath = generateClarityDevelopmentPath(signals, readinessIndicators);
  
  return {
    insight_cards: insightCards,
    interest_snapshot: interestSnapshot,
    synthesis,
    readiness_indicators: readinessIndicators,
    domain_scores: domainScores,
    categories,
    parent_summary: parentSummary,
    exploration_timeline: explorationTimeline,
    foundation_building_checklist: foundationChecklist,
    clarity_development_path: clarityPath,
    metadata: {
      generated_at: new Date().toISOString(),
      confidence_score: 0.85, // High confidence for deterministic logic
    },
  };
}


