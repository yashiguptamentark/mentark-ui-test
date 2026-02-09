/**
 * BA PSYCHOLOGY YEAR 2 - CATEGORIES & SCORING
 * 
 * 4 Career Categories for Psychology Year 2 students:
 * 1. Clinical Psychology - Therapy/treatment path
 * 2. I/O Psychology - Corporate/HR path
 * 3. Counseling Psychology - Guidance/support path
 * 4. Research & Academia - Academic research path
 * 
 * Year 2 Context:
 * - Focus on foundation building, not just exploration
 * - Clarity should be developing
 * - Skills and practical exposure matter more
 */

import {
  BAPsychY2CategoryId,
  BAPsychY2CategoryResult,
  BAPsychY2AlignmentLevel,
  BAPsychY2Indices,
} from './types';

// ============================================================================
// CATEGORY DEFINITIONS
// ============================================================================

interface CategoryDefinition {
  id: BAPsychY2CategoryId;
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

function computeCategoryScore(indices: BAPsychY2Indices, weights: CategoryDefinition['weights']): number {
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

function getAlignment(score: number): BAPsychY2AlignmentLevel {
  if (score >= 70) return 'strong';
  if (score >= 45) return 'moderate';
  return 'exploratory';
}

function checkBlockers(indices: BAPsychY2Indices, blockers: string[]): { blocked: boolean; reasons: string[] } {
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
          reasons.push('This path requires 7-14 years of training and education');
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
// WHY FIT (Updated for Year 2)
// ============================================================================

function getWhyFit(categoryId: BAPsychY2CategoryId, indices: BAPsychY2Indices): string[] {
  const reasons: string[] = [];
  
  switch (categoryId) {
    case 'clinical_psychology':
      if (indices.empathy_quotient >= 60) reasons.push('Strong emotional sensitivity for therapeutic work');
      if (indices.clinical_orientation >= 55) reasons.push('Sustained interest in mental health treatment');
      if (indices.people_comfort >= 55) reasons.push('Comfortable with deep interpersonal engagement');
      if (indices.long_term_commitment >= 50) reasons.push('Committed to extended education path');
      if (indices.scientific_mindset >= 50) reasons.push('Values evidence-based approaches');
      if (indices.foundation_strength >= 50) reasons.push('Building solid academic foundation');
      break;
      
    case 'io_psychology':
      if (indices.organizational_orientation >= 55) reasons.push('Clear interest in workplace dynamics');
      if (indices.scientific_mindset >= 55) reasons.push('Strong analytical mindset for HR analytics');
      if (indices.research_orientation >= 45) reasons.push('Research skills valuable for corporate roles');
      if (indices.people_comfort >= 50) reasons.push('Comfortable working in team settings');
      if (indices.foundation_strength >= 50) reasons.push('Developing practical business skills');
      break;
      
    case 'counseling_psychology':
      if (indices.counseling_orientation >= 55) reasons.push('Natural inclination toward guidance work');
      if (indices.empathy_quotient >= 55) reasons.push('Strong emotional attunement');
      if (indices.people_comfort >= 60) reasons.push('Excellent interpersonal comfort');
      if (indices.clinical_orientation >= 40) reasons.push('Understanding of psychological principles');
      if (indices.foundation_strength >= 45) reasons.push('Building counseling fundamentals');
      break;
      
    case 'research_academia':
      if (indices.research_orientation >= 60) reasons.push('Strong drive for academic research');
      if (indices.scientific_mindset >= 60) reasons.push('Excellent methodological skills');
      if (indices.long_term_commitment >= 55) reasons.push('Committed to long academic journey');
      if (indices.foundation_strength >= 55) reasons.push('Building strong research foundation');
      break;
  }
  
  return reasons.length > 0 ? reasons : ['Continue building foundation to clarify fit'];
}

// ============================================================================
// WHAT DEMANDS (Year 2 Context)
// ============================================================================

function getWhatDemands(categoryId: BAPsychY2CategoryId): string[] {
  switch (categoryId) {
    case 'clinical_psychology':
      return [
        'Year 2-3: Focus on abnormal psychology and assessment courses',
        'Year 2-3: Volunteer at mental health organizations',
        'Year 3: Start preparing for M.A entrance exams',
        'Post-BA: M.A in Clinical Psychology from recognized institution',
        'Post-M.A: M.Phil from RCI-recognized program (very competitive)',
        'Total remaining: 6-10 years to established practice',
      ];
      
    case 'io_psychology':
      return [
        'Year 2-3: Focus on organizational psychology and statistics',
        'Year 2-3: Seek HR internships during breaks',
        'Year 3: Decide between M.A I/O Psychology or MBA HR',
        'Post-BA: M.A I/O or MBA HR (2 years)',
        'Post-MA: Entry into corporate HR or consulting',
        'Total remaining: 3-5 years to established role',
      ];
      
    case 'counseling_psychology':
      return [
        'Year 2-3: Focus on counseling theories and communication',
        'Year 2-3: Practice active listening, peer counseling',
        'Year 3: Research M.A Counseling programs',
        'Post-BA: M.A in Counseling Psychology',
        'Post-MA: Certifications in specific areas (school, career)',
        'Total remaining: 4-6 years to established practice',
      ];
      
    case 'research_academia':
      return [
        'Year 2-3: Excel in research methods and statistics',
        'Year 2-3: Assist faculty with research projects',
        'Year 3: Build research portfolio, identify PhD areas',
        'Post-BA: M.A from research-focused institution',
        'Post-MA: PhD and UGC NET qualification',
        'Total remaining: 8-12 years to academic position',
      ];
  }
}

// ============================================================================
// WHAT TO WATCH (Year 2 Context)
// ============================================================================

function getWhatToWatch(categoryId: BAPsychY2CategoryId): string[] {
  switch (categoryId) {
    case 'clinical_psychology':
      return [
        'M.Phil competition is intense - start building strong profile now',
        'Emotional toll increases with clinical exposure',
        'Geographic flexibility may be required for M.Phil seats',
        'Financial planning needed for 6-10 more years',
        'Backup paths should be considered',
      ];
      
    case 'io_psychology':
      return [
        'Corporate environment may differ from expectations',
        'MBA HR candidates may have advantage in some roles',
        'Business skills need development alongside psychology',
        'Work-life balance varies significantly by organization',
        'Corporate psychology focus shifts from individual to organizational goals',
      ];
      
    case 'counseling_psychology':
      return [
        'Pay is generally lower than other psychology paths',
        'School counseling may involve administrative duties',
        'Private practice requires building referral networks',
        'Certification requirements vary by setting',
        'May need additional qualifications for specialized roles',
      ];
      
    case 'research_academia':
      return [
        'Academic job market is highly competitive',
        'Publishing pressure starts early',
        'PhD takes 4-6 years with modest stipend',
        'Geographic mobility often required',
        'Combining research with applied work may be necessary',
      ];
  }
}

// ============================================================================
// CLARITY INDICATORS (Year 2 Specific)
// ============================================================================

function getClarityIndicators(categoryId: BAPsychY2CategoryId): string[] {
  switch (categoryId) {
    case 'clinical_psychology':
      return [
        'You find yourself drawn to abnormal psychology content',
        'Volunteering with mental health organizations feels meaningful',
        'You can imagine yourself in a therapy room',
        'Long training timeline doesn\'t deter you',
        'You\'re already exploring therapy approaches',
      ];
      
    case 'io_psychology':
      return [
        'Corporate case studies interest you more than clinical cases',
        'HR internships feel engaging, not just tolerable',
        'You enjoy analyzing organizational dynamics',
        'Business applications of psychology excite you',
        'You\'re comfortable with data and metrics',
      ];
      
    case 'counseling_psychology':
      return [
        'Helping peers with decisions feels natural and rewarding',
        'You prefer guidance over diagnosis',
        'School or career settings appeal to you',
        'Shorter training timeline is a plus',
        'You value everyday life support over clinical treatment',
      ];
      
    case 'research_academia':
      return [
        'Research papers interest you, not just bore you',
        'You enjoy asking "why" more than "how to apply"',
        'Teaching others is appealing',
        'You can imagine yourself in academia',
        'Statistics feels like a useful tool, not a burden',
      ];
  }
}

// ============================================================================
// FOUNDATION CHECKLIST (Year 2 Specific)
// ============================================================================

function getFoundationChecklist(categoryId: BAPsychY2CategoryId): string[] {
  switch (categoryId) {
    case 'clinical_psychology':
      return [
        'Excel in abnormal psychology courses',
        'Volunteer at mental health helplines (iCall, Vandrevala)',
        'Read introductory therapy books (Yalom, Rogers)',
        'Develop self-awareness practices',
        'Build stress management skills',
        'Start connecting with clinical faculty',
      ];
      
    case 'io_psychology':
      return [
        'Focus on organizational psychology courses',
        'Learn Excel and basic data analysis',
        'Seek HR internship during summer',
        'Study business basics independently',
        'Practice presentation skills',
        'Connect with I/O psychology alumni',
      ];
      
    case 'counseling_psychology':
      return [
        'Focus on counseling theories and techniques',
        'Practice active listening with peers',
        'Volunteer in peer counseling programs',
        'Shadow school or career counselors',
        'Develop empathy and patience',
        'Research M.A counseling programs',
      ];
      
    case 'research_academia':
      return [
        'Excel in research methods and statistics',
        'Learn statistical software (SPSS, R)',
        'Assist faculty with research projects',
        'Start reading journal articles in interest area',
        'Develop scientific writing skills',
        'Build relationships with research mentors',
      ];
  }
}

// ============================================================================
// YEAR 2 MILESTONES
// ============================================================================

function getYear2Milestones(categoryId: BAPsychY2CategoryId): string[] {
  switch (categoryId) {
    case 'clinical_psychology':
      return [
        'Complete at least 50 hours of mental health volunteering',
        'Read 2-3 foundational therapy books',
        'Identify 2-3 M.A programs to target',
        'Have clarity on whether clinical work resonates',
        'Build relationship with at least one clinical faculty',
      ];
      
    case 'io_psychology':
      return [
        'Complete at least one HR internship',
        'Develop basic data analysis skills',
        'Understand difference between M.A I/O and MBA HR',
        'Have clarity on corporate vs academic preference',
        'Build network with HR professionals',
      ];
      
    case 'counseling_psychology':
      return [
        'Complete peer counseling training or equivalent',
        'Have at least 20 hours of counseling-type conversations',
        'Identify preferred counseling context (school, career, etc.)',
        'Research M.A counseling programs',
        'Have clarity on counseling vs clinical preference',
      ];
      
    case 'research_academia':
      return [
        'Assist with at least one faculty research project',
        'Learn basics of SPSS or R',
        'Read at least 10 research papers in interest area',
        'Identify potential research mentors',
        'Have clarity on research area of interest',
      ];
  }
}

// ============================================================================
// PARENT CONVERSATION POINTS (Year 2 Context)
// ============================================================================

export function getParentConversationPoints(categoryId: BAPsychY2CategoryId): string[] {
  const commonPoints = [
    'Year 2 is about building foundations, not final decisions',
    'Clarity is developing - this is normal and healthy',
    'Practical exposure this year will inform better decisions',
    'Multiple paths remain open while foundations are built',
  ];
  
  switch (categoryId) {
    case 'clinical_psychology':
      return [
        ...commonPoints,
        'Clinical psychology interest is sustained and deepening',
        'Building practical exposure through volunteering',
        'M.Phil competition is intense - building strong profile',
        'Long timeline (6-10 years) but meaningful career',
        'Backup paths being considered alongside primary interest',
      ];
      
    case 'io_psychology':
      return [
        ...commonPoints,
        'Corporate psychology offers good financial prospects',
        'Building practical skills through internships',
        'Shorter path to career (3-5 years post-BA)',
        'M.A I/O or MBA HR - decision coming in Year 3',
        'Psychology background is valuable in corporate settings',
      ];
      
    case 'counseling_psychology':
      return [
        ...commonPoints,
        'Counseling preference is forming over clinical',
        'Building helping skills through practical experience',
        'Shorter path than clinical (4-6 years post-BA)',
        'Multiple settings available (schools, careers, organizations)',
        'Meaningful work with good work-life balance',
      ];
      
    case 'research_academia':
      return [
        ...commonPoints,
        'Research and teaching interest is emerging',
        'Building research skills through faculty projects',
        'Long path (8-12 years) but intellectually fulfilling',
        'Academic positions offer stability once achieved',
        'Can combine research with consulting for income',
      ];
  }
}

// ============================================================================
// MAIN COMPUTE FUNCTION
// ============================================================================

export function computeCategories(indices: BAPsychY2Indices): BAPsychY2CategoryResult[] {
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
      clarity_indicators: getClarityIndicators(def.id),
      foundation_checklist: getFoundationChecklist(def.id),
      year2_milestones: getYear2Milestones(def.id),
      parent_conversation_points: getParentConversationPoints(def.id),
    };
  }).sort((a, b) => b.score - a.score);
}

export { CATEGORY_DEFINITIONS };


