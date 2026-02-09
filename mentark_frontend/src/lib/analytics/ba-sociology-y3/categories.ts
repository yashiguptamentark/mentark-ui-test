/**
 * BA SOCIOLOGY YEAR 3 - CATEGORIES & SCORING
 * 
 * Year 3 categories focus on application and transition:
 * 1. MSW Application - Final prep and applications
 * 2. MBA HR Application - CAT/XAT and B-school applications
 * 3. M.A Application - Entrance exams and applications
 * 4. UPSC Full-time - Transition to full preparation
 */

import {
  BASocY3CategoryId,
  BASocY3CategoryResult,
  BASocY3AlignmentLevel,
  BASocY3Indices,
} from './types';

// ============================================================================
// CATEGORY DEFINITIONS
// ============================================================================

interface CategoryDefinition {
  id: BASocY3CategoryId;
  label: string;
  one_liner: string;
  weights: {
    msw_orientation: number;
    mba_hr_orientation: number;
    research_orientation: number;
    upsc_orientation: number;
    transition_readiness: number;
    application_readiness: number;
    decision_confidence: number;
    empathy_quotient: number;
    analytical_mindset: number;
    long_term_commitment: number;
  };
  blockers: string[];
}

const CATEGORY_DEFINITIONS: CategoryDefinition[] = [
  {
    id: 'msw_application',
    label: 'MSW Application',
    one_liner: 'TISS/DU MSW entrance and applications — field work completion, interview prep',
    weights: {
      msw_orientation: 0.25,
      mba_hr_orientation: 0.0,
      research_orientation: 0.05,
      upsc_orientation: 0.0,
      transition_readiness: 0.10,
      application_readiness: 0.10,
      decision_confidence: 0.05,
      empathy_quotient: 0.25,
      analytical_mindset: 0.05,
      long_term_commitment: 0.15,
    },
    blockers: ['low_empathy', 'unprepared_entrance', 'weak_fieldwork'],
  },
  {
    id: 'mba_hr_application',
    label: 'MBA HR Application',
    one_liner: 'CAT/XAT attempts, B-school applications, GD/PI preparation',
    weights: {
      msw_orientation: 0.0,
      mba_hr_orientation: 0.25,
      research_orientation: 0.05,
      upsc_orientation: 0.0,
      transition_readiness: 0.10,
      application_readiness: 0.15,
      decision_confidence: 0.05,
      empathy_quotient: 0.05,
      analytical_mindset: 0.25,
      long_term_commitment: 0.10,
    },
    blockers: ['low_cat_prep', 'unclear_commitment', 'weak_profile'],
  },
  {
    id: 'ma_application',
    label: 'M.A Application',
    one_liner: 'JNU/DU/TISS entrance preparation, research interest clarity, academic writing',
    weights: {
      msw_orientation: 0.0,
      mba_hr_orientation: 0.0,
      research_orientation: 0.30,
      upsc_orientation: 0.05,
      transition_readiness: 0.10,
      application_readiness: 0.10,
      decision_confidence: 0.05,
      empathy_quotient: 0.05,
      analytical_mindset: 0.25,
      long_term_commitment: 0.10,
    },
    blockers: ['unclear_research_interest', 'unprepared_entrance', 'weak_academics'],
  },
  {
    id: 'upsc_fulltime',
    label: 'UPSC Full-time',
    one_liner: 'Transition to full-time UPSC preparation, optional completion, backup planning',
    weights: {
      msw_orientation: 0.0,
      mba_hr_orientation: 0.0,
      research_orientation: 0.10,
      upsc_orientation: 0.30,
      transition_readiness: 0.10,
      application_readiness: 0.05,
      decision_confidence: 0.10,
      empathy_quotient: 0.0,
      analytical_mindset: 0.15,
      long_term_commitment: 0.20,
    },
    blockers: ['unclear_motivation', 'no_backup_plan', 'weak_foundation'],
  },
];

// ============================================================================
// SCORING FUNCTIONS
// ============================================================================

function computeCategoryScore(indices: BASocY3Indices, weights: CategoryDefinition['weights']): number {
  let score = 0;
  score += indices.msw_orientation * weights.msw_orientation;
  score += indices.mba_hr_orientation * weights.mba_hr_orientation;
  score += indices.research_orientation * weights.research_orientation;
  score += indices.upsc_orientation * weights.upsc_orientation;
  score += indices.transition_readiness * weights.transition_readiness;
  score += indices.application_readiness * weights.application_readiness;
  score += indices.decision_confidence * weights.decision_confidence;
  score += indices.empathy_quotient * weights.empathy_quotient;
  score += indices.analytical_mindset * weights.analytical_mindset;
  score += indices.long_term_commitment * weights.long_term_commitment;
  
  return Math.round(Math.min(100, Math.max(0, score)));
}

function getAlignment(score: number): BASocY3AlignmentLevel {
  if (score >= 70) return 'strong';
  if (score >= 45) return 'moderate';
  return 'exploratory';
}

function checkBlockers(indices: BASocY3Indices, blockers: string[]): { blocked: boolean; reasons: string[] } {
  const reasons: string[] = [];
  
  for (const blocker of blockers) {
    switch (blocker) {
      case 'low_empathy':
        if (indices.empathy_quotient < 40) {
          reasons.push('Social work requires strong empathy; consider if this fits');
        }
        break;
      case 'unprepared_entrance':
        if (indices.application_readiness < 40) {
          reasons.push('Entrance preparation seems insufficient for competitive exams');
        }
        break;
      case 'weak_fieldwork':
        if (indices.transition_readiness < 40 && indices.msw_orientation < 50) {
          reasons.push('MSW applications require substantial fieldwork experience');
        }
        break;
      case 'low_cat_prep':
        if (indices.application_readiness < 45 && indices.analytical_mindset < 50) {
          reasons.push('CAT requires strong quantitative preparation');
        }
        break;
      case 'unclear_commitment':
        if (indices.decision_confidence < 40) {
          reasons.push('MBA requires clear commitment; uncertainty may affect outcomes');
        }
        break;
      case 'weak_profile':
        if (indices.transition_readiness < 40) {
          reasons.push('B-school applications need strong extracurricular profile');
        }
        break;
      case 'unclear_research_interest':
        if (indices.research_orientation < 45 && indices.decision_confidence < 45) {
          reasons.push('M.A interviews test genuine research interest');
        }
        break;
      case 'weak_academics':
        if (indices.analytical_mindset < 45) {
          reasons.push('Academic path needs strong conceptual foundation');
        }
        break;
      case 'unclear_motivation':
        if (indices.decision_confidence < 40 && indices.long_term_commitment < 45) {
          reasons.push('UPSC needs crystal-clear motivation for 2-3 years of prep');
        }
        break;
      case 'no_backup_plan':
        if (indices.backup_planning < 40) {
          reasons.push('UPSC success rate is low; backup planning is essential');
        }
        break;
      case 'weak_foundation':
        if (indices.upsc_orientation < 45 && indices.analytical_mindset < 45) {
          reasons.push('UPSC optional needs strong conceptual foundation');
        }
        break;
    }
  }
  
  return { blocked: reasons.length >= 2, reasons };
}

// ============================================================================
// CONTENT GENERATION
// ============================================================================

function getWhyFit(categoryId: BASocY3CategoryId, indices: BASocY3Indices): string[] {
  const reasons: string[] = [];
  
  switch (categoryId) {
    case 'msw_application':
      if (indices.empathy_quotient >= 60) reasons.push('Strong empathy foundation for social work');
      if (indices.msw_orientation >= 55) reasons.push('Clear direction toward MSW confirmed');
      if (indices.transition_readiness >= 50) reasons.push('Ready for MSW entrance and applications');
      if (indices.application_readiness >= 50) reasons.push('Fieldwork and profile are strong');
      if (reasons.length === 0) reasons.push('MSW path remains viable with focused preparation');
      break;
      
    case 'mba_hr_application':
      if (indices.mba_hr_orientation >= 55) reasons.push('Corporate interest confirmed over 3 years');
      if (indices.analytical_mindset >= 55) reasons.push('Analytical skills developed for CAT');
      if (indices.application_readiness >= 50) reasons.push('CAT preparation on track');
      if (indices.transition_readiness >= 50) reasons.push('Profile strong for B-school applications');
      if (reasons.length === 0) reasons.push('MBA-HR viable with focused CAT preparation');
      break;
      
    case 'ma_application':
      if (indices.research_orientation >= 60) reasons.push('Genuine research interest confirmed');
      if (indices.analytical_mindset >= 60) reasons.push('Strong analytical foundation');
      if (indices.application_readiness >= 50) reasons.push('M.A entrance preparation solid');
      if (indices.long_term_commitment >= 55) reasons.push('Ready for long academic journey');
      if (reasons.length === 0) reasons.push('Academic path viable with focused preparation');
      break;
      
    case 'upsc_fulltime':
      if (indices.upsc_orientation >= 55) reasons.push('Civil services commitment clear');
      if (indices.long_term_commitment >= 55) reasons.push('Ready for multi-year preparation');
      if (indices.backup_planning >= 50) reasons.push('Backup planning in place');
      if (indices.analytical_mindset >= 50) reasons.push('Strong foundation for optional');
      if (reasons.length === 0) reasons.push('UPSC path viable with clear backup planning');
      break;
  }
  
  return reasons.slice(0, 4);
}

function getWhatDemands(categoryId: BASocY3CategoryId): string[] {
  switch (categoryId) {
    case 'msw_application':
      return [
        'TISSNET/DU entrance preparation and attempt',
        'Complete and document substantial fieldwork',
        'Prepare for GD and personal interviews',
        'Articulate clear MSW specialization choice',
        'Have backup plan if top programs don\'t work out',
      ];
      
    case 'mba_hr_application':
      return [
        'CAT/XAT attempt with targeted percentile',
        'Strong GD/PI preparation (leverage sociology)',
        'Build compelling Statement of Purpose',
        'Apply to mix of aspirational and safe B-schools',
        'Have backup if CAT percentile falls short',
      ];
      
    case 'ma_application':
      return [
        'JNU/DU/TISS entrance exam preparation',
        'Clear research interest for interviews',
        'Strong academic writing samples',
        'Apply to multiple universities',
        'Consider NET preparation alongside',
      ];
      
    case 'upsc_fulltime':
      return [
        'Complete sociology optional thoroughly',
        'Establish full-time preparation routine',
        'Join test series and answer evaluation',
        'Clear family expectations and timeline',
        'Have activated backup plan',
      ];
  }
}

function getWhatToWatch(categoryId: BASocY3CategoryId): string[] {
  switch (categoryId) {
    case 'msw_application':
      return [
        'TISS acceptance rate is very low (~5%) — have backups',
        'Don\'t over-focus on one program',
        'Interview preparation is crucial — practice articulating your journey',
        'Financial planning for MSW years',
      ];
      
    case 'mba_hr_application':
      return [
        'CAT is unpredictable — have realistic expectations',
        'Don\'t compromise on B-school quality for quick admission',
        'GD/PI is where sociology background helps — prepare well',
        'Consider 1-year work experience if CAT doesn\'t go well',
      ];
      
    case 'ma_application':
      return [
        'M.A entrances are highly competitive',
        'Don\'t put all eggs in JNU basket — apply widely',
        'Research interest must be genuine for interviews',
        'Consider gap year if entrances don\'t work out',
      ];
      
    case 'upsc_fulltime':
      return [
        'First attempt is learning — don\'t be disheartened',
        'Mental health risks — build support systems',
        'Family expectations must be realistic',
        'Don\'t extend beyond defined attempt limit',
      ];
  }
}

function getAccessGates(categoryId: BASocY3CategoryId): string[] {
  switch (categoryId) {
    case 'msw_application':
      return [
        'TISSNET + Interview for TISS',
        'DU MSW Entrance Exam',
        'Substantial documented fieldwork',
        'Clear specialization preference',
      ];
    case 'mba_hr_application':
      return [
        'CAT/XAT/SNAP/NMAT scores',
        'GD/PI performance',
        'Strong SOP and recommendations',
        'Work experience (optional but helpful)',
      ];
    case 'ma_application':
      return [
        'JNU/DU/HCU/TISS entrance exams',
        'Interview performance',
        'Academic record (BA marks)',
        'Writing sample quality',
      ];
    case 'upsc_fulltime':
      return [
        'Prelims clearance',
        'Mains clearance',
        'Interview performance',
        'Medical and document verification',
      ];
  }
}

function getNext6MonthsActions(categoryId: BASocY3CategoryId): string[] {
  switch (categoryId) {
    case 'msw_application':
      return [
        'Complete TISSNET preparation',
        'Finalize fieldwork documentation',
        'Practice GD and interview scenarios',
        'Submit applications to target programs',
      ];
    case 'mba_hr_application':
      return [
        'Take CAT/XAT (November-January)',
        'Prepare for GD/PI (January-March)',
        'Submit B-school applications',
        'Practice case studies and current affairs',
      ];
    case 'ma_application':
      return [
        'Complete entrance exam preparation',
        'Take JNU/DU/TISS entrances',
        'Prepare for interviews',
        'Finalize research interest statement',
      ];
    case 'upsc_fulltime':
      return [
        'Complete optional (Sociology) revision',
        'Begin full GS preparation',
        'Join test series',
        'Establish study routine',
      ];
  }
}

function getNext12MonthsActions(categoryId: BASocY3CategoryId): string[] {
  switch (categoryId) {
    case 'msw_application':
      return [
        'Join MSW program (if selected)',
        'If not selected, execute backup plan',
        'Consider reapplication strategy',
        'Explore alternative MSW programs',
      ];
    case 'mba_hr_application':
      return [
        'Join B-school (if selected)',
        'If CAT poor, consider XAT/SNAP or gap year',
        'Summer internship preparation',
        'Network building begins',
      ];
    case 'ma_application':
      return [
        'Join M.A program (if selected)',
        'If not selected, consider other universities',
        'Begin research exploration',
        'Consider NET preparation',
      ];
    case 'upsc_fulltime':
      return [
        'Attempt Prelims (May-June)',
        'Mains preparation (if cleared)',
        'Analyze attempt and iterate',
        'Continue backup planning',
      ];
  }
}

function getBackupRoutes(categoryId: BASocY3CategoryId): string[] {
  switch (categoryId) {
    case 'msw_application':
      return [
        'M.A Sociology if MSW doesn\'t work',
        'Development sector entry with BA',
        'CSR roles in corporates',
        'Reapplication next year with experience',
      ];
    case 'mba_hr_application':
      return [
        '1-year work experience then reapply',
        'Tier-2 B-school then transfer/CAT retake',
        'HR certifications and direct corporate entry',
        'MBA preparation while working',
      ];
    case 'ma_application':
      return [
        'State university M.A programs',
        'Distance M.A from IGNOU',
        'Content writing / research assistant roles',
        'Reapplication next year',
      ];
    case 'upsc_fulltime':
      return [
        'State PSC exams',
        'SSC/Bank PO exams',
        'M.A + NET for teaching',
        'MBA preparation if UPSC interest wanes',
      ];
  }
}

function getParentConversationPoints(categoryId: BASocY3CategoryId, alignment: BASocY3AlignmentLevel): string[] {
  const basePoints: Record<BASocY3CategoryId, string[]> = {
    msw_application: [
      'MSW applications happening now — outcomes expected by April-May',
      'TISS is highly competitive; other programs are good too',
      'Fieldwork experience is strong and documented',
      'Backup plan in place if top programs don\'t work',
      'MSW leads to professional career with growth',
    ],
    mba_hr_application: [
      'CAT/XAT happening — results in January-February',
      'Applying to mix of aspirational and realistic B-schools',
      'GD/PI preparation leveraging sociology background',
      'Backup plan if CAT percentile isn\'t as expected',
      'MBA-HR placements are strong (₹10-20 LPA from good schools)',
    ],
    ma_application: [
      'M.A entrances happening — JNU, DU, TISS',
      'Research interest is clear and genuine',
      'Academic path leads to stable professor career',
      'Multiple university applications as backup',
      'PhD and NET as next steps after M.A',
    ],
    upsc_fulltime: [
      'Transitioning to full-time UPSC preparation',
      'Clear attempt limit defined (e.g., 3 attempts)',
      'Backup plan in place and activated',
      'Family support crucial for next 2-3 years',
      'Success rate is low — not reflection of capability',
    ],
  };
  
  const points = [...basePoints[categoryId]];
  
  if (alignment === 'strong') {
    points.unshift('Strong alignment confirmed — focused execution now');
  } else if (alignment === 'moderate') {
    points.unshift('Moderate alignment — final year to confirm or adjust');
  } else {
    points.unshift('Still clarifying — final year decisions being made');
  }
  
  return points;
}

// ============================================================================
// MAIN COMPUTE FUNCTION
// ============================================================================

export function computeCategories(indices: BASocY3Indices): BASocY3CategoryResult[] {
  const results: BASocY3CategoryResult[] = [];
  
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
      access_gates: getAccessGates(def.id),
      next_6_months_actions: getNext6MonthsActions(def.id),
      next_12_months_actions: getNext12MonthsActions(def.id),
      backup_routes: getBackupRoutes(def.id),
    });
  }
  
  results.sort((a, b) => b.score - a.score);
  
  return results;
}

export { CATEGORY_DEFINITIONS };


