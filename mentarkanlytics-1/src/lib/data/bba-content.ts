/**
 * BBA Career Paths and Content
 * 
 * This file contains career path definitions, simulation paths, and related content
 * for BBA analytics results pages.
 */

import { BBAY1Analytics } from '@/lib/analytics/bba-y1-analytics';
import { BBAY2Analytics } from '@/lib/analytics/bba-y2-analytics';
import { BBAY3Analytics } from '@/lib/analytics/bba-y3-analytics';

export interface BBACareerPath {
  path_id: string;
  title: string;
  description: string;
  category: string;
  skills?: string[];
  opportunities?: string[];
}

export interface BBASimulationPath {
  id: string; // Changed from path_id for compatibility
  path_id: string;
  career_path_id: string;
  phase: string;
  title: string;
  description: string;
  timeline?: string;
  name?: string; // Optional for compatibility
  icon?: string; // Optional for compatibility
  gradient?: string; // Optional for compatibility
  slides?: {
    slide1: string; // Short-Term Experience (0–6 months) or Path Context
    slide2: string; // Mid-Term Pattern (6–18 months) or Short-Term
    slide3: string; // Hidden Cost or Mid-Term
    slide4: string; // What Typically Breaks First or Hidden Cost
    slide5?: string; // What Typically Breaks First (Year 1 only)
  };
  pivot_points?: {
    title: string;
    common_pivots: string[];
  };
  reality_check?: {
    ideal_scenario: string[];
    reality_check: string[];
  };
  common_concerns?: Array<{
    question: string;
    answer: string;
  }>;
  success_redefined?: {
    title: string;
    definition: string[];
    timeline: string;
  };
  parent_conversation?: {
    title: string;
    key_points: string[];
  };
}

// =====================================================
// CAREER PATHS
// =====================================================

export const bbaCareerPaths: BBACareerPath[] = [
  {
    path_id: 'corporate_management',
    title: 'Corporate Management',
    description: 'Leadership roles in corporate organizations',
    category: 'Management',
    skills: ['Leadership', 'Strategic Thinking', 'Team Management'],
    opportunities: ['Management Trainee', 'Assistant Manager', 'Manager'],
  },
  {
    path_id: 'entrepreneurship',
    title: 'Entrepreneurship',
    description: 'Starting and running your own business',
    category: 'Business',
    skills: ['Business Planning', 'Risk Management', 'Innovation'],
    opportunities: ['Startup Founder', 'Business Owner', 'Consultant'],
  },
  {
    path_id: 'finance',
    title: 'Finance & Banking',
    description: 'Roles in financial services and banking',
    category: 'Finance',
    skills: ['Financial Analysis', 'Risk Assessment', 'Investment Strategy'],
    opportunities: ['Financial Analyst', 'Banking Officer', 'Investment Advisor'],
  },
  {
    path_id: 'marketing',
    title: 'Marketing & Sales',
    description: 'Marketing, branding, and sales roles',
    category: 'Marketing',
    skills: ['Digital Marketing', 'Brand Management', 'Sales Strategy'],
    opportunities: ['Marketing Executive', 'Sales Manager', 'Brand Manager'],
  },
  {
    path_id: 'hr',
    title: 'Human Resources',
    description: 'HR and talent management roles',
    category: 'HR',
    skills: ['Talent Acquisition', 'Employee Relations', 'HR Strategy'],
    opportunities: ['HR Executive', 'Recruiter', 'HR Manager'],
  },
  {
    path_id: 'operations',
    title: 'Operations & Supply Chain',
    description: 'Operations management and supply chain roles',
    category: 'Operations',
    skills: ['Process Optimization', 'Supply Chain Management', 'Quality Control'],
    opportunities: ['Operations Executive', 'Supply Chain Manager', 'Process Manager'],
  },
];

// =====================================================
// HELPER FUNCTIONS
// =====================================================

export function getBBACareerPathById(pathId: string): BBACareerPath | undefined {
  return bbaCareerPaths.find(path => path.path_id === pathId);
}

export function getEligibleBBACareerStimulations(
  analytics: BBAY1Analytics | BBAY2Analytics | BBAY3Analytics | Record<string, unknown>,
  year?: number
): BBACareerPath[] {
  // Return all career paths for now
  // This can be filtered based on analytics in the future
  return bbaCareerPaths;
}

// =====================================================
// SIMULATION PATHS
// =====================================================

export function getEligibleBBASimulationPaths(analytics: BBAY1Analytics | Record<string, unknown>): BBASimulationPath[] {
  // Return simulation paths based on analytics
  // This is a placeholder - implement based on actual analytics structure
  return [];
}

export function getEligibleBBASimulationPathsY2(analytics: BBAY2Analytics | Record<string, unknown>): BBASimulationPath[] {
  // Return simulation paths for Year 2
  return [];
}

export function getEligibleBBASimulationPathsY3(analytics: BBAY3Analytics | Record<string, unknown>): BBASimulationPath[] {
  // Return simulation paths for Year 3
  return [];
}

// =====================================================
// SIMULATION PATHS BY YEAR
// =====================================================

// Year 1 Simulation Paths (Foundation & Exploration)
export const bbaSimulationPathsY1: BBASimulationPath[] = [
  {
    id: 'bba_corporate_foundation',
    path_id: 'bba_corporate_foundation',
    career_path_id: 'corporate_management',
    phase: 'foundation',
    title: 'Corporate Foundation Path',
    name: 'Corporate Foundation',
    icon: '💼',
    gradient: 'from-blue-500 to-indigo-500',
    description: 'Building foundational business skills through structured corporate exposure',
    slides: {
      slide1: 'You begin exploring corporate environments through internships or entry-level roles. Initial weeks feel structured and learning-focused as you understand business operations.',
      slide2: 'Over 6-12 months, you develop core business skills like communication, teamwork, and process understanding. Confidence grows as you handle real responsibilities.',
      slide3: 'The hidden cost is limited creative freedom. Early corporate roles often involve following established processes rather than innovating.',
      slide4: 'Growth pace. Corporate hierarchies can feel slow, especially if you\'re eager to take on more responsibility quickly.',
      slide5: 'Patience with structured learning. Corporate environments reward consistency over speed.',
    },
    pivot_points: {
      title: 'What If I Change My Mind?',
      common_pivots: [
        'After 6-12 months: Move to startup roles (leverage business understanding, gain autonomy)',
        'After 1-2 years: Move to consulting (leverage analytical skills, gain variety)',
        'After building skills: Move to entrepreneurship (leverage corporate experience, gain independence)',
        'Rarely: Complete reset (but business skills still help in any path)',
      ],
    },
    reality_check: {
      ideal_scenario: [
        'Month 1-3: Structured learning, clear expectations, supportive team',
        'Month 4-6: Growing confidence, taking on more responsibility',
        'Month 7-12: Building skills, understanding business operations',
        'Year 2: Clear growth path, increased responsibility',
      ],
      reality_check: [
        'Month 1-3: May feel slow, limited creative freedom, structured processes',
        'Month 4-6: Growth pace may feel slower than expected',
        'Month 7-12: Corporate hierarchies can limit quick advancement',
        'Year 2: Advancement depends on company structure and opportunities',
      ],
    },
    common_concerns: [
      {
        question: 'Will I feel stuck in corporate structure?',
        answer: 'Corporate structure provides stability and learning, but you can always pivot. Many use corporate experience as foundation for other paths.',
      },
      {
        question: 'Is growth too slow?',
        answer: 'Corporate growth is structured and predictable. If you prefer faster growth, consider startup or sales roles after building foundation.',
      },
      {
        question: 'What if I don\'t like the corporate environment?',
        answer: 'That\'s valuable information. Your business skills will help in startups, consulting, or entrepreneurship. Corporate experience is still valuable.',
      },
    ],
    success_redefined: {
      title: 'What Success Looks Like Here',
      definition: [
        'Building strong business foundation and skills',
        'Understanding corporate operations and processes',
        'Developing confidence in structured environments',
        'Creating options for future career growth',
      ],
      timeline: 'Year 1: Foundation building, Year 2: Skill development, Year 3: Career launch',
    },
  },
  {
    id: 'bba_entrepreneurial_exploration',
    path_id: 'bba_entrepreneurial_exploration',
    career_path_id: 'entrepreneurship',
    phase: 'exploration',
    title: 'Entrepreneurial Exploration Path',
    name: 'Entrepreneurial Exploration',
    icon: '🚀',
    gradient: 'from-orange-500 to-red-500',
    description: 'Exploring business creation through small projects and startup exposure',
    slides: {
      slide1: 'You start exploring business ideas through small projects, internships at startups, or helping family businesses. Initial excitement meets real-world challenges.',
      slide2: 'Over 6-12 months, you learn about market validation, customer needs, and resource constraints. Some ideas work; others teach valuable lessons.',
      slide3: 'The hidden cost is financial uncertainty. Entrepreneurship requires managing risk while building skills and experience.',
      slide4: 'Reality vs. vision. Many students discover that running a business involves more operational work than creative ideation.',
      slide5: 'Balance between exploration and stability. Finding the right mix of risk-taking and security.',
    },
    pivot_points: {
      title: 'What If I Change My Mind?',
      common_pivots: [
        'After 6-12 months: Move to corporate roles (leverage business experience, gain stability)',
        'After 1-2 years: Move to startup roles (leverage entrepreneurial skills, gain structure)',
        'After building skills: Move to consulting (leverage business understanding, gain variety)',
        'Rarely: Complete reset (but entrepreneurial skills still help in any path)',
      ],
    },
    reality_check: {
      ideal_scenario: [
        'Month 1-3: Exciting exploration, learning fast, building skills',
        'Month 4-6: Some ideas work, others teach lessons',
        'Month 7-12: Building business understanding, managing risk',
        'Year 2: Clearer direction, more stable ventures',
      ],
      reality_check: [
        'Month 1-3: Financial uncertainty, operational challenges, learning curve',
        'Month 4-6: Many ideas may not work, requires resilience',
        'Month 7-12: Balancing risk and stability can be challenging',
        'Year 2: Success varies, requires persistence and adaptability',
      ],
    },
    common_concerns: [
      {
        question: 'Is entrepreneurship too risky?',
        answer: 'Entrepreneurship involves risk, but you can start small and build gradually. Many successful entrepreneurs started with side projects while maintaining stability.',
      },
      {
        question: 'What if my business fails?',
        answer: 'Failure teaches valuable lessons. Many successful entrepreneurs had failed ventures. The skills you build are valuable in any path.',
      },
      {
        question: 'Do I need to start my own business right away?',
        answer: 'No. You can explore through internships, side projects, or working at startups. Entrepreneurship can evolve gradually.',
      },
    ],
    success_redefined: {
      title: 'What Success Looks Like Here',
      definition: [
        'Learning about business creation and market validation',
        'Building entrepreneurial skills and resilience',
        'Understanding risk and resource management',
        'Creating options for future business ventures',
      ],
      timeline: 'Year 1: Exploration, Year 2: Skill building, Year 3: Launch or pivot',
    },
  },
  {
    id: 'bba_finance_orientation',
    path_id: 'bba_finance_orientation',
    career_path_id: 'finance',
    phase: 'orientation',
    title: 'Finance Orientation Path',
    name: 'Finance Orientation',
    icon: '📊',
    gradient: 'from-green-500 to-emerald-500',
    description: 'Orienting toward financial services through internships and coursework',
    slides: {
      slide1: 'You begin exploring finance through internships, banking exposure, or finance-related coursework. Initial weeks feel analytical and detail-oriented.',
      slide2: 'Over 6-12 months, you develop understanding of financial concepts, markets, and analysis. Skills in Excel, financial modeling, and data interpretation grow.',
      slide3: 'The hidden cost is limited creativity. Finance roles often require precision and adherence to regulations rather than creative problem-solving.',
      slide4: 'Technical skill requirements. Finance careers often require additional certifications (CFA, CA) which take time and commitment.',
      slide5: 'Work-life balance. Finance roles, especially in banking, can involve long hours and high pressure.',
    },
    pivot_points: {
      title: 'What If I Change My Mind?',
      common_pivots: [
        'After 6-12 months: Move to corporate finance (leverage analytical skills, gain variety)',
        'After 1-2 years: Move to consulting (leverage financial analysis, gain strategic focus)',
        'After building skills: Move to data analytics (leverage analytical skills, gain technical focus)',
        'Rarely: Complete reset (but analytical skills still help in any path)',
      ],
    },
    reality_check: {
      ideal_scenario: [
        'Month 1-3: Learning financial concepts, building analytical skills',
        'Month 4-6: Understanding markets, developing modeling skills',
        'Month 7-12: Building expertise, considering certifications',
        'Year 2: Specializing, pursuing certifications, career clarity',
      ],
      reality_check: [
        'Month 1-3: May feel technical and detail-oriented, limited creativity',
        'Month 4-6: Certification requirements can be time-consuming',
        'Month 7-12: Work-life balance challenges, especially in banking',
        'Year 2: Advancement often requires certifications and specialization',
      ],
    },
    common_concerns: [
      {
        question: 'Do I need certifications to succeed in finance?',
        answer: 'Certifications help but aren\'t always required. Many finance roles value analytical skills and experience. You can explore first, then decide on certifications.',
      },
      {
        question: 'Is finance too technical?',
        answer: 'Finance requires analytical thinking, but you can build skills gradually. Many finance roles involve communication and strategy, not just technical work.',
      },
      {
        question: 'What about work-life balance?',
        answer: 'Work-life balance varies by role. Investment banking has long hours, but corporate finance and other roles offer better balance. Explore different finance areas.',
      },
    ],
    success_redefined: {
      title: 'What Success Looks Like Here',
      definition: [
        'Building strong analytical and financial skills',
        'Understanding financial markets and concepts',
        'Developing expertise in financial analysis',
        'Creating options for finance career paths',
      ],
      timeline: 'Year 1: Orientation, Year 2: Skill building, Year 3: Specialization or certification',
    },
  },
  {
    id: 'bba_marketing_discovery',
    path_id: 'bba_marketing_discovery',
    career_path_id: 'marketing',
    phase: 'discovery',
    title: 'Marketing Discovery Path',
    name: 'Marketing Discovery',
    icon: '📱',
    gradient: 'from-pink-500 to-purple-500',
    description: 'Discovering marketing through digital campaigns, branding projects, and creative work',
    slides: {
      slide1: 'You start exploring marketing through social media projects, brand campaigns, or marketing internships. Initial weeks feel creative and fast-paced.',
      slide2: 'Over 6-12 months, you learn about consumer behavior, digital marketing tools, and campaign management. Creative skills meet analytical thinking.',
      slide3: 'The hidden cost is constant change. Marketing requires staying updated with trends, platforms, and consumer preferences.',
      slide4: 'Results measurement pressure. Marketing success is often measured by metrics, which can feel stressful if campaigns don\'t perform.',
      slide5: 'Balance between creativity and data. Finding the right mix of creative expression and data-driven decisions.',
    },
    pivot_points: {
      title: 'What If I Change My Mind?',
      common_pivots: [
        'After 6-12 months: Move to content creation (leverage creative skills, gain independence)',
        'After 1-2 years: Move to brand management (leverage marketing skills, gain strategic focus)',
        'After building skills: Move to sales (leverage consumer understanding, gain performance focus)',
        'Rarely: Complete reset (but marketing skills still help in any path)',
      ],
    },
    reality_check: {
      ideal_scenario: [
        'Month 1-3: Creative exploration, building portfolio, learning tools',
        'Month 4-6: Understanding consumer behavior, running campaigns',
        'Month 7-12: Building expertise, seeing campaign results',
        'Year 2: Specializing, taking on more responsibility',
      ],
      reality_check: [
        'Month 1-3: Constant change in platforms and trends, learning curve',
        'Month 4-6: Metrics pressure, campaigns may not perform',
        'Month 7-12: Balancing creativity and data can be challenging',
        'Year 2: Success depends on trends and platform changes',
      ],
    },
    common_concerns: [
      {
        question: 'Is marketing too dependent on trends?',
        answer: 'Marketing does change with trends, but core skills (consumer understanding, communication, strategy) are timeless. You can adapt to trends while building foundational skills.',
      },
      {
        question: 'What if my campaigns don\'t perform?',
        answer: 'Campaign performance varies. Learning from failures is part of marketing. Focus on building skills and understanding consumers, not just metrics.',
      },
      {
        question: 'Do I need to be creative to succeed in marketing?',
        answer: 'Creativity helps, but marketing also requires analytical thinking, consumer understanding, and strategy. You can build these skills.',
      },
    ],
    success_redefined: {
      title: 'What Success Looks Like Here',
      definition: [
        'Building understanding of consumer behavior',
        'Developing creative and analytical marketing skills',
        'Creating portfolio of marketing work',
        'Staying updated with trends and opportunities',
      ],
      timeline: 'Year 1: Discovery, Year 2: Skill building, Year 3: Specialization',
    },
  },
];

// Year 2 Simulation Paths (Skill Building & Specialization)
export const bbaSimulationPathsY2: BBASimulationPath[] = [
  {
    id: 'bba_management_trainee',
    path_id: 'bba_management_trainee',
    career_path_id: 'corporate_management',
    phase: 'skill_building',
    title: 'Management Trainee Path',
    name: 'Management Trainee',
    icon: '👔',
    gradient: 'from-blue-600 to-cyan-600',
    description: 'Structured management training program in corporate organizations',
    slides: {
      slide1: 'You enter a management trainee program with rotations across departments. Initial months feel structured and learning-intensive.',
      slide2: 'Over 12-18 months, you gain exposure to different business functions, develop leadership skills, and build a network within the organization.',
      slide3: 'The hidden cost is limited specialization. Trainee programs expose you broadly but may delay deep expertise in one area.',
      slide4: 'Competition for permanent roles. Not all trainees get placed in their preferred department or role.',
    },
    pivot_points: {
      title: 'What If I Change My Mind?',
      common_pivots: [
        'After 6-12 months: Move to specialized roles (leverage broad exposure, gain depth)',
        'After 1-2 years: Move to startup roles (leverage management skills, gain autonomy)',
        'After building skills: Move to consulting (leverage business understanding, gain variety)',
        'Rarely: Complete reset (but management skills still help in any path)',
      ],
    },
    reality_check: {
      ideal_scenario: [
        'Month 1-3: Structured learning, clear rotations, supportive mentors',
        'Month 4-6: Building skills across departments, growing network',
        'Month 7-12: Developing leadership skills, understanding business operations',
        'Year 2: Clear placement path, increased responsibility',
      ],
      reality_check: [
        'Month 1-3: May feel slow, limited specialization, structured processes',
        'Month 4-6: Competition for preferred roles, uncertainty about placement',
        'Month 7-12: Not all trainees get placed in preferred departments',
        'Year 2: Placement depends on company needs and performance',
      ],
    },
    common_concerns: [
      {
        question: 'Will I get placed in my preferred department?',
        answer: 'Placement depends on company needs, performance, and availability. Many trainees find value in unexpected placements.',
      },
      {
        question: 'Is the trainee program too general?',
        answer: 'Trainee programs provide broad exposure, which is valuable. You can specialize later or use broad experience for leadership roles.',
      },
      {
        question: 'What if I don\'t like the corporate environment?',
        answer: 'That\'s valuable information. Your management skills will help in startups, consulting, or other paths. Corporate experience is still valuable.',
      },
    ],
    success_redefined: {
      title: 'What Success Looks Like Here',
      definition: [
        'Gaining exposure to different business functions',
        'Developing leadership and management skills',
        'Building professional network within organization',
        'Creating options for future career growth',
      ],
      timeline: 'Year 2: Skill building, Year 3: Placement and specialization',
    },
  },
  {
    id: 'bba_startup_operator',
    path_id: 'bba_startup_operator',
    career_path_id: 'entrepreneurship',
    phase: 'specialization',
    title: 'Startup Operator Path',
    name: 'Startup Operator',
    icon: '⚡',
    gradient: 'from-orange-600 to-red-600',
    description: 'Working in early-stage startups to build operational and business skills',
    slides: {
      slide1: 'You join a startup in an operational role, handling multiple responsibilities. Initial months feel intense and fast-paced.',
      slide2: 'Over 12-18 months, you develop versatile skills, learn to work with limited resources, and see business growth up close.',
      slide3: 'The hidden cost is job stability. Startups can pivot, restructure, or fail, creating uncertainty.',
      slide4: 'Work-life boundaries. Startup environments often blur the line between work and personal time.',
    },
    pivot_points: {
      title: 'What If I Change My Mind?',
      common_pivots: [
        'After 6-12 months: Move to corporate roles (leverage operational skills, gain stability)',
        'After 1-2 years: Move to larger startups (leverage experience, gain structure)',
        'After building skills: Move to consulting (leverage business understanding, gain variety)',
        'Rarely: Complete reset (but startup skills still help in any path)',
      ],
    },
    reality_check: {
      ideal_scenario: [
        'Month 1-3: Fast learning, building versatile skills, seeing impact',
        'Month 4-6: Taking on more responsibility, learning business operations',
        'Month 7-12: Developing expertise, contributing to growth',
        'Year 2: Clear growth path, increased responsibility',
      ],
      reality_check: [
        'Month 1-3: Job stability uncertainty, intense pace, blurred boundaries',
        'Month 4-6: Startups can pivot or restructure, creating uncertainty',
        'Month 7-12: Work-life boundaries can be challenging',
        'Year 2: Success depends on startup success and your role',
      ],
    },
    common_concerns: [
      {
        question: 'Is startup work too risky?',
        answer: 'Startups involve risk, but you gain valuable skills and experience. Many use startup experience to advance in corporate or consulting roles.',
      },
      {
        question: 'What if the startup fails?',
        answer: 'Startup experience is valuable even if the company fails. The skills you build (operations, resource management, adaptability) are valuable in any path.',
      },
      {
        question: 'How do I manage work-life balance?',
        answer: 'Work-life balance in startups can be challenging. Set boundaries early, communicate needs, and prioritize self-care.',
      },
    ],
    success_redefined: {
      title: 'What Success Looks Like Here',
      definition: [
        'Building versatile operational and business skills',
        'Learning to work with limited resources',
        'Seeing business growth and impact up close',
        'Creating options for future career growth',
      ],
      timeline: 'Year 2: Skill building, Year 3: Growth or pivot',
    },
  },
  {
    id: 'bba_financial_analyst',
    path_id: 'bba_financial_analyst',
    career_path_id: 'finance',
    phase: 'specialization',
    title: 'Financial Analyst Path',
    name: 'Financial Analyst',
    icon: '📈',
    gradient: 'from-green-600 to-teal-600',
    description: 'Specializing in financial analysis and investment research',
    slides: {
      slide1: 'You focus on financial analysis roles, working with data, models, and reports. Initial months feel technical and detail-oriented.',
      slide2: 'Over 12-18 months, you develop expertise in financial modeling, market analysis, and investment evaluation. Skills become more specialized.',
      slide3: 'The hidden cost is limited client interaction. Many analyst roles involve more data work than people interaction.',
      slide4: 'Certification requirements. Advancing in finance often requires additional qualifications (CFA, FRM) which take significant time.',
    },
    pivot_points: {
      title: 'What If I Change My Mind?',
      common_pivots: [
        'After 6-12 months: Move to corporate finance (leverage analytical skills, gain variety)',
        'After 1-2 years: Move to consulting (leverage financial analysis, gain strategic focus)',
        'After building skills: Move to data analytics (leverage analytical skills, gain technical focus)',
        'Rarely: Complete reset (but analytical skills still help in any path)',
      ],
    },
    reality_check: {
      ideal_scenario: [
        'Month 1-3: Learning financial modeling, building analytical skills',
        'Month 4-6: Developing expertise, working on meaningful projects',
        'Month 7-12: Building specialized knowledge, considering certifications',
        'Year 2: Clear growth path, increased responsibility',
      ],
      reality_check: [
        'Month 1-3: Limited client interaction, technical and detail-oriented work',
        'Month 4-6: Certification requirements can be time-consuming',
        'Month 7-12: Advancement often requires certifications and specialization',
        'Year 2: Growth depends on certifications and technical expertise',
      ],
    },
    common_concerns: [
      {
        question: 'Do I need certifications to advance?',
        answer: 'Certifications help but aren\'t always required. Many finance roles value analytical skills and experience. You can explore first, then decide on certifications.',
      },
      {
        question: 'Is finance too technical?',
        answer: 'Finance requires analytical thinking, but you can build skills gradually. Many finance roles involve communication and strategy, not just technical work.',
      },
      {
        question: 'What about limited client interaction?',
        answer: 'Many analyst roles are more data-focused, but you can move to client-facing roles later or use analytical skills in other paths.',
      },
    ],
    success_redefined: {
      title: 'What Success Looks Like Here',
      definition: [
        'Building expertise in financial modeling and analysis',
        'Developing specialized knowledge in finance',
        'Creating options for finance career paths',
        'Building analytical skills valuable in any path',
      ],
      timeline: 'Year 2: Specialization, Year 3: Certification or advancement',
    },
  },
  {
    id: 'bba_digital_marketer',
    path_id: 'bba_digital_marketer',
    career_path_id: 'marketing',
    phase: 'specialization',
    title: 'Digital Marketing Specialist Path',
    name: 'Digital Marketing Specialist',
    icon: '🎯',
    gradient: 'from-pink-600 to-rose-600',
    description: 'Specializing in digital marketing, social media, and online campaigns',
    slides: {
      slide1: 'You focus on digital marketing, managing campaigns, social media, and online presence. Initial months feel dynamic and results-driven.',
      slide2: 'Over 12-18 months, you develop expertise in SEO, paid advertising, content strategy, and analytics. Skills become more technical.',
      slide3: 'The hidden cost is platform dependency. Digital marketing success depends on algorithms and platform changes beyond your control.',
      slide4: 'Constant learning curve. Digital marketing tools and platforms evolve rapidly, requiring continuous upskilling.',
    },
    pivot_points: {
      title: 'What If I Change My Mind?',
      common_pivots: [
        'After 6-12 months: Move to brand management (leverage marketing skills, gain strategic focus)',
        'After 1-2 years: Move to content creation (leverage creative skills, gain independence)',
        'After building skills: Move to sales (leverage consumer understanding, gain performance focus)',
        'Rarely: Complete reset (but marketing skills still help in any path)',
      ],
    },
    reality_check: {
      ideal_scenario: [
        'Month 1-3: Dynamic campaigns, building expertise, seeing results',
        'Month 4-6: Developing technical skills, managing multiple platforms',
        'Month 7-12: Building specialized knowledge, seeing campaign success',
        'Year 2: Clear growth path, increased responsibility',
      ],
      reality_check: [
        'Month 1-3: Platform dependency, algorithm changes, learning curve',
        'Month 4-6: Constant upskilling required, tools evolve rapidly',
        'Month 7-12: Success depends on platforms and algorithms',
        'Year 2: Growth requires continuous learning and adaptation',
      ],
    },
    common_concerns: [
      {
        question: 'Is digital marketing too dependent on platforms?',
        answer: 'Digital marketing does depend on platforms, but core skills (consumer understanding, strategy, analytics) are timeless. You can adapt to platform changes while building foundational skills.',
      },
      {
        question: 'How do I keep up with constant changes?',
        answer: 'Continuous learning is part of digital marketing. Focus on building core skills (strategy, analytics, consumer understanding) that transfer across platforms.',
      },
      {
        question: 'What if platforms change or disappear?',
        answer: 'Platforms change, but your skills (consumer understanding, strategy, analytics) are valuable in any marketing role. You can adapt to new platforms.',
      },
    ],
    success_redefined: {
      title: 'What Success Looks Like Here',
      definition: [
        'Building expertise in digital marketing and analytics',
        'Developing technical skills across platforms',
        'Creating portfolio of successful campaigns',
        'Staying updated with trends and platform changes',
      ],
      timeline: 'Year 2: Specialization, Year 3: Advanced expertise or management',
    },
  },
];

// Year 3 Simulation Paths (Career Launch & Leadership)
export const bbaSimulationPathsY3: BBASimulationPath[] = [
  {
    id: 'bba_assistant_manager',
    path_id: 'bba_assistant_manager',
    career_path_id: 'corporate_management',
    phase: 'career_launch',
    title: 'Assistant Manager Path',
    name: 'Assistant Manager',
    icon: '🎯',
    gradient: 'from-blue-700 to-indigo-700',
    description: 'Stepping into management roles with team leadership responsibilities',
    slides: {
      slide1: 'You take on an assistant manager role with team responsibilities. Initial months feel challenging as you balance individual work with leadership.',
      slide2: 'Over 12-18 months, you develop leadership skills, learn to manage people and projects, and build credibility within the organization.',
      slide3: 'The hidden cost is pressure to perform. Management roles come with higher expectations and accountability.',
      slide4: 'People management challenges. Leading teams requires different skills than individual contribution.',
    },
    pivot_points: {
      title: 'What If I Change My Mind?',
      common_pivots: [
        'After 1-2 years: Move to specialized roles (leverage management skills, gain depth)',
        'After 2-3 years: Move to consulting (leverage leadership experience, gain variety)',
        'After building skills: Move to startup roles (leverage management skills, gain autonomy)',
        'Rarely: Complete reset (but management skills still help in any path)',
      ],
    },
    reality_check: {
      ideal_scenario: [
        'Year 1: Clear growth path, supportive team, increasing responsibility',
        'Year 2: Building leadership credibility, managing projects successfully',
        'Year 3: Established in role, clear advancement path, growing network',
      ],
      reality_check: [
        'Year 1: Pressure to perform, people management challenges, balancing work',
        'Year 2: Higher expectations, accountability for team results',
        'Year 3: Advancement depends on company structure and opportunities',
      ],
    },
    common_concerns: [
      {
        question: 'Is management too stressful?',
        answer: 'Management involves pressure, but it also offers growth and impact. Many find fulfillment in leading teams and seeing results.',
      },
      {
        question: 'What if I\'m not good at people management?',
        answer: 'People management is a skill you can develop. Many successful managers learned on the job. Focus on communication, empathy, and clear expectations.',
      },
      {
        question: 'Will I advance quickly enough?',
        answer: 'Advancement in corporate management follows organizational structure. Focus on building skills and delivering results - growth will follow.',
      },
    ],
    success_redefined: {
      title: 'What Success Looks Like Here',
      definition: [
        'Building leadership and management skills',
        'Successfully managing teams and projects',
        'Building credibility and network within organization',
        'Creating options for future career growth',
      ],
      timeline: 'Year 1: Learning, Year 2-3: Building, Year 4-5: Advancing',
    },
    parent_conversation: {
      title: 'Talking to Parents About This Path',
      key_points: [
        'This path offers structured growth and stability in corporate management',
        'Starting salary: ₹3-6 LPA, growing to ₹8-15 LPA in 3-5 years',
        'Career progression follows organizational hierarchy - steady and predictable',
        'MBA can accelerate growth but not always required - work experience matters',
      ],
    },
  },
  {
    id: 'bba_business_owner',
    path_id: 'bba_business_owner',
    career_path_id: 'entrepreneurship',
    phase: 'career_launch',
    title: 'Business Owner Path',
    name: 'Business Owner',
    icon: '🏆',
    gradient: 'from-orange-700 to-amber-700',
    description: 'Launching and running your own business venture',
    slides: {
      slide1: 'You launch your own business, handling everything from operations to sales. Initial months feel all-consuming and intense.',
      slide2: 'Over 12-18 months, you learn to manage cash flow, build customer relationships, and scale operations. Growth depends on your execution.',
      slide3: 'The hidden cost is personal risk. Business ownership involves financial, time, and emotional investment with uncertain returns.',
      slide4: 'Isolation and decision fatigue. As a business owner, you make all major decisions alone, which can be mentally exhausting.',
    },
    pivot_points: {
      title: 'What If I Change My Mind?',
      common_pivots: [
        'After 1-2 years: Move to corporate roles (leverage business experience, gain stability)',
        'After 2-3 years: Move to startup roles (leverage entrepreneurial skills, gain structure)',
        'After building business: Sell or pivot business, use experience for other paths',
        'Rarely: Complete reset (but entrepreneurial skills still help in any path)',
      ],
    },
    reality_check: {
      ideal_scenario: [
        'Year 1: Business launches, initial customers, positive cash flow',
        'Year 2: Growing customer base, scaling operations, building team',
        'Year 3: Established business, stable revenue, clear growth path',
      ],
      reality_check: [
        'Year 1: Financial uncertainty, intense work, learning curve',
        'Year 2: Cash flow challenges, decision fatigue, isolation',
        'Year 3: Success varies significantly - many businesses pivot or fail',
      ],
    },
    common_concerns: [
      {
        question: 'Is entrepreneurship too risky?',
        answer: 'Entrepreneurship involves significant risk, but you can start small and build gradually. Many successful entrepreneurs had failed ventures before success.',
      },
      {
        question: 'What if my business fails?',
        answer: 'Business failure teaches valuable lessons. Many successful entrepreneurs had failed ventures. The skills you build are valuable in any path.',
      },
      {
        question: 'How do I manage the isolation?',
        answer: 'Build a support network of mentors, advisors, and fellow entrepreneurs. Join startup communities and seek guidance when needed.',
      },
    ],
    success_redefined: {
      title: 'What Success Looks Like Here',
      definition: [
        'Building a sustainable business with positive cash flow',
        'Creating value for customers and solving real problems',
        'Learning to manage risk and make decisions',
        'Building skills valuable in any career path',
      ],
      timeline: 'Year 1: Launch, Year 2-3: Build, Year 4-5: Scale or pivot',
    },
    parent_conversation: {
      title: 'Talking to Parents About This Path',
      key_points: [
        'This path offers high growth potential but involves significant risk',
        'Income is variable - may be low initially, can grow significantly if business succeeds',
        'Success depends on execution, adaptability, and market validation',
        'Business experience is valuable even if venture doesn\'t succeed - skills transfer to other paths',
      ],
    },
  },
  {
    id: 'bba_investment_banker',
    path_id: 'bba_investment_banker',
    career_path_id: 'finance',
    phase: 'career_launch',
    title: 'Investment Banking Path',
    name: 'Investment Banking',
    icon: '💎',
    gradient: 'from-green-700 to-emerald-700',
    description: 'Entering investment banking or high-finance roles',
    slides: {
      slide1: 'You enter investment banking or a similar high-finance role. Initial months feel intense with long hours and high stakes.',
      slide2: 'Over 12-18 months, you work on deals, build financial expertise, and develop a strong professional network. Compensation can be high.',
      slide3: 'The hidden cost is work-life balance. Investment banking roles often require 60-80 hour weeks, especially in early years.',
      slide4: 'Burnout risk. The combination of long hours, high pressure, and competitive environment can lead to exhaustion.',
    },
    pivot_points: {
      title: 'What If I Change My Mind?',
      common_pivots: [
        'After 1-2 years: Move to corporate finance (leverage financial skills, gain work-life balance)',
        'After 2-3 years: Move to private equity or venture capital (leverage deal experience, gain strategic focus)',
        'After building skills: Move to consulting (leverage analytical skills, gain variety)',
        'Rarely: Complete reset (but finance skills still help in any path)',
      ],
    },
    reality_check: {
      ideal_scenario: [
        'Year 1: High compensation, learning fast, building network',
        'Year 2: Working on meaningful deals, developing expertise',
        'Year 3: Established in role, strong network, clear advancement path',
      ],
      reality_check: [
        'Year 1: 60-80 hour weeks, high pressure, limited work-life balance',
        'Year 2: Burnout risk, competitive environment, high expectations',
        'Year 3: Advancement depends on performance and firm structure',
      ],
    },
    common_concerns: [
      {
        question: 'Is the work-life balance worth it?',
        answer: 'Investment banking offers high compensation but requires significant time investment. Many use it as a stepping stone to other finance roles with better balance.',
      },
      {
        question: 'How do I avoid burnout?',
        answer: 'Set boundaries where possible, prioritize self-care, and plan exit strategy if needed. Many investment bankers move to other finance roles after 2-3 years.',
      },
      {
        question: 'What if I can\'t handle the pressure?',
        answer: 'Investment banking is demanding, but the skills and network you build are valuable. Many use the experience to advance in other finance or business roles.',
      },
    ],
    success_redefined: {
      title: 'What Success Looks Like Here',
      definition: [
        'Building expertise in finance and deal-making',
        'Developing strong professional network',
        'Earning high compensation and building financial security',
        'Creating options for future career growth',
      ],
      timeline: 'Year 1-2: Learning, Year 3-5: Advancing or pivoting',
    },
    parent_conversation: {
      title: 'Talking to Parents About This Path',
      key_points: [
        'This path offers high earning potential (₹12-20 LPA entry, ₹15-30+ LPA with experience)',
        'Work-life balance is challenging - 60-80 hour weeks are common',
        'Access barriers are high - requires top college or strong network',
        'Many use investment banking as stepping stone to other finance roles',
      ],
    },
  },
  {
    id: 'bba_brand_manager',
    path_id: 'bba_brand_manager',
    career_path_id: 'marketing',
    phase: 'career_launch',
    title: 'Brand Manager Path',
    name: 'Brand Manager',
    icon: '⭐',
    gradient: 'from-pink-700 to-purple-700',
    description: 'Managing brand strategy and marketing for established products',
    slides: {
      slide1: 'You take on brand management responsibilities, overseeing product marketing and strategy. Initial months feel strategic and cross-functional.',
      slide2: 'Over 12-18 months, you learn to balance creative vision with business objectives, manage budgets, and coordinate with multiple teams.',
      slide3: 'The hidden cost is accountability for results. Brand performance directly impacts your career trajectory.',
      slide4: 'Stakeholder management. Brand managers must navigate competing priorities from sales, finance, and creative teams.',
    },
    pivot_points: {
      title: 'What If I Change My Mind?',
      common_pivots: [
        'After 1-2 years: Move to digital marketing (leverage brand skills, gain technical focus)',
        'After 2-3 years: Move to sales (leverage consumer understanding, gain performance focus)',
        'After building skills: Move to consulting (leverage strategic thinking, gain variety)',
        'Rarely: Complete reset (but marketing skills still help in any path)',
      ],
    },
    reality_check: {
      ideal_scenario: [
        'Year 1: Strategic work, managing brands, seeing results',
        'Year 2: Building expertise, managing budgets, coordinating teams',
        'Year 3: Established in role, clear advancement path, growing network',
      ],
      reality_check: [
        'Year 1: Accountability for results, stakeholder management challenges',
        'Year 2: Brand performance pressure, competing priorities',
        'Year 3: Advancement depends on brand success and company structure',
      ],
    },
    common_concerns: [
      {
        question: 'What if my brand doesn\'t perform?',
        answer: 'Brand performance varies, but you can learn from failures. Focus on building skills and understanding consumers - results will follow.',
      },
      {
        question: 'How do I manage competing priorities?',
        answer: 'Stakeholder management is a key skill in brand management. Learn to communicate clearly, set expectations, and balance competing needs.',
      },
      {
        question: 'Is brand management too stressful?',
        answer: 'Brand management involves accountability, but it also offers strategic work and impact. Many find fulfillment in building brands and seeing results.',
      },
    ],
    success_redefined: {
      title: 'What Success Looks Like Here',
      definition: [
        'Building expertise in brand strategy and marketing',
        'Successfully managing brands and seeing results',
        'Developing strategic thinking and stakeholder management',
        'Creating options for future career growth',
      ],
      timeline: 'Year 1: Learning, Year 2-3: Building, Year 4-5: Advancing',
    },
    parent_conversation: {
      title: 'Talking to Parents About This Path',
      key_points: [
        'This path offers creative and strategic work in brand management',
        'Starting salary: ₹4-8 LPA, growing to ₹8-15 LPA in 3-5 years',
        'Career growth can be fast in digital marketing, steady in brand management',
        'MBA helps for brand management and strategic roles, less critical for digital marketing',
      ],
    },
  },
];

// Export alias function for getBBASimulationPathById
export function getBBASimulationPathById(pathId: string): BBASimulationPath | undefined {
  // Search across all year arrays
  return bbaSimulationPathsY1.find(p => p.id === pathId || p.path_id === pathId) ||
         bbaSimulationPathsY2.find(p => p.id === pathId || p.path_id === pathId) ||
         bbaSimulationPathsY3.find(p => p.id === pathId || p.path_id === pathId);
}

// Export SimulationPath type alias for compatibility
export type SimulationPath = BBASimulationPath;
