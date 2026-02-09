/**
 * BA SOCIOLOGY YEAR 1 - CATEGORIES & SCORING
 * 
 * 4 Career Categories for Sociology students:
 * 1. Social Work & NGO - Community development, MSW route
 * 2. Corporate HR - Business pivot, MBA-HR route
 * 3. Research & Academia - Professor path, PhD route
 * 4. UPSC Civil Services - IAS/IPS dream path
 */

import {
  BASocY1CategoryId,
  BASocY1CategoryResult,
  BASocY1AlignmentLevel,
  BASocY1Indices,
} from './types';

// ============================================================================
// CATEGORY DEFINITIONS
// ============================================================================

interface CategoryDefinition {
  id: BASocY1CategoryId;
  label: string;
  one_liner: string;
  weights: {
    social_work_orientation: number;
    corporate_orientation: number;
    research_orientation: number;
    civil_services_orientation: number;
    empathy_quotient: number;
    analytical_mindset: number;
    long_term_commitment: number;
    ambiguity_tolerance: number;
  };
  blockers: string[];
}

const CATEGORY_DEFINITIONS: CategoryDefinition[] = [
  {
    id: 'social_work',
    label: 'Social Work & NGO',
    one_liner: 'The change-maker path — community development, NGOs, MSW route',
    weights: {
      social_work_orientation: 0.30,
      corporate_orientation: 0.0,
      research_orientation: 0.05,
      civil_services_orientation: 0.05,
      empathy_quotient: 0.25,
      analytical_mindset: 0.05,
      long_term_commitment: 0.15,
      ambiguity_tolerance: 0.15,
    },
    blockers: ['low_empathy', 'low_motivation', 'low_ambiguity_tolerance'],
  },
  {
    id: 'corporate_hr',
    label: 'Corporate HR',
    one_liner: 'The business pivot — HR roles, MBA-HR route, better financial prospects',
    weights: {
      social_work_orientation: 0.05,
      corporate_orientation: 0.30,
      research_orientation: 0.05,
      civil_services_orientation: 0.0,
      empathy_quotient: 0.10,
      analytical_mindset: 0.20,
      long_term_commitment: 0.15,
      ambiguity_tolerance: 0.15,
    },
    blockers: ['low_theory_application', 'low_stress_handling', 'low_analytical'],
  },
  {
    id: 'research_academia',
    label: 'Research & Academia',
    one_liner: 'The professor path — M.A, M.Phil, PhD, NET, academic career',
    weights: {
      social_work_orientation: 0.05,
      corporate_orientation: 0.0,
      research_orientation: 0.35,
      civil_services_orientation: 0.05,
      empathy_quotient: 0.05,
      analytical_mindset: 0.25,
      long_term_commitment: 0.20,
      ambiguity_tolerance: 0.05,
    },
    blockers: ['low_persistence', 'low_revision_effectiveness', 'short_term_focus'],
  },
  {
    id: 'civil_services',
    label: 'UPSC Civil Services',
    one_liner: 'The IAS/IPS dream — sociology as UPSC optional, ultra-competitive',
    weights: {
      social_work_orientation: 0.05,
      corporate_orientation: 0.0,
      research_orientation: 0.10,
      civil_services_orientation: 0.35,
      empathy_quotient: 0.05,
      analytical_mindset: 0.15,
      long_term_commitment: 0.15,
      ambiguity_tolerance: 0.15,
    },
    blockers: ['low_stress_tolerance', 'low_abstraction', 'unclear_motivation'],
  },
];

// ============================================================================
// SCORING FUNCTIONS
// ============================================================================

function computeCategoryScore(indices: BASocY1Indices, weights: CategoryDefinition['weights']): number {
  let score = 0;
  score += indices.social_work_orientation * weights.social_work_orientation;
  score += indices.corporate_orientation * weights.corporate_orientation;
  score += indices.research_orientation * weights.research_orientation;
  score += indices.civil_services_orientation * weights.civil_services_orientation;
  score += indices.empathy_quotient * weights.empathy_quotient;
  score += indices.analytical_mindset * weights.analytical_mindset;
  score += indices.long_term_commitment * weights.long_term_commitment;
  score += indices.ambiguity_tolerance * weights.ambiguity_tolerance;
  
  return Math.round(Math.min(100, Math.max(0, score)));
}

function getAlignment(score: number): BASocY1AlignmentLevel {
  if (score >= 70) return 'strong';
  if (score >= 45) return 'moderate';
  return 'exploratory';
}

function checkBlockers(indices: BASocY1Indices, blockers: string[]): { blocked: boolean; reasons: string[] } {
  const reasons: string[] = [];
  
  for (const blocker of blockers) {
    switch (blocker) {
      case 'low_empathy':
        if (indices.empathy_quotient < 30) {
          reasons.push('Low emotional sensitivity may make people-focused work challenging');
        }
        break;
      case 'low_motivation':
        if (indices.long_term_commitment < 35) {
          reasons.push('Social work requires sustained intrinsic motivation despite low pay');
        }
        break;
      case 'low_ambiguity_tolerance':
        if (indices.ambiguity_tolerance < 30) {
          reasons.push('NGO work involves high uncertainty and ambiguous outcomes');
        }
        break;
      case 'low_theory_application':
        if (indices.analytical_mindset < 40) {
          reasons.push('Corporate roles require applying concepts to practical business problems');
        }
        break;
      case 'low_stress_handling':
        if (indices.ambiguity_tolerance < 35 && indices.long_term_commitment < 40) {
          reasons.push('Corporate environment can be high-pressure; need resilience');
        }
        break;
      case 'low_analytical':
        if (indices.analytical_mindset < 35) {
          reasons.push('HR analytics and business strategy require strong analytical thinking');
        }
        break;
      case 'low_persistence':
        if (indices.long_term_commitment < 40) {
          reasons.push('Academic path requires 12-18 years of sustained effort');
        }
        break;
      case 'low_revision_effectiveness':
        if (indices.analytical_mindset < 40 && indices.research_orientation < 40) {
          reasons.push('Research requires deep engagement with complex texts and ideas');
        }
        break;
      case 'short_term_focus':
        if (indices.long_term_commitment < 35) {
          reasons.push('PhD and professorship require very long-term planning (15+ years)');
        }
        break;
      case 'low_stress_tolerance':
        if (indices.ambiguity_tolerance < 30) {
          reasons.push('UPSC preparation is extremely stressful with low success rates');
        }
        break;
      case 'low_abstraction':
        if (indices.analytical_mindset < 40) {
          reasons.push('UPSC sociology optional requires handling abstract theoretical questions');
        }
        break;
      case 'unclear_motivation':
        if (indices.civil_services_orientation < 35 && indices.long_term_commitment < 40) {
          reasons.push('UPSC requires crystal-clear motivation to sustain 2-3 years of prep');
        }
        break;
    }
  }
  
  return { blocked: reasons.length >= 2, reasons };
}

// ============================================================================
// CONTENT GENERATION
// ============================================================================

function getWhyFit(categoryId: BASocY1CategoryId, indices: BASocY1Indices): string[] {
  const reasons: string[] = [];
  
  switch (categoryId) {
    case 'social_work':
      if (indices.empathy_quotient >= 60) reasons.push('Your strong emotional sensitivity is ideal for community work');
      if (indices.social_work_orientation >= 55) reasons.push('Your interest in social issues aligns well with NGO work');
      if (indices.ambiguity_tolerance >= 50) reasons.push('You can handle the uncertainty of development work');
      if (indices.long_term_commitment >= 50) reasons.push('Your patience will help in slow-moving social change');
      if (reasons.length === 0) reasons.push('Exploring social work can help you discover if community service resonates');
      break;
      
    case 'corporate_hr':
      if (indices.corporate_orientation >= 55) reasons.push('Your interest in business applications of sociology is strong');
      if (indices.analytical_mindset >= 55) reasons.push('Your analytical thinking suits HR analytics and strategy');
      if (indices.ambiguity_tolerance >= 50) reasons.push('Corporate environments need people who handle ambiguity');
      if (indices.long_term_commitment >= 45) reasons.push('MBA-HR route requires 2-3 years of focused preparation');
      if (reasons.length === 0) reasons.push('Corporate HR offers better financial prospects while using sociological insights');
      break;
      
    case 'research_academia':
      if (indices.research_orientation >= 60) reasons.push('Your genuine curiosity about sociological questions is strong');
      if (indices.analytical_mindset >= 60) reasons.push('Your analytical approach suits academic research');
      if (indices.long_term_commitment >= 55) reasons.push('You show readiness for the long academic journey');
      if (indices.ambiguity_tolerance >= 50) reasons.push('Research requires comfort with unanswered questions');
      if (reasons.length === 0) reasons.push('Academia rewards deep thinking and genuine intellectual curiosity');
      break;
      
    case 'civil_services':
      if (indices.civil_services_orientation >= 55) reasons.push('Your interest in governance and public service is evident');
      if (indices.analytical_mindset >= 55) reasons.push('UPSC requires strong analytical and writing skills');
      if (indices.long_term_commitment >= 55) reasons.push('Your commitment level suits the 2-3 year preparation');
      if (indices.ambiguity_tolerance >= 50) reasons.push('You can handle the uncertainty of exam results');
      if (reasons.length === 0) reasons.push('UPSC is high-risk high-reward; sociology is a popular optional');
      break;
  }
  
  return reasons.slice(0, 4);
}

function getWhatDemands(categoryId: BASocY1CategoryId): string[] {
  switch (categoryId) {
    case 'social_work':
      return [
        'MSW (Master of Social Work) from TISS, DU, or equivalent',
        'Field work and internships with NGOs during studies',
        '₹3-7 LPA for 10+ years (financial trade-off for meaning)',
        'High tolerance for slow, incremental change',
        'Working in challenging conditions (rural, underprivileged areas)',
      ];
      
    case 'corporate_hr':
      return [
        'MBA-HR from reputed B-school (requires CAT/XAT preparation)',
        'Shift from sociological theory to business application',
        'Building quantitative and analytics skills (Excel, HR analytics)',
        'Corporate interview preparation and communication skills',
        'Accepting that this is a pivot, not direct sociology application',
      ];
      
    case 'research_academia':
      return [
        'M.A Sociology from top universities (DU, JNU, TISS)',
        'M.Phil and/or PhD (5-7 years post-MA)',
        'Clearing UGC-NET for assistant professor eligibility',
        'Publishing papers in academic journals',
        'Teaching experience and building academic reputation',
      ];
      
    case 'civil_services':
      return [
        '2-3 years of full-time UPSC preparation',
        'Mastering sociology optional (answer writing practice)',
        'Current affairs and general studies preparation',
        'Mental resilience for multiple attempts (most need 2-3)',
        'Financial and family support during preparation years',
      ];
  }
}

function getWhatToWatch(categoryId: BASocY1CategoryId): string[] {
  switch (categoryId) {
    case 'social_work':
      return [
        'Financial expectations — NGO salaries are modest; family pressure may build',
        'Burnout risk — emotionally draining work without proper boundaries',
        'Job security — NGO funding is often project-based, not permanent',
        'Career ceiling — limited upward mobility in most organizations',
      ];
      
    case 'corporate_hr':
      return [
        'Identity shift — you may feel disconnected from sociology over time',
        'Competitive MBA entrance — CAT preparation is demanding',
        'Corporate culture — may conflict with sociological values',
        'HR stereotypes — often seen as admin role, not strategic',
      ];
      
    case 'research_academia':
      return [
        'Very long timeline — 12-18 years from BA to professor',
        'Low success rate — only ~10% get permanent academic positions',
        'Publication pressure — "publish or perish" culture',
        'Limited positions — few professor seats, high competition',
      ];
      
    case 'civil_services':
      return [
        'Extremely low success rate — <3% clear eventually, <0.5% in first attempt',
        'Opportunity cost — 2-3 years of prime career time',
        'Mental health risks — isolation, anxiety, depression common',
        'No guarantee of preferred service — may get allied services',
      ];
  }
}

function getParentConversationPoints(categoryId: BASocY1CategoryId, alignment: BASocY1AlignmentLevel): string[] {
  const basePoints: Record<BASocY1CategoryId, string[]> = {
    social_work: [
      'Social work is a recognized profession with MSW being a professional degree',
      'Career stability exists in government schemes (ICDS, NRHM) and international NGOs (UN, World Bank)',
      'The financial trade-off is real — expect ₹3-7 LPA for the first decade',
      'Success metric: meaningful impact, not material accumulation',
    ],
    corporate_hr: [
      'This is a pivot path — sociology alone doesn\'t lead to corporate jobs',
      'MBA-HR from good B-schools leads to ₹10-30 LPA packages',
      'Sociology provides unique edge in understanding organizational behavior',
      'This combines meaning (people focus) with financial stability',
    ],
    research_academia: [
      'Academic careers provide stable government jobs with good benefits',
      'Timeline is long (12-18 years) but endpoint is secure',
      'Professor salaries (₹80k-2L/month) are respectable',
      'Success requires genuine passion — cannot be forced',
    ],
    civil_services: [
      'UPSC is ultra-competitive but sociology is among the most popular optionals',
      'Define exit point upfront (e.g., max 3 attempts)',
      'Have parallel skill-building as backup (MBA prep, content writing)',
      'Success rate is <3% — not a reflection of capability',
    ],
  };
  
  const points = [...basePoints[categoryId]];
  
  if (alignment === 'strong') {
    points.unshift(`Your child shows strong alignment with this path — worth deeper exploration`);
  } else if (alignment === 'moderate') {
    points.unshift(`This path shows moderate fit — Year 1 is the time to test this interest`);
  } else {
    points.unshift(`This is an exploratory option — help your child try it without pressure`);
  }
  
  return points;
}

// ============================================================================
// MAIN COMPUTE FUNCTION
// ============================================================================

export function computeCategories(indices: BASocY1Indices): BASocY1CategoryResult[] {
  const results: BASocY1CategoryResult[] = [];
  
  for (const def of CATEGORY_DEFINITIONS) {
    const score = computeCategoryScore(indices, def.weights);
    const alignment = getAlignment(score);
    const { blocked, reasons } = checkBlockers(indices, def.blockers);
    
    results.push({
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
      parent_conversation_points: getParentConversationPoints(def.id, alignment),
    });
  }
  
  // Sort by score descending
  results.sort((a, b) => b.score - a.score);
  
  return results;
}

export { CATEGORY_DEFINITIONS };


