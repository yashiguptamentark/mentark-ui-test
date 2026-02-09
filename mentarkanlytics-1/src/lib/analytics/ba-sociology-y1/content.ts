/**
 * BA SOCIOLOGY YEAR 1 - SIMULATION CONTENT
 * 
 * Rich simulation content for each of the 4 career paths,
 * including timelines, phases, pivot points, and parent conversations.
 */

import { BASocY1CategoryId, BASocY1Simulation } from './types';

// ============================================================================
// SOCIAL WORK & NGO PATH
// ============================================================================

const SOCIAL_WORK_SIMULATION: BASocY1Simulation = {
  category_id: 'social_work',
  title: 'Social Work & NGO Exploration',
  
  slides: [
    {
      year_range: 'Year 1-2 (Foundation)',
      title: 'Building Sociological Foundation',
      content: 'You\'re learning core sociology — understanding society, inequality, and social change. This foundation will help you understand the communities you\'ll work with. Focus on developing your conceptual understanding and connecting theory to real social issues around you.',
    },
    {
      year_range: 'Year 2-3 (Exploration)',
      title: 'Testing Social Work Interest',
      content: 'Volunteer with local NGOs, participate in social service clubs, and explore different focus areas (child welfare, women\'s rights, rural development). This is when you discover which social issues genuinely move you.',
    },
    {
      year_range: 'Year 3-4 (MSW Preparation)',
      title: 'Graduate School Preparation',
      content: 'If social work resonates, prepare for MSW entrance exams (TISS, DU). Strong applications need volunteer experience, clarity about focus area, and demonstrated commitment to social change.',
    },
    {
      year_range: 'Year 4-6 (MSW)',
      title: 'Professional Training',
      content: 'MSW programs combine classroom learning with intensive fieldwork. You\'ll specialize (community development, clinical social work, policy) and build professional networks. Internships often lead to job offers.',
    },
    {
      year_range: 'Year 6+ (Career)',
      title: 'Social Work Career',
      content: 'Entry-level roles in NGOs, government schemes, or CSR departments. Salaries start modest (₹3-5 LPA) but grow with specialization. International organizations (UN, World Bank) offer better compensation later.',
    },
  ],
  
  orientation_phase: {
    title: 'Understanding Social Work',
    activities: [
      'Read about different types of social work (clinical, community, policy)',
      'Follow NGOs and social activists on social media',
      'Attend webinars or talks by social workers',
      'Explore TISS and DU Social Work department websites',
    ],
    goals: [
      'Understand what social workers actually do day-to-day',
      'Identify 2-3 social issues that genuinely concern you',
      'Learn about MSW as a professional degree',
    ],
    challenges: [
      'Romantic notions vs. ground reality of NGO work',
      'Understanding the financial trade-offs early',
      'Separating genuine interest from performative activism',
    ],
  },
  
  exploration_phase: {
    title: 'Testing Through Action',
    activities: [
      'Volunteer with an NGO for at least one semester',
      'Join college social service clubs (NSS, NGO partnerships)',
      'Attend rallies, campaigns, or community events',
      'Talk to working social workers about their experiences',
    ],
    goals: [
      'Experience the emotional demands of social work',
      'Test your tolerance for slow, incremental change',
      'Discover your preferred focus area',
    ],
    challenges: [
      'Volunteering can feel tokenistic — seek deeper engagement',
      'Burnout risk even at volunteer level',
      'Peer pressure to pursue "better paying" careers',
    ],
  },
  
  foundation_building_phase: {
    title: 'Building Relevant Skills',
    activities: [
      'Develop strong writing skills (reports, proposals)',
      'Learn basics of project management',
      'Build empathy through diverse interactions',
      'Start learning a regional language if needed',
    ],
    goals: [
      'Be able to articulate why social work matters to you',
      'Have meaningful volunteer experience to discuss',
      'Understand the MSW application process',
    ],
    challenges: [
      'Academic workload competing with volunteering',
      'Finding quality NGOs that offer real learning',
      'Managing family expectations about career choice',
    ],
  },
  
  transition_to_year2: {
    title: 'Preparing for Deeper Commitment',
    activities: [
      'Evaluate your volunteer experience — did it energize or drain you?',
      'Research MSW specializations and their career paths',
      'Connect with MSW students or alumni',
      'Start building your "why social work" narrative',
    ],
    goals: [
      'Clarity on whether to continue exploring this path',
      'If yes, begin focused MSW entrance preparation',
      'If unsure, identify what would help you decide',
    ],
    challenges: [
      'Year 1 enthusiasm may fade — is it sustainable interest?',
      'Comparing your path to peers in "lucrative" fields',
      'Family conversations about realistic expectations',
    ],
  },
  
  year1_exploration_activities: [
    'Volunteer with at least one NGO (minimum 20 hours)',
    'Attend 2-3 talks or webinars by social workers',
    'Read one book about social work or social change in India',
    'Follow 5 NGOs or social activists on social media',
    'Write a reflection on a social issue you care about',
  ],
  
  foundation_building: [
    'Develop strong essay writing skills',
    'Practice empathetic listening',
    'Learn about development sector terminology',
    'Build basic research and analysis skills',
  ],
  
  interest_testing: [
    'Can you handle emotionally heavy conversations?',
    'Does slow, incremental change frustrate or motivate you?',
    'Are you comfortable working with limited resources?',
    'Do you find meaning in others\' progress, not just your own?',
  ],
  
  passion_skills_alignment: [
    'Empathy + Communication = Effective social worker',
    'Patience + Persistence = Long-term impact',
    'Analytical thinking + Ground reality = Sustainable solutions',
    'Self-care + Boundaries = Career longevity',
  ],
  
  parent_conversation: {
    title: 'Talking to Parents About Social Work',
    key_points: [
      'MSW is a professional degree, not just "doing charity"',
      'Government schemes and international NGOs offer stable careers',
      'Financial trade-off is real but not poverty — ₹5-15 LPA is achievable',
      'Success is measured differently — impact, not income',
      'Year 1 is exploration — no permanent decisions yet',
    ],
  },
  
  reality_check: {
    ideal_scenario: [
      'Join a prestigious NGO immediately after MSW',
      'Work on meaningful projects with visible impact',
      'Steady career growth to leadership positions',
      'Eventually join UN or international organizations',
    ],
    reality_check: [
      'Most entry-level NGO jobs pay ₹20-30k/month',
      'Impact is often invisible and takes years',
      'Job security depends on funding cycles',
      'International roles require 10+ years of experience',
    ],
    timeline_expectations: 'Expect 10-15 years to reach senior positions with ₹15-25 LPA (in top organizations)',
  },
  
  pivot_points: {
    title: 'Where Can You Pivot From Here?',
    common_pivots: [
      'CSR roles in corporate companies (better pay, less fieldwork)',
      'Policy research in think tanks',
      'Development consulting',
      'Social entrepreneurship',
    ],
    leverage_points: [
      'Year 2: If volunteering doesn\'t resonate, explore corporate HR',
      'During MSW: Pivot to HR or development consulting',
      'Post-MSW: Move to CSR or policy research',
    ],
  },
  
  common_concerns: [
    {
      question: 'Will I always be poor if I choose social work?',
      answer: 'Not poor, but financially modest. Entry salaries are ₹3-5 LPA, growing to ₹8-15 LPA with experience. International organizations pay better (₹15-30 LPA). Choose this path for meaning, not money.',
    },
    {
      question: 'Is MSW necessary or can I work with just BA?',
      answer: 'BA Sociology alone rarely leads to professional social work roles. MSW opens doors — it\'s like an MBA for the development sector. However, some CSR and advocacy roles accept BA with experience.',
    },
    {
      question: 'What if I burn out from emotionally heavy work?',
      answer: 'Burnout is real and common. Good programs teach self-care and boundaries. Choose specializations that match your emotional capacity. Policy research or community development may be less emotionally intensive than clinical work.',
    },
    {
      question: 'How do I explain this choice to relatives?',
      answer: 'Frame it as a professional career in social development, not charity. Mention TISS graduates and their career paths. Emphasize the growing CSR and sustainability sector that pays competitively.',
    },
  ],
  
  success_redefined: {
    title: 'What Success Looks Like in Social Work',
    definition: [
      'Lives improved, even if you can\'t count them',
      'Community trust and respect',
      'Sustainable programs that outlast you',
      'Personal fulfillment and purpose',
      'Work-life balance (more achievable than corporate)',
    ],
    timeline: 'Meaningful impact visibility: 5-10 years. Senior positions: 10-15 years.',
  },
};

// ============================================================================
// CORPORATE HR PATH
// ============================================================================

const CORPORATE_HR_SIMULATION: BASocY1Simulation = {
  category_id: 'corporate_hr',
  title: 'Corporate HR Career Path',
  
  slides: [
    {
      year_range: 'Year 1-3 (BA Sociology)',
      title: 'Building Foundation + Pivot Preparation',
      content: 'Your sociology degree gives you unique insights into human behavior, organizations, and social dynamics. But corporate jobs require more — start building quantitative skills, communication skills, and business awareness alongside your degree.',
    },
    {
      year_range: 'Year 3 (CAT/XAT Preparation)',
      title: 'MBA Entrance Focus',
      content: 'Final year of BA is prime time for CAT/XAT preparation. Sociology graduates can crack these exams with dedicated preparation. Your understanding of human behavior is an advantage in GD/PI rounds.',
    },
    {
      year_range: 'Year 4-5 (MBA-HR)',
      title: 'Business School Years',
      content: 'MBA-HR programs blend HR theory with business fundamentals. Summer internships are crucial — they often convert to job offers. Build your network aggressively.',
    },
    {
      year_range: 'Year 5-8 (Early Career)',
      title: 'HR Generalist/Specialist Roles',
      content: 'Entry as HR Executive or HR Analyst. Learn talent acquisition, employee engagement, HR analytics. Salaries: ₹8-15 LPA from good B-schools. Specialize based on interest.',
    },
    {
      year_range: 'Year 8+ (Leadership)',
      title: 'HR Manager to CHRO Track',
      content: 'Progress through HR Manager, HR Business Partner, to HR Head roles. Sociology background is an edge in organizational development and culture building. Senior roles: ₹25-50 LPA+.',
    },
  ],
  
  orientation_phase: {
    title: 'Understanding the Corporate HR World',
    activities: [
      'Research what HR professionals actually do (not just hiring)',
      'Follow HR thought leaders on LinkedIn',
      'Read about HR analytics and people management trends',
      'Explore MBA-HR curriculum of top B-schools',
    ],
    goals: [
      'Understand HR as a strategic function, not just admin',
      'Learn about MBA entrance requirements',
      'Assess if corporate culture appeals to you',
    ],
    challenges: [
      'Sociology peers may judge corporate ambitions',
      'MBA requires quantitative aptitude development',
      'Corporate culture can feel foreign to sociology students',
    ],
  },
  
  exploration_phase: {
    title: 'Testing Corporate Interest',
    activities: [
      'Attend corporate sessions and campus placements',
      'Talk to MBA-HR alumni from your college or city',
      'Take free online courses in HR or business basics',
      'Intern with a company (any department) to experience corporate life',
    ],
    goals: [
      'Understand if you enjoy structured, target-driven environments',
      'Test your comfort with hierarchy and corporate norms',
      'Build initial business vocabulary',
    ],
    challenges: [
      'Finding corporate internships as a sociology student',
      'Imposter syndrome in business settings',
      'Balancing MBA prep with academic requirements',
    ],
  },
  
  foundation_building_phase: {
    title: 'Building MBA-Ready Profile',
    activities: [
      'Start CAT/XAT preparation (quantitative aptitude is key)',
      'Improve English communication and presentation skills',
      'Build extracurricular profile (leadership roles, events)',
      'Learn Excel and basic data analysis',
    ],
    goals: [
      'CAT percentile target: 90+ for good B-schools',
      'Strong Statement of Purpose connecting sociology to HR',
      'Leadership experiences to discuss in interviews',
    ],
    challenges: [
      'Quantitative sections are tough for humanities students',
      'Competition from engineering and commerce students',
      'Managing CAT prep alongside BA studies',
    ],
  },
  
  transition_to_year2: {
    title: 'Committing to the Corporate Track',
    activities: [
      'Enroll in a CAT coaching program or structured self-study',
      'Build a study routine that balances BA and CAT',
      'Join CAT preparation forums and study groups',
      'Start tracking target B-schools and their processes',
    ],
    goals: [
      'Clear decision: is MBA-HR the path?',
      'If yes, start serious CAT preparation',
      'If unsure, identify what clarity you need',
    ],
    challenges: [
      'Two-year commitment to intense preparation',
      'Financial investment in coaching and test fees',
      'Opportunity cost of not exploring other paths deeply',
    ],
  },
  
  year1_exploration_activities: [
    'Take a free online course on HR or management basics',
    'Talk to at least 2 people working in corporate HR',
    'Attend one campus placement or corporate talk',
    'Read "Who Moved My Cheese" or similar business book',
    'Attempt a CAT mock test to assess current level',
  ],
  
  foundation_building: [
    'Start quantitative aptitude preparation',
    'Improve verbal and written communication',
    'Learn basic Excel and data presentation',
    'Build leadership experience through college activities',
  ],
  
  interest_testing: [
    'Do structured environments energize or drain you?',
    'Are you comfortable with targets and performance metrics?',
    'Can you navigate office politics and hierarchy?',
    'Does financial success motivate your career choices?',
  ],
  
  passion_skills_alignment: [
    'Sociology insight + Business skills = Unique HR perspective',
    'People understanding + Analytics = HR effectiveness',
    'Communication + Strategy = Leadership potential',
    'Empathy + Pragmatism = Balanced decision-making',
  ],
  
  parent_conversation: {
    title: 'Talking to Parents About Corporate HR',
    key_points: [
      'This is a pivot path — sociology provides foundation, MBA provides entry',
      'MBA-HR from good B-schools leads to ₹10-25 LPA starting',
      'HR is a growing field with CHRO roles earning ₹50 LPA+',
      'Sociology background is actually an advantage in understanding people',
      'Year 1 is exploration — CAT preparation starts seriously in Year 2',
    ],
  },
  
  reality_check: {
    ideal_scenario: [
      'Crack CAT with 95+ percentile, join top B-school',
      'Get placed in MNC with ₹15-20 LPA package',
      'Fast-track to HR Manager in 5 years',
      'Become CHRO by 40 with ₹1 Cr+ compensation',
    ],
    reality_check: [
      'CAT 90+ percentile requires 6-12 months of serious prep',
      'Tier-2 B-school placements are ₹8-12 LPA',
      'Corporate ladder is competitive and political',
      'Not everyone enjoys corporate culture long-term',
    ],
    timeline_expectations: 'MBA admission: 2 years from now. First corporate job: 4 years. Manager role: 8-10 years.',
  },
  
  pivot_points: {
    title: 'Where Can You Pivot From Here?',
    common_pivots: [
      'General management instead of HR specialization',
      'HR consulting or freelance HR advisory',
      'Learning & Development (L&D) focus',
      'HR Tech startups or people analytics',
    ],
    leverage_points: [
      'Year 2: If corporate feels wrong, explore research or civil services',
      'During MBA: Pivot to marketing or operations if HR doesn\'t click',
      'Post-MBA: Move to consulting or entrepreneurship',
    ],
  },
  
  common_concerns: [
    {
      question: 'Can I crack CAT without math background?',
      answer: 'Yes, but it requires extra effort. Quantitative aptitude is learnable with dedicated practice. Start early, focus on basics, and don\'t skip topics. Many humanities students crack CAT.',
    },
    {
      question: 'Will B-schools accept sociology graduates?',
      answer: 'Absolutely. B-schools value diversity. Your sociology background gives you a unique perspective. In interviews, articulate how sociology helps you understand organizational behavior.',
    },
    {
      question: 'What if I hate corporate life after joining?',
      answer: 'That\'s a valid concern. Test this early through internships and conversations. Corporate is not for everyone. If you discover it\'s not for you, pivoting is easier before MBA than after.',
    },
    {
      question: 'Is this "selling out" on sociology values?',
      answer: 'Not necessarily. HR can be meaningful — shaping workplace culture, ensuring fair treatment, building inclusive organizations. You can apply sociological insights in corporate settings.',
    },
  ],
  
  success_redefined: {
    title: 'What Success Looks Like in Corporate HR',
    definition: [
      'Building fair and humane workplace policies',
      'Financial stability and growth',
      'Professional recognition and leadership',
      'Creating positive organizational culture',
      'Balancing career with personal life',
    ],
    timeline: 'First job: 4-5 years. Manager: 8-10 years. Senior leadership: 15-20 years.',
  },
};

// ============================================================================
// RESEARCH & ACADEMIA PATH
// ============================================================================

const RESEARCH_ACADEMIA_SIMULATION: BASocY1Simulation = {
  category_id: 'research_academia',
  title: 'Research & Academia Path',
  
  slides: [
    {
      year_range: 'Year 1-3 (BA)',
      title: 'Discovering Intellectual Passion',
      content: 'This is when you discover if you genuinely enjoy thinking about sociological questions. Pay attention: do you read beyond syllabus? Do discussions energize you? Do unanswered questions excite rather than frustrate you?',
    },
    {
      year_range: 'Year 4-5 (MA)',
      title: 'Deepening Specialization',
      content: 'M.A from top universities (JNU, DU, TISS, Hyderabad Central) introduces you to advanced theory and research methods. This is when you choose your specialization — urban sociology, gender studies, political sociology, etc.',
    },
    {
      year_range: 'Year 5-7 (M.Phil)',
      title: 'Research Apprenticeship',
      content: 'M.Phil is your first serious research experience. You work closely with a supervisor, develop a research question, and write a dissertation. Many skip M.Phil and go direct to PhD now.',
    },
    {
      year_range: 'Year 6-10 (PhD)',
      title: 'Becoming a Scholar',
      content: 'PhD is 4-6 years of intensive research. You become an expert in your niche, publish papers, attend conferences, and build academic reputation. This is demanding but intellectually rewarding.',
    },
    {
      year_range: 'Year 10+ (Academic Career)',
      title: 'Professor Track',
      content: 'After clearing UGC-NET, compete for Assistant Professor positions. Progress through Associate to Full Professor. Combine teaching, research, and mentoring. Government positions offer job security and decent pay.',
    },
  ],
  
  orientation_phase: {
    title: 'Understanding Academic Life',
    activities: [
      'Read academic papers beyond syllabus (start with accessible ones)',
      'Attend guest lectures and seminars by professors',
      'Explore research interests of faculty in your department',
      'Learn about M.A programs at top universities',
    ],
    goals: [
      'Understand what academics actually do',
      'Identify sociological topics that genuinely interest you',
      'Learn about the academic career path and timeline',
    ],
    challenges: [
      'Academic reading can be dense and discouraging',
      'Long timeline (15+ years) is hard to visualize',
      'Peer pressure to pursue "practical" careers',
    ],
  },
  
  exploration_phase: {
    title: 'Testing Research Interest',
    activities: [
      'Participate actively in classroom discussions',
      'Write thoughtful essays (not just for grades)',
      'Approach professors with questions after class',
      'Start a reading habit beyond syllabus',
    ],
    goals: [
      'Test if intellectual work energizes you',
      'Discover your preferred sociological areas',
      'Build relationships with faculty mentors',
    ],
    challenges: [
      'Academic work can feel isolating',
      'Progress is slow and rarely visible',
      'Comparison with peers in high-paying jobs',
    ],
  },
  
  foundation_building_phase: {
    title: 'Building Academic Foundation',
    activities: [
      'Excel in your coursework (grades matter for M.A admission)',
      'Develop strong writing and argumentation skills',
      'Learn research basics — how to read papers, cite sources',
      'Explore funding options (scholarships, fellowships)',
    ],
    goals: [
      'Strong academic record for M.A applications',
      'Clear research interests to articulate in interviews',
      'Understanding of M.A entrance exam formats',
    ],
    challenges: [
      'M.A entrances (JNU, DU) are competitive',
      'Academic writing is different from essay writing',
      'Limited guidance on academic career path',
    ],
  },
  
  transition_to_year2: {
    title: 'Committing to Academic Track',
    activities: [
      'Identify target M.A programs and their requirements',
      'Start preparing for entrance exams (general + subject specific)',
      'Connect with M.A students at target universities',
      'Build writing sample portfolio (class essays, independent writing)',
    ],
    goals: [
      'Clear decision: is academia the path?',
      'If yes, focused M.A entrance preparation',
      'If unsure, continue exploring while keeping options open',
    ],
    challenges: [
      'Limited seats at top universities',
      'Reservation dynamics in government universities',
      'Financial planning for potentially 8+ years of study',
    ],
  },
  
  year1_exploration_activities: [
    'Read at least 3 academic papers on topics that interest you',
    'Attend 2-3 guest lectures or seminars',
    'Talk to a professor about their research journey',
    'Write one thoughtful essay beyond class requirements',
    'Explore JNU/DU/TISS sociology department websites',
  ],
  
  foundation_building: [
    'Develop strong academic writing skills',
    'Build conceptual clarity in core sociology',
    'Practice critical thinking and argumentation',
    'Learn to read dense texts patiently',
  ],
  
  interest_testing: [
    'Do unanswered questions excite or frustrate you?',
    'Can you spend hours reading about one topic?',
    'Does teaching or explaining ideas appeal to you?',
    'Are you comfortable with solitary intellectual work?',
  ],
  
  passion_skills_alignment: [
    'Curiosity + Discipline = Research productivity',
    'Clear thinking + Writing = Academic communication',
    'Patience + Persistence = PhD completion',
    'Independence + Collaboration = Academic success',
  ],
  
  parent_conversation: {
    title: 'Talking to Parents About Academia',
    key_points: [
      'Professor is a respected, stable government job',
      'Timeline is long (15+ years) but endpoint is secure',
      'Assistant Professor salary starts ~₹80k/month with benefits',
      'PhD funded through fellowships (₹25-35k/month stipend)',
      'Success requires genuine passion — can\'t be forced',
    ],
  },
  
  reality_check: {
    ideal_scenario: [
      'Clear M.A entrance at JNU/DU, then PhD',
      'Publish papers, get fellowship, attend conferences',
      'Complete PhD by 28-30, get NET, get Assistant Professor job',
      'Steady progression to Professor by 45',
    ],
    reality_check: [
      'M.A entrances are highly competitive (5-10% success rate at top places)',
      'PhD often takes 5-7 years, not 3-4',
      'Permanent academic positions are scarce (~10% of PhDs get them)',
      'Ad-hoc teaching and contractual positions common for years',
    ],
    timeline_expectations: 'M.A completion: 5 years. PhD completion: 10-12 years. First permanent job: 12-15 years.',
  },
  
  pivot_points: {
    title: 'Where Can You Pivot From Here?',
    common_pivots: [
      'Research analyst at think tanks or policy organizations',
      'UGC-NET qualified school/college teaching',
      'Content writing and academic editing',
      'Development sector research roles',
    ],
    leverage_points: [
      'After M.A: Can pivot to corporate or civil services',
      'During PhD: Can move to think tank or policy research',
      'If NET cleared: School teaching as stable backup',
    ],
  },
  
  common_concerns: [
    {
      question: 'What if there are no professor jobs when I finish?',
      answer: 'Valid concern. Academic job market is tough. Build diverse skills (writing, research methods, quantitative skills) that transfer to think tanks, policy, or corporate research. Have backup plans.',
    },
    {
      question: 'How do I survive financially during PhD?',
      answer: 'PhD fellowships (JRF, SRF) pay ₹25-35k/month. Not luxury, but livable. Some universities have housing. Choose financially wisely — living in Delhi/Mumbai is expensive.',
    },
    {
      question: 'Is the long timeline worth it?',
      answer: 'Only if you genuinely love intellectual work. If academic thinking energizes you, the timeline is investment. If it drains you, find this out early and pivot.',
    },
    {
      question: 'What about marriage and family during 10+ years of study?',
      answer: 'Many academics marry and have families during PhD. It requires planning and partner understanding. Academic life actually offers flexibility once you have a position.',
    },
  ],
  
  success_redefined: {
    title: 'What Success Looks Like in Academia',
    definition: [
      'Contributing new knowledge to your field',
      'Mentoring next generation of scholars',
      'Intellectual freedom and autonomy',
      'Respected voice in public discourse',
      'Stable career with good work-life balance',
    ],
    timeline: 'First publications: 5-6 years. PhD completion: 10-12 years. First permanent job: 12-15 years.',
  },
};

// ============================================================================
// UPSC CIVIL SERVICES PATH
// ============================================================================

const CIVIL_SERVICES_SIMULATION: BASocY1Simulation = {
  category_id: 'civil_services',
  title: 'UPSC Civil Services Path',
  
  slides: [
    {
      year_range: 'Year 1-3 (BA)',
      title: 'Building UPSC Foundation',
      content: 'Your BA Sociology gives you one of the most popular UPSC optionals. Use undergraduate years to build strong conceptual foundation, develop answer writing skills, and stay updated on current affairs. Many UPSC aspirants start serious prep in Year 2-3.',
    },
    {
      year_range: 'Year 3-4 (Preparation Begins)',
      title: 'Serious UPSC Preparation',
      content: 'Final year and post-graduation is prime prep time. Join coaching (optional but common), develop a study routine, practice answer writing daily. Prelims require breadth, Mains require depth.',
    },
    {
      year_range: 'Year 4-5 (First Attempt)',
      title: 'The First Attempt',
      content: 'Most aspirants don\'t clear in first attempt. Treat it as learning experience. Analyze what worked and what didn\'t. Iterate your strategy.',
    },
    {
      year_range: 'Year 5-6 (Second/Third Attempt)',
      title: 'Refined Attempts',
      content: 'Second and third attempts are statistically more successful. By now, you understand the exam pattern deeply. Focus on improving weak areas. Maintain mental health.',
    },
    {
      year_range: 'Year 6+ (Service)',
      title: 'Civil Service Career',
      content: 'If selected, 2-year training at LBSNAA (Mussoorie) for IAS. Then district postings, varied roles, and progression. Starting salary ~₹80k/month with housing and perks. Impact potential is massive.',
    },
  ],
  
  orientation_phase: {
    title: 'Understanding UPSC Reality',
    activities: [
      'Research UPSC exam pattern thoroughly',
      'Follow UPSC toppers and understand their journeys',
      'Explore sociology as optional — syllabus and past papers',
      'Understand success rates and typical attempt counts',
    ],
    goals: [
      'Realistic understanding of UPSC difficulty',
      'Know why you want civil services (not just prestige)',
      'Understand the 2-3 year commitment required',
    ],
    challenges: [
      'Romanticized notions vs. ground reality',
      'Family pressure to attempt without understanding odds',
      'Underestimating the competition level',
    ],
  },
  
  exploration_phase: {
    title: 'Testing UPSC Aptitude',
    activities: [
      'Attempt prelims mock tests to assess current level',
      'Start reading newspapers systematically (The Hindu, Indian Express)',
      'Practice answer writing (even informally)',
      'Talk to UPSC aspirants and understand daily routine',
    ],
    goals: [
      'Understand if you enjoy comprehensive reading',
      'Test your writing and articulation abilities',
      'Assess your mental resilience for multi-year prep',
    ],
    challenges: [
      'Mock test scores can be demoralizing initially',
      'Answer writing requires specific skill development',
      'Isolation and stress of preparation lifestyle',
    ],
  },
  
  foundation_building_phase: {
    title: 'Building UPSC Foundation',
    activities: [
      'Master sociology syllabus conceptually (not just for BA)',
      'Develop strong essay writing skills',
      'Build current affairs reading habit',
      'Start basic GS preparation (polity, history, geography)',
    ],
    goals: [
      'Strong conceptual clarity in sociology optional',
      'Ability to write structured, timed answers',
      'Awareness of current affairs and their analysis',
    ],
    challenges: [
      'Balancing BA requirements with UPSC preparation',
      'Information overload — what to read, what to skip',
      'Maintaining consistency over months',
    ],
  },
  
  transition_to_year2: {
    title: 'Deciding on Full Commitment',
    activities: [
      'Define your UPSC timeline — when to start full-time prep',
      'Decide on coaching or self-study approach',
      'Plan finances for 2-3 years of preparation',
      'Define exit criteria — how many attempts, what backup',
    ],
    goals: [
      'Clear decision: is UPSC the path?',
      'If yes, begin structured preparation',
      'If unsure, continue building foundation while exploring',
    ],
    challenges: [
      'Pressure to decide "now or never"',
      'Family and peer opinions adding confusion',
      'Fear of "wasting years" on low-probability outcome',
    ],
  },
  
  year1_exploration_activities: [
    'Read about UPSC exam pattern and sociology syllabus',
    'Attempt one full prelims mock test',
    'Start reading newspaper daily (even 15 minutes)',
    'Talk to 2-3 UPSC aspirants or successful candidates',
    'Write one essay or answer on a sociology topic',
  ],
  
  foundation_building: [
    'Master sociology concepts beyond exam requirements',
    'Develop structured writing ability',
    'Build current affairs awareness habit',
    'Practice time-bound reading and writing',
  ],
  
  interest_testing: [
    'Do you want public service or just the prestige?',
    'Can you handle 2-3 years of uncertain outcome?',
    'Are you comfortable with potential posting anywhere in India?',
    'How will you cope if you don\'t clear after multiple attempts?',
  ],
  
  passion_skills_alignment: [
    'Sociological thinking + Current affairs = Strong UPSC answers',
    'Writing ability + Time management = Mains success',
    'Mental resilience + Persistence = Multiple attempt sustainability',
    'Self-awareness + Adaptability = Continuous improvement',
  ],
  
  parent_conversation: {
    title: 'Talking to Parents About UPSC',
    key_points: [
      'Success rate is <3% — need to have realistic expectations',
      'Sociology is among the most scoring optionals',
      'Define exit point together (e.g., max 3 attempts)',
      'Have parallel skill-building as backup',
      'Support system (financial and emotional) is crucial',
    ],
  },
  
  reality_check: {
    ideal_scenario: [
      'Start preparation during BA, clear in first attempt',
      'Get IAS, IPS, or IFS — top services',
      'Fast-track career to Secretary level',
      'Combine power with positive impact',
    ],
    reality_check: [
      'Most successful candidates clear in 2nd or 3rd attempt',
      'Only ~1000 selected from 10 lakh+ applicants',
      'Many clear but get allied services, not top services',
      '60-70% of aspirants never clear despite years of effort',
    ],
    timeline_expectations: 'Full-time preparation: 2-3 years. Typical success: 3-4 years from starting serious prep.',
  },
  
  pivot_points: {
    title: 'Exit Points and Backups',
    common_pivots: [
      'State PSC exams (less competitive, similar roles)',
      'SSC/Bank PO exams (backup government jobs)',
      'MBA (CAT prep parallels UPSC prep skills)',
      'M.A/PhD if genuinely interested in sociology',
    ],
    leverage_points: [
      'After 2nd attempt: Consider state services or other exams',
      'If Prelims never clears: Reassess aptitude honestly',
      'After 3rd attempt: Pivot with learned skills, no shame',
    ],
  },
  
  common_concerns: [
    {
      question: 'What if I waste 3 years and don\'t clear?',
      answer: 'Not wasted — you develop discipline, knowledge, and skills. UPSC aspirants often pivot successfully to banking, state services, or corporate. Define exit criteria early and build transferable skills.',
    },
    {
      question: 'Is coaching necessary?',
      answer: 'Not strictly, but it helps most people. Good coaching provides structure, answer evaluation, and peer group. Self-study works for disciplined, self-aware individuals. Hybrid approach is common.',
    },
    {
      question: 'How do I handle family pressure to clear quickly?',
      answer: 'Set expectations early: UPSC typically needs 2-3 attempts. Explain success statistics. Involve family in your preparation journey. Have regular honest conversations about progress.',
    },
    {
      question: 'What about mental health during preparation?',
      answer: 'Mental health struggles are common among UPSC aspirants. Build support systems, maintain physical exercise, have non-UPSC interests. Don\'t isolate completely. Seek help if needed — no shame.',
    },
  ],
  
  success_redefined: {
    title: 'What Success Looks Like with UPSC',
    definition: [
      'Clearing any civil service is success, not just IAS',
      'Personal growth through preparation itself',
      'Transferable skills even if exam not cleared',
      'Serving public through various routes (not just UPSC)',
      'Mental resilience and self-knowledge gained',
    ],
    timeline: 'First attempt: 2-3 years after BA. Typical success: 4-5 years. Career peak: 20-25 years in service.',
  },
};

// ============================================================================
// EXPORT ALL SIMULATIONS
// ============================================================================

export const BA_SOC_Y1_SIMULATIONS: Record<BASocY1CategoryId, BASocY1Simulation> = {
  social_work: SOCIAL_WORK_SIMULATION,
  corporate_hr: CORPORATE_HR_SIMULATION,
  research_academia: RESEARCH_ACADEMIA_SIMULATION,
  civil_services: CIVIL_SERVICES_SIMULATION,
};


