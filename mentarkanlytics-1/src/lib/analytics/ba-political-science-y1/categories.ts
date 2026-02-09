/**
 * BA POLITICAL SCIENCE YEAR 1 - CATEGORIES & SCORING
 *
 * 5 exploration categories:
 * - Civil Services / UPSC Foundation
 * - Policy & Governance
 * - Law & Public Affairs
 * - Political Communication
 * - Research & Academia
 */

import {
  BAPolSciY1AlignmentLevel,
  BAPolSciY1CategoryId,
  BAPolSciY1CategoryResult,
  BAPolSciY1Indices,
} from './types';

// ============================================================================
// CATEGORY DEFINITIONS
// ============================================================================

export interface CategoryDefinition {
  id: BAPolSciY1CategoryId;
  label: string;
  one_liner: string;
  weights: Partial<Record<keyof BAPolSciY1Indices, number>>;
  blockers: string[];
}

export const CATEGORY_DEFINITIONS: CategoryDefinition[] = [
  {
    id: 'civil_services_upsc',
    label: 'Civil Services / UPSC Foundation',
    one_liner: 'High-endurance, long-horizon prep track (foundation now, clarity later)',
    weights: {
      upsc_foundation_fit: 0.60,
      long_reading_endurance: 0.20,
      decision_containment: 0.10,
      theory_to_events_translation: 0.10,
    },
    blockers: ['high_overwhelm_risk', 'low_endurance', 'low_decision_containment'],
  },
  {
    id: 'policy_governance',
    label: 'Policy & Governance (Think Tanks / Public Policy)',
    one_liner: 'Institutions + systems thinking → policy writing, governance work, impact roles',
    weights: {
      policy_governance_fit: 0.70,
      theory_to_events_translation: 0.20,
      decision_containment: 0.10,
    },
    blockers: ['high_overwhelm_risk', 'low_translation'],
  },
  {
    id: 'law_public_affairs',
    label: 'Law & Public Affairs',
    one_liner: 'Argumentation + reading discipline → law school, litigation support, public affairs',
    weights: {
      law_public_affairs_fit: 0.75,
      long_reading_endurance: 0.15,
      decision_containment: 0.10,
    },
    blockers: ['low_endurance', 'high_overwhelm_risk'],
  },
  {
    id: 'political_communication',
    label: 'Political Communication (Media / Campaigns)',
    one_liner: 'Narratives + current affairs translation → writing, campaigns, comms, strategy support',
    weights: {
      political_communication_fit: 0.80,
      theory_to_events_translation: 0.20,
    },
    blockers: ['low_translation', 'high_overwhelm_risk'],
  },
  {
    id: 'research_academia',
    label: 'Research & Academia',
    one_liner: 'Theory depth + analysis → research assistantships, MA/PhD exploration, academic writing',
    weights: {
      research_academia_fit: 0.75,
      long_reading_endurance: 0.15,
      decision_containment: 0.10,
    },
    blockers: ['low_endurance', 'high_overwhelm_risk'],
  },
];

// ============================================================================
// SCORING
// ============================================================================

function computeCategoryScore(indices: BAPolSciY1Indices, weights: CategoryDefinition['weights']): number {
  let score = 0;
  for (const [k, w] of Object.entries(weights)) {
    const key = k as keyof BAPolSciY1Indices;
    const weight = w ?? 0;
    score += (indices[key] ?? 0) * weight;
  }
  return Math.round(Math.min(100, Math.max(0, score)));
}

function getAlignment(score: number): BAPolSciY1AlignmentLevel {
  if (score >= 70) return 'strong';
  if (score >= 45) return 'moderate';
  return 'exploratory';
}

function checkBlockers(indices: BAPolSciY1Indices, blockers: string[]): { blocked: boolean; reasons: string[] } {
  const reasons: string[] = [];

  for (const blocker of blockers) {
    switch (blocker) {
      case 'high_overwhelm_risk':
        if (indices.risk_of_overwhelm >= 70) {
          reasons.push('High overwhelm risk: build routine + stress buffer before committing to intense tracks');
        }
        break;
      case 'low_endurance':
        if (indices.long_reading_endurance < 40) {
          reasons.push('Low reading endurance: this path requires sustained long-form reading and revision');
        }
        break;
      case 'low_decision_containment':
        if (indices.decision_containment < 35) {
          reasons.push('Low decision containment: reduce pressure and focus on experiments before locking a path');
        }
        break;
      case 'low_translation':
        if (indices.theory_to_events_translation < 40) {
          reasons.push('Low theory-to-events translation: start with weekly current affairs → concept mapping practice');
        }
        break;
    }
  }

  return { blocked: reasons.length > 0, reasons };
}

// ============================================================================
// WHY FIT / DEMANDS / WATCH
// ============================================================================

function getWhyFit(categoryId: BAPolSciY1CategoryId, indices: BAPolSciY1Indices): string[] {
  const reasons: string[] = [];

  switch (categoryId) {
    case 'civil_services_upsc':
      if (indices.upsc_foundation_fit >= 55) reasons.push('Your profile supports structured, long-horizon prep foundations');
      if (indices.long_reading_endurance >= 55) reasons.push('Reading endurance supports heavy syllabus familiarity over time');
      if (indices.theory_to_events_translation >= 50) reasons.push('You can translate concepts into current issues (core UPSC skill)');
      if (indices.decision_containment >= 45) reasons.push('You can handle uncertainty without spiraling (important in competitive prep)');
      break;
    case 'policy_governance':
      if (indices.policy_governance_fit >= 55) reasons.push('Institutional reasoning + policy depth show early policy fit');
      if (indices.theory_to_events_translation >= 55) reasons.push('You can link frameworks to real-world governance questions');
      if (indices.decision_containment >= 45) reasons.push('You can navigate ambiguity while building direction');
      break;
    case 'law_public_affairs':
      if (indices.law_public_affairs_fit >= 55) reasons.push('Argument-style thinking + structured reading aligns with law pathways');
      if (indices.long_reading_endurance >= 50) reasons.push('You can sustain reading and revision cycles');
      break;
    case 'political_communication':
      if (indices.political_communication_fit >= 55) reasons.push('Your profile supports narrative + translation work (writing, comms, campaigns)');
      if (indices.theory_to_events_translation >= 55) reasons.push('You can turn concepts into explainers, briefs, or story angles');
      break;
    case 'research_academia':
      if (indices.research_academia_fit >= 55) reasons.push('Theory depth + analysis fit early research exposure');
      if (indices.long_reading_endurance >= 55) reasons.push('Reading endurance supports long-form academic work');
      break;
  }

  return reasons.length > 0 ? reasons : ['Exploring this path will help you clarify fit'];
}

function getWhatDemands(categoryId: BAPolSciY1CategoryId): string[] {
  switch (categoryId) {
    case 'civil_services_upsc':
      return [
        'Sustained reading routine (daily) + weekly revision loops',
        'Current affairs synthesis (not just consumption)',
        'Patience with slow outcomes (multi-year horizon)',
        'A “system” for burnout prevention',
      ];
    case 'policy_governance':
      return [
        'Policy writing practice (briefs, memos, issue trees)',
        'Institutional literacy (how governance actually works)',
        'Evidence-based thinking (data + sources)',
        'Internship/volunteer exposure over time',
      ];
    case 'law_public_affairs':
      return [
        'Reading stamina (cases, essays, arguments)',
        'Structured writing + reasoning',
        'Comfort with debate and counter-arguments',
        'Clarity on motivation for law (not just prestige)',
      ];
    case 'political_communication':
      return [
        'Writing output habit (explainers, scripts, threads, briefs)',
        'Public narrative literacy + audience thinking',
        'Fast feedback cycles (publish, iterate)',
        'Ethics + accuracy under time pressure',
      ];
    case 'research_academia':
      return [
        'Comfort with theory + long reading lists',
        'Academic writing + referencing discipline',
        'Research methods basics (qual + basic quant literacy)',
        'Mentorship and patience with slow progress',
      ];
  }
}

function getWhatToWatch(categoryId: BAPolSciY1CategoryId, indices: BAPolSciY1Indices): string[] {
  const watch: string[] = [];
  if (indices.risk_of_overwhelm >= 60) watch.push('Overwhelm risk: reduce cognitive load; build routines before ambition');
  if (indices.long_reading_endurance < 45) watch.push('Endurance gap: start with smaller reading blocks and consistency');
  if (indices.theory_to_events_translation < 45) watch.push('Translation gap: practice linking 1 concept → 2 real-world examples weekly');

  switch (categoryId) {
    case 'civil_services_upsc':
      watch.push('Avoid “all-in” prep in Year 1; build foundation + test fit first');
      break;
    case 'policy_governance':
      watch.push('Don’t chase titles; build writing samples + issue understanding');
      break;
    case 'law_public_affairs':
      watch.push('Don’t treat law as default; verify motivation via reading + mock arguments');
      break;
    case 'political_communication':
      watch.push('Avoid hot-take output; prioritize accuracy, nuance, and sourcing');
      break;
    case 'research_academia':
      watch.push('Avoid isolation; seek mentorship + structured research exposure');
      break;
  }

  return watch;
}

// ============================================================================
// PARENT CONVERSATION POINTS
// ============================================================================

export function getParentConversationPoints(categoryId: BAPolSciY1CategoryId): string[] {
  switch (categoryId) {
    case 'civil_services_upsc':
      return [
        'I’m not committing to UPSC now — I’m building foundation skills and testing fit',
        'My Year 1 goal is consistency (reading + writing), not exam pressure',
        'We’ll review progress every 8–10 weeks and adjust without panic',
      ];
    case 'policy_governance':
      return [
        'I’m exploring policy by building writing samples and doing small internships/volunteer work',
        'This path values thinking + writing + exposure — not just marks',
        'We’ll decide later; Year 1 is for learning how governance actually works',
      ];
    case 'law_public_affairs':
      return [
        'I’m not choosing law by default — I’m testing interest through reading and argument practice',
        'If I enjoy the process (reading + reasoning), then law becomes a real option',
        'We’ll avoid rushing; I’ll build clarity before expensive coaching',
      ];
    case 'political_communication':
      return [
        'I’m exploring communication via consistent writing output and feedback',
        'This needs skill-building (research + writing), not just “being opinionated”',
        'We’ll keep options open alongside academics',
      ];
    case 'research_academia':
      return [
        'I’m exploring research by assisting projects and learning academic writing basics',
        'Year 1 is to see if I like deep theory + long reading',
        'We’ll keep practical options open while I test research fit',
      ];
  }
}

// ============================================================================
// MAIN
// ============================================================================

export function computeCategories(indices: BAPolSciY1Indices): BAPolSciY1CategoryResult[] {
  const results: BAPolSciY1CategoryResult[] = CATEGORY_DEFINITIONS.map((def) => {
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
      parent_conversation_points: getParentConversationPoints(def.id),
    };
  });

  return results.sort((a, b) => b.score - a.score);
}



