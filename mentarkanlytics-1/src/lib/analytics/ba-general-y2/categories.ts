/**
 * MENTARK — BA GENERAL YEAR 2 (CATEGORIES)
 * 
 * Category weighting and fit scoring logic.
 * Maps domain scores and signals to possibility categories.
 * Focus: Exploration and foundation building for Year 2.
 */

import {
  BAY2CategoryId,
  BAY2CategoryResult,
  BAY2DomainId,
  BAY2DomainScore,
  BAY2SignalId,
} from './types';

// =====================================================
// CATEGORY DEFINITIONS
// =====================================================

export const CATEGORY_LABELS: Record<BAY2CategoryId, { label: string; one_liner: string }> = {
  government_public_service: {
    label: 'Government & Public Service',
    one_liner: 'Structured path — start exploring exam preparation and discipline building.',
  },
  postgraduation_academia: {
    label: 'Postgraduation & Academia',
    one_liner: 'Academic depth path — build foundation through research and learning.',
  },
  content_writing_communication: {
    label: 'Content, Writing & Communication',
    one_liner: 'Creative professional path — start building portfolio and expression skills.',
  },
  policy_ngo_development: {
    label: 'Policy, NGO & Development',
    one_liner: 'Impact-driven path — explore field exposure and social engagement.',
  },
  management_transition: {
    label: 'Management & Transition Paths',
    one_liner: 'Professional transition path — build skills for business/management roles.',
  },
};

// =====================================================
// CATEGORY SCORING WEIGHTS
// =====================================================

interface CategoryWeight {
  domains: Partial<Record<BAY2DomainId, number>>;
  signals: Partial<Record<BAY2SignalId, number>>;
  blockers?: BAY2SignalId[];
}

const CATEGORY_WEIGHTS: Record<BAY2CategoryId, CategoryWeight> = {
  government_public_service: {
    domains: {
      structure_discipline: 0.30,
      future_orientation: 0.20,
      social_orientation: 0.15,
      academic_engagement: 0.20,
      initiative_self_direction: 0.15,
    },
    signals: {
      exam_comfort: 3,
      routine_stability_high: 2,
      stability_preference: 3,
      hierarchy_comfort: 2,
      long_term_goal_comfort: 2,
      external_structure_preference: 2,
      security_focus: 2,
      policy_interest: 1,
    },
    blockers: ['exam_stress', 'hierarchy_resistance', 'high_exploration'],
  },
  
  postgraduation_academia: {
    domains: {
      academic_engagement: 0.30,
      structure_discipline: 0.20,
      initiative_self_direction: 0.20,
      interest_affinity: 0.20,
      exploration_curiosity: 0.10,
    },
    signals: {
      learning_engagement_high: 3,
      theoretical_comfort: 3,
      research_initiative: 3,
      depth_learning_preference: 2,
      curiosity_driven: 2,
      self_learning_preference: 2,
      writing_initiative: 2,
    },
    blockers: ['learning_fatigue', 'practical_comfort', 'skill_avoidance'],
  },
  
  content_writing_communication: {
    domains: {
      academic_engagement: 0.25,
      initiative_self_direction: 0.25,
      interest_affinity: 0.25,
      social_orientation: 0.15,
      exploration_curiosity: 0.10,
    },
    signals: {
      writing_initiative: 3,
      content_interest: 3,
      creative_consistency: 2,
      self_starter_strong: 2,
      expressive_identity: 2,
      sharing_learning_preference: 2,
      extracurricular_engagement: 2,
    },
    blockers: ['skill_avoidance', 'creative_low', 'initiative_low'],
  },
  
  policy_ngo_development: {
    domains: {
      social_orientation: 0.30,
      academic_engagement: 0.20,
      future_orientation: 0.20,
      initiative_self_direction: 0.15,
      interest_affinity: 0.15,
    },
    signals: {
      impact_orientation: 3,
      field_exposure_interest: 3,
      people_orientation_high: 2,
      policy_interest: 3,
      meaning_priority: 2,
      volunteering_initiative: 2,
      extracurricular_engagement: 2,
    },
    blockers: ['desk_preference', 'solo_orientation', 'security_focus'],
  },
  
  management_transition: {
    domains: {
      initiative_self_direction: 0.25,
      future_orientation: 0.25,
      structure_discipline: 0.20,
      exploration_curiosity: 0.15,
      interest_affinity: 0.15,
    },
    signals: {
      calculated_risk: 3,
      growth_priority: 3,
      management_interest: 3,
      self_starter_strong: 2,
      adaptive_planning: 2,
      skill_building_active: 2,
      flexibility_preference: 2,
    },
    blockers: ['initiative_low', 'risk_aversion', 'planning_avoidance'],
  },
};

// =====================================================
// CATEGORY SCORING FUNCTION
// =====================================================

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function calculateCategoryScore(
  categoryId: BAY2CategoryId,
  domainScores: Record<BAY2DomainId, BAY2DomainScore>,
  signals: Record<BAY2SignalId, number>
): { score: number; blocked: boolean; whyFit: string[]; whatToWatch: string[] } {
  const weights = CATEGORY_WEIGHTS[categoryId];
  
  // Calculate domain-based score
  let domainScore = 0;
  for (const [domainId, weight] of Object.entries(weights.domains)) {
    const domain = domainId as BAY2DomainId;
    domainScore += (domainScores[domain]?.score || 50) * weight;
  }
  
  // Calculate signal-based boost
  let signalBoost = 0;
  const whyFit: string[] = [];
  
  for (const [signalId, weight] of Object.entries(weights.signals)) {
    const sig = signalId as BAY2SignalId;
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

function getSignalReason(signal: BAY2SignalId, categoryId: BAY2CategoryId): string | null {
  const reasons: Partial<Record<BAY2SignalId, Partial<Record<BAY2CategoryId, string>>>> = {
    exam_comfort: {
      government_public_service: 'Comfortable with exam-based progression',
    },
    routine_stability_high: {
      government_public_service: 'Can maintain consistent study routines',
    },
    stability_preference: {
      government_public_service: 'Values stability and predictability',
    },
    learning_engagement_high: {
      postgraduation_academia: 'Engages deeply with academic content',
    },
    theoretical_comfort: {
      postgraduation_academia: 'Comfortable with abstract concepts',
    },
    research_initiative: {
      postgraduation_academia: 'Shows initiative in research',
    },
    writing_initiative: {
      content_writing_communication: 'Natural inclination toward writing',
    },
    content_interest: {
      content_writing_communication: 'Interest in content creation',
    },
    creative_consistency: {
      content_writing_communication: 'Consistent creative engagement',
    },
    impact_orientation: {
      policy_ngo_development: 'Motivated by social impact',
    },
    field_exposure_interest: {
      policy_ngo_development: 'Comfortable with ground-level work',
    },
    policy_interest: {
      policy_ngo_development: 'Interest in policy and governance',
    },
    calculated_risk: {
      management_transition: 'Can take strategic risks',
    },
    growth_priority: {
      management_transition: 'Motivated by growth opportunities',
    },
    management_interest: {
      management_transition: 'Interest in management and leadership',
    },
  };
  
  return reasons[signal]?.[categoryId] || null;
}

// =====================================================
// BLOCKER WARNING MAPPING
// =====================================================

function getBlockerWarning(signal: BAY2SignalId, categoryId: BAY2CategoryId): string | null {
  const warnings: Partial<Record<BAY2SignalId, Partial<Record<BAY2CategoryId, string>>>> = {
    exam_stress: {
      government_public_service: 'Exam-based paths may feel stressful',
    },
    hierarchy_resistance: {
      government_public_service: 'Hierarchical structures may feel restrictive',
    },
    high_exploration: {
      government_public_service: 'May find structured paths limiting',
    },
    learning_fatigue: {
      postgraduation_academia: 'Academic depth requires sustained engagement',
    },
    practical_comfort: {
      postgraduation_academia: 'Abstract content may feel disconnected',
    },
    skill_avoidance: {
      postgraduation_academia: 'Skill building is needed for academic paths',
      content_writing_communication: 'Skill building is essential',
    },
    creative_low: {
      content_writing_communication: 'Creative engagement is needed',
    },
    initiative_low: {
      content_writing_communication: 'Self-direction is crucial',
      management_transition: 'Self-direction is crucial for transitions',
    },
    desk_preference: {
      policy_ngo_development: 'Field work is often required',
    },
    solo_orientation: {
      policy_ngo_development: 'Social engagement is important',
    },
    security_focus: {
      policy_ngo_development: 'Initial stability may be limited',
    },
    risk_aversion: {
      management_transition: 'Transitions involve uncertainty',
    },
    planning_avoidance: {
      management_transition: 'Planning is important for transitions',
    },
  };
  
  return warnings[signal]?.[categoryId] || null;
}

// =====================================================
// CATEGORY DEMANDS
// =====================================================

function getCategoryDemands(categoryId: BAY2CategoryId): string[] {
  const demands: Record<BAY2CategoryId, string[]> = {
    government_public_service: [
      'Start exploring exam preparation (UPSC, state PSC, etc.)',
      'Build consistent study routine and discipline',
      'Develop comfort with structured learning',
      'Understand hierarchy and formal systems',
    ],
    postgraduation_academia: [
      'Build research skills and academic writing',
      'Develop deep subject knowledge',
      'Explore MA programs and research opportunities',
      'Build relationships with professors and researchers',
    ],
    content_writing_communication: [
      'Start building portfolio (blog, articles, content)',
      'Develop writing and communication skills',
      'Explore different content formats and platforms',
      'Build network in content/communication field',
    ],
    policy_ngo_development: [
      'Explore field exposure and ground work',
      'Volunteer with NGOs or community organizations',
      'Develop understanding of social issues',
      'Build network in policy/NGO sector',
    ],
    management_transition: [
      'Build business and management skills',
      'Explore MBA or professional degree options',
      'Develop analytical and operational skills',
      'Build network in business/management field',
    ],
  };
  
  return demands[categoryId];
}

// =====================================================
// =====================================================
// PARENT CONVERSATION POINTS
// =====================================================

function getParentConversationPoints(categoryId: BAY2CategoryId): string[] {
  const points: Record<BAY2CategoryId, string[]> = {
    government_public_service: [
      'Year 2 is about exploring exam preparation, not committing. This helps build discipline and subject knowledge that transfers to any path.',
      'The timeline is 1-3 years to clear exams after graduation. This is a long-term path that requires patience and consistent preparation.',
      'Even if this path doesn\'t fit, the discipline and subject knowledge built will help in other paths like policy, content, or academia.',
      'Success here means building strong study habits and understanding if structured paths fit. Decisions can come in Year 3.',
    ],
    postgraduation_academia: [
      'Year 2 is about exploring research and academic depth, not deciding on specific programs. This helps build analytical and research skills.',
      'The timeline is flexible - MA/MPhil/PhD can be pursued after graduation. Focus now on building research experience and subject depth.',
      'Academic skills (research, writing, analysis) transfer to many paths like policy, content, or think tanks. This exploration is valuable.',
      'Success here means discovering if you enjoy deep learning and research. Clarity about academic paths typically develops in Year 2-3.',
    ],
    content_writing_communication: [
      'Year 2 is about exploring different forms of expression and building a portfolio, not specializing. Try writing, content creation, and communication.',
      'The timeline is flexible - you can start building portfolio now and transition to professional roles after graduation or during Year 3.',
      'Communication and writing skills are highly transferable. This exploration helps in any path - policy, academia, management, or content.',
      'Success here means building a body of work and understanding if creative/professional expression fits. Portfolio building starts now.',
    ],
    policy_ngo_development: [
      'Year 2 is about exploring field exposure and social engagement, not committing to specific organizations. Try volunteering, internships, and field work.',
      'The timeline is flexible - you can start with internships/volunteering now and transition to full-time roles after graduation.',
      'Field experience and social awareness skills transfer to many paths like government, academia, content, or management. This exploration is valuable.',
      'Success here means understanding if impact-driven work fits and building field experience. Clarity about NGO/policy paths develops through exposure.',
    ],
    management_transition: [
      'Year 2 is about exploring business skills and management concepts, not deciding on MBA. Build skills like data analysis, communication, and project management.',
      'The timeline is flexible - MBA can be pursued after graduation or with work experience. Focus now on building business-relevant skills.',
      'Business and management skills (data analysis, communication, leadership) transfer to many paths. This exploration helps in any professional role.',
      'Success here means building professional skills and understanding if business/management paths fit. MBA decisions can come in Year 3 or after graduation.',
    ],
  };
  
  return points[categoryId] || [
    'Year 2 is about exploration and foundation building, not decisions.',
    'The skills and experiences you build now will help in any path you choose.',
    'Clarity typically develops over Year 2-3. Focus on exploration now.',
  ];
}

// MAIN COMPUTE FUNCTION
// =====================================================

export function computeCategories(
  domainScores: Record<BAY2DomainId, BAY2DomainScore>,
  signals: Record<BAY2SignalId, number>
): BAY2CategoryResult[] {
  const results: BAY2CategoryResult[] = [];
  
  for (const categoryId of Object.keys(CATEGORY_LABELS) as BAY2CategoryId[]) {
    const { score, blocked, whyFit, whatToWatch } = calculateCategoryScore(
      categoryId,
      domainScores,
      signals
    );
    
    // Skip if blocked
    if (blocked && score < 50) continue;
    
    const categoryLabel = CATEGORY_LABELS[categoryId];
    const demands = getCategoryDemands(categoryId);
    const parentConversationPoints = getParentConversationPoints(categoryId);
    
    // Determine alignment
    let alignment: 'strong' | 'moderate' | 'exploratory' = 'exploratory';
    if (score >= 70) alignment = 'strong';
    else if (score >= 50) alignment = 'moderate';
    
    // Fill whyFit if empty
    const finalWhyFit = whyFit.length > 0 
      ? whyFit 
      : ['Your profile shows exploratory fit with this path. Continue exploring to build clarity.'];
    
    results.push({
      id: categoryId,
      label: categoryLabel.label,
      one_liner: categoryLabel.one_liner,
      alignment,
      alignmentScore: score,
      why_fit: finalWhyFit,
      what_demands: demands,
      what_to_watch: whatToWatch,
      parent_conversation_points: parentConversationPoints,
    });
  }
  
  // Sort by score (descending)
  results.sort((a, b) => b.alignmentScore - a.alignmentScore);
  
  return results;
}

