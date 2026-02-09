/**
 * MENTARK — JMC YEAR 3 (CONTENT)
 * 
 * Enhanced stimulation content for Journalism & Mass Communication Year 3 with:
 * - Decision support phase
 * - Transition readiness
 * - Career preparation
 * - Parent conversation points
 * - Pivot points
 * - Common concerns
 * - Success redefined
 * 
 * Year 3 Framing: Decision support, positioning, access, transition readiness
 */

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export type JMCY3CategoryId = 
  | 'journalism_news'
  | 'content_digital'
  | 'pr_corporate'
  | 'policy_development'
  | 'academic_media'
  | 'transition_hybrid';

export interface JMCY3Slide {
  title: string;
  year_range: string;
  content: string;
}

export interface JMCY3DecisionPhase {
  title: string;
  what_decisions_look_like: string[];
  key_considerations: string[];
  timeline_factors: string[];
}

export interface JMCY3TransitionPhase {
  title: string;
  what_transition_looks_like: string[];
  preparation_steps: string[];
  positioning_actions: string[];
}

export interface JMCY3CareerPrep {
  title: string;
  immediate_actions: string[];
  portfolio_needs: string[];
  network_building: string[];
  interview_preparation: string[];
}

export interface JMCY3ParentConversation {
  title: string;
  key_points: string[];
}

export interface JMCY3RealityCheck {
  ideal_scenario: string[];
  reality_check: string[];
  timeline_expectations: string;
}

export interface JMCY3PivotPoints {
  title: string;
  common_pivots: string[];
  leverage_points: string[];
}

export interface JMCY3CommonConcern {
  question: string;
  answer: string;
}

export interface JMCY3SuccessRedefined {
  title: string;
  definition: string[];
  timeline: string;
}

export interface JMCY3Simulation {
  categoryId: JMCY3CategoryId;
  title: string;
  slides: JMCY3Slide[];
  decision_phase: JMCY3DecisionPhase;
  transition_phase: JMCY3TransitionPhase;
  career_prep: JMCY3CareerPrep;
  year3_priorities: string[];
  access_strategies: string[];
  parent_conversation: JMCY3ParentConversation;
  reality_check: JMCY3RealityCheck;
  pivot_points: JMCY3PivotPoints;
  common_concerns: JMCY3CommonConcern[];
  success_redefined: JMCY3SuccessRedefined;
  success_indicators: string[];
}

// =====================================================
// STIMULATION DEFINITIONS
// =====================================================

export const JMC_Y3_SIMULATIONS: Record<JMCY3CategoryId, JMCY3Simulation> = {
  // ============================================================================
  // STIMULATION A: JOURNALISM & NEWS CAREER PATH
  // ============================================================================
  journalism_news: {
    categoryId: 'journalism_news',
    title: 'Journalism & News Career Path',
    slides: [
      {
        title: 'Early Phase (0-1 Year)',
        year_range: 'Post-graduation Year 1',
        content: 'Your focus shifts to securing entry positions. You apply to newsrooms, digital publications, and news agencies. Building a portfolio of work samples becomes critical. Entry roles may be competitive but build foundation.',
      },
      {
        title: 'Mid Phase (2-4 Years)',
        year_range: 'Years 2-4 Post-graduation',
        content: 'You develop a beat or specialization. Your bylines grow, and you build recognition. Networking becomes crucial. Some move to larger publications; others build depth in their current roles.',
      },
      {
        title: 'Longer View (5-8 Years)',
        year_range: 'Years 5-8 Post-graduation',
        content: 'Your journalism identity solidifies. You may move into editorial roles, investigative work, or specialized reporting. Authority comes from consistent quality work and industry respect.',
      },
    ],
    decision_phase: {
      title: 'Decision Support (Year 3)',
      what_decisions_look_like: [
        'Choosing between news organizations to apply to',
        'Deciding on beat focus vs generalist approach',
        'Evaluating print vs digital vs broadcast paths',
        'Assessing internship-to-job conversion possibilities',
      ],
      key_considerations: [
        'Your portfolio strength and diversity',
        'Industry connections and references',
        'Beat interests and market demand',
        'Financial expectations vs industry reality',
      ],
      timeline_factors: [
        'Campus placement timelines',
        'News organization hiring cycles',
        'Competitive internship deadlines',
        'Portfolio completion targets',
      ],
    },
    transition_phase: {
      title: 'Transition Readiness',
      what_transition_looks_like: [
        'Moving from student to professional identity',
        'Navigating newsroom culture and dynamics',
        'Building reputation from entry level',
        'Managing financial expectations',
      ],
      preparation_steps: [
        'Complete portfolio with best work samples',
        'Prepare for journalism interviews and tests',
        'Build references from internships and mentors',
        'Research target organizations thoroughly',
      ],
      positioning_actions: [
        'Publish high-impact pieces before graduation',
        'Build online presence and professional profiles',
        'Network actively with industry professionals',
        'Prepare compelling application materials',
      ],
    },
    career_prep: {
      title: 'Career Preparation',
      immediate_actions: [
        'Finalize portfolio website with best work',
        'Apply to target publications and news organizations',
        'Prepare for writing tests and interviews',
        'Follow up on internship-to-job possibilities',
      ],
      portfolio_needs: [
        'Diverse story samples (news, features, investigations)',
        'Multimedia work if applicable',
        'Published bylines from credible outlets',
        'Evidence of beat expertise or specialization',
      ],
      network_building: [
        'Reach out to former internship contacts',
        'Connect with alumni in journalism',
        'Attend industry events and workshops',
        'Build relationships with editors and reporters',
      ],
      interview_preparation: [
        'Practice story pitching and idea generation',
        'Prepare for writing tests and deadline simulations',
        'Research target organizations thoroughly',
        'Prepare questions about newsroom culture',
      ],
    },
    year3_priorities: [
      'Complete and polish portfolio',
      'Maximize internship-to-job conversion',
      'Build professional network actively',
      'Prepare for competitive applications',
      'Stay current on industry developments',
    ],
    access_strategies: [
      'Leverage campus placement opportunities',
      'Apply directly to target organizations',
      'Network through journalism associations',
      'Seek alumni connections and referrals',
    ],
    parent_conversation: {
      title: 'Talking to Parents About This Path',
      key_points: [
        'Journalism offers meaningful work with growing opportunities in digital media',
        'I\'ve built a portfolio that demonstrates my capabilities',
        'Entry positions are competitive but I\'m well-prepared',
        'Income will grow as I build experience and reputation',
        'The skills I\'ve built are valuable across media industries',
        'I have a realistic timeline and backup plans',
      ],
    },
    reality_check: {
      ideal_scenario: [
        'Year 3: Secure entry-level journalism position',
        'Year 1-2 post-grad: Build beat and reputation',
        'Year 3-5 post-grad: Advance to mid-level roles',
      ],
      reality_check: [
        'Year 3: Competition is real; may need multiple applications',
        'Year 1-2: Entry salaries may be modest',
        'Year 3-5: Advancement requires consistent quality and adaptation',
      ],
      timeline_expectations: 'Entry positions in Year 1, beat development by Year 3, mid-level roles by Year 5+',
    },
    pivot_points: {
      title: 'What If Plans Change?',
      common_pivots: [
        'Move to content/digital media (leverage writing and storytelling)',
        'Move to PR/corporate communication (leverage media understanding)',
        'Move to policy communication (leverage research and analysis)',
        'Transition to adjacent fields like publishing or editing',
      ],
      leverage_points: [
        'Writing and communication skills transfer widely',
        'Media industry understanding is valuable',
        'Deadline management translates to many fields',
        'Interview and research skills are portable',
      ],
    },
    common_concerns: [
      {
        question: 'What if I don\'t get a journalism job immediately?',
        answer: 'Freelance and build portfolio while applying. Many successful journalists started with non-traditional paths. Your skills are valuable in adjacent roles.',
      },
      {
        question: 'How do I handle low starting salaries?',
        answer: 'Plan financially, consider location flexibility, and focus on growth. Journalism salaries improve with experience and reputation.',
      },
      {
        question: 'Is print journalism still viable?',
        answer: 'Journalism is transforming, not dying. Digital skills combined with core journalism abilities open many doors. Adaptability is key.',
      },
    ],
    success_redefined: {
      title: 'What Success Looks Like Here',
      definition: [
        'Securing entry-level journalism position or meaningful freelance work',
        'Building reputation through consistent quality work',
        'Developing beat expertise or specialization',
        'Growing professional network and industry standing',
      ],
      timeline: 'Year 3: Entry position, Years 1-3: Foundation building, Years 3-5: Mid-career growth',
    },
    success_indicators: [
      'You have secured job offers or strong freelance prospects',
      'Your portfolio demonstrates professional capability',
      'You have industry connections who vouch for your work',
      'You understand the career path and are prepared for challenges',
    ],
  },

  // ============================================================================
  // STIMULATION B: CONTENT & DIGITAL CAREER PATH
  // ============================================================================
  content_digital: {
    categoryId: 'content_digital',
    title: 'Content & Digital Creation Career Path',
    slides: [
      {
        title: 'Early Phase (0-1 Year)',
        year_range: 'Post-graduation Year 1',
        content: 'You explore multiple formats — writing, video, social platforms. Income and identity feel inconsistent. Learning is fast but emotionally demanding. Building consistent output is key.',
      },
      {
        title: 'Mid Phase (2-4 Years)',
        year_range: 'Years 2-4 Post-graduation',
        content: 'Patterns start emerging. Some formats feel sustainable, others burn out. Your work becomes sharper as you stop trying to do everything. Focus develops naturally.',
      },
      {
        title: 'Longer View (5-8 Years)',
        year_range: 'Years 5-8 Post-graduation',
        content: 'Your strength comes from adaptability. You operate across platforms and roles, often redefining yourself more than once. Expertise in specific formats brings stability.',
      },
    ],
    decision_phase: {
      title: 'Decision Support (Year 3)',
      what_decisions_look_like: [
        'Choosing creator vs agency vs brand content path',
        'Deciding on platform focus or multi-platform approach',
        'Evaluating monetization strategies',
        'Assessing job opportunities vs independent creation',
      ],
      key_considerations: [
        'Your content portfolio and audience metrics',
        'Platform dependencies and diversification',
        'Financial runway and risk tolerance',
        'Market demand for specific content skills',
      ],
      timeline_factors: [
        'Content agency hiring cycles',
        'Brand content team opportunities',
        'Platform algorithm changes',
        'Portfolio completion for applications',
      ],
    },
    transition_phase: {
      title: 'Transition Readiness',
      what_transition_looks_like: [
        'Moving from student creator to professional',
        'Building sustainable content income',
        'Navigating client relationships',
        'Managing creative burnout',
      ],
      preparation_steps: [
        'Build portfolio with diverse content samples',
        'Document metrics and growth stories',
        'Develop client communication skills',
        'Research agency and brand opportunities',
      ],
      positioning_actions: [
        'Publish high-impact content before graduation',
        'Build professional profiles and case studies',
        'Network with content professionals',
        'Prepare compelling pitch materials',
      ],
    },
    career_prep: {
      title: 'Career Preparation',
      immediate_actions: [
        'Finalize content portfolio with metrics',
        'Apply to content agencies and brand teams',
        'Build client relationships for freelance',
        'Document case studies of successful work',
      ],
      portfolio_needs: [
        'Content samples across formats',
        'Metrics and engagement documentation',
        'Brand collaboration case studies',
        'Platform presence evidence',
      ],
      network_building: [
        'Connect with content agency professionals',
        'Network with brand marketing teams',
        'Build creator community relationships',
        'Attend content and marketing events',
      ],
      interview_preparation: [
        'Practice content strategy presentations',
        'Prepare platform knowledge demonstrations',
        'Research target companies thoroughly',
        'Prepare portfolio walkthrough',
      ],
    },
    year3_priorities: [
      'Build strong content portfolio with metrics',
      'Develop client relationship skills',
      'Research agency and brand opportunities',
      'Build professional network actively',
      'Stay current on platform developments',
    ],
    access_strategies: [
      'Apply to content agencies and studios',
      'Reach out to brand marketing teams',
      'Build freelance client relationships',
      'Leverage creator network connections',
    ],
    parent_conversation: {
      title: 'Talking to Parents About This Path',
      key_points: [
        'Content creation is a growing industry with real career opportunities',
        'I\'ve built a portfolio that demonstrates professional capability',
        'There are multiple paths: creator, agency, or brand content',
        'Income may be variable initially but grows with reputation',
        'The skills are valuable across marketing and media industries',
        'I have realistic expectations and multiple options',
      ],
    },
    reality_check: {
      ideal_scenario: [
        'Year 3: Secure content role or establish freelance base',
        'Year 1-2 post-grad: Build portfolio and client relationships',
        'Year 3-5 post-grad: Stable income from content work',
      ],
      reality_check: [
        'Year 3: Income may be inconsistent initially',
        'Year 1-2: Building client base takes time',
        'Year 3-5: Requires consistent adaptation to platforms',
      ],
      timeline_expectations: 'Content role or freelance base in Year 1, stability by Year 3, growth by Year 5',
    },
    pivot_points: {
      title: 'What If Plans Change?',
      common_pivots: [
        'Move to journalism (leverage storytelling skills)',
        'Move to marketing/advertising (leverage content strategy)',
        'Move to PR (leverage brand communication skills)',
        'Transition to product or UX content',
      ],
      leverage_points: [
        'Content skills are highly transferable',
        'Platform understanding is valuable',
        'Creative production skills translate widely',
        'Audience understanding helps in many roles',
      ],
    },
    common_concerns: [
      {
        question: 'What if I can\'t monetize my content?',
        answer: 'Content skills are valuable in agencies and brand teams. Many successful content professionals work behind-the-scenes rather than as creators.',
      },
      {
        question: 'How do I handle creative burnout?',
        answer: 'Diversify your work, build sustainable routines, and consider agency or brand roles for more structure while using creative skills.',
      },
      {
        question: 'Is content creation sustainable long-term?',
        answer: 'The industry continues to grow. Building adaptable skills and platform-agnostic abilities ensures long-term viability.',
      },
    ],
    success_redefined: {
      title: 'What Success Looks Like Here',
      definition: [
        'Securing content role or sustainable freelance income',
        'Building portfolio that attracts clients or employers',
        'Developing sustainable content creation routines',
        'Growing professional network in content industry',
      ],
      timeline: 'Year 3: Position or freelance base, Years 1-3: Building stability, Years 3-5: Growth',
    },
    success_indicators: [
      'You have secured content role or strong freelance prospects',
      'Your portfolio demonstrates professional capability',
      'You have sustainable content creation routines',
      'You understand multiple paths and are prepared for adaptation',
    ],
  },

  // ============================================================================
  // STIMULATION C: PR & CORPORATE CAREER PATH
  // ============================================================================
  pr_corporate: {
    categoryId: 'pr_corporate',
    title: 'PR & Corporate Communication Career Path',
    slides: [
      {
        title: 'Early Phase (0-1 Year)',
        year_range: 'Post-graduation Year 1',
        content: 'You enter structured environments with clearer roles and pay cycles. Creative freedom is limited, but predictability increases. You learn organizational communication dynamics.',
      },
      {
        title: 'Mid Phase (2-4 Years)',
        year_range: 'Years 2-4 Post-graduation',
        content: 'You gain influence internally — managing narratives, stakeholders, and messaging. Your value lies in clarity and reliability. You may specialize in areas like media relations or internal communication.',
      },
      {
        title: 'Longer View (5-8 Years)',
        year_range: 'Years 5-8 Post-graduation',
        content: 'Growth is stable and role-based. Some pivot back to journalism or content; others build long-term corporate careers. Leadership roles in communication emerge.',
      },
    ],
    decision_phase: {
      title: 'Decision Support (Year 3)',
      what_decisions_look_like: [
        'Choosing between agency and corporate PR',
        'Deciding on industry focus (tech, FMCG, healthcare, etc.)',
        'Evaluating location and organization culture fit',
        'Assessing growth paths within PR',
      ],
      key_considerations: [
        'Your communication style and structure preference',
        'Industry interest and market demand',
        'Work-life balance expectations',
        'Career progression paths',
      ],
      timeline_factors: [
        'Campus placement schedules',
        'Agency hiring cycles',
        'Corporate communication team openings',
        'Industry event networking',
      ],
    },
    transition_phase: {
      title: 'Transition Readiness',
      what_transition_looks_like: [
        'Moving into professional corporate environments',
        'Navigating organizational hierarchy',
        'Building internal influence and relationships',
        'Managing stakeholder expectations',
      ],
      preparation_steps: [
        'Build professional communication portfolio',
        'Prepare for corporate interviews',
        'Research target organizations thoroughly',
        'Develop stakeholder management skills',
      ],
      positioning_actions: [
        'Complete internship-to-job conversions',
        'Build professional references',
        'Network with PR professionals',
        'Prepare compelling application materials',
      ],
    },
    career_prep: {
      title: 'Career Preparation',
      immediate_actions: [
        'Apply to PR agencies and corporate teams',
        'Follow up on internship conversions',
        'Prepare for interviews and assessments',
        'Build professional network actively',
      ],
      portfolio_needs: [
        'Press releases and media materials',
        'Event coordination documentation',
        'Campaign case studies',
        'Professional writing samples',
      ],
      network_building: [
        'Connect with PR agency professionals',
        'Network with corporate communication teams',
        'Attend industry events and workshops',
        'Build alumni connections in PR',
      ],
      interview_preparation: [
        'Practice PR scenario questions',
        'Prepare stakeholder communication examples',
        'Research organization communication style',
        'Prepare questions about career growth',
      ],
    },
    year3_priorities: [
      'Secure PR position through placement or application',
      'Build professional portfolio',
      'Network actively in PR community',
      'Prepare for corporate environment transition',
      'Research target organizations',
    ],
    access_strategies: [
      'Leverage campus placements',
      'Apply directly to agencies and corporates',
      'Network through PR associations',
      'Seek alumni referrals',
    ],
    parent_conversation: {
      title: 'Talking to Parents About This Path',
      key_points: [
        'PR offers stable career paths with clear progression',
        'I\'ve built professional skills valued by organizations',
        'The industry offers good work-life balance options',
        'Income is stable and grows with experience',
        'Skills are transferable across industries',
        'I have realistic expectations and clear targets',
      ],
    },
    reality_check: {
      ideal_scenario: [
        'Year 3: Secure PR position in agency or corporate',
        'Year 1-2 post-grad: Build expertise and relationships',
        'Year 3-5 post-grad: Advance to mid-level roles',
      ],
      reality_check: [
        'Year 3: Entry roles can be demanding',
        'Year 1-2: Learning curve in corporate culture',
        'Year 3-5: Growth requires consistent performance',
      ],
      timeline_expectations: 'Entry position in Year 1, specialization by Year 3, mid-level by Year 5',
    },
    pivot_points: {
      title: 'What If Plans Change?',
      common_pivots: [
        'Move to journalism (leverage media understanding)',
        'Move to marketing (leverage strategy skills)',
        'Move to content (leverage communication skills)',
        'Transition to HR communication or internal comms',
      ],
      leverage_points: [
        'Professional communication skills transfer widely',
        'Stakeholder management is valuable everywhere',
        'Organizational understanding helps in many roles',
        'Media relations skills are portable',
      ],
    },
    common_concerns: [
      {
        question: 'Will I have creative freedom in PR?',
        answer: 'PR involves strategic creativity within business objectives. Some find it limiting; others appreciate the structure. Agency roles often offer more variety.',
      },
      {
        question: 'How demanding is PR work?',
        answer: 'Demands vary by organization and role. Agency work tends to be faster-paced; corporate roles may offer more predictability.',
      },
      {
        question: 'Can I switch from agency to corporate or vice versa?',
        answer: 'Yes, transitions are common. Each path offers different experiences and skills that complement the other.',
      },
    ],
    success_redefined: {
      title: 'What Success Looks Like Here',
      definition: [
        'Securing PR position in target organization type',
        'Building professional relationships and reputation',
        'Developing specialized communication expertise',
        'Growing within organizational hierarchy',
      ],
      timeline: 'Year 3: Entry position, Years 1-3: Expertise building, Years 3-5: Mid-career growth',
    },
    success_indicators: [
      'You have secured PR position',
      'Your portfolio demonstrates professional capability',
      'You understand corporate communication dynamics',
      'You have clear career progression path',
    ],
  },

  // ============================================================================
  // STIMULATION D: POLICY & DEVELOPMENT CAREER PATH
  // ============================================================================
  policy_development: {
    categoryId: 'policy_development',
    title: 'Policy & Development Communication Career Path',
    slides: [
      {
        title: 'Early Phase (0-1 Year)',
        year_range: 'Post-graduation Year 1',
        content: 'You invest in understanding — policy, research, context. Recognition is limited, but clarity grows. You build expertise through deep engagement with issues.',
      },
      {
        title: 'Mid Phase (2-4 Years)',
        year_range: 'Years 2-4 Post-graduation',
        content: 'Your credibility builds slowly through contribution rather than exposure. You begin to influence conversations rather than chase attention. Your network in the sector grows.',
      },
      {
        title: 'Longer View (5-8 Years)',
        year_range: 'Years 5-8 Post-graduation',
        content: 'Authority comes from depth. Your work shapes narratives, policy inputs, or institutional thinking. You become a recognized voice in your focus area.',
      },
    ],
    decision_phase: {
      title: 'Decision Support (Year 3)',
      what_decisions_look_like: [
        'Choosing between NGO, think tank, or research organization',
        'Deciding on issue focus or sector specialization',
        'Evaluating MA/further studies vs direct work',
        'Assessing location and organization fit',
      ],
      key_considerations: [
        'Your sector understanding and interests',
        'Research and field experience balance',
        'Financial expectations vs sector reality',
        'Long-term impact vs immediate visibility',
      ],
      timeline_factors: [
        'NGO hiring cycles',
        'Fellowship application deadlines',
        'MA program timelines',
        'Project-based opportunity timing',
      ],
    },
    transition_phase: {
      title: 'Transition Readiness',
      what_transition_looks_like: [
        'Moving into development sector work',
        'Building expertise in chosen issue area',
        'Navigating NGO and research cultures',
        'Managing financial expectations',
      ],
      preparation_steps: [
        'Build research and project portfolio',
        'Prepare for sector interviews',
        'Research target organizations thoroughly',
        'Develop stakeholder engagement skills',
      ],
      positioning_actions: [
        'Complete meaningful project work',
        'Build professional references',
        'Network with sector professionals',
        'Prepare compelling application materials',
      ],
    },
    career_prep: {
      title: 'Career Preparation',
      immediate_actions: [
        'Apply to NGOs, think tanks, and research organizations',
        'Explore fellowship opportunities',
        'Consider MA programs if relevant',
        'Build sector network actively',
      ],
      portfolio_needs: [
        'Research reports and policy briefs',
        'Field documentation and case studies',
        'Development communication samples',
        'Project impact documentation',
      ],
      network_building: [
        'Connect with NGO professionals',
        'Network with researchers and academics',
        'Attend sector conferences and workshops',
        'Build alumni connections in development',
      ],
      interview_preparation: [
        'Practice sector-specific scenario questions',
        'Prepare research methodology discussions',
        'Research organization mission and approach',
        'Prepare questions about impact measurement',
      ],
    },
    year3_priorities: [
      'Secure position or fellowship in development sector',
      'Build research and project portfolio',
      'Network actively in sector',
      'Consider further studies if needed',
      'Research target organizations',
    ],
    access_strategies: [
      'Apply to NGOs and think tanks',
      'Explore fellowship programs',
      'Network through development associations',
      'Seek alumni connections in sector',
    ],
    parent_conversation: {
      title: 'Talking to Parents About This Path',
      key_points: [
        'Development communication offers meaningful, impact-driven work',
        'The sector has grown significantly with diverse opportunities',
        'I\'ve built research and analysis skills valued in the sector',
        'Income grows as expertise and reputation develop',
        'Skills are transferable to policy, research, and journalism',
        'I have realistic expectations and clear targets',
      ],
    },
    reality_check: {
      ideal_scenario: [
        'Year 3: Secure position in development sector',
        'Year 1-2 post-grad: Build expertise and network',
        'Year 3-5 post-grad: Recognized expertise in focus area',
      ],
      reality_check: [
        'Year 3: Entry positions may be project-based',
        'Year 1-2: Income may be modest initially',
        'Year 3-5: Impact takes time to build',
      ],
      timeline_expectations: 'Entry position in Year 1, expertise by Year 3, recognition by Year 5+',
    },
    pivot_points: {
      title: 'What If Plans Change?',
      common_pivots: [
        'Move to journalism (leverage research skills)',
        'Move to CSR/corporate sustainability (leverage development skills)',
        'Move to academic research (leverage analysis skills)',
        'Transition to policy consulting',
      ],
      leverage_points: [
        'Research skills are highly transferable',
        'Policy understanding is valuable in many fields',
        'Stakeholder engagement skills translate widely',
        'Writing and communication abilities are portable',
      ],
    },
    common_concerns: [
      {
        question: 'Can I make a living in development work?',
        answer: 'The sector has grown significantly. Focus on building valuable skills. Income grows with expertise and organizational level.',
      },
      {
        question: 'Do I need an MA for this field?',
        answer: 'Not necessarily for entry. Skills and experience matter. MA can help advancement but isn\'t required to start.',
      },
      {
        question: 'How do I measure success in impact work?',
        answer: 'Success includes expertise building, network growth, and contribution to meaningful change. Impact often comes gradually.',
      },
    ],
    success_redefined: {
      title: 'What Success Looks Like Here',
      definition: [
        'Securing position in development sector organization',
        'Building recognized expertise in focus area',
        'Contributing to meaningful policy or social outcomes',
        'Growing professional network and sector standing',
      ],
      timeline: 'Year 3: Entry position, Years 1-3: Expertise building, Years 3-5: Recognition',
    },
    success_indicators: [
      'You have secured sector position or fellowship',
      'Your portfolio demonstrates research and project capability',
      'You have sector connections who support your work',
      'You understand the long-term nature of impact work',
    ],
  },

  // ============================================================================
  // STIMULATION E: ACADEMIC MEDIA CAREER PATH
  // ============================================================================
  academic_media: {
    categoryId: 'academic_media',
    title: 'Academic Media Career Path',
    slides: [
      {
        title: 'Early Phase (0-1 Year)',
        year_range: 'Post-graduation Year 1',
        content: 'You prepare for or begin MA programs. Research interests sharpen. You balance academic preparation with practical considerations. Foundation for academic career builds.',
      },
      {
        title: 'Mid Phase (2-4 Years)',
        year_range: 'Years 2-4 Post-graduation',
        content: 'MA completion and early research work. You develop scholarly identity. Teaching opportunities may emerge. You build academic network and publication record.',
      },
      {
        title: 'Longer View (5-8 Years)',
        year_range: 'Years 5-8 Post-graduation',
        content: 'PhD pursuit or research positions. Academic identity solidifies. Your expertise becomes recognized through publications and teaching. Opportunities diversify.',
      },
    ],
    decision_phase: {
      title: 'Decision Support (Year 3)',
      what_decisions_look_like: [
        'Choosing MA programs and institutions',
        'Deciding on research focus area',
        'Evaluating immediate work vs further studies',
        'Assessing academic vs industry research',
      ],
      key_considerations: [
        'Your research interests and strengths',
        'MA program quality and fit',
        'Financial considerations for extended study',
        'Long-term career path preferences',
      ],
      timeline_factors: [
        'MA entrance exam schedules',
        'Application deadlines',
        'Fellowship and funding timelines',
        'Research assistant opportunity timing',
      ],
    },
    transition_phase: {
      title: 'Transition Readiness',
      what_transition_looks_like: [
        'Moving from undergraduate to graduate study',
        'Building researcher identity',
        'Navigating academic culture',
        'Managing extended timeline expectations',
      ],
      preparation_steps: [
        'Prepare for MA entrance exams',
        'Build research portfolio',
        'Research target programs thoroughly',
        'Develop academic network',
      ],
      positioning_actions: [
        'Complete strong undergraduate research',
        'Build faculty relationships',
        'Network with academics in field',
        'Prepare compelling applications',
      ],
    },
    career_prep: {
      title: 'Career Preparation',
      immediate_actions: [
        'Prepare for and take MA entrance exams',
        'Apply to target MA programs',
        'Explore research assistant positions',
        'Build academic network actively',
      ],
      portfolio_needs: [
        'Research papers and essays',
        'Literature review samples',
        'Presentation materials',
        'Research project documentation',
      ],
      network_building: [
        'Build relationships with faculty',
        'Connect with MA students and researchers',
        'Attend academic conferences',
        'Build alumni connections in academia',
      ],
      interview_preparation: [
        'Prepare research interest statement',
        'Practice articulating research questions',
        'Research target programs and faculty',
        'Prepare questions about program culture',
      ],
    },
    year3_priorities: [
      'Secure MA admission or research position',
      'Build strong research portfolio',
      'Network actively in academic community',
      'Prepare for entrance exams',
      'Research target programs',
    ],
    access_strategies: [
      'Apply to MA programs',
      'Seek research assistant positions',
      'Network through academic associations',
      'Build faculty recommendations',
    ],
    parent_conversation: {
      title: 'Talking to Parents About This Path',
      key_points: [
        'Academic paths build deep expertise valued over time',
        'MA opens diverse opportunities in research, teaching, and consulting',
        'Timeline is longer but builds credible authority',
        'Skills are transferable to policy, journalism, and consulting',
        'I have realistic expectations about the academic journey',
        'There are multiple paths from academic training',
      ],
    },
    reality_check: {
      ideal_scenario: [
        'Year 3: Secure MA admission',
        'MA Years: Build research identity and network',
        'Post-MA: Research positions or PhD pursuit',
      ],
      reality_check: [
        'Year 3: MA admission is competitive',
        'MA Years: Financial considerations are real',
        'Post-MA: Academic positions take time to secure',
      ],
      timeline_expectations: 'MA admission in Year 1, MA completion by Year 3, career development Year 4+',
    },
    pivot_points: {
      title: 'What If Plans Change?',
      common_pivots: [
        'Move to journalism (leverage research and writing)',
        'Move to policy research (leverage analytical skills)',
        'Move to consulting (leverage expertise)',
        'Transition to corporate research or strategy',
      ],
      leverage_points: [
        'Research skills are highly transferable',
        'Academic training builds credibility',
        'Writing and analysis skills are portable',
        'Teaching experience translates to training roles',
      ],
    },
    common_concerns: [
      {
        question: 'Is academic work practical?',
        answer: 'Academic training opens diverse doors. Many work in policy, consulting, journalism, and corporate research with academic backgrounds.',
      },
      {
        question: 'Can I afford extended study?',
        answer: 'Explore fellowships, assistantships, and working while studying. Many manage academic paths with financial planning.',
      },
      {
        question: 'What if I don\'t want to be a professor?',
        answer: 'Academic training supports many careers. Teaching is one path among many. Research, consulting, and policy work are common alternatives.',
      },
    ],
    success_redefined: {
      title: 'What Success Looks Like Here',
      definition: [
        'Securing MA admission in target program',
        'Building research identity and expertise',
        'Developing academic network and recognition',
        'Creating diverse career options from academic base',
      ],
      timeline: 'Year 3: MA admission, Years 1-3: MA completion, Years 4+: Career development',
    },
    success_indicators: [
      'You have secured MA admission',
      'Your research interests are clear and focused',
      'You have academic mentors who support your work',
      'You understand the long-term nature of academic careers',
    ],
  },

  // ============================================================================
  // STIMULATION F: TRANSITION & HYBRID CAREER PATH
  // ============================================================================
  transition_hybrid: {
    categoryId: 'transition_hybrid',
    title: 'Transition & Hybrid Career Path',
    slides: [
      {
        title: 'Early Phase (0-1 Year)',
        year_range: 'Post-graduation Year 1',
        content: 'You consciously reframe your identity. It feels like starting over, but your media background adds perspective. You explore MBA, law, or other professional programs.',
      },
      {
        title: 'Mid Phase (2-4 Years)',
        year_range: 'Years 2-4 Post-graduation',
        content: 'Your communication skills become a differentiator. You operate at intersections — law, management, policy, strategy. Your media foundation supports new expertise.',
      },
      {
        title: 'Longer View (5-8 Years)',
        year_range: 'Years 5-8 Post-graduation',
        content: 'You build hybrid credibility. Your BA foundation supports leadership, analysis, and narrative thinking. You become valuable for your unique combination of skills.',
      },
    ],
    decision_phase: {
      title: 'Decision Support (Year 3)',
      what_decisions_look_like: [
        'Choosing transition path (MBA, law, tech, etc.)',
        'Deciding on timing of transition',
        'Evaluating work experience vs immediate transition',
        'Assessing financial and time investment',
      ],
      key_considerations: [
        'Your interests and aptitudes beyond media',
        'Market demand for hybrid skills',
        'Financial investment and timeline',
        'Career goals and lifestyle preferences',
      ],
      timeline_factors: [
        'MBA/professional program entrance exams',
        'Application deadlines',
        'Work experience requirements',
        'Financial planning timelines',
      ],
    },
    transition_phase: {
      title: 'Transition Readiness',
      what_transition_looks_like: [
        'Reframing identity and career direction',
        'Building new professional foundation',
        'Leveraging media skills in new context',
        'Navigating career change challenges',
      ],
      preparation_steps: [
        'Prepare for entrance exams (CAT, LSAT, etc.)',
        'Build professional experience if needed',
        'Research target programs thoroughly',
        'Develop transition narrative',
      ],
      positioning_actions: [
        'Build strong professional track record',
        'Network in target field',
        'Prepare compelling applications',
        'Articulate value of media background',
      ],
    },
    career_prep: {
      title: 'Career Preparation',
      immediate_actions: [
        'Prepare for entrance exams',
        'Research target programs and careers',
        'Build relevant experience if needed',
        'Network in target field',
      ],
      portfolio_needs: [
        'Professional achievement documentation',
        'Leadership and initiative examples',
        'Communication skill evidence',
        'Interdisciplinary project samples',
      ],
      network_building: [
        'Connect with alumni who transitioned',
        'Network with professionals in target field',
        'Attend transition-relevant events',
        'Build mentors in new domain',
      ],
      interview_preparation: [
        'Prepare transition narrative',
        'Articulate media skills as assets',
        'Research target industry thoroughly',
        'Prepare for skepticism about background',
      ],
    },
    year3_priorities: [
      'Decide on transition path',
      'Prepare for entrance exams',
      'Build relevant experience',
      'Network in target field',
      'Research programs and careers',
    ],
    access_strategies: [
      'Apply to MBA/professional programs',
      'Seek entry-level positions in target field',
      'Network through transition-focused communities',
      'Build bridge experiences',
    ],
    parent_conversation: {
      title: 'Talking to Parents About This Path',
      key_points: [
        'Transition builds on my media foundation while adding new skills',
        'Hybrid professionals are increasingly valued',
        'My communication skills become a differentiator',
        'The investment opens diverse career opportunities',
        'I have clear goals and realistic timeline',
        'My media background adds unique perspective',
      ],
    },
    reality_check: {
      ideal_scenario: [
        'Year 3: Clear transition plan and preparation',
        'Year 1-2 post-grad: Complete transition program',
        'Year 3-5 post-grad: Build hybrid career',
      ],
      reality_check: [
        'Year 3: Transition requires significant investment',
        'Year 1-2: Starting over feels challenging',
        'Year 3-5: Proving hybrid value takes time',
      ],
      timeline_expectations: 'Transition decision in Year 1, program completion by Year 3, hybrid career by Year 5',
    },
    pivot_points: {
      title: 'What If Plans Change?',
      common_pivots: [
        'Return to media with enhanced skills',
        'Shift to adjacent hybrid role',
        'Combine multiple transition elements',
        'Leverage media skills in new domain',
      ],
      leverage_points: [
        'Media background always adds value',
        'Communication skills transfer universally',
        'Multiple professional foundations create options',
        'Hybrid identity enables unique positions',
      ],
    },
    common_concerns: [
      {
        question: 'Will my media background be valued?',
        answer: 'Yes. Communication skills, narrative thinking, and media understanding are increasingly valued in all fields. Your background becomes a differentiator.',
      },
      {
        question: 'Is transition worth the investment?',
        answer: 'Depends on your goals. Research ROI carefully. Many find hybrid careers more fulfilling and financially rewarding.',
      },
      {
        question: 'Am I starting over?',
        answer: 'Not entirely. Your media skills and perspective add value. You\'re building on existing foundation, not replacing it.',
      },
    ],
    success_redefined: {
      title: 'What Success Looks Like Here',
      definition: [
        'Clear transition path and preparation plan',
        'Admission to target program or role',
        'Building hybrid professional identity',
        'Creating unique career from combination of skills',
      ],
      timeline: 'Year 3: Transition plan, Years 1-3: Program/transition, Years 3-5: Hybrid career',
    },
    success_indicators: [
      'You have clear transition plan',
      'You can articulate media skills as assets',
      'You understand investment and timeline',
      'You have support network for transition',
    ],
  },
};

// =====================================================
// HELPER FUNCTIONS
// =====================================================

export function getJMCY3SimulationForCategory(categoryId: JMCY3CategoryId): JMCY3Simulation {
  return JMC_Y3_SIMULATIONS[categoryId];
}

export function getAllJMCY3Simulations(): JMCY3Simulation[] {
  return Object.values(JMC_Y3_SIMULATIONS);
}


