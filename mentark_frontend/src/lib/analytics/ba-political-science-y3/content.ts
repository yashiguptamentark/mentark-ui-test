/**
 * BA POLITICAL SCIENCE YEAR 3 - SIMULATION CONTENT
 *
 * Year 3 focus: decision + positioning + execution + backups.
 */

import { BAPolSciY3CategoryId, BAPolSciY3Simulation } from './types';

export const BA_POLSCI_Y3_SIMULATIONS: Record<BAPolSciY3CategoryId, BAPolSciY3Simulation> = {
  civil_services_upsc: {
    category_id: 'civil_services_upsc',
    title: 'Civil Services / UPSC (Year 3)',
    slides: [
      { year_range: 'Year 3 (Now)', title: 'Decision + Execution', content: 'You pick UPSC as primary or parallel track. Year 3 is about building a stable plan: routine, revision, writing, and backups.' },
      { year_range: 'Post-BA (0–12 months)', title: 'Attempt Strategy', content: 'You align prelims/mains strategy with your timeline. The key variable is consistency under pressure, not information volume.' },
      { year_range: 'Post-BA (1–2 years)', title: 'Sustain + Iterate', content: 'You iterate attempts with a feedback loop. Backup plan stays alive to reduce risk and anxiety.' },
      { year_range: 'Early Career (backup/parallel)', title: 'Transferable Outcomes', content: 'Even parallel prep strengthens policy reasoning, writing clarity, and institutional literacy for policy/public affairs roles.' },
    ],
    decision_phase: {
      title: 'What to decide now',
      bullets: [
        'UPSC-primary vs UPSC-parallel (based on your current readiness)',
        'Your Plan B (policy/law/research/comms) — pick one',
        'What “success this year” means: routine + writing evidence',
      ],
    },
    portfolio_phase: {
      title: 'Evidence you must build',
      bullets: [
        'Answer writing samples + revisions',
        'One essay-style long-form writing sample',
        'A stable notes system (not infinite sources)',
        'Optional: policy memo/brief as Plan B artifact',
      ],
    },
    transition_phase: {
      title: 'Timeline + execution',
      bullets: [
        'Create a 12-month calendar (prelims/mains/optional) and review monthly',
        'Weekly cadence: reading + revision + writing + mocks',
        'Stress buffer: sleep, exercise, and reduced inputs',
        'Backup lane: one portfolio output every 2–3 weeks',
      ],
    },
    pivot_points: [
      'When you stop adding sources and start revising and writing',
      'When Plan B reduces anxiety and improves performance',
      'When weekly output becomes non-negotiable',
    ],
    common_concerns: [
      { q: 'Should I go all-in?', a: 'Only if your routine is already stable and you have a backup route. Otherwise, go parallel and build base.' },
      { q: 'What if I waste time?', a: 'You don’t waste time if you build transferable skills and keep Plan B evidence active.' },
    ],
    reality_check: [
      'UPSC is high variance; serious candidates manage risk with backups.',
      'Your biggest enemy is inconsistency created by overwhelm.',
    ],
    success_redefined: ['Execution > intention', 'Consistency > intensity', 'Backups are maturity, not doubt'],
    parent_conversation: ['We have a plan + timeline + backup.', 'Year 3 focus is execution and evidence, not panic decisions.'],
  },

  policy_governance: {
    category_id: 'policy_governance',
    title: 'Policy & Governance (Year 3)',
    slides: [
      { year_range: 'Year 3 (Now)', title: 'Positioning Year', content: 'You choose one domain (health/education/climate) and build portfolio + internships. Evidence matters more than labels.' },
      { year_range: 'Post-BA (0–6 months)', title: 'Entry Roles', content: 'Research/program support roles are common entry points. Your writing samples and exposure decide access.' },
      { year_range: 'Post-BA (6–18 months)', title: 'Specialize', content: 'You deepen a domain, improve research-to-decision translation, and build a network.' },
      { year_range: 'Early Career', title: 'Responsibility Growth', content: 'You become valuable by owning problems and translating complexity into decisions.' },
    ],
    decision_phase: {
      title: 'What to decide now',
      bullets: ['Pick 1 domain for 8–12 weeks', 'Define your portfolio format (memos/briefs/issue maps)', 'Choose 1 backup lane (research/PA/comms)'],
    },
    portfolio_phase: {
      title: 'Evidence you must build',
      bullets: ['3–5 policy memos/briefs', '1 issue map per month', 'One internship/volunteer exposure', 'Two feedback loops on writing'],
    },
    transition_phase: {
      title: 'Timeline + execution',
      bullets: ['Outreach plan for internships (tailored samples)', 'Weekly output cadence + revision', 'References/mentorship building', 'Masters decision only if needed for target roles'],
    },
    pivot_points: ['When you start shipping memos weekly', 'When you pick a domain and stop being “generically interested”'],
    common_concerns: [
      { q: 'Do I need an MPP?', a: 'Not always. Build portfolio + exposure first, then decide based on target roles.' },
    ],
    reality_check: ['Policy is craft: writing + research + stakeholders.', 'Portfolios beat certificates.'],
    success_redefined: ['Outputs > credentials', 'Depth > breadth', 'Feedback loops > isolated work'],
    parent_conversation: ['We will evaluate progress via portfolio and internships, not certificates.'],
  },

  law_public_affairs: {
    category_id: 'law_public_affairs',
    title: 'Law & Public Affairs (Year 3)',
    slides: [
      { year_range: 'Year 3 (Now)', title: 'Decision Year', content: 'You decide law route (exam/admissions) or public affairs route, and build evidence accordingly.' },
      { year_range: 'Post-BA (0–12 months)', title: 'Admissions / Entry', content: 'Law needs stamina and exam execution. Public affairs needs writing and exposure.' },
      { year_range: 'Early Career', title: 'Specialize', content: 'You specialize (constitutional, policy, regulatory, corporate PA) and grow through craft.' },
    ],
    decision_phase: {
      title: 'What to decide now',
      bullets: ['Law exam route vs PA route', 'Budget and timeline', 'Backup option if exam cycle slips'],
    },
    portfolio_phase: {
      title: 'Evidence you must build',
      bullets: ['2–3 argument-style writing samples', 'Reasoning drills routine', 'Exposure attempt (legal aid/civic orgs)', 'Policy brief as PA artifact'],
    },
    transition_phase: {
      title: 'Timeline + execution',
      bullets: ['Exam calendar or PA internship plan', 'Weekly reading + reasoning blocks', 'Monthly review of progress and feasibility'],
    },
    pivot_points: ['When you enjoy the discipline more than the label'],
    common_concerns: [{ q: 'Is law worth it?', a: 'If you like reading and reasoning discipline; validate with a 6-week test sprint.' }],
    reality_check: ['Law is reading + reasoning + stamina; without habit it becomes draining.'],
    success_redefined: ['Process-fit > prestige', 'Discipline > intensity'],
    parent_conversation: ['We will decide based on test sprint outcomes and feasibility, not pressure.'],
  },

  political_communication: {
    category_id: 'political_communication',
    title: 'Political Communication (Year 3)',
    slides: [
      { year_range: 'Year 3 (Now)', title: 'Portfolio + Beat', content: 'You build a credible portfolio, choose a beat, and target internships. Credibility is your edge.' },
      { year_range: 'Post-BA (0–6 months)', title: 'Entry Roles', content: 'You enter via internships/roles in comms, journalism, campaigns, or policy communication.' },
      { year_range: 'Early Career', title: 'Credibility Compounds', content: 'Accuracy + clarity + specialization creates strong career momentum.' },
    ],
    decision_phase: {
      title: 'What to decide now',
      bullets: ['Choose a lane (journalism/policy comms/campaigns/PA)', 'Pick a beat for 8–12 weeks', 'Define publishing cadence'],
    },
    portfolio_phase: {
      title: 'Evidence you must build',
      bullets: ['10–15 credible pieces', 'Sourcing discipline (3+ sources each)', 'Feedback loop (mentor/editor)', 'One long-form piece'],
    },
    transition_phase: {
      title: 'Timeline + execution',
      bullets: ['Apply to internships with tailored samples', 'Weekly publish + revise cadence', 'Build a simple brand statement (beat + values + proof)'],
    },
    pivot_points: ['When you shift from opinions → explainers', 'When accuracy becomes your career asset'],
    common_concerns: [{ q: 'Do I need a journalism degree?', a: 'Not always. A strong portfolio and credibility can open doors.' }],
    reality_check: ['Political comms rewards trust; virality without credibility is fragile.'],
    success_redefined: ['Credibility > virality', 'Consistency > bursts'],
    parent_conversation: ['We will judge progress by portfolio quality and internships, not social metrics.'],
  },

  research_academia: {
    category_id: 'research_academia',
    title: 'Research & Academia (Year 3)',
    slides: [
      { year_range: 'Year 3 (Now)', title: 'Writing Sample Year', content: 'You prioritize one strong writing sample with citations + methods basics + mentorship.' },
      { year_range: 'Post-BA (0–12 months)', title: 'MA / RA Applications', content: 'You apply to MA programs or RA roles. Evidence of writing and methods matters most.' },
      { year_range: 'Early Career', title: 'Depth → Options', content: 'Research craft transfers to think tanks and policy roles if you keep optionality.' },
    ],
    decision_phase: {
      title: 'What to decide now',
      bullets: ['MA/RA path vs parallel policy track', 'Theme/domain for writing sample', 'Mentorship plan'],
    },
    portfolio_phase: {
      title: 'Evidence you must build',
      bullets: ['One strong cited paper/essay', 'Reading notes system + bibliography', 'Methods basics refresh', 'Backup policy memo'],
    },
    transition_phase: {
      title: 'Timeline + execution',
      bullets: ['Application timeline (SOP, references)', 'Weekly writing blocks + revision', 'RA exposure attempts'],
    },
    pivot_points: ['When you enjoy revision loops and slow depth'],
    common_concerns: [{ q: 'Is academia stable?', a: 'It can be uncertain; keep transferable research craft for policy/think tanks too.' }],
    reality_check: ['Research is slow. Mentorship and routine matter more than raw intelligence.'],
    success_redefined: ['Evidence > identity', 'Depth > speed', 'Routine > bursts'],
    parent_conversation: ['We prioritize one strong writing sample and keep a backup option open.'],
  },
};



