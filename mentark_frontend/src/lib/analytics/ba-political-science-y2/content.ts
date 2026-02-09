/**
 * BA POLITICAL SCIENCE YEAR 2 - SIMULATION CONTENT
 *
 * Year 2 focus: foundation + clarity + positioning setup for Year 3.
 */

import { BAPolSciY2CategoryId, BAPolSciY2Simulation } from './types';

export const BA_POLSCI_Y2_SIMULATIONS: Record<BAPolSciY2CategoryId, BAPolSciY2Simulation> = {
  civil_services_upsc: {
    category_id: 'civil_services_upsc',
    title: 'Civil Services / UPSC Foundation (Year 2)',
    slides: [
      {
        year_range: 'Year 2 (Now)',
        title: 'Proof of Routine',
        content:
          'Year 2 is where UPSC becomes “realistic”: not coaching hype, but proving a stable routine (reading + revision + writing) alongside college.',
      },
      {
        year_range: 'Year 3 (BA)',
        title: 'Decision + Strategy',
        content:
          'If fit is strong, you formalize a prep plan and a Plan B (policy/law/research/comms). You also upgrade writing quality and optionality.',
      },
      {
        year_range: 'Post-BA (1–2 years)',
        title: 'Focused Prep (If Chosen)',
        content:
          'Prep outcomes depend more on systems than motivation. Consistency, revision loops, and stress buffers determine durability.',
      },
      {
        year_range: 'Early Career (parallel)',
        title: 'Transferable Skill Base',
        content:
          'Even if you pivot, your UPSC foundation work strengthens policy reasoning, writing clarity, and institutional literacy.',
      },
    ],
    foundation_building_phase: {
      title: 'Foundation Building (Year 2)',
      activities: [
        'Build a weekly plan: 5 reading blocks + 1 revision block + 1 writing block',
        'Create a tiny, stable source list (avoid infinite inputs)',
        'Start answer writing at low pressure (quality improves with revision)',
      ],
      goals: ['Consistency without burnout', 'Basic answer-writing structure', 'Syllabus familiarity over time'],
      challenges: ['Over-ambitious schedules', 'Information overload', 'All-or-nothing thinking'],
    },
    clarity_development_phase: {
      title: 'Clarity Development',
      activities: [
        'Run an 8-week “proof sprint” and review outcomes',
        'Compare your process enjoyment vs. fantasy (coaching culture)',
        'Choose a Plan B track to reduce anxiety (this increases performance)',
      ],
      goals: ['Know if you like the process', 'Reduce panic through structure', 'Make direction evidence-based'],
      challenges: ['Family pressure', 'Comparisons to full-time aspirants', 'Motivation dips'],
    },
    transition_to_year3: {
      title: 'Transition to Year 3 (Positioning)',
      activities: [
        'Decide your Year 3 posture: UPSC-primary vs. UPSC-parallel',
        'Strengthen writing samples (GS answers + essays)',
        'Build a backup portfolio (policy memo / research sample / comms portfolio)',
      ],
      goals: ['A realistic plan + fallback', 'Better writing quality', 'Lower anxiety'],
      challenges: ['Trying to do everything', 'Burnout risk if routine isn’t stable'],
    },
    pivot_points: [
      'When you choose systems over motivation (routine + revision)',
      'When you add a Plan B and your anxiety reduces dramatically',
      'When writing becomes a weekly habit (not a once-in-a-while activity)',
    ],
    reality_check: [
      'UPSC is high variance. A Plan B is part of being serious.',
      'Year 2 should not look like full-time prep. Your advantage is durable habits.',
    ],
    common_concerns: [
      { q: 'Should I join coaching now?', a: 'Only if your routine is stable. Coaching without base often creates overwhelm.' },
      { q: 'How do I know it’s my path?', a: 'If you can sustain an 8-week routine and enjoy incremental writing improvement, that’s a strong sign.' },
    ],
    success_redefined: ['Proof > promise', 'Routine > intensity', 'Clarity + Plan B > panic'],
    parent_conversation: [
      'I’m proving my routine and writing first — not committing blindly.',
      'We’ll review progress every 8 weeks and adjust based on evidence.',
    ],
  },

  policy_governance: {
    category_id: 'policy_governance',
    title: 'Policy & Governance (Year 2)',
    slides: [
      {
        year_range: 'Year 2 (Now)',
        title: 'Portfolio Year',
        content:
          'Year 2 is when policy becomes concrete: issue maps, briefs, memos, and real exposure. Your portfolio is your credibility.',
      },
      {
        year_range: 'Year 3 (BA)',
        title: 'Positioning',
        content:
          'You choose a domain (health/education/climate) and target internships and fellowships. You refine writing and build networks.',
      },
      {
        year_range: 'Post-BA',
        title: 'Specialize (or Masters)',
        content:
          'You decide on MA/MPP based on target roles. Outputs + exposure matter more than generic credentials.',
      },
      {
        year_range: 'Early Career',
        title: 'Craft → Responsibility',
        content:
          'You grow by owning a domain and improving research-to-decision translation: briefs, stakeholder analysis, and implementation thinking.',
      },
    ],
    foundation_building_phase: {
      title: 'Foundation Building',
      activities: [
        'Write 1-page memo weekly (problem → options → recommendation)',
        'Build an issue map monthly (actors, constraints, policy levers)',
        'Practice sources + citations (credibility is everything)',
      ],
      goals: ['Writing discipline', 'Institutional literacy', 'A small portfolio base'],
      challenges: ['Collecting PDFs without output', 'Opinion-heavy writing', 'No feedback loop'],
    },
    clarity_development_phase: {
      title: 'Clarity Development',
      activities: [
        'Pick 1 domain for 6–8 weeks and go deep',
        'Get feedback on writing (faculty/senior/mentor)',
        'Try one exposure (student policy cell/NGO volunteering)',
      ],
      goals: ['Direction through depth', 'Real feedback', 'Evidence of fit'],
      challenges: ['Access to internships', 'Perfectionism blocks output'],
    },
    transition_to_year3: {
      title: 'Transition to Year 3',
      activities: [
        'Convert your best pieces into a portfolio folder',
        'Target internships/fellowships and build a simple outreach plan',
        'Strengthen one complementary skill (data literacy / design / comms)',
      ],
      goals: ['Positioning', 'Network and exposure', 'Clear next-step options'],
      challenges: ['Random application scatter', 'Not showing proof of work'],
    },
    pivot_points: [
      'When you start writing memos instead of collecting sources',
      'When you choose a domain and stop being “generically interested”',
    ],
    reality_check: [
      'Policy is craft: research + writing + stakeholder complexity. Not just awareness.',
      'Early roles are support-heavy; growth comes from consistent output quality.',
    ],
    common_concerns: [
      { q: 'Do I need an MPP?', a: 'Not yet. Build portfolio + exposure first, then decide based on target roles.' },
      { q: 'I have no internship.', a: 'Outputs unlock internships. Write and publish consistently.' },
    ],
    success_redefined: ['Outputs > certificates', 'Depth > breadth', 'Portfolio > opinions'],
    parent_conversation: [
      'I’m building a portfolio and exposure — that’s how we’ll judge progress.',
    ],
  },

  law_public_affairs: {
    category_id: 'law_public_affairs',
    title: 'Law & Public Affairs (Year 2)',
    slides: [
      {
        year_range: 'Year 2 (Now)',
        title: 'Discipline + Motivation Clarity',
        content:
          'Year 2 is when law stops being a label and becomes practice: reading discipline, argumentation, and motivation clarity.',
      },
      {
        year_range: 'Year 3 (BA)',
        title: 'Decision Window',
        content:
          'You decide: law school routes (CLAT/other) vs. public affairs roles. You build writing samples and targeted exposure.',
      },
      {
        year_range: 'Post-BA',
        title: 'Law School / Public Affairs Entry',
        content:
          'Law rewards stamina and precision. Public affairs rewards policy + legal reasoning + communication.',
      },
      {
        year_range: 'Early Career',
        title: 'Specialization',
        content:
          'You become valuable by specializing (constitutional, policy, regulatory, corporate public affairs).',
      },
    ],
    foundation_building_phase: {
      title: 'Foundation Building',
      activities: [
        'Weekly reading block + summary writing (argument structure)',
        'Reasoning drills (logic + comprehension)',
        'Debate/discussion practice with sourcing',
      ],
      goals: ['Reading stamina', 'Clear argument structure', 'Reduced confusion under pressure'],
      challenges: ['Law as default choice', 'Overconfidence without discipline'],
    },
    clarity_development_phase: {
      title: 'Clarity Development',
      activities: [
        'Test law motivation: reading-heavy weeks + reasoning drills',
        'Try exposure: legal aid/civic groups/court observation (if possible)',
        'Write a short argument essay monthly (claim → evidence → counter → conclusion)',
      ],
      goals: ['Know if you like the process', 'Evidence of fit', 'Stable discipline'],
      challenges: ['Access to exposure', 'Burnout from heavy reading'],
    },
    transition_to_year3: {
      title: 'Transition to Year 3',
      activities: [
        'Decide: exam-prep trial vs. public affairs focus',
        'Build 3 writing samples (arguments/policy briefs)',
        'Create a realistic timeline and budget plan',
      ],
      goals: ['Decision readiness', 'Clear next steps', 'Reduced anxiety'],
      challenges: ['Rushing decisions', 'Family pressure'],
    },
    pivot_points: ['When you enjoy the discipline more than the title'],
    reality_check: ['Law is reading and reasoning. If you don’t like the process, it becomes draining.'],
    common_concerns: [{ q: 'Is law viable from BA?', a: 'Yes, if you build stamina and validate motivation early through practice.' }],
    success_redefined: ['Liking the process > liking the label', 'Discipline > intensity'],
    parent_conversation: ['I’m testing law through real practice before big commitments.'],
  },

  political_communication: {
    category_id: 'political_communication',
    title: 'Political Communication (Year 2)',
    slides: [
      {
        year_range: 'Year 2 (Now)',
        title: 'Output + Credibility',
        content:
          'Year 2 is when you build a portfolio and credibility: explainers, briefs, scripts — backed by sources.',
      },
      {
        year_range: 'Year 3 (BA)',
        title: 'Role Fit + Positioning',
        content:
          'You choose your lane: journalism, policy comms, campaigns, public affairs. You target internships and sharpen a beat.',
      },
      {
        year_range: 'Post-BA',
        title: 'Professionalization',
        content:
          'You refine speed + accuracy and build trust. Growth comes from specialization and reliability.',
      },
      {
        year_range: 'Early Career',
        title: 'Credibility Compounds',
        content:
          'Your portfolio becomes your career asset. Accuracy and clarity create long-term opportunities.',
      },
    ],
    foundation_building_phase: {
      title: 'Foundation Building',
      activities: [
        'Publish 1 piece weekly (500–900 words) with 3 sources',
        'Reverse-engineer 2 high-quality explainers',
        'Build fact-checking habits and simple note system',
      ],
      goals: ['Output discipline', 'Credibility through sourcing', 'Clarity under time pressure'],
      challenges: ['Hot-take temptation', 'Fear of publishing', 'Chasing likes'],
    },
    clarity_development_phase: {
      title: 'Clarity Development',
      activities: [
        'Pick a beat for 6 weeks (elections, policy, IR, courts)',
        'Get feedback from mentor/editor/senior',
        'Try one internship/volunteer exposure (media/campaign/NGO comms)',
      ],
      goals: ['Lane discovery', 'Portfolio quality increase', 'Feedback loop'],
      challenges: ['Low-quality feedback', 'Burnout from over-publishing'],
    },
    transition_to_year3: {
      title: 'Transition to Year 3',
      activities: [
        'Compile best 10–15 pieces into a portfolio',
        'Write a short “about + beat + values” statement',
        'Target 10 internships with tailored samples',
      ],
      goals: ['Positioning', 'Better opportunities', 'Clear identity without rigidity'],
      challenges: ['Generic applications', 'Inconsistent output'],
    },
    pivot_points: ['When you shift from opinions → explainers', 'When credibility becomes your goal'],
    reality_check: ['Political comms rewards trust. Accuracy is your career asset.'],
    common_concerns: [{ q: 'Do I need a journalism degree?', a: 'Not always. A strong portfolio and credibility can open doors.' }],
    success_redefined: ['Credibility > virality', 'Consistency > bursts'],
    parent_conversation: ['We’ll evaluate by portfolio quality and internships, not social media metrics.'],
  },

  research_academia: {
    category_id: 'research_academia',
    title: 'Research & Academia (Year 2)',
    slides: [
      {
        year_range: 'Year 2 (Now)',
        title: 'Apprenticeship',
        content:
          'Year 2 is apprenticeship: building reading systems, writing with citations, and one strong research-like output.',
      },
      {
        year_range: 'Year 3 (BA)',
        title: 'Writing Sample + Mentorship',
        content:
          'You produce a strong writing sample (paper/thesis-like essay) and strengthen mentorship for MA/PhD options.',
      },
      {
        year_range: 'Post-BA',
        title: 'MA / Research Roles',
        content:
          'You decide MA direction or research roles (RA, think tanks). Transferable research craft remains valuable.',
      },
      {
        year_range: 'Early Career',
        title: 'Depth → Specialization',
        content:
          'Your advantage compounds with domain specialization and consistent output quality.',
      },
    ],
    foundation_building_phase: {
      title: 'Foundation Building',
      activities: [
        'Read 1 journal article weekly and summarize in your own words',
        'Build a bibliography + notes system',
        'Learn basic methods vocabulary (qualitative, sampling, validity)',
      ],
      goals: ['Comfort with dense writing', 'Research hygiene', 'Steady reading endurance'],
      challenges: ['Perfectionism', 'Feeling “not smart enough”', 'Isolation'],
    },
    clarity_development_phase: {
      title: 'Clarity Development',
      activities: [
        'Pick 1 theme and build a 6-week reading list',
        'Write 1 concept essay monthly (800–1200 words) with citations',
        'Ask faculty for small RA exposure or guidance',
      ],
      goals: ['See if you enjoy slow depth', 'Build confidence through output', 'Find mentorship'],
      challenges: ['Access to projects', 'Inconsistent routine'],
    },
    transition_to_year3: {
      title: 'Transition to Year 3',
      activities: [
        'Define your Year 3 writing sample goal (paper/thesis)',
        'Strengthen methods basics',
        'Keep policy/think tank options open via transferable skills',
      ],
      goals: ['A clear output target', 'Mentorship and structure', 'Optionality'],
      challenges: ['Overwhelming scope', 'Lack of deadlines'],
    },
    pivot_points: ['When you enjoy slow reading + revision loops'],
    reality_check: ['Research is slow. Mentorship and routine matter more than raw intelligence.'],
    common_concerns: [{ q: 'Is academia stable?', a: 'It can be uncertain. Build transferable research skills for policy/think tanks too.' }],
    success_redefined: ['Depth > speed', 'Output > identity', 'Routine > bursts'],
    parent_conversation: ['I’m building one strong writing sample and exploring mentorship, not committing to a PhD now.'],
  },
};



