/**
 * BA PSYCHOLOGY YEAR 3 - SIMULATION CONTENT
 *
 * Year 3 Context: decision support + portfolio/admissions execution + transition readiness.
 */

import { BAPsychY3CategoryId, BAPsychY3Simulation } from './types';

export const BA_PSYCH_Y3_SIMULATIONS: Record<BAPsychY3CategoryId, BAPsychY3Simulation> = {
  clinical_psychology: {
    category_id: 'clinical_psychology',
    title: 'Clinical Psychology — Year 3 Decision & Transition',
    slides: [
      {
        year_range: 'Year 3 (Now)',
        title: 'Decision + Execution Year',
        content:
          'Year 3 is where clinical interest must translate into evidence: documented exposure, strong SOP narrative, and a realistic admissions plan. You don’t need certainty, but you do need a primary plan + backup.',
      },
      {
        year_range: 'Year 4–5 (M.A)',
        title: 'Clinical Foundations Start',
        content:
          'M.A builds assessment basics and early intervention understanding. Your program choice strongly affects opportunities, mentorship, and future M.Phil competitiveness.',
      },
      {
        year_range: 'Year 6–7 (M.Phil — RCI)',
        title: 'The Major Gate',
        content:
          'RCI M.Phil is the clinical practice gate. Seats are limited. The strongest profiles combine academics + exposure + recommendations + clarity of intent.',
      },
      {
        year_range: 'Year 8–10 (Early Career)',
        title: 'Institutional Practice',
        content:
          'Hospitals/clinics/NGOs provide structured learning and supervision. Early pay is modest, but experience grows quickly with good supervision.',
      },
      {
        year_range: 'Year 10–12+',
        title: 'Established Clinician',
        content:
          'Private practice, specialization, supervision/training roles. Financial stability improves as referrals and reputation build.',
      },
    ],
    decision_phase: {
      title: 'Decision Support: Choose Primary + Backup',
      what_to_decide_now: [
        'Primary: Clinical track (yes/no) based on exposure and emotional sustainability.',
        'Backup: Counseling / I-O / applied research route that you can execute if M.Phil doesn’t happen.',
        'Admissions strategy: programs + timelines + realistic targets.',
      ],
      decision_questions: [
        'Do I feel energized (not only drained) after helping exposure?',
        'Can I tolerate a long timeline without losing motivation?',
        'Am I okay with competitive gates and uncertainty?',
        'What is my backup path and what steps prove it’s real?',
      ],
      signals_you_are_ready: [
        'You have consistent exposure (weekly) and can describe learnings.',
        'You’ve spoken to clinicians and understand the RCI gate realistically.',
        'You can articulate why clinical (not just “I want to help”).',
      ],
      signals_you_should_delay: [
        'No exposure yet, only interest from media or theory.',
        'You feel chronically emotionally overwhelmed after exposure.',
        'You resist planning for backup and finances.',
      ],
    },
    portfolio_phase: {
      title: 'Portfolio & Exposure: What You Build This Year',
      portfolio_building: [
        'Reflective log: 12 entries documenting exposure learnings.',
        'SOP draft: story + evidence + ethical understanding + realistic plan.',
        'Faculty references: at least 2 people who know your work.',
      ],
      exposure_targets: [
        '100+ hours documented exposure (helpline/NGO/hospital observation).',
        'At least one supervised setting (not only peer discussions).',
      ],
      outputs_to_create: [
        '1 case-concept note per month (based on learning, not client details).',
        'A reading map: 20 resources across psychopathology + therapy basics.',
      ],
      credibility_builders: [
        'Ethics training / workshop certificate.',
        'Consistent volunteering with reference letter potential.',
      ],
    },
    transition_phase: {
      title: 'Admissions & Transition Plan',
      entrance_prep: [
        'Shortlist M.A programs and map entrance dates.',
        'Weekly revision schedule (abnormal, tests, methods).',
        'Mock tests + note-based revision loop.',
      ],
      applications: [
        'Prepare SOP + CV + references early.',
        'Apply with a tiered strategy (dream / realistic / safety).',
      ],
      timeline_expectations:
        'Year 3 → M.A admissions. M.Phil is the next major gate. Build both clinical and backup readiness in parallel.',
      fallback_moves: [
        'If M.A/clinical route stalls: counseling M.A with strong practicum.',
        'If emotional load feels too high: I/O or applied research roles.',
      ],
    },
    pivot_points: {
      title: 'Pivot Points (Year 3)',
      common_pivots: [
        'Exposure reveals clinical work is too intense → counseling/education path.',
        'Admissions outcome not ideal → pursue counseling M.A + build supervision hours.',
        'Research interest strengthens → mental health research assistantship track.',
      ],
      leverage_points: [
        'Assessment + listening skills transfer to counseling/coaching.',
        'Research methods skill supports evidence-based practice.',
      ],
    },
    common_concerns: [
      {
        question: 'What if I don’t get into an RCI pathway later?',
        answer:
          'That’s common. The best Year 3 plan includes a backup route you are actively building. Counseling, I/O, and applied research paths remain viable and meaningful.',
      },
      {
        question: 'Is it risky to choose clinical in Year 3?',
        answer:
          'It’s risky only if you choose it without evidence and without backup. A strong Year 3 plan uses exposure + admissions planning + backup readiness to manage risk.',
      },
    ],
    reality_check: {
      ideal_scenario: [
        'You build consistent exposure and strong applications.',
        'You enter a good M.A program and build a competitive profile.',
        'You eventually secure RCI M.Phil and practice clinically.',
      ],
      reality_check: [
        'RCI M.Phil is highly competitive; not everyone gets in.',
        'Clinical work has emotional load — burnout risk exists.',
        'Financial stability comes later than many other paths.',
      ],
      timeline_expectations:
        'Clinical is a long-run path (8–12 years). Year 3 success is executing a realistic plan and keeping a viable backup ready.',
    },
    success_redefined: {
      title: 'Year 3 Success Means…',
      definition: [
        'A real admissions calendar and shortlist.',
        'Documented exposure and clear learnings.',
        'A primary + backup plan you are actively building.',
        'SOP + references aligned with your evidence.',
      ],
      timeline:
        'By graduation, you should be “application-ready” and “backup-ready”, not “perfectly certain”.',
    },
    parent_conversation: {
      title: 'Parent Conversation (Year 3)',
      key_points: [
        'We are choosing a primary clinical direction with a realistic backup plan.',
        'We have a time-bound plan for 3/6/12 months (exposure + entrances).',
        'We understand the RCI gate and are not betting everything on one outcome.',
      ],
    },
  },

  io_psychology: {
    category_id: 'io_psychology',
    title: 'I/O Psychology — Year 3 Decision & Transition',
    slides: [
      {
        year_range: 'Year 3 (Now)',
        title: 'Portfolio → Internship → Admissions',
        content:
          'Year 3 is execution time: internships, analytics projects, and a clear decision between M.A I/O and MBA-HR (or equivalent). Your proof is in projects and experience.',
      },
      {
        year_range: 'Year 4–5',
        title: 'M.A I/O or MBA-HR',
        content:
          'Choose based on target roles: MA for assessment/OD depth; MBA for broader HR leadership. The best choice is the one you can execute with strong evidence and fit.',
      },
      {
        year_range: 'Year 5–6',
        title: 'Entry Roles',
        content:
          'Talent acquisition, assessment, people analytics, L&D, OD consulting. Early growth is fast when you can ship work and communicate to stakeholders.',
      },
      {
        year_range: 'Year 7–9',
        title: 'Specialize',
        content:
          'Choose a niche: analytics, OD, talent, compensation, training. Your portfolio evolves into business impact stories.',
      },
      {
        year_range: 'Year 9–12+',
        title: 'Leadership / Consulting',
        content:
          'Leadership roles or independent consulting. Strong communication and trust-building become your core differentiators.',
      },
    ],
    decision_phase: {
      title: 'Decision Support: MA vs MBA + Role Direction',
      what_to_decide_now: [
        'Primary role direction: analytics / OD / talent / L&D.',
        'Degree route: M.A I/O vs MBA-HR (based on target roles + feasibility).',
        'Proof plan: internship + 2 projects + references.',
      ],
      decision_questions: [
        'Do I enjoy solving workplace problems and stakeholder dynamics?',
        'Am I comfortable with data and presenting insights?',
        'Which route is feasible for me this cycle (entrances, cost, timeline)?',
      ],
      signals_you_are_ready: [
        'You have at least one internship or clear pipeline.',
        'You can show 1–2 portfolio artifacts.',
        'You can explain your target roles clearly.',
      ],
      signals_you_should_delay: [
        'No internship attempts yet.',
        'You avoid data and analysis consistently.',
        'You want “MBA” without role clarity.',
      ],
    },
    portfolio_phase: {
      title: 'Portfolio & Evidence',
      portfolio_building: [
        '2 projects: survey analysis + dashboard/report.',
        'Resume with impact bullets from internships/projects.',
        'LinkedIn profile + networking notes.',
      ],
      exposure_targets: [
        '1 internship (HR / L&D / recruiting / analytics).',
        '3 informational calls with professionals.',
      ],
      outputs_to_create: [
        'One slide-deck case study: problem → approach → findings → recommendation.',
        'A basic psychometrics note: reliability/validity/bias examples.',
      ],
      credibility_builders: [
        'Certificate in Excel/SPSS or people analytics basics.',
        'Reference from internship mentor.',
      ],
    },
    transition_phase: {
      title: 'Admissions & Transition Plan',
      entrance_prep: [
        'If MBA: CAT/XAT plan + mocks schedule.',
        'If MA: shortlist programs and prep for interviews/tests.',
      ],
      applications: [
        'Apply with tier strategy; keep MA/MBA backups.',
        'Prepare a coherent narrative: why I/O + evidence.',
      ],
      timeline_expectations:
        'Year 3 builds portfolio + admissions readiness. Postgrad or job entry depends on route, but evidence building is non-negotiable.',
      fallback_moves: [
        'If MBA doesn’t happen: MA I/O + strong internship pipeline.',
        'If MA admissions are weak: entry roles + certifications + reapply.',
      ],
    },
    pivot_points: {
      title: 'Pivot Points (Year 3)',
      common_pivots: [
        'Internship reveals you love training → L&D specialization.',
        'You prefer research → people analytics / UX research track.',
        'Corporate culture mismatch → counseling/education roles.',
      ],
      leverage_points: [
        'Data + communication skills transfer widely.',
        'Psychological insight differentiates you in HR roles.',
      ],
    },
    common_concerns: [
      {
        question: 'Do I need an MBA to succeed?',
        answer:
          'Not always. Many I/O roles value MA depth and strong internships. MBA helps for broader leadership paths. Choose based on roles and feasibility, not prestige alone.',
      },
    ],
    reality_check: {
      ideal_scenario: [
        'You build a strong portfolio and internship experience.',
        'You enter a good MA/MBA program or land an entry role.',
        'You specialize into high-impact roles.',
      ],
      reality_check: [
        'Corporate work can be political and performance-driven.',
        'Without evidence, psychology students struggle vs business grads.',
        'Your niche choice matters more than the degree label over time.',
      ],
      timeline_expectations:
        'I/O has faster entry than clinical. Year 3 success is proof-building + a feasible route decision.',
    },
    success_redefined: {
      title: 'Year 3 Success Means…',
      definition: [
        'One internship secured or in progress.',
        'Two portfolio artifacts you can show.',
        'Clear MA vs MBA decision with backup route.',
        'Strong stakeholder communication practice.',
      ],
      timeline: 'By graduation, you should be “job-ready” or “postgrad-ready” with proof.',
    },
    parent_conversation: {
      title: 'Parent Conversation (Year 3)',
      key_points: [
        'This path has faster career entry and measurable ROI.',
        'We are building internships + portfolio evidence now.',
        'We have a route decision (MA/MBA) with backups based on feasibility.',
      ],
    },
  },

  counseling_psychology: {
    category_id: 'counseling_psychology',
    title: 'Counseling Psychology — Year 3 Decision & Transition',
    slides: [
      {
        year_range: 'Year 3 (Now)',
        title: 'Supervised Practice + Niche Choice',
        content:
          'Year 3 is where counseling becomes real: supervised practice exposure, ethics awareness, and niche choice (school/career/youth/wellbeing). Your evidence is reflective practice + credible supervision.',
      },
      {
        year_range: 'Year 4–5 (M.A)',
        title: 'Practicum-Heavy Training',
        content:
          'Quality programs provide supervised hours and skill training. Your network and references start forming through practicum.',
      },
      {
        year_range: 'Year 5–6',
        title: 'Institutional Roles',
        content:
          'Schools, colleges, career centers, NGOs. Early stability often comes through institutions; private work grows later.',
      },
      {
        year_range: 'Year 6–8',
        title: 'Specialize & Build Reputation',
        content:
          'Specialize via certifications and consistent work. Referrals and trust become central.',
      },
      {
        year_range: 'Year 8–12+',
        title: 'Established Practice / Leadership',
        content:
          'Independent practice, training roles, supervision, program leadership.',
      },
    ],
    decision_phase: {
      title: 'Decision Support: Niche + Program Quality',
      what_to_decide_now: [
        'Choose your niche: school / career / youth / wellbeing.',
        'Target practicum-strong programs.',
        'Define your ethical boundaries (what you will not do unsupervised).',
      ],
      decision_questions: [
        'Do I enjoy guidance conversations consistently?',
        'Can I build credibility patiently over time?',
        'Which niche matches my temperament and opportunities?',
      ],
      signals_you_are_ready: [
        'You have some supervised/structured helping exposure.',
        'You can reflect on learnings and boundaries.',
        'You can name your niche and why.',
      ],
      signals_you_should_delay: [
        'Only informal advice-giving, no supervised practice.',
        'You avoid boundaries or feel responsible for outcomes.',
        'You haven’t explored settings (school/career/NGO).',
      ],
    },
    portfolio_phase: {
      title: 'Portfolio & Credibility',
      portfolio_building: [
        'Reflection log: 12 entries on helping conversations (no identifying details).',
        'Certificates: 2 niche-relevant workshops.',
        'SOP: niche + evidence + ethics + program fit.',
      ],
      exposure_targets: [
        'Structured helping exposure (peer support / mentoring / NGO) weekly.',
        'Observation/shadowing in one institutional setting.',
      ],
      outputs_to_create: [
        'A simple resource pack you created for your niche (study skills/career planning).',
        'One case reflection per month (skills used, boundary decisions).',
      ],
      credibility_builders: [
        'Supervisor/mentor reference.',
        'Ethics workshop completion.',
      ],
    },
    transition_phase: {
      title: 'Admissions & Transition Plan',
      entrance_prep: [
        'Shortlist M.A counseling programs and requirements.',
        'Interview prep: demonstrate boundaries + practical learnings.',
      ],
      applications: [
        'Apply to practicum-strong programs; include backups.',
        'Prepare CV with evidence, not generic claims.',
      ],
      timeline_expectations:
        'Year 3 → M.A admissions. Early stability often comes via institutions; private practice is a later step.',
      fallback_moves: [
        'Career counseling certifications + institutional roles.',
        'L&D / mentoring roles in education sector.',
      ],
    },
    pivot_points: {
      title: 'Pivot Points (Year 3)',
      common_pivots: [
        'You want more clinical depth → clinical track with caution.',
        'You prefer structured systems → school counseling/education roles.',
        'You want faster ROI → I/O or coaching roles.',
      ],
      leverage_points: [
        'Counseling skills transfer to coaching, training, mentoring.',
        'Ethics/boundaries skill becomes a differentiator.',
      ],
    },
    common_concerns: [
      {
        question: 'How do I build credibility without a license yet?',
        answer:
          'Through supervised exposure, reflection logs, and practicum-heavy programs. Avoid claiming “therapy”; focus on structured helping roles and ethical practice.',
      },
    ],
    reality_check: {
      ideal_scenario: [
        'You get into a practicum-strong program and build supervised hours.',
        'You enter an institutional role and build reputation.',
        'You grow into niche specialization.',
      ],
      reality_check: [
        'Early pay may be lower; credibility takes time.',
        'Market is fragmented; referrals and niche matter.',
        'Without supervision, risk of ethical mistakes increases.',
      ],
      timeline_expectations:
        'Counseling can stabilize earlier than clinical, but credibility must be built through supervision and consistent work.',
    },
    success_redefined: {
      title: 'Year 3 Success Means…',
      definition: [
        'Weekly structured helping exposure.',
        'A niche choice with evidence.',
        'Program shortlist + applications ready.',
        'Ethics-first portfolio (reflections + supervision).',
      ],
      timeline: 'By graduation, you should have “credible evidence” and an executable program plan.',
    },
    parent_conversation: {
      title: 'Parent Conversation (Year 3)',
      key_points: [
        'We are choosing a niche and building supervised exposure.',
        'We will target practicum-strong programs for credibility.',
        'We have an institutional-first plan for stability, with private work later.',
      ],
    },
  },

  research_academia: {
    category_id: 'research_academia',
    title: 'Research & Academia — Year 3 Decision & Transition',
    slides: [
      {
        year_range: 'Year 3 (Now)',
        title: 'Output Year: Mentorship + Evidence',
        content:
          'Year 3 is where you turn curiosity into output: RA work, a small study, and an application narrative. Academia rewards consistent output and mentorship more than vague interest.',
      },
      {
        year_range: 'Year 4–5 (M.A)',
        title: 'Thesis + Publications Begin',
        content:
          'Research-focused M.A trains methods and thesis work. You start building publication discipline and conference presence.',
      },
      {
        year_range: 'Year 6–10 (PhD)',
        title: 'Doctoral Pipeline',
        content:
          'PhD years are training for independent research: writing, publishing, teaching, and resilience.',
      },
      {
        year_range: 'Year 10–12',
        title: 'NET / Teaching Track',
        content:
          'Teaching eligibility and early academic roles depend on qualifications and output. Networking and mentorship influence outcomes.',
      },
      {
        year_range: 'Year 12+',
        title: 'Academic / Research Career',
        content:
          'Academia, think tanks, or industry research. Your skill set transfers widely when you can show rigorous work.',
      },
    ],
    decision_phase: {
      title: 'Decision Support: Research Area + Route',
      what_to_decide_now: [
        'Choose 1–2 research areas (not 10).',
        'Secure mentorship (RA role) and commit weekly hours.',
        'Shortlist research-oriented M.A programs and requirements.',
      ],
      decision_questions: [
        'Do I enjoy reading papers and tolerating uncertainty?',
        'Can I persist with slow feedback loops?',
        'Do I want academia, industry research, or both as options?',
      ],
      signals_you_are_ready: [
        'You have RA exposure or a research mentor.',
        'You can describe a research question you’d like to explore.',
        'You are building methods/statistics comfort.',
      ],
      signals_you_should_delay: [
        'No research exposure at all.',
        'You hate reading papers and avoid methods work.',
        'You want the title “PhD” without liking research.',
      ],
    },
    portfolio_phase: {
      title: 'Portfolio: Output & Credibility',
      portfolio_building: [
        'RA contribution logged (tasks + learnings).',
        'One mini-study proposal + ethics considerations.',
        'Paper summaries: 12 summaries in your chosen area.',
      ],
      exposure_targets: [
        'Weekly RA hours (4–6 hrs/week).',
        'One conference/seminar participation.',
      ],
      outputs_to_create: [
        'Poster submission or research report draft.',
        'A Git/Drive folder with datasets/notes (organized).',
      ],
      credibility_builders: [
        'Strong reference from research mentor.',
        'Methods/statistics course completion proof.',
      ],
    },
    transition_phase: {
      title: 'Admissions & Transition Plan',
      entrance_prep: [
        'Shortlist research M.A programs and application requirements.',
        'Build SOP around research questions + evidence.',
      ],
      applications: [
        'Apply to a tiered set of programs; include backups.',
        'Prepare for interviews: defend your research interests.',
      ],
      timeline_expectations:
        'Year 3 → research M.A. PhD/NET awareness starts, but Year 3 success is output + mentorship + feasibility planning.',
      fallback_moves: [
        'Industry research / UX research / analytics roles.',
        'Think tanks and applied research organizations.',
      ],
    },
    pivot_points: {
      title: 'Pivot Points (Year 3)',
      common_pivots: [
        'You enjoy applied work more → industry research or I/O analytics.',
        'You want more people work → counseling/education roles.',
        'You want faster ROI → corporate roles while keeping research skills.',
      ],
      leverage_points: [
        'Research + analysis skills transfer to many roles.',
        'Writing and critical thinking become career capital.',
      ],
    },
    common_concerns: [
      {
        question: 'What if I don’t get into a good research M.A program?',
        answer:
          'Build output and mentorship first. You can take RA roles, publish small outputs, and reapply. Industry research roles can also build credibility.',
      },
    ],
    reality_check: {
      ideal_scenario: [
        'You secure mentorship and create visible output.',
        'You enter a research-focused M.A and build thesis/publication habits.',
        'You keep both academia and industry research open.',
      ],
      reality_check: [
        'Academic jobs are competitive; output consistency matters.',
        'Publishing is slow; rejection is normal.',
        'Financial stability may come later; plan accordingly.',
      ],
      timeline_expectations:
        'Research is a long-run path. Year 3 success is output + mentorship + a feasible admissions plan with an industry backup.',
    },
    success_redefined: {
      title: 'Year 3 Success Means…',
      definition: [
        'You have a research mentor and consistent weekly work.',
        'You produce one visible output (poster/report).',
        'Your SOP and shortlist are research-coherent.',
        'You keep an industry research backup ready.',
      ],
      timeline: 'By graduation, you should be “output-ready”, not just “interested”.',
    },
    parent_conversation: {
      title: 'Parent Conversation (Year 3)',
      key_points: [
        'This path is long; we are focusing on output + mentorship now.',
        'We have a research M.A plan plus an industry research backup.',
        'We will review progress every 6 months based on evidence produced.',
      ],
    },
  },
};

export type { BAPsychY3CategoryId };



