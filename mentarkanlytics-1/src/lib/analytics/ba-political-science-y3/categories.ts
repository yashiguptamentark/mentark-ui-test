/**
 * BA POLITICAL SCIENCE YEAR 3 - CATEGORIES & SCORING
 *
 * Year 3 adds: access gates, action plans (6/12 months), backup routes.
 */

import {
  BAPolSciY3AlignmentLevel,
  BAPolSciY3CategoryId,
  BAPolSciY3CategoryResult,
  BAPolSciY3Indices,
} from './types';

interface CategoryDefinition {
  id: BAPolSciY3CategoryId;
  label: string;
  one_liner: string;
  weights: Partial<Record<keyof BAPolSciY3Indices, number>>;
  blockers: string[];
}

export const CATEGORY_DEFINITIONS: CategoryDefinition[] = [
  {
    id: 'civil_services_upsc',
    label: 'Civil Services / UPSC',
    one_liner: 'Decision + execution year: plan, routine, revision, and a real Plan B',
    weights: {
      upsc_foundation_fit: 0.45,
      admissions_readiness: 0.20,
      portfolio_strength: 0.10,
      transition_readiness: 0.15,
      risk_management: 0.10,
    },
    blockers: ['high_overwhelm_risk', 'low_exam_execution', 'low_backup_planning'],
  },
  {
    id: 'policy_governance',
    label: 'Policy & Governance',
    one_liner: 'Positioning year: portfolio, internships, and domain specialization',
    weights: {
      policy_governance_fit: 0.45,
      portfolio_strength: 0.25,
      transition_readiness: 0.15,
      clarity_development: 0.10,
      risk_management: 0.05,
    },
    blockers: ['high_overwhelm_risk', 'low_portfolio', 'low_translation'],
  },
  {
    id: 'law_public_affairs',
    label: 'Law & Public Affairs',
    one_liner: 'Decision year: exam route or public affairs route with writing evidence',
    weights: {
      law_public_affairs_fit: 0.45,
      admissions_readiness: 0.20,
      portfolio_strength: 0.15,
      transition_readiness: 0.10,
      clarity_development: 0.10,
    },
    blockers: ['high_overwhelm_risk', 'low_exam_execution'],
  },
  {
    id: 'political_communication',
    label: 'Political Communication',
    one_liner: 'Positioning year: portfolio, beat, internships, credibility',
    weights: {
      political_communication_fit: 0.45,
      portfolio_strength: 0.30,
      transition_readiness: 0.15,
      clarity_development: 0.10,
    },
    blockers: ['high_overwhelm_risk', 'low_portfolio', 'low_translation'],
  },
  {
    id: 'research_academia',
    label: 'Research & Academia',
    one_liner: 'Evidence year: one strong writing sample + methods + mentorship',
    weights: {
      research_academia_fit: 0.45,
      portfolio_strength: 0.25,
      admissions_readiness: 0.15,
      transition_readiness: 0.10,
      clarity_development: 0.05,
    },
    blockers: ['high_overwhelm_risk', 'low_portfolio', 'low_endurance'],
  },
];

function computeCategoryScore(indices: BAPolSciY3Indices, weights: CategoryDefinition['weights']): number {
  let score = 0;
  for (const [k, w] of Object.entries(weights)) {
    const key = k as keyof BAPolSciY3Indices;
    score += (indices[key] ?? 0) * (w ?? 0);
  }
  return Math.round(Math.min(100, Math.max(0, score)));
}

function getAlignment(score: number): BAPolSciY3AlignmentLevel {
  if (score >= 70) return 'strong';
  if (score >= 45) return 'moderate';
  return 'exploratory';
}

function checkBlockers(indices: BAPolSciY3Indices, blockers: string[]): { blocked: boolean; reasons: string[] } {
  const reasons: string[] = [];
  for (const b of blockers) {
    switch (b) {
      case 'high_overwhelm_risk':
        if (indices.risk_of_overwhelm >= 70) reasons.push('High overwhelm risk: narrow scope and protect routines before scaling.');
        break;
      case 'low_exam_execution':
        if (indices.admissions_readiness < 45) reasons.push('Exam/admissions execution readiness is low: timeline risk this cycle.');
        break;
      case 'low_portfolio':
        if (indices.portfolio_strength < 45) reasons.push('Portfolio evidence is thin: execution risk for internships/admissions.');
        break;
      case 'low_translation':
        if (indices.theory_to_events_translation < 45) reasons.push('Theory→events translation is low: output quality may suffer without practice.');
        break;
      case 'low_endurance':
        if (indices.long_reading_endurance < 45) reasons.push('Reading endurance is low: research-heavy paths will feel draining.');
        break;
      case 'low_backup_planning':
        if (indices.risk_management < 45) reasons.push('Risk management/backup planning is weak: add a realistic Plan B.');
        break;
    }
  }
  return { blocked: reasons.length > 0, reasons };
}

function getWhyFit(categoryId: BAPolSciY3CategoryId, indices: BAPolSciY3Indices): string[] {
  const reasons: string[] = [];
  switch (categoryId) {
    case 'civil_services_upsc':
      if (indices.upsc_foundation_fit >= 55) reasons.push('UPSC fit is strong relative to other directions.');
      if (indices.admissions_readiness >= 55) reasons.push('You can handle exam/revision cycles better than average.');
      if (indices.risk_management >= 50) reasons.push('You can plan backups and manage uncertainty.');
      break;
    case 'policy_governance':
      if (indices.policy_governance_fit >= 55) reasons.push('Institutional + policy reasoning fit is strong.');
      if (indices.portfolio_strength >= 50) reasons.push('Your profile supports building evidence through outputs.');
      if (indices.transition_readiness >= 50) reasons.push('You can execute positioning steps (internships/outreach).');
      break;
    case 'law_public_affairs':
      if (indices.law_public_affairs_fit >= 55) reasons.push('Argument/precision profile fits law/public affairs.');
      if (indices.admissions_readiness >= 50) reasons.push('You can manage exam/application processes.');
      break;
    case 'political_communication':
      if (indices.political_communication_fit >= 55) reasons.push('Narrative/translation profile fits communication roles.');
      if (indices.portfolio_strength >= 55) reasons.push('You can build/ship outputs and improve with feedback.');
      break;
    case 'research_academia':
      if (indices.research_academia_fit >= 55) reasons.push('Depth and analysis fit research direction.');
      if (indices.long_reading_endurance >= 55) reasons.push('You can sustain long-form reading/writing loops.');
      if (indices.portfolio_strength >= 45) reasons.push('You can produce evidence if you focus on one strong sample.');
      break;
  }
  return reasons.length ? reasons : ['This path can be validated by focused evidence in the next 6–12 months.'];
}

function getWhatDemands(categoryId: BAPolSciY3CategoryId): string[] {
  switch (categoryId) {
    case 'civil_services_upsc':
      return ['Daily routine + weekly revision loop', 'Answer writing practice', 'Prelims/mains timeline planning', 'Plan B track kept alive'];
    case 'policy_governance':
      return ['Portfolio (policy memos, issue maps)', 'Internships/outreach', 'Domain specialization', 'Evidence-based writing'];
    case 'law_public_affairs':
      return ['Reasoning + reading stamina', 'Exam/admissions planning (if law route)', 'Writing samples and exposure', 'Budget/timeline clarity'];
    case 'political_communication':
      return ['Consistent publishing output', 'Beat specialization', 'Sourcing/fact-check discipline', 'Feedback loop and iteration'];
    case 'research_academia':
      return ['One strong writing sample', 'Methods basics + citations', 'Mentorship', 'Sustained reading endurance'];
  }
}

function getWhatToWatch(categoryId: BAPolSciY3CategoryId, indices: BAPolSciY3Indices): string[] {
  const out: string[] = [];
  if (indices.risk_of_overwhelm >= 60) out.push('Overwhelm risk: narrow to one primary and one backup, not five options.');
  if (indices.portfolio_strength < 45) out.push('Portfolio is thin: prioritize evidence over planning.');
  if (indices.admissions_readiness < 45) out.push('Admissions/exam readiness low: adjust timeline or build ramp plan.');
  if (indices.theory_to_events_translation < 45) out.push('Translation gap: weekly mapping practice is required for output quality.');

  switch (categoryId) {
    case 'civil_services_upsc':
      out.push('Avoid “all-in without backups”: it increases anxiety and reduces consistency.');
      break;
    case 'policy_governance':
      out.push('Avoid certificate collecting: outputs + internships are the currency.');
      break;
    case 'law_public_affairs':
      out.push('Avoid law as default: validate motivation through reading and drills.');
      break;
    case 'political_communication':
      out.push('Avoid hot-takes: credibility compounding matters more than virality.');
      break;
    case 'research_academia':
      out.push('Avoid isolation: mentorship and structure prevent drift.');
      break;
  }

  return out;
}

function getAccessGates(categoryId: BAPolSciY3CategoryId): string[] {
  switch (categoryId) {
    case 'civil_services_upsc':
      return ['Sustainable routine', 'Answer writing + revision system', 'Attempt strategy + timeline', 'Backup plan'];
    case 'policy_governance':
      return ['Portfolio (2–5 strong samples)', 'Internship/exposure', 'Domain depth', 'References/mentor feedback'];
    case 'law_public_affairs':
      return ['Exam readiness (if applicable)', 'Reading/reasoning stamina', 'Exposure to legal/public affairs work', 'Budget/timeline clarity'];
    case 'political_communication':
      return ['Portfolio (10–15 credible pieces)', 'Beat specialization', 'Fact-check discipline', 'Internship/mentor feedback'];
    case 'research_academia':
      return ['Writing sample with citations', 'Methods basics', 'Mentorship', 'Endurance for reading/writing'];
  }
}

function getNext6Months(categoryId: BAPolSciY3CategoryId): string[] {
  switch (categoryId) {
    case 'civil_services_upsc':
      return ['Define primary plan + Plan B', 'Weekly answer writing + revision', 'Build stable sources list', 'Mock tests at low pressure'];
    case 'policy_governance':
      return ['Write 3–5 portfolio pieces', 'Pick 1 domain and go deep', 'Apply to 10 targeted internships', 'Get feedback twice'];
    case 'law_public_affairs':
      return ['Run a 6-week law test sprint', 'Build 2 writing samples', 'Decide exam route or public affairs focus', 'Exposure attempt'];
    case 'political_communication':
      return ['Publish weekly with sources', 'Choose a beat for 8 weeks', 'Compile portfolio', 'Apply to internships with samples'];
    case 'research_academia':
      return ['Create bibliography + notes system', 'Write one strong cited essay/paper', 'Seek mentorship/RA exposure', 'Methods basics refresh'];
  }
}

function getNext12Months(categoryId: BAPolSciY3CategoryId): string[] {
  switch (categoryId) {
    case 'civil_services_upsc':
      return ['Attempt plan (prelims/mains) aligned to reality', 'Keep Plan B active', 'Build essay skills', 'Sustain consistency across semesters'];
    case 'policy_governance':
      return ['2 internships or one strong extended exposure', 'Portfolio 8–12 pieces', 'Network/outreach plan', 'Masters decision if needed'];
    case 'law_public_affairs':
      return ['Exam attempts or application cycle', 'Internship/exposure', 'Build reasoning stamina', 'Backup route readiness'];
    case 'political_communication':
      return ['Portfolio 15–25 pieces', 'Credible beat identity', 'Internship + mentor', 'Optional specialization (policy comms, elections, courts)'];
    case 'research_academia':
      return ['Finalize writing sample for admissions', 'Apply to MA/RA roles', 'Methods competence', 'Backup policy/think tank option kept alive'];
  }
}

function getBackupRoutes(categoryId: BAPolSciY3CategoryId): string[] {
  switch (categoryId) {
    case 'civil_services_upsc':
      return ['Policy research roles', 'Think tanks/NGOs', 'Public affairs / comms', 'Law entry routes'];
    case 'policy_governance':
      return ['Research assistant roles', 'Public affairs', 'Political communication', 'UPSC parallel'];
    case 'law_public_affairs':
      return ['Public policy roles', 'Research/think tanks', 'Public affairs comms'];
    case 'political_communication':
      return ['Policy comms', 'Research/brief writing roles', 'Public affairs'];
    case 'research_academia':
      return ['Think tanks/policy research', 'UPSC parallel', 'Writing/communication roles'];
  }
}

export function getParentConversationPoints(categoryId: BAPolSciY3CategoryId): string[] {
  switch (categoryId) {
    case 'civil_services_upsc':
      return ['We have a timeline and a Plan B.', 'Year 3 is about execution, not panic decisions.', 'We will review progress monthly and adjust.'];
    case 'policy_governance':
      return ['We will judge progress by portfolio + internships, not certificates.', 'We’re building domain depth and a plan for Year 3 outcomes.', 'Masters decisions will be evidence-based.'];
    case 'law_public_affairs':
      return ['We will decide law route based on test sprint outcomes and feasibility.', 'We have a timeline + budget view.', 'We keep a backup route ready.'];
    case 'political_communication':
      return ['Portfolio quality is the proof, not social metrics.', 'We will build credibility and beat specialization.', 'Internships and feedback will guide decisions.'];
    case 'research_academia':
      return ['One strong writing sample is the priority.', 'We will secure mentorship and keep a backup option open.', 'Year 3 is about evidence, not labels.'];
  }
}

export function computeCategories(indices: BAPolSciY3Indices): BAPolSciY3CategoryResult[] {
  const results = CATEGORY_DEFINITIONS.map((def) => {
    const score = computeCategoryScore(indices, def.weights);
    const alignment = getAlignment(score);
    const blockers = checkBlockers(indices, def.blockers);

    return {
      category_id: def.id,
      label: def.label,
      one_liner: def.one_liner,
      score,
      alignment,
      blocked: blockers.blocked,
      blocker_reasons: blockers.reasons,
      why_fit: getWhyFit(def.id, indices),
      what_demands: getWhatDemands(def.id),
      what_to_watch: getWhatToWatch(def.id, indices),
      access_gates: getAccessGates(def.id),
      next_6_months_actions: getNext6Months(def.id),
      next_12_months_actions: getNext12Months(def.id),
      backup_routes: getBackupRoutes(def.id),
      parent_conversation_points: getParentConversationPoints(def.id),
    };
  });

  return results.sort((a, b) => b.score - a.score);
}



