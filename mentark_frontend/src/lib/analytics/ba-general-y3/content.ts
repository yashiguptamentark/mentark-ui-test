/**
 * MENTARK — BA GENERAL YEAR 3 (CONTENT)
 * 
 * Enhanced stimulation content with:
 * - Year-by-year reality check
 * - Pivot points
 * - Parent conversation points
 * - Common concerns
 * - Success redefined
 */

import { BACategoryId, BASimulation } from './types';

// =====================================================
// STIMULATION DEFINITIONS
// =====================================================

export const BA_SIMULATIONS: Record<BACategoryId, BASimulation> = {
  // ============================================================================
  // STIMULATION A: STRUCTURED STABILITY PATH (Government & Public Service)
  // ============================================================================
  government_public_service: {
    categoryId: 'government_public_service',
    title: 'Structured Stability Path',
    slides: [
      {
        title: 'What the early phase often feels like',
        year_range: 'Year 0-1',
        content: 'Life becomes exam- or syllabus-oriented. Progress feels slow, but predictable. Daily routines matter more than bursts of effort. Social life may reduce as focus increases.',
      },
      {
        title: 'What tends to become important',
        year_range: 'Year 2-3',
        content: 'Consistency matters more than intensity. Confidence grows through repetition, not excitement. Managing expectations (yours and family\'s) becomes crucial. Mock tests and revisions become the rhythm.',
      },
      {
        title: 'How this path usually evolves',
        year_range: 'Year 4-6',
        content: 'Stability increases. Growth comes through seniority, specialization, or institutional trust. Options open: specialization, lateral moves, or deepening stability. Respect and security become tangible.',
      },
      {
        title: 'The longer view',
        year_range: 'Year 6-8',
        content: 'You\'re established. Career becomes predictable in the best sense. Growth is through promotions, postings, or domain expertise. Work-life balance improves with seniority.',
      },
    ],
    pivot_points: {
      title: 'What If I Change My Mind?',
      common_pivots: [
        'After 1-2 years: Move to content/communication (leverage exam prep skills)',
        'After 3-4 years: Move to policy/NGO (leverage stability + domain knowledge)',
        'After clearing: Move to academia (leverage expertise for teaching/research)',
        'Rarely: Complete reset (but your structured discipline still helps)',
      ],
    },
    parent_conversation: {
      title: 'Talking to Parents About This Path',
      key_points: [
        'This path offers long-term stability which aligns with my values',
        'The timeline is 1-3 years to clear exams and begin placement',
        'I\'ve researched this and it fits how I work and think',
        'Government jobs offer security that grows over time',
      ],
    },
    reality_check: {
      ideal_scenario: [
        'Year 1-2: Focused preparation, preliminary clears',
        'Year 2-3: Main exam cleared, training begins',
        'Year 3-4: Posted, stable income, growing respect',
      ],
      reality_check: [
        'Year 1-2: Multiple attempts may be needed',
        'Year 2-3: Emotional patience required',
        'Year 3-4: Posting location may not be ideal initially',
      ],
    },
    common_concerns: [
      {
        question: 'Will I feel stuck?',
        answer: 'Structure doesn\'t mean stagnation. Many use this as a foundation for later exploration. The stability enables life choices that risky paths don\'t.',
      },
      {
        question: 'Is this too safe?',
        answer: 'Safety and growth aren\'t opposites. Stability enables risk-taking in other areas of life. Many find meaning through the work itself, not just the adventure.',
      },
      {
        question: 'What if I fail multiple times?',
        answer: 'Each attempt builds knowledge and discipline. Many successful candidates cleared after 3-4 attempts. The skills transfer to other structured paths.',
      },
    ],
    success_redefined: {
      title: 'What Success Looks Like Here',
      definition: [
        'Clearing an exam that lakhs attempt',
        'Building expertise in governance and policy',
        'Contributing to public systems and society',
        'Achieving stability that enables other life goals',
      ],
      timeline: '3-5 years to feel "settled", 6-8 years to feel "established"',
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
        title: 'What the early phase often feels like',
        year_range: 'Year 0-2',
        content: 'You invest deeply in understanding. External validation is limited initially. Income is delayed but learning is rich. Identity shifts from student to emerging scholar.',
      },
      {
        title: 'What tends to become important',
        year_range: 'Year 2-4',
        content: 'Recognition comes through credibility rather than visibility. Publishing, presenting, and networking matter. Finding your niche becomes crucial. Mentorship relationships deepen.',
      },
      {
        title: 'How this path usually evolves',
        year_range: 'Year 4-6',
        content: 'Your value grows steadily through expertise and specialization. Teaching or research positions become accessible. Your BA background gives you broader perspective than pure specialists.',
      },
      {
        title: 'The longer view',
        year_range: 'Year 6-10',
        content: 'You\'re a recognized expert in your domain. Options multiply: university positions, consultancy, policy advisory, research fellowships. The depth you built becomes your differentiator.',
      },
    ],
    pivot_points: {
      title: 'What If I Change My Mind?',
      common_pivots: [
        'After MA: Move to content/journalism (leverage research and writing)',
        'After 2-3 years: Move to policy/NGO (leverage expertise for impact)',
        'After research: Move to teaching (leverage depth for education)',
        'Rarely: Corporate transition (but your analytical depth helps)',
      ],
    },
    parent_conversation: {
      title: 'Talking to Parents About This Path',
      key_points: [
        'This path builds deep expertise that becomes valuable over time',
        'The timeline is 2-4 years before income stabilizes',
        'Recognition comes through publications and expertise, not just salary',
        'Many respected careers grow from academic depth',
      ],
    },
    reality_check: {
      ideal_scenario: [
        'Year 1-2: Deep learning, first publications',
        'Year 3-4: Recognition through credibility',
        'Year 5+: Value grows through specialization',
      ],
      reality_check: [
        'Year 1-2: May feel slow, external validation limited',
        'Year 3-4: Recognition comes gradually, not dramatically',
        'Year 5+: Growth is steady, not exponential',
      ],
    },
    common_concerns: [
      {
        question: 'Is academia too slow?',
        answer: 'Slow doesn\'t mean unproductive. The depth you build becomes rare and valuable. Patience now creates options later.',
      },
      {
        question: 'Will I earn enough?',
        answer: 'Initial years have lower income, but academic positions offer stability and growth. Many supplement with consulting, writing, or teaching.',
      },
      {
        question: 'What if I don\'t like research?',
        answer: 'Academia includes teaching, policy work, and administration. Research is one path, not the only one. Your MA opens multiple doors.',
      },
    ],
    success_redefined: {
      title: 'What Success Looks Like Here',
      definition: [
        'Becoming a recognized voice in your domain',
        'Contributing to knowledge and understanding',
        'Teaching and shaping future thinkers',
        'Building credibility that compounds over time',
      ],
      timeline: '3-5 years to feel "credible", 6-8 years to feel "established"',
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
        title: 'What the early phase often feels like',
        year_range: 'Year 0-1.5',
        content: 'You explore roles and environments. Identity feels fluid, not fixed. Income may be inconsistent. Building portfolio and presence matters more than titles.',
      },
      {
        title: 'What tends to become important',
        year_range: 'Year 2-4',
        content: 'Patterns emerge through experience. Some paths naturally drop away. Your unique voice and style become your differentiator. Networking and visibility matter.',
      },
      {
        title: 'How this path usually evolves',
        year_range: 'Year 4-6',
        content: 'Your strength comes from adaptability and perspective rather than linear growth. Multiple income streams become possible. Your BA background gives you context others lack.',
      },
      {
        title: 'The longer view',
        year_range: 'Year 6-8',
        content: 'You\'ve built a personal brand. Options multiply: editorial, strategy, consulting, entrepreneurship. The exploration phase gives you breadth that specialists lack.',
      },
    ],
    pivot_points: {
      title: 'What If I Change My Mind?',
      common_pivots: [
        'After 1-2 years: Move to corporate communications (leverage writing skills)',
        'After 2-3 years: Move to policy/NGO (leverage content + impact)',
        'After establishing: Move to consulting (leverage expertise)',
        'Rarely: Structured paths (but your communication skills transfer)',
      ],
    },
    parent_conversation: {
      title: 'Talking to Parents About This Path',
      key_points: [
        'This path uses my natural ability to express and communicate',
        'Income may vary initially but grows with portfolio and reputation',
        'Modern careers in content are legitimate and growing rapidly',
        'This allows creativity while building professional skills',
      ],
    },
    reality_check: {
      ideal_scenario: [
        'Year 1-2: Building portfolio, initial recognition',
        'Year 3-4: Consistent income, growing audience',
        'Year 5+: Multiple opportunities, personal brand',
      ],
      reality_check: [
        'Year 1-2: Income inconsistent, rejection common',
        'Year 3-4: Growth requires consistent output',
        'Year 5+: Success depends on self-promotion and networking',
      ],
    },
    common_concerns: [
      {
        question: 'Is this a "real" career?',
        answer: 'Content and communication are core to modern business. Every organization needs people who can write, present, and communicate. This is increasingly valued, not less.',
      },
      {
        question: 'Will income be stable?',
        answer: 'Early years have variable income. Building skills and portfolio leads to stability. Many successful professionals started this way.',
      },
      {
        question: 'What if I\'m not creative enough?',
        answer: 'Creativity can be developed. Consistency and clarity matter more than genius. Your BA trains you to think and express—that\'s the foundation.',
      },
    ],
    success_redefined: {
      title: 'What Success Looks Like Here',
      definition: [
        'Building a body of work that represents you',
        'Creating impact through ideas and expression',
        'Developing multiple income streams',
        'Having freedom to choose what you work on',
      ],
      timeline: '2-3 years to feel "established", 4-5 years to feel "stable"',
    },
  },
  
  // ============================================================================
  // STIMULATION D: POLICY, NGO & DEVELOPMENT PATH
  // ============================================================================
  policy_ngo_development: {
    categoryId: 'policy_ngo_development',
    title: 'Impact & Development Path',
    slides: [
      {
        title: 'What the early phase often feels like',
        year_range: 'Year 0-2',
        content: 'You connect work to meaning from day one. Field exposure is high. Salaries are lower than corporate, but purpose is clearer. Learning is hands-on and contextual.',
      },
      {
        title: 'What tends to become important',
        year_range: 'Year 2-4',
        content: 'Domain expertise grows. Network in social sector expands. Opportunities for leadership in programs emerge. Your BA context helps you understand systems holistically.',
      },
      {
        title: 'How this path usually evolves',
        year_range: 'Year 4-6',
        content: 'You become a domain expert. Consulting, research, and policy roles open. Impact becomes measurable. Work-life integration feels natural.',
      },
      {
        title: 'The longer view',
        year_range: 'Year 6-10',
        content: 'You\'re a respected voice in your domain. Options: senior program roles, policy advisory, starting initiatives, international organizations. Impact compounds over time.',
      },
    ],
    pivot_points: {
      title: 'What If I Change My Mind?',
      common_pivots: [
        'After 1-2 years: Move to corporate CSR (leverage sector knowledge)',
        'After 3-4 years: Move to policy/government (leverage field experience)',
        'After establishing: Move to consulting (leverage domain expertise)',
        'Rarely: Pure corporate (but your perspective on impact helps)',
      ],
    },
    parent_conversation: {
      title: 'Talking to Parents About This Path',
      key_points: [
        'This path focuses on meaningful social impact',
        'Salaries are lower initially but stable in established organizations',
        'My interest in society and people drives this choice',
        'Many respected careers exist in development and policy sectors',
      ],
    },
    reality_check: {
      ideal_scenario: [
        'Year 1-2: Field learning, program involvement',
        'Year 3-4: Domain expertise, leadership opportunities',
        'Year 5+: Impact visible, options multiply',
      ],
      reality_check: [
        'Year 1-2: Salaries lower than peers in corporate',
        'Year 3-4: Bureaucracy and constraints exist',
        'Year 5+: Growth depends on organization and funding',
      ],
    },
    common_concerns: [
      {
        question: 'Will I earn enough?',
        answer: 'Initial salaries are lower, but established NGOs and policy organizations offer competitive packages. Impact work is increasingly professionalized.',
      },
      {
        question: 'Is this sustainable long-term?',
        answer: 'The development sector is large and growing. Career paths exist in NGOs, government, international organizations, and consulting. Sustainability depends on skill building.',
      },
      {
        question: 'Will my BA be valued?',
        answer: 'BA backgrounds are highly valued in this sector. Understanding society, governance, and communication are core skills. Your degree is an asset, not a limitation.',
      },
    ],
    success_redefined: {
      title: 'What Success Looks Like Here',
      definition: [
        'Creating measurable positive impact',
        'Building expertise in a domain you care about',
        'Working with purpose, not just for paycheck',
        'Contributing to systems change, not just individual outcomes',
      ],
      timeline: '2-3 years to feel "grounded", 5-6 years to feel "established"',
    },
  },
  
  // ============================================================================
  // STIMULATION E: TRANSITION & REINVENTION PATH (Management & Transition)
  // ============================================================================
  management_transition: {
    categoryId: 'management_transition',
    title: 'Transition & Reinvention Path',
    slides: [
      {
        title: 'What the early phase often feels like',
        year_range: 'Year 0-1',
        content: 'You reframe your identity rather than abandon it. Entrance preparation begins. Financial and time investment required. Clarity about why you\'re transitioning matters.',
      },
      {
        title: 'What tends to become important',
        year_range: 'Year 1-3',
        content: 'Your BA foundation supports context, ethics, and critical thinking. You\'re building new skills while leveraging old perspectives. Network in new domain grows.',
      },
      {
        title: 'How this path usually evolves',
        year_range: 'Year 3-5',
        content: 'You operate at intersections rather than silos. Your unique background becomes a differentiator. Career options multiply as you combine domains.',
      },
      {
        title: 'The longer view',
        year_range: 'Year 5-8',
        content: 'You\'ve successfully pivoted. Options open in corporate, entrepreneurship, consulting. Your BA + professional degree combination is rare and valuable.',
      },
    ],
    pivot_points: {
      title: 'What If I Change My Mind?',
      common_pivots: [
        'During preparation: Return to BA-aligned paths (time invested still helps)',
        'After degree: Move to related fields (leverage new credentials)',
        'After experience: Move to consulting (leverage combined expertise)',
        'Rarely: Return to pure BA paths (but your new skills add value)',
      ],
    },
    parent_conversation: {
      title: 'Talking to Parents About This Path',
      key_points: [
        'This path requires investment but opens new career doors',
        'MBA/LLB helps transition to corporate/legal careers',
        'My BA foundation provides unique perspective that specialists lack',
        'Timeline is 2-3 years of education then strong placement prospects',
      ],
    },
    reality_check: {
      ideal_scenario: [
        'Year 1: Clear entrance, join program',
        'Year 2-3: Complete degree, strong placements',
        'Year 4+: Established in new domain',
      ],
      reality_check: [
        'Year 1: Preparation competitive and stressful',
        'Year 2-3: Degree is demanding, requires full commitment',
        'Year 4+: Success depends on performance and network',
      ],
    },
    common_concerns: [
      {
        question: 'Am I starting over?',
        answer: 'You\'re adding, not replacing. Your BA gives you context and perspective that pure specialists lack. Transitions are additions, not deletions.',
      },
      {
        question: 'Is the investment worth it?',
        answer: 'ROI depends on the program and your commitment. Top programs have strong placement records. Research thoroughly before committing.',
      },
      {
        question: 'Will I compete with commerce/science graduates?',
        answer: 'BA graduates bring critical thinking, communication, and context that technical backgrounds often lack. Many organizations value this diversity.',
      },
    ],
    success_redefined: {
      title: 'What Success Looks Like Here',
      definition: [
        'Successfully pivoting while leveraging your foundation',
        'Operating at intersections where others can\'t',
        'Building a career that combines multiple strengths',
        'Creating options that pure specialists don\'t have',
      ],
      timeline: '3-4 years to feel "settled", 5-6 years to feel "established"',
    },
  },
};

// =====================================================
// GET STIMULATION FOR CATEGORY
// =====================================================

export function getSimulationForCategory(categoryId: BACategoryId): BASimulation {
  return BA_SIMULATIONS[categoryId];
}

// =====================================================
// GET RELEVANT STIMULATIONS FOR USER
// =====================================================

export function getRelevantSimulations(
  recommendedCategoryIds: BACategoryId[],
  maxSimulations: number = 2
): BASimulation[] {
  // Return stimulations for top recommended categories
  return recommendedCategoryIds
    .slice(0, maxSimulations)
    .map(id => BA_SIMULATIONS[id]);
}

// =====================================================
// WHAT I WISH I KNEW CONTENT
// =====================================================

export const WHAT_I_WISH_I_KNEW = [
  'Most people don\'t have it figured out—they just act anyway.',
  'Your first step doesn\'t define your whole career.',
  'Parents worry because they care, not because you\'re failing.',
  'Comparison is natural but not useful.',
  'Clarity comes from doing, not thinking.',
  'Multiple paths can work—there\'s rarely just one "right" choice.',
  'Your BA gives you perspective that specialists often lack.',
  'Starting somewhere is better than waiting for the perfect option.',
];

// =====================================================
// NEXT 30 DAYS MICRO-ACTIONS
// =====================================================

export function getNext30DaysActions(
  readinessLevel: 'Low' | 'Moderate' | 'High',
  topCategories: BACategoryId[]
): string[] {
  const baseActions = [
    'Research 2-3 specific paths (not all 5)',
    'Talk to 1-2 people in those fields',
    'Understand what each path actually demands (time, money, effort)',
    'Don\'t decide yet—just gather real information',
  ];
  
  const categorySpecificActions: Record<BACategoryId, string> = {
    government_public_service: 'Look up one exam syllabus and timeline',
    postgraduation_academia: 'Research 2-3 MA programs in your interest area',
    content_writing_communication: 'Write or create one piece of content this month',
    policy_ngo_development: 'Find and reach out to one person working in development',
    management_transition: 'Research entrance exam dates and requirements',
  };
  
  const actions = [...baseActions];
  
  if (topCategories.length > 0) {
    const specificAction = categorySpecificActions[topCategories[0]];
    if (specificAction) {
      actions.push(specificAction);
    }
  }
  
  return actions;
}

// =====================================================
// BOUNDARY STATEMENT
// =====================================================

export const BOUNDARY_STATEMENT = 
  'These insights describe patterns—not limits. They help narrow choices, not decide them.';

// =====================================================
// CTA CONTENT
// =====================================================

export const CTA_CONTENT = {
  button_text: 'Explore Possible Directions',
  subtext: 'See what paths usually suit patterns like yours.',
};


