/**
 * MENTARK — JMC YEAR 2 (CONTENT)
 * 
 * Enhanced stimulation content for Journalism & Mass Communication Year 2 with:
 * - Foundation building phase
 * - Exploration phase
 * - Transition to Year 3
 * - Passion & skills focus
 * - Parent conversation points
 * - Pivot points
 * - Common concerns
 * - Success redefined
 * 
 * Year 2 Framing: Foundation building, exploration, clarity development
 */

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export type JMCY2CategoryId = 
  | 'journalism_news'
  | 'content_digital'
  | 'pr_corporate'
  | 'policy_development'
  | 'academic_media';

export interface JMCY2Slide {
  title: string;
  year_range: string;
  content: string;
}

export interface JMCY2FoundationPhase {
  title: string;
  what_foundation_looks_like: string[];
  skill_building: string[];
  portfolio_development: string[];
  network_building: string[];
}

export interface JMCY2ExplorationPhase {
  title: string;
  what_exploration_looks_like: string[];
  testing_interests: string[];
  discovering_strengths: string[];
  building_experience: string[];
}

export interface JMCY2TransitionPhase {
  title: string;
  what_transition_looks_like: string[];
  preparing_for_year3: string[];
  maintaining_options: string[];
}

export interface JMCY2ParentConversation {
  title: string;
  key_points: string[];
}

export interface JMCY2RealityCheck {
  ideal_scenario: string[];
  reality_check: string[];
}

export interface JMCY2PivotPoints {
  title: string;
  common_pivots: string[];
}

export interface JMCY2CommonConcern {
  question: string;
  answer: string;
}

export interface JMCY2SuccessRedefined {
  title: string;
  definition: string[];
  timeline: string;
}

export interface JMCY2Simulation {
  categoryId: JMCY2CategoryId;
  title: string;
  slides: JMCY2Slide[];
  foundation_phase: JMCY2FoundationPhase;
  exploration_phase: JMCY2ExplorationPhase;
  transition_to_year3: JMCY2TransitionPhase;
  year2_activities: string[];
  skill_building: string[];
  portfolio_suggestions: string[];
  parent_conversation: JMCY2ParentConversation;
  reality_check: JMCY2RealityCheck;
  pivot_points: JMCY2PivotPoints;
  common_concerns: JMCY2CommonConcern[];
  success_redefined: JMCY2SuccessRedefined;
  success_indicators: string[];
}

// =====================================================
// STIMULATION DEFINITIONS
// =====================================================

export const JMC_Y2_SIMULATIONS: Record<JMCY2CategoryId, JMCY2Simulation> = {
  // ============================================================================
  // STIMULATION A: JOURNALISM & NEWS PATH
  // ============================================================================
  journalism_news: {
    categoryId: 'journalism_news',
    title: 'Journalism & News Building Path',
    slides: [
      {
        title: 'Building journalism foundations in Year 2',
        year_range: 'Year 2, Semester 1',
        content: 'Deepen your reporting skills. Take on more challenging stories. Build relationships with sources. Develop a beat or focus area that interests you.',
      },
      {
        title: 'Gaining practical experience',
        year_range: 'Year 2, Semester 2',
        content: 'Seek internship opportunities. Write for publications beyond college. Build a portfolio of published work. Understand newsroom dynamics.',
      },
      {
        title: 'Preparing for Year 3',
        year_range: 'Year 2, End',
        content: 'Assess your journalism journey. Identify areas for deeper focus in Year 3. Build industry connections. Prepare for competitive internships.',
      },
    ],
    foundation_phase: {
      title: 'Foundation Building (Year 2)',
      what_foundation_looks_like: [
        'Taking on more complex reporting assignments',
        'Developing source networks and media contacts',
        'Building a recognizable reporting style',
        'Understanding newsroom workflows',
      ],
      skill_building: [
        'Advanced interview techniques',
        'Investigative research methods',
        'Multimedia storytelling',
        'Deadline management under pressure',
      ],
      portfolio_development: [
        'Collect your best published work',
        'Document your reporting process',
        'Build samples across different formats',
        'Track engagement and feedback',
      ],
      network_building: [
        'Connect with working journalists',
        'Build relationships with editors',
        'Join journalism networks',
        'Attend media events and workshops',
      ],
    },
    exploration_phase: {
      title: 'Exploration Phase',
      what_exploration_looks_like: [
        'Testing different journalism beats',
        'Trying different media formats',
        'Understanding industry segments',
        'Exploring specialization options',
      ],
      testing_interests: [
        'Try political, business, or cultural beats',
        'Experiment with video journalism',
        'Explore data journalism basics',
        'Test investigative vs feature writing',
      ],
      discovering_strengths: [
        'Notice what stories energize you',
        'Identify your natural reporting style',
        'Understand your deadline comfort',
        'Recognize your ethical framework',
      ],
      building_experience: [
        'Seek bylines in external publications',
        'Apply for media internships',
        'Contribute to college media',
        'Document all published work',
      ],
    },
    transition_to_year3: {
      title: 'Transition to Year 3',
      what_transition_looks_like: [
        'Stronger clarity about journalism direction',
        'Portfolio with substantial work samples',
        'Industry connections for opportunities',
        'Skills ready for professional internships',
      ],
      preparing_for_year3: [
        'Identify target publications for internships',
        'Build portfolio website',
        'Prepare for competitive applications',
        'Strengthen weak skill areas',
      ],
      maintaining_options: [
        'Keep exploring different formats',
        'Stay open to beat changes',
        'Build transferable skills',
        'Maintain diverse connections',
      ],
    },
    year2_activities: [
      'Take on leadership in college media',
      'Seek external publishing opportunities',
      'Apply for summer internships',
      'Attend journalism workshops',
      'Build source networks',
      'Learn multimedia tools',
    ],
    skill_building: [
      'Advanced interviewing',
      'Investigative techniques',
      'Beat reporting',
      'Deadline management',
      'Ethics in journalism',
    ],
    portfolio_suggestions: [
      'Collection of published news stories',
      'Investigative or in-depth piece',
      'Multimedia story package',
      'Interview portfolio',
    ],
    parent_conversation: {
      title: 'Talking to Parents About This Path',
      key_points: [
        'Year 2 is about building foundations and gaining experience',
        'I\'m developing real skills through practical work',
        'Internships help me understand career possibilities',
        'I\'m building a portfolio that shows my growth',
        'Journalism requires persistence but offers meaningful work',
      ],
    },
    reality_check: {
      ideal_scenario: [
        'Year 2: Foundation building and first internships',
        'Year 3: Competitive internships and job preparation',
        'Post-graduation: Entry-level journalism positions',
      ],
      reality_check: [
        'Year 2: Competition for internships is real',
        'Year 3: Industry changes rapidly',
        'Post-graduation: Starting salaries may be modest',
      ],
    },
    pivot_points: {
      title: 'What If I Change My Mind?',
      common_pivots: [
        'Move to content creation (leverage writing skills)',
        'Move to PR/corporate (leverage communication skills)',
        'Move to policy communication (leverage research skills)',
        'Skills built are transferable to many paths',
      ],
    },
    common_concerns: [
      {
        question: 'What if I can\'t find internships?',
        answer: 'Focus on building portfolio through college media and freelance opportunities. Quality work attracts attention.',
      },
      {
        question: 'Is journalism still viable?',
        answer: 'Journalism is changing, not dying. New formats and platforms create opportunities. Adaptable journalists thrive.',
      },
      {
        question: 'Can I specialize now?',
        answer: 'Year 2 is for exploring. Specialization can come in Year 3 or early career. Building broad skills first helps.',
      },
    ],
    success_redefined: {
      title: 'What Success Looks Like Here',
      definition: [
        'Building substantial portfolio of published work',
        'Gaining practical newsroom experience',
        'Developing industry connections',
        'Growing confidence in your journalism identity',
      ],
      timeline: 'Year 2: Foundation building, Year 3: Focused preparation, Post-grad: Entry positions',
    },
    success_indicators: [
      'You have published work outside college',
      'You have newsroom experience (internship or freelance)',
      'You understand journalism business models',
      'You have clarity about your journalism direction',
    ],
  },

  // ============================================================================
  // STIMULATION B: CONTENT & DIGITAL PATH
  // ============================================================================
  content_digital: {
    categoryId: 'content_digital',
    title: 'Content & Digital Creation Building Path',
    slides: [
      {
        title: 'Building content skills in Year 2',
        year_range: 'Year 2, Semester 1',
        content: 'Develop consistent content creation habits. Learn platform-specific skills. Build audience engagement. Understand content analytics.',
      },
      {
        title: 'Growing your presence',
        year_range: 'Year 2, Semester 2',
        content: 'Grow your audience or portfolio. Explore monetization basics. Collaborate with other creators. Build professional content samples.',
      },
      {
        title: 'Preparing for Year 3',
        year_range: 'Year 2, End',
        content: 'Assess your content journey. Identify focus areas for Year 3. Build industry connections. Prepare for professional opportunities.',
      },
    ],
    foundation_phase: {
      title: 'Foundation Building (Year 2)',
      what_foundation_looks_like: [
        'Consistent content creation schedule',
        'Growing platform presence',
        'Developing distinctive style',
        'Understanding analytics and engagement',
      ],
      skill_building: [
        'Advanced editing and production',
        'Platform-specific optimization',
        'Audience growth strategies',
        'Basic monetization understanding',
      ],
      portfolio_development: [
        'Build content portfolio',
        'Track growth metrics',
        'Document best performing work',
        'Create case studies of campaigns',
      ],
      network_building: [
        'Connect with other creators',
        'Build brand relationships',
        'Join content communities',
        'Collaborate on projects',
      ],
    },
    exploration_phase: {
      title: 'Exploration Phase',
      what_exploration_looks_like: [
        'Testing different content formats',
        'Trying different platforms',
        'Understanding brand content',
        'Exploring freelance opportunities',
      ],
      testing_interests: [
        'Experiment with long and short form',
        'Try different visual styles',
        'Test audio/podcast content',
        'Explore branded content',
      ],
      discovering_strengths: [
        'Notice what content resonates',
        'Identify your creative strengths',
        'Understand your production comfort',
        'Recognize your audience niche',
      ],
      building_experience: [
        'Seek brand collaborations',
        'Apply for content internships',
        'Build client portfolio',
        'Document all metrics',
      ],
    },
    transition_to_year3: {
      title: 'Transition to Year 3',
      what_transition_looks_like: [
        'Clarity about content direction',
        'Portfolio with demonstrated growth',
        'Industry connections',
        'Skills ready for professional work',
      ],
      preparing_for_year3: [
        'Identify focus platform/format',
        'Build professional portfolio',
        'Prepare for agency or brand roles',
        'Strengthen weak areas',
      ],
      maintaining_options: [
        'Keep exploring new formats',
        'Stay updated on platform changes',
        'Build transferable skills',
        'Maintain diverse content',
      ],
    },
    year2_activities: [
      'Maintain consistent creation schedule',
      'Seek brand collaborations',
      'Apply for content internships',
      'Attend creator workshops',
      'Build creator network',
      'Learn advanced production',
    ],
    skill_building: [
      'Advanced video editing',
      'Platform algorithms',
      'Audience analytics',
      'Brand collaboration',
      'Content strategy',
    ],
    portfolio_suggestions: [
      'Platform profiles with metrics',
      'Brand collaboration samples',
      'Content strategy case study',
      'Production samples',
    ],
    parent_conversation: {
      title: 'Talking to Parents About This Path',
      key_points: [
        'Content creation is a growing industry with real opportunities',
        'I\'m building skills valued by brands and agencies',
        'My portfolio demonstrates professional capability',
        'The skills are transferable to many media roles',
        'I\'m learning business skills alongside creative ones',
      ],
    },
    reality_check: {
      ideal_scenario: [
        'Year 2: Building audience and portfolio',
        'Year 3: Professional opportunities and monetization',
        'Post-graduation: Creator or agency roles',
      ],
      reality_check: [
        'Year 2: Growth can be slow and inconsistent',
        'Year 3: Competition is intense',
        'Post-graduation: Income may be variable initially',
      ],
    },
    pivot_points: {
      title: 'What If I Change My Mind?',
      common_pivots: [
        'Move to marketing/advertising (leverage content skills)',
        'Move to journalism (leverage storytelling skills)',
        'Move to PR (leverage communication skills)',
        'Content skills are highly transferable',
      ],
    },
    common_concerns: [
      {
        question: 'Is content creation a real career?',
        answer: 'Absolutely. Brands spend billions on content. Skilled creators are in demand across agencies and in-house teams.',
      },
      {
        question: 'What if I can\'t build an audience?',
        answer: 'Focus on skills and portfolio. Many successful content careers are behind-the-scenes in agencies and brands.',
      },
      {
        question: 'Should I focus on one platform?',
        answer: 'Year 2 is for exploring. Build core skills that transfer across platforms. Specialize later.',
      },
    ],
    success_redefined: {
      title: 'What Success Looks Like Here',
      definition: [
        'Building portfolio that demonstrates growth',
        'Developing platform-specific expertise',
        'Creating professional content samples',
        'Understanding content business models',
      ],
      timeline: 'Year 2: Portfolio building, Year 3: Professional work, Post-grad: Creator or agency roles',
    },
    success_indicators: [
      'You have growing platform presence or portfolio',
      'You have professional content samples',
      'You understand content strategy basics',
      'You have clarity about your content direction',
    ],
  },

  // ============================================================================
  // STIMULATION C: PR & CORPORATE PATH
  // ============================================================================
  pr_corporate: {
    categoryId: 'pr_corporate',
    title: 'PR & Corporate Communication Building Path',
    slides: [
      {
        title: 'Building PR foundations in Year 2',
        year_range: 'Year 2, Semester 1',
        content: 'Develop professional communication skills. Learn PR fundamentals. Build organizational skills. Understand corporate environments.',
      },
      {
        title: 'Gaining practical experience',
        year_range: 'Year 2, Semester 2',
        content: 'Seek PR internships. Work on real campaigns. Build professional portfolio. Understand agency vs corporate PR.',
      },
      {
        title: 'Preparing for Year 3',
        year_range: 'Year 2, End',
        content: 'Assess your PR journey. Identify focus areas. Build industry connections. Prepare for competitive internships.',
      },
    ],
    foundation_phase: {
      title: 'Foundation Building (Year 2)',
      what_foundation_looks_like: [
        'Developing professional communication style',
        'Understanding PR fundamentals',
        'Building organizational skills',
        'Learning corporate dynamics',
      ],
      skill_building: [
        'Press release writing',
        'Media relations basics',
        'Event coordination',
        'Stakeholder communication',
      ],
      portfolio_development: [
        'Collect professional writing samples',
        'Document event coordination experience',
        'Build case studies of PR work',
        'Track campaign involvement',
      ],
      network_building: [
        'Connect with PR professionals',
        'Build relationships in industry',
        'Join PR associations',
        'Attend industry events',
      ],
    },
    exploration_phase: {
      title: 'Exploration Phase',
      what_exploration_looks_like: [
        'Understanding agency vs corporate PR',
        'Trying different PR functions',
        'Exploring industry sectors',
        'Testing communication styles',
      ],
      testing_interests: [
        'Try media relations tasks',
        'Explore event management',
        'Test crisis communication basics',
        'Understand internal communication',
      ],
      discovering_strengths: [
        'Notice what PR functions suit you',
        'Identify your communication strengths',
        'Understand your structure preference',
        'Recognize your industry interests',
      ],
      building_experience: [
        'Seek PR internships',
        'Work on real campaigns',
        'Build client interaction experience',
        'Document all work samples',
      ],
    },
    transition_to_year3: {
      title: 'Transition to Year 3',
      what_transition_looks_like: [
        'Clarity about PR direction',
        'Portfolio with professional samples',
        'Industry connections',
        'Skills ready for entry-level roles',
      ],
      preparing_for_year3: [
        'Identify target agencies or companies',
        'Build professional portfolio',
        'Prepare for interviews',
        'Strengthen weak areas',
      ],
      maintaining_options: [
        'Keep exploring different PR functions',
        'Stay open to industry changes',
        'Build transferable skills',
        'Maintain diverse connections',
      ],
    },
    year2_activities: [
      'Seek PR internships',
      'Work on college PR/events',
      'Attend industry workshops',
      'Build professional network',
      'Learn PR tools and software',
      'Practice professional writing',
    ],
    skill_building: [
      'Press release writing',
      'Media relations',
      'Event coordination',
      'Professional communication',
      'Stakeholder management',
    ],
    portfolio_suggestions: [
      'Press releases and media materials',
      'Event coordination documentation',
      'Campaign case studies',
      'Professional writing samples',
    ],
    parent_conversation: {
      title: 'Talking to Parents About This Path',
      key_points: [
        'PR offers stable career paths with clear progression',
        'I\'m building professional skills valued by organizations',
        'Internships help me understand corporate environments',
        'The skills are transferable across industries',
        'PR combines creativity with stability',
      ],
    },
    reality_check: {
      ideal_scenario: [
        'Year 2: Building PR foundation and internships',
        'Year 3: Competitive internships and job preparation',
        'Post-graduation: Entry-level PR positions',
      ],
      reality_check: [
        'Year 2: Competition for good internships',
        'Year 3: Industry expectations are high',
        'Post-graduation: Entry roles can be demanding',
      ],
    },
    pivot_points: {
      title: 'What If I Change My Mind?',
      common_pivots: [
        'Move to journalism (leverage writing skills)',
        'Move to marketing (leverage strategy skills)',
        'Move to content (leverage communication skills)',
        'PR skills are highly transferable',
      ],
    },
    common_concerns: [
      {
        question: 'Do I need connections to succeed?',
        answer: 'Skills and professionalism matter more. Build connections through internships and industry events.',
      },
      {
        question: 'Is agency or corporate better?',
        answer: 'Both have merits. Year 2 is for exploring both. You can switch later in your career.',
      },
      {
        question: 'Will I enjoy corporate environments?',
        answer: 'Internships help you test this. Some thrive in structure, others prefer agency variety.',
      },
    ],
    success_redefined: {
      title: 'What Success Looks Like Here',
      definition: [
        'Building professional communication skills',
        'Gaining PR experience through internships',
        'Developing industry understanding',
        'Creating professional portfolio',
      ],
      timeline: 'Year 2: Foundation and internships, Year 3: Job preparation, Post-grad: Entry roles',
    },
    success_indicators: [
      'You have PR internship experience',
      'You have professional writing samples',
      'You understand PR industry dynamics',
      'You have clarity about agency vs corporate preference',
    ],
  },

  // ============================================================================
  // STIMULATION D: POLICY & DEVELOPMENT PATH
  // ============================================================================
  policy_development: {
    categoryId: 'policy_development',
    title: 'Policy & Development Communication Building Path',
    slides: [
      {
        title: 'Building development communication foundations',
        year_range: 'Year 2, Semester 1',
        content: 'Deepen understanding of social issues. Build research and analysis skills. Engage with development organizations. Understand policy communication.',
      },
      {
        title: 'Gaining field experience',
        year_range: 'Year 2, Semester 2',
        content: 'Seek NGO or research internships. Work on real development projects. Build field experience. Understand impact measurement.',
      },
      {
        title: 'Preparing for Year 3',
        year_range: 'Year 2, End',
        content: 'Assess your development communication journey. Identify focus areas. Build sector connections. Prepare for research or field opportunities.',
      },
    ],
    foundation_phase: {
      title: 'Foundation Building (Year 2)',
      what_foundation_looks_like: [
        'Deepening understanding of social issues',
        'Building research and analysis skills',
        'Developing field exposure',
        'Understanding policy processes',
      ],
      skill_building: [
        'Policy analysis and research',
        'Development communication methods',
        'Impact assessment basics',
        'Stakeholder engagement',
      ],
      portfolio_development: [
        'Document field work and research',
        'Build case studies of projects',
        'Collect writing samples on social issues',
        'Track impact and outcomes',
      ],
      network_building: [
        'Connect with NGO professionals',
        'Build relationships with researchers',
        'Join development networks',
        'Attend sector events',
      ],
    },
    exploration_phase: {
      title: 'Exploration Phase',
      what_exploration_looks_like: [
        'Understanding different development sectors',
        'Trying different roles (research, field, communication)',
        'Exploring policy vs grassroots work',
        'Testing different organization types',
      ],
      testing_interests: [
        'Try research-focused work',
        'Explore field communication',
        'Test policy advocacy',
        'Understand grassroots engagement',
      ],
      discovering_strengths: [
        'Notice what social issues resonate',
        'Identify your role preference',
        'Understand your field comfort',
        'Recognize your impact approach',
      ],
      building_experience: [
        'Seek NGO internships',
        'Work on development projects',
        'Build research portfolio',
        'Document all work samples',
      ],
    },
    transition_to_year3: {
      title: 'Transition to Year 3',
      what_transition_looks_like: [
        'Clarity about development communication direction',
        'Portfolio with project samples',
        'Sector connections',
        'Skills ready for professional roles',
      ],
      preparing_for_year3: [
        'Identify target organizations',
        'Build project portfolio',
        'Prepare for sector applications',
        'Strengthen research skills',
      ],
      maintaining_options: [
        'Keep exploring different sectors',
        'Stay open to role changes',
        'Build transferable skills',
        'Maintain diverse connections',
      ],
    },
    year2_activities: [
      'Seek NGO internships',
      'Work on development projects',
      'Attend sector workshops',
      'Build professional network',
      'Learn research methods',
      'Practice policy writing',
    ],
    skill_building: [
      'Policy research and analysis',
      'Development communication',
      'Field engagement methods',
      'Impact assessment',
      'Stakeholder management',
    ],
    portfolio_suggestions: [
      'Research reports and policy briefs',
      'Field documentation and case studies',
      'Development communication samples',
      'Project documentation',
    ],
    parent_conversation: {
      title: 'Talking to Parents About This Path',
      key_points: [
        'Development communication offers meaningful, impact-driven work',
        'I\'m building research and analysis skills',
        'The sector offers diverse opportunities',
        'Skills are transferable to policy, journalism, and research',
        'Impact work is increasingly valued',
      ],
    },
    reality_check: {
      ideal_scenario: [
        'Year 2: Building sector understanding and experience',
        'Year 3: Focused opportunities and preparation',
        'Post-graduation: NGO or research positions',
      ],
      reality_check: [
        'Year 2: Funding for internships can be limited',
        'Year 3: Sector can be competitive',
        'Post-graduation: Initial salaries may be modest',
      ],
    },
    pivot_points: {
      title: 'What If I Change My Mind?',
      common_pivots: [
        'Move to journalism (leverage research skills)',
        'Move to academic research (leverage analysis skills)',
        'Move to CSR/corporate (leverage development skills)',
        'Research skills are highly transferable',
      ],
    },
    common_concerns: [
      {
        question: 'Can I make a living in development work?',
        answer: 'Yes. The sector has grown significantly. Focus on building valuable skills and connections.',
      },
      {
        question: 'Should I focus on research or field work?',
        answer: 'Year 2 is for exploring both. Many roles combine elements of each.',
      },
      {
        question: 'Do I need an MA for this field?',
        answer: 'Not necessarily. Skills and experience matter. MA can help but isn\'t required for entry.',
      },
    ],
    success_redefined: {
      title: 'What Success Looks Like Here',
      definition: [
        'Building sector understanding and experience',
        'Developing research and field skills',
        'Creating meaningful project portfolio',
        'Growing professional network in sector',
      ],
      timeline: 'Year 2: Foundation and exploration, Year 3: Focused preparation, Post-grad: Entry roles',
    },
    success_indicators: [
      'You have sector experience (internship or project)',
      'You have research or field samples',
      'You understand development sector dynamics',
      'You have clarity about your focus area',
    ],
  },

  // ============================================================================
  // STIMULATION E: ACADEMIC MEDIA PATH
  // ============================================================================
  academic_media: {
    categoryId: 'academic_media',
    title: 'Academic Media Building Path',
    slides: [
      {
        title: 'Building academic foundations in Year 2',
        year_range: 'Year 2, Semester 1',
        content: 'Deepen your academic interests. Develop research skills. Engage with faculty research. Understand academic pathways.',
      },
      {
        title: 'Gaining research experience',
        year_range: 'Year 2, Semester 2',
        content: 'Work on research projects. Develop academic writing skills. Explore MA program options. Build academic network.',
      },
      {
        title: 'Preparing for Year 3',
        year_range: 'Year 2, End',
        content: 'Assess your academic journey. Identify MA focus areas. Prepare for entrance exams. Build research portfolio.',
      },
    ],
    foundation_phase: {
      title: 'Foundation Building (Year 2)',
      what_foundation_looks_like: [
        'Deepening academic interests',
        'Developing research methodology skills',
        'Building academic writing ability',
        'Understanding MA pathways',
      ],
      skill_building: [
        'Research methodology',
        'Academic writing',
        'Critical analysis',
        'Literature review',
      ],
      portfolio_development: [
        'Build research paper samples',
        'Document project involvement',
        'Create academic writing portfolio',
        'Track presentations and seminars',
      ],
      network_building: [
        'Build relationships with faculty',
        'Connect with researchers',
        'Join academic networks',
        'Attend academic conferences',
      ],
    },
    exploration_phase: {
      title: 'Exploration Phase',
      what_exploration_looks_like: [
        'Exploring different research areas',
        'Understanding various MA programs',
        'Testing academic vs professional paths',
        'Discovering research interests',
      ],
      testing_interests: [
        'Try different research topics',
        'Explore theoretical vs applied research',
        'Test academic writing styles',
        'Understand teaching possibilities',
      ],
      discovering_strengths: [
        'Notice what research areas engage you',
        'Identify your academic strengths',
        'Understand your research comfort',
        'Recognize your scholarly interests',
      ],
      building_experience: [
        'Assist in faculty research',
        'Present at seminars',
        'Write academic papers',
        'Attend academic events',
      ],
    },
    transition_to_year3: {
      title: 'Transition to Year 3',
      what_transition_looks_like: [
        'Clarity about academic direction',
        'Portfolio with research samples',
        'Academic connections',
        'Skills ready for MA applications',
      ],
      preparing_for_year3: [
        'Identify target MA programs',
        'Build research portfolio',
        'Prepare for entrance exams',
        'Strengthen research skills',
      ],
      maintaining_options: [
        'Keep exploring research areas',
        'Stay open to program changes',
        'Build transferable skills',
        'Maintain diverse connections',
      ],
    },
    year2_activities: [
      'Assist in research projects',
      'Develop academic papers',
      'Attend academic conferences',
      'Build faculty relationships',
      'Learn research methods',
      'Explore MA programs',
    ],
    skill_building: [
      'Research methodology',
      'Academic writing',
      'Critical analysis',
      'Presentation skills',
      'Literature review',
    ],
    portfolio_suggestions: [
      'Research papers and essays',
      'Literature review samples',
      'Presentation materials',
      'Research project documentation',
    ],
    parent_conversation: {
      title: 'Talking to Parents About This Path',
      key_points: [
        'Academic paths build deep expertise valued over time',
        'Research skills are increasingly valued',
        'MA programs open diverse opportunities',
        'Academic work combines learning and contribution',
        'Teaching and research are respected careers',
      ],
    },
    reality_check: {
      ideal_scenario: [
        'Year 2: Building academic foundation',
        'Year 3: MA preparation and applications',
        'Post-graduation: MA and research opportunities',
      ],
      reality_check: [
        'Year 2: Academic work requires patience',
        'Year 3: MA admission can be competitive',
        'Post-graduation: Academic positions take time',
      ],
    },
    pivot_points: {
      title: 'What If I Change My Mind?',
      common_pivots: [
        'Move to journalism (leverage research skills)',
        'Move to policy work (leverage analysis skills)',
        'Move to content (leverage writing skills)',
        'Research skills are highly transferable',
      ],
    },
    common_concerns: [
      {
        question: 'Is academic work practical?',
        answer: 'Research skills are valued across sectors. Many academic trained people work in policy, journalism, and consulting.',
      },
      {
        question: 'Can I change after starting MA?',
        answer: 'Yes. MA opens doors. You can pivot after or even during if interests change.',
      },
      {
        question: 'Do I need to become a professor?',
        answer: 'No. Academic training supports many careers. Teaching is one path among many.',
      },
    ],
    success_redefined: {
      title: 'What Success Looks Like Here',
      definition: [
        'Building research capability and portfolio',
        'Developing academic writing skills',
        'Creating faculty relationships',
        'Preparing for MA opportunities',
      ],
      timeline: 'Year 2: Foundation building, Year 3: MA preparation, Post-grad: MA and research',
    },
    success_indicators: [
      'You have research experience',
      'You have academic writing samples',
      'You understand MA pathways',
      'You have clarity about research interests',
    ],
  },
};

// =====================================================
// HELPER FUNCTIONS
// =====================================================

export function getJMCY2SimulationForCategory(categoryId: JMCY2CategoryId): JMCY2Simulation {
  return JMC_Y2_SIMULATIONS[categoryId];
}

export function getAllJMCY2Simulations(): JMCY2Simulation[] {
  return Object.values(JMC_Y2_SIMULATIONS);
}


