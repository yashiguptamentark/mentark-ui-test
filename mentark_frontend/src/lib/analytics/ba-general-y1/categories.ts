/**
 * MENTARK — BA GENERAL YEAR 1 (CATEGORIES)
 * 
 * Category weighting and fit scoring logic.
 * Maps domain scores and signals to possibility categories.
 * Focus: Orientation and exploration for Year 1.
 */

import {
  BAY1CategoryId,
  BAY1CategoryResult,
  BAY1DomainId,
  BAY1DomainScore,
  BAY1SignalId,
} from './types';

// =====================================================
// CATEGORY DEFINITIONS
// =====================================================

export const CATEGORY_LABELS: Record<BAY1CategoryId, { label: string; one_liner: string }> = {
  government_public_service: {
    label: 'Government & Public Service',
    one_liner: 'Structured path — explore exam preparation and discipline building.',
  },
  postgraduation_academia: {
    label: 'Postgraduation & Academia',
    one_liner: 'Academic depth path — explore research and deep learning.',
  },
  content_writing_communication: {
    label: 'Content, Writing & Communication',
    one_liner: 'Creative professional path — explore writing and expression.',
  },
  policy_ngo_development: {
    label: 'Policy, NGO & Development',
    one_liner: 'Impact-driven path — explore field exposure and social engagement.',
  },
  management_transition: {
    label: 'Management & Transition Paths',
    one_liner: 'Professional transition path — explore business and management skills.',
  },
};

// =====================================================
// CATEGORY SCORING WEIGHTS
// =====================================================

interface CategoryWeight {
  domains: Partial<Record<BAY1DomainId, number>>;
  signals: Partial<Record<BAY1SignalId, number>>;
  blockers?: BAY1SignalId[];
}

const CATEGORY_WEIGHTS: Record<BAY1CategoryId, CategoryWeight> = {
  government_public_service: {
    domains: {
      structure_discipline: 0.25,
      interest_discovery: 0.20,
      social_orientation: 0.15,
      learning_style: 0.15,
      initiative_self_direction: 0.15,
      transition_adaptation: 0.10,
    },
    signals: {
      structure_comfort_very_high: 3,
      routine_preference_high: 2,
      stability_value: 3,
      commitment_ability_very_high: 2,
      discipline_level_high: 2,
      policy_passion: 2,
      social_interest_high: 1,
    },
    blockers: ['structure_comfort_low', 'flexible_schedule_preference', 'exploration_comfort_very_high'],
  },
  
  postgraduation_academia: {
    domains: {
      learning_style: 0.25,
      passion_skills_focus: 0.20,
      structure_discipline: 0.15,
      initiative_self_direction: 0.15,
      interest_discovery: 0.15,
      exploration_curiosity: 0.10,
    },
    signals: {
      learning_engagement_high: 3,
      theoretical_comfort: 3,
      reading_comfort_high: 3,
      research_passion: 3,
      academic_depth_passion: 3,
      research_skills_interest: 2,
      analytical_expression_high: 2,
      self_direction_high: 2,
    },
    blockers: ['learning_fatigue', 'reading_avoidance', 'practical_comfort'],
  },
  
  content_writing_communication: {
    domains: {
      passion_skills_focus: 0.30,
      initiative_self_direction: 0.20,
      learning_style: 0.15,
      interest_discovery: 0.15,
      social_orientation: 0.10,
      exploration_curiosity: 0.10,
    },
    signals: {
      writing_passion: 3,
      content_creation_passion: 3,
      creative_expression_high: 3,
      communication_skills_interest: 3,
      skill_building_active: 2,
      initiative_level_high: 2,
      creating_passion: 2,
    },
    blockers: ['skill_building_avoidance', 'creative_expression_low', 'initiative_level_low'],
  },
  
  policy_ngo_development: {
    domains: {
      social_orientation: 0.30,
      passion_skills_focus: 0.20,
      interest_discovery: 0.15,
      initiative_self_direction: 0.15,
      exploration_curiosity: 0.10,
      learning_style: 0.10,
    },
    signals: {
      social_interest_very_high: 3,
      impact_orientation_high: 3,
      social_impact_passion: 3,
      policy_passion: 3,
      real_world_connection_high: 2,
      discussion_comfort_very_high: 2,
      impact_value: 2,
      research_passion: 1,
    },
    blockers: ['social_interest_low', 'discussion_avoidance', 'real_world_connection_low'],
  },
  
  management_transition: {
    domains: {
      initiative_self_direction: 0.25,
      passion_skills_focus: 0.20,
      structure_discipline: 0.15,
      exploration_curiosity: 0.15,
      interest_discovery: 0.15,
      social_orientation: 0.10,
    },
    signals: {
      initiative_level_very_high: 3,
      growth_value: 3,
      organizing_passion: 3,
      leadership_skills_interest: 3,
      organizational_skills_interest: 2,
      skill_building_active: 2,
      self_direction_very_high: 2,
      planning_style_ahead: 2,
    },
    blockers: ['initiative_level_low', 'skill_building_avoidance', 'planning_style_procrastination'],
  },
};

// =====================================================
// CATEGORY SCORING FUNCTION
// =====================================================

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function calculateCategoryScore(
  categoryId: BAY1CategoryId,
  domainScores: Record<BAY1DomainId, BAY1DomainScore>,
  signals: Record<BAY1SignalId, number>
): { score: number; blocked: boolean; whyFit: string[]; whatToWatch: string[] } {
  const weights = CATEGORY_WEIGHTS[categoryId];
  
  // Calculate domain-based score
  let domainScore = 0;
  for (const [domainId, weight] of Object.entries(weights.domains)) {
    const domain = domainId as BAY1DomainId;
    domainScore += (domainScores[domain]?.score || 50) * weight;
  }
  
  // Calculate signal-based boost
  let signalBoost = 0;
  const whyFit: string[] = [];
  
  for (const [signalId, weight] of Object.entries(weights.signals)) {
    const sig = signalId as BAY1SignalId;
    const signalValue = signals[sig] || 0;
    if (signalValue > 0) {
      signalBoost += signalValue * weight * 0.5;
      
      // Add to why fit
      if (signalValue >= 2) {
        const reason = getSignalReason(sig, categoryId);
        if (reason && whyFit.length < 3) {
          whyFit.push(reason);
        }
      }
    }
  }
  
  // Check blockers
  let blocked = false;
  const whatToWatch: string[] = [];
  
  if (weights.blockers) {
    for (const blockerSignal of weights.blockers) {
      const blockerValue = signals[blockerSignal] || 0;
      if (blockerValue >= 2) {
        const warning = getBlockerWarning(blockerSignal, categoryId);
        if (warning) {
          whatToWatch.push(warning);
        }
        if (blockerValue >= 3) {
          blocked = true;
        }
      }
    }
  }
  
  // Combine scores
  const rawScore = domainScore + signalBoost;
  const normalizedScore = clamp(rawScore, 0, 100);
  
  return {
    score: Math.round(normalizedScore),
    blocked,
    whyFit,
    whatToWatch,
  };
}

// =====================================================
// SIGNAL REASON MAPPING
// =====================================================

function getSignalReason(signal: BAY1SignalId, categoryId: BAY1CategoryId): string | null {
  const reasons: Partial<Record<BAY1SignalId, Partial<Record<BAY1CategoryId, string>>>> = {
    structure_comfort_very_high: {
      government_public_service: 'Comfortable with structured environments',
    },
    routine_preference_high: {
      government_public_service: 'Can maintain consistent routines',
    },
    stability_value: {
      government_public_service: 'Values stability and predictability',
    },
    learning_engagement_high: {
      postgraduation_academia: 'Engages deeply with academic content',
    },
    theoretical_comfort: {
      postgraduation_academia: 'Comfortable with abstract concepts',
    },
    research_passion: {
      postgraduation_academia: 'Passionate about research and learning',
    },
    writing_passion: {
      content_writing_communication: 'Natural passion for writing',
    },
    content_creation_passion: {
      content_writing_communication: 'Passionate about creating content',
    },
    creative_expression_high: {
      content_writing_communication: 'Strong creative expression',
    },
    social_interest_very_high: {
      policy_ngo_development: 'Very interested in social issues',
    },
    impact_orientation_high: {
      policy_ngo_development: 'Motivated by social impact',
    },
    social_impact_passion: {
      policy_ngo_development: 'Passionate about social change',
    },
    initiative_level_very_high: {
      management_transition: 'Very high initiative and self-direction',
    },
    growth_value: {
      management_transition: 'Motivated by growth opportunities',
    },
    organizing_passion: {
      management_transition: 'Passionate about organizing and leading',
    },
  };
  
  return reasons[signal]?.[categoryId] || null;
}

// =====================================================
// BLOCKER WARNING MAPPING
// =====================================================

function getBlockerWarning(signal: BAY1SignalId, categoryId: BAY1CategoryId): string | null {
  const warnings: Partial<Record<BAY1SignalId, Partial<Record<BAY1CategoryId, string>>>> = {
    structure_comfort_low: {
      government_public_service: 'Structured paths may feel restrictive',
    },
    flexible_schedule_preference: {
      government_public_service: 'May find structured routines limiting',
    },
    exploration_comfort_very_high: {
      government_public_service: 'May find structured paths limiting',
    },
    learning_fatigue: {
      postgraduation_academia: 'Academic depth requires sustained engagement',
    },
    reading_avoidance: {
      postgraduation_academia: 'Deep reading is essential for academic paths',
    },
    practical_comfort: {
      postgraduation_academia: 'Abstract content may feel disconnected',
    },
    skill_building_avoidance: {
      content_writing_communication: 'Skill building is essential',
      management_transition: 'Skill building is crucial for transitions',
    },
    creative_expression_low: {
      content_writing_communication: 'Creative engagement is needed',
    },
    initiative_level_low: {
      content_writing_communication: 'Self-direction is crucial',
      management_transition: 'Self-direction is crucial for transitions',
    },
    social_interest_low: {
      policy_ngo_development: 'Social engagement is important',
    },
    discussion_avoidance: {
      policy_ngo_development: 'Discussion and debate are important',
    },
    real_world_connection_low: {
      policy_ngo_development: 'Real-world connection is essential',
    },
    planning_style_procrastination: {
      management_transition: 'Planning is important for transitions',
    },
  };
  
  return warnings[signal]?.[categoryId] || null;
}

// =====================================================
// CATEGORY DEMANDS
// =====================================================

function getCategoryDemands(categoryId: BAY1CategoryId): string[] {
  const demands: Record<BAY1CategoryId, string[]> = {
    government_public_service: [
      'Explore exam preparation options (UPSC, state PSC, etc.)',
      'Build consistent study routine and discipline',
      'Develop comfort with structured learning',
      'Understand hierarchy and formal systems',
    ],
    postgraduation_academia: [
      'Explore research opportunities and academic writing',
      'Develop deep subject knowledge',
      'Build relationships with professors',
      'Explore MA programs and research paths',
    ],
    content_writing_communication: [
      'Start building portfolio (blog, articles, content)',
      'Develop writing and communication skills',
      'Explore different content formats',
      'Build network in content/communication field',
    ],
    policy_ngo_development: [
      'Explore field exposure and ground work',
      'Volunteer with NGOs or community organizations',
      'Develop understanding of social issues',
      'Build network in policy/NGO sector',
    ],
    management_transition: [
      'Explore business and management skills',
      'Build analytical and operational skills',
      'Explore MBA or professional degree options',
      'Build network in business/management field',
    ],
  };
  
  return demands[categoryId];
}

// =====================================================
// PARENT CONVERSATION POINTS
// =====================================================

function getParentConversationPoints(categoryId: BAY1CategoryId): string[] {
  const points: Record<BAY1CategoryId, string[]> = {
    government_public_service: [
      'This path offers long-term stability which aligns with my values',
      'Year 1 is about exploration, not commitment - I\'m testing if exam preparation fits me',
      'The timeline is 1-3 years to clear exams, then stable career',
      'I\'m building discipline and subject knowledge that helps in any path',
      'Skills built here (discipline, routine, patience) transfer to other paths',
    ],
    postgraduation_academia: [
      'This path builds deep expertise that becomes valuable over time',
      'Year 1 is about exploration - I\'m discovering if academic depth energizes me',
      'The timeline is 2-4 years before income stabilizes (MA → PhD → teaching/research)',
      'I\'m building research and analytical skills that help in any path',
      'Academic depth opens doors to teaching, research, and policy work',
    ],
    content_writing_communication: [
      'This path offers creative and professional opportunities',
      'Year 1 is about exploration - I\'m testing if writing and content creation fit me',
      'The timeline varies - some start earning early, others build portfolio first',
      'I\'m building communication and creative skills that help in any path',
      'Portfolio and skills matter more than credentials in this field',
    ],
    policy_ngo_development: [
      'This path offers meaningful work and social impact',
      'Year 1 is about exploration - I\'m discovering if field work and social engagement fit me',
      'The timeline involves field exposure, then MA/MSW, then career building',
      'I\'m building understanding of social issues that helps in any path',
      'Impact work offers fulfillment, though financial growth may be slower',
    ],
    management_transition: [
      'This path offers professional growth and business opportunities',
      'Year 1 is about exploration - I\'m testing if business and management skills fit me',
      'The timeline involves skill building, then MBA or direct entry, then career growth',
      'I\'m building analytical and organizational skills that help in any path',
      'Business skills are valuable across industries and roles',
    ],
  };
  
  return points[categoryId];
}

// =====================================================
// MAIN COMPUTE FUNCTION
// =====================================================

export function computeCategories(
  domainScores: Record<BAY1DomainId, BAY1DomainScore>,
  signals: Record<BAY1SignalId, number>
): BAY1CategoryResult[] {
  const results: BAY1CategoryResult[] = [];
  
  for (const categoryId of Object.keys(CATEGORY_LABELS) as BAY1CategoryId[]) {
    const { score, blocked, whyFit, whatToWatch } = calculateCategoryScore(
      categoryId,
      domainScores,
      signals
    );
    
    // Skip if blocked
    if (blocked && score < 50) continue;
    
    const categoryLabel = CATEGORY_LABELS[categoryId];
    const demands = getCategoryDemands(categoryId);
    
    // Determine alignment
    let alignment: 'strong' | 'moderate' | 'exploratory' = 'exploratory';
    if (score >= 70) alignment = 'strong';
    else if (score >= 50) alignment = 'moderate';
    
    // Fill whyFit if empty
    const finalWhyFit = whyFit.length > 0 
      ? whyFit 
      : ['Your profile shows exploratory fit with this path. Continue exploring to build clarity.'];
    
    // Generate passion/skills alignment
    const passionSkillsAlignment: string[] = [];
    if ((signals.policy_passion || 0) > 0 && categoryId === 'government_public_service') {
      passionSkillsAlignment.push('Policy interest aligns with this path');
    }
    if ((signals.research_passion || 0) > 0 && categoryId === 'postgraduation_academia') {
      passionSkillsAlignment.push('Research passion aligns with this path');
    }
    if ((signals.writing_passion || 0) > 0 && categoryId === 'content_writing_communication') {
      passionSkillsAlignment.push('Writing passion aligns with this path');
    }
    if ((signals.social_impact_passion || 0) > 0 && categoryId === 'policy_ngo_development') {
      passionSkillsAlignment.push('Social impact passion aligns with this path');
    }
    if ((signals.organizing_passion || 0) > 0 && categoryId === 'management_transition') {
      passionSkillsAlignment.push('Organizing passion aligns with this path');
    }
    
    // Generate exploration activities
    const explorationActivities: string[] = [];
    if (categoryId === 'government_public_service') {
      explorationActivities.push('Attend exam preparation workshops', 'Try structured study routines', 'Read about government systems');
    } else if (categoryId === 'postgraduation_academia') {
      explorationActivities.push('Conduct independent research', 'Attend academic seminars', 'Read academic papers');
    } else if (categoryId === 'content_writing_communication') {
      explorationActivities.push('Start a blog or write articles', 'Create content (videos, podcasts)', 'Join writing groups');
    } else if (categoryId === 'policy_ngo_development') {
      explorationActivities.push('Volunteer with NGOs', 'Attend policy discussions', 'Read about social issues');
    } else if (categoryId === 'management_transition') {
      explorationActivities.push('Take business courses', 'Join business clubs', 'Read about management');
    }
    
    results.push({
      id: categoryId,
      label: categoryLabel.label,
      one_liner: categoryLabel.one_liner,
      alignment,
      alignmentScore: score,
      why_fit: finalWhyFit,
      what_demands: demands,
      what_to_watch: whatToWatch,
      passion_skills_alignment: passionSkillsAlignment.length > 0 ? passionSkillsAlignment : undefined,
      exploration_activities: explorationActivities,
      parent_conversation_points: getParentConversationPoints(categoryId),
    });
  }
  
  // Sort by score (descending)
  results.sort((a, b) => b.alignmentScore - a.alignmentScore);
  
  return results;
}

