/**
 * MENTARK — BA GENERAL YEAR 1 (ENGINE)
 * 
 * Core analytics engine for BA Y1 students.
 * Computes domain scores, insight cards, and readiness indicators.
 * Focus: Orientation, interest discovery, passion identification, skills focus, foundation building.
 */

import {
  BAY1Responses,
  BAY1DomainId,
  BAY1DomainScore,
  BAY1SignalId,
  BAY1InsightCard,
  BAY1InterestSnapshot,
  BAY1ReadinessIndicators,
  BAY1ParentSummary,
  BAY1Analytics,
} from './types';
import { baY1Questions } from './questions';
import { SIGNAL_TO_DOMAIN, SIGNAL_WEIGHTS, getDomainBand } from './signals';
import { computeCategories } from './categories';

// =====================================================
// SIGNAL CALCULATION
// =====================================================

export function calculateSignals(
  responses: BAY1Responses
): Record<BAY1SignalId, number> {
  const signals: Partial<Record<BAY1SignalId, number>> = {};
  
  // Process each response
  for (const question of baY1Questions) {
    const response = responses[question.id];
    if (!response) continue;
    
    // Handle multi-select
    const selectedOptions = Array.isArray(response) ? response : [response];
    
    for (const optionId of selectedOptions) {
      const option = question.options.find(o => o.id === optionId);
      if (!option) continue;
      
      // Add signal impacts
      for (const [signalId, impact] of Object.entries(option.signalImpacts)) {
        const sig = signalId as BAY1SignalId;
        signals[sig] = (signals[sig] || 0) + impact;
      }
    }
  }
  
  return signals as Record<BAY1SignalId, number>;
}

// =====================================================
// DOMAIN SCORING
// =====================================================

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function calculateDomainScores(
  signals: Record<BAY1SignalId, number>
): Record<BAY1DomainId, BAY1DomainScore> {
  const domainRawScores: Record<BAY1DomainId, number> = {
    interest_discovery: 0,
    learning_style: 0,
    transition_adaptation: 0,
    exploration_curiosity: 0,
    initiative_self_direction: 0,
    social_orientation: 0,
    structure_discipline: 0,
    passion_skills_focus: 0,
  };
  
  const domainSignals: Record<BAY1DomainId, Partial<Record<BAY1SignalId, number>>> = {
    interest_discovery: {},
    learning_style: {},
    transition_adaptation: {},
    exploration_curiosity: {},
    initiative_self_direction: {},
    social_orientation: {},
    structure_discipline: {},
    passion_skills_focus: {},
  };
  
  // Aggregate signals into domains
  for (const [signalId, value] of Object.entries(signals)) {
    const sig = signalId as BAY1SignalId;
    const domain = SIGNAL_TO_DOMAIN[sig];
    if (!domain) continue;
    
    const weight = SIGNAL_WEIGHTS[sig] || 0;
    domainRawScores[domain] += value * weight;
    domainSignals[domain][sig] = value;
  }
  
  // Normalize to 0-100 scale (base 50, range -50 to +50)
  const BASE_SCORE = 50;
  
  const result: Record<BAY1DomainId, BAY1DomainScore> = {} as Record<BAY1DomainId, BAY1DomainScore>;
  
  for (const domain of Object.keys(domainRawScores) as BAY1DomainId[]) {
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
  domainScores: Record<BAY1DomainId, BAY1DomainScore>,
  signals: Record<BAY1SignalId, number>
): BAY1InsightCard[] {
  const cards: BAY1InsightCard[] = [];
  
  // Card 1: Interest Discovery
  const interestScore = domainScores.interest_discovery;
  let interestInsight = '';
  let interestDescriptor = '';
  
  if ((signals.subject_affinity_early || 0) > 0 && (signals.ba_understanding_high || 0) > 0) {
    interestInsight = 'You have clear subject preferences and understand what BA General offers. Use this clarity to guide your exploration.';
    interestDescriptor = 'Clear Interests';
  } else if ((signals.subject_affinity_moderate || 0) > 0 || (signals.ba_understanding_moderate || 0) > 0) {
    interestInsight = 'Your interests are forming. Continue exploring different subjects to discover what engages you most.';
    interestDescriptor = 'Forming Interests';
  } else if ((signals.subject_clarity_low || 0) > 0 || (signals.ba_understanding_low || 0) > 0) {
    interestInsight = 'Your interests are still developing, which is normal for Year 1. Try different subjects and activities to discover your style.';
    interestDescriptor = 'Developing Interests';
  } else {
    interestInsight = 'Your interests are still unclear. Year 1 is perfect for exploration - try different things without pressure.';
    interestDescriptor = 'Exploring';
  }
  
  cards.push({
    title: 'Interest Discovery',
    insight: interestInsight,
    descriptor: interestDescriptor,
  });
  
  // Card 2: Transition Readiness
  const transitionScore = domainScores.transition_adaptation;
  let transitionInsight = '';
  let transitionDescriptor = '';
  
  if ((signals.transition_smooth || 0) > 0 && (signals.academic_confidence_high || 0) > 0) {
    transitionInsight = 'You\'ve adapted well to college life. Use this confidence to explore and build foundation.';
    transitionDescriptor = 'Smooth Transition';
  } else if ((signals.transition_manageable || 0) > 0 || (signals.academic_confidence_moderate || 0) > 0) {
    transitionInsight = 'You\'re managing the transition well. Continue building confidence through exploration and skill building.';
    transitionDescriptor = 'Managing Well';
  } else if ((signals.transition_challenging || 0) > 0 || (signals.academic_confidence_low || 0) > 0) {
    transitionInsight = 'The transition feels challenging, which is normal. Focus on building basic habits and seeking support when needed.';
    transitionDescriptor = 'Challenging';
  } else {
    transitionInsight = 'The transition feels overwhelming. Remember this is normal for Year 1. Take it step by step and seek support.';
    transitionDescriptor = 'Struggling';
  }
  
  cards.push({
    title: 'Transition & Adaptation',
    insight: transitionInsight,
    descriptor: transitionDescriptor,
  });
  
  // Card 3: Passion & Skills Focus
  const passionScore = domainScores.passion_skills_focus;
  let passionInsight = '';
  let passionDescriptor = '';
  
  if ((signals.passion_identification_clear || 0) > 0 && (signals.skills_focus_clear || 0) > 0) {
    passionInsight = 'You have clear passions and know what skills to focus on. Use this clarity to guide your Year 1 exploration.';
    passionDescriptor = 'Clear Focus';
  } else if ((signals.passion_identification_moderate || 0) > 0 || (signals.skills_focus_moderate || 0) > 0) {
    passionInsight = 'Your passions and skills focus are forming. Continue exploring to identify what energizes you most.';
    passionDescriptor = 'Forming';
  } else if ((signals.passion_identification_unclear || 0) > 0 || (signals.skills_focus_unclear || 0) > 0) {
    passionInsight = 'Your passions and skills focus are still developing. Year 1 is perfect for trying different things to discover what you love.';
    passionDescriptor = 'Mixed';
  } else {
    passionInsight = 'Your passions and skills focus are still unclear. This is normal for Year 1. Focus on exploration without pressure.';
    passionDescriptor = 'Unclear';
  }
  
  cards.push({
    title: 'Passion & Skills Focus',
    insight: passionInsight,
    descriptor: passionDescriptor,
  });
  
  // Card 4: Exploration Readiness
  const explorationScore = domainScores.exploration_curiosity;
  let explorationInsight = '';
  let explorationDescriptor = '';
  
  if ((signals.exploration_comfort_very_high || 0) > 0 && (signals.curiosity_level_very_high || 0) > 0) {
    explorationInsight = 'You naturally explore and are very curious. Year 1 is perfect for trying many things and building breadth.';
    explorationDescriptor = 'High Explorer';
  } else if ((signals.exploration_comfort_high || 0) > 0 || (signals.curiosity_level_high || 0) > 0) {
    explorationInsight = 'You enjoy exploring and are curious. Use Year 1 to try different activities and discover your interests.';
    explorationDescriptor = 'Moderate Explorer';
  } else if ((signals.focused_exploration_preference || 0) > 0) {
    explorationInsight = 'You prefer focused exploration over broad experimentation. Consider narrowing to 1-2 areas of interest.';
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
  
  // Card 5: Foundation Building
  const initiativeScore = domainScores.initiative_self_direction;
  let foundationInsight = '';
  let foundationDescriptor = '';
  
  if ((signals.skill_building_active || 0) > 0 && (signals.initiative_level_very_high || 0) > 0) {
    foundationInsight = 'You\'re actively building skills and taking initiative. This momentum will serve you well throughout college.';
    foundationDescriptor = 'Strong Momentum';
  } else if ((signals.skill_building_active || 0) > 0 || (signals.initiative_level_high || 0) > 0) {
    foundationInsight = 'You\'re building foundation through various activities. Consider increasing consistency to accelerate growth.';
    foundationDescriptor = 'Building';
  } else if ((signals.skill_building_moderate || 0) > 0 || (signals.initiative_level_moderate || 0) > 0) {
    foundationInsight = 'You build foundation when needed, but could benefit from more proactive skill development.';
    foundationDescriptor = 'Slow Start';
  } else {
    foundationInsight = 'Foundation building is minimal. Start exploring activities and skills to build momentum.';
    foundationDescriptor = 'Drifting';
  }
  
  cards.push({
    title: 'Foundation Building',
    insight: foundationInsight,
    descriptor: foundationDescriptor,
  });
  
  return cards;
}

// =====================================================
// INTEREST SNAPSHOT GENERATION
// =====================================================

function generateInterestSnapshot(
  signals: Record<BAY1SignalId, number>
): BAY1InterestSnapshot {
  // Academic Interests
  let academicInterests = '';
  if ((signals.subject_affinity_early || 0) > 0) {
    academicInterests = 'You\'re discovering subjects that feel natural to you. Continue exploring to identify your strongest interests.';
  } else {
    academicInterests = 'Your academic interests are still forming. Year 1 is perfect for exploring different subjects.';
  }
  
  // Passion Areas
  let passionAreas = '';
  const passions: string[] = [];
  if ((signals.writing_passion || 0) > 0) passions.push('writing');
  if ((signals.reading_passion || 0) > 0) passions.push('reading');
  if ((signals.debating_passion || 0) > 0) passions.push('debating');
  if ((signals.organizing_passion || 0) > 0) passions.push('organizing');
  if ((signals.creating_passion || 0) > 0) passions.push('creating');
  if ((signals.research_passion || 0) > 0) passions.push('research');
  if ((signals.teaching_passion || 0) > 0) passions.push('teaching');
  if ((signals.social_impact_passion || 0) > 0) passions.push('social impact');
  if ((signals.policy_passion || 0) > 0) passions.push('policy');
  if ((signals.content_creation_passion || 0) > 0) passions.push('content creation');
  if ((signals.academic_depth_passion || 0) > 0) passions.push('academic depth');
  
  if (passions.length > 0) {
    passionAreas = `You're drawn to: ${passions.slice(0, 3).join(', ')}${passions.length > 3 ? ', and more' : ''}.`;
  } else {
    passionAreas = 'Your passions are still forming. Year 1 is perfect for discovering what energizes you.';
  }
  
  // Skills Focus
  let skillsFocus = '';
  const skills: string[] = [];
  if ((signals.communication_skills_interest || 0) > 0) skills.push('communication');
  if ((signals.research_skills_interest || 0) > 0) skills.push('research');
  if ((signals.leadership_skills_interest || 0) > 0) skills.push('leadership');
  if ((signals.organizational_skills_interest || 0) > 0) skills.push('organization');
  if ((signals.practical_skills_interest || 0) > 0) skills.push('practical application');
  if ((signals.theoretical_skills_interest || 0) > 0) skills.push('theoretical analysis');
  
  if (skills.length > 0) {
    skillsFocus = `You want to focus on: ${skills.slice(0, 3).join(', ')}${skills.length > 3 ? ', and more' : ''}.`;
  } else {
    skillsFocus = 'Your skills focus is still forming. Explore different skills to discover what you enjoy building.';
  }
  
  // Expression Preferences
  let expressionPreferences = '';
  if ((signals.writing_passion || 0) > 0 && (signals.creative_expression_high || 0) > 0) {
    expressionPreferences = 'You express yourself through writing and creative work.';
  } else if ((signals.debating_passion || 0) > 0 && (signals.discussion_comfort_very_high || 0) > 0) {
    expressionPreferences = 'You express yourself through discussion and debate.';
  } else if ((signals.analytical_expression_high || 0) > 0) {
    expressionPreferences = 'You express yourself through analysis and research.';
  } else {
    expressionPreferences = 'Your expression preferences are still forming. Try different forms of expression.';
  }
  
  // Real-World Connection
  let realWorldConnection = '';
  if ((signals.real_world_connection_high || 0) > 0 && (signals.social_interest_very_high || 0) > 0) {
    realWorldConnection = 'You strongly connect learning to real-world issues and social impact.';
  } else if ((signals.real_world_connection_moderate || 0) > 0) {
    realWorldConnection = 'You connect learning to real-world applications.';
  } else {
    realWorldConnection = 'Your real-world connection is still forming. Explore activities that connect to real issues.';
  }
  
  // Exploration Activities
  let explorationActivities = '';
  if ((signals.skill_building_active || 0) > 0) {
    explorationActivities = 'You\'re actively exploring through skill building and learning.';
  } else if ((signals.research_initiative || 0) > 0) {
    explorationActivities = 'You\'re exploring through research and independent learning.';
  } else if ((signals.try_it_out_initiative || 0) > 0) {
    explorationActivities = 'You\'re exploring by trying different activities.';
  } else {
    explorationActivities = 'You\'re early in exploration. Consider trying different activities and skills.';
  }
  
  return {
    academic_interests: academicInterests,
    passion_areas: passionAreas,
    skills_focus: skillsFocus,
    expression_preferences: expressionPreferences,
    real_world_connection: realWorldConnection,
    exploration_activities: explorationActivities,
  };
}

// =====================================================
// READINESS INDICATORS
// =====================================================

function generateReadinessIndicators(
  domainScores: Record<BAY1DomainId, BAY1DomainScore>,
  signals: Record<BAY1SignalId, number>
): BAY1ReadinessIndicators {
  // Transition Readiness
  const transitionScore = domainScores.transition_adaptation.score;
  let transitionReadiness: 'Smooth Transition' | 'Managing Well' | 'Challenging' | 'Struggling' = 'Managing Well';
  if (transitionScore >= 70) transitionReadiness = 'Smooth Transition';
  else if (transitionScore >= 50) transitionReadiness = 'Managing Well';
  else if (transitionScore >= 35) transitionReadiness = 'Challenging';
  else transitionReadiness = 'Struggling';
  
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
  
  // Passion & Skills Clarity
  const passionScore = domainScores.passion_skills_focus.score;
  let passionSkillsClarity: 'Clear Focus' | 'Forming' | 'Mixed' | 'Unclear' = 'Forming';
  if (passionScore >= 70) passionSkillsClarity = 'Clear Focus';
  else if (passionScore >= 50) passionSkillsClarity = 'Forming';
  else if (passionScore >= 35) passionSkillsClarity = 'Mixed';
  else passionSkillsClarity = 'Unclear';
  
  return {
    transition_readiness: transitionReadiness,
    exploration_readiness: explorationReadiness,
    foundation_building: foundationBuilding,
    passion_skills_clarity: passionSkillsClarity,
  };
}

// =====================================================
// PARENT SUMMARY GENERATION
// =====================================================

function generateParentSummary(
  signals: Record<BAY1SignalId, number>,
  readinessIndicators: BAY1ReadinessIndicators,
  categories: ReturnType<typeof computeCategories>
): BAY1ParentSummary {
  const bullets: string[] = [];
  
  // Based on key signals
  if ((signals.skill_building_active || 0) > 0) {
    bullets.push('Your child is actively building foundation through skills and activities.');
  }
  
  if ((signals.exploration_comfort_very_high || 0) > 0 || (signals.exploration_comfort_high || 0) > 0) {
    bullets.push('Your child is exploring broadly, which is valuable for Year 1.');
  }
  
  if ((signals.passion_identification_clear || 0) > 0 || (signals.skills_focus_clear || 0) > 0) {
    bullets.push('Your child has identified clear passions and skills to focus on.');
  }
  
  if ((signals.future_anxiety_high || 0) > 0) {
    bullets.push('Your child may feel some anxiety about the future, which is normal for Year 1.');
  }
  
  if (bullets.length === 0) {
    bullets.push('Your child is in the orientation phase, exploring interests and building foundation.');
  }
  
  // Passion & Skills Identified
  const passions: string[] = [];
  if ((signals.writing_passion || 0) > 0) passions.push('writing');
  if ((signals.reading_passion || 0) > 0) passions.push('reading');
  if ((signals.debating_passion || 0) > 0) passions.push('debating');
  if ((signals.organizing_passion || 0) > 0) passions.push('organizing');
  if ((signals.creating_passion || 0) > 0) passions.push('creating');
  if ((signals.research_passion || 0) > 0) passions.push('research');
  if ((signals.teaching_passion || 0) > 0) passions.push('teaching');
  if ((signals.social_impact_passion || 0) > 0) passions.push('social impact');
  if ((signals.policy_passion || 0) > 0) passions.push('policy');
  if ((signals.content_creation_passion || 0) > 0) passions.push('content creation');
  if ((signals.academic_depth_passion || 0) > 0) passions.push('academic depth');
  
  const passionSkillsIdentified = passions.length > 0 
    ? passions.slice(0, 3)
    : [];
  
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
  if (readinessIndicators.passion_skills_clarity === 'Clear Focus') {
    clarityTimeline = 'Your child has good clarity for Year 1. This will help guide exploration in Year 2.';
  } else {
    clarityTimeline = 'Clarity typically develops over Year 1-2. Focus on exploration now, decisions can come later.';
  }
  
  return {
    summary_bullets: bullets,
    passion_skills_identified: passionSkillsIdentified,
    foundation_building_status: foundationStatus,
    exploration_value: explorationValue,
    clarity_timeline: clarityTimeline,
  };
}

// =====================================================
// ENHANCEMENT DATA GENERATION
// =====================================================

function generatePassionSkillsFocus(
  signals: Record<BAY1SignalId, number>
): BAY1Analytics['passion_skills_focus'] {
  const identifiedPassions: string[] = [];
  if ((signals.writing_passion || 0) > 0) identifiedPassions.push('Writing & Content Creation');
  if ((signals.reading_passion || 0) > 0) identifiedPassions.push('Reading & Research');
  if ((signals.debating_passion || 0) > 0) identifiedPassions.push('Debating & Discussion');
  if ((signals.organizing_passion || 0) > 0) identifiedPassions.push('Organizing & Leadership');
  if ((signals.creating_passion || 0) > 0) identifiedPassions.push('Creating & Expression');
  if ((signals.research_passion || 0) > 0) identifiedPassions.push('Research & Analysis');
  if ((signals.teaching_passion || 0) > 0) identifiedPassions.push('Teaching & Mentoring');
  if ((signals.social_impact_passion || 0) > 0) identifiedPassions.push('Social Impact & Change');
  if ((signals.policy_passion || 0) > 0) identifiedPassions.push('Policy & Governance');
  if ((signals.content_creation_passion || 0) > 0) identifiedPassions.push('Content Creation & Communication');
  if ((signals.academic_depth_passion || 0) > 0) identifiedPassions.push('Academic Depth & Learning');
  
  const skillsToExplore: string[] = [];
  if ((signals.communication_skills_interest || 0) > 0) skillsToExplore.push('Writing, speaking, presentation');
  if ((signals.research_skills_interest || 0) > 0) skillsToExplore.push('Research methods, data analysis');
  if ((signals.leadership_skills_interest || 0) > 0) skillsToExplore.push('Leadership, team management');
  if ((signals.organizational_skills_interest || 0) > 0) skillsToExplore.push('Organization, planning, project management');
  if ((signals.practical_skills_interest || 0) > 0) skillsToExplore.push('Practical application, hands-on work');
  if ((signals.theoretical_skills_interest || 0) > 0) skillsToExplore.push('Theoretical analysis, critical thinking');
  
  const activitiesToTry: string[] = [];
  if ((signals.writing_passion || 0) > 0) activitiesToTry.push('Start a blog or write articles');
  if ((signals.research_passion || 0) > 0) activitiesToTry.push('Conduct independent research projects');
  if ((signals.debating_passion || 0) > 0) activitiesToTry.push('Join debate club or discussion groups');
  if ((signals.organizing_passion || 0) > 0) activitiesToTry.push('Organize events or lead projects');
  if ((signals.social_impact_passion || 0) > 0) activitiesToTry.push('Volunteer with NGOs or community organizations');
  if ((signals.content_creation_passion || 0) > 0) activitiesToTry.push('Create content (videos, podcasts, articles)');
  
  const howToBuild: string[] = [
    'Start with small projects to test your interest',
    'Seek feedback from mentors and peers',
    'Build a portfolio of your work',
    'Connect with others who share your passions',
    'Take online courses or workshops',
    'Practice consistently to build skills',
  ];
  
  // Default suggestions if nothing specific
  if (identifiedPassions.length === 0) {
    identifiedPassions.push('Still exploring - try different activities');
  }
  if (skillsToExplore.length === 0) {
    skillsToExplore.push('Writing and communication', 'Research and analysis', 'Digital skills');
  }
  if (activitiesToTry.length === 0) {
    activitiesToTry.push('Start a blog', 'Volunteer', 'Take online courses', 'Join clubs or societies');
  }
  
  return {
    identified_passions: identifiedPassions,
    skills_to_explore: skillsToExplore,
    activities_to_try: activitiesToTry,
    how_to_build: howToBuild,
  };
}

function generateExplorationRoadmap(
  signals: Record<BAY1SignalId, number>
): BAY1Analytics['exploration_roadmap'] {
  const year1Exploration: string[] = [
    'Try different subjects and see what engages you',
    'Explore various activities (clubs, volunteering, projects)',
    'Build different skills and see what you enjoy',
    'Talk to seniors, professors, and professionals',
    'Attend workshops, seminars, and events',
    'Read and learn about different career paths',
  ];
  
  const howToExploreEffectively: string[] = [
    'Start with curiosity, not commitment',
    'Try things for 2-3 months before deciding',
    'Reflect on what energizes you vs what drains you',
    'Keep a journal of your experiences',
    'Seek feedback from mentors and peers',
    'Don\'t feel pressured to choose yet',
  ];
  
  const whatNotToWorryAbout: string[] = [
    'Choosing a specific career path',
    'Having everything figured out',
    'Comparing yourself to others',
    'Making perfect decisions',
    'Having all the answers',
  ];
  
  return {
    year_1_exploration: year1Exploration,
    how_to_explore_effectively: howToExploreEffectively,
    what_not_to_worry_about: whatNotToWorryAbout,
    when_to_start_narrowing: 'End of Year 1 or early Year 2, after 6-9 months of exploration',
  };
}

function generateFoundationBuildingChecklist(
  signals: Record<BAY1SignalId, number>
): BAY1Analytics['foundation_building_checklist'] {
  const studyHabits: string[] = [
    'Develop consistent reading habits',
    'Practice note-taking and summarization',
    'Build critical thinking through questioning',
    'Create a study schedule that works for you',
    'Learn to manage time and deadlines',
  ];
  
  const skillsToBuild: string[] = [];
  if ((signals.communication_skills_interest || 0) > 0) skillsToBuild.push('Writing and communication');
  if ((signals.research_skills_interest || 0) > 0) skillsToBuild.push('Research and analysis');
  if ((signals.leadership_skills_interest || 0) > 0) skillsToBuild.push('Leadership and organization');
  if ((signals.practical_skills_interest || 0) > 0) skillsToBuild.push('Practical application');
  if (skillsToBuild.length === 0) {
    skillsToBuild.push('Writing and communication', 'Research and analysis', 'Digital skills', 'Critical thinking');
  }
  
  const resourcesToLeverage: string[] = [
    'Library resources and databases',
    'Professors and academic advisors',
    'Senior students and mentors',
    'Online courses and workshops',
    'Clubs, societies, and student organizations',
    'Internship and volunteering opportunities',
  ];
  
  const academicConfidenceBuilding: string[] = [
    'Start with subjects you enjoy',
    'Build small wins through consistent effort',
    'Seek help when needed',
    'Practice regularly to build competence',
    'Celebrate progress, not just outcomes',
  ];
  
  return {
    study_habits_to_develop: studyHabits,
    skills_to_build: skillsToBuild,
    resources_to_leverage: resourcesToLeverage,
    academic_confidence_building: academicConfidenceBuilding,
  };
}

function generateTransitionSupport(
  signals: Record<BAY1SignalId, number>
): BAY1Analytics['transition_support'] {
  return {
    school_vs_college: [
      'College requires more independence and self-direction',
      'Learning is more discussion-based and less rote',
      'You have more freedom to explore and choose',
      'Academic work is deeper and more analytical',
    ],
    common_challenges: [
      'Adjusting to independent learning',
      'Managing time and deadlines',
      'Building social connections',
      'Dealing with academic pressure',
      'Finding your place and identity',
    ],
    adaptation_timeline: 'Most students adapt within 3-6 months. Be patient with yourself.',
  };
}

// =====================================================
// MAIN ANALYTICS FUNCTION
// =====================================================

export function computeBAY1Analytics(
  responses: BAY1Responses
): BAY1Analytics {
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
    title: 'Your Year 1 Foundation',
    bullets: [
      `You're ${readinessIndicators.transition_readiness.toLowerCase()} with ${readinessIndicators.exploration_readiness.toLowerCase()} exploration.`,
      `Your passion & skills clarity is ${readinessIndicators.passion_skills_clarity.toLowerCase()}, which is normal for Year 1.`,
      'Focus on exploration and building foundation. Clarity will develop over time.',
      'Year 1 is about discovery, not decisions. Use this time to explore and learn.',
    ],
  };
  
  // 9. Generate enhancement data
  const passionSkillsFocus = generatePassionSkillsFocus(signals);
  const explorationRoadmap = generateExplorationRoadmap(signals);
  const foundationChecklist = generateFoundationBuildingChecklist(signals);
  const transitionSupport = generateTransitionSupport(signals);
  
  return {
    insight_cards: insightCards,
    interest_snapshot: interestSnapshot,
    synthesis,
    readiness_indicators: readinessIndicators,
    domain_scores: domainScores,
    categories,
    parent_summary: parentSummary,
    passion_skills_focus: passionSkillsFocus,
    exploration_roadmap: explorationRoadmap,
    foundation_building_checklist: foundationChecklist,
    transition_support: transitionSupport,
    metadata: {
      generated_at: new Date().toISOString(),
      confidence_score: 0.85, // High confidence for deterministic logic
    },
  };
}

