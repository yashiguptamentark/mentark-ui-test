/**
 * BA SOCIOLOGY YEAR 2 - SIMULATION CONTENT
 * 
 * Year 2 context: Clarity development and foundation building.
 * Students are moving from exploration to focused preparation.
 */

import { BASocY2CategoryId, BASocY2Simulation } from './types';

// ============================================================================
// MSW TRACK
// ============================================================================

const MSW_TRACK_SIMULATION: BASocY2Simulation = {
  category_id: 'msw_track',
  title: 'MSW Track — Social Work Specialization',
  
  slides: [
    {
      year_range: 'Year 2 (Now)',
      title: 'Building Foundation for MSW',
      content: 'This year is about deepening your commitment through real fieldwork. Move from casual volunteering to structured engagement with NGOs. Research MSW programs, understand different specializations, and build skills that MSW applications value.',
    },
    {
      year_range: 'Year 3',
      title: 'MSW Application Year',
      content: 'Final year is MSW entrance preparation. TISS entrance (TISSNET + interview), DU entrance, and other programs have specific patterns. Your fieldwork experience and clarity about specialization will be tested in interviews.',
    },
    {
      year_range: 'Year 4-5 (MSW)',
      title: 'Professional Training',
      content: 'MSW programs are intense — classroom learning, concurrent fieldwork, and block placements. You\'ll specialize in community development, HR/personnel management, health, or family/child welfare. Internships often lead to job offers.',
    },
    {
      year_range: 'Year 5-8',
      title: 'Early Career',
      content: 'Entry-level positions in NGOs, government programs (ICDS, NRHM), or CSR departments. Salaries start at ₹25-40k/month. Growth depends on sector, organization, and specialization.',
    },
    {
      year_range: 'Year 8+',
      title: 'Career Growth',
      content: 'Senior positions in program management, policy, or international organizations. International NGOs and UN agencies pay better (₹12-30 LPA). Some move to academia or consultancy.',
    },
  ],
  
  foundation_building_phase: {
    title: 'Building MSW Foundation',
    activities: [
      'Commit to one NGO for sustained engagement (not multiple short stints)',
      'Document your fieldwork systematically (case studies, reflections)',
      'Research TISS, DU, JMI, and other MSW programs',
      'Understand different MSW specializations and their career paths',
      'Build relationships with professors who can write recommendations',
    ],
    goals: [
      'Complete 50+ hours of meaningful fieldwork',
      'Develop clear understanding of preferred specialization',
      'Understand MSW entrance patterns and requirements',
      'Build documentation and report writing skills',
    ],
    challenges: [
      'Finding NGOs that offer real learning, not just token tasks',
      'Balancing fieldwork with academic requirements',
      'Emotional toll of exposure to difficult social realities',
      'Family questioning "why not corporate"',
    ],
  },
  
  clarity_development_phase: {
    title: 'Developing MSW Clarity',
    activities: [
      'Identify which social issues genuinely move you',
      'Research what different MSW specializations involve day-to-day',
      'Talk to MSW students and working social workers',
      'Reflect on whether fieldwork energizes or drains you',
    ],
    goals: [
      'Clear about why MSW over other paths',
      'Identified preferred specialization area',
      'Understand realistic career and salary expectations',
      'Can articulate your motivation clearly (for interviews)',
    ],
    challenges: [
      'Separating romantic notions from ground reality',
      'Processing difficult experiences from fieldwork',
      'Dealing with comparisons to peers in "lucrative" paths',
    ],
  },
  
  skill_building_phase: {
    title: 'Building MSW-Ready Skills',
    activities: [
      'Develop community interaction and facilitation skills',
      'Learn documentation, report writing, and case study methods',
      'Build basic research and data collection skills',
      'Develop emotional regulation and self-care practices',
    ],
    goals: [
      'Ability to engage with communities respectfully',
      'Documentation skills for professional practice',
      'Self-care practices to prevent burnout',
    ],
    challenges: [
      'Unlearning savior complex',
      'Building genuine listening skills',
      'Managing emotional boundaries',
    ],
  },
  
  transition_to_year3: {
    title: 'Preparing for MSW Applications',
    activities: [
      'Finalize MSW program preferences',
      'Begin entrance exam preparation',
      'Prepare for interviews — articulate your journey',
      'Strengthen weak areas identified in Year 2',
    ],
    goals: [
      'Ready for MSW entrance exams',
      'Clear narrative for interviews',
      'Strong recommenders identified',
    ],
    challenges: [
      'TISSNET is competitive — preparation is crucial',
      'Interview preparation while managing final year academics',
      'Backup plan if MSW doesn\'t work out',
    ],
  },
  
  year2_focus_activities: [
    'Commit to sustained fieldwork with one organization',
    'Research MSW programs and their specializations',
    'Talk to at least 3 working social workers',
    'Document fieldwork experiences systematically',
    'Begin TISSNET preparation (vocabulary, GK, reasoning)',
  ],
  
  foundation_building: [
    'Build community engagement skills through fieldwork',
    'Develop documentation and report writing abilities',
    'Learn about development sector landscape in India',
    'Build relationships with potential recommenders',
  ],
  
  skill_development: [
    'Facilitation and group work skills',
    'Qualitative research methods basics',
    'Self-care and emotional regulation',
    'Professional communication',
  ],
  
  network_building: [
    'Connect with MSW students at target programs',
    'Build relationships with NGO supervisors',
    'Join social work forums and discussions',
    'Attend relevant conferences or webinars',
  ],
  
  parent_conversation: {
    title: 'Year 2 Conversation with Parents — MSW Track',
    key_points: [
      'Year 2 fieldwork is building real professional experience',
      'TISS MSW is highly competitive and respected',
      'MSW opens doors to government schemes, international NGOs, CSR',
      'Financial expectations: modest start, growth with experience',
      'This is a professional career choice, not charity work',
    ],
  },
  
  reality_check: {
    ideal_scenario: [
      'Get into TISS or DU, specialize in preferred area',
      'Strong placements into reputed organizations',
      'Meaningful work with visible impact',
      'Growth to senior positions over 10-15 years',
    ],
    reality_check: [
      'TISS acceptance rate is very low (~5%)',
      'Entry salaries are ₹25-40k/month',
      'Impact is often slow and invisible',
      'Job stability depends on funding cycles',
    ],
    timeline_expectations: 'MSW admission: 1.5 years. First job: 3.5 years. Senior roles: 10-15 years.',
  },
  
  pivot_points: {
    title: 'Pivot Options from MSW Track',
    common_pivots: [
      'HR in corporate (with MSW in Personnel Management)',
      'CSR roles in companies',
      'Policy research in think tanks',
      'Development consulting',
    ],
    leverage_points: [
      'If fieldwork feels draining, consider HR or policy research',
      'If corporate appeals, MSW in PM can be bridge',
      'If research interests grow, consider PhD path',
    ],
  },
  
  common_concerns: [
    {
      question: 'Is TISS the only good option for MSW?',
      answer: 'TISS is the gold standard, but DU, JMI, Christ, and several state universities have good programs. What matters more is your learning during MSW. Choose based on specialization and faculty, not just brand.',
    },
    {
      question: 'What if I don\'t get into any MSW program?',
      answer: 'Have backup plans: Apply to multiple programs. Consider M.A Sociology as alternative. Gap year for focused preparation is okay. Many professionals enter development sector without MSW.',
    },
    {
      question: 'How do I explain social work to family who want "good job"?',
      answer: 'Frame it professionally: MSW is a recognized professional degree. Show career paths of TISS alumni. Explain CSR and international NGO salaries. Acknowledge trade-offs honestly but show it\'s a deliberate choice.',
    },
  ],
  
  success_redefined: {
    title: 'Success in Social Work — Year 2 Perspective',
    definition: [
      'Growing clarity about your preferred social work area',
      'Meaningful fieldwork experience that teaches real skills',
      'Understanding of ground realities, not romantic notions',
      'Readiness for MSW entrance and interviews',
      'Self-care practices that sustain you in this work',
    ],
    timeline: 'MSW admission: 1.5 years. Career establishment: 5-7 years.',
  },
};

// ============================================================================
// MBA HR ROUTE
// ============================================================================

const MBA_HR_ROUTE_SIMULATION: BASocY2Simulation = {
  category_id: 'mba_hr_route',
  title: 'MBA HR Route — Corporate Transition',
  
  slides: [
    {
      year_range: 'Year 2 (Now)',
      title: 'CAT Preparation Begins',
      content: 'Year 2 is when serious CAT preparation should start. For humanities students, quantitative aptitude needs extra attention. Balance this with academics and start building leadership experiences for your MBA application.',
    },
    {
      year_range: 'Year 3',
      title: 'Intensive CAT Year',
      content: 'Final year is CAT-intensive. Aim for 90+ percentile for good B-schools. GD/PI preparation is crucial — your sociology background is actually an advantage here. Apply to multiple B-schools.',
    },
    {
      year_range: 'Year 4-5 (MBA)',
      title: 'MBA-HR Program',
      content: 'MBA programs are fast-paced. HR specialization covers organizational behavior, labor laws, HR analytics, talent management. Summer internship in Year 1 of MBA is crucial — often converts to job offer.',
    },
    {
      year_range: 'Year 5-8',
      title: 'Corporate HR Career',
      content: 'Entry as HR Executive, Talent Acquisition Specialist, or HR Analyst. Good B-school graduates start at ₹8-15 LPA. Specialize based on interest: recruitment, learning & development, HR analytics, or HRBP.',
    },
    {
      year_range: 'Year 8+',
      title: 'HR Leadership',
      content: 'Progress through HR Manager, HRBP, HR Head roles. Senior HR roles in large companies pay ₹30-60 LPA. CHRO roles in major companies can exceed ₹1 Cr. Sociology background helps in organizational development.',
    },
  ],
  
  foundation_building_phase: {
    title: 'Building MBA Foundation',
    activities: [
      'Start CAT preparation seriously — join coaching or structured self-study',
      'Focus heavily on quantitative aptitude (humanities weakness)',
      'Build verbal and reading comprehension speed',
      'Take leadership roles in college activities',
      'Start reading about business and corporate world',
    ],
    goals: [
      'Complete quantitative aptitude fundamentals',
      'Achieve baseline mock CAT score (150+)',
      'Build 2-3 significant leadership experiences',
      'Understand MBA-HR landscape and B-school options',
    ],
    challenges: [
      'Quantitative sections are genuinely hard for humanities students',
      'Balancing CAT prep with BA academics',
      'Finding leadership opportunities in college',
      'Peers questioning "why corporate"',
    ],
  },
  
  clarity_development_phase: {
    title: 'Developing MBA-HR Clarity',
    activities: [
      'Research what HR roles actually involve',
      'Talk to MBA-HR alumni about their experiences',
      'Understand different B-school cultures and placements',
      'Reflect on whether corporate culture appeals to you',
    ],
    goals: [
      'Clear about why MBA-HR over other paths',
      'Understand what HR work involves day-to-day',
      'Identified target B-schools based on realistic chances',
      'Can articulate connection between sociology and HR',
    ],
    challenges: [
      'Reconciling sociology values with corporate world',
      'Understanding if corporate culture fits your personality',
      'Dealing with identity questions about "selling out"',
    ],
  },
  
  skill_building_phase: {
    title: 'Building MBA-Ready Skills',
    activities: [
      'Master CAT quantitative and verbal sections',
      'Develop case study analysis skills',
      'Build presentation and communication abilities',
      'Learn basic Excel and data analysis',
    ],
    goals: [
      'CAT-ready quantitative skills',
      'Strong communication for GD/PI',
      'Basic business and analytical skills',
    ],
    challenges: [
      'Quantitative aptitude requires sustained practice',
      'Developing business thinking from humanities background',
      'Time management between prep and academics',
    ],
  },
  
  transition_to_year3: {
    title: 'Preparing for CAT Year',
    activities: [
      'Intensify CAT preparation routine',
      'Take regular mock CATs and analyze performance',
      'Research and finalize target B-school list',
      'Prepare for GD/PI with focus on sociology + HR connection',
    ],
    goals: [
      'On track for 90+ percentile in CAT',
      'Clear target B-school list (realistic + aspirational)',
      'GD/PI preparation started',
    ],
    challenges: [
      'CAT anxiety and performance pressure',
      'Final year academics alongside CAT prep',
      'Having backup plan if CAT doesn\'t go as expected',
    ],
  },
  
  year2_focus_activities: [
    'Join CAT coaching or start structured self-study',
    'Complete quantitative aptitude fundamentals',
    'Take leadership role in college activity/club',
    'Research MBA-HR programs and B-schools',
    'Talk to at least 2 MBA-HR professionals',
  ],
  
  foundation_building: [
    'Master CAT quantitative aptitude basics',
    'Build reading speed and comprehension',
    'Develop leadership experiences',
    'Learn basic business and corporate vocabulary',
  ],
  
  skill_development: [
    'Quantitative problem-solving',
    'Group discussion skills',
    'Presentation and articulation',
    'Basic data analysis',
  ],
  
  network_building: [
    'Connect with MBA alumni from target B-schools',
    'Join CAT preparation forums',
    'Build relationships with professors for recommendations',
    'Network with corporate professionals (LinkedIn)',
  ],
  
  parent_conversation: {
    title: 'Year 2 Conversation with Parents — MBA-HR Route',
    key_points: [
      'CAT preparation has started seriously this year',
      'MBA-HR is a strategic pivot, not abandoning sociology',
      'Sociology insight is valuable in understanding people and organizations',
      'Good B-school packages are ₹10-20 LPA',
      'Clear plan with defined timeline and milestones',
    ],
  },
  
  reality_check: {
    ideal_scenario: [
      'Crack CAT with 95+ percentile, join IIM or top B-school',
      'Get placed in MNC with ₹15-20 LPA package',
      'Fast-track to HRBP or HR Manager in 5 years',
      'Reach HR leadership by mid-career',
    ],
    reality_check: [
      'CAT 90+ percentile requires intense preparation',
      'Humanities students need extra effort for quant',
      'Tier-2 B-school placements are ₹8-12 LPA',
      'Corporate HR can be admin-heavy early on',
    ],
    timeline_expectations: 'CAT: 1 year. MBA: 2 years after BA. First corporate job: 4-5 years from now.',
  },
  
  pivot_points: {
    title: 'Pivot Options from MBA-HR Route',
    common_pivots: [
      'General MBA if HR doesn\'t appeal after more research',
      'MSW in Personnel Management (HR via social work)',
      'HR certification courses if MBA doesn\'t work out',
      'Content or research roles using sociology',
    ],
    leverage_points: [
      'If CAT feels impossible, consider MSW-PM or certifications',
      'If corporate culture feels wrong, rethink before committing',
      'MBA prep skills transfer to other competitive exams',
    ],
  },
  
  common_concerns: [
    {
      question: 'Can I really crack CAT without math background?',
      answer: 'Yes, but it needs dedicated effort. Start with basics, practice consistently, and don\'t avoid quant sections. Many humanities students crack CAT — it\'s about effort and method, not background.',
    },
    {
      question: 'Is this selling out on sociology values?',
      answer: 'Not necessarily. HR can be meaningful — shaping workplace culture, ensuring fairness, developing people. Many HR leaders bring humanities perspectives that improve organizations. The question is whether corporate fits YOUR values.',
    },
    {
      question: 'What if I don\'t like corporate culture after MBA?',
      answer: 'This is a valid concern. Test corporate culture through internships before committing. MBA skills are transferable — you can pivot to consulting, startups, or even development sector with an MBA. But be honest about this risk.',
    },
  ],
  
  success_redefined: {
    title: 'Success in MBA-HR — Year 2 Perspective',
    definition: [
      'Consistent CAT preparation showing improvement',
      'Clear understanding of why MBA-HR fits your goals',
      'Leadership experiences that demonstrate capabilities',
      'Realistic B-school expectations based on preparation level',
      'Connection between sociology learning and HR interest',
    ],
    timeline: 'CAT: 1 year. MBA admission: 2 years. First corporate job: 4-5 years.',
  },
};

// ============================================================================
// M.A RESEARCH TRACK
// ============================================================================

const MA_RESEARCH_SIMULATION: BASocY2Simulation = {
  category_id: 'ma_research',
  title: 'M.A Research Track — Academic Specialization',
  
  slides: [
    {
      year_range: 'Year 2 (Now)',
      title: 'Deepening Academic Interest',
      content: 'Year 2 is about moving from general sociology interest to specific areas. Read beyond syllabus in topics that interest you. Start understanding the M.A entrance landscape — JNU, DU, HCU, TISS have different patterns.',
    },
    {
      year_range: 'Year 3',
      title: 'M.A Entrance Preparation',
      content: 'Final year is M.A entrance focused. Different universities have different patterns — JNU has its style, DU another. Strong conceptual clarity matters more than rote learning. Your genuine interest area should emerge clearly.',
    },
    {
      year_range: 'Year 4-5 (M.A)',
      title: 'Graduate Studies',
      content: 'M.A programs deepen theoretical knowledge and introduce research methods. Identify potential PhD supervisors. Start thinking about research questions. Prepare for UGC-NET alongside M.A.',
    },
    {
      year_range: 'Year 5-10 (PhD)',
      title: 'Doctoral Journey',
      content: 'PhD is 4-6 years of intensive research. You become an expert in your niche, publish papers, attend conferences. This is demanding but intellectually fulfilling for those who love research.',
    },
    {
      year_range: 'Year 10+',
      title: 'Academic Career',
      content: 'With NET and PhD, compete for Assistant Professor positions. Government university positions offer stability and decent pay (₹80k-1.5L/month). Progress through Associate to Full Professor over 15-20 years.',
    },
  ],
  
  foundation_building_phase: {
    title: 'Building Academic Foundation',
    activities: [
      'Identify your research interest areas',
      'Read academic papers in your interest areas',
      'Excel in your coursework (grades matter for M.A admission)',
      'Build relationships with professors in your interest areas',
      'Understand different M.A entrance patterns',
    ],
    goals: [
      'Clear research interest areas (2-3 specific topics)',
      'Strong academic record for M.A applications',
      'Reading habit beyond syllabus',
      'Understanding of M.A program options',
    ],
    challenges: [
      'Academic papers can be dense and discouraging',
      'Finding time to read beyond syllabus',
      'Identifying genuine interest vs. what seems prestigious',
      'Long timeline can feel daunting',
    ],
  },
  
  clarity_development_phase: {
    title: 'Developing Academic Clarity',
    activities: [
      'Narrow down from broad interest to specific areas',
      'Understand what research in that area involves',
      'Research potential supervisors at target universities',
      'Reflect on whether academic work genuinely excites you',
    ],
    goals: [
      'Identified specific research interest area',
      'Understand day-to-day reality of academic work',
      'Know why academic path over alternatives',
      'Can articulate research interests in M.A interviews',
    ],
    challenges: [
      'Separating genuine interest from pressure to be "intellectual"',
      'Understanding if you enjoy research or just reading',
      'Dealing with uncertainty of academic job market',
    ],
  },
  
  skill_building_phase: {
    title: 'Building Academic Skills',
    activities: [
      'Develop strong academic writing abilities',
      'Learn research methods basics (qualitative and quantitative)',
      'Practice critical reading and analysis',
      'Build citation and reference management habits',
    ],
    goals: [
      'Strong essay and academic writing skills',
      'Basic understanding of research methods',
      'Ability to analyze and critique academic arguments',
    ],
    challenges: [
      'Academic writing is different from regular essays',
      'Research methods can feel abstract without projects',
      'Building writing skills requires consistent practice',
    ],
  },
  
  transition_to_year3: {
    title: 'Preparing for M.A Entrances',
    activities: [
      'Begin focused M.A entrance preparation',
      'Study past papers of target universities',
      'Strengthen conceptual clarity in core sociology',
      'Prepare for interviews at universities that have them',
    ],
    goals: [
      'Ready for M.A entrance exams',
      'Strong conceptual clarity for interviews',
      'Clear articulation of research interests',
    ],
    challenges: [
      'M.A entrances are competitive (especially JNU, DU)',
      'Balancing entrance prep with final year requirements',
      'Having backup plans if top choices don\'t work out',
    ],
  },
  
  year2_focus_activities: [
    'Read at least 10 academic papers in interest area',
    'Identify potential research topics you care about',
    'Attend 3-4 academic talks or seminars',
    'Talk to M.A students at target universities',
    'Excel in your BA coursework',
  ],
  
  foundation_building: [
    'Strong conceptual understanding of sociology',
    'Academic writing and argument development',
    'Research methods awareness',
    'Critical reading and analysis',
  ],
  
  skill_development: [
    'Academic writing style',
    'Research design basics',
    'Citation and bibliography management',
    'Conference presentation skills',
  ],
  
  network_building: [
    'Connect with professors in your interest area',
    'Reach out to M.A students at target universities',
    'Join academic forums and discussions',
    'Attend conferences (even as audience)',
  ],
  
  parent_conversation: {
    title: 'Year 2 Conversation with Parents — M.A Track',
    key_points: [
      'Academic interest is deepening and genuine',
      'M.A from JNU/DU/HCU is highly respected',
      'Professor career offers stability and intellectual fulfillment',
      'Timeline is long (10-15 years) but endpoint is secure',
      'PhD funded through fellowships — not financial burden',
    ],
  },
  
  reality_check: {
    ideal_scenario: [
      'Clear M.A entrance at JNU/DU, then PhD',
      'Publish papers, get fellowship, attend conferences',
      'Complete PhD by 28-30, get NET, become professor',
      'Respected academic career with intellectual freedom',
    ],
    reality_check: [
      'M.A entrances are highly competitive (5-10% success)',
      'PhD often takes 5-7 years, not 3-4',
      'Permanent positions are scarce (~10% of PhDs get them)',
      'Ad-hoc and contractual positions common for years',
    ],
    timeline_expectations: 'M.A admission: 1.5 years. PhD completion: 8-10 years. Permanent position: 10-15 years.',
  },
  
  pivot_points: {
    title: 'Pivot Options from M.A Track',
    common_pivots: [
      'Think tank or policy research',
      'Development sector research roles',
      'Content and academic writing',
      'Civil services (with M.A advantage)',
    ],
    leverage_points: [
      'If M.A entrances don\'t work out, consider other universities',
      'After M.A, can pivot to policy or development',
      'Research skills transfer to many sectors',
    ],
  },
  
  common_concerns: [
    {
      question: 'What if there are no professor jobs after PhD?',
      answer: 'Valid concern. Academic job market is tight. Build diverse skills — writing, research methods, quantitative skills — that transfer to think tanks, policy, or corporate research. Have backup plans.',
    },
    {
      question: 'Is the timeline (10-15 years) too long?',
      answer: 'It is long. Only pursue this if academic work genuinely excites you. If you\'re doing it because you "don\'t know what else to do," reconsider. The timeline is only worthwhile if the journey itself is meaningful.',
    },
    {
      question: 'How do I compete with students from better colleges?',
      answer: 'M.A entrances test understanding, not pedigree. Students from any college can crack JNU/DU with strong preparation. Your genuine interest and clarity matter more than undergraduate institution.',
    },
  ],
  
  success_redefined: {
    title: 'Success in Academia — Year 2 Perspective',
    definition: [
      'Genuine intellectual curiosity that sustains reading beyond syllabus',
      'Clear research interests emerging',
      'Strong academic writing developing',
      'Understanding of realistic academic career path',
      'Joy in thinking about sociological questions',
    ],
    timeline: 'M.A admission: 1.5 years. PhD completion: 8-10 years. Academic career: ongoing.',
  },
};

// ============================================================================
// UPSC PREPARATION
// ============================================================================

const UPSC_PREP_SIMULATION: BASocY2Simulation = {
  category_id: 'upsc_prep',
  title: 'UPSC Preparation — Civil Services Focus',
  
  slides: [
    {
      year_range: 'Year 2 (Now)',
      title: 'Foundation Building for UPSC',
      content: 'Year 2 is foundation time, not full-time prep. Master sociology syllabus conceptually (this becomes your optional). Build current affairs reading habit. Start answer writing practice. This year is about building habits, not cracking exams.',
    },
    {
      year_range: 'Year 3',
      title: 'Intensified Preparation',
      content: 'Final year can accommodate more UPSC focus. Complete sociology optional thoroughly. Build GS foundation. Take prelims mock tests. Decision: full-time after graduation or attempt while doing M.A?',
    },
    {
      year_range: 'Post-Graduation',
      title: 'Full-Time Preparation',
      content: 'Most aspirants go full-time after graduation. 2-3 attempts is normal expectation. This is intense, isolating, and tests mental resilience. Most successful candidates clear in 2nd or 3rd attempt.',
    },
    {
      year_range: '1-3 Years Post-Prep',
      title: 'Attempts Phase',
      content: 'First attempt is learning experience. Analyze, improve, iterate. Success rate is very low — mental health and backup planning are crucial. Define clear exit criteria with family.',
    },
    {
      year_range: 'Post-Selection',
      title: 'Civil Service Career',
      content: 'If selected, 2-year training at LBSNAA (IAS) or respective academies. Then postings with significant responsibility. Starting salary ~₹80k/month with perks. Impact potential is massive.',
    },
  ],
  
  foundation_building_phase: {
    title: 'Building UPSC Foundation',
    activities: [
      'Master sociology syllabus conceptually (not just for BA exams)',
      'Build daily current affairs reading habit (The Hindu/Indian Express)',
      'Start answer writing practice (even informal)',
      'Understand UPSC pattern thoroughly',
      'Decide on coaching vs. self-study approach',
    ],
    goals: [
      'Complete sociology optional first reading',
      'Consistent current affairs reading habit',
      'Understanding of UPSC exam pattern and stages',
      'Answer writing practice started',
    ],
    challenges: [
      'Balancing UPSC prep with BA academics',
      'Maintaining consistency in current affairs',
      'Not getting overwhelmed by vastness of syllabus',
      'Dealing with peer/family pressure',
    ],
  },
  
  clarity_development_phase: {
    title: 'Developing UPSC Clarity',
    activities: [
      'Understand why you want civil services (beyond prestige)',
      'Research what different services actually involve',
      'Talk to aspirants and successful candidates',
      'Assess your realistic chances and commitment level',
    ],
    goals: [
      'Clear understanding of UPSC ground reality',
      'Honest assessment of motivation (intrinsic vs. extrinsic)',
      'Defined attempt limit and exit criteria',
      'Family aligned on expectations and timeline',
    ],
    challenges: [
      'Romanticized notions vs. brutal competition reality',
      'Separating genuine interest from family/social pressure',
      'Accepting low success probability honestly',
    ],
  },
  
  skill_building_phase: {
    title: 'Building UPSC Skills',
    activities: [
      'Develop answer writing skills (structure, content, presentation)',
      'Build comprehensive reading and note-making system',
      'Practice time-bound writing',
      'Develop current affairs analysis ability',
    ],
    goals: [
      'Structured answer writing ability',
      'Efficient note-making system',
      'Current affairs analysis skill',
      'Time management in mock tests',
    ],
    challenges: [
      'Answer writing is specific skill — needs practice',
      'Information overload — what to read, what to skip',
      'Maintaining focus on pattern vs. content',
    ],
  },
  
  transition_to_year3: {
    title: 'Preparing for Final Year + Beyond',
    activities: [
      'Intensify sociology optional preparation',
      'Begin prelims-specific preparation',
      'Take mock tests and analyze performance',
      'Finalize post-graduation plan (full-time prep vs. M.A + prep)',
    ],
    goals: [
      'Sociology optional substantially complete',
      'Prelims preparation started',
      'Clear post-graduation plan',
      'Mental preparation for full-time phase',
    ],
    challenges: [
      'Managing final year with UPSC preparation',
      'Making post-graduation decision',
      'Building financial and family support system',
    ],
  },
  
  year2_focus_activities: [
    'Complete sociology optional first thorough reading',
    'Write at least 30 practice answers',
    'Establish daily current affairs routine',
    'Attempt 2-3 prelims mock tests',
    'Talk to at least 3 UPSC aspirants/candidates',
  ],
  
  foundation_building: [
    'Conceptual mastery of sociology optional',
    'Current affairs awareness and note-making',
    'Answer writing basics',
    'Understanding of UPSC pattern',
  ],
  
  skill_development: [
    'Structured answer writing',
    'Time-bound exam performance',
    'Current affairs analysis',
    'Mental resilience building',
  ],
  
  network_building: [
    'Connect with serious UPSC aspirants',
    'Join study groups (online or offline)',
    'Follow credible UPSC mentors and resources',
    'Build family support system early',
  ],
  
  parent_conversation: {
    title: 'Year 2 Conversation with Parents — UPSC Track',
    key_points: [
      'Year 2 is foundation building, not full-time prep yet',
      'Sociology optional has high scoring potential',
      'Success rate is very low (<3%) — need realistic expectations',
      'Clear attempt limit (e.g., 3 attempts) being planned',
      'Backup plan being developed alongside',
      'Family support will be crucial in coming years',
    ],
  },
  
  reality_check: {
    ideal_scenario: [
      'Strong foundation in Year 2-3, clear prelims in first attempt',
      'Get IAS/IPS/IFS in 2-3 attempts',
      'Prestigious career with impact and respect',
      'Progression to senior positions over career',
    ],
    reality_check: [
      'Only ~1000 selected from 10 lakh+ applicants',
      'Most successful candidates need 2-3 attempts',
      '60-70% of serious aspirants never clear despite years',
      'Opportunity cost is 2-4 years of prime career time',
      'Mental health risks are significant',
    ],
    timeline_expectations: 'Foundation: 1-2 years. Full-time prep: 2-3 years. Success (if at all): 3-5 years from now.',
  },
  
  pivot_points: {
    title: 'Exit Points and Backup Plans',
    common_pivots: [
      'State PSC exams (less competitive, similar roles)',
      'SSC/Bank PO (stable government jobs)',
      'M.A + NET + Teaching (academic backup)',
      'MBA (CAT prep parallels UPSC skills)',
    ],
    leverage_points: [
      'After 2nd attempt: Honestly assess progress',
      'If prelims never clears: Consider aptitude honestly',
      'After defined limit: Exit with skills, not failure',
      'Skills developed are valuable across sectors',
    ],
  },
  
  common_concerns: [
    {
      question: 'Should I join coaching in Year 2 itself?',
      answer: 'Not necessarily. Year 2 is about building habits and foundation. Self-study works well for this phase. Coaching can come later (Year 3 or post-graduation). What matters now is conceptual clarity and consistency.',
    },
    {
      question: 'What if I have to take many attempts?',
      answer: 'Multiple attempts are normal — most successful candidates need 2-3. But define clear limit with family (e.g., max 4 attempts by age 28). Have parallel skill-building for graceful exit. Never make UPSC your only identity.',
    },
    {
      question: 'How do I handle pressure from family expecting IAS quickly?',
      answer: 'Educate family about realistic timelines and success rates. Show statistics. Involve them in planning exit criteria. Their support is crucial — better to align expectations now than disappoint later.',
    },
  ],
  
  success_redefined: {
    title: 'Success in UPSC — Year 2 Perspective',
    definition: [
      'Strong foundation being built in sociology optional',
      'Consistent current affairs and study habits',
      'Clear understanding of UPSC reality (not romanticized)',
      'Family alignment on timeline and expectations',
      'Backup planning alongside UPSC preparation',
      'Mental resilience being developed',
    ],
    timeline: 'Foundation: 1-2 years. Full preparation: 2-3 years. Outcome: uncertain by design.',
  },
};

// ============================================================================
// EXPORT ALL SIMULATIONS
// ============================================================================

export const BA_SOC_Y2_SIMULATIONS: Record<BASocY2CategoryId, BASocY2Simulation> = {
  msw_track: MSW_TRACK_SIMULATION,
  mba_hr_route: MBA_HR_ROUTE_SIMULATION,
  ma_research: MA_RESEARCH_SIMULATION,
  upsc_prep: UPSC_PREP_SIMULATION,
};


