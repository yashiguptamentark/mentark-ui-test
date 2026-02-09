/**
 * BA POLITICAL SCIENCE YEAR 1 - SIMULATION CONTENT
 *
 * Enhanced simulation paths for 5 political science directions.
 */

import { BAPolSciY1CategoryId, BAPolSciY1Simulation } from './types';

export const BA_POLSCI_Y1_SIMULATIONS: Record<BAPolSciY1CategoryId, BAPolSciY1Simulation> = {
  civil_services_upsc: {
    category_id: 'civil_services_upsc',
    title: 'Civil Services / UPSC Foundation Path',
    slides: [
      {
        year_range: 'Year 1 (Now)',
        title: 'Foundation Without Pressure',
        content:
          'You build reading discipline, note-making, and concept clarity (polity basics, governance, IR headlines). The goal is not “full prep” — it’s learning how to learn.',
      },
      {
        year_range: 'Year 2 (BA)',
        title: 'Structured Exploration',
        content:
          'You test fit by doing a light foundation plan: weekly current affairs synthesis + 2–3 standard books over the semester, while improving writing output and revision habits.',
      },
      {
        year_range: 'Year 3 (BA)',
        title: 'Clarity + Decision Window',
        content:
          'If fit is strong, you plan a realistic prep timeline (including backup options). If fit is moderate, you keep UPSC as one option while strengthening policy/law/media alternatives.',
      },
      {
        year_range: 'Post-BA (1–2 years)',
        title: 'Prep Phase (If Chosen)',
        content:
          'UPSC requires consistency. Your biggest advantage is not “knowledge” — it’s a stable routine, revision system, and stress management plan.',
      },
      {
        year_range: 'Early Career (Backup/Parallel)',
        title: 'Parallel Path Strength',
        content:
          'Even if you pivot away, your skills (analysis, writing, institutions) transfer to policy, research, communications, and public affairs roles.',
      },
    ],
    orientation_phase: {
      title: 'What This Path Really Is',
      activities: [
        'Understand the UPSC timeline and attempt cycles (without panic)',
        'Build a weekly current affairs “explain → connect → conclude” habit',
        'Start with Polity basics + 1 concept notebook (ideologies, institutions)',
        'Talk to 1–2 seniors about their prep routine (not just results)',
      ],
      goals: [
        'Separate curiosity from commitment',
        'Build reading + revision consistency',
        'Learn what “answer writing” actually means',
      ],
      challenges: [
        'Social pressure to “start coaching early”',
        'Information overload from news + toppers content',
        'Over-commitment without stability',
      ],
    },
    exploration_phase: {
      title: 'Testing Fit (Safely)',
      activities: [
        'Try 1 mini-answer-writing session per week (200–250 words)',
        'Create a 1-page weekly brief: 3 issues + 3 concepts + 3 sources',
        'Study a standard book chapter-by-chapter (slow and deep)',
      ],
      goals: [
        'Verify if you enjoy the process (not just the idea)',
        'Build confidence through small wins',
      ],
      challenges: [
        'Comparing yourself to “full-time aspirants” too early',
        'Consistency drop after 2–3 weeks',
      ],
    },
    foundation_building_phase: {
      title: 'Core Skill Stack',
      activities: [
        'Daily reading block (30–45 mins) + weekly revision',
        'Build concept maps (institution → process → impact)',
        'Start basic writing discipline (structure + clarity)',
      ],
      goals: [
        'Endurance + revision habit',
        'Theory-to-current-affairs translation',
      ],
      challenges: [
        'Burnout risk if you add too many sources',
        'Writing anxiety: “my answers are bad”',
      ],
    },
    transition_to_year2: {
      title: 'Year 2 Setup',
      activities: [
        'Choose a light foundation plan (not full coaching)',
        'Pick 1–2 backup tracks to explore in parallel (policy, comms, law)',
        'Set a 10-week review plan with measurable habits',
      ],
      goals: [
        'Clarity without pressure',
        'Maintain optionality',
      ],
      challenges: [
        'Family expectations',
        'All-or-nothing thinking',
      ],
    },
    pivot_points: [
      'When you realize UPSC is a “system + routine” game, not a “knowledge” game',
      'When current affairs moves from consuming → synthesizing',
      'When you pick a backup track early (reduces anxiety dramatically)',
    ],
    reality_check: [
      'UPSC is high variance; your Plan B is part of being serious, not being weak.',
      'Year 1 should not look like full-time prep. Your advantage is building the base sustainably.',
    ],
    common_concerns: [
      { q: 'Should I start coaching in Year 1?', a: 'Not necessary. Build reading + writing habits first; coaching is useful only when your base is stable.' },
      { q: 'What if I fail?', a: 'Plan a parallel track (policy/research/comms). The skills overlap strongly.' },
    ],
    success_redefined: [
      'Consistency > intensity',
      'Clarity about fit > early commitment',
      'Having a Plan B is a sign of maturity',
    ],
    parent_conversation: [
      'I’m building foundational skills first, not committing to an exam right now.',
      'We’ll review my habits and interest in 8–10 weeks before deciding anything bigger.',
    ],
  },

  policy_governance: {
    category_id: 'policy_governance',
    title: 'Policy & Governance Path',
    slides: [
      {
        year_range: 'Year 1 (Now)',
        title: 'Learn Institutions + Issues',
        content:
          'You build institutional literacy (how decisions happen) and start thinking in “policy questions”: tradeoffs, stakeholders, feasibility.',
      },
      {
        year_range: 'Year 2 (BA)',
        title: 'Writing Samples + Exposure',
        content:
          'You build policy writing samples (briefs, issue trees) and try small internships/volunteering with NGOs, research cells, student policy groups.',
      },
      {
        year_range: 'Year 3 (BA)',
        title: 'Positioning',
        content:
          'You target internships, build a portfolio, and decide whether to pursue MA/MPP, policy fellowships, or entry roles in research/program teams.',
      },
      {
        year_range: 'Post-BA',
        title: 'Specialization & Network',
        content:
          'Policy careers grow with depth and networks. Your writing portfolio + exposure matters more than generic certificates.',
      },
      {
        year_range: 'Early Career',
        title: 'Impact Through Craft',
        content:
          'You learn to translate complexity into decisions: research → narrative → implementation. Growth comes from owning a domain (health, education, climate).',
      },
    ],
    orientation_phase: {
      title: 'Understand Policy Work',
      activities: [
        'Read 2 policy briefs and map: problem → options → recommendation',
        'Choose 1 issue domain (education/health/climate) for 6 weeks',
        'Follow 1 institution deeply (Parliament, Supreme Court, UN body)',
      ],
      goals: ['Shift from opinions → structured reasoning', 'Build institutional literacy'],
      challenges: ['Too much news, too little synthesis', 'Confusing activism with policy craft'],
    },
    exploration_phase: {
      title: 'Test Fit',
      activities: [
        'Write 1-page weekly policy memo (simple, sourced)',
        'Join a campus society that produces outputs (debate/policy newsletter)',
        'Try one short NGO exposure or volunteering stint',
      ],
      goals: ['See if you enjoy structured writing + stakeholders thinking'],
      challenges: ['Perfectionism blocks output', 'Difficulty finding “real” roles in Year 1'],
    },
    foundation_building_phase: {
      title: 'Build Your Portfolio Base',
      activities: [
        'Learn basic research hygiene: sources, citations, note systems',
        'Build one “issue map” per month (actors, constraints, solutions)',
        'Improve writing clarity (structure > vocabulary)',
      ],
      goals: ['Portfolio-ready writing discipline', 'Confidence in analysis'],
      challenges: ['Over-collecting sources', 'Losing momentum without deadlines'],
    },
    transition_to_year2: {
      title: 'Year 2 Setup',
      activities: [
        'Pick 1–2 domains to explore deeper',
        'Build a simple portfolio folder (docs + briefs)',
        'Plan 1 internship attempt (even unpaid/short)',
      ],
      goals: ['Make policy interest concrete', 'Start exposure early'],
      challenges: ['Not seeing immediate outcomes', 'Comparing to “policy school” students'],
    },
    pivot_points: [
      'When you start writing memos instead of collecting PDFs',
      'When you stop arguing “what should happen” and start analyzing “what can happen”',
    ],
    reality_check: [
      'Policy is writing + research + stakeholder complexity. It’s not just being socially aware.',
      'Early roles are often research/program support; growth is strong if you build craft.',
    ],
    common_concerns: [
      { q: 'Do I need an MPP?', a: 'Not in Year 1. Build writing samples + exposure first; later decide based on your target roles.' },
      { q: 'I don’t have internships yet.', a: 'Start with outputs: briefs, newsletters, issue maps. Those unlock internships.' },
    ],
    success_redefined: ['Outputs > certificates', 'Depth > breadth', 'Portfolio > opinions'],
    parent_conversation: [
      'I’m building a writing portfolio and testing policy work through small experiences.',
      'We will decide on masters later — Year 1 is for building proof of interest.',
    ],
  },

  law_public_affairs: {
    category_id: 'law_public_affairs',
    title: 'Law & Public Affairs Path',
    slides: [
      {
        year_range: 'Year 1 (Now)',
        title: 'Argument Thinking',
        content:
          'You learn to read carefully, structure arguments, and enjoy counter-arguments. The key is liking the process (reading + reasoning).',
      },
      {
        year_range: 'Year 2 (BA)',
        title: 'Clarity via Practice',
        content:
          'You test fit with mock debates, legal reading, and structured writing. If serious, you plan CLAT/other routes or law conversion pathways.',
      },
      {
        year_range: 'Year 3 (BA)',
        title: 'Decision + Entry',
        content:
          'You decide whether law is primary. You build writing samples, internships (legal aid, policy/law NGOs), and exam plans if needed.',
      },
      {
        year_range: 'Post-BA',
        title: 'Law School / Public Affairs',
        content:
          'Law demands stamina + clarity. Public affairs roles value policy + legal thinking and communication.',
      },
      {
        year_range: 'Early Career',
        title: 'Specialize',
        content:
          'You become valuable by specializing (constitutional, policy, corporate public affairs, regulatory).',
      },
    ],
    orientation_phase: {
      title: 'Understand the Work',
      activities: [
        'Read 2–3 landmark case summaries (structure of arguments)',
        'Try 1 weekly debate/discussion (with sourcing)',
        'Write short “issue → argument → counter → conclusion” notes',
      ],
      goals: ['See if you enjoy argument discipline', 'Build reading stamina'],
      challenges: ['Law as “default” choice', 'Thinking law is only courtroom drama'],
    },
    exploration_phase: {
      title: 'Test Fit',
      activities: [
        'Join debate/MUN as output practice (not prestige)',
        'Volunteer in legal aid / civic groups if available',
        'Try one mock legal reasoning set monthly',
      ],
      goals: ['Clarity on fit', 'Reduce fantasy, increase reality'],
      challenges: ['Access to real legal work in Year 1', 'Overconfidence without reading habit'],
    },
    foundation_building_phase: {
      title: 'Core Skills',
      activities: [
        'Reading blocks (45 mins) + summary writing',
        'Argument structure practice',
        'Source discipline (avoid misinformation)',
      ],
      goals: ['Stamina + reasoning confidence'],
      challenges: ['Burnout from heavy reading without routine'],
    },
    transition_to_year2: {
      title: 'Year 2 Setup',
      activities: [
        'Decide “test path” (law exam exploration or public affairs exposure)',
        'Build 3 writing samples over the semester',
      ],
      goals: ['Optionality + clarity'],
      challenges: ['Social pressure to decide early'],
    },
    pivot_points: ['When you enjoy the reading discipline more than the “idea of law”'],
    reality_check: ['Law rewards stamina and clarity; interest without habit becomes frustration.'],
    common_concerns: [
      { q: 'Is law a good option from BA?', a: 'Yes, if you build reading + reasoning stamina and validate motivation early.' },
    ],
    success_redefined: ['Liking the process > liking the title', 'Discipline > intensity'],
    parent_conversation: [
      'I’m testing law through reading and argument practice before making expensive commitments.',
    ],
  },

  political_communication: {
    category_id: 'political_communication',
    title: 'Political Communication Path',
    slides: [
      {
        year_range: 'Year 1 (Now)',
        title: 'Build Output',
        content:
          'You start producing explainers, briefs, or short scripts. The skill is translating complexity into clarity — not just having opinions.',
      },
      {
        year_range: 'Year 2 (BA)',
        title: 'Portfolio + Feedback',
        content:
          'You build a portfolio (10–15 pieces), learn basic fact-checking, and try internships with media, campaigns, research/advocacy orgs.',
      },
      {
        year_range: 'Year 3 (BA)',
        title: 'Role Fit',
        content:
          'You choose your angle: policy comms, political journalism, campaign strategy, public affairs communication.',
      },
      {
        year_range: 'Post-BA',
        title: 'Professionalization',
        content:
          'You refine voice, accuracy, and speed. Your edge becomes: trust + clarity.',
      },
      {
        year_range: 'Early Career',
        title: 'Credibility + Specialization',
        content:
          'You grow by specializing in an issue area and becoming a reliable communicator (not a hot-take machine).',
      },
    ],
    orientation_phase: {
      title: 'Understand the Craft',
      activities: [
        'Write 1 explainer per week (500–700 words)',
        'Practice sourcing (3 credible sources per piece)',
        'Study 2 good explainers and reverse-engineer structure',
      ],
      goals: ['Output habit', 'Accuracy under speed'],
      challenges: ['Hot-take temptation', 'Copying without understanding'],
    },
    exploration_phase: {
      title: 'Test Fit',
      activities: [
        'Publish small pieces consistently (blog/newsletter)',
        'Try short-form scripts + long-form explainers',
        'Get feedback from a mentor/senior/editor',
      ],
      goals: ['See if you enjoy the feedback loop', 'Build confidence'],
      challenges: ['Fear of publishing', 'Over-fixating on likes'],
    },
    foundation_building_phase: {
      title: 'Skill Stack',
      activities: [
        'Learning clarity: structure, headlines, summaries',
        'Fact-checking discipline',
        'Concept-to-event mapping practice',
      ],
      goals: ['Credibility + clarity'],
      challenges: ['Rushing without sources'],
    },
    transition_to_year2: {
      title: 'Year 2 Setup',
      activities: [
        'Pick 1–2 beats (policy/IR/elections) and go deep',
        'Build a portfolio folder and weekly publishing schedule',
      ],
      goals: ['Specialize gradually', 'Create evidence of skill'],
      challenges: ['Burnout from daily output without routine'],
    },
    pivot_points: ['When you shift from opinions → explainers'],
    reality_check: ['Political communication rewards trust. Accuracy is your career asset.'],
    common_concerns: [
      { q: 'Do I need a journalism degree?', a: 'Not necessarily. A portfolio + credibility can open doors. Degree helps if you want newsroom training.' },
    ],
    success_redefined: ['Credibility > virality', 'Consistency > bursts'],
    parent_conversation: [
      'I’m building a portfolio and getting feedback; that’s how we’ll know if it’s viable.',
    ],
  },

  research_academia: {
    category_id: 'research_academia',
    title: 'Research & Academia Path',
    slides: [
      {
        year_range: 'Year 1 (Now)',
        title: 'Fall in Love with Depth',
        content:
          'You test whether you like theory and long reading. You start small: reading notes, short essays, and concept maps.',
      },
      {
        year_range: 'Year 2 (BA)',
        title: 'Research Exposure',
        content:
          'You try assistantships, student research projects, and learn basic methods (qualitative + referencing discipline).',
      },
      {
        year_range: 'Year 3 (BA)',
        title: 'Portfolio + Masters Direction',
        content:
          'You produce a writing sample (research paper / thesis-like project) and decide MA direction. Mentorship becomes critical.',
      },
      {
        year_range: 'Post-BA',
        title: 'MA / MPhil / PhD Exploration',
        content:
          'You deepen theory + methods. Growth comes from specializing and producing strong writing.',
      },
      {
        year_range: 'Early Career',
        title: 'Research Roles / Academia',
        content:
          'You take roles as RA, policy researcher, or move into academia depending on your track and opportunities.',
      },
    ],
    orientation_phase: {
      title: 'Understand Research Reality',
      activities: [
        'Read 2 journal articles (slowly) and summarize in your own words',
        'Learn basic referencing + note system',
        'Talk to 1 faculty member about research opportunities',
      ],
      goals: ['See if you like slow depth', 'Build writing discipline'],
      challenges: ['Feeling “not smart enough”', 'Overwhelm from dense writing'],
    },
    exploration_phase: {
      title: 'Test Fit',
      activities: [
        'Write 1 short concept essay monthly (800–1200 words)',
        'Try a small research mini-project (interview/analysis)',
      ],
      goals: ['Build confidence through output'],
      challenges: ['Perfectionism', 'Isolation'],
    },
    foundation_building_phase: {
      title: 'Core Skill Stack',
      activities: [
        'Long reading endurance (incremental)',
        'Concept integration practice',
        'Research hygiene: sources, notes, claims vs evidence',
      ],
      goals: ['Stable reading + writing system'],
      challenges: ['Inconsistent routine'],
    },
    transition_to_year2: {
      title: 'Year 2 Setup',
      activities: [
        'Ask for RA opportunities',
        'Pick 1 theme and build a reading list',
      ],
      goals: ['Mentorship + exposure'],
      challenges: ['Access to projects'],
    },
    pivot_points: ['When you enjoy “slow reading + writing” rather than chasing quick results'],
    reality_check: ['Research is slow and sometimes lonely; mentorship and routine are everything.'],
    common_concerns: [
      { q: 'Is academia stable?', a: 'It can be uncertain. Build transferable research skills that also work in policy/think tanks.' },
    ],
    success_redefined: ['Depth > speed', 'Output > identity'],
    parent_conversation: [
      'I’m testing research fit through small projects and writing, not committing to a PhD now.',
    ],
  },
};



