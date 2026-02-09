/**
 * MENTARK — JEE POSSIBILITY LAYER (ENGINE)
 *
 * Deterministic only:
 * - converts 50 question responses into 9 signal groups
 * - maps signals into 6 possibility categories (activation + blocks)
 * - selects up to 2 simulations (always includes at least one stabilizing journey)
 *
 * No AI. No ranking. No prediction.
 */

import {
  Band,
  BuiltCapabilityCard,
  CategoryResult,
  JEEAttemptType,
  Likert4,
  PossibilityCategoryId,
  PossibilityOutput,
  PossibilityResponses,
  PossibilitySignalId,
  SignalScore,
} from './types';
import { CATEGORY_LABELS, getSimulationsFor } from './content';

type Level = 0 | 1 | 2 | 3;

function clamp01(x: number) {
  return Math.max(0, Math.min(1, x));
}

function levelFromLikert(option: Likert4): Level {
  // Default ordinal mapping: A strongest / D weakest.
  if (option === 'A') return 3;
  if (option === 'B') return 2;
  if (option === 'C') return 1;
  return 0;
}

function bandFromScore(score0to100: number): Band {
  if (score0to100 >= 67) return 'high';
  if (score0to100 >= 34) return 'medium';
  return 'low';
}

function scoreFromLevels(levels: number[]): number {
  if (levels.length === 0) return 50; // neutral default
  const avg = levels.reduce((a, b) => a + b, 0) / levels.length; // 0..3
  return Math.round(clamp01(avg / 3) * 100);
}

function get(responses: PossibilityResponses, qid: string): Level {
  const val = responses[qid];
  if (!val) return 1; // treat unanswered as slightly below neutral (should not happen in UI)
  return levelFromLikert(val);
}

/**
 * Applied vs Theoretical bias
 * - high score means "more applied bias"
 */
function appliedBiasLevel(option: Likert4): Level {
  // Q26: A theoretical -> low applied, D trial-and-error -> high applied
  if (option === 'A') return 0;
  if (option === 'B') return 1;
  if (option === 'C') return 2;
  return 3;
}

function learningAppliedBiasLevel(option: Likert4): Level {
  // Q15: A theory -> theoretical, C applying -> applied
  if (option === 'A') return 0;
  if (option === 'B') return 1;
  if (option === 'C') return 3;
  return 2; // repeating examples is applied-ish but can be shallow; keep moderate
}

function riskToleranceLevel(option: Likert4): Level {
  // Higher = more tolerance for uncertainty/risk.
  // Q43: A stable -> low risk, C high-risk -> high risk, D flexible -> medium-high
  if (option === 'A') return 0;
  if (option === 'B') return 1;
  if (option === 'C') return 3;
  return 2;
}

function uncertaintyComfortLevel(option: Likert4): Level {
  // Q42: several years -> high tolerance
  if (option === 'A') return 3;
  if (option === 'B') return 2;
  if (option === 'C') return 1;
  return 0;
}

function preferenceRiskLevel(option: Likert4): Level {
  // Q36: stability -> low, balanced -> medium, challenge -> high, flexibility -> medium-high
  if (option === 'A') return 0;
  if (option === 'B') return 1;
  if (option === 'C') return 3;
  return 2;
}

function growthRiskLevel(option: Likert4): Level {
  // Q49: slow/steady -> low, balanced -> medium, fast with risk -> high, uncertain but flexible -> medium-high
  if (option === 'A') return 0;
  if (option === 'B') return 1;
  if (option === 'C') return 3;
  return 2;
}

function financialUrgencyLevel(option: Likert4): Level {
  // Higher = higher urgency.
  if (option === 'A') return 3;
  if (option === 'B') return 2;
  if (option === 'C') return 1;
  return 0;
}

function expenseConstraintLevel(option: Likert4): Level {
  // Q39: comfortable -> low urgency, very limited -> high urgency
  if (option === 'A') return 0;
  if (option === 'B') return 1;
  if (option === 'C') return 2;
  return 3;
}

function privateCollegeConstraintLevel(option: Likert4): Level {
  // Q40: not acceptable -> higher constraint/urgency (financial/option-limited)
  if (option === 'A') return 0;
  if (option === 'B') return 1;
  if (option === 'C') return 2;
  return 3;
}

function higherStudiesConstraintLevel(option: Likert4): Level {
  // Q44: comfortable -> low urgency, not preferred -> higher urgency (needs earlier stability)
  if (option === 'A') return 0;
  if (option === 'B') return 1;
  if (option === 'C') return 2;
  return 3;
}

export function computeSignalsFromResponses(responses: PossibilityResponses): Record<PossibilitySignalId, SignalScore> {
  // MAPPING (per your locked doc):
  // Study sustainability: Q1, Q7, Q10, Q20
  const studySustainability = scoreFromLevels([get(responses, '1'), get(responses, '7'), get(responses, '10'), get(responses, '20')]);

  // Conceptual depth: Q2, Q12, Q16, Q15
  const conceptualDepth = scoreFromLevels([get(responses, '2'), get(responses, '12'), get(responses, '16'), get(responses, '15')]);

  // Problem-solving orientation: Q4, Q11, Q13, Q19
  const problemSolving = scoreFromLevels([get(responses, '4'), get(responses, '11'), get(responses, '13'), get(responses, '19')]);

  // Execution & routine: Q5, Q8, Q17, Q18
  const executionRoutine = scoreFromLevels([get(responses, '5'), get(responses, '8'), get(responses, '17'), get(responses, '18')]);

  // Pressure stability: Q9, Q14, Q29–35
  const pressureStability = scoreFromLevels([
    get(responses, '9'),
    get(responses, '14'),
    get(responses, '29'),
    get(responses, '30'),
    get(responses, '31'),
    get(responses, '32'),
    get(responses, '33'),
    get(responses, '34'),
    get(responses, '35'),
  ]);

  // Self-driven capacity: Q6, Q17, Q33, Q48
  const selfDriven = scoreFromLevels([get(responses, '6'), get(responses, '17'), get(responses, '33'), get(responses, '48')]);

  // Applied vs theoretical bias (higher score = more applied): Q15, Q23, Q25, Q26
  const appliedBias = scoreFromLevels([
    learningAppliedBiasLevel(responses['15'] || 'B'),
    get(responses, '23'),
    get(responses, '25'),
    appliedBiasLevel(responses['26'] || 'B'),
  ]);

  // Risk & uncertainty tolerance: Q36, Q42, Q43, Q49 (higher score = more tolerance)
  const riskTolerance = scoreFromLevels([
    preferenceRiskLevel(responses['36'] || 'B'),
    uncertaintyComfortLevel(responses['42'] || 'B'),
    riskToleranceLevel(responses['43'] || 'B'),
    growthRiskLevel(responses['49'] || 'B'),
  ]);

  // Financial urgency: Q38, Q39, Q40, Q44 (higher score = more urgency)
  const financialUrgency = scoreFromLevels([
    financialUrgencyLevel(responses['38'] || 'B'),
    expenseConstraintLevel(responses['39'] || 'B'),
    privateCollegeConstraintLevel(responses['40'] || 'B'),
    higherStudiesConstraintLevel(responses['44'] || 'B'),
  ]);

  const build = (id: PossibilitySignalId, score_0_100: number): SignalScore => ({
    id,
    score_0_100,
    band: bandFromScore(score_0_100),
  });

  return {
    study_sustainability: build('study_sustainability', studySustainability),
    conceptual_depth: build('conceptual_depth', conceptualDepth),
    problem_solving_orientation: build('problem_solving_orientation', problemSolving),
    execution_routine: build('execution_routine', executionRoutine),
    pressure_stability: build('pressure_stability', pressureStability),
    self_driven_capacity: build('self_driven_capacity', selfDriven),
    applied_vs_theoretical_bias: build('applied_vs_theoretical_bias', appliedBias),
    risk_uncertainty_tolerance: build('risk_uncertainty_tolerance', riskTolerance),
    financial_urgency: build('financial_urgency', financialUrgency),
  };
}

function bandValue(band: Band): number {
  return band === 'high' ? 2 : band === 'medium' ? 1 : 0;
}

function isBandAtLeast(band: Band, min: Band): boolean {
  return bandValue(band) >= bandValue(min);
}

function pickBuiltCards(signals: Record<PossibilitySignalId, SignalScore>): BuiltCapabilityCard[] {
  // 3–4 cards. Use deterministic selection based on the strongest signals.
  const list: Array<{ id: PossibilitySignalId; score: number; card: BuiltCapabilityCard }> = [
    {
      id: 'problem_solving_orientation',
      score: signals.problem_solving_orientation.score_0_100,
      card: {
        title: 'Problem-solving thinking',
        description: 'You’ve trained your brain to break problems into steps and search for patterns.',
      },
    },
    {
      id: 'execution_routine',
      score: signals.execution_routine.score_0_100,
      card: {
        title: 'Routine & execution capacity',
        description: 'You’ve built the ability to follow a plan and show up consistently.',
      },
    },
    {
      id: 'pressure_stability',
      score: signals.pressure_stability.score_0_100,
      card: {
        title: 'Pressure exposure',
        description: 'You’ve experienced high-stakes environments and learned how pressure affects you.',
      },
    },
    {
      id: 'conceptual_depth',
      score: signals.conceptual_depth.score_0_100,
      card: {
        title: 'Conceptual depth',
        description: 'You’ve worked with “why” and abstraction — a real foundation for deeper learning paths.',
      },
    },
    {
      id: 'study_sustainability',
      score: signals.study_sustainability.score_0_100,
      card: {
        title: 'Study sustainability',
        description: 'You have a sense of how long-term effort affects you — this helps choose humane paths.',
      },
    },
    {
      id: 'self_driven_capacity',
      score: signals.self_driven_capacity.score_0_100,
      card: {
        title: 'Self-driven capacity',
        description: 'You can take initiative and adapt when a method fails — a strong transfer skill.',
      },
    },
  ];

  const top = [...list].sort((a, b) => b.score - a.score).slice(0, 4).map(x => x.card);
  // Avoid returning 4 if the 4th is very low; keep minimum 3.
  if (top.length === 4) {
    const fourthScore = [...list].sort((a, b) => b.score - a.score)[3]?.score ?? 0;
    if (fourthScore < 40) return top.slice(0, 3);
  }
  return top.slice(0, 4);
}

function categoryResultBase(id: PossibilityCategoryId): Omit<CategoryResult, 'alignment' | 'blocked' | 'why' | 'what_to_watch'> {
  return {
    id,
    label: CATEGORY_LABELS[id].label,
    one_liner: CATEGORY_LABELS[id].one_liner,
  };
}

function computeCategories(signals: Record<PossibilitySignalId, SignalScore>): CategoryResult[] {
  const s = signals;

  // Helpers
  const SS = s.study_sustainability.band;
  const PS = s.problem_solving_orientation.band;
  const ER = s.execution_routine.band;
  const PR = s.pressure_stability.band;
  const CD = s.conceptual_depth.band;
  const AB = s.applied_vs_theoretical_bias.band; // high=applied
  const SD = s.self_driven_capacity.band;
  const RT = s.risk_uncertainty_tolerance.band;
  const FU = s.financial_urgency.band; // high=urgent

  // Category 1: Core Engineering & Technology
  const cat1Blocked = SS === 'low' || PR === 'low';
  const cat1Signals = [
    isBandAtLeast(SS, 'medium'),
    isBandAtLeast(PS, 'medium'),
    isBandAtLeast(ER, 'medium'),
    isBandAtLeast(PR, 'medium'),
  ];
  const cat1Strength = cat1Signals.filter(Boolean).length; // 0..4

  // Category 2: Applied Sciences & Academics
  const cat2Blocked = FU === 'high'; // "very high financial urgency" blocks
  const cat2Signals = [
    CD === 'high',
    AB === 'low', // theoretical bias (inverse)
    isBandAtLeast(PR, 'medium'),
    RT !== 'high', // low–medium risk tolerance
  ];
  const cat2Strength = cat2Signals.filter(Boolean).length;

  // Category 3: Industry-focused & Practical
  const cat3Blocked = AB === 'low'; // strong dislike for hands-on approximated by low applied bias
  const cat3Signals = [
    AB === 'high',
    isBandAtLeast(ER, 'medium'),
    isBandAtLeast(FU, 'medium'),
    RT === 'low',
  ];
  const cat3Strength = cat3Signals.filter(Boolean).length;

  // Category 4: Computing & Digital-first
  const cat4Blocked = SD === 'low'; // very low self-drive
  const cat4Signals = [
    isBandAtLeast(PS, 'medium'),
    SD === 'high',
    RT !== 'low', // medium+
  ];
  const cat4Strength = cat4Signals.filter(Boolean).length;

  // Category 5: Govt & Technical Services
  const cat5Blocked = RT === 'high'; // if high risk appetite, govt may feel slow
  const cat5Signals = [
    ER === 'high',
    isBandAtLeast(PR, 'medium'),
    RT === 'low',
    FU !== 'low', // medium financial urgency
  ];
  const cat5Strength = cat5Signals.filter(Boolean).length;

  // Category 6: Flexible / Transition
  const mixedSignals = [
    s.study_sustainability.band,
    s.conceptual_depth.band,
    s.problem_solving_orientation.band,
    s.execution_routine.band,
    s.pressure_stability.band,
    s.self_driven_capacity.band,
  ];
  const uniqueBands = new Set(mixedSignals).size;
  const cat6Signals = [
    uniqueBands >= 3, // mixed
    PR === 'low', // pressure fatigue proxy
    SD !== 'low', // moderate self-drive
  ];
  const cat6Strength = cat6Signals.filter(Boolean).length;
  const cat6Blocked = false;

  const alignmentFromStrength = (strength: number): 'strong' | 'moderate' | 'exploratory' => {
    if (strength >= 3) return 'strong';
    if (strength === 2) return 'moderate';
    return 'exploratory';
  };

  const buildWhy = (parts: string[]): string[] => parts.filter(Boolean);

  const categories: CategoryResult[] = [
    {
      ...categoryResultBase('core_engineering_tech'),
      alignment: alignmentFromStrength(cat1Strength),
      blocked: cat1Blocked,
      why: buildWhy([
        `Study sustainability is ${SS}.`,
        `Problem-solving orientation is ${PS}.`,
        `Execution & routine is ${ER}.`,
        `Pressure stability is ${PR}.`,
      ]),
      what_to_watch: buildWhy([
        PR === 'low' ? 'High pressure sensitivity: avoid “grind” environments early; prioritize stable routines.' : '',
        SS === 'low' ? 'Low sustainability: choose paths with healthier pacing and support.' : '',
      ]),
    },
    {
      ...categoryResultBase('applied_sciences_academics'),
      alignment: alignmentFromStrength(cat2Strength),
      blocked: cat2Blocked,
      why: buildWhy([
        `Conceptual depth is ${CD}.`,
        `Applied bias is ${AB} (lower usually means more theoretical comfort).`,
        `Pressure stability is ${PR}.`,
        `Financial urgency is ${FU}.`,
      ]),
      what_to_watch: buildWhy([
        FU === 'high' ? 'High financial urgency: consider timelines to stability before committing to longer higher-study routes.' : '',
      ]),
    },
    {
      ...categoryResultBase('industry_practical'),
      alignment: alignmentFromStrength(cat3Strength),
      blocked: cat3Blocked,
      why: buildWhy([
        `Applied bias is ${AB}.`,
        `Execution & routine is ${ER}.`,
        `Financial urgency is ${FU}.`,
        `Risk tolerance is ${RT}.`,
      ]),
      what_to_watch: buildWhy([
        AB === 'low' ? 'Lower applied comfort: practical-heavy routes may feel draining without support.' : '',
      ]),
    },
    {
      ...categoryResultBase('computing_digital_first'),
      alignment: alignmentFromStrength(cat4Strength),
      blocked: cat4Blocked,
      why: buildWhy([
        `Problem-solving orientation is ${PS}.`,
        `Self-driven capacity is ${SD}.`,
        `Risk tolerance is ${RT}.`,
      ]),
      what_to_watch: buildWhy([
        SD === 'low' ? 'Low self-drive: digital-first paths can feel unstructured; add strong routines/mentors.' : '',
      ]),
    },
    {
      ...categoryResultBase('govt_technical_services'),
      alignment: alignmentFromStrength(cat5Strength),
      blocked: cat5Blocked,
      why: buildWhy([
        `Execution & routine is ${ER}.`,
        `Pressure stability is ${PR}.`,
        `Risk tolerance is ${RT}.`,
        `Financial urgency is ${FU}.`,
      ]),
      what_to_watch: buildWhy([
        RT === 'high' ? 'High risk appetite: government timelines may feel slow; consider hybrid strategies.' : '',
      ]),
    },
    {
      ...categoryResultBase('flexible_transition'),
      alignment: alignmentFromStrength(cat6Strength),
      blocked: cat6Blocked,
      why: buildWhy([
        `Signals show ${uniqueBands >= 3 ? 'mixed patterns' : 'consistent patterns'} across areas.`,
        `Pressure stability is ${PR}.`,
        `Self-driven capacity is ${SD}.`,
      ]),
      what_to_watch: buildWhy([
        'Flexible paths require initiative—use checkpoints so flexibility doesn’t turn into drift.',
      ]),
    },
  ];

  return categories;
}

function pickRecommendedCategories(categories: CategoryResult[]): PossibilityCategoryId[] {
  // No ranking—just compatibility selection:
  // - include all strong + moderate that are not blocked
  // - cap to 4; minimum 2 by filling exploratory non-blocked
  const eligible = categories.filter(c => !c.blocked);
  const strong = eligible.filter(c => c.alignment === 'strong').map(c => c.id);
  const moderate = eligible.filter(c => c.alignment === 'moderate').map(c => c.id);
  const exploratory = eligible.filter(c => c.alignment === 'exploratory').map(c => c.id);

  let picked = [...strong, ...moderate].slice(0, 4);
  if (picked.length < 2) {
    picked = [...picked, ...exploratory].slice(0, 2);
  }
  if (picked.length < 4) {
    picked = [...picked, ...exploratory.filter(id => !picked.includes(id))].slice(0, 4);
  }
  return picked;
}

function pickSimulations(
  attemptType: JEEAttemptType,
  categories: CategoryResult[],
  recommended: PossibilityCategoryId[]
) {
  // Rules:
  // - max 2 simulations
  // - never two “heavy” simulations (we treat pressure_stability low as heavy)
  // - always include one stabilizing journey (govt or flexible) if available when pressure is low

  const pressureLow = categories.find(c => c.id === 'flexible_transition')?.why.some(w => w.includes('Pressure stability is low')) ?? false;

  const stabilizers: PossibilityCategoryId[] = ['flexible_transition', 'govt_technical_services'];
  const candidates = [...recommended];

  const picked: PossibilityCategoryId[] = [];

  if (pressureLow) {
    const stabilizer = stabilizers.find(id => candidates.includes(id)) || stabilizers.find(id => categories.find(c => c.id === id && !c.blocked));
    if (stabilizer) picked.push(stabilizer);
  }

  for (const id of candidates) {
    if (picked.length >= 2) break;
    if (!picked.includes(id)) picked.push(id);
  }

  // Ensure max 2
  return picked.slice(0, 2).map(id => getSimulationsFor(id, attemptType));
}

export function buildPossibilityOutput(
  responses: PossibilityResponses,
  attemptType: JEEAttemptType
): PossibilityOutput {
  const signals = computeSignalsFromResponses(responses);
  const categories = computeCategories(signals);
  const recommendedCategoryIds = pickRecommendedCategories(categories);
  const builtCards = pickBuiltCards(signals);
  const selectedSimulations = pickSimulations(attemptType, categories, recommendedCategoryIds);

  return {
    version: 'jee_possibility_v1',
    attemptType,
    signals,
    categories,
    recommendedCategoryIds,
    builtCards,
    selectedSimulations,
    metadata: {
      generated_at: new Date().toISOString(),
    },
  };
}


