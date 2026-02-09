/**
 * MENTARK — BA GENERAL YEAR 2 (CONTENT)
 * 
 * Enhanced stimulation content with:
 * - Exploration phase guidance
 * - Foundation building phase
 * - Clarity development phase
 * - Transition readiness
 * - Parent conversation points
 */

import { BAY2CategoryId, BAY2Simulation } from './types';

// =====================================================
// STIMULATION DEFINITIONS
// =====================================================

export const BA_Y2_SIMULATIONS: Record<BAY2CategoryId, BAY2Simulation> = {
  // ============================================================================
  // STIMULATION A: STRUCTURED STABILITY PATH (Government & Public Service)
  // ============================================================================
  government_public_service: {
    categoryId: 'government_public_service',
    title: 'Structured Stability Path',
    slides: [
      {
        title: 'What exploration looks like in Year 2',
        year_range: 'Year 2',
        content: 'Explore exam preparation options (UPSC, state PSC, etc.). Understand what each exam demands. Build consistent study habits. Test your comfort with structured learning and long-term preparation.',
      },
      {
        title: 'Foundation building in Year 2-3',
        year_range: 'Year 2-3',
        content: 'Build discipline through consistent routines. Develop subject knowledge in polity, history, current affairs. Practice writing answers and mock tests. Build patience for long-term preparation.',
      },
      {
        title: 'How clarity develops',
        year_range: 'Year 2-3',
        content: 'Clarity comes from understanding exam demands, your comfort with preparation, and alignment with structured paths. If you enjoy the process, this path may fit. If it feels forced, explore alternatives.',
      },
      {
        title: 'Transition to Year 3',
        year_range: 'Year 3',
        content: 'If this path fits, begin focused preparation. If not, pivot to other paths. Your discipline and subject knowledge will help in any path you choose.',
      },
    ],
    exploration_phase: {
      title: 'Exploration Phase (Year 2)',
      what_exploration_looks_like: [
        'Research different exam options (UPSC, state PSC, SSC, etc.)',
        'Understand exam patterns, syllabus, and preparation timelines',
        'Try structured study routines and see if they work for you',
        'Attend exam preparation workshops or orientation sessions',
      ],
      how_to_explore_effectively: [
        'Start with understanding, not commitment',
        'Try a structured study routine for 2-3 months',
        'Talk to people who have prepared for these exams',
        'Assess your comfort with exam-based progression',
      ],
      when_to_start_narrowing: 'End of Year 2 or early Year 3',
      exploration_success_indicators: [
        'You can maintain consistent study routines',
        'You feel comfortable with exam preparation',
        'You enjoy building subject knowledge',
        'You see yourself in structured, stable roles',
      ],
    },
    foundation_building_phase: {
      title: 'Foundation Building Phase (Year 2-3)',
      skills_to_build: [
        'Consistent study routine and discipline',
        'Answer writing and structured thinking',
        'Current affairs awareness and analysis',
        'Subject knowledge in polity, history, geography',
      ],
      experiences_to_gain: [
        'Mock test practice',
        'Study group participation',
        'Mentorship from successful candidates',
        'Understanding of government systems',
      ],
      knowledge_to_develop: [
        'Deep understanding of Indian polity and governance',
        'Historical context and current affairs',
        'Exam patterns and preparation strategies',
        'Career paths within government services',
      ],
      portfolio_building: [
        'Mock test scores and improvement tracking',
        'Answer writing practice and feedback',
        'Subject notes and revision materials',
        'Preparation timeline and milestones',
      ],
    },
    clarity_development_phase: {
      title: 'Clarity Development Phase',
      how_clarity_emerges: [
        'Through consistent preparation and seeing progress',
        'By understanding exam demands and your fit',
        'Through conversations with mentors and successful candidates',
        'By assessing your comfort with structured paths',
      ],
      signs_of_clarity: [
        'You enjoy the preparation process',
        'You can maintain consistent routines',
        'You see yourself in government roles',
        'You understand the trade-offs and accept them',
      ],
      actions_to_increase_clarity: [
        'Try structured preparation for 3-6 months',
        'Talk to people in government services',
        'Attend exam preparation workshops',
        'Assess your comfort with hierarchy and structure',
      ],
      when_clarity_typically_forms: 'End of Year 2 or early Year 3, after 3-6 months of exploration',
    },
    transition_readiness: {
      title: 'Transition to Year 3',
      when_to_start_deciding: 'End of Year 2 or early Year 3',
      how_to_transition: [
        'If this path fits: Begin focused preparation with clear timeline',
        'If unsure: Continue exploring while building discipline',
        'If not fitting: Pivot to other paths (your discipline still helps)',
      ],
      decision_support_resources: [
        'Exam preparation coaching or self-study plans',
        'Mentorship from successful candidates',
        'Study groups and peer support',
        'Mock test platforms and feedback',
      ],
      timeline_expectations: '1-3 years to clear exams, then training and posting',
    },
    pivot_points: {
      title: 'What If I Change My Mind?',
      common_pivots: [
        'After Year 2: Move to content/communication (leverage writing skills)',
        'After Year 3: Move to policy/NGO (leverage subject knowledge)',
        'After preparation: Move to academia (leverage expertise)',
        'Rarely: Complete reset (but discipline still helps)',
      ],
    },
    parent_conversation: {
      title: 'Talking to Parents About This Path',
      key_points: [
        'This path offers long-term stability which aligns with my values',
        'I\'m exploring exam preparation to see if it fits me',
        'The timeline is 1-3 years to clear exams, then stable career',
        'I\'m building discipline and subject knowledge that helps in any path',
      ],
    },
    reality_check: {
      ideal_scenario: [
        'Year 2: Exploration and foundation building',
        'Year 3: Focused preparation begins',
        'Year 3-4: Exam cleared, training begins',
        'Year 4-5: Posted, stable income, growing respect',
      ],
      reality_check: [
        'Year 2: May need to try different exam options',
        'Year 3: Multiple attempts may be needed',
        'Year 3-4: Emotional patience required',
        'Year 4-5: Posting location may not be ideal initially',
      ],
    },
    common_concerns: [
      {
        question: 'Is this too early to decide?',
        answer: 'Year 2 is for exploration, not decision. Try preparation, see if it fits. You can always pivot.',
      },
      {
        question: 'What if I don\'t like exam preparation?',
        answer: 'That\'s valuable information. Your discipline and subject knowledge will help in other paths.',
      },
      {
        question: 'Will I feel stuck?',
        answer: 'Structure doesn\'t mean stagnation. Many use this as a foundation for later exploration.',
      },
    ],
    success_redefined: {
      title: 'What Success Looks Like Here',
      definition: [
        'Building discipline and subject knowledge',
        'Understanding if structured paths fit you',
        'Clearing an exam that lakhs attempt',
        'Contributing to public systems and society',
      ],
      timeline: 'Year 2: Exploration, Year 3: Preparation, Year 3-5: Clearing and training',
    },
  },
  
  // ============================================================================
  // STIMULATION B: ACADEMIC DEPTH PATH (Postgraduation & Academia)
  // ============================================================================
  postgraduation_academia: {
    categoryId: 'postgraduation_academia',
    title: 'Academic Depth Path',
    slides: [
      {
        title: 'What exploration looks like in Year 2',
        year_range: 'Year 2',
        content: 'Explore different subjects and research areas. Try independent research projects. Build relationships with professors. Understand what MA programs and research paths demand.',
      },
      {
        title: 'Foundation building in Year 2-3',
        year_range: 'Year 2-3',
        content: 'Build research skills through projects. Develop academic writing. Deepen subject knowledge. Build relationships with professors and researchers. Explore MA programs and research opportunities.',
      },
      {
        title: 'How clarity develops',
        year_range: 'Year 2-3',
        content: 'Clarity comes from doing research, seeing if you enjoy deep learning, and understanding academic career paths. If you enjoy the process, this path may fit. If it feels disconnected, explore alternatives.',
      },
      {
        title: 'Transition to Year 3',
        year_range: 'Year 3',
        content: 'If this path fits, begin focused MA preparation or research applications. If not, pivot to other paths. Your research and writing skills will help in any path.',
      },
    ],
    exploration_phase: {
      title: 'Exploration Phase (Year 2)',
      what_exploration_looks_like: [
        'Try independent research projects beyond syllabus',
        'Explore different subjects and research areas',
        'Build relationships with professors and researchers',
        'Understand MA programs and research opportunities',
      ],
      how_to_explore_effectively: [
        'Start with small research projects',
        'Read academic papers and see if they engage you',
        'Talk to professors and researchers',
        'Assess your comfort with abstract concepts',
      ],
      when_to_start_narrowing: 'End of Year 2 or early Year 3',
      exploration_success_indicators: [
        'You enjoy deep learning and research',
        'You can engage with abstract concepts',
        'You enjoy academic writing',
        'You see yourself in research or teaching',
      ],
    },
    foundation_building_phase: {
      title: 'Foundation Building Phase (Year 2-3)',
      skills_to_build: [
        'Research methodology and academic writing',
        'Critical thinking and analysis',
        'Subject expertise in chosen area',
        'Presentation and communication skills',
      ],
      experiences_to_gain: [
        'Independent research projects',
        'Academic conferences or seminars',
        'Teaching or mentoring opportunities',
        'Collaboration with professors',
      ],
      knowledge_to_develop: [
        'Deep subject knowledge in chosen area',
        'Research methodologies and approaches',
        'Academic career paths and opportunities',
        'MA programs and admission processes',
      ],
      portfolio_building: [
        'Research projects and papers',
        'Academic writing samples',
        'Conference presentations or posters',
        'Teaching or mentoring experience',
      ],
    },
    clarity_development_phase: {
      title: 'Clarity Development Phase',
      how_clarity_emerges: [
        'Through doing research and seeing if you enjoy it',
        'By understanding academic career paths',
        'Through conversations with professors and researchers',
        'By assessing your comfort with delayed recognition',
      ],
      signs_of_clarity: [
        'You enjoy deep learning and research',
        'You can engage with abstract concepts',
        'You see yourself in research or teaching',
        'You accept delayed recognition for depth',
      ],
      actions_to_increase_clarity: [
        'Do independent research projects',
        'Talk to professors and researchers',
        'Read academic papers and see if they engage you',
        'Explore MA programs and admission processes',
      ],
      when_clarity_typically_forms: 'End of Year 2 or early Year 3, after research experience',
    },
    transition_readiness: {
      title: 'Transition to Year 3',
      when_to_start_deciding: 'End of Year 2 or early Year 3',
      how_to_transition: [
        'If this path fits: Begin focused MA preparation or research applications',
        'If unsure: Continue exploring while building research skills',
        'If not fitting: Pivot to other paths (your research skills still help)',
      ],
      decision_support_resources: [
        'MA program research and applications',
        'Research opportunities and fellowships',
        'Mentorship from professors and researchers',
        'Academic writing and presentation skills',
      ],
      timeline_expectations: '2-4 years for MA, then research or teaching positions',
    },
    pivot_points: {
      title: 'What If I Change My Mind?',
      common_pivots: [
        'After Year 2: Move to content/journalism (leverage research and writing)',
        'After MA: Move to policy/NGO (leverage expertise)',
        'After research: Move to teaching (leverage depth)',
        'Rarely: Corporate transition (but analytical depth helps)',
      ],
    },
    parent_conversation: {
      title: 'Talking to Parents About This Path',
      key_points: [
        'This path builds deep expertise that becomes valuable over time',
        'I\'m exploring research and academic paths to see if they fit me',
        'The timeline is 2-4 years for MA, then research or teaching',
        'Recognition comes through credibility, not just salary',
      ],
    },
    reality_check: {
      ideal_scenario: [
        'Year 2: Exploration and foundation building',
        'Year 3: MA preparation or applications',
        'Year 3-4: MA program begins',
        'Year 5-6: Research or teaching positions',
      ],
      reality_check: [
        'Year 2: May need to try different research areas',
        'Year 3: MA admission may require multiple attempts',
        'Year 3-4: Initial income may be lower',
        'Year 5-6: Recognition comes gradually',
      ],
    },
    common_concerns: [
      {
        question: 'Is academia too slow?',
        answer: 'Slow doesn\'t mean unproductive. The depth you build becomes rare and valuable. Patience now creates options later.',
      },
      {
        question: 'Will I earn enough?',
        answer: 'Initial years have lower income, but academic positions offer stability and growth. Many supplement with consulting or teaching.',
      },
      {
        question: 'What if I don\'t like research?',
        answer: 'Academia includes teaching, policy work, and administration. Research is one path, not the only one.',
      },
    ],
    success_redefined: {
      title: 'What Success Looks Like Here',
      definition: [
        'Building deep expertise in your area',
        'Contributing to knowledge and understanding',
        'Teaching and shaping future thinkers',
        'Building credibility that compounds over time',
      ],
      timeline: 'Year 2: Exploration, Year 3-4: MA, Year 5-6: Research/teaching, Year 6-8: Established',
    },
  },
  
  // ============================================================================
  // STIMULATION C: EXPLORATORY PROFESSIONAL PATH (Content, Writing & Communication)
  // ============================================================================
  content_writing_communication: {
    categoryId: 'content_writing_communication',
    title: 'Exploratory Professional Path',
    slides: [
      {
        title: 'What exploration looks like in Year 2',
        year_range: 'Year 2',
        content: 'Explore different content formats (writing, video, social media). Start building portfolio. Try different platforms and audiences. Understand what content creation and communication careers demand.',
      },
      {
        title: 'Foundation building in Year 2-3',
        year_range: 'Year 2-3',
        content: 'Build writing and communication skills. Create content regularly. Build portfolio and online presence. Network with content creators and communication professionals. Explore different content formats and platforms.',
      },
      {
        title: 'How clarity develops',
        year_range: 'Year 2-3',
        content: 'Clarity comes from creating content, seeing what engages you, and understanding content career paths. If you enjoy the process, this path may fit. If it feels forced, explore alternatives.',
      },
      {
        title: 'Transition to Year 3',
        year_range: 'Year 3',
        content: 'If this path fits, begin focused portfolio building and career exploration. If not, pivot to other paths. Your writing and communication skills will help in any path.',
      },
    ],
    exploration_phase: {
      title: 'Exploration Phase (Year 2)',
      what_exploration_looks_like: [
        'Try different content formats (blog, articles, social media)',
        'Explore different platforms and audiences',
        'Start building portfolio with sample work',
        'Understand content creation and communication careers',
      ],
      how_to_explore_effectively: [
        'Start with what you enjoy (writing, video, etc.)',
        'Create content regularly and see what engages you',
        'Talk to content creators and communication professionals',
        'Assess your comfort with creative expression',
      ],
      when_to_start_narrowing: 'End of Year 2 or early Year 3',
      exploration_success_indicators: [
        'You enjoy creating and sharing content',
        'You can express ideas clearly',
        'You see yourself in content or communication roles',
        'You enjoy the creative process',
      ],
    },
    foundation_building_phase: {
      title: 'Foundation Building Phase (Year 2-3)',
      skills_to_build: [
        'Writing and communication skills',
        'Content creation and editing',
        'Digital skills (SEO, social media, etc.)',
        'Portfolio building and online presence',
      ],
      experiences_to_gain: [
        'Regular content creation',
        'Freelance or internship opportunities',
        'Networking with content creators',
        'Platform-specific learning',
      ],
      knowledge_to_develop: [
        'Content formats and platforms',
        'Audience understanding and engagement',
        'Content career paths and opportunities',
        'Digital marketing and SEO basics',
      ],
      portfolio_building: [
        'Writing samples and articles',
        'Content portfolio (blog, social media, etc.)',
        'Client work or internships',
        'Online presence and personal brand',
      ],
    },
    clarity_development_phase: {
      title: 'Clarity Development Phase',
      how_clarity_emerges: [
        'Through creating content and seeing what engages you',
        'By understanding content career paths',
        'Through conversations with content creators',
        'By assessing your comfort with creative expression',
      ],
      signs_of_clarity: [
        'You enjoy creating and sharing content',
        'You can express ideas clearly',
        'You see yourself in content or communication roles',
        'You accept the uncertainty of creative careers',
      ],
      actions_to_increase_clarity: [
        'Create content regularly',
        'Build portfolio and online presence',
        'Talk to content creators and communication professionals',
        'Explore different content formats and platforms',
      ],
      when_clarity_typically_forms: 'End of Year 2 or early Year 3, after portfolio building',
    },
    transition_readiness: {
      title: 'Transition to Year 3',
      when_to_start_deciding: 'End of Year 2 or early Year 3',
      how_to_transition: [
        'If this path fits: Begin focused portfolio building and career exploration',
        'If unsure: Continue exploring while building skills',
        'If not fitting: Pivot to other paths (your communication skills still help)',
      ],
      decision_support_resources: [
        'Portfolio building and online presence',
        'Freelance or internship opportunities',
        'Networking with content creators',
        'Content creation and communication skills',
      ],
      timeline_expectations: '1-2 years to build portfolio, then freelance or full-time opportunities',
    },
    pivot_points: {
      title: 'What If I Change My Mind?',
      common_pivots: [
        'After Year 2: Move to policy/NGO (leverage writing and communication)',
        'After Year 3: Move to academia (leverage research and writing)',
        'After portfolio: Move to management (leverage communication skills)',
        'Rarely: Complete reset (but communication skills still help)',
      ],
    },
    parent_conversation: {
      title: 'Talking to Parents About This Path',
      key_points: [
        'This path builds skills through creating and sharing content',
        'I\'m exploring content creation to see if it fits me',
        'The timeline is 1-2 years to build portfolio, then opportunities',
        'Content and communication skills are valuable in many fields',
      ],
    },
    reality_check: {
      ideal_scenario: [
        'Year 2: Exploration and foundation building',
        'Year 3: Portfolio building and career exploration',
        'Year 3-4: Freelance or internship opportunities',
        'Year 4-5: Full-time opportunities or established freelance',
      ],
      reality_check: [
        'Year 2: May need to try different content formats',
        'Year 3: Income may be inconsistent initially',
        'Year 3-4: Building client base takes time',
        'Year 4-5: Success varies based on niche and skills',
      ],
    },
    common_concerns: [
      {
        question: 'Is this too uncertain?',
        answer: 'Uncertainty is part of creative careers, but skills are transferable. Many content creators find stability through specialization.',
      },
      {
        question: 'Will I earn enough?',
        answer: 'Initial income may be inconsistent, but successful content creators can earn well. Skills are also valuable in corporate roles.',
      },
      {
        question: 'What if I don\'t like creating content?',
        answer: 'That\'s valuable information. Your communication skills will help in other paths like policy, NGO, or management.',
      },
    ],
    success_redefined: {
      title: 'What Success Looks Like Here',
      definition: [
        'Building portfolio and online presence',
        'Creating content that engages audiences',
        'Building network and opportunities',
        'Earning through content or communication skills',
      ],
      timeline: 'Year 2: Exploration, Year 3: Portfolio building, Year 3-4: Opportunities, Year 4-5: Established',
    },
  },
  
  // ============================================================================
  // STIMULATION D: IMPACT-DRIVEN PATH (Policy, NGO & Development)
  // ============================================================================
  policy_ngo_development: {
    categoryId: 'policy_ngo_development',
    title: 'Impact-Driven Path',
    slides: [
      {
        title: 'What exploration looks like in Year 2',
        year_range: 'Year 2',
        content: 'Explore field exposure through volunteering. Understand social issues and policy. Build relationships with NGOs and policy organizations. Understand what impact-driven careers demand.',
      },
      {
        title: 'Foundation building in Year 2-3',
        year_range: 'Year 2-3',
        content: 'Build field exposure through volunteering. Develop understanding of social issues and policy. Build relationships with NGOs and policy organizations. Explore policy research and NGO work opportunities.',
      },
      {
        title: 'How clarity develops',
        year_range: 'Year 2-3',
        content: 'Clarity comes from field exposure, seeing if you enjoy impact work, and understanding policy/NGO career paths. If you enjoy the process, this path may fit. If it feels disconnected, explore alternatives.',
      },
      {
        title: 'Transition to Year 3',
        year_range: 'Year 3',
        content: 'If this path fits, begin focused field work or policy research. If not, pivot to other paths. Your field exposure and social understanding will help in any path.',
      },
    ],
    exploration_phase: {
      title: 'Exploration Phase (Year 2)',
      what_exploration_looks_like: [
        'Volunteer with NGOs or community organizations',
        'Explore field exposure and ground work',
        'Understand social issues and policy',
        'Build relationships with NGOs and policy organizations',
      ],
      how_to_explore_effectively: [
        'Start with volunteering or short-term field work',
        'Understand different social issues and approaches',
        'Talk to people in NGOs and policy organizations',
        'Assess your comfort with field work and impact',
      ],
      when_to_start_narrowing: 'End of Year 2 or early Year 3',
      exploration_success_indicators: [
        'You enjoy field work and impact',
        'You can engage with social issues',
        'You see yourself in policy or NGO roles',
        'You accept lower initial income for impact',
      ],
    },
    foundation_building_phase: {
      title: 'Foundation Building Phase (Year 2-3)',
      skills_to_build: [
        'Field work and ground-level understanding',
        'Policy research and analysis',
        'Communication and advocacy',
        'Project management and coordination',
      ],
      experiences_to_gain: [
        'Volunteering with NGOs',
        'Field exposure and ground work',
        'Policy research projects',
        'Networking with policy/NGO professionals',
      ],
      knowledge_to_develop: [
        'Understanding of social issues',
        'Policy frameworks and approaches',
        'NGO sector and opportunities',
        'Impact measurement and evaluation',
      ],
      portfolio_building: [
        'Volunteering and field work experience',
        'Policy research projects',
        'Advocacy or campaign experience',
        'Network in policy/NGO sector',
      ],
    },
    clarity_development_phase: {
      title: 'Clarity Development Phase',
      how_clarity_emerges: [
        'Through field exposure and seeing if you enjoy impact work',
        'By understanding policy/NGO career paths',
        'Through conversations with policy/NGO professionals',
        'By assessing your comfort with field work and impact',
      ],
      signs_of_clarity: [
        'You enjoy field work and impact',
        'You can engage with social issues',
        'You see yourself in policy or NGO roles',
        'You accept lower initial income for impact',
      ],
      actions_to_increase_clarity: [
        'Volunteer with NGOs or community organizations',
        'Do field exposure and ground work',
        'Talk to people in NGOs and policy organizations',
        'Explore policy research and NGO work opportunities',
      ],
      when_clarity_typically_forms: 'End of Year 2 or early Year 3, after field exposure',
    },
    transition_readiness: {
      title: 'Transition to Year 3',
      when_to_start_deciding: 'End of Year 2 or early Year 3',
      how_to_transition: [
        'If this path fits: Begin focused field work or policy research',
        'If unsure: Continue exploring while building field exposure',
        'If not fitting: Pivot to other paths (your field exposure still helps)',
      ],
      decision_support_resources: [
        'Field work and volunteering opportunities',
        'Policy research and internship opportunities',
        'Networking with policy/NGO professionals',
        'Understanding of social issues and policy',
      ],
      timeline_expectations: '1-2 years for field work, then policy research or NGO positions',
    },
    pivot_points: {
      title: 'What If I Change My Mind?',
      common_pivots: [
        'After Year 2: Move to content/communication (leverage writing and advocacy)',
        'After Year 3: Move to academia (leverage research and expertise)',
        'After field work: Move to management (leverage coordination skills)',
        'Rarely: Complete reset (but field exposure still helps)',
      ],
    },
    parent_conversation: {
      title: 'Talking to Parents About This Path',
      key_points: [
        'This path focuses on social impact and meaningful work',
        'I\'m exploring field work and policy to see if they fit me',
        'The timeline is 1-2 years for field work, then opportunities',
        'Initial income may be lower, but impact and growth are significant',
      ],
    },
    reality_check: {
      ideal_scenario: [
        'Year 2: Exploration and foundation building',
        'Year 3: Field work or policy research',
        'Year 3-4: NGO or policy positions',
        'Year 4-5: Established in policy/NGO sector',
      ],
      reality_check: [
        'Year 2: May need to try different organizations',
        'Year 3: Initial income may be lower',
        'Year 3-4: Field work can be challenging',
        'Year 4-5: Growth comes through expertise and impact',
      ],
    },
    common_concerns: [
      {
        question: 'Will I earn enough?',
        answer: 'Initial income may be lower, but policy/NGO roles offer growth. Many supplement with consulting or research.',
      },
      {
        question: 'Is field work too challenging?',
        answer: 'Field work can be challenging, but it builds valuable skills and understanding. Many find it deeply meaningful.',
      },
      {
        question: 'What if I don\'t like impact work?',
        answer: 'That\'s valuable information. Your field exposure and social understanding will help in other paths.',
      },
    ],
    success_redefined: {
      title: 'What Success Looks Like Here',
      definition: [
        'Building field exposure and understanding',
        'Contributing to social impact and change',
        'Building expertise in policy or NGO work',
        'Creating meaningful change in communities',
      ],
      timeline: 'Year 2: Exploration, Year 3: Field work, Year 3-4: Positions, Year 4-5: Established',
    },
  },
  
  // ============================================================================
  // STIMULATION E: PROFESSIONAL TRANSITION PATH (Management & Transition)
  // ============================================================================
  management_transition: {
    categoryId: 'management_transition',
    title: 'Professional Transition Path',
    slides: [
      {
        title: 'What exploration looks like in Year 2',
        year_range: 'Year 2',
        content: 'Explore business and management skills. Understand MBA and professional degree options. Build analytical and operational skills. Understand what management careers demand.',
      },
      {
        title: 'Foundation building in Year 2-3',
        year_range: 'Year 2-3',
        content: 'Build business and management skills. Develop analytical and operational capabilities. Explore MBA or professional degree options. Network with business professionals. Build skills relevant to management roles.',
      },
      {
        title: 'How clarity develops',
        year_range: 'Year 2-3',
        content: 'Clarity comes from building business skills, seeing if you enjoy management, and understanding MBA/transition paths. If you enjoy the process, this path may fit. If it feels forced, explore alternatives.',
      },
      {
        title: 'Transition to Year 3',
        year_range: 'Year 3',
        content: 'If this path fits, begin focused MBA preparation or skill building. If not, pivot to other paths. Your business and management skills will help in any path.',
      },
    ],
    exploration_phase: {
      title: 'Exploration Phase (Year 2)',
      what_exploration_looks_like: [
        'Explore business and management skills',
        'Understand MBA and professional degree options',
        'Build analytical and operational skills',
        'Network with business professionals',
      ],
      how_to_explore_effectively: [
        'Start with understanding business basics',
        'Try business-related projects or internships',
        'Talk to MBA graduates and business professionals',
        'Assess your comfort with business and management',
      ],
      when_to_start_narrowing: 'End of Year 2 or early Year 3',
      exploration_success_indicators: [
        'You enjoy business and management',
        'You can work with analytical and operational tasks',
        'You see yourself in management roles',
        'You accept the transition and learning curve',
      ],
    },
    foundation_building_phase: {
      title: 'Foundation Building Phase (Year 2-3)',
      skills_to_build: [
        'Business and management fundamentals',
        'Analytical and operational skills',
        'Communication and leadership',
        'MBA preparation (if pursuing)',
      ],
      experiences_to_gain: [
        'Business-related projects or internships',
        'Networking with business professionals',
        'MBA preparation and applications',
        'Leadership or team coordination',
      ],
      knowledge_to_develop: [
        'Business fundamentals and management',
        'MBA programs and admission processes',
        'Management career paths and opportunities',
        'Analytical and operational approaches',
      ],
      portfolio_building: [
        'Business projects and internships',
        'MBA preparation and test scores',
        'Leadership and coordination experience',
        'Network in business/management field',
      ],
    },
    clarity_development_phase: {
      title: 'Clarity Development Phase',
      how_clarity_emerges: [
        'Through building business skills and seeing if you enjoy management',
        'By understanding MBA/transition paths',
        'Through conversations with MBA graduates and business professionals',
        'By assessing your comfort with business and management',
      ],
      signs_of_clarity: [
        'You enjoy business and management',
        'You can work with analytical and operational tasks',
        'You see yourself in management roles',
        'You accept the transition and learning curve',
      ],
      actions_to_increase_clarity: [
        'Build business and management skills',
        'Try business-related projects or internships',
        'Talk to MBA graduates and business professionals',
        'Explore MBA programs and admission processes',
      ],
      when_clarity_typically_forms: 'End of Year 2 or early Year 3, after business experience',
    },
    transition_readiness: {
      title: 'Transition to Year 3',
      when_to_start_deciding: 'End of Year 2 or early Year 3',
      how_to_transition: [
        'If this path fits: Begin focused MBA preparation or skill building',
        'If unsure: Continue exploring while building business skills',
        'If not fitting: Pivot to other paths (your business skills still help)',
      ],
      decision_support_resources: [
        'MBA preparation and applications',
        'Business projects and internships',
        'Networking with business professionals',
        'Business and management skills',
      ],
      timeline_expectations: '1-2 years for MBA preparation, then MBA program (2 years), then management roles',
    },
    pivot_points: {
      title: 'What If I Change My Mind?',
      common_pivots: [
        'After Year 2: Move to content/communication (leverage communication skills)',
        'After Year 3: Move to policy/NGO (leverage coordination skills)',
        'After MBA: Move to any field (leverage management skills)',
        'Rarely: Complete reset (but business skills still help)',
      ],
    },
    parent_conversation: {
      title: 'Talking to Parents About This Path',
      key_points: [
        'This path transitions through MBA or professional degrees',
        'I\'m exploring business and management to see if they fit me',
        'The timeline is 1-2 years for MBA preparation, then 2 years MBA, then management roles',
        'Management skills are valuable in many fields',
      ],
    },
    reality_check: {
      ideal_scenario: [
        'Year 2: Exploration and foundation building',
        'Year 3: MBA preparation or applications',
        'Year 3-4: MBA program',
        'Year 4-5: Management roles',
      ],
      reality_check: [
        'Year 2: May need to try different business areas',
        'Year 3: MBA admission may require multiple attempts',
        'Year 3-4: MBA is intensive and expensive',
        'Year 4-5: Management roles require learning curve',
      ],
    },
    common_concerns: [
      {
        question: 'Is MBA too expensive?',
        answer: 'MBA can be expensive, but many programs offer scholarships. ROI depends on career goals and program quality.',
      },
      {
        question: 'Will I fit in business after BA?',
        answer: 'Many BA graduates transition successfully to business. Your analytical and communication skills are valuable.',
      },
      {
        question: 'What if I don\'t like business?',
        answer: 'That\'s valuable information. Your business and management skills will help in other paths like policy or NGO.',
      },
    ],
    success_redefined: {
      title: 'What Success Looks Like Here',
      definition: [
        'Building business and management skills',
        'Transitioning through MBA or professional degrees',
        'Building network and opportunities',
        'Earning through management roles',
      ],
      timeline: 'Year 2: Exploration, Year 3: MBA preparation, Year 3-4: MBA, Year 4-5: Management roles',
    },
  },
};


