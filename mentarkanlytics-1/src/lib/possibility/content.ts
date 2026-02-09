/**
 * MENTARK — JEE POSSIBILITY LAYER (CONTENT)
 *
 * Static, reviewed, emotionally-safe content for:
 * - 6 possibility categories (deep-dive sections)
 * - 12 simulations (2 variants: first-time, repeater)
 *
 * NOTE: This content is designed to be used directly in UI (no AI required).
 */

import { JEEAttemptType, PossibilityCategoryId, Simulation } from './types';

export const CATEGORY_LABELS: Record<PossibilityCategoryId, { label: string; one_liner: string }> = {
  core_engineering_tech: {
    label: 'Core Engineering & Technology Paths',
    one_liner: 'Engineering thinking stays central — without “IIT or nothing”.',
  },
  applied_sciences_academics: {
    label: 'Applied Sciences & Academic Paths',
    one_liner: 'Concept depth and understanding-first learning.',
  },
  industry_practical: {
    label: 'Industry-Focused & Practical Paths',
    one_liner: 'Execution and hands-on skills matter more than theory.',
  },
  computing_digital_first: {
    label: 'Computing & Digital-First Paths',
    one_liner: 'Tech can be built beyond classical engineering routes.',
  },
  govt_technical_services: {
    label: 'Government & Technical Service Paths',
    one_liner: 'Stability and technical contribution inside public systems.',
  },
  flexible_transition: {
    label: 'Flexible / Transition Paths',
    one_liner: 'Option-preserving routes while clarity forms.',
  },
};

export const CATEGORY_DEEP_DIVE: Record<
  PossibilityCategoryId,
  {
    what_it_is: string[];
    who_it_suits: string[];
    what_it_demands: string[];
    be_mindful_of: string[];
    how_it_evolves: string[];
  }
> = {
  core_engineering_tech: {
    what_it_is: [
      'Structured B.Tech/B.E. degrees where engineering thinking remains central.',
      'Includes state colleges, tier-2/tier-3 colleges, and many private universities.',
    ],
    who_it_suits: [
      'Students who can sustain a long syllabus and steady effort.',
      'Comfortable with technical subjects and structured evaluation.',
    ],
    what_it_demands: [
      'Consistency over bursts.',
      'Skill-building alongside coursework (projects, labs, self-learning).',
    ],
    be_mindful_of: [
      'College brand matters early; skills matter more over time.',
      'Passive learning can slow growth.',
      'Comparison can become distracting.',
    ],
    how_it_evolves: [
      'Specialization in a technical area, or a shift toward applied roles.',
      'Can combine with computing/analytics/management later.',
    ],
  },
  applied_sciences_academics: {
    what_it_is: [
      'B.Sc / Integrated M.Sc and research-oriented programs focused on concepts and depth.',
      'Often a slower early recognition path with strong foundation.',
    ],
    who_it_suits: [
      'Concept-driven students who like “why” more than speed.',
      'Curious, analytical learners comfortable with abstraction.',
    ],
    what_it_demands: [
      'Patience and deeper study habits.',
      'Often requires higher studies for many roles.',
    ],
    be_mindful_of: [
      'Short-term outcomes can feel less obvious.',
      'Mentorship and guidance matter more here.',
    ],
    how_it_evolves: [
      'Higher studies → research/teaching/analytics/science-linked roles.',
      'Depth can later convert into specialized industry work too.',
    ],
  },
  industry_practical: {
    what_it_is: [
      'Practical routes where doing matters: diploma/polytechnic paths, industry-linked programs, skill+degree hybrids.',
      'Earlier work exposure and steadier progression for hands-on learners.',
    ],
    who_it_suits: [
      'Action-oriented learners who prefer application over long theory.',
      'Students seeking earlier independence and clearer feedback loops.',
    ],
    what_it_demands: [
      'Consistency in practice and skill-building.',
      'Comfort with real-world accountability and output.',
    ],
    be_mindful_of: [
      'Growth depends on skill + reliability, not just certificates.',
      'Requires actively building proof of work (projects, apprenticeships).',
    ],
    how_it_evolves: [
      'Earlier stability → growth through specialization and responsibility.',
      'Can later bridge into advanced study or lateral degrees.',
    ],
  },
  computing_digital_first: {
    what_it_is: [
      'Paths centered around computing: BCA, interdisciplinary tech degrees, self-learning + portfolio routes.',
      'Opportunities can be less dependent on college brand.',
    ],
    who_it_suits: [
      'Self-driven learners comfortable learning independently.',
      'People who enjoy problem-solving and adapting to changing tools.',
    ],
    what_it_demands: [
      'High self-learning and regular practice.',
      'Keeping skills updated as tech changes.',
    ],
    be_mindful_of: [
      'Fast change can feel overwhelming without routine.',
      'Requires building a portfolio and measurable skills.',
    ],
    how_it_evolves: [
      'Many entry points; specialization later (backend, data, AI, product).',
      'Can pivot between roles as interests evolve.',
    ],
  },
  govt_technical_services: {
    what_it_is: [
      'Technical roles serving public systems: PSUs, railways, power, defense tech, compliance/regulatory.',
      'Predictable progression and stability-focused environment.',
    ],
    who_it_suits: [
      'Students who value stability and structured exams.',
      'Lower risk appetite; long-term planners.',
    ],
    what_it_demands: [
      'Patience through exam cycles.',
      'Routine and consistency without burnout.',
    ],
    be_mindful_of: [
      'Progress can be steady, not fast.',
      'If you dislike exams strongly, this can feel draining.',
    ],
    how_it_evolves: [
      'Stable career growth and meaningful systems impact.',
      'Some roles allow later specialization or departmental shifts.',
    ],
  },
  flexible_transition: {
    what_it_is: [
      'Option-preserving paths: interdisciplinary programs, foundation years, bridge degrees, skill-first learning with degree support.',
      'Designed for recovery + clarity without panic decisions.',
    ],
    who_it_suits: [
      'Students with mixed signals or unclear subject affinity.',
      'Those recovering from exam stress who still want momentum.',
    ],
    what_it_demands: [
      'Initiative to explore and reflect.',
      'Ability to build structure when external structure is lighter.',
    ],
    be_mindful_of: [
      'Without initiative, “flexible” can become drift.',
      'Needs periodic checkpoints to choose a direction later.',
    ],
    how_it_evolves: [
      'Often transitions into a more defined degree/role within 6–18 months.',
      'Supports pivots without shame.',
    ],
  },
};

function simTitleBase(categoryId: PossibilityCategoryId) {
  return CATEGORY_LABELS[categoryId].label;
}

function slide(title: string, bullets: string[]) {
  return { title, bullets };
}

export function getSimulationsFor(categoryId: PossibilityCategoryId, attemptType: JEEAttemptType): Simulation {
  const title = `${simTitleBase(categoryId)} — ${attemptType === 'first_time' ? 'First Attempt' : 'Repeater'}`;

  // These 12 are based on your STEP 6 content (3 slides each).
  // Slides are intentionally pattern-based (no prediction).
  if (categoryId === 'core_engineering_tech' && attemptType === 'first_time') {
    return {
      categoryId,
      attemptType,
      title,
      slides: [
        slide('Early Phase (0–12 months)', [
          'The first year often feels like a reset: new systems, new expectations.',
          'Many students feel relief after exam pressure, mixed with uncertainty.',
          'Adjustment to college pace and teaching style is the main task.',
        ]),
        slide('Mid Phase (2–4 years)', [
          'Consistency starts to matter more than rank or college name.',
          'Students who build skills alongside coursework usually gain confidence.',
          'Those who rely only on classes often feel stuck.',
        ]),
        slide('Longer View (5–8 years)', [
          'This path typically branches: specialization or interdisciplinary work.',
          'The degree becomes a foundation, not a limitation.',
          'Many roles become skill-driven with time.',
        ]),
      ],
    };
  }

  if (categoryId === 'core_engineering_tech' && attemptType === 'repeater') {
    return {
      categoryId,
      attemptType,
      title,
      slides: [
        slide('Early Phase (0–12 months)', [
          'Entering after a repeat attempt often brings emotional contrast: relief + self-comparison.',
          'Early focus is often on “catching up” rather than “proving”.',
          'Routine stabilization matters more than intensity.',
        ]),
        slide('Mid Phase (2–4 years)', [
          'Past exam identity gradually fades as projects and internships define confidence.',
          'Practical work begins to matter more than past results.',
        ]),
        slide('Longer View (5–8 years)', [
          'Many repeaters later notice the repeat year built resilience and endurance.',
          'Growth becomes skill-driven rather than validation-driven.',
        ]),
      ],
    };
  }

  if (categoryId === 'applied_sciences_academics' && attemptType === 'first_time') {
    return {
      categoryId,
      attemptType,
      title,
      slides: [
        slide('Early Phase (0–12 months)', [
          'The shift from exam-focused learning to concept-focused study often feels slower but calmer.',
          'Curiosity may return without constant comparison.',
        ]),
        slide('Mid Phase (2–4 years)', [
          'Depth begins to matter more than coverage.',
          'Higher studies or specialization often enters the conversation.',
        ]),
        slide('Longer View (5–8 years)', [
          'This path often evolves through advanced education or research-linked roles.',
          'Progress can feel gradual, but clarity strengthens over time.',
        ]),
      ],
    };
  }

  if (categoryId === 'applied_sciences_academics' && attemptType === 'repeater') {
    return {
      categoryId,
      attemptType,
      title,
      slides: [
        slide('Early Phase (0–12 months)', [
          'After repeated exam pressure, this path can feel like mental recovery.',
          'Confidence may take time to rebuild, even if curiosity returns quickly.',
        ]),
        slide('Mid Phase (2–4 years)', [
          'Conceptual strength grows and students begin trusting their ability beyond exams.',
          'Mentorship becomes important to translate depth into direction.',
        ]),
        slide('Longer View (5–8 years)', [
          'Many build niche expertise where depth matters more than speed.',
          'Roles often become specialization-driven over time.',
        ]),
      ],
    };
  }

  if (categoryId === 'industry_practical' && attemptType === 'first_time') {
    return {
      categoryId,
      attemptType,
      title,
      slides: [
        slide('Early Phase (0–12 months)', [
          'Learning feels more hands-on and structured with clearer feedback.',
          'Effort often feels more directly connected to output.',
        ]),
        slide('Mid Phase (2–4 years)', [
          'Skill execution becomes the main differentiator.',
          'Active engagement builds confidence faster than waiting for theory alone.',
        ]),
        slide('Longer View (5–8 years)', [
          'This path can offer earlier stability.',
          'Growth tends to depend on continuous skill improvement and reliability.',
        ]),
      ],
    };
  }

  if (categoryId === 'industry_practical' && attemptType === 'repeater') {
    return {
      categoryId,
      attemptType,
      title,
      slides: [
        slide('Early Phase (0–12 months)', [
          'This path often brings relief from repeated academic pressure.',
          'Tangible work can restore confidence steadily.',
        ]),
        slide('Mid Phase (2–4 years)', [
          'Responsibility and accountability replace exam stress.',
          'Progress is measured by output, not comparison.',
        ]),
        slide('Longer View (5–8 years)', [
          'Many become dependable technical professionals with stable careers.',
          'Practical expertise compounds over time.',
        ]),
      ],
    };
  }

  if (categoryId === 'computing_digital_first' && attemptType === 'first_time') {
    return {
      categoryId,
      attemptType,
      title,
      slides: [
        slide('Early Phase (0–12 months)', [
          'Learning feels flexible and fast-moving.',
          'Self-learning becomes as important as formal coursework.',
        ]),
        slide('Mid Phase (2–4 years)', [
          'Skill gaps become visible quickly.',
          'Consistent practice tends to reduce overwhelm and build momentum.',
        ]),
        slide('Longer View (5–8 years)', [
          'This path evolves rapidly; adaptability stays important.',
          'Continuous learning matters more than the initial degree label.',
        ]),
      ],
    };
  }

  if (categoryId === 'computing_digital_first' && attemptType === 'repeater') {
    return {
      categoryId,
      attemptType,
      title,
      slides: [
        slide('Early Phase (0–12 months)', [
          'After exam-centric learning, this path can feel open-ended.',
          'Freedom can feel exciting or confusing depending on routine.',
        ]),
        slide('Mid Phase (2–4 years)', [
          'Self-direction becomes the main challenge.',
          'Clear goals usually make a large difference in progress.',
        ]),
        slide('Longer View (5–8 years)', [
          'Many build careers less tied to college hierarchies.',
          'Effort needs to stay consistent for skills to compound.',
        ]),
      ],
    };
  }

  if (categoryId === 'govt_technical_services' && attemptType === 'first_time') {
    return {
      categoryId,
      attemptType,
      title,
      slides: [
        slide('Early Phase (0–12 months)', [
          'This path emphasizes structure and predictability.',
          'Preparation often feels disciplined rather than chaotic.',
        ]),
        slide('Mid Phase (2–4 years)', [
          'Patience becomes essential: progress is steady, not fast.',
          'Consistency often matters more than intensity.',
        ]),
        slide('Longer View (5–8 years)', [
          'Stability and societal contribution define this path.',
          'Growth tends to be predictable and role-structured.',
        ]),
      ],
    };
  }

  if (categoryId === 'govt_technical_services' && attemptType === 'repeater') {
    return {
      categoryId,
      attemptType,
      title,
      slides: [
        slide('Early Phase (0–12 months)', [
          'Past exam exposure can help manage preparation pressure.',
          'Confidence often rebuilds gradually.',
        ]),
        slide('Mid Phase (2–4 years)', [
          'Consistency outweighs intensity.',
          'Emotional regulation becomes an advantage.',
        ]),
        slide('Longer View (5–8 years)', [
          'Many find satisfaction in predictable roles with defined growth paths.',
          'Stability can reduce decision fatigue over time.',
        ]),
      ],
    };
  }

  // flexible_transition
  if (categoryId === 'flexible_transition' && attemptType === 'first_time') {
    return {
      categoryId,
      attemptType,
      title,
      slides: [
        slide('Early Phase (0–12 months)', [
          'This phase often feels exploratory rather than decisive.',
          'Relief from immediate pressure is common.',
        ]),
        slide('Mid Phase (2–4 years)', [
          'Clarity develops through exposure and small experiments.',
          'Initiative matters more than rigid structure.',
        ]),
        slide('Longer View (5–8 years)', [
          'Many transition into more defined paths once confidence stabilizes.',
          'The goal is momentum without panic decisions.',
        ]),
      ],
    };
  }

  return {
    categoryId,
    attemptType,
    title,
    slides: [
      slide('Early Phase (0–12 months)', [
        'This path often serves as recovery without stagnation.',
        'Mental space allows reassessment without losing momentum.',
      ]),
      slide('Mid Phase (2–4 years)', [
        'Direction slowly replaces doubt with consistent exposure.',
        'Mentorship and reflection become useful.',
      ]),
      slide('Longer View (5–8 years)', [
        'Many move into focused degrees or roles with renewed confidence.',
        'Intentional choices replace urgency over time.',
      ]),
    ],
  };
}

export function buildAllSimulations(): Simulation[] {
  const categories = Object.keys(CATEGORY_LABELS) as PossibilityCategoryId[];
  const attempts: JEEAttemptType[] = ['first_time', 'repeater'];
  const sims: Simulation[] = [];
  for (const c of categories) {
    for (const a of attempts) {
      sims.push(getSimulationsFor(c, a));
    }
  }
  return sims;
}


