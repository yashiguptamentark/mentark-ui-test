/**
 * MENTARK — JMC YEAR 1 (CONTENT)
 * 
 * Enhanced stimulation content for Journalism & Mass Communication Year 1 with:
 * - Orientation phase guidance (discovering media)
 * - Exploration phase (trying different formats)
 * - Foundation building phase (building skills)
 * - Transition to Year 2
 * - Passion & skills focus
 * - Parent conversation points
 * - Pivot points
 * - Common concerns
 * - Success redefined
 * 
 * Year 1 Framing: Discovery, permission-giving, exploration-focused (not decision-focused)
 */

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export type JMCY1CategoryId = 
  | 'journalism_news'
  | 'content_digital'
  | 'pr_corporate'
  | 'policy_development'
  | 'academic_media';

export interface JMCY1Slide {
  title: string;
  year_range: string;
  content: string;
}

export interface JMCY1OrientationPhase {
  title: string;
  what_orientation_looks_like: string[];
  understanding_jmc: string[];
  building_basic_habits: string[];
  exploring_media: string[];
}

export interface JMCY1ExplorationPhase {
  title: string;
  what_exploration_looks_like: string[];
  trying_different_activities: string[];
  discovering_interests: string[];
  building_connections: string[];
  passion_skills_exploration: string[];
}

export interface JMCY1FoundationPhase {
  title: string;
  what_foundation_building_looks_like: string[];
  developing_skills: string[];
  building_habits: string[];
  creating_structure: string[];
  passion_skills_development: string[];
}

export interface JMCY1TransitionPhase {
  title: string;
  what_transition_looks_like: string[];
  carrying_forward_learnings: string[];
  preparing_for_year2: string[];
  maintaining_exploration_mindset: string[];
}

export interface JMCY1ParentConversation {
  title: string;
  key_points: string[];
}

export interface JMCY1RealityCheck {
  ideal_scenario: string[];
  reality_check: string[];
}

export interface JMCY1PivotPoints {
  title: string;
  common_pivots: string[];
}

export interface JMCY1CommonConcern {
  question: string;
  answer: string;
}

export interface JMCY1SuccessRedefined {
  title: string;
  definition: string[];
  timeline: string;
}

export interface JMCY1Simulation {
  categoryId: JMCY1CategoryId;
  title: string;
  slides: JMCY1Slide[];
  orientation_phase: JMCY1OrientationPhase;
  exploration_phase: JMCY1ExplorationPhase;
  foundation_building_phase: JMCY1FoundationPhase;
  transition_to_year2: JMCY1TransitionPhase;
  year1_exploration_activities: string[];
  foundation_building: string[];
  interest_testing: string[];
  passion_skills_alignment: string[];
  parent_conversation: JMCY1ParentConversation;
  reality_check: JMCY1RealityCheck;
  pivot_points: JMCY1PivotPoints;
  common_concerns: JMCY1CommonConcern[];
  success_redefined: JMCY1SuccessRedefined;
  success_indicators: string[];
}

// =====================================================
// STIMULATION DEFINITIONS
// =====================================================

export const JMC_Y1_SIMULATIONS: Record<JMCY1CategoryId, JMCY1Simulation> = {
  // ============================================================================
  // STIMULATION A: JOURNALISM & NEWS PATH
  // ============================================================================
  journalism_news: {
    categoryId: 'journalism_news',
    title: 'Journalism & News Discovery Path',
    slides: [
      {
        title: 'What orientation looks like in Year 1',
        year_range: 'Year 1, Months 1-3',
        content: 'Understand what JMC offers. Explore news and current affairs. Discover if storytelling and reporting interest you. Build reading and awareness habits.',
      },
      {
        title: 'What exploration looks like in Year 1',
        year_range: 'Year 1, Months 4-6',
        content: 'Try writing news stories. Attend journalism workshops. Explore college media. Discover if field reporting or desk writing fits you better.',
      },
      {
        title: 'What foundation building looks like',
        year_range: 'Year 1, Months 7-9',
        content: 'Build writing skills and news sense. Develop source building. Practice different journalism formats. Start building a small portfolio.',
      },
      {
        title: 'Transition to Year 2',
        year_range: 'Year 1, Months 10-12',
        content: 'If journalism interests you, continue building portfolio and skills. If not, explore other media paths. Your writing and awareness skills help in any direction.',
      },
    ],
    orientation_phase: {
      title: 'Orientation Phase (Year 1, Months 1-3)',
      what_orientation_looks_like: [
        'Understanding what JMC means and its media possibilities',
        'Exploring news consumption and current affairs',
        'Building reading and awareness habits',
        'Discovering your interest in storytelling and reporting',
      ],
      understanding_jmc: [
        'JMC offers diverse career paths in media and communication',
        'Journalism is one path among many in the media field',
        'You can explore different formats before choosing',
        'Writing and communication skills help in any media career',
      ],
      building_basic_habits: [
        'Develop daily news reading habits',
        'Practice writing regularly',
        'Build awareness of current affairs',
        'Start observing how stories are told',
      ],
      exploring_media: [
        'Consume different types of news content',
        'Notice what kind of stories engage you',
        'Attend classes with curiosity about media',
        'Talk to seniors about their journalism experiences',
      ],
    },
    exploration_phase: {
      title: 'Exploration Phase (Year 1, Months 4-6)',
      what_exploration_looks_like: [
        'Try writing news stories for college media',
        'Attend journalism workshops or seminars',
        'Explore field reporting vs desk writing',
        'Discover if news work energizes you',
      ],
      trying_different_activities: [
        'Write for college newspaper or magazine',
        'Try field reporting on campus events',
        'Experiment with different story formats',
        'Join journalism or media clubs',
      ],
      discovering_interests: [
        'Notice if breaking news excites you',
        'Identify your comfort with deadline pressure',
        'Understand your interest in investigation vs features',
        'Discover your passion for uncovering stories',
      ],
      building_connections: [
        'Connect with journalism seniors and faculty',
        'Build relationships with working journalists',
        'Join journalism student networks',
        'Find mentors in the news industry',
      ],
      passion_skills_exploration: [
        'Explore if news reporting energizes you',
        'Test your comfort with public interaction',
        'Build writing and interview skills',
        'Develop news sense and awareness',
      ],
    },
    foundation_building_phase: {
      title: 'Foundation Building Phase (Year 1, Months 7-9)',
      what_foundation_building_looks_like: [
        'Building consistent writing practice',
        'Developing news sense and source building',
        'Practicing different journalism formats',
        'Starting to build a small portfolio',
      ],
      developing_skills: [
        'News writing and reporting',
        'Interview and source building',
        'Research and fact-checking',
        'Understanding media ethics',
      ],
      building_habits: [
        'Daily news consumption and analysis',
        'Regular writing practice',
        'Following industry developments',
        'Maintaining portfolio of work',
      ],
      creating_structure: [
        'Create a news reading schedule',
        'Set up a writing practice routine',
        'Build accountability through peer review',
        'Track progress on portfolio building',
      ],
      passion_skills_development: [
        'Deepen interest in news and storytelling',
        'Build writing and reporting skills',
        'Develop source building abilities',
        'Explore different journalism beats',
      ],
    },
    transition_to_year2: {
      title: 'Transition to Year 2',
      what_transition_looks_like: [
        'Carrying forward your journalism interests',
        'Preparing for deeper reporting experience',
        'Maintaining curiosity while building focus',
        'Continuing portfolio building',
      ],
      carrying_forward_learnings: [
        'Your discovered journalism interests',
        'Your built writing and reporting skills',
        'Your portfolio and published work',
        'Your network and connections',
      ],
      preparing_for_year2: [
        'Identify 1-2 journalism areas to explore deeper',
        'Build stronger portfolio in those areas',
        'Continue developing reporting skills',
        'Maintain exploration mindset',
      ],
      maintaining_exploration_mindset: [
        'Remember Year 1 is about discovery',
        'Continue trying different story formats',
        'Stay open to new journalism beats',
        'Build on what energizes you',
      ],
    },
    year1_exploration_activities: [
      'Write for college newspaper or magazine',
      'Attend journalism workshops',
      'Try field reporting on campus events',
      'Join journalism clubs',
      'Read different news publications',
      'Talk to working journalists',
      'Explore internship possibilities',
    ],
    foundation_building: [
      'Build writing portfolio',
      'Develop news sense',
      'Build source network',
      'Practice interview skills',
      'Understand media ethics',
    ],
    interest_testing: [
      'Try news writing for 2-3 months',
      'Assess your comfort with deadlines',
      'See if news work energizes you',
      'Test your interest in public affairs',
    ],
    passion_skills_alignment: [
      'Curiosity aligns with journalism',
      'Writing passion supports news work',
      'Public awareness interest helps',
      'Communication skills are essential',
    ],
    parent_conversation: {
      title: 'Talking to Parents About This Path',
      key_points: [
        'Journalism offers meaningful work in storytelling and public awareness',
        'I\'m exploring news reporting to see if it fits me',
        'I can build portfolio and skills while in college',
        'Writing and communication skills help in any media career',
        'Many successful careers grow from journalism foundation',
        'Year 1 is about exploration, not commitment',
      ],
    },
    reality_check: {
      ideal_scenario: [
        'Year 1: Orientation and exploration',
        'Year 2: Foundation building and deeper exposure',
        'Year 3: Internships and professional experience',
        'Post-graduation: Entry-level journalism positions',
      ],
      reality_check: [
        'Year 1: May need to try different formats',
        'Year 2: Building resilience takes time',
        'Year 3: Industry is competitive',
        'Post-graduation: Initial income may be modest',
      ],
    },
    pivot_points: {
      title: 'What If I Change My Mind?',
      common_pivots: [
        'After Year 1: Move to content creation (leverage writing skills)',
        'After Year 2: Move to PR/corporate (leverage communication skills)',
        'After exploration: Move to policy communication (leverage research skills)',
        'Rarely: Complete reset (but writing and awareness skills still help)',
      ],
    },
    common_concerns: [
      {
        question: 'Is this too early to decide?',
        answer: 'Year 1 is for exploration, not decision. Try journalism, see if it fits. You can always pivot.',
      },
      {
        question: 'What if I don\'t like deadline pressure?',
        answer: 'That\'s valuable information. Your writing skills will help in other media paths with different pace.',
      },
      {
        question: 'Will I feel stuck?',
        answer: 'Exploration doesn\'t mean commitment. Year 1 is about discovery, not decisions. You can always change direction.',
      },
    ],
    success_redefined: {
      title: 'What Success Looks Like Here',
      definition: [
        'Building foundation and understanding of journalism possibilities',
        'Discovering your journalism interests through exploration',
        'Developing skills (writing, reporting, awareness) that help in any media path',
        'Creating options for future journalism or media exploration',
      ],
      timeline: 'Year 1: Exploration and foundation, Year 2: Building and clarity, Year 3: Professional exposure',
    },
    success_indicators: [
      'You enjoy news writing and reporting',
      'You feel energized by storytelling',
      'You can handle deadline pressure',
      'You see yourself in journalism roles',
      'You understand the challenges and accept them',
    ],
  },

  // ============================================================================
  // STIMULATION B: CONTENT & DIGITAL CREATION PATH
  // ============================================================================
  content_digital: {
    categoryId: 'content_digital',
    title: 'Content & Digital Creation Discovery Path',
    slides: [
      {
        title: 'What orientation looks like in Year 1',
        year_range: 'Year 1, Months 1-3',
        content: 'Understand what JMC offers. Explore different content formats. Discover if creating digital content energizes you. Build creative habits.',
      },
      {
        title: 'What exploration looks like in Year 1',
        year_range: 'Year 1, Months 4-6',
        content: 'Try different content formats (video, audio, writing). Start a blog or social media presence. Explore what platforms resonate with you.',
      },
      {
        title: 'What foundation building looks like',
        year_range: 'Year 1, Months 7-9',
        content: 'Build content creation skills. Develop consistency in creating. Learn basic tools and platforms. Start building an audience.',
      },
      {
        title: 'Transition to Year 2',
        year_range: 'Year 1, Months 10-12',
        content: 'If content creation interests you, continue building skills and portfolio. If not, explore other paths. Your creative skills help in any media direction.',
      },
    ],
    orientation_phase: {
      title: 'Orientation Phase (Year 1, Months 1-3)',
      what_orientation_looks_like: [
        'Understanding what JMC means and its content possibilities',
        'Exploring different content formats (video, audio, text, visual)',
        'Building creative habits and curiosity',
        'Discovering your interest in digital expression',
      ],
      understanding_jmc: [
        'JMC prepares you for diverse content creation careers',
        'Digital content is a growing field with many opportunities',
        'You can explore different formats before focusing',
        'Creative skills are valuable in any media career',
      ],
      building_basic_habits: [
        'Consume diverse content across platforms',
        'Practice creating in different formats',
        'Build observation and creative thinking habits',
        'Start noticing what content resonates with you',
      ],
      exploring_media: [
        'Explore different content platforms',
        'Notice what kind of content you enjoy creating',
        'Attend classes with curiosity about creative expression',
        'Talk to content creators about their journey',
      ],
    },
    exploration_phase: {
      title: 'Exploration Phase (Year 1, Months 4-6)',
      what_exploration_looks_like: [
        'Try different content formats (video, audio, writing)',
        'Start a blog, YouTube channel, or podcast',
        'Explore social media platforms',
        'Discover what creative expression fits you',
      ],
      trying_different_activities: [
        'Create videos for YouTube or Instagram',
        'Start a blog or newsletter',
        'Experiment with podcasts or audio content',
        'Try visual content and design',
      ],
      discovering_interests: [
        'Notice which formats feel natural',
        'Identify your creative strengths',
        'Understand your comfort with different platforms',
        'Discover your passion for creating and sharing',
      ],
      building_connections: [
        'Connect with other content creators',
        'Join content creation communities',
        'Build relationships with mentors',
        'Network in the digital media space',
      ],
      passion_skills_exploration: [
        'Explore if content creation energizes you',
        'Test your comfort with different formats',
        'Build creative and technical skills',
        'Develop consistency in creating',
      ],
    },
    foundation_building_phase: {
      title: 'Foundation Building Phase (Year 1, Months 7-9)',
      what_foundation_building_looks_like: [
        'Building content creation consistency',
        'Developing skills in chosen formats',
        'Learning tools and platforms',
        'Starting to build an audience',
      ],
      developing_skills: [
        'Content creation and editing',
        'Platform-specific skills',
        'Audience understanding and engagement',
        'Basic analytics and measurement',
      ],
      building_habits: [
        'Regular content creation schedule',
        'Learning from other creators',
        'Engaging with audience feedback',
        'Maintaining creative momentum',
      ],
      creating_structure: [
        'Create a content calendar',
        'Set up workflow for creation',
        'Build accountability through communities',
        'Track progress and growth',
      ],
      passion_skills_development: [
        'Deepen passion for content creation',
        'Build technical and creative skills',
        'Develop understanding of platforms',
        'Explore monetization possibilities',
      ],
    },
    transition_to_year2: {
      title: 'Transition to Year 2',
      what_transition_looks_like: [
        'Carrying forward your content creation interests',
        'Preparing for deeper skill building',
        'Maintaining creativity while building focus',
        'Continuing to grow audience',
      ],
      carrying_forward_learnings: [
        'Your discovered content creation style',
        'Your built technical and creative skills',
        'Your portfolio and body of work',
        'Your audience and network',
      ],
      preparing_for_year2: [
        'Identify 1-2 formats to focus on',
        'Build stronger skills in those areas',
        'Continue developing portfolio',
        'Maintain creative exploration',
      ],
      maintaining_exploration_mindset: [
        'Remember Year 1 is about discovery',
        'Continue trying new formats and styles',
        'Stay open to platform changes',
        'Build on what resonates with audience',
      ],
    },
    year1_exploration_activities: [
      'Create videos for YouTube or Instagram',
      'Start a blog or newsletter',
      'Experiment with podcasts',
      'Try visual content and design',
      'Explore different platforms',
      'Learn basic editing tools',
      'Engage with content creator communities',
    ],
    foundation_building: [
      'Build content creation portfolio',
      'Develop technical skills',
      'Build audience engagement',
      'Learn platform algorithms',
      'Develop consistency in creating',
    ],
    interest_testing: [
      'Try content creation for 2-3 months',
      'Assess your comfort with different formats',
      'See if creating energizes you',
      'Test your consistency in output',
    ],
    passion_skills_alignment: [
      'Creativity aligns with content creation',
      'Technical curiosity supports skill building',
      'Audience interest helps growth',
      'Consistency is key to success',
    ],
    parent_conversation: {
      title: 'Talking to Parents About This Path',
      key_points: [
        'Content creation is a growing field with real career opportunities',
        'I\'m exploring digital content to see what formats fit me',
        'I can build portfolio and audience while in college',
        'Creative and technical skills help in any media career',
        'Many successful careers grow from content creation',
        'Year 1 is about exploration, not commitment',
      ],
    },
    reality_check: {
      ideal_scenario: [
        'Year 1: Orientation and exploration',
        'Year 2: Foundation building and audience growth',
        'Year 3: Monetization or professional opportunities',
        'Post-graduation: Full-time content career or media roles',
      ],
      reality_check: [
        'Year 1: May need to try different formats',
        'Year 2: Growth takes consistent effort',
        'Year 3: Income may be inconsistent initially',
        'Post-graduation: Success requires persistence',
      ],
    },
    pivot_points: {
      title: 'What If I Change My Mind?',
      common_pivots: [
        'After Year 1: Move to journalism (leverage writing and video skills)',
        'After Year 2: Move to PR/corporate (leverage content and communication skills)',
        'After exploration: Move to marketing (leverage platform and audience skills)',
        'Rarely: Complete reset (but creative and technical skills still help)',
      ],
    },
    common_concerns: [
      {
        question: 'Is this too early to decide?',
        answer: 'Year 1 is for exploration, not decision. Try content creation, see if it fits. You can always pivot.',
      },
      {
        question: 'What if I can\'t build an audience?',
        answer: 'That\'s part of learning. Your content skills are valuable even without large audiences - they help in any media role.',
      },
      {
        question: 'Will I feel stuck?',
        answer: 'Exploration doesn\'t mean commitment. Year 1 is about discovery, not decisions. You can always change direction.',
      },
    ],
    success_redefined: {
      title: 'What Success Looks Like Here',
      definition: [
        'Building foundation and understanding of content creation possibilities',
        'Discovering your creative style through exploration',
        'Developing skills (creativity, technical, consistency) that help in any media path',
        'Creating options for future content or media exploration',
      ],
      timeline: 'Year 1: Exploration and foundation, Year 2: Building and growth, Year 3: Professional opportunities',
    },
    success_indicators: [
      'You enjoy creating and sharing content',
      'You feel energized by creative expression',
      'You can maintain consistent output',
      'You see yourself in content creation roles',
      'You understand the journey and accept it',
    ],
  },

  // ============================================================================
  // STIMULATION C: PR & CORPORATE COMMUNICATION PATH
  // ============================================================================
  pr_corporate: {
    categoryId: 'pr_corporate',
    title: 'PR & Corporate Communication Discovery Path',
    slides: [
      {
        title: 'What orientation looks like in Year 1',
        year_range: 'Year 1, Months 1-3',
        content: 'Understand what JMC offers. Explore PR and corporate communication. Discover if structured communication interests you. Build professional communication habits.',
      },
      {
        title: 'What exploration looks like in Year 1',
        year_range: 'Year 1, Months 4-6',
        content: 'Explore event management. Practice press release writing. Learn about brand communication. Discover if strategic communication fits you.',
      },
      {
        title: 'What foundation building looks like',
        year_range: 'Year 1, Months 7-9',
        content: 'Build professional writing skills. Develop event coordination abilities. Understand media relations basics. Build network in PR field.',
      },
      {
        title: 'Transition to Year 2',
        year_range: 'Year 1, Months 10-12',
        content: 'If PR interests you, continue building skills and network. If not, explore other paths. Your communication and organizational skills help in any direction.',
      },
    ],
    orientation_phase: {
      title: 'Orientation Phase (Year 1, Months 1-3)',
      what_orientation_looks_like: [
        'Understanding what JMC means and its PR possibilities',
        'Exploring corporate communication and PR basics',
        'Building professional communication habits',
        'Discovering your interest in strategic communication',
      ],
      understanding_jmc: [
        'JMC prepares you for PR and corporate communication careers',
        'PR offers structured career paths with stability',
        'You can explore different aspects before choosing',
        'Communication skills are valuable in corporate settings',
      ],
      building_basic_habits: [
        'Develop professional writing habits',
        'Build awareness of corporate communication',
        'Practice clear and concise expression',
        'Start observing brand communication',
      ],
      exploring_media: [
        'Explore how brands communicate',
        'Notice PR campaigns and media coverage',
        'Attend classes with interest in strategic communication',
        'Talk to PR professionals about their work',
      ],
    },
    exploration_phase: {
      title: 'Exploration Phase (Year 1, Months 4-6)',
      what_exploration_looks_like: [
        'Help organize college events',
        'Practice press release and corporate writing',
        'Learn about brand and corporate communication',
        'Discover if strategic communication fits you',
      ],
      trying_different_activities: [
        'Organize or help with college events',
        'Write press releases for college activities',
        'Practice professional email communication',
        'Join organizing committees',
      ],
      discovering_interests: [
        'Notice if organizing and coordinating engage you',
        'Identify your comfort with professional communication',
        'Understand your interest in brand building',
        'Discover your passion for strategic messaging',
      ],
      building_connections: [
        'Connect with PR professionals',
        'Build relationships with corporate communicators',
        'Join PR student networks',
        'Find mentors in the PR industry',
      ],
      passion_skills_exploration: [
        'Explore if PR work energizes you',
        'Test your comfort with professional environments',
        'Build writing and communication skills',
        'Develop organizational abilities',
      ],
    },
    foundation_building_phase: {
      title: 'Foundation Building Phase (Year 1, Months 7-9)',
      what_foundation_building_looks_like: [
        'Building professional writing skills',
        'Developing event coordination abilities',
        'Understanding media relations basics',
        'Building network in PR field',
      ],
      developing_skills: [
        'Professional and corporate writing',
        'Event planning and coordination',
        'Media relations basics',
        'Stakeholder communication',
      ],
      building_habits: [
        'Regular professional writing practice',
        'Following PR industry news',
        'Building professional network',
        'Maintaining organized work style',
      ],
      creating_structure: [
        'Create professional writing samples',
        'Set up systems for event coordination',
        'Build accountability through projects',
        'Track progress on skill building',
      ],
      passion_skills_development: [
        'Deepen interest in PR and corporate communication',
        'Build professional communication skills',
        'Develop organizational abilities',
        'Explore different PR specializations',
      ],
    },
    transition_to_year2: {
      title: 'Transition to Year 2',
      what_transition_looks_like: [
        'Carrying forward your PR interests',
        'Preparing for deeper professional exposure',
        'Maintaining learning while building focus',
        'Continuing to build network',
      ],
      carrying_forward_learnings: [
        'Your discovered PR interests',
        'Your built communication and organizational skills',
        'Your portfolio of professional work',
        'Your network and connections',
      ],
      preparing_for_year2: [
        'Identify specific PR areas to explore',
        'Build stronger professional portfolio',
        'Continue developing communication skills',
        'Maintain exploration mindset',
      ],
      maintaining_exploration_mindset: [
        'Remember Year 1 is about discovery',
        'Continue trying different PR activities',
        'Stay open to different corporate roles',
        'Build on what fits your style',
      ],
    },
    year1_exploration_activities: [
      'Organize college events',
      'Write press releases',
      'Practice professional communication',
      'Join organizing committees',
      'Attend PR workshops',
      'Network with PR professionals',
      'Explore agency vs corporate PR',
    ],
    foundation_building: [
      'Build professional writing portfolio',
      'Develop event coordination skills',
      'Build PR industry network',
      'Learn media relations basics',
      'Develop stakeholder management skills',
    ],
    interest_testing: [
      'Try PR activities for 2-3 months',
      'Assess your comfort with professional environments',
      'See if strategic communication energizes you',
      'Test your organizational abilities',
    ],
    passion_skills_alignment: [
      'Organization passion aligns with PR',
      'Professional communication supports corporate work',
      'Strategic thinking helps in PR planning',
      'Networking skills are valuable',
    ],
    parent_conversation: {
      title: 'Talking to Parents About This Path',
      key_points: [
        'PR offers structured career paths with good stability',
        'I\'m exploring corporate communication to see if it fits me',
        'I can build professional skills while in college',
        'Communication skills help in any corporate career',
        'Many successful careers grow from PR foundation',
        'Year 1 is about exploration, not commitment',
      ],
    },
    reality_check: {
      ideal_scenario: [
        'Year 1: Orientation and exploration',
        'Year 2: Foundation building and internships',
        'Year 3: Professional experience and placement prep',
        'Post-graduation: Entry-level PR positions',
      ],
      reality_check: [
        'Year 1: May need to try different aspects',
        'Year 2: Corporate culture adjustment takes time',
        'Year 3: Competition for good positions',
        'Post-graduation: Initial roles may be entry-level',
      ],
    },
    pivot_points: {
      title: 'What If I Change My Mind?',
      common_pivots: [
        'After Year 1: Move to journalism (leverage writing and communication skills)',
        'After Year 2: Move to content creation (leverage communication and strategy skills)',
        'After exploration: Move to marketing (leverage brand and strategic skills)',
        'Rarely: Complete reset (but professional communication skills still help)',
      ],
    },
    common_concerns: [
      {
        question: 'Is this too early to decide?',
        answer: 'Year 1 is for exploration, not decision. Try PR activities, see if it fits. You can always pivot.',
      },
      {
        question: 'What if I don\'t like corporate environments?',
        answer: 'That\'s valuable information. Your communication and organizational skills will help in other media paths.',
      },
      {
        question: 'Will I feel stuck?',
        answer: 'Exploration doesn\'t mean commitment. Year 1 is about discovery, not decisions. You can always change direction.',
      },
    ],
    success_redefined: {
      title: 'What Success Looks Like Here',
      definition: [
        'Building foundation and understanding of PR possibilities',
        'Discovering your PR interests through exploration',
        'Developing skills (communication, organization, strategy) that help in any path',
        'Creating options for future PR or corporate exploration',
      ],
      timeline: 'Year 1: Exploration and foundation, Year 2: Building and internships, Year 3: Professional exposure',
    },
    success_indicators: [
      'You enjoy professional communication',
      'You feel comfortable in organized environments',
      'You can coordinate events and activities',
      'You see yourself in PR/corporate roles',
      'You understand the structure and accept it',
    ],
  },

  // ============================================================================
  // STIMULATION D: POLICY & DEVELOPMENT COMMUNICATION PATH
  // ============================================================================
  policy_development: {
    categoryId: 'policy_development',
    title: 'Policy & Development Communication Discovery Path',
    slides: [
      {
        title: 'What orientation looks like in Year 1',
        year_range: 'Year 1, Months 1-3',
        content: 'Understand what JMC offers. Explore social issues and policy. Discover if development communication interests you. Build awareness and engagement habits.',
      },
      {
        title: 'What exploration looks like in Year 1',
        year_range: 'Year 1, Months 4-6',
        content: 'Volunteer with NGOs or social organizations. Explore policy discussions. Learn about development communication. Discover if impact-driven work fits you.',
      },
      {
        title: 'What foundation building looks like',
        year_range: 'Year 1, Months 7-9',
        content: 'Build understanding of social issues. Develop research and writing skills. Explore policy analysis. Build network in development sector.',
      },
      {
        title: 'Transition to Year 2',
        year_range: 'Year 1, Months 10-12',
        content: 'If development communication interests you, continue building skills and exposure. If not, explore other paths. Your social awareness helps in any direction.',
      },
    ],
    orientation_phase: {
      title: 'Orientation Phase (Year 1, Months 1-3)',
      what_orientation_looks_like: [
        'Understanding what JMC means and its development communication possibilities',
        'Exploring social issues and policy discussions',
        'Building awareness and engagement habits',
        'Discovering your interest in impact-driven work',
      ],
      understanding_jmc: [
        'JMC prepares you for development and policy communication',
        'Development communication offers meaningful work',
        'You can explore different social issues before choosing',
        'Research and communication skills are valuable',
      ],
      building_basic_habits: [
        'Develop awareness of social issues',
        'Build reading habits around development',
        'Practice analytical thinking about policy',
        'Start engaging with social discussions',
      ],
      exploring_media: [
        'Explore development and policy content',
        'Notice how social issues are communicated',
        'Attend classes with interest in social impact',
        'Talk to people working in development sector',
      ],
    },
    exploration_phase: {
      title: 'Exploration Phase (Year 1, Months 4-6)',
      what_exploration_looks_like: [
        'Volunteer with NGOs or social organizations',
        'Attend policy discussions and seminars',
        'Explore field exposure in social issues',
        'Discover if impact-driven work fits you',
      ],
      trying_different_activities: [
        'Volunteer with local NGOs',
        'Attend policy and development seminars',
        'Participate in social awareness campaigns',
        'Join student organizations focused on social issues',
      ],
      discovering_interests: [
        'Notice which social issues engage you most',
        'Identify your comfort with field work',
        'Understand your interest in research vs action',
        'Discover your passion for social change',
      ],
      building_connections: [
        'Connect with people in development sector',
        'Build relationships with NGO workers',
        'Join networks focused on social impact',
        'Find mentors in development communication',
      ],
      passion_skills_exploration: [
        'Explore if development work energizes you',
        'Test your comfort with social engagement',
        'Build research and communication skills',
        'Develop understanding of policy processes',
      ],
    },
    foundation_building_phase: {
      title: 'Foundation Building Phase (Year 1, Months 7-9)',
      what_foundation_building_looks_like: [
        'Building understanding of social issues',
        'Developing research and writing skills',
        'Exploring policy analysis',
        'Building network in development sector',
      ],
      developing_skills: [
        'Research and policy analysis',
        'Development communication',
        'Social issue understanding',
        'Stakeholder engagement',
      ],
      building_habits: [
        'Regular engagement with social issues',
        'Reading policy and development content',
        'Building relationships in sector',
        'Practicing analytical writing',
      ],
      creating_structure: [
        'Create schedule for volunteering',
        'Set up systems for staying informed',
        'Build accountability through communities',
        'Track progress on projects',
      ],
      passion_skills_development: [
        'Deepen passion for social impact',
        'Build research and communication skills',
        'Develop field engagement abilities',
        'Explore different development areas',
      ],
    },
    transition_to_year2: {
      title: 'Transition to Year 2',
      what_transition_looks_like: [
        'Carrying forward your development communication interests',
        'Preparing for deeper field exposure',
        'Maintaining engagement while building expertise',
        'Continuing to build network',
      ],
      carrying_forward_learnings: [
        'Your discovered social impact interests',
        'Your built research and communication skills',
        'Your field exposure and understanding',
        'Your network and connections',
      ],
      preparing_for_year2: [
        'Identify 1-2 social issues to focus on',
        'Build stronger research foundation',
        'Continue developing communication skills',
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
      'Volunteer with local NGOs',
      'Attend policy discussions',
      'Participate in social campaigns',
      'Join social issue organizations',
      'Read about development communication',
      'Talk to development professionals',
      'Explore field exposure opportunities',
    ],
    foundation_building: [
      'Build understanding of social issues',
      'Develop research and writing skills',
      'Build network in development sector',
      'Develop policy analysis skills',
      'Build field engagement experience',
    ],
    interest_testing: [
      'Try volunteering for 2-3 months',
      'Assess your comfort with field work',
      'See if social impact energizes you',
      'Test your patience for long-term change',
    ],
    passion_skills_alignment: [
      'Social impact passion aligns with development work',
      'Research interest supports policy analysis',
      'Communication skills are essential',
      'Field comfort supports engagement',
    ],
    parent_conversation: {
      title: 'Talking to Parents About This Path',
      key_points: [
        'Development communication offers meaningful impact-driven work',
        'I\'m exploring policy and NGO work to see if it fits me',
        'Field exposure helps build understanding and skills',
        'Research and communication skills help in any field',
        'Many respected careers grow from development communication',
        'Year 1 is about exploration, not commitment',
      ],
    },
    reality_check: {
      ideal_scenario: [
        'Year 1: Orientation and exploration',
        'Year 2: Foundation building and deeper exposure',
        'Year 3: Research or NGO opportunities',
        'Post-graduation: Development communication roles',
      ],
      reality_check: [
        'Year 1: May need to try different organizations',
        'Year 2: Field work can be challenging',
        'Year 3: Funding and opportunities vary',
        'Post-graduation: Impact takes time to build',
      ],
    },
    pivot_points: {
      title: 'What If I Change My Mind?',
      common_pivots: [
        'After Year 1: Move to journalism (leverage research and writing skills)',
        'After Year 2: Move to PR/corporate (leverage communication and stakeholder skills)',
        'After exploration: Move to academic media (leverage research and analysis skills)',
        'Rarely: Complete reset (but research and communication skills still help)',
      ],
    },
    common_concerns: [
      {
        question: 'Is this too early to decide?',
        answer: 'Year 1 is for exploration, not decision. Try development work, see if it fits. You can always pivot.',
      },
      {
        question: 'What if I don\'t like field work?',
        answer: 'That\'s valuable information. Your research and communication skills will help in other paths.',
      },
      {
        question: 'Will I feel stuck?',
        answer: 'Exploration doesn\'t mean commitment. Year 1 is about discovery, not decisions. You can always change direction.',
      },
    ],
    success_redefined: {
      title: 'What Success Looks Like Here',
      definition: [
        'Building foundation and understanding of development communication possibilities',
        'Discovering your social impact interests through exploration',
        'Developing skills (research, communication, engagement) that help in any path',
        'Creating options for future development or social impact exploration',
      ],
      timeline: 'Year 1: Exploration and foundation, Year 2: Field exposure, Year 3: Impact-driven career',
    },
    success_indicators: [
      'You enjoy social engagement',
      'You feel energized by impact work',
      'You can work with communities',
      'You see yourself in development roles',
      'You understand the challenges and accept them',
    ],
  },

  // ============================================================================
  // STIMULATION E: ACADEMIC MEDIA PATH
  // ============================================================================
  academic_media: {
    categoryId: 'academic_media',
    title: 'Academic Media Discovery Path',
    slides: [
      {
        title: 'What orientation looks like in Year 1',
        year_range: 'Year 1, Months 1-3',
        content: 'Understand what JMC offers. Explore media theory and research. Discover if academic study of media interests you. Build reading and analytical habits.',
      },
      {
        title: 'What exploration looks like in Year 1',
        year_range: 'Year 1, Months 4-6',
        content: 'Explore media studies and theory. Try small research projects. Attend academic seminars. Discover if academic media work fits you.',
      },
      {
        title: 'What foundation building looks like',
        year_range: 'Year 1, Months 7-9',
        content: 'Build research and academic writing skills. Develop theoretical understanding. Explore MA programs. Build network in academic community.',
      },
      {
        title: 'Transition to Year 2',
        year_range: 'Year 1, Months 10-12',
        content: 'If academic media interests you, continue building research skills. If not, explore other paths. Your analytical skills help in any direction.',
      },
    ],
    orientation_phase: {
      title: 'Orientation Phase (Year 1, Months 1-3)',
      what_orientation_looks_like: [
        'Understanding what JMC means and its academic possibilities',
        'Exploring media theory and research',
        'Building reading and analytical habits',
        'Discovering your interest in academic study of media',
      ],
      understanding_jmc: [
        'JMC offers academic paths in media studies',
        'MA and research opportunities are available',
        'Academic depth builds expertise and credibility',
        'Research and teaching are valuable careers',
      ],
      building_basic_habits: [
        'Develop deep reading habits',
        'Build analytical thinking',
        'Practice academic writing',
        'Start engaging with media theory',
      ],
      exploring_media: [
        'Read beyond syllabus to explore theory',
        'Notice theoretical frameworks in media',
        'Attend classes with curiosity about deeper concepts',
        'Talk to professors about research',
      ],
    },
    exploration_phase: {
      title: 'Exploration Phase (Year 1, Months 4-6)',
      what_exploration_looks_like: [
        'Explore media studies and theory',
        'Try small research projects',
        'Attend academic seminars',
        'Discover if academic work fits you',
      ],
      trying_different_activities: [
        'Conduct small research projects',
        'Write academic-style papers',
        'Attend academic seminars and talks',
        'Join reading groups or study circles',
      ],
      discovering_interests: [
        'Notice which media topics fascinate you',
        'Identify research questions that interest you',
        'Understand your comfort with theoretical work',
        'Discover your passion for deep analysis',
      ],
      building_connections: [
        'Build relationships with professors',
        'Connect with seniors pursuing academic paths',
        'Join academic societies',
        'Find research mentors',
      ],
      passion_skills_exploration: [
        'Explore if academic work energizes you',
        'Test your comfort with theoretical content',
        'Build research and writing skills',
        'Develop analytical abilities',
      ],
    },
    foundation_building_phase: {
      title: 'Foundation Building Phase (Year 1, Months 7-9)',
      what_foundation_building_looks_like: [
        'Building research and academic writing skills',
        'Developing theoretical understanding',
        'Exploring MA programs and opportunities',
        'Building network in academic community',
      ],
      developing_skills: [
        'Research methods and academic writing',
        'Critical analysis and theory application',
        'Academic reading and comprehension',
        'Presentation and argumentation',
      ],
      building_habits: [
        'Regular academic reading',
        'Practice writing academic papers',
        'Engage with theoretical discussions',
        'Build relationships with academic community',
      ],
      creating_structure: [
        'Create a research and reading schedule',
        'Set up academic writing practice',
        'Build accountability through study groups',
        'Track progress on research projects',
      ],
      passion_skills_development: [
        'Deepen passion for media research',
        'Build analytical and research skills',
        'Develop academic writing abilities',
        'Explore teaching and mentoring',
      ],
    },
    transition_to_year2: {
      title: 'Transition to Year 2',
      what_transition_looks_like: [
        'Carrying forward your academic interests',
        'Preparing for deeper research',
        'Maintaining curiosity while building expertise',
        'Continuing to build academic foundation',
      ],
      carrying_forward_learnings: [
        'Your discovered research interests',
        'Your built analytical and writing skills',
        'Your relationships with professors',
        'Your understanding of academic paths',
      ],
      preparing_for_year2: [
        'Identify 1-2 research areas to explore',
        'Build stronger research foundation',
        'Continue developing academic skills',
        'Maintain curiosity and exploration',
      ],
      maintaining_exploration_mindset: [
        'Remember Year 1 is about discovery',
        'Continue exploring different media topics',
        'Stay open to new research questions',
        'Build on what fascinates you intellectually',
      ],
    },
    year1_exploration_activities: [
      'Conduct small research projects',
      'Attend academic seminars',
      'Write academic-style papers',
      'Join reading groups',
      'Read media theory and research',
      'Talk to professors about research',
      'Explore MA program options',
    ],
    foundation_building: [
      'Build research skills',
      'Develop academic writing',
      'Build theoretical understanding',
      'Develop critical analysis',
      'Build academic network',
    ],
    interest_testing: [
      'Try research projects for 2-3 months',
      'Assess your comfort with theoretical content',
      'See if academic work energizes you',
      'Test your patience for deep analysis',
    ],
    passion_skills_alignment: [
      'Research passion aligns with academic paths',
      'Analytical skills support deep analysis',
      'Writing skills are essential',
      'Theoretical interest helps',
    ],
    parent_conversation: {
      title: 'Talking to Parents About This Path',
      key_points: [
        'Academic media builds deep expertise that becomes valuable',
        'I\'m exploring research to see if it fits me',
        'The timeline is longer but builds credibility',
        'Research and teaching are respected careers',
        'Analytical skills help in any field',
        'Year 1 is about exploration, not commitment',
      ],
    },
    reality_check: {
      ideal_scenario: [
        'Year 1: Orientation and exploration',
        'Year 2: Foundation building and research exposure',
        'Year 3: MA preparation or entrance exams',
        'Post-graduation: MA and research opportunities',
      ],
      reality_check: [
        'Year 1: May need to try different topics',
        'Year 2: Academic work requires patience',
        'Year 3: MA admission is competitive',
        'Post-graduation: Academic positions take time',
      ],
    },
    pivot_points: {
      title: 'What If I Change My Mind?',
      common_pivots: [
        'After Year 1: Move to journalism (leverage research and writing skills)',
        'After Year 2: Move to policy communication (leverage analytical skills)',
        'After exploration: Move to content creation (leverage writing and analysis skills)',
        'Rarely: Complete reset (but analytical and research skills still help)',
      ],
    },
    common_concerns: [
      {
        question: 'Is this too early to decide?',
        answer: 'Year 1 is for exploration, not decision. Try academic work, see if it fits. You can always pivot.',
      },
      {
        question: 'What if I don\'t like research?',
        answer: 'That\'s valuable information. Your analytical and writing skills will help in other media paths.',
      },
      {
        question: 'Will I feel stuck?',
        answer: 'Exploration doesn\'t mean commitment. Year 1 is about discovery, not decisions. You can always change direction.',
      },
    ],
    success_redefined: {
      title: 'What Success Looks Like Here',
      definition: [
        'Building foundation and understanding of academic media possibilities',
        'Discovering your research interests through exploration',
        'Developing skills (research, analysis, writing) that help in any path',
        'Creating options for future academic or professional exploration',
      ],
      timeline: 'Year 1: Exploration and foundation, Year 2: Building and clarity, Year 3: Academic preparation',
    },
    success_indicators: [
      'You enjoy deep reading and research',
      'You feel energized by academic work',
      'You can work independently on research',
      'You see yourself in academic roles',
      'You understand the timeline and accept it',
    ],
  },
};

// =====================================================
// HELPER FUNCTIONS
// =====================================================

/**
 * Get simulation for a category
 */
export function getJMCY1SimulationForCategory(categoryId: JMCY1CategoryId): JMCY1Simulation {
  return JMC_Y1_SIMULATIONS[categoryId];
}

/**
 * Get all JMC Y1 simulations
 */
export function getAllJMCY1Simulations(): JMCY1Simulation[] {
  return Object.values(JMC_Y1_SIMULATIONS);
}

/**
 * Get relevant simulations based on analytics
 */
export function getRelevantJMCY1Simulations(
  orientationType: 'field_focused' | 'desk_focused' | 'balanced' | 'exploring',
  communicationPreference: 'writing' | 'visual' | 'audio' | 'multimedia' | 'exploring',
  creativeEnergy: 'high' | 'moderate' | 'building' | 'uncertain'
): JMCY1Simulation[] {
  const relevantIds: JMCY1CategoryId[] = [];

  // Map orientation and preferences to categories
  if (orientationType === 'field_focused') {
    relevantIds.push('journalism_news', 'policy_development');
  } else if (orientationType === 'desk_focused') {
    relevantIds.push('content_digital', 'pr_corporate', 'academic_media');
  } else {
    // Balanced or exploring - show a mix
    relevantIds.push('journalism_news', 'content_digital', 'pr_corporate');
  }

  // Add based on creative energy
  if (creativeEnergy === 'high' && !relevantIds.includes('content_digital')) {
    relevantIds.push('content_digital');
  }

  // Deduplicate and return top 3
  const uniqueIds = [...new Set(relevantIds)];
  return uniqueIds.slice(0, 3).map(id => JMC_Y1_SIMULATIONS[id]);
}


