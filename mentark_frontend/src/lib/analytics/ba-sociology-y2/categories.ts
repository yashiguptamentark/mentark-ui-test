/**
 * BA SOCIOLOGY YEAR 2 - CATEGORIES & SCORING
 * 
 * Year 2 categories focus on clarity and foundation building:
 * 1. MSW Track - Social Work specialization preparation
 * 2. MBA HR Route - Corporate transition preparation
 * 3. MA Research Track - Academic specialization
 * 4. UPSC Preparation - Civil services focus
 */

import {
  BASocY2CategoryId,
  BASocY2CategoryResult,
  BASocY2AlignmentLevel,
  BASocY2Indices,
} from './types';

// ============================================================================
// CATEGORY DEFINITIONS
// ============================================================================

interface CategoryDefinition {
  id: BASocY2CategoryId;
  label: string;
  one_liner: string;
  weights: {
    msw_orientation: number;
    mba_hr_orientation: number;
    research_orientation: number;
    upsc_orientation: number;
    clarity_development: number;
    foundation_strength: number;
    empathy_quotient: number;
    analytical_mindset: number;
    long_term_commitment: number;
    ambiguity_tolerance: number;
  };
  blockers: string[];
}

const CATEGORY_DEFINITIONS: CategoryDefinition[] = [
  {
    id: 'msw_track',
    label: 'MSW Track',
    one_liner: 'Social Work Specialization — Field work, internships, TISS/DU MSW preparation',
    weights: {
      msw_orientation: 0.25,
      mba_hr_orientation: 0.0,
      research_orientation: 0.05,
      upsc_orientation: 0.0,
      clarity_development: 0.10,
      foundation_strength: 0.10,
      empathy_quotient: 0.25,
      analytical_mindset: 0.05,
      long_term_commitment: 0.10,
      ambiguity_tolerance: 0.10,
    },
    blockers: ['low_empathy', 'low_commitment', 'unclear_motivation'],
  },
  {
    id: 'mba_hr_route',
    label: 'MBA HR Route',
    one_liner: 'Corporate Transition — CAT/XAT focus, business skills, corporate HR preparation',
    weights: {
      msw_orientation: 0.0,
      mba_hr_orientation: 0.25,
      research_orientation: 0.05,
      upsc_orientation: 0.0,
      clarity_development: 0.10,
      foundation_strength: 0.15,
      empathy_quotient: 0.10,
      analytical_mindset: 0.20,
      long_term_commitment: 0.10,
      ambiguity_tolerance: 0.05,
    },
    blockers: ['low_analytical', 'low_stress_handling', 'unclear_commitment'],
  },
  {
    id: 'ma_research',
    label: 'M.A Research Track',
    one_liner: 'Academic Specialization — JNU/DU/TISS M.A preparation, research focus, PhD path',
    weights: {
      msw_orientation: 0.0,
      mba_hr_orientation: 0.0,
      research_orientation: 0.30,
      upsc_orientation: 0.05,
      clarity_development: 0.10,
      foundation_strength: 0.10,
      empathy_quotient: 0.05,
      analytical_mindset: 0.25,
      long_term_commitment: 0.10,
      ambiguity_tolerance: 0.05,
    },
    blockers: ['low_persistence', 'low_analytical', 'short_term_focus'],
  },
  {
    id: 'upsc_prep',
    label: 'UPSC Preparation',
    one_liner: 'Civil Services Focus — Sociology optional prep, answer writing, full-time preparation mindset',
    weights: {
      msw_orientation: 0.0,
      mba_hr_orientation: 0.0,
      research_orientation: 0.10,
      upsc_orientation: 0.30,
      clarity_development: 0.10,
      foundation_strength: 0.10,
      empathy_quotient: 0.05,
      analytical_mindset: 0.15,
      long_term_commitment: 0.10,
      ambiguity_tolerance: 0.10,
    },
    blockers: ['low_stress_tolerance', 'unclear_motivation', 'low_commitment'],
  },
];

// ============================================================================
// SCORING FUNCTIONS
// ============================================================================

function computeCategoryScore(indices: BASocY2Indices, weights: CategoryDefinition['weights']): number {
  let score = 0;
  score += indices.msw_orientation * weights.msw_orientation;
  score += indices.mba_hr_orientation * weights.mba_hr_orientation;
  score += indices.research_orientation * weights.research_orientation;
  score += indices.upsc_orientation * weights.upsc_orientation;
  score += indices.clarity_development * weights.clarity_development;
  score += indices.foundation_strength * weights.foundation_strength;
  score += indices.empathy_quotient * weights.empathy_quotient;
  score += indices.analytical_mindset * weights.analytical_mindset;
  score += indices.long_term_commitment * weights.long_term_commitment;
  score += indices.ambiguity_tolerance * weights.ambiguity_tolerance;
  
  return Math.round(Math.min(100, Math.max(0, score)));
}

function getAlignment(score: number): BASocY2AlignmentLevel {
  if (score >= 70) return 'strong';
  if (score >= 45) return 'moderate';
  return 'exploratory';
}

function checkBlockers(indices: BASocY2Indices, blockers: string[]): { blocked: boolean; reasons: string[] } {
  const reasons: string[] = [];
  
  for (const blocker of blockers) {
    switch (blocker) {
      case 'low_empathy':
        if (indices.empathy_quotient < 35) {
          reasons.push('Social work requires strong emotional sensitivity');
        }
        break;
      case 'low_commitment':
        if (indices.long_term_commitment < 40) {
          reasons.push('This path requires sustained commitment over years');
        }
        break;
      case 'unclear_motivation':
        if (indices.clarity_development < 35) {
          reasons.push('Year 2 should show clearer direction; motivation seems unclear');
        }
        break;
      case 'low_analytical':
        if (indices.analytical_mindset < 40) {
          reasons.push('This path requires stronger analytical skills');
        }
        break;
      case 'low_stress_handling':
        if (indices.ambiguity_tolerance < 35) {
          reasons.push('This path involves high-pressure situations');
        }
        break;
      case 'unclear_commitment':
        if (indices.path_commitment < 40 && indices.clarity_development < 40) {
          reasons.push('MBA-HR needs clear commitment by Year 2 for CAT prep');
        }
        break;
      case 'low_persistence':
        if (indices.long_term_commitment < 40) {
          reasons.push('Academic path requires 10+ years of sustained effort');
        }
        break;
      case 'short_term_focus':
        if (indices.long_term_commitment < 35) {
          reasons.push('Research careers need very long-term thinking');
        }
        break;
      case 'low_stress_tolerance':
        if (indices.ambiguity_tolerance < 30) {
          reasons.push('UPSC preparation is extremely stressful');
        }
        break;
    }
  }
  
  return { blocked: reasons.length >= 2, reasons };
}

// ============================================================================
// CONTENT GENERATION
// ============================================================================

function getWhyFit(categoryId: BASocY2CategoryId, indices: BASocY2Indices): string[] {
  const reasons: string[] = [];
  
  switch (categoryId) {
    case 'msw_track':
      if (indices.empathy_quotient >= 60) reasons.push('Your strong empathy is ideal for social work');
      if (indices.msw_orientation >= 55) reasons.push('Your interest in social issues has deepened');
      if (indices.long_term_commitment >= 50) reasons.push('You show readiness for MSW preparation');
      if (indices.foundation_strength >= 50) reasons.push('Your Year 1 foundation supports this path');
      if (reasons.length === 0) reasons.push('MSW track builds on your sociology foundation');
      break;
      
    case 'mba_hr_route':
      if (indices.mba_hr_orientation >= 55) reasons.push('Your corporate interest has strengthened');
      if (indices.analytical_mindset >= 55) reasons.push('Your analytical skills suit HR analytics');
      if (indices.clarity_development >= 50) reasons.push('You\'re developing clarity about business path');
      if (indices.foundation_strength >= 50) reasons.push('Your foundation supports CAT preparation');
      if (reasons.length === 0) reasons.push('MBA-HR combines sociology insight with business skills');
      break;
      
    case 'ma_research':
      if (indices.research_orientation >= 60) reasons.push('Your research interest is maturing');
      if (indices.analytical_mindset >= 60) reasons.push('Your analytical approach suits academia');
      if (indices.long_term_commitment >= 55) reasons.push('You show readiness for long academic journey');
      if (indices.clarity_development >= 50) reasons.push('Your academic direction is becoming clear');
      if (reasons.length === 0) reasons.push('M.A track deepens your sociological expertise');
      break;
      
    case 'upsc_prep':
      if (indices.upsc_orientation >= 55) reasons.push('Your civil services interest is focused');
      if (indices.analytical_mindset >= 55) reasons.push('Your analytical skills suit UPSC');
      if (indices.long_term_commitment >= 55) reasons.push('You show commitment for multi-year prep');
      if (indices.foundation_strength >= 50) reasons.push('Your sociology foundation supports optional');
      if (reasons.length === 0) reasons.push('UPSC preparation can begin seriously in Year 2');
      break;
  }
  
  return reasons.slice(0, 4);
}

function getWhatDemands(categoryId: BASocY2CategoryId): string[] {
  switch (categoryId) {
    case 'msw_track':
      return [
        'Serious volunteer/internship experience with NGOs',
        'Research on TISS, DU, and other MSW programs',
        'Understanding different MSW specializations',
        'Building fieldwork and documentation skills',
        'Preparing for MSW entrance exams',
      ];
      
    case 'mba_hr_route':
      return [
        'Starting CAT/XAT preparation seriously',
        'Building quantitative aptitude (weakness for humanities)',
        'Developing business vocabulary and awareness',
        'Leadership experiences for MBA applications',
        'Researching B-schools and their HR specializations',
      ];
      
    case 'ma_research':
      return [
        'Identifying research interests and potential supervisors',
        'Reading beyond syllabus in your interest area',
        'Preparing for JNU/DU/TISS entrance exams',
        'Building academic writing skills',
        'Understanding research methodologies',
      ];
      
    case 'upsc_prep':
      return [
        'Mastering sociology syllabus conceptually',
        'Daily answer writing practice',
        'Current affairs reading and note-making',
        'Prelims preparation (GS fundamentals)',
        'Deciding coaching vs. self-study approach',
      ];
  }
}

function getWhatToWatch(categoryId: BASocY2CategoryId): string[] {
  switch (categoryId) {
    case 'msw_track':
      return [
        'Ensure volunteer work is substantive, not tokenistic',
        'Financial reality check — MSW salaries start low',
        'Field work can be emotionally draining; build self-care',
        'Year 2 is decision time — MSW applications in Year 3',
      ];
      
    case 'mba_hr_route':
      return [
        'CAT prep is intense; balance with academics',
        'Quantitative sections need extra effort',
        'Don\'t lose sociology identity while pivoting',
        'Have backup plan if CAT doesn\'t work out',
      ];
      
    case 'ma_research':
      return [
        'Academic job market is competitive — be realistic',
        'M.A entrances are tough; have backup options',
        'Research interest should be genuine, not forced',
        'Long timeline requires sustained motivation',
      ];
      
    case 'upsc_prep':
      return [
        'Year 2 prep is foundation; full-time comes later',
        'Balance academics with UPSC prep',
        'Define clear attempt limit with family',
        'Mental health risks — build support systems early',
      ];
  }
}

function getClarityIndicators(categoryId: BASocY2CategoryId, indices: BASocY2Indices): string[] {
  const indicators: string[] = [];
  
  switch (categoryId) {
    case 'msw_track':
      if (indices.msw_orientation >= 55) indicators.push('Strong interest in social work sustained from Y1');
      if (indices.empathy_quotient >= 55) indicators.push('Empathy and people-focus remain strong');
      if (indices.clarity_development >= 50) indicators.push('Direction toward social work is clear');
      break;
    case 'mba_hr_route':
      if (indices.mba_hr_orientation >= 55) indicators.push('Corporate interest has grown from Y1');
      if (indices.analytical_mindset >= 55) indicators.push('Analytical skills developing well');
      if (indices.path_commitment >= 50) indicators.push('Commitment to MBA path is forming');
      break;
    case 'ma_research':
      if (indices.research_orientation >= 55) indicators.push('Research interest deepening');
      if (indices.analytical_mindset >= 55) indicators.push('Academic thinking strengthening');
      if (indices.long_term_commitment >= 55) indicators.push('Long-term academic commitment visible');
      break;
    case 'upsc_prep':
      if (indices.upsc_orientation >= 55) indicators.push('Civil services interest is focused');
      if (indices.long_term_commitment >= 55) indicators.push('Commitment to multi-year prep is forming');
      if (indices.foundation_strength >= 50) indicators.push('Sociology foundation for optional is strong');
      break;
  }
  
  if (indicators.length === 0) {
    indicators.push('Still developing clarity — continue exploring this path');
  }
  
  return indicators;
}

function getFoundationChecklist(categoryId: BASocY2CategoryId): string[] {
  switch (categoryId) {
    case 'msw_track':
      return [
        'Completed meaningful volunteer experience',
        'Researched MSW programs and specializations',
        'Connected with MSW students or alumni',
        'Developed fieldwork documentation skills',
      ];
    case 'mba_hr_route':
      return [
        'Started CAT preparation (basics covered)',
        'Improved quantitative aptitude score',
        'Built leadership experience in college',
        'Researched B-schools and HR curriculum',
      ];
    case 'ma_research':
      return [
        'Identified potential research areas',
        'Read academic papers beyond syllabus',
        'Connected with professors in interest area',
        'Understood M.A entrance patterns',
      ];
    case 'upsc_prep':
      return [
        'Completed sociology syllabus reading (first pass)',
        'Started answer writing practice',
        'Built current affairs reading habit',
        'Decided on coaching vs. self-study',
      ];
  }
}

function getYear2Milestones(categoryId: BASocY2CategoryId): string[] {
  switch (categoryId) {
    case 'msw_track':
      return [
        'Complete substantial fieldwork (50+ hours)',
        'Finalize MSW program preferences',
        'Begin MSW entrance preparation',
        'Build relationships with potential referees',
      ];
    case 'mba_hr_route':
      return [
        'Achieve baseline CAT mock score (150+)',
        'Complete quantitative aptitude syllabus',
        'Finalize target B-schools list',
        'Build strong extracurricular profile',
      ];
    case 'ma_research':
      return [
        'Narrow down research interest area',
        'Complete reading list in specialization',
        'Begin M.A entrance preparation',
        'Identify potential M.A supervisors',
      ];
    case 'upsc_prep':
      return [
        'Complete sociology optional first reading',
        'Write 50+ practice answers',
        'Complete prelims syllabus overview',
        'Establish consistent study routine',
      ];
  }
}

function getTransitionSignals(categoryId: BASocY2CategoryId): string[] {
  switch (categoryId) {
    case 'msw_track':
      return [
        'Ready if: fieldwork feels energizing, not draining',
        'Ready if: can articulate why social work over other paths',
        'Reconsider if: volunteer work feels like burden',
        'Reconsider if: financial concerns are significant',
      ];
    case 'mba_hr_route':
      return [
        'Ready if: CAT prep feels challenging but doable',
        'Ready if: corporate culture appeals despite critiques',
        'Reconsider if: quantitative sections feel impossible',
        'Reconsider if: business world feels alienating',
      ];
    case 'ma_research':
      return [
        'Ready if: reading academic papers feels exciting',
        'Ready if: can identify genuine research questions',
        'Reconsider if: academic work feels like burden',
        'Reconsider if: timeline feels too long',
      ];
    case 'upsc_prep':
      return [
        'Ready if: answer writing practice shows improvement',
        'Ready if: current affairs reading is consistent',
        'Reconsider if: preparation feels overwhelming already',
        'Reconsider if: motivation is primarily external',
      ];
  }
}

function getParentConversationPoints(categoryId: BASocY2CategoryId, alignment: BASocY2AlignmentLevel): string[] {
  const basePoints: Record<BASocY2CategoryId, string[]> = {
    msw_track: [
      'Year 2 volunteer work is building real experience',
      'MSW from good institutes (TISS) opens quality opportunities',
      'Social work is a professional career, not charity',
      'Financial planning: early years modest, growth with experience',
    ],
    mba_hr_route: [
      'CAT preparation has started alongside academics',
      'Sociology provides unique perspective for HR roles',
      'MBA-HR from good B-schools leads to strong packages',
      'This is a strategic pivot, not abandoning sociology',
    ],
    ma_research: [
      'Academic interest is deepening and genuine',
      'M.A from top universities is competitive and respected',
      'Professor career offers stability and intellectual fulfillment',
      'Timeline is long but endpoint is secure',
    ],
    upsc_prep: [
      'Year 2 is foundation building, not full-time prep yet',
      'Sociology optional has high scoring potential',
      'Clear attempt limit and backup plan being developed',
      'Family support will be crucial in coming years',
    ],
  };
  
  const points = [...basePoints[categoryId]];
  
  if (alignment === 'strong') {
    points.unshift('Year 2 shows strong alignment with this path');
  } else if (alignment === 'moderate') {
    points.unshift('This path shows moderate fit — Year 2 is for building foundation');
  } else {
    points.unshift('Still exploring — Year 2 will bring more clarity');
  }
  
  return points;
}

// ============================================================================
// MAIN COMPUTE FUNCTION
// ============================================================================

export function computeCategories(indices: BASocY2Indices): BASocY2CategoryResult[] {
  const results: BASocY2CategoryResult[] = [];
  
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
      clarity_indicators: getClarityIndicators(def.id, indices),
      foundation_checklist: getFoundationChecklist(def.id),
      year2_milestones: getYear2Milestones(def.id),
      transition_signals: getTransitionSignals(def.id),
    });
  }
  
  // Sort by score descending
  results.sort((a, b) => b.score - a.score);
  
  return results;
}

export { CATEGORY_DEFINITIONS };


