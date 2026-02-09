/**
 * MENTARK — BA GENERAL YEAR 3 (CATEGORIES)
 * 
 * Category weighting and fit scoring logic.
 * Maps domain scores and signals to possibility categories.
 */

import {
  BACategoryId,
  BACategoryResult,
  BADomainId,
  BADomainScore,
  BASignalId,
} from './types';

// =====================================================
// CATEGORY DEFINITIONS
// =====================================================

export const CATEGORY_LABELS: Record<BACategoryId, { label: string; one_liner: string }> = {
  government_public_service: {
    label: 'Government & Public Service',
    one_liner: 'Structured paths through competitive exams into stable public sector roles.',
  },
  postgraduation_academia: {
    label: 'Postgraduation & Academia',
    one_liner: 'Deepening expertise through MA/research and building academic credibility.',
  },
  content_writing_communication: {
    label: 'Content, Writing & Communication',
    one_liner: 'Building a career through expression, ideas, and content creation.',
  },
  policy_ngo_development: {
    label: 'Policy, NGO & Development',
    one_liner: 'Working on social issues through organizations focused on impact.',
  },
  management_transition: {
    label: 'Management & Transition Paths',
    one_liner: 'Pivoting through professional degrees like MBA or LLB.',
  },
};

// =====================================================
// CATEGORY SCORING WEIGHTS
// =====================================================

interface CategoryWeight {
  domains: Partial<Record<BADomainId, number>>;
  signals: Partial<Record<BASignalId, number>>;
  blockers?: BASignalId[];
}

const CATEGORY_WEIGHTS: Record<BACategoryId, CategoryWeight> = {
  government_public_service: {
    domains: {
      structure_discipline: 0.30,
      uncertainty_risk: 0.20,
      social_orientation: 0.15,
      stability_exploration: 0.20,
      self_direction: 0.15,
    },
    signals: {
      exam_tolerance: 3,
      routine_stability: 2,
      stability_preference: 3,
      hierarchy_comfort: 2,
      long_term_orientation: 2,
      external_structure: 2,
      security_focus: 2,
      social_science_affinity: 1,
    },
    blockers: ['exam_avoidance', 'hierarchy_rejection', 'high_exploration_bias'],
  },
  
  postgraduation_academia: {
    domains: {
      thinking_expression: 0.30,
      structure_discipline: 0.20,
      self_direction: 0.20,
      interest_affinity: 0.20,
      stability_exploration: 0.10,
    },
    signals: {
      deep_reading: 3,
      abstract_comfort: 3,
      theoretical_affinity: 3,
      research_initiative: 3,
      patience_capacity: 2,
      curiosity_driven: 2,
      interpretive_thinking: 2,
      writing_expression: 2,
      delayed_stability_acceptance: 2,
    },
    blockers: ['reading_avoidance', 'practical_only', 'immediate_reward_bias'],
  },
  
  content_writing_communication: {
    domains: {
      thinking_expression: 0.35,
      self_direction: 0.25,
      interest_affinity: 0.20,
      social_orientation: 0.10,
      stability_exploration: 0.10,
    },
    signals: {
      writing_expression: 3,
      verbal_expression: 3,
      output_orientation: 3,
      content_interest: 3,
      creative_consistency: 2,
      self_starter: 2,
      expressive_identity: 2,
      sharing_learning: 2,
    },
    blockers: ['internal_processing', 'creative_absent', 'skill_avoidance'],
  },
  
  policy_ngo_development: {
    domains: {
      social_orientation: 0.30,
      thinking_expression: 0.20,
      uncertainty_risk: 0.20,
      self_direction: 0.15,
      interest_affinity: 0.15,
    },
    signals: {
      impact_orientation: 3,
      mission_alignment: 3,
      field_comfort: 3,
      people_orientation: 2,
      social_science_affinity: 2,
      policy_interest: 3,
      meaning_priority: 2,
      real_world_action: 2,
    },
    blockers: ['desk_preference', 'low_social_need', 'security_focus'],
  },
  
  management_transition: {
    domains: {
      self_direction: 0.25,
      uncertainty_risk: 0.25,
      structure_discipline: 0.20,
      stability_exploration: 0.15,
      interest_affinity: 0.15,
    },
    signals: {
      calculated_risk: 3,
      growth_orientation: 3,
      management_interest: 3,
      self_starter: 2,
      adaptive_structure: 2,
      skill_building: 2,
      balanced_acceptance: 2,
      organizer_identity: 2,
    },
    blockers: ['initiative_low', 'risk_rejection', 'avoidance_pattern'],
  },
};

// =====================================================
// CATEGORY SCORING FUNCTION
// =====================================================

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function calculateCategoryScore(
  categoryId: BACategoryId,
  domainScores: Record<BADomainId, BADomainScore>,
  signals: Record<BASignalId, number>
): { score: number; blocked: boolean; whyFit: string[]; whatToWatch: string[] } {
  const weights = CATEGORY_WEIGHTS[categoryId];
  
  // Calculate domain-based score
  let domainScore = 0;
  for (const [domainId, weight] of Object.entries(weights.domains)) {
    const domain = domainId as BADomainId;
    domainScore += (domainScores[domain]?.score || 50) * weight;
  }
  
  // Calculate signal-based boost
  let signalBoost = 0;
  const whyFit: string[] = [];
  
  for (const [signalId, weight] of Object.entries(weights.signals)) {
    const sig = signalId as BASignalId;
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

function getSignalReason(signal: BASignalId, categoryId: BACategoryId): string | null {
  const reasons: Partial<Record<BASignalId, Partial<Record<BACategoryId, string>>>> = {
    exam_tolerance: {
      government_public_service: 'Comfortable with exam-based progression',
    },
    routine_stability: {
      government_public_service: 'Can maintain consistent study routines',
    },
    stability_preference: {
      government_public_service: 'Values stability and predictability',
    },
    deep_reading: {
      postgraduation_academia: 'Engages deeply with academic content',
    },
    abstract_comfort: {
      postgraduation_academia: 'Comfortable with abstract concepts',
    },
    research_initiative: {
      postgraduation_academia: 'Shows initiative in research',
    },
    writing_expression: {
      content_writing_communication: 'Natural inclination toward writing',
    },
    output_orientation: {
      content_writing_communication: 'Creates and shares content actively',
    },
    creative_consistency: {
      content_writing_communication: 'Consistent creative engagement',
    },
    impact_orientation: {
      policy_ngo_development: 'Motivated by social impact',
    },
    field_comfort: {
      policy_ngo_development: 'Comfortable with ground-level work',
    },
    mission_alignment: {
      policy_ngo_development: 'Connects with purpose-driven work',
    },
    calculated_risk: {
      management_transition: 'Can take strategic risks',
    },
    growth_orientation: {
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

function getBlockerWarning(signal: BASignalId, categoryId: BACategoryId): string | null {
  const warnings: Partial<Record<BASignalId, Partial<Record<BACategoryId, string>>>> = {
    exam_avoidance: {
      government_public_service: 'Exam-based paths may feel stressful',
    },
    hierarchy_rejection: {
      government_public_service: 'Hierarchical structures may feel restrictive',
    },
    high_exploration_bias: {
      government_public_service: 'May find structured paths limiting',
    },
    reading_avoidance: {
      postgraduation_academia: 'Academic depth requires sustained reading',
    },
    practical_only: {
      postgraduation_academia: 'Abstract content may feel disconnected',
    },
    immediate_reward_bias: {
      postgraduation_academia: 'Academic paths have delayed recognition',
    },
    internal_processing: {
      content_writing_communication: 'External expression is essential',
    },
    creative_absent: {
      content_writing_communication: 'Creative engagement is needed',
    },
    desk_preference: {
      policy_ngo_development: 'Field work is often required',
    },
    security_focus: {
      policy_ngo_development: 'Initial stability may be limited',
    },
    initiative_low: {
      management_transition: 'Self-direction is crucial for transitions',
    },
    risk_rejection: {
      management_transition: 'Transitions involve uncertainty',
    },
  };
  
  return warnings[signal]?.[categoryId] || null;
}

// =====================================================
// CATEGORY DEMANDS
// =====================================================

function getCategoryDemands(categoryId: BACategoryId): string[] {
  const demands: Record<BACategoryId, string[]> = {
    government_public_service: [
      'Long-term exam preparation (1-3 years)',
      'Consistent study routine and discipline',
      'Patience with slow but stable progression',
      'Comfort with hierarchy and formal systems',
    ],
    postgraduation_academia: [
      'Deep engagement with academic content',
      'Patience with delayed financial returns',
      'Independent research and writing ability',
      'Long-term commitment to expertise building',
    ],
    content_writing_communication: [
      'Consistent output and self-promotion',
      'Building portfolio and online presence',
      'Handling rejection and inconsistent income early on',
      'Self-discipline without external structure',
    ],
    policy_ngo_development: [
      'Comfort with ground-level work and field exposure',
      'Lower initial salaries than corporate paths',
      'Navigating mission-driven organizations',
      'Building networks in social sector',
    ],
    management_transition: [
      'Financial investment in professional degrees',
      'Reframing identity and starting over',
      'Competitive entrance processes',
      '2-3 years of additional education',
    ],
  };
  
  return demands[categoryId] || [];
}

// =====================================================
// PARENT CONVERSATION POINTS
// =====================================================

function getParentConversationPoints(categoryId: BACategoryId): string[] {
  const points: Record<BACategoryId, string[]> = {
    government_public_service: [
      'This path offers long-term stability and social respect',
      'The timeline is 1-3 years to clear exams and begin placement',
      'This aligns with their preference for structured progression',
      'Government jobs offer security that grows over time',
    ],
    postgraduation_academia: [
      'This path builds deep expertise and credibility',
      'Initial years focus on learning, not earning',
      'Recognition comes through publications and research',
      'This suits their interest in ideas and analysis',
    ],
    content_writing_communication: [
      'This path uses their natural expression abilities',
      'Income may be variable initially but grows with portfolio',
      'Modern careers in content are legitimate and growing',
      'This allows creativity while building professional skills',
    ],
    policy_ngo_development: [
      'This path focuses on meaningful social impact',
      'Salaries are lower initially but stable in established NGOs',
      'Their interest in society and people drives this fit',
      'Many respected careers exist in this sector',
    ],
    management_transition: [
      'This path requires investment but opens new doors',
      'MBA/LLB helps transition to corporate/legal careers',
      'Their BA foundation provides unique perspective',
      'Timeline is 2-3 years of education then placement',
    ],
  };
  
  return points[categoryId] || [];
}

// =====================================================
// MAIN CATEGORY COMPUTATION
// =====================================================

export function computeCategories(
  domainScores: Record<BADomainId, BADomainScore>,
  signals: Record<BASignalId, number>
): BACategoryResult[] {
  const results: BACategoryResult[] = [];
  
  for (const categoryId of Object.keys(CATEGORY_LABELS) as BACategoryId[]) {
    const { score, blocked, whyFit, whatToWatch } = calculateCategoryScore(
      categoryId,
      domainScores,
      signals
    );
    
    // Determine alignment
    let alignment: 'strong' | 'moderate' | 'exploratory' = 'exploratory';
    if (!blocked && score >= 70) {
      alignment = 'strong';
    } else if (!blocked && score >= 50) {
      alignment = 'moderate';
    }
    
    const categoryInfo = CATEGORY_LABELS[categoryId];
    
    results.push({
      id: categoryId,
      label: categoryInfo.label,
      one_liner: categoryInfo.one_liner,
      alignment,
      alignmentScore: score,
      why_fit: whyFit.length > 0 ? whyFit : ['Matches some of your patterns'],
      what_demands: getCategoryDemands(categoryId),
      what_to_watch: whatToWatch,
      parent_conversation_points: getParentConversationPoints(categoryId),
    });
  }
  
  // Sort by alignment score (highest first)
  results.sort((a, b) => b.alignmentScore - a.alignmentScore);
  
  return results;
}

// =====================================================
// GET RECOMMENDED CATEGORIES
// =====================================================

export function getRecommendedCategories(
  categories: BACategoryResult[]
): BACategoryId[] {
  // Return top 3 non-exploratory categories
  return categories
    .filter(c => c.alignment !== 'exploratory')
    .slice(0, 3)
    .map(c => c.id);
}

