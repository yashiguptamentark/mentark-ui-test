/**
 * BA PSYCHOLOGY YEAR 1 - CATEGORIES & SCORING
 * 
 * 4 Career Categories for Psychology students:
 * 1. Clinical Psychology - Therapy/treatment path
 * 2. I/O Psychology - Corporate/HR path
 * 3. Counseling Psychology - Guidance/support path
 * 4. Research & Academia - Academic research path
 */

import {
  BAPsychY1CategoryId,
  BAPsychY1CategoryResult,
  BAPsychY1AlignmentLevel,
  BAPsychY1Indices,
} from './types';

// ============================================================================
// CATEGORY DEFINITIONS
// ============================================================================

interface CategoryDefinition {
  id: BAPsychY1CategoryId;
  label: string;
  one_liner: string;
  weights: {
    clinical_orientation: number;
    organizational_orientation: number;
    counseling_orientation: number;
    research_orientation: number;
    empathy_quotient: number;
    scientific_mindset: number;
    people_comfort: number;
    long_term_commitment: number;
  };
  blockers: string[];
}

const CATEGORY_DEFINITIONS: CategoryDefinition[] = [
  {
    id: 'clinical_psychology',
    label: 'Clinical Psychology',
    one_liner: 'The therapist path - helping people with mental health challenges',
    weights: {
      clinical_orientation: 0.25,
      organizational_orientation: 0.0,
      counseling_orientation: 0.10,
      research_orientation: 0.10,
      empathy_quotient: 0.20,
      scientific_mindset: 0.10,
      people_comfort: 0.15,
      long_term_commitment: 0.10,
    },
    blockers: ['low_empathy', 'low_stress_tolerance', 'short_term_focus'],
  },
  {
    id: 'io_psychology',
    label: 'Industrial/Organizational Psychology',
    one_liner: 'The corporate path - applying psychology to workplace and business',
    weights: {
      clinical_orientation: 0.0,
      organizational_orientation: 0.30,
      counseling_orientation: 0.05,
      research_orientation: 0.15,
      empathy_quotient: 0.10,
      scientific_mindset: 0.20,
      people_comfort: 0.10,
      long_term_commitment: 0.10,
    },
    blockers: ['low_analytical', 'low_organizational_interest'],
  },
  {
    id: 'counseling_psychology',
    label: 'Counseling Psychology',
    one_liner: 'The guidance path - helping people navigate life decisions',
    weights: {
      clinical_orientation: 0.10,
      organizational_orientation: 0.05,
      counseling_orientation: 0.30,
      research_orientation: 0.05,
      empathy_quotient: 0.20,
      scientific_mindset: 0.05,
      people_comfort: 0.20,
      long_term_commitment: 0.05,
    },
    blockers: ['low_empathy', 'low_people_comfort'],
  },
  {
    id: 'research_academia',
    label: 'Research & Academia',
    one_liner: 'The professor path - advancing psychological knowledge through research',
    weights: {
      clinical_orientation: 0.05,
      organizational_orientation: 0.05,
      counseling_orientation: 0.05,
      research_orientation: 0.35,
      empathy_quotient: 0.05,
      scientific_mindset: 0.25,
      people_comfort: 0.05,
      long_term_commitment: 0.15,
    },
    blockers: ['low_research_interest', 'low_scientific_mindset', 'short_term_focus'],
  },
];

// ============================================================================
// SCORING FUNCTIONS
// ============================================================================

function computeCategoryScore(indices: BAPsychY1Indices, weights: CategoryDefinition['weights']): number {
  let score = 0;
  score += indices.clinical_orientation * weights.clinical_orientation;
  score += indices.organizational_orientation * weights.organizational_orientation;
  score += indices.counseling_orientation * weights.counseling_orientation;
  score += indices.research_orientation * weights.research_orientation;
  score += indices.empathy_quotient * weights.empathy_quotient;
  score += indices.scientific_mindset * weights.scientific_mindset;
  score += indices.people_comfort * weights.people_comfort;
  score += indices.long_term_commitment * weights.long_term_commitment;
  
  return Math.round(Math.min(100, Math.max(0, score)));
}

function getAlignment(score: number): BAPsychY1AlignmentLevel {
  if (score >= 70) return 'strong';
  if (score >= 45) return 'moderate';
  return 'exploratory';
}

function checkBlockers(indices: BAPsychY1Indices, blockers: string[]): { blocked: boolean; reasons: string[] } {
  const reasons: string[] = [];
  
  for (const blocker of blockers) {
    switch (blocker) {
      case 'low_empathy':
        if (indices.empathy_quotient < 30) {
          reasons.push('Low emotional sensitivity may make client work challenging');
        }
        break;
      case 'low_stress_tolerance':
        if (indices.empathy_quotient > 80 && indices.long_term_commitment < 40) {
          reasons.push('High empathy without stress management skills can lead to burnout');
        }
        break;
      case 'short_term_focus':
        if (indices.long_term_commitment < 35) {
          reasons.push('This path requires 8-15 years of training and education');
        }
        break;
      case 'low_analytical':
        if (indices.scientific_mindset < 35) {
          reasons.push('This path requires strong analytical and data skills');
        }
        break;
      case 'low_organizational_interest':
        if (indices.organizational_orientation < 30) {
          reasons.push('Limited interest in organizational settings');
        }
        break;
      case 'low_people_comfort':
        if (indices.people_comfort < 35) {
          reasons.push('This path involves extensive interpersonal interaction');
        }
        break;
      case 'low_research_interest':
        if (indices.research_orientation < 35) {
          reasons.push('Limited interest in academic research');
        }
        break;
      case 'low_scientific_mindset':
        if (indices.scientific_mindset < 40) {
          reasons.push('This path requires strong scientific and methodological skills');
        }
        break;
    }
  }
  
  return { blocked: reasons.length > 0, reasons };
}

// ============================================================================
// WHY FIT, WHAT DEMANDS, WHAT TO WATCH
// ============================================================================

function getWhyFit(categoryId: BAPsychY1CategoryId, indices: BAPsychY1Indices): string[] {
  const reasons: string[] = [];
  
  switch (categoryId) {
    case 'clinical_psychology':
      if (indices.empathy_quotient >= 60) reasons.push('Strong emotional sensitivity for client work');
      if (indices.clinical_orientation >= 55) reasons.push('Natural interest in mental health and treatment');
      if (indices.people_comfort >= 55) reasons.push('Comfortable with deep interpersonal engagement');
      if (indices.long_term_commitment >= 50) reasons.push('Willing to commit to extended education');
      if (indices.scientific_mindset >= 50) reasons.push('Appreciates evidence-based approaches');
      break;
      
    case 'io_psychology':
      if (indices.organizational_orientation >= 55) reasons.push('Interest in workplace dynamics and business');
      if (indices.scientific_mindset >= 55) reasons.push('Strong analytical and data-driven mindset');
      if (indices.research_orientation >= 45) reasons.push('Research skills valuable for HR analytics');
      if (indices.people_comfort >= 50) reasons.push('Comfortable working with diverse teams');
      break;
      
    case 'counseling_psychology':
      if (indices.counseling_orientation >= 55) reasons.push('Natural inclination toward guidance and support');
      if (indices.empathy_quotient >= 55) reasons.push('Strong emotional attunement');
      if (indices.people_comfort >= 60) reasons.push('Excellent interpersonal comfort');
      if (indices.clinical_orientation >= 40) reasons.push('Understanding of psychological principles');
      break;
      
    case 'research_academia':
      if (indices.research_orientation >= 60) reasons.push('Strong drive for academic research');
      if (indices.scientific_mindset >= 60) reasons.push('Excellent analytical and methodological skills');
      if (indices.long_term_commitment >= 55) reasons.push('Committed to long-term academic journey');
      if (indices.clinical_orientation >= 40) reasons.push('Applied understanding enriches research');
      break;
  }
  
  return reasons.length > 0 ? reasons : ['Exploring this path will help clarify your fit'];
}

function getWhatDemands(categoryId: BAPsychY1CategoryId): string[] {
  switch (categoryId) {
    case 'clinical_psychology':
      return [
        'M.A in Clinical Psychology from RCI-recognized institution',
        'M.Phil in Clinical Psychology (2 years) for RCI license',
        'PhD optional but valuable for senior positions',
        'Supervised clinical hours (1000+ during M.Phil)',
        'Emotional resilience and self-care practices',
        'Total timeline: 8-12 years post-graduation',
      ];
      
    case 'io_psychology':
      return [
        'M.A in Industrial/Organizational Psychology or MBA HR',
        'Data analysis and statistics proficiency',
        'Understanding of business operations',
        'Internships in corporate HR or consulting',
        'Networking with industry professionals',
        'Total timeline: 4-6 years post-graduation',
      ];
      
    case 'counseling_psychology':
      return [
        'M.A in Counseling Psychology',
        'Counseling certifications (school, career)',
        'Supervised counseling hours',
        'Strong communication and listening skills',
        'Patience and non-judgmental attitude',
        'Total timeline: 5-8 years post-graduation',
      ];
      
    case 'research_academia':
      return [
        'M.A in Psychology from top institution',
        'M.Phil/PhD from recognized university',
        'UGC NET qualification for teaching',
        'Research publications in peer-reviewed journals',
        'Grant writing and funding acquisition skills',
        'Total timeline: 10-15 years post-graduation',
      ];
  }
}

function getWhatToWatch(categoryId: BAPsychY1CategoryId): string[] {
  switch (categoryId) {
    case 'clinical_psychology':
      return [
        'RCI-recognized seats are limited (high competition)',
        'Long training period with modest initial pay',
        'Emotional toll of clinical work',
        'Private practice requires years to build',
        'Geographic limitations for specialized roles',
      ];
      
    case 'io_psychology':
      return [
        'Corporate environment may feel impersonal',
        'Focus shifts from helping individuals to organizational goals',
        'Job market varies with economic conditions',
        'May need additional business education (MBA)',
        'Work-life balance can be challenging in consulting',
      ];
      
    case 'counseling_psychology':
      return [
        'Lower pay compared to clinical or I/O paths',
        'School counselor roles may be administrative-heavy',
        'Career counseling market is fragmented',
        'Certification requirements vary by setting',
        'Limited advancement without additional qualifications',
      ];
      
    case 'research_academia':
      return [
        'Academic job market is highly competitive',
        'Publish-or-perish pressure in academia',
        'Funding for research is limited',
        'Geographic mobility often required',
        'Modest pay in early career stages',
      ];
  }
}

// ============================================================================
// PARENT CONVERSATION POINTS
// ============================================================================

export function getParentConversationPoints(categoryId: BAPsychY1CategoryId): string[] {
  const commonPoints = [
    'Year 1 is about exploration, not final decisions',
    'Psychology has multiple career paths with different timelines',
    'Academic performance matters but so does practical exposure',
  ];
  
  switch (categoryId) {
    case 'clinical_psychology':
      return [
        ...commonPoints,
        'Clinical psychology requires M.Phil from RCI-recognized institution (very competitive)',
        'The path is long (8-12 years) but leads to respected, meaningful work',
        'Private practice can be financially rewarding after initial years',
        'Hospital and institutional roles provide stability',
      ];
      
    case 'io_psychology':
      return [
        ...commonPoints,
        'I/O psychology offers better financial returns than clinical paths',
        'Corporate HR roles are available even with just M.A',
        'MBA HR is an alternative route with similar outcomes',
        'Work-life balance is generally better than clinical roles',
      ];
      
    case 'counseling_psychology':
      return [
        ...commonPoints,
        'School counseling provides stability and regular hours',
        'Career counseling is a growing field in India',
        'The path is shorter than clinical psychology',
        'Meaningful work helping students and professionals navigate decisions',
      ];
      
    case 'research_academia':
      return [
        ...commonPoints,
        'Academic career requires PhD and UGC NET',
        'Research positions are limited but prestigious',
        'Teaching provides intellectual fulfillment and stability',
        'Can be combined with consulting for additional income',
      ];
  }
}

// ============================================================================
// MAIN COMPUTE FUNCTION
// ============================================================================

export function computeCategories(indices: BAPsychY1Indices): BAPsychY1CategoryResult[] {
  return CATEGORY_DEFINITIONS.map(def => {
    const score = computeCategoryScore(indices, def.weights);
    const alignment = getAlignment(score);
    const { blocked, reasons } = checkBlockers(indices, def.blockers);
    
    return {
      category_id: def.id,
      label: def.label,
      one_liner: def.one_liner,
      score,
      alignment,
      blocked,
      blocker_reasons: reasons,
      why_fit: getWhyFit(def.id, indices),
      what_demands: getWhatDemands(def.id),
      what_to_watch: getWhatToWatch(def.id),
      parent_conversation_points: getParentConversationPoints(def.id),
    };
  }).sort((a, b) => b.score - a.score);
}

export { CATEGORY_DEFINITIONS };


