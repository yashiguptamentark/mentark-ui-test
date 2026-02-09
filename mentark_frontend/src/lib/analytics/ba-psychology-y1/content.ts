/**
 * BA PSYCHOLOGY YEAR 1 - SIMULATION CONTENT
 * 
 * Enhanced simulation paths for 4 psychology career directions:
 * 1. Clinical Psychology
 * 2. I/O Psychology
 * 3. Counseling Psychology
 * 4. Research & Academia
 */

import { BAPsychY1Simulation, BAPsychY1CategoryId } from './types';

export const BA_PSYCH_Y1_SIMULATIONS: Record<BAPsychY1CategoryId, BAPsychY1Simulation> = {
  // ============================================================================
  // CLINICAL PSYCHOLOGY
  // ============================================================================
  clinical_psychology: {
    category_id: 'clinical_psychology',
    title: 'Clinical Psychology Path',
    slides: [
      {
        year_range: 'Year 1 (Now)',
        title: 'Foundation Building',
        content: 'You are learning the basics of psychology - different schools of thought, research methods, and the scientific study of behavior. This foundation is essential for any psychology path, but clinical psychology will require you to go much deeper.',
      },
      {
        year_range: 'Years 2-3 (BA)',
        title: 'Specialization Begins',
        content: 'You will study abnormal psychology, developmental psychology, and psychopathology. Clinical electives become available. Start volunteering at mental health organizations to understand real-world clinical work.',
      },
      {
        year_range: 'Years 4-5 (M.A)',
        title: 'M.A Clinical Psychology',
        content: 'Entrance exams for M.A Clinical are highly competitive. You will learn assessment, diagnosis, and basic therapeutic techniques. Clinical placements begin. This is where you decide if clinical work truly fits you.',
      },
      {
        year_range: 'Years 6-7 (M.Phil)',
        title: 'M.Phil & RCI License',
        content: 'M.Phil in Clinical Psychology is mandatory for RCI registration. Intensive supervised clinical work (1000+ hours). You treat clients under supervision. This is the most demanding phase.',
      },
      {
        year_range: 'Years 8-12 (Career)',
        title: 'Building Practice',
        content: 'Hospital positions, private practice, or institutional roles. Early years involve modest pay but rich learning. By year 10, established clinicians earn well and do meaningful work.',
      },
    ],
    orientation_phase: {
      title: 'Understanding Clinical Psychology',
      activities: [
        'Read introductory books on psychotherapy and clinical work',
        'Watch documentaries about mental health treatment',
        'Volunteer at mental health helplines (iCall, Vandrevala Foundation)',
        'Attend talks by practicing clinical psychologists',
      ],
      goals: [
        'Understand what clinical psychologists actually do',
        'Learn about the RCI pathway and requirements',
        'Assess your comfort with emotional intensity',
        'Build foundational academic skills',
      ],
      challenges: [
        'Romanticized views from media vs. reality',
        'Understanding the long timeline required',
        'Recognizing that helping requires more than good intentions',
        'Balancing empathy with professional boundaries',
      ],
    },
    exploration_phase: {
      title: 'Testing Your Fit',
      activities: [
        'Volunteer at psychiatric hospitals or NGOs',
        'Shadow a clinical psychologist if possible',
        'Take psychology courses seriously (especially abnormal psych)',
        'Practice active listening with peers',
      ],
      goals: [
        'Experience real mental health settings',
        'Understand the emotional demands',
        'Build relationships with faculty',
        'Identify your areas of interest (anxiety, depression, trauma)',
      ],
      challenges: [
        'Limited access to clinical settings as undergrad',
        'Vicarious trauma from exposure to suffering',
        'Academic pressure alongside exploration',
        'Uncertainty about fit until actual clinical work',
      ],
    },
    foundation_building_phase: {
      title: 'Building Core Skills',
      activities: [
        'Excel in psychology coursework',
        'Develop research skills (statistics, methodology)',
        'Practice communication and empathy',
        'Learn about different therapeutic approaches',
      ],
      goals: [
        'Strong GPA for M.A admissions',
        'Basic understanding of therapy modalities',
        'Self-awareness about your own patterns',
        'Network of mentors and peers',
      ],
      challenges: [
        'Balancing breadth vs. depth in learning',
        'Managing personal emotional responses',
        'Staying motivated through long academic path',
        'Competition anxiety for limited seats',
      ],
    },
    transition_to_year2: {
      title: 'Moving Forward',
      activities: [
        'Research M.A Clinical programs',
        'Identify faculty mentors',
        'Continue practical exposure',
        'Strengthen weak academic areas',
      ],
      goals: [
        'Clear understanding of next steps',
        'Realistic timeline expectations',
        'Backup plans identified',
        'Continued commitment or informed pivot',
      ],
      challenges: [
        'Entrance exam preparation alongside coursework',
        'Limited guidance in some colleges',
        'Financial planning for extended education',
        'Managing family expectations',
      ],
    },
    year1_exploration_activities: [
      'Read "The Gift of Therapy" by Irvin Yalom',
      'Volunteer at mental health helplines',
      'Attend psychology department seminars',
      'Talk to senior students about clinical path',
      'Explore different therapy modalities online',
    ],
    foundation_building: [
      'Focus on abnormal psychology and research methods',
      'Develop strong writing skills for case formulations',
      'Practice active listening in everyday conversations',
      'Build resilience and self-care habits',
    ],
    interest_testing: [
      'Does listening to others\' problems energize or drain you?',
      'Can you maintain boundaries while being empathetic?',
      'Are you comfortable with ambiguity and slow progress?',
      'Can you handle hearing about trauma and suffering?',
    ],
    passion_skills_alignment: [
      'Passion for understanding human suffering',
      'Skill in creating safe spaces for vulnerable people',
      'Ability to tolerate uncertainty and setbacks',
      'Commitment to continuous personal growth',
    ],
    parent_conversation: {
      title: 'Talking to Parents About Clinical Psychology',
      key_points: [
        'Clinical psychology is a respected, meaningful profession',
        'The path is long (8-12 years) but leads to stable careers',
        'RCI license is the gold standard - quality matters over speed',
        'Private practice can be financially rewarding after initial years',
        'Hospital positions provide stability with decent pay',
        'Year 1 is about exploration - no commitments yet',
      ],
    },
    reality_check: {
      ideal_scenario: [
        'You love the coursework and clinical placements',
        'You get into a good M.A and M.Phil program',
        'You build a practice with steady referrals',
        'Work is meaningful and financially sustainable',
      ],
      reality_check: [
        'M.Phil seats are extremely limited (200-300 nationally)',
        'Early years involve modest pay (₹25-50k/month)',
        'Building private practice takes 3-5 years',
        'Emotional burnout is a real risk',
        'Geographic mobility may be required',
      ],
      timeline_expectations: 'Expect 8-12 years from BA to established practice. Financial stability comes around year 10. The journey is long but meaningful for those truly called to this work.',
    },
    pivot_points: {
      title: 'Pivot Points in Clinical Psychology',
      common_pivots: [
        'After Year 2: Realize clinical work is too emotionally demanding → Pivot to I/O or counseling',
        'After M.A: Don\'t get M.Phil admission → Pivot to counseling or corporate roles',
        'After M.Phil: Hospital jobs feel limiting → Pivot to private practice or teaching',
        'Mid-career: Burnout from clinical work → Pivot to training, supervision, or consulting',
      ],
      leverage_points: [
        'Clinical training transfers well to counseling and coaching',
        'Research skills valuable in I/O and academic settings',
        'Therapy skills applicable in HR, consulting, and training',
        'Assessment expertise valuable in many settings',
      ],
    },
    common_concerns: [
      {
        question: 'Is it too early to decide on clinical psychology?',
        answer: 'Absolutely not too early to explore, but too early to commit. Year 1 is about understanding what clinical work involves, not making final decisions. Use this time to observe, read, and reflect.',
      },
      {
        question: 'What if I don\'t get into M.Phil?',
        answer: 'Many excellent psychologists work in counseling, corporate, or educational settings without M.Phil. The skills you build are transferable. Having backup plans is wise, not pessimistic.',
      },
      {
        question: 'How do I know if I can handle the emotional intensity?',
        answer: 'You won\'t know fully until you experience it. Start with volunteering and observe your reactions. It\'s okay if clinical work isn\'t for you - there are many other psychology paths.',
      },
      {
        question: 'Is the financial investment worth it?',
        answer: 'Clinical psychology pays modestly initially but can be rewarding long-term. More importantly, assess if the work itself feels meaningful. Financial satisfaction alone won\'t sustain you through difficult cases.',
      },
    ],
    success_redefined: {
      title: 'Success in Year 1 Means...',
      definition: [
        'Understanding what clinical psychology actually involves',
        'Building strong foundational academic skills',
        'Starting practical exposure through volunteering',
        'Developing self-awareness about your emotional patterns',
        'Creating connections with faculty and seniors',
        'Making an informed decision about continuing this path',
      ],
      timeline: 'By end of Year 1, you should have clarity on whether clinical psychology resonates with you - not certainty, but informed direction.',
    },
  },

  // ============================================================================
  // I/O PSYCHOLOGY
  // ============================================================================
  io_psychology: {
    category_id: 'io_psychology',
    title: 'Industrial/Organizational Psychology Path',
    slides: [
      {
        year_range: 'Year 1 (Now)',
        title: 'Foundation Building',
        content: 'You are learning psychology basics while starting to see applications in organizational settings. I/O psychology applies psychological principles to workplace challenges - hiring, training, motivation, leadership.',
      },
      {
        year_range: 'Years 2-3 (BA)',
        title: 'Building Skills',
        content: 'Focus on organizational psychology, statistics, and research methods. Seek internships in HR departments. Learn data analysis tools. Build understanding of business operations.',
      },
      {
        year_range: 'Years 4-5 (M.A/MBA)',
        title: 'Specialization',
        content: 'M.A in I/O Psychology or MBA in HR. Both paths lead to corporate roles. The choice depends on whether you want more psychology focus or business focus.',
      },
      {
        year_range: 'Years 6-8 (Early Career)',
        title: 'Corporate Entry',
        content: 'Entry into HR analytics, talent management, or OD consulting. Starting salaries are better than clinical paths. Growth depends on business acumen and results.',
      },
      {
        year_range: 'Years 9-12 (Mid-Career)',
        title: 'Leadership Roles',
        content: 'HR leadership, consulting partnerships, or specialized roles. Top performers earn very well. Work-life balance varies by organization and role.',
      },
    ],
    orientation_phase: {
      title: 'Understanding I/O Psychology',
      activities: [
        'Read about organizational psychology applications',
        'Follow HR and business publications',
        'Learn about psychometric assessments',
        'Understand how organizations function',
      ],
      goals: [
        'Understand the corporate application of psychology',
        'Learn about HR functions and challenges',
        'Assess your interest in business environments',
        'Build foundational analytical skills',
      ],
      challenges: [
        'Psychology programs may not cover I/O well',
        'Limited exposure to corporate environments',
        'Balancing psychology and business learning',
        'Understanding what companies actually need',
      ],
    },
    exploration_phase: {
      title: 'Testing Your Fit',
      activities: [
        'Seek internships in HR departments',
        'Learn Excel and basic data analysis',
        'Attend HR conferences or webinars',
        'Talk to I/O psychologists or HR professionals',
      ],
      goals: [
        'Experience corporate environment',
        'Understand HR challenges firsthand',
        'Build practical skills employers want',
        'Network with professionals in the field',
      ],
      challenges: [
        'Getting good internships as psychology student',
        'Corporate culture may feel unfamiliar',
        'Balancing academic and practical learning',
        'Standing out among MBA candidates',
      ],
    },
    foundation_building_phase: {
      title: 'Building Core Skills',
      activities: [
        'Excel in statistics and research methods',
        'Learn psychometric test design principles',
        'Develop presentation and communication skills',
        'Understand organizational behavior theories',
      ],
      goals: [
        'Strong quantitative skills',
        'Understanding of assessment tools',
        'Business communication ability',
        'Research and data analysis proficiency',
      ],
      challenges: [
        'Psychology curriculum may be theory-heavy',
        'Need to learn business concepts independently',
        'Building credibility without business degree',
        'Competing with commerce and MBA students',
      ],
    },
    transition_to_year2: {
      title: 'Moving Forward',
      activities: [
        'Research M.A I/O programs and MBA HR options',
        'Build portfolio of projects and internships',
        'Strengthen analytical and business skills',
        'Network with professionals',
      ],
      goals: [
        'Clear path decision (M.A I/O vs MBA HR)',
        'Competitive profile for admissions',
        'Practical experience to reference',
        'Understanding of career trajectories',
      ],
      challenges: [
        'Entrance exam preparation (CAT/XAT for MBA)',
        'Building business knowledge alongside psychology',
        'Financial planning for education',
        'Managing diverse interests',
      ],
    },
    year1_exploration_activities: [
      'Read "Work Rules!" by Laszlo Bock',
      'Follow LinkedIn HR influencers',
      'Learn Excel and basic data visualization',
      'Explore psychometric assessment tools',
      'Attend HR tech webinars',
    ],
    foundation_building: [
      'Focus on statistics and research methodology',
      'Develop strong communication skills',
      'Learn about organizational behavior',
      'Build basic business acumen',
    ],
    interest_testing: [
      'Do you find workplace dynamics interesting?',
      'Are you comfortable with data and analytics?',
      'Can you work in profit-driven environments?',
      'Do you enjoy solving practical business problems?',
    ],
    passion_skills_alignment: [
      'Interest in applying psychology to real problems',
      'Comfort with numbers and data analysis',
      'Ability to communicate with business leaders',
      'Results-oriented mindset',
    ],
    parent_conversation: {
      title: 'Talking to Parents About I/O Psychology',
      key_points: [
        'I/O psychology is the highest-paying psychology path',
        'Corporate HR and consulting roles are in demand',
        'The path is shorter than clinical (4-6 years post-BA)',
        'MBA HR is an alternative with similar outcomes',
        'Work-life balance is generally better than clinical',
        'Skills are transferable across industries',
      ],
    },
    reality_check: {
      ideal_scenario: [
        'You enjoy the business side of psychology',
        'You get into a good M.A I/O or MBA HR program',
        'You land a role in a good company',
        'Career progresses to leadership positions',
      ],
      reality_check: [
        'Corporate environments can be political',
        'Focus shifts from helping individuals to organizational goals',
        'Job security depends on economic conditions',
        'May feel disconnected from "pure" psychology',
        'Work-life balance varies significantly by company',
      ],
      timeline_expectations: 'Expect 4-6 years from BA to established corporate role. Financial stability comes earlier than clinical paths. Growth is faster but depends on business results.',
    },
    pivot_points: {
      title: 'Pivot Points in I/O Psychology',
      common_pivots: [
        'After Year 2: Find corporate world too impersonal → Pivot to counseling or social work',
        'After M.A/MBA: Don\'t like HR → Pivot to consulting or research',
        'Mid-career: Want more meaning → Pivot to nonprofit or academic roles',
        'Senior level: Burned out from corporate → Pivot to independent consulting or teaching',
      ],
      leverage_points: [
        'Data analysis skills valuable across all fields',
        'Assessment expertise transfers to clinical and counseling',
        'Business acumen valuable for consulting',
        'Training skills applicable in educational settings',
      ],
    },
    common_concerns: [
      {
        question: 'Is I/O psychology "real" psychology?',
        answer: 'Absolutely. I/O psychology applies scientific psychological principles to workplace challenges. It\'s one of the largest applied psychology fields globally.',
      },
      {
        question: 'Do I need an MBA instead of M.A I/O?',
        answer: 'Both paths lead to similar roles. M.A I/O gives deeper psychological foundation; MBA gives broader business skills. Choose based on your interests and career goals.',
      },
      {
        question: 'Can I help people in a corporate role?',
        answer: 'Yes, but differently. You help by creating better workplaces, fair hiring processes, and development opportunities. The impact is indirect but significant.',
      },
      {
        question: 'Will I be competing with commerce/MBA students?',
        answer: 'Yes, but psychology background is an advantage for roles requiring deep understanding of human behavior - assessment, OD, employee engagement.',
      },
    ],
    success_redefined: {
      title: 'Success in Year 1 Means...',
      definition: [
        'Understanding how psychology applies to organizations',
        'Building quantitative and analytical skills',
        'Getting initial exposure to corporate environments',
        'Developing business communication abilities',
        'Deciding between M.A I/O and MBA HR paths',
        'Creating a plan for skill development',
      ],
      timeline: 'By end of Year 1, you should understand what I/O psychologists do and whether the corporate psychology path appeals to you.',
    },
  },

  // ============================================================================
  // COUNSELING PSYCHOLOGY
  // ============================================================================
  counseling_psychology: {
    category_id: 'counseling_psychology',
    title: 'Counseling Psychology Path',
    slides: [
      {
        year_range: 'Year 1 (Now)',
        title: 'Foundation Building',
        content: 'You are learning psychology basics while developing your natural inclination to help others. Counseling psychology focuses on helping "normal" people navigate life challenges - not pathology but growth.',
      },
      {
        year_range: 'Years 2-3 (BA)',
        title: 'Building Skills',
        content: 'Focus on counseling theories, developmental psychology, and communication skills. Seek opportunities to practice helping conversations. Volunteer in educational or career counseling settings.',
      },
      {
        year_range: 'Years 4-5 (M.A)',
        title: 'M.A Counseling Psychology',
        content: 'Specialize in counseling. Learn specific techniques and modalities. Supervised practicum experiences. Begin deciding on setting (schools, careers, rehabilitation).',
      },
      {
        year_range: 'Years 6-8 (Certification)',
        title: 'Certifications & Practice',
        content: 'Additional certifications in school counseling, career counseling, or specific populations. Build supervised hours. Establish yourself in chosen setting.',
      },
      {
        year_range: 'Years 9-12 (Established)',
        title: 'Established Counselor',
        content: 'Senior counselor roles or private practice. May specialize in specific areas. Stable work with meaningful impact. Growth through experience and reputation.',
      },
    ],
    orientation_phase: {
      title: 'Understanding Counseling Psychology',
      activities: [
        'Read about counseling approaches and techniques',
        'Understand difference between counseling and therapy',
        'Explore different counseling settings (schools, careers, rehab)',
        'Practice active listening skills',
      ],
      goals: [
        'Understand the scope of counseling psychology',
        'Learn about different counseling settings',
        'Assess your helping style and preferences',
        'Build foundational communication skills',
      ],
      challenges: [
        'Distinguishing counseling from clinical psychology',
        'Understanding the professional boundaries',
        'Managing expectations about "fixing" people',
        'Building skills without formal training',
      ],
    },
    exploration_phase: {
      title: 'Testing Your Fit',
      activities: [
        'Volunteer at school counseling departments',
        'Help with career guidance for peers',
        'Practice listening without giving advice',
        'Shadow counselors in different settings',
      ],
      goals: [
        'Experience real counseling interactions',
        'Understand different counseling contexts',
        'Develop your counseling style',
        'Build relationships with counseling professionals',
      ],
      challenges: [
        'Limited access to counseling settings',
        'Temptation to give advice vs. facilitate',
        'Managing your own reactions to others\' problems',
        'Finding quality supervision and guidance',
      ],
    },
    foundation_building_phase: {
      title: 'Building Core Skills',
      activities: [
        'Excel in counseling-related coursework',
        'Develop strong listening and empathy skills',
        'Learn about developmental psychology',
        'Practice non-judgmental presence',
      ],
      goals: [
        'Solid theoretical foundation',
        'Strong interpersonal skills',
        'Self-awareness about helping patterns',
        'Understanding of ethical boundaries',
      ],
      challenges: [
        'Academic courses may be theory-heavy',
        'Limited practical skill development opportunities',
        'Building skills requires practice partners',
        'Managing personal boundaries in helping relationships',
      ],
    },
    transition_to_year2: {
      title: 'Moving Forward',
      activities: [
        'Research M.A Counseling programs',
        'Identify your preferred counseling setting',
        'Build portfolio of helping experiences',
        'Strengthen academic profile',
      ],
      goals: [
        'Clear preference for counseling context',
        'Competitive profile for M.A admissions',
        'Practical experience to build on',
        'Network of mentors',
      ],
      challenges: [
        'Many programs available - choosing quality ones',
        'Entrance exam preparation',
        'Building practical experience',
        'Managing family expectations about career',
      ],
    },
    year1_exploration_activities: [
      'Read "On Becoming a Person" by Carl Rogers',
      'Practice active listening with friends',
      'Volunteer at peer counseling programs',
      'Attend counseling workshops',
      'Explore different counseling specializations',
    ],
    foundation_building: [
      'Focus on developmental and counseling psychology',
      'Develop genuine empathy and listening skills',
      'Learn about life-span development',
      'Build self-awareness through reflection',
    ],
    interest_testing: [
      'Do you enjoy helping others work through problems?',
      'Can you listen without jumping to solutions?',
      'Are you comfortable with slow, gradual progress?',
      'Do you value the process over quick outcomes?',
    ],
    passion_skills_alignment: [
      'Natural inclination to support others',
      'Patience with gradual change processes',
      'Ability to create safe, non-judgmental spaces',
      'Interest in human growth and development',
    ],
    parent_conversation: {
      title: 'Talking to Parents About Counseling Psychology',
      key_points: [
        'Counseling psychology is a growing field in India',
        'School counseling provides stability and regular hours',
        'Career counseling is increasingly valued by students and professionals',
        'The path is shorter than clinical psychology',
        'Work provides meaning through helping others grow',
        'Multiple settings available: schools, colleges, organizations',
      ],
    },
    reality_check: {
      ideal_scenario: [
        'You love the one-on-one helping relationship',
        'You find a good M.A program with practical training',
        'You secure a position in your preferred setting',
        'Work is meaningful and sustainable',
      ],
      reality_check: [
        'Pay is generally lower than clinical or I/O paths',
        'School counselor roles may involve administrative work',
        'Private practice requires building referral networks',
        'Professional recognition varies by setting',
        'May need additional certifications for specialized roles',
      ],
      timeline_expectations: 'Expect 5-8 years from BA to established practice. Financial stability comes sooner than clinical but with lower ceiling. Work satisfaction often high.',
    },
    pivot_points: {
      title: 'Pivot Points in Counseling Psychology',
      common_pivots: [
        'After Year 2: Want more depth → Pivot to clinical psychology',
        'After M.A: School setting feels limiting → Pivot to private practice or corporate',
        'Mid-career: Want better pay → Pivot to I/O or coaching',
        'Later: Want to teach → Pivot to academic roles',
      ],
      leverage_points: [
        'Counseling skills transfer to coaching and consulting',
        'School experience valuable for educational roles',
        'People skills valuable in any helping profession',
        'Can add clinical qualifications later',
      ],
    },
    common_concerns: [
      {
        question: 'Is counseling psychology "less than" clinical psychology?',
        answer: 'No. They serve different purposes. Counseling focuses on growth and life navigation; clinical on pathology and treatment. Both are valuable and needed.',
      },
      {
        question: 'Can I have a private practice as a counselor?',
        answer: 'Yes, but it requires building reputation and referral networks. Many counselors combine institutional work with private practice.',
      },
      {
        question: 'Is the pay really lower?',
        answer: 'Generally yes, especially in school settings. However, specialized counselors (career, executive) can earn well. Choose based on fit, not just pay.',
      },
      {
        question: 'Will I get enough practical training in M.A?',
        answer: 'Quality varies. Look for programs with strong practicum components. Supplement with workshops and supervised practice.',
      },
    ],
    success_redefined: {
      title: 'Success in Year 1 Means...',
      definition: [
        'Understanding the scope of counseling psychology',
        'Developing active listening and empathy skills',
        'Exploring different counseling settings',
        'Building self-awareness about helping patterns',
        'Identifying preferred counseling context',
        'Creating connections with counseling professionals',
      ],
      timeline: 'By end of Year 1, you should understand what counseling involves and whether the helping relationship appeals to you more than other paths.',
    },
  },

  // ============================================================================
  // RESEARCH & ACADEMIA
  // ============================================================================
  research_academia: {
    category_id: 'research_academia',
    title: 'Research & Academia Path',
    slides: [
      {
        year_range: 'Year 1 (Now)',
        title: 'Foundation Building',
        content: 'You are learning psychology basics while developing curiosity about how we know what we know. Research psychology is about advancing knowledge through systematic inquiry.',
      },
      {
        year_range: 'Years 2-3 (BA)',
        title: 'Research Foundations',
        content: 'Focus on research methods, statistics, and developing a research mindset. Seek research assistant positions. Start thinking about areas of interest.',
      },
      {
        year_range: 'Years 4-5 (M.A)',
        title: 'M.A & Research Focus',
        content: 'M.A from a research-oriented institution. Work on thesis project. Build research skills and start publishing. Prepare for PhD entrance exams.',
      },
      {
        year_range: 'Years 6-10 (PhD)',
        title: 'PhD Journey',
        content: 'Doctoral research, coursework, and publications. Teaching assistantships. Conference presentations. Building academic reputation.',
      },
      {
        year_range: 'Years 11-15 (Academic Career)',
        title: 'Professor Track',
        content: 'UGC NET → Assistant Professor → Research grants → Associate Professor. Publishing continues. Students and research projects. Intellectual fulfillment.',
      },
    ],
    orientation_phase: {
      title: 'Understanding Research Psychology',
      activities: [
        'Read research papers (start with accessible ones)',
        'Understand the scientific method in psychology',
        'Learn about different research areas in psychology',
        'Follow psychology researchers on social media',
      ],
      goals: [
        'Understand what research psychologists do',
        'Learn about the academic career path',
        'Assess your interest in systematic inquiry',
        'Build foundational research skills',
      ],
      challenges: [
        'Research papers can be intimidating',
        'Academic path is long and uncertain',
        'Limited exposure to research process',
        'Understanding statistics can be challenging',
      ],
    },
    exploration_phase: {
      title: 'Testing Your Fit',
      activities: [
        'Assist professors with research projects',
        'Conduct small independent studies',
        'Read and summarize research papers',
        'Attend research seminars and talks',
      ],
      goals: [
        'Experience the research process firsthand',
        'Develop comfort with uncertainty and iteration',
        'Build relationships with research faculty',
        'Identify areas of research interest',
      ],
      challenges: [
        'Getting research opportunities as undergrad',
        'Research is slow and often frustrating',
        'Publishing is competitive',
        'Balancing coursework with research',
      ],
    },
    foundation_building_phase: {
      title: 'Building Core Skills',
      activities: [
        'Excel in research methods and statistics',
        'Learn statistical software (SPSS, R)',
        'Develop scientific writing skills',
        'Read widely across psychology areas',
      ],
      goals: [
        'Strong methodological foundation',
        'Comfort with data analysis',
        'Clear scientific writing',
        'Broad knowledge of psychology',
      ],
      challenges: [
        'Statistics can be challenging',
        'Research requires patience and persistence',
        'Academic writing is a skill to develop',
        'Staying motivated without quick results',
      ],
    },
    transition_to_year2: {
      title: 'Moving Forward',
      activities: [
        'Research top M.A programs with research focus',
        'Build relationships with research mentors',
        'Start developing research questions',
        'Strengthen statistical skills',
      ],
      goals: [
        'Clear research area of interest',
        'Strong academic profile',
        'Research experience to build on',
        'Network of academic mentors',
      ],
      challenges: [
        'Competitive admissions for research programs',
        'Identifying the right mentor',
        'Long timeline ahead',
        'Financial planning for extended education',
      ],
    },
    year1_exploration_activities: [
      'Read "Thinking, Fast and Slow" by Daniel Kahneman',
      'Learn basics of statistical analysis',
      'Assist with faculty research projects',
      'Attend psychology research seminars',
      'Start reading research papers in your interest area',
    ],
    foundation_building: [
      'Focus on research methods and statistics',
      'Develop scientific thinking habits',
      'Learn to read and critique research',
      'Build data analysis skills',
    ],
    interest_testing: [
      'Do you enjoy asking "why" and "how" questions?',
      'Can you handle slow progress and uncertainty?',
      'Are you excited by discovering new knowledge?',
      'Do you find data and patterns interesting?',
    ],
    passion_skills_alignment: [
      'Curiosity about human behavior and mind',
      'Comfort with systematic inquiry',
      'Patience for long-term projects',
      'Interest in contributing to knowledge',
    ],
    parent_conversation: {
      title: 'Talking to Parents About Academic Psychology',
      key_points: [
        'Research psychology is about advancing knowledge',
        'Academic career provides intellectual fulfillment',
        'Professor positions offer stability (after long journey)',
        'The path is long (10-15 years) but meaningful',
        'Can be combined with consulting for income',
        'UGC NET is essential for teaching positions',
      ],
    },
    reality_check: {
      ideal_scenario: [
        'You love the research process',
        'You get into good M.A and PhD programs',
        'You publish quality research',
        'You secure an academic position',
      ],
      reality_check: [
        'Academic job market is highly competitive',
        'PhD takes 4-6 years of modest stipend',
        'Publishing is difficult and competitive',
        'Geographic mobility often required',
        'Early career pay is modest',
      ],
      timeline_expectations: 'Expect 10-15 years from BA to established academic position. Financial stability comes late but with security. The journey is for those truly passionate about research.',
    },
    pivot_points: {
      title: 'Pivot Points in Research Psychology',
      common_pivots: [
        'After Year 2: Find research too slow → Pivot to applied paths',
        'After M.A: Don\'t want PhD → Pivot to I/O or consulting',
        'During PhD: Academic market too competitive → Pivot to industry research',
        'Post-PhD: No academic job → Pivot to consulting or government research',
      ],
      leverage_points: [
        'Research skills valuable in any evidence-based field',
        'Data analysis skills highly transferable',
        'Critical thinking valuable everywhere',
        'Can pivot to applied research or consulting',
      ],
    },
    common_concerns: [
      {
        question: 'Is the academic job market really that bad?',
        answer: 'It\'s competitive but not impossible. Quality publications and networking matter. Be prepared for geographic flexibility and have backup plans.',
      },
      {
        question: 'Can I survive on PhD stipend?',
        answer: 'PhD stipends are modest (₹25-40k typically). Financial planning is important. Many combine with teaching or freelance work.',
      },
      {
        question: 'What if I don\'t get published?',
        answer: 'Publishing takes time and persistence. Start with smaller journals and build up. Quality matters more than quantity in the long run.',
      },
      {
        question: 'Is the 10-15 year timeline worth it?',
        answer: 'Only if you genuinely love research. Academic life offers intellectual freedom and meaning, but the journey requires passion, not just ambition.',
      },
    ],
    success_redefined: {
      title: 'Success in Year 1 Means...',
      definition: [
        'Developing genuine curiosity about research questions',
        'Building strong methodological foundations',
        'Getting initial exposure to research process',
        'Identifying areas of research interest',
        'Creating relationships with research faculty',
        'Making informed decision about academic path',
      ],
      timeline: 'By end of Year 1, you should understand what research life involves and whether systematic inquiry excites you enough for a long academic journey.',
    },
  },
};

export type { BAPsychY1CategoryId };


