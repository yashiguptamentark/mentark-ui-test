/**
 * BA PSYCHOLOGY YEAR 3 - CATEGORIES & SCORING
 *
 * Year 3 Context:
 * - Decision support (primary + backup)
 * - Transition readiness (portfolio, admissions, feasibility)
 * - Realistic access gates and execution steps
 */

import {
  BAPsychY3AlignmentLevel,
  BAPsychY3CategoryId,
  BAPsychY3CategoryResult,
  BAPsychY3Indices,
} from './types';

interface CategoryDefinition {
  id: BAPsychY3CategoryId;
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
    transition_readiness: number;
    portfolio_strength: number;
    admissions_readiness: number;
  };
  blockers: string[];
}

const CATEGORY_DEFINITIONS: CategoryDefinition[] = [
  {
    id: 'clinical_psychology',
    label: 'Clinical Psychology',
    one_liner: 'Therapy & treatment path — high impact, high gatekeeping (RCI).',
    weights: {
      clinical_orientation: 0.22,
      organizational_orientation: 0.0,
      counseling_orientation: 0.08,
      research_orientation: 0.05,
      empathy_quotient: 0.12,
      scientific_mindset: 0.06,
      people_comfort: 0.08,
      long_term_commitment: 0.09,
      transition_readiness: 0.12,
      portfolio_strength: 0.10,
      admissions_readiness: 0.08,
    },
    blockers: ['low_empathy', 'short_term_focus', 'low_exam_execution'],
  },
  {
    id: 'io_psychology',
    label: 'Industrial/Organizational Psychology',
    one_liner: 'Workplace psychology path — faster ROI, needs analytics + business comfort.',
    weights: {
      clinical_orientation: 0.0,
      organizational_orientation: 0.22,
      counseling_orientation: 0.05,
      research_orientation: 0.06,
      empathy_quotient: 0.05,
      scientific_mindset: 0.10,
      people_comfort: 0.06,
      long_term_commitment: 0.04,
      transition_readiness: 0.17,
      portfolio_strength: 0.15,
      admissions_readiness: 0.10,
    },
    blockers: ['low_analytical', 'low_portfolio', 'low_business_comfort'],
  },
  {
    id: 'counseling_psychology',
    label: 'Counseling Psychology',
    one_liner: 'Guidance & growth path — requires supervised practice + credibility-building.',
    weights: {
      clinical_orientation: 0.07,
      organizational_orientation: 0.03,
      counseling_orientation: 0.20,
      research_orientation: 0.03,
      empathy_quotient: 0.12,
      scientific_mindset: 0.04,
      people_comfort: 0.12,
      long_term_commitment: 0.05,
      transition_readiness: 0.17,
      portfolio_strength: 0.12,
      admissions_readiness: 0.05,
    },
    blockers: ['low_people_comfort', 'low_portfolio'],
  },
  {
    id: 'research_academia',
    label: 'Research & Academia',
    one_liner: 'Research + teaching path — long runway, requires output and mentorship.',
    weights: {
      clinical_orientation: 0.03,
      organizational_orientation: 0.03,
      counseling_orientation: 0.03,
      research_orientation: 0.22,
      empathy_quotient: 0.03,
      scientific_mindset: 0.14,
      people_comfort: 0.03,
      long_term_commitment: 0.10,
      transition_readiness: 0.15,
      portfolio_strength: 0.14,
      admissions_readiness: 0.10,
    },
    blockers: ['low_research_interest', 'low_scientific_mindset', 'low_exam_execution'],
  },
];

function computeCategoryScore(indices: BAPsychY3Indices, weights: CategoryDefinition['weights']): number {
  let score = 0;
  score += indices.clinical_orientation * weights.clinical_orientation;
  score += indices.organizational_orientation * weights.organizational_orientation;
  score += indices.counseling_orientation * weights.counseling_orientation;
  score += indices.research_orientation * weights.research_orientation;
  score += indices.empathy_quotient * weights.empathy_quotient;
  score += indices.scientific_mindset * weights.scientific_mindset;
  score += indices.people_comfort * weights.people_comfort;
  score += indices.long_term_commitment * weights.long_term_commitment;
  score += indices.transition_readiness * weights.transition_readiness;
  score += indices.portfolio_strength * weights.portfolio_strength;
  score += indices.admissions_readiness * weights.admissions_readiness;
  return Math.round(Math.min(100, Math.max(0, score)));
}

function getAlignment(score: number): BAPsychY3AlignmentLevel {
  if (score >= 70) return 'strong';
  if (score >= 45) return 'moderate';
  return 'exploratory';
}

function checkBlockers(indices: BAPsychY3Indices, blockers: string[]): { blocked: boolean; reasons: string[] } {
  const reasons: string[] = [];

  for (const blocker of blockers) {
    switch (blocker) {
      case 'low_empathy':
        if (indices.empathy_quotient < 30) reasons.push('Low empathy signals — clinical/counseling paths may feel draining.');
        break;
      case 'short_term_focus':
        if (indices.long_term_commitment < 40) reasons.push('Low long-term commitment — long training paths may become frustrating.');
        break;
      case 'low_exam_execution':
        if (indices.admissions_readiness < 40) reasons.push('Admissions/exam readiness looks low — gatekept paths may be difficult this cycle.');
        break;
      case 'low_analytical':
        if (indices.scientific_mindset < 40) reasons.push('Analytical/research mindset looks low — data-heavy roles may be hard right now.');
        break;
      case 'low_portfolio':
        if (indices.portfolio_strength < 40) reasons.push('Portfolio strength looks low — you may need evidence-building before committing.');
        break;
      case 'low_business_comfort':
        if (indices.people_comfort < 35) reasons.push('Lower people/collaboration comfort — corporate roles may feel stressful initially.');
        break;
      case 'low_research_interest':
        if (indices.research_orientation < 35) reasons.push('Research orientation looks low — academia path may not sustain motivation.');
        break;
      case 'low_scientific_mindset':
        if (indices.scientific_mindset < 45) reasons.push('Scientific mindset looks low — research-heavy track may become overwhelming.');
        break;
    }
  }

  return { blocked: reasons.length > 0, reasons };
}

function getWhyFit(categoryId: BAPsychY3CategoryId, indices: BAPsychY3Indices): string[] {
  const reasons: string[] = [];
  switch (categoryId) {
    case 'clinical_psychology':
      if (indices.clinical_orientation >= 55) reasons.push('Strong clinical pull (therapy/mental health interest).');
      if (indices.empathy_quotient >= 55) reasons.push('Empathy signals support client-facing work.');
      if (indices.transition_readiness >= 55) reasons.push('Execution readiness looks supportive for Year 3 steps.');
      if (indices.portfolio_strength >= 50) reasons.push('Some evidence/exposure foundation is forming.');
      break;
    case 'io_psychology':
      if (indices.organizational_orientation >= 55) reasons.push('Strong interest in workplace dynamics and systems.');
      if (indices.scientific_mindset >= 55) reasons.push('Data/analysis mindset supports HR analytics/assessment.');
      if (indices.portfolio_strength >= 55) reasons.push('Portfolio signals can translate to internships/jobs faster.');
      break;
    case 'counseling_psychology':
      if (indices.counseling_orientation >= 55) reasons.push('Strong guidance/support orientation.');
      if (indices.people_comfort >= 55) reasons.push('Comfort with interpersonal work supports counseling practice.');
      if (indices.transition_readiness >= 50) reasons.push('Readiness to build supervised practice and credibility.');
      break;
    case 'research_academia':
      if (indices.research_orientation >= 55) reasons.push('Research curiosity is strong.');
      if (indices.scientific_mindset >= 55) reasons.push('Scientific mindset supports methods + writing.');
      if (indices.long_term_commitment >= 55) reasons.push('Long runway tolerance fits academia.');
      break;
  }
  return reasons.length ? reasons : ['Fit is still forming — treat Year 3 as a structured experiment.'];
}

function getWhatDemands(categoryId: BAPsychY3CategoryId): string[] {
  switch (categoryId) {
    case 'clinical_psychology':
      return [
        'Target M.A Psychology / Clinical programs (entrance timeline + shortlist).',
        'Build supervised exposure: helplines/NGO/hospital observation (document hours).',
        'Strengthen abnormal psychology + assessment fundamentals.',
        'Understand the RCI M.Phil gate (high competition; backup plans mandatory).',
      ];
    case 'io_psychology':
      return [
        'Portfolio: HR internship + 1–2 analytics projects (Excel/SPSS, surveys, dashboards).',
        'Learn assessment basics (psychometrics, validity, bias).',
        'Shortlist M.A I/O programs or MBA-HR (decide based on role goals).',
        'Build network: LinkedIn + alumni + HR communities.',
      ];
    case 'counseling_psychology':
      return [
        'Supervised helping practice (peer support / mentoring / guided sessions).',
        'Shortlist M.A Counseling programs + practicum-heavy courses.',
        'Credibility: workshop certificates + reflective logs + recommendations.',
        'Define your niche: school / career / youth / wellbeing.',
      ];
    case 'research_academia':
      return [
        'Research output: RA work + small study + poster/paper submission.',
        'Methods + statistics comfort (SPSS/R basics).',
        'Shortlist research-focused M.A programs; build faculty mentorship.',
        'Begin planning PhD/NET timeline (not commitment, just readiness).',
      ];
  }
}

function getWhatToWatch(categoryId: BAPsychY3CategoryId): string[] {
  switch (categoryId) {
    case 'clinical_psychology':
      return [
        'RCI M.Phil seats are limited — plan backup route early.',
        'Emotional load can increase fast — supervision/self-care matters.',
        'Misunderstanding the licensing pathway can derail years.',
        'Entrance timelines are unforgiving — start calendar planning now.',
      ];
    case 'io_psychology':
      return [
        'Corporate work can feel political; learn stakeholder management.',
        'Data skills need proof (projects), not just interest.',
        'MBA path competitive; MA path needs strong internships.',
        'Role clarity: HR generalist vs analytics vs OD vs consulting.',
      ];
    case 'counseling_psychology':
      return [
        'Pay can be lower early — plan finances and settings.',
        'Ethics + boundaries are essential; avoid informal “therapy”.',
        'Need supervised practice to build credibility.',
        'Market can be fragmented; niche + referrals matter.',
      ];
    case 'research_academia':
      return [
        'Academic market is competitive; output consistency matters.',
        'Publishing takes time; learn rejection resilience.',
        'Funding and geography constraints are real.',
        'Avoid doing “research” without mentorship — quality beats quantity.',
      ];
  }
}

function getAccessGates(categoryId: BAPsychY3CategoryId): string[] {
  switch (categoryId) {
    case 'clinical_psychology':
      return [
        'M.A admissions → program quality matters.',
        'RCI M.Phil admission → major gate.',
        'Supervised hours and ethical practice requirements.',
      ];
    case 'io_psychology':
      return [
        'Internship access and project portfolio.',
        'MBA entrance (CAT/XAT) if choosing MBA.',
        'Proof of analytics + assessment skills.',
      ];
    case 'counseling_psychology':
      return [
        'Quality practicum exposure (supervision).',
        'Credibility: certifications + references.',
        'Clear niche and placement pathways.',
      ];
    case 'research_academia':
      return [
        'Mentorship access (RA opportunities).',
        'Research output (paper/poster) credibility.',
        'NET/PhD pipeline awareness + eligibility.',
      ];
  }
}

function getNext6MonthsActions(categoryId: BAPsychY3CategoryId): string[] {
  switch (categoryId) {
    case 'clinical_psychology':
      return [
        'Lock a volunteering role (helpline/NGO) and track hours weekly.',
        'Create a shortlist of M.A programs + entrance timelines.',
        'Do 1 case-formulation reading/week (books or supervised resources).',
        'Start entrance revision plan (weekly schedule).',
      ];
    case 'io_psychology':
      return [
        'Complete 1 internship application batch (10–20) + follow-ups.',
        'Build 1 HR analytics mini-project (survey → analysis → report).',
        'Learn Excel/PowerPoint storytelling (weekly practice).',
        'Talk to 3 professionals (HR/OD/analytics) for clarity.',
      ];
    case 'counseling_psychology':
      return [
        'Join a structured peer-support/mentoring program (supervision preferred).',
        'Take 1 counseling skills workshop and practice reflections.',
        'Shortlist M.A counseling programs (focus on practicum hours).',
        'Write 4 reflection logs (what you learned helping others).',
      ];
    case 'research_academia':
      return [
        'Find RA work or volunteer in a lab/project; commit weekly hours.',
        'Read and summarize 2 papers/month in your interest area.',
        'Learn SPSS/R basics through one structured course.',
        'Draft a mini research proposal (2–3 pages) for feedback.',
      ];
  }
}

function getNext12MonthsActions(categoryId: BAPsychY3CategoryId): string[] {
  switch (categoryId) {
    case 'clinical_psychology':
      return [
        'Complete 100+ meaningful exposure hours with supervisor reference.',
        'Finish entrance cycle with a realistic shortlist + backups.',
        'Build a personal statement narrative (why clinical + evidence).',
        'Ensure backup path preparation is active (counseling/IO).',
      ];
    case 'io_psychology':
      return [
        'Complete at least 1 internship + 2 portfolio projects.',
        'Decide MBA vs MA with evidence (role preference + constraints).',
        'Prepare for entrances (CAT/XAT or program exams) if needed.',
        'Build a network map (10 contacts; 3 mentors).',
      ];
    case 'counseling_psychology':
      return [
        'Accumulate supervised helping exposure and document learnings.',
        'Complete 2 certifications relevant to your niche.',
        'Build a credible portfolio (case reflections, SOP, references).',
        'Apply to practicum-strong programs and track outcomes.',
      ];
    case 'research_academia':
      return [
        'Contribute to one research output (poster / paper / report).',
        'Build a methods/statistics baseline to survive M.A thesis work.',
        'Shortlist research M.A programs and secure strong references.',
        'Map NET/PhD timeline for Year 4-6 (awareness, not pressure).',
      ];
  }
}

function getBackupRoutes(categoryId: BAPsychY3CategoryId): string[] {
  switch (categoryId) {
    case 'clinical_psychology':
      return [
        'Counseling Psychology (practicum-heavy M.A) + supervised practice.',
        'I/O roles using assessment + training (faster entry).',
        'Research assistant + applied research in mental health orgs.',
      ];
    case 'io_psychology':
      return [
        'MBA HR (if MA admissions aren’t ideal) or vice versa.',
        'Learning & Development / Training roles (people skills + design).',
        'Applied research roles in survey/UX/people analytics teams.',
      ];
    case 'counseling_psychology':
      return [
        'Career counseling niche (certifications + institutional roles).',
        'Training/mentoring roles in education sector.',
        'I/O pathways for wellbeing/employee support roles.',
      ];
    case 'research_academia':
      return [
        'Industry research / UX research / behavioral insights roles.',
        'Think tanks / policy research in mental health & education.',
        'I/O research (assessment, surveys, people analytics).',
      ];
  }
}

export function getParentConversationPoints(categoryId: BAPsychY3CategoryId): string[] {
  const common = [
    'Year 3 is about decision support + execution planning (not blind commitment).',
    'We are choosing a primary path and keeping a realistic backup ready.',
    'The plan is time-bound: next 3/6/12 months actions are defined.',
  ];

  switch (categoryId) {
    case 'clinical_psychology':
      return [
        ...common,
        'Clinical path has a major gate (RCI M.Phil). We will pursue it with a backup plan.',
        'We are building documented exposure hours + entrance preparation.',
        'Timeline is long (8–12 years) — we will review progress every 6 months.',
      ];
    case 'io_psychology':
      return [
        ...common,
        'I/O has faster career entry; we are building internships + portfolio evidence.',
        'We will decide MBA vs M.A based on role goals + entrance feasibility.',
        'Skills (analytics/assessment) will be proven via projects, not just grades.',
      ];
    case 'counseling_psychology':
      return [
        ...common,
        'Counseling requires supervised practice and ethics — we are building credibility.',
        'We will choose a niche and target practicum-strong programs.',
        'The plan balances meaning + stability (institutions first, private later).',
      ];
    case 'research_academia':
      return [
        ...common,
        'Research path needs output + mentorship; we are pursuing RA work and a research portfolio.',
        'We are mapping M.A and future NET/PhD steps realistically.',
        'Backup includes industry research roles where these skills transfer.',
      ];
  }
}

export function computeCategories(indices: BAPsychY3Indices): BAPsychY3CategoryResult[] {
  return CATEGORY_DEFINITIONS.map((def) => {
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
      access_gates: getAccessGates(def.id),
      next_6_months_actions: getNext6MonthsActions(def.id),
      next_12_months_actions: getNext12MonthsActions(def.id),
      backup_routes: getBackupRoutes(def.id),
      parent_conversation_points: getParentConversationPoints(def.id),
    } satisfies BAPsychY3CategoryResult;
  }).sort((a, b) => b.score - a.score);
}

export { CATEGORY_DEFINITIONS };



