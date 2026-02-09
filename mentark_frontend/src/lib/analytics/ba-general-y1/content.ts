/**
 * MENTARK — BA GENERAL YEAR 1 (CONTENT)
 * 
 * Enhanced stimulation content with:
 * - Orientation phase guidance
 * - Exploration phase
 * - Foundation building phase
 * - Transition to Year 2
 * - Passion & skills focus
 * - Parent conversation points
 */

import { BAY1CategoryId, BAY1Simulation } from './types';

// =====================================================
// STIMULATION DEFINITIONS
// =====================================================

export const BA_Y1_SIMULATIONS: Record<BAY1CategoryId, BAY1Simulation> = {
  // ============================================================================
  // STIMULATION A: STRUCTURED STABILITY PATH (Government & Public Service)
  // ============================================================================
  government_public_service: {
    categoryId: 'government_public_service',
    title: 'Structured Stability Path',
    slides: [
      {
        title: 'What orientation looks like in Year 1',
        year_range: 'Year 1, Months 1-3',
        content: 'Understand what BA General offers. Explore subjects like history, polity, and society. Build basic study habits. Discover if structured learning and discipline come naturally to you.',
      },
      {
        title: 'What exploration looks like in Year 1',
        year_range: 'Year 1, Months 4-6',
        content: 'Research different exam options (UPSC, state PSC, etc.). Understand what each exam demands. Try structured study routines. Test your comfort with exam-based progression.',
      },
      {
        title: 'What foundation building looks like',
        year_range: 'Year 1, Months 7-9',
        content: 'Build discipline through consistent routines. Develop basic subject knowledge. Practice reading and writing. Build patience for long-term preparation.',
      },
      {
        title: 'Transition to Year 2',
        year_range: 'Year 1, Months 10-12',
        content: 'If this path interests you, continue building discipline and subject knowledge. If not, explore other paths. Your foundation will help in any direction.',
      },
    ],
    orientation_phase: {
      title: 'Orientation Phase (Year 1, Months 1-3)',
      what_orientation_looks_like: [
        'Understanding what BA General means and its possibilities',
        'Exploring subjects like history, polity, society, and governance',
        'Building basic study habits and routines',
        'Discovering your learning style and preferences',
      ],
      understanding_ba_general: [
        'BA General offers breadth across multiple subjects',
        'It prepares you for diverse career paths',
        'You can specialize later through postgraduation or exams',
        'The general foundation helps in any direction',
      ],
      building_basic_habits: [
        'Develop consistent reading habits',
        'Practice note-taking and summarization',
        'Build time management skills',
        'Create a study schedule that works for you',
      ],
      exploring_subjects: [
        'Try different subjects and see what engages you',
        'Attend classes with curiosity, not just obligation',
        'Read beyond syllabus to discover interests',
        'Talk to seniors and professors about subjects',
      ],
    },
    exploration_phase: {
      title: 'Exploration Phase (Year 1, Months 4-6)',
      what_exploration_looks_like: [
        'Research different exam options (UPSC, state PSC, SSC, etc.)',
        'Understand exam patterns, syllabus, and preparation timelines',
        'Try structured study routines and see if they work for you',
        'Attend exam preparation workshops or orientation sessions',
      ],
      trying_different_activities: [
        'Join debate clubs or discussion groups',
        'Participate in student government or organizing',
        'Attend seminars on governance and policy',
        'Volunteer with organizations working on social issues',
      ],
      discovering_interests: [
        'Notice which subjects keep you engaged longer',
        'Identify what activities energize you',
        'Understand your comfort with structure vs flexibility',
        'Discover your values around stability and impact',
      ],
      building_connections: [
        'Connect with seniors preparing for exams',
        'Talk to professors about academic paths',
        'Join study groups or preparation communities',
        'Build relationships with mentors',
      ],
      passion_skills_exploration: [
        'Explore if policy and governance interest you',
        'Test your comfort with structured learning',
        'Build writing and analytical skills',
        'Develop discipline and routine management',
      ],
    },
    foundation_building_phase: {
      title: 'Foundation Building Phase (Year 1, Months 7-9)',
      what_foundation_building_looks_like: [
        'Building consistent study routines',
        'Developing subject knowledge in areas of interest',
        'Practicing reading, writing, and critical thinking',
        'Building patience and discipline',
      ],
      developing_skills: [
        'Reading comprehension and analysis',
        'Writing structured answers and essays',
        'Current affairs awareness',
        'Time management and planning',
      ],
      building_habits: [
        'Consistent daily study routine',
        'Regular reading of newspapers and books',
        'Note-taking and revision practices',
        'Mock test practice (if exploring exams)',
      ],
      creating_structure: [
        'Create a study schedule that works for you',
        'Set up a dedicated study space',
        'Build accountability through study groups',
        'Track progress and celebrate small wins',
      ],
      passion_skills_development: [
        'Deepen interest in policy and governance',
        'Build analytical and writing skills',
        'Develop discipline and consistency',
        'Explore leadership and organizing skills',
      ],
    },
    transition_to_year2: {
      title: 'Transition to Year 2',
      what_transition_looks_like: [
        'Carrying forward your learnings and interests',
        'Preparing for deeper exploration in Year 2',
        'Maintaining exploration mindset while building focus',
        'Continuing foundation building',
      ],
      carrying_forward_learnings: [
        'Your understanding of BA General and its possibilities',
        'Your discovered interests and passions',
        'Your built study habits and routines',
        'Your skills in reading, writing, and analysis',
      ],
      preparing_for_year2: [
        'Identify 2-3 areas of interest to explore deeper',
        'Build stronger foundation in those areas',
        'Continue developing skills and habits',
        'Maintain curiosity and exploration mindset',
      ],
      maintaining_exploration_mindset: [
        'Remember Year 1 is about discovery, not decisions',
        'Continue trying new things and learning',
        'Stay open to pivoting if interests change',
        'Build on what energizes you',
      ],
    },
    year1_exploration_activities: [
      'Attend exam preparation workshops or orientation sessions',
      'Try structured study routines for 2-3 months',
      'Read about government systems and governance',
      'Join debate clubs or discussion groups',
      'Volunteer with organizations working on social issues',
      'Talk to seniors preparing for exams',
      'Attend seminars on policy and governance',
    ],
    foundation_building: [
      'Build consistent study routine',
      'Develop reading and writing skills',
      'Practice critical thinking and analysis',
      'Build current affairs awareness',
      'Develop discipline and patience',
    ],
    interest_testing: [
      'Try structured learning for 2-3 months',
      'Assess your comfort with routine and discipline',
      'See if policy and governance topics engage you',
      'Test your patience for long-term preparation',
    ],
    passion_skills_alignment: [
      'Policy interest aligns with government paths',
      'Structure comfort supports exam preparation',
      'Discipline building helps in any structured path',
      'Writing and analytical skills are valuable',
    ],
    parent_conversation: {
      title: 'Talking to Parents About This Path',
      key_points: [
        'This path offers long-term stability which aligns with my values',
        'I\'m exploring exam preparation to see if it fits me',
        'The timeline is 1-3 years to clear exams, then stable career',
        'I\'m building discipline and subject knowledge that helps in any path',
        'Year 1 is about exploration, not commitment',
      ],
    },
    reality_check: {
      ideal_scenario: [
        'Year 1: Orientation and exploration',
        'Year 2: Foundation building and deeper exploration',
        'Year 3: Focused preparation begins',
        'Year 3-4: Exam cleared, training begins',
      ],
      reality_check: [
        'Year 1: May need to try different approaches',
        'Year 2: May need to explore different exam options',
        'Year 3: Multiple attempts may be needed',
        'Year 3-4: Emotional patience required',
      ],
    },
    pivot_points: {
      title: 'What If I Change My Mind?',
      common_pivots: [
        'After Year 1: Move to content/communication (leverage writing and analytical skills)',
        'After Year 2: Move to policy/NGO (leverage subject knowledge and discipline)',
        'After exploration: Move to management transition (leverage structured thinking)',
        'Rarely: Complete reset (but discipline and subject knowledge still help)',
      ],
    },
    common_concerns: [
      {
        question: 'Is this too early to decide?',
        answer: 'Year 1 is for exploration, not decision. Try this path, see if it fits. You can always pivot.',
      },
      {
        question: 'What if I don\'t like exam preparation?',
        answer: 'That\'s valuable information. Your discipline and subject knowledge will help in other paths.',
      },
      {
        question: 'Will I feel stuck?',
        answer: 'Exploration doesn\'t mean commitment. Year 1 is about discovery, not decisions. You can always change direction.',
      },
    ],
    success_redefined: {
      title: 'What Success Looks Like Here',
      definition: [
        'Building foundation and understanding of BA General possibilities',
        'Discovering your interests and passions through exploration',
        'Developing skills (discipline, routine, analysis) that help in any path',
        'Creating options for future exploration and decision-making',
      ],
      timeline: 'Year 1: Exploration and foundation, Year 2: Building and clarity, Year 3: Focused preparation',
    },
    success_indicators: [
      'You can maintain consistent study routines',
      'You feel comfortable with structured learning',
      'You enjoy building subject knowledge',
      'You see yourself in structured, stable roles',
      'You understand the trade-offs and accept them',
    ],
  },
  
  // ============================================================================
  // STIMULATION B: ACADEMIC DEPTH PATH (Postgraduation & Academia)
  // ============================================================================
  postgraduation_academia: {
    categoryId: 'postgraduation_academia',
    title: 'Academic Depth Path',
    slides: [
      {
        title: 'What orientation looks like in Year 1',
        year_range: 'Year 1, Months 1-3',
        content: 'Understand what BA General offers. Explore subjects deeply. Discover if you enjoy theoretical learning and research. Build reading and analytical habits.',
      },
      {
        title: 'What exploration looks like in Year 1',
        year_range: 'Year 1, Months 4-6',
        content: 'Explore different subjects in depth. Try independent research projects. Attend academic seminars. Discover if academic depth energizes you.',
      },
      {
        title: 'What foundation building looks like',
        year_range: 'Year 1, Months 7-9',
        content: 'Build research skills and academic writing. Develop deep subject knowledge. Build relationships with professors. Explore MA programs and research opportunities.',
      },
      {
        title: 'Transition to Year 2',
        year_range: 'Year 1, Months 10-12',
        content: 'If academic depth interests you, continue building research skills and subject knowledge. If not, explore other paths. Your analytical skills help in any direction.',
      },
    ],
    orientation_phase: {
      title: 'Orientation Phase (Year 1, Months 1-3)',
      what_orientation_looks_like: [
        'Understanding what BA General means and its possibilities',
        'Exploring subjects deeply, not just superficially',
        'Building reading and analytical habits',
        'Discovering your comfort with theoretical learning',
      ],
      understanding_ba_general: [
        'BA General offers breadth that can lead to academic specialization',
        'You can pursue MA, MPhil, PhD in your area of interest',
        'Academic depth builds expertise and credibility',
        'Research and teaching are valuable career paths',
      ],
      building_basic_habits: [
        'Develop deep reading habits',
        'Practice analytical thinking and questioning',
        'Build note-taking and research skills',
        'Create a reading schedule for academic texts',
      ],
      exploring_subjects: [
        'Go beyond syllabus to explore subjects deeply',
        'Read academic papers and books',
        'Attend classes with curiosity and questioning',
        'Talk to professors about research and academic paths',
      ],
    },
    exploration_phase: {
      title: 'Exploration Phase (Year 1, Months 4-6)',
      what_exploration_looks_like: [
        'Explore different subjects in depth',
        'Try independent research projects',
        'Attend academic seminars and conferences',
        'Discover if academic depth energizes you',
      ],
      trying_different_activities: [
        'Conduct small research projects',
        'Write academic-style essays and papers',
        'Attend seminars and academic talks',
        'Join reading groups or study circles',
      ],
      discovering_interests: [
        'Notice which subjects you want to explore deeper',
        'Identify what research questions interest you',
        'Understand your comfort with abstract thinking',
        'Discover your passion for learning and knowledge',
      ],
      building_connections: [
        'Build relationships with professors',
        'Connect with seniors pursuing academic paths',
        'Join academic societies or research groups',
        'Find mentors in your area of interest',
      ],
      passion_skills_exploration: [
        'Explore if research and learning energize you',
        'Test your comfort with theoretical content',
        'Build reading and analytical skills',
        'Develop academic writing abilities',
      ],
    },
    foundation_building_phase: {
      title: 'Foundation Building Phase (Year 1, Months 7-9)',
      what_foundation_building_looks_like: [
        'Building research skills and academic writing',
        'Developing deep subject knowledge',
        'Building relationships with professors',
        'Exploring MA programs and research opportunities',
      ],
      developing_skills: [
        'Research methods and academic writing',
        'Critical thinking and analysis',
        'Academic reading and comprehension',
        'Presentation and communication of ideas',
      ],
      building_habits: [
        'Regular reading of academic texts',
        'Practice writing academic-style papers',
        'Attend seminars and academic events',
        'Build relationships with academic community',
      ],
      creating_structure: [
        'Create a reading and research schedule',
        'Set up a dedicated study/research space',
        'Build accountability through study groups',
        'Track progress on research projects',
      ],
      passion_skills_development: [
        'Deepen passion for research and learning',
        'Build analytical and research skills',
        'Develop academic writing abilities',
        'Explore teaching and mentoring opportunities',
      ],
    },
    transition_to_year2: {
      title: 'Transition to Year 2',
      what_transition_looks_like: [
        'Carrying forward your research interests',
        'Preparing for deeper academic exploration',
        'Maintaining curiosity while building expertise',
        'Continuing to build academic foundation',
      ],
      carrying_forward_learnings: [
        'Your discovered research interests',
        'Your built reading and analytical skills',
        'Your relationships with professors',
        'Your understanding of academic paths',
      ],
      preparing_for_year2: [
        'Identify 1-2 subjects to explore deeper',
        'Build stronger research foundation',
        'Continue developing academic writing',
        'Maintain curiosity and exploration',
      ],
      maintaining_exploration_mindset: [
        'Remember Year 1 is about discovery',
        'Continue exploring different subjects',
        'Stay open to new research questions',
        'Build on what energizes you intellectually',
      ],
    },
    year1_exploration_activities: [
      'Conduct small independent research projects',
      'Attend academic seminars and conferences',
      'Write academic-style essays and papers',
      'Join reading groups or study circles',
      'Read academic papers and books',
      'Talk to professors about research',
      'Explore MA programs and requirements',
    ],
    foundation_building: [
      'Build research skills and methods',
      'Develop academic writing abilities',
      'Build deep subject knowledge',
      'Develop critical thinking and analysis',
      'Build relationships with professors',
    ],
    interest_testing: [
      'Try independent research for 2-3 months',
      'Assess your comfort with theoretical content',
      'See if academic depth energizes you',
      'Test your patience for long-term learning',
    ],
    passion_skills_alignment: [
      'Research passion aligns with academic paths',
      'Theoretical comfort supports academic depth',
      'Reading and analytical skills are essential',
      'Academic writing skills are valuable',
    ],
    parent_conversation: {
      title: 'Talking to Parents About This Path',
      key_points: [
        'This path builds deep expertise that becomes valuable over time',
        'I\'m exploring academic depth to see if it fits me',
        'The timeline is 2-4 years before income stabilizes',
        'Recognition comes through publications and expertise',
        'Many respected careers grow from academic depth',
        'Year 1 is about exploration, not commitment',
      ],
    },
    reality_check: {
      ideal_scenario: [
        'Year 1: Orientation and exploration',
        'Year 2: Foundation building and deeper exploration',
        'Year 3: MA begins, research deepens',
        'Year 4-5: Research positions or teaching opportunities',
      ],
      reality_check: [
        'Year 1: May need to try different subjects',
        'Year 2: May need to explore different programs',
        'Year 3: Income may be limited initially',
        'Year 4-5: Recognition takes time to build',
      ],
    },
    pivot_points: {
      title: 'What If I Change My Mind?',
      common_pivots: [
        'After Year 1: Move to content/communication (leverage writing and research skills)',
        'After Year 2: Move to policy/NGO (leverage analytical and research skills)',
        'After exploration: Move to management transition (leverage analytical thinking)',
        'Rarely: Complete reset (but research and analytical skills still help)',
      ],
    },
    common_concerns: [
      {
        question: 'Is this too early to decide?',
        answer: 'Year 1 is for exploration, not decision. Try this path, see if it fits. You can always pivot.',
      },
      {
        question: 'What if I don\'t like academic research?',
        answer: 'That\'s valuable information. Your research and analytical skills will help in other paths.',
      },
      {
        question: 'Will I feel stuck?',
        answer: 'Exploration doesn\'t mean commitment. Year 1 is about discovery, not decisions. You can always change direction.',
      },
    ],
    success_redefined: {
      title: 'What Success Looks Like Here',
      definition: [
        'Building foundation and understanding of academic possibilities',
        'Discovering your research interests and passions through exploration',
        'Developing skills (research, analysis, writing) that help in any path',
        'Creating options for future academic or professional exploration',
      ],
      timeline: 'Year 1: Exploration and foundation, Year 2: Building and clarity, Year 3: Focused academic path',
    },
    success_indicators: [
      'You enjoy deep reading and research',
      'You feel energized by academic learning',
      'You can work independently on research',
      'You see yourself in academic or research roles',
      'You understand the timeline and accept it',
    ],
  },
  
  // ============================================================================
  // STIMULATION C: CREATIVE PROFESSIONAL PATH (Content, Writing & Communication)
  // ============================================================================
  content_writing_communication: {
    categoryId: 'content_writing_communication',
    title: 'Creative Professional Path',
    slides: [
      {
        title: 'What orientation looks like in Year 1',
        year_range: 'Year 1, Months 1-3',
        content: 'Understand what BA General offers. Explore writing and expression. Discover if creating content energizes you. Build writing and communication habits.',
      },
      {
        title: 'What exploration looks like in Year 1',
        year_range: 'Year 1, Months 4-6',
        content: 'Try different forms of writing and content creation. Start a blog or create content. Explore different platforms and formats. Discover what expression style fits you.',
      },
      {
        title: 'What foundation building looks like',
        year_range: 'Year 1, Months 7-9',
        content: 'Build writing portfolio. Develop communication skills. Explore different content formats. Build network in content/communication field.',
      },
      {
        title: 'Transition to Year 2',
        year_range: 'Year 1, Months 10-12',
        content: 'If content creation interests you, continue building portfolio and skills. If not, explore other paths. Your communication skills help in any direction.',
      },
    ],
    orientation_phase: {
      title: 'Orientation Phase (Year 1, Months 1-3)',
      what_orientation_looks_like: [
        'Understanding what BA General means and its possibilities',
        'Exploring writing and expression',
        'Building writing and communication habits',
        'Discovering your creative style',
      ],
      understanding_ba_general: [
        'BA General develops communication and expression skills',
        'Writing and content creation are valuable career paths',
        'You can build portfolio while in college',
        'Communication skills help in any field',
      ],
      building_basic_habits: [
        'Develop regular writing practice',
        'Build reading habits across genres',
        'Practice different forms of expression',
        'Create a writing schedule',
      ],
      exploring_subjects: [
        'Explore subjects that inspire your writing',
        'Read widely to develop voice and style',
        'Attend writing workshops or classes',
        'Talk to writers and content creators',
      ],
    },
    exploration_phase: {
      title: 'Exploration Phase (Year 1, Months 4-6)',
      what_exploration_looks_like: [
        'Try different forms of writing and content creation',
        'Start a blog or create content',
        'Explore different platforms and formats',
        'Discover what expression style fits you',
      ],
      trying_different_activities: [
        'Start a blog or write articles',
        'Create videos, podcasts, or other content',
        'Join writing groups or clubs',
        'Participate in content creation challenges',
      ],
      discovering_interests: [
        'Notice what forms of expression energize you',
        'Identify your writing style and voice',
        'Understand your comfort with different platforms',
        'Discover your passion for creating and sharing',
      ],
      building_connections: [
        'Connect with other writers and creators',
        'Join writing communities and groups',
        'Build relationships with mentors',
        'Network in content/communication field',
      ],
      passion_skills_exploration: [
        'Explore if writing and creating energize you',
        'Test your comfort with different formats',
        'Build writing and communication skills',
        'Develop creative expression abilities',
      ],
    },
    foundation_building_phase: {
      title: 'Foundation Building Phase (Year 1, Months 7-9)',
      what_foundation_building_looks_like: [
        'Building writing portfolio',
        'Developing communication skills',
        'Exploring different content formats',
        'Building network in content/communication field',
      ],
      developing_skills: [
        'Writing across different genres and formats',
        'Communication and presentation skills',
        'Content creation and editing',
        'Platform-specific skills (social media, blogs, etc.)',
      ],
      building_habits: [
        'Regular writing practice',
        'Content creation schedule',
        'Reading and learning from other creators',
        'Building and maintaining portfolio',
      ],
      creating_structure: [
        'Create a content creation schedule',
        'Set up platforms and profiles',
        'Build accountability through communities',
        'Track progress and celebrate milestones',
      ],
      passion_skills_development: [
        'Deepen passion for writing and creating',
        'Build writing and communication skills',
        'Develop creative expression abilities',
        'Explore different content formats and platforms',
      ],
    },
    transition_to_year2: {
      title: 'Transition to Year 2',
      what_transition_looks_like: [
        'Carrying forward your writing interests',
        'Preparing for deeper content creation',
        'Maintaining creativity while building skills',
        'Continuing to build portfolio',
      ],
      carrying_forward_learnings: [
        'Your discovered writing style and interests',
        'Your built writing and communication skills',
        'Your portfolio and body of work',
        'Your network and connections',
      ],
      preparing_for_year2: [
        'Identify 1-2 content formats to focus on',
        'Build stronger portfolio in those areas',
        'Continue developing writing skills',
        'Maintain creativity and exploration',
      ],
      maintaining_exploration_mindset: [
        'Remember Year 1 is about discovery',
        'Continue trying new formats and styles',
        'Stay open to new creative directions',
        'Build on what energizes you creatively',
      ],
    },
    year1_exploration_activities: [
      'Start a blog or write articles',
      'Create videos, podcasts, or other content',
      'Join writing groups or clubs',
      'Participate in content creation challenges',
      'Attend writing workshops',
      'Read widely across genres',
      'Network with writers and creators',
    ],
    foundation_building: [
      'Build writing portfolio',
      'Develop communication skills',
      'Explore different content formats',
      'Build network in content field',
      'Develop editing and revision skills',
    ],
    interest_testing: [
      'Try writing regularly for 2-3 months',
      'Assess your comfort with different formats',
      'See if content creation energizes you',
      'Test your patience for building audience',
    ],
    passion_skills_alignment: [
      'Writing passion aligns with content paths',
      'Creative expression supports content creation',
      'Communication skills are essential',
      'Portfolio building is valuable',
    ],
    parent_conversation: {
      title: 'Talking to Parents About This Path',
      key_points: [
        'This path offers creative expression and professional opportunities',
        'I\'m exploring writing and content creation to see if it fits me',
        'I can build portfolio while in college',
        'Communication skills help in any field',
        'Many successful careers grow from content creation',
        'Year 1 is about exploration, not commitment',
      ],
    },
    reality_check: {
      ideal_scenario: [
        'Year 1: Orientation and exploration',
        'Year 2: Foundation building and portfolio development',
        'Year 3: Professional opportunities begin',
        'Year 3-4: Stable income from content/communication',
      ],
      reality_check: [
        'Year 1: May need to try different formats',
        'Year 2: Building audience takes time',
        'Year 3: Income may be inconsistent initially',
        'Year 3-4: Success requires consistent effort',
      ],
    },
    pivot_points: {
      title: 'What If I Change My Mind?',
      common_pivots: [
        'After Year 1: Move to policy/NGO (leverage communication and writing skills)',
        'After Year 2: Move to management transition (leverage content and communication skills)',
        'After exploration: Move to academia (leverage writing and analytical skills)',
        'Rarely: Complete reset (but communication and creative skills still help)',
      ],
    },
    common_concerns: [
      {
        question: 'Is this too early to decide?',
        answer: 'Year 1 is for exploration, not decision. Try this path, see if it fits. You can always pivot.',
      },
      {
        question: 'What if I don\'t like creating content?',
        answer: 'That\'s valuable information. Your communication and creative skills will help in other paths.',
      },
      {
        question: 'Will I feel stuck?',
        answer: 'Exploration doesn\'t mean commitment. Year 1 is about discovery, not decisions. You can always change direction.',
      },
    ],
    success_redefined: {
      title: 'What Success Looks Like Here',
      definition: [
        'Building foundation and understanding of creative professional possibilities',
        'Discovering your creative interests and passions through exploration',
        'Developing skills (writing, communication, creativity) that help in any path',
        'Creating options for future creative or professional exploration',
      ],
      timeline: 'Year 1: Exploration and foundation, Year 2: Building portfolio, Year 3: Professional opportunities',
    },
    success_indicators: [
      'You enjoy writing and creating content',
      'You feel energized by creative expression',
      'You can maintain consistent creation schedule',
      'You see yourself in content/communication roles',
      'You understand the timeline and accept it',
    ],
  },
  
  // ============================================================================
  // STIMULATION D: IMPACT-DRIVEN PATH (Policy, NGO & Development)
  // ============================================================================
  policy_ngo_development: {
    categoryId: 'policy_ngo_development',
    title: 'Impact-Driven Path',
    slides: [
      {
        title: 'What orientation looks like in Year 1',
        year_range: 'Year 1, Months 1-3',
        content: 'Understand what BA General offers. Explore social issues and current affairs. Discover if social impact energizes you. Build awareness and engagement habits.',
      },
      {
        title: 'What exploration looks like in Year 1',
        year_range: 'Year 1, Months 4-6',
        content: 'Volunteer with NGOs or community organizations. Attend policy discussions. Explore field exposure. Discover if ground-level work fits you.',
      },
      {
        title: 'What foundation building looks like',
        year_range: 'Year 1, Months 7-9',
        content: 'Build understanding of social issues. Develop field exposure. Build network in policy/NGO sector. Explore policy research and analysis.',
      },
      {
        title: 'Transition to Year 2',
        year_range: 'Year 1, Months 10-12',
        content: 'If social impact interests you, continue building field exposure and understanding. If not, explore other paths. Your social awareness helps in any direction.',
      },
    ],
    orientation_phase: {
      title: 'Orientation Phase (Year 1, Months 1-3)',
      what_orientation_looks_like: [
        'Understanding what BA General means and its possibilities',
        'Exploring social issues and current affairs',
        'Building awareness and engagement habits',
        'Discovering your interest in social impact',
      ],
      understanding_ba_general: [
        'BA General develops understanding of society and policy',
        'Social sciences prepare you for impact-driven work',
        'You can build field exposure while in college',
        'Social awareness helps in any field',
      ],
      building_basic_habits: [
        'Develop regular reading of current affairs',
        'Build awareness of social issues',
        'Practice critical thinking about policy',
        'Create a schedule for staying informed',
      ],
      exploring_subjects: [
        'Explore subjects related to society and policy',
        'Read about social issues and development',
        'Attend classes with social awareness',
        'Talk to professors about policy and development',
      ],
    },
    exploration_phase: {
      title: 'Exploration Phase (Year 1, Months 4-6)',
      what_exploration_looks_like: [
        'Volunteer with NGOs or community organizations',
        'Attend policy discussions and seminars',
        'Explore field exposure and ground work',
        'Discover if social impact work fits you',
      ],
      trying_different_activities: [
        'Volunteer with local NGOs or community groups',
        'Attend policy discussions and debates',
        'Participate in social awareness campaigns',
        'Join student organizations focused on social issues',
      ],
      discovering_interests: [
        'Notice which social issues engage you most',
        'Identify your comfort with field work',
        'Understand your interest in policy vs ground work',
        'Discover your passion for social change',
      ],
      building_connections: [
        'Connect with people working in NGOs and policy',
        'Build relationships with community leaders',
        'Join networks focused on social impact',
        'Find mentors in policy/development field',
      ],
      passion_skills_exploration: [
        'Explore if social impact energizes you',
        'Test your comfort with field exposure',
        'Build understanding of social issues',
        'Develop policy analysis and research skills',
      ],
    },
    foundation_building_phase: {
      title: 'Foundation Building Phase (Year 1, Months 7-9)',
      what_foundation_building_looks_like: [
        'Building understanding of social issues',
        'Developing field exposure',
        'Building network in policy/NGO sector',
        'Exploring policy research and analysis',
      ],
      developing_skills: [
        'Policy analysis and research',
        'Field work and community engagement',
        'Understanding of social systems',
        'Communication and advocacy',
      ],
      building_habits: [
        'Regular engagement with social issues',
        'Field exposure and volunteering',
        'Reading policy documents and research',
        'Building relationships in the sector',
      ],
      creating_structure: [
        'Create a schedule for volunteering/field work',
        'Set up systems for staying informed',
        'Build accountability through communities',
        'Track progress on projects and learning',
      ],
      passion_skills_development: [
        'Deepen passion for social impact',
        'Build policy analysis and research skills',
        'Develop field work and engagement abilities',
        'Explore advocacy and communication skills',
      ],
    },
    transition_to_year2: {
      title: 'Transition to Year 2',
      what_transition_looks_like: [
        'Carrying forward your social impact interests',
        'Preparing for deeper field exposure',
        'Maintaining engagement while building expertise',
        'Continuing to build network and understanding',
      ],
      carrying_forward_learnings: [
        'Your discovered social impact interests',
        'Your built field exposure and understanding',
        'Your network and connections',
        'Your skills in policy analysis and research',
      ],
      preparing_for_year2: [
        'Identify 1-2 social issues to focus on',
        'Build stronger field exposure',
        'Continue developing policy skills',
        'Maintain engagement and exploration',
      ],
      maintaining_exploration_mindset: [
        'Remember Year 1 is about discovery',
        'Continue exploring different social issues',
        'Stay open to new impact opportunities',
        'Build on what energizes you socially',
      ],
    },
    year1_exploration_activities: [
      'Volunteer with local NGOs or community groups',
      'Attend policy discussions and seminars',
      'Participate in social awareness campaigns',
      'Join student organizations focused on social issues',
      'Read about social issues and development',
      'Talk to people working in NGOs and policy',
      'Explore field exposure opportunities',
    ],
    foundation_building: [
      'Build understanding of social issues',
      'Develop field exposure',
      'Build network in policy/NGO sector',
      'Develop policy analysis skills',
      'Build communication and advocacy skills',
    ],
    interest_testing: [
      'Try volunteering for 2-3 months',
      'Assess your comfort with field work',
      'See if social impact energizes you',
      'Test your patience for long-term change',
    ],
    passion_skills_alignment: [
      'Social impact passion aligns with policy/NGO paths',
      'Field comfort supports ground-level work',
      'Policy interest supports research and analysis',
      'Communication skills are valuable',
    ],
    parent_conversation: {
      title: 'Talking to Parents About This Path',
      key_points: [
        'This path offers meaningful work and social impact',
        'I\'m exploring policy and NGO work to see if it fits me',
        'Field exposure helps build understanding and skills',
        'Social awareness helps in any field',
        'Many respected careers grow from social impact work',
        'Year 1 is about exploration, not commitment',
      ],
    },
    reality_check: {
      ideal_scenario: [
        'Year 1: Orientation and exploration',
        'Year 2: Foundation building and deeper field exposure',
        'Year 3: Policy research or NGO work begins',
        'Year 3-4: Stable impact-driven career',
      ],
      reality_check: [
        'Year 1: May need to try different organizations',
        'Year 2: Field work can be challenging',
        'Year 3: Income may be limited initially',
        'Year 3-4: Impact takes time to build',
      ],
    },
    pivot_points: {
      title: 'What If I Change My Mind?',
      common_pivots: [
        'After Year 1: Move to content/communication (leverage writing and communication skills)',
        'After Year 2: Move to management transition (leverage organizational and people skills)',
        'After exploration: Move to government/public service (leverage policy and social understanding)',
        'Rarely: Complete reset (but social understanding and communication skills still help)',
      ],
    },
    common_concerns: [
      {
        question: 'Is this too early to decide?',
        answer: 'Year 1 is for exploration, not decision. Try this path, see if it fits. You can always pivot.',
      },
      {
        question: 'What if I don\'t like field work?',
        answer: 'That\'s valuable information. Your social understanding and communication skills will help in other paths.',
      },
      {
        question: 'Will I feel stuck?',
        answer: 'Exploration doesn\'t mean commitment. Year 1 is about discovery, not decisions. You can always change direction.',
      },
    ],
    success_redefined: {
      title: 'What Success Looks Like Here',
      definition: [
        'Building foundation and understanding of impact-driven possibilities',
        'Discovering your social interests and passions through exploration',
        'Developing skills (social understanding, communication, impact) that help in any path',
        'Creating options for future social impact or professional exploration',
      ],
      timeline: 'Year 1: Exploration and foundation, Year 2: Field exposure, Year 3: Impact-driven career',
    },
    success_indicators: [
      'You enjoy field work and social engagement',
      'You feel energized by social impact',
      'You can work with communities and people',
      'You see yourself in policy/NGO roles',
      'You understand the challenges and accept them',
    ],
  },
  
  // ============================================================================
  // STIMULATION E: PROFESSIONAL TRANSITION PATH (Management & Transition)
  // ============================================================================
  management_transition: {
    categoryId: 'management_transition',
    title: 'Professional Transition Path',
    slides: [
      {
        title: 'What orientation looks like in Year 1',
        year_range: 'Year 1, Months 1-3',
        content: 'Understand what BA General offers. Explore business and management. Discover if organizing and leading energize you. Build analytical and operational habits.',
      },
      {
        title: 'What exploration looks like in Year 1',
        year_range: 'Year 1, Months 4-6',
        content: 'Explore business and management skills. Take business courses or workshops. Join business clubs. Discover if professional transition fits you.',
      },
      {
        title: 'What foundation building looks like',
        year_range: 'Year 1, Months 7-9',
        content: 'Build business and management skills. Develop analytical and operational abilities. Explore MBA or professional degree options. Build network in business field.',
      },
      {
        title: 'Transition to Year 2',
        year_range: 'Year 1, Months 10-12',
        content: 'If business/management interests you, continue building skills and network. If not, explore other paths. Your analytical and organizational skills help in any direction.',
      },
    ],
    orientation_phase: {
      title: 'Orientation Phase (Year 1, Months 1-3)',
      what_orientation_looks_like: [
        'Understanding what BA General means and its possibilities',
        'Exploring business and management',
        'Building analytical and operational habits',
        'Discovering your interest in professional transition',
      ],
      understanding_ba_general: [
        'BA General develops analytical and communication skills',
        'These skills are valuable in business and management',
        'You can transition to business through MBA or skills',
        'Organizational and leadership skills help in any field',
      ],
      building_basic_habits: [
        'Develop analytical thinking habits',
        'Build organizational and planning skills',
        'Practice problem-solving and decision-making',
        'Create a schedule for skill building',
      ],
      exploring_subjects: [
        'Explore subjects that develop analytical thinking',
        'Read about business and management',
        'Attend business workshops or classes',
        'Talk to people in business and management',
      ],
    },
    exploration_phase: {
      title: 'Exploration Phase (Year 1, Months 4-6)',
      what_exploration_looks_like: [
        'Explore business and management skills',
        'Take business courses or workshops',
        'Join business clubs or organizations',
        'Discover if professional transition fits you',
      ],
      trying_different_activities: [
        'Take online business courses',
        'Join business clubs or societies',
        'Participate in case competitions',
        'Attend business networking events',
      ],
      discovering_interests: [
        'Notice which business areas engage you',
        'Identify your comfort with analytical work',
        'Understand your interest in leadership',
        'Discover your passion for organizing and managing',
      ],
      building_connections: [
        'Connect with people in business and management',
        'Build relationships with business mentors',
        'Join business networks and communities',
        'Find mentors in business field',
      ],
      passion_skills_exploration: [
        'Explore if business and management energize you',
        'Test your comfort with analytical work',
        'Build business and management skills',
        'Develop leadership and organizational abilities',
      ],
    },
    foundation_building_phase: {
      title: 'Foundation Building Phase (Year 1, Months 7-9)',
      what_foundation_building_looks_like: [
        'Building business and management skills',
        'Developing analytical and operational abilities',
        'Exploring MBA or professional degree options',
        'Building network in business field',
      ],
      developing_skills: [
        'Business analysis and strategy',
        'Leadership and team management',
        'Operations and project management',
        'Communication and presentation',
      ],
      building_habits: [
        'Regular learning of business concepts',
        'Practice case analysis and problem-solving',
        'Build network and relationships',
        'Track progress on skill development',
      ],
      creating_structure: [
        'Create a schedule for skill building',
        'Set up systems for learning and practice',
        'Build accountability through communities',
        'Track progress on projects and learning',
      ],
      passion_skills_development: [
        'Deepen passion for business and management',
        'Build analytical and operational skills',
        'Develop leadership and organizational abilities',
        'Explore different business areas and functions',
      ],
    },
    transition_to_year2: {
      title: 'Transition to Year 2',
      what_transition_looks_like: [
        'Carrying forward your business interests',
        'Preparing for deeper skill building',
        'Maintaining growth mindset while building expertise',
        'Continuing to build network and skills',
      ],
      carrying_forward_learnings: [
        'Your discovered business interests',
        'Your built analytical and organizational skills',
        'Your network and connections',
        'Your understanding of business paths',
      ],
      preparing_for_year2: [
        'Identify 1-2 business areas to focus on',
        'Build stronger analytical and operational skills',
        'Continue developing leadership abilities',
        'Maintain growth and exploration mindset',
      ],
      maintaining_exploration_mindset: [
        'Remember Year 1 is about discovery',
        'Continue exploring different business areas',
        'Stay open to new professional opportunities',
        'Build on what energizes you professionally',
      ],
    },
    year1_exploration_activities: [
      'Take online business courses',
      'Join business clubs or societies',
      'Participate in case competitions',
      'Attend business networking events',
      'Read about business and management',
      'Talk to people in business and management',
      'Explore MBA or professional degree options',
    ],
    foundation_building: [
      'Build business and management skills',
      'Develop analytical and operational abilities',
      'Build network in business field',
      'Develop leadership and organizational skills',
      'Explore different business areas',
    ],
    interest_testing: [
      'Try business courses for 2-3 months',
      'Assess your comfort with analytical work',
      'See if business and management energize you',
      'Test your interest in leadership and organizing',
    ],
    passion_skills_alignment: [
      'Organizing passion aligns with management paths',
      'Analytical skills support business transition',
      'Leadership interest supports management roles',
      'Organizational skills are valuable',
    ],
    parent_conversation: {
      title: 'Talking to Parents About This Path',
      key_points: [
        'This path offers professional growth and opportunities',
        'I\'m exploring business and management to see if it fits me',
        'BA General skills are valuable in business',
        'I can transition through MBA or skills building',
        'Many successful careers grow from business transition',
        'Year 1 is about exploration, not commitment',
      ],
    },
    reality_check: {
      ideal_scenario: [
        'Year 1: Orientation and exploration',
        'Year 2: Foundation building and skill development',
        'Year 3: MBA or professional opportunities begin',
        'Year 3-4: Stable business/management career',
      ],
      reality_check: [
        'Year 1: May need to try different business areas',
        'Year 2: Skill building takes time and effort',
        'Year 3: MBA may require preparation and investment',
        'Year 3-4: Success requires consistent skill building',
      ],
    },
    pivot_points: {
      title: 'What If I Change My Mind?',
      common_pivots: [
        'After Year 1: Move to content/communication (leverage communication and organizational skills)',
        'After Year 2: Move to policy/NGO (leverage analytical and people skills)',
        'After exploration: Move to government/public service (leverage organizational and analytical skills)',
        'Rarely: Complete reset (but business and organizational skills still help)',
      ],
    },
    common_concerns: [
      {
        question: 'Is this too early to decide?',
        answer: 'Year 1 is for exploration, not decision. Try this path, see if it fits. You can always pivot.',
      },
      {
        question: 'What if I don\'t like business and management?',
        answer: 'That\'s valuable information. Your analytical and organizational skills will help in other paths.',
      },
      {
        question: 'Will I feel stuck?',
        answer: 'Exploration doesn\'t mean commitment. Year 1 is about discovery, not decisions. You can always change direction.',
      },
    ],
    success_redefined: {
      title: 'What Success Looks Like Here',
      definition: [
        'Building foundation and understanding of business and management possibilities',
        'Discovering your business interests and passions through exploration',
        'Developing skills (analytical, organizational, leadership) that help in any path',
        'Creating options for future business or professional exploration',
      ],
      timeline: 'Year 1: Exploration and foundation, Year 2: Skill building, Year 3: Professional transition',
    },
    success_indicators: [
      'You enjoy analytical and organizational work',
      'You feel energized by business and management',
      'You can lead and organize effectively',
      'You see yourself in business/management roles',
      'You understand the requirements and accept them',
    ],
  },
};

// Helper function to get simulation for a category
export function getSimulationForCategory(categoryId: BAY1CategoryId): BAY1Simulation {
  return BA_Y1_SIMULATIONS[categoryId];
}

// Helper function to get all relevant simulations
export function getRelevantSimulations(
  categories: Array<{ id: BAY1CategoryId; alignmentScore: number }>
): BAY1Simulation[] {
  return categories
    .sort((a, b) => b.alignmentScore - a.alignmentScore)
    .slice(0, 3)
    .map(cat => BA_Y1_SIMULATIONS[cat.id]);
}


