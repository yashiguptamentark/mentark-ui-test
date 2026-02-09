/**
 * BA POLITICAL SCIENCE YEAR 2 - CATEGORIES & SCORING
 *
 * Same 5 directions as Year 1, upgraded for Year 2:
 * - clarity indicators
 * - foundation checklist
 * - year 2 milestones
 */

import {
  BAPolSciY2AlignmentLevel,
  BAPolSciY2CategoryId,
  BAPolSciY2CategoryResult,
  BAPolSciY2Indices,
} from './types';

interface CategoryDefinition {
  id: BAPolSciY2CategoryId;
  label: string;
  one_liner: string;
  weights: Partial<Record<keyof BAPolSciY2Indices, number>>;
  blockers: string[];
}

export const CATEGORY_DEFINITIONS: CategoryDefinition[] = [
  {
    id: 'civil_services_upsc',
    label: 'Civil Services / UPSC Foundation',
    one_liner: 'Year 2 is where you prove routine + answer writing basics (without all-or-nothing prep)',
    weights: {
      upsc_foundation_fit: 0.55,
      foundation_strength: 0.15,
      clarity_development: 0.10,
      long_reading_endurance: 0.10,
      decision_containment: 0.10,
    },
    blockers: ['high_overwhelm_risk', 'low_endurance', 'low_commitment'],
  },
  {
    id: 'policy_governance',
    label: 'Policy & Governance (Think Tanks / Public Policy)',
    one_liner: 'Year 2 is portfolio year: policy memos, issue maps, and real exposure',
    weights: {
      policy_governance_fit: 0.55,
      foundation_strength: 0.20,
      clarity_development: 0.10,
      theory_to_events_translation: 0.10,
      decision_containment: 0.05,
    },
    blockers: ['high_overwhelm_risk', 'low_translation'],
  },
  {
    id: 'law_public_affairs',
    label: 'Law & Public Affairs',
    one_liner: 'Year 2 is where law becomes real: reading discipline + reasoning drills + motivation clarity',
    weights: {
      law_public_affairs_fit: 0.60,
      foundation_strength: 0.20,
      long_reading_endurance: 0.10,
      clarity_development: 0.10,
    },
    blockers: ['high_overwhelm_risk', 'low_endurance'],
  },
  {
    id: 'political_communication',
    label: 'Political Communication (Media / Campaigns)',
    one_liner: 'Year 2 is output year: credible explainers, beats, feedback loops, internships',
    weights: {
      political_communication_fit: 0.60,
      theory_to_events_translation: 0.15,
      foundation_strength: 0.15,
      clarity_development: 0.10,
    },
    blockers: ['high_overwhelm_risk', 'low_translation'],
  },
  {
    id: 'research_academia',
    label: 'Research & Academia',
    one_liner: 'Year 2 is apprenticeship: reading systems, methods basics, and one strong writing sample',
    weights: {
      research_academia_fit: 0.60,
      foundation_strength: 0.20,
      long_reading_endurance: 0.15,
      clarity_development: 0.05,
    },
    blockers: ['high_overwhelm_risk', 'low_endurance'],
  },
];

function computeCategoryScore(indices: BAPolSciY2Indices, weights: CategoryDefinition['weights']): number {
  let score = 0;
  for (const [k, w] of Object.entries(weights)) {
    const key = k as keyof BAPolSciY2Indices;
    score += (indices[key] ?? 0) * (w ?? 0);
  }
  return Math.round(Math.min(100, Math.max(0, score)));
}

function getAlignment(score: number): BAPolSciY2AlignmentLevel {
  if (score >= 70) return 'strong';
  if (score >= 45) return 'moderate';
  return 'exploratory';
}

function checkBlockers(indices: BAPolSciY2Indices, blockers: string[]): { blocked: boolean; reasons: string[] } {
  const reasons: string[] = [];
  for (const b of blockers) {
    switch (b) {
      case 'high_overwhelm_risk':
        if (indices.risk_of_overwhelm >= 70) {
          reasons.push('High overwhelm risk: narrow sources, build routine, protect energy before committing harder');
        }
        break;
      case 'low_endurance':
        if (indices.long_reading_endurance < 45) {
          reasons.push('Low reading endurance: build long-form reading consistency first');
        }
        break;
      case 'low_commitment':
        if (indices.path_commitment < 45) {
          reasons.push('Low commitment readiness: in Year 2, prove consistency with small weekly outputs');
        }
        break;
      case 'low_translation':
        if (indices.theory_to_events_translation < 45) {
          reasons.push('Low theory→events translation: you need a weekly mapping practice to improve output quality');
        }
        break;
    }
  }
  return { blocked: reasons.length > 0, reasons };
}

function getWhyFit(categoryId: BAPolSciY2CategoryId, indices: BAPolSciY2Indices): string[] {
  const reasons: string[] = [];

  switch (categoryId) {
    case 'civil_services_upsc':
      if (indices.upsc_foundation_fit >= 55) reasons.push('Your profile supports structured preparation foundations');
      if (indices.foundation_strength >= 55) reasons.push('You have (or are building) the base required for consistency');
      if (indices.long_reading_endurance >= 55) reasons.push('Reading endurance supports syllabus stability');
      if (indices.decision_containment >= 45) reasons.push('You can hold uncertainty while building direction');
      break;
    case 'policy_governance':
      if (indices.policy_governance_fit >= 55) reasons.push('Institutional reasoning + policy depth indicate policy fit');
      if (indices.foundation_strength >= 55) reasons.push('Your base supports writing and analysis outputs');
      if (indices.theory_to_events_translation >= 55) reasons.push('You can translate frameworks into real issues');
      break;
    case 'law_public_affairs':
      if (indices.law_public_affairs_fit >= 55) reasons.push('Argument and reasoning profile fits law/public affairs');
      if (indices.long_reading_endurance >= 50) reasons.push('You can sustain reading-heavy cycles');
      if (indices.clarity_development >= 50) reasons.push('Your direction seems to be forming (good time to test law seriously)');
      break;
    case 'political_communication':
      if (indices.political_communication_fit >= 55) reasons.push('You likely do well in narrative + translation roles');
      if (indices.theory_to_events_translation >= 55) reasons.push('You can turn concepts into explainers');
      if (indices.foundation_strength >= 50) reasons.push('You can build reliable output habits');
      break;
    case 'research_academia':
      if (indices.research_academia_fit >= 55) reasons.push('Depth and analysis point to research fit');
      if (indices.long_reading_endurance >= 55) reasons.push('You can sustain long reading and writing loops');
      break;
  }

  return reasons.length > 0 ? reasons : ['Testing this path with proof tasks will clarify fit'];
}

function getWhatDemands(categoryId: BAPolSciY2CategoryId): string[] {
  switch (categoryId) {
    case 'civil_services_upsc':
      return [
        'Weekly answer writing + revision loop (proof, not perfection)',
        'Reading routine that survives busy semesters',
        'A Plan B track alongside UPSC (reduces anxiety)',
        'Stress buffer and realistic timelines',
      ];
    case 'policy_governance':
      return [
        'Policy writing samples (memos, briefs, issue trees)',
        'Institutional literacy and stakeholder thinking',
        'Research hygiene (sources, citations, summaries)',
        'Exposure (internships/volunteering) + feedback',
      ];
    case 'law_public_affairs':
      return [
        'Reading discipline (cases, arguments, essays)',
        'Reasoning drills and structured writing',
        'Motivation clarity (why law?)',
        'Comfort with debate and counter-arguments',
      ];
    case 'political_communication':
      return [
        'Consistent publishing output + feedback loops',
        'Sourcing and fact-checking discipline',
        'Beat specialization over time',
        'Handling speed without losing accuracy',
      ];
    case 'research_academia':
      return [
        'Long reading lists + slow thinking',
        'Academic writing discipline (claims + evidence + citations)',
        'Methods basics (qual + basic quant literacy)',
        'Mentorship and patience with slow progress',
      ];
  }
}

function getWhatToWatch(categoryId: BAPolSciY2CategoryId, indices: BAPolSciY2Indices): string[] {
  const out: string[] = [];
  if (indices.risk_of_overwhelm >= 60) out.push('Overwhelm risk: narrow inputs and build sustainable cadence');
  if (indices.foundation_strength < 50) out.push('Foundation gaps: Year 2 is about building base, not chasing titles');
  if (indices.clarity_development < 45) out.push('Clarity is still forming: use proof tasks and exposure, not “thinking harder”');

  switch (categoryId) {
    case 'civil_services_upsc':
      out.push('Avoid all-in prep without routine; prove 8 weeks of consistency first');
      break;
    case 'policy_governance':
      out.push('Avoid certificate collecting; write outputs and seek real feedback');
      break;
    case 'law_public_affairs':
      out.push('Avoid law as default; validate through reading stamina and reasoning practice');
      break;
    case 'political_communication':
      out.push('Avoid hot takes; build credibility through sourcing and clarity');
      break;
    case 'research_academia':
      out.push('Avoid isolation; mentorship and structure matter more than raw intelligence');
      break;
  }

  return out;
}

export function getParentConversationPoints(categoryId: BAPolSciY2CategoryId): string[] {
  switch (categoryId) {
    case 'civil_services_upsc':
      return [
        'Year 2 goal is proof: routine + writing, not coaching hype',
        'I’m keeping a parallel option (policy/law/research/comms) to reduce risk',
        'We’ll review outcomes every 8 weeks and adjust',
      ];
    case 'policy_governance':
      return [
        'I’m building a portfolio: memos, issue maps, and real exposure',
        'We’ll judge progress by outputs and internships, not certificates',
        'Masters decisions can wait until Year 3 positioning',
      ];
    case 'law_public_affairs':
      return [
        'I’m testing law through reading and reasoning practice before committing',
        'If I enjoy the process, then we can plan exams/paths',
        'Year 2 is about clarity and discipline, not rushing',
      ];
    case 'political_communication':
      return [
        'I’m building credibility through consistent writing and fact-checking',
        'We’ll evaluate by portfolio quality, not likes or opinions',
        'I’m keeping academics strong while building output',
      ];
    case 'research_academia':
      return [
        'I’m exploring research via projects and one strong writing sample',
        'Year 2 is apprenticeship, not committing to a PhD',
        'We’ll keep policy/think tank options open too',
      ];
  }
}

function getClarityIndicators(categoryId: BAPolSciY2CategoryId): string[] {
  switch (categoryId) {
    case 'civil_services_upsc':
      return [
        'You can sustain 6–8 weeks of routine without burnout',
        'You enjoy writing answers and revising them',
        'You can hold uncertainty without spiraling',
      ];
    case 'policy_governance':
      return [
        'You like structured writing (memos/briefs) more than debating',
        'You naturally think in tradeoffs and feasibility',
        'You can summarize complex issues clearly',
      ];
    case 'law_public_affairs':
      return [
        'You enjoy arguments and counter-arguments',
        'Reading discipline improves your confidence (not drains it)',
        'You like precision in language and reasoning',
      ];
    case 'political_communication':
      return [
        'You enjoy publishing and iterating with feedback',
        'You can be accurate under time pressure',
        'You can simplify complex issues without distortion',
      ];
    case 'research_academia':
      return [
        'You enjoy depth and long reading lists',
        'You can write claims with evidence and citations',
        'You like slow improvement through revisions',
      ];
  }
}

function getFoundationChecklist(categoryId: BAPolSciY2CategoryId): string[] {
  const common = [
    'Weekly: 1 structured writing output (500–900 words)',
    'Weekly: 1 concept→event mapping (1 page)',
    'Monthly: one deeper reading + summary (chapter/article)',
  ];

  switch (categoryId) {
    case 'civil_services_upsc':
      return [...common, 'Weekly: 1 mini answer-writing session + revision', 'Build a small, stable sources list (not infinite)'];
    case 'policy_governance':
      return [...common, 'Monthly: 1 policy memo (problem → options → recommendation)', 'Try 1 exposure: NGO/policy cell volunteering'];
    case 'law_public_affairs':
      return [...common, 'Weekly: reasoning drill / debate practice', 'Read 1 case summary or argument essay weekly'];
    case 'political_communication':
      return [...common, 'Publish 1 piece weekly (with 3 sources)', 'Start a beat and stay on it for 6 weeks'];
    case 'research_academia':
      return [...common, 'Create a bibliography + notes system', 'Seek faculty mentorship / RA exposure'];
  }
}

function getYear2Milestones(categoryId: BAPolSciY2CategoryId): string[] {
  switch (categoryId) {
    case 'civil_services_upsc':
      return ['8-week consistent routine', 'Basic answer writing comfort', 'Clear Plan B track'];
    case 'policy_governance':
      return ['3–5 writing samples in a portfolio', 'One real exposure (internship/volunteer)', 'One issue domain explored deeply'];
    case 'law_public_affairs':
      return ['Reading discipline improved', 'Motivation for law clarified', 'At least one practical exposure or serious test prep trial'];
    case 'political_communication':
      return ['Portfolio: 10+ credible pieces', 'Beat specialization started', 'Feedback loop (mentor/editor) established'];
    case 'research_academia':
      return ['One strong writing sample (paper/essay)', 'Basic methods familiarity', 'Mentor / research exposure attempt'];
  }
}

export function computeCategories(indices: BAPolSciY2Indices): BAPolSciY2CategoryResult[] {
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
      clarity_indicators: getClarityIndicators(def.id),
      foundation_checklist: getFoundationChecklist(def.id),
      year2_milestones: getYear2Milestones(def.id),
      parent_conversation_points: getParentConversationPoints(def.id),
    };
  });

  return results.sort((a, b) => b.score - a.score);
}



