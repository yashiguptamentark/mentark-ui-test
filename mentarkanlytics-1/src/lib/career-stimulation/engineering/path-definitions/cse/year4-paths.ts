/**
 * CSE YEAR 4 PATH DEFINITIONS
 * 
 * Defines career paths for CSE Year 4 students
 * Year 4 Focus: "Most Important Information" - Critical information for placement and career decisions
 */

import { SlideType } from '../../slide-templates';

export interface CSEY4Path {
  id: string;
  name: string;
  description: string;
  icon: string;
  gradient: string;
  
  // Which slides to show for this path
  slideSequence: SlideType[];
  
  // Scoring signals (which analytics signals match this path)
  scoringSignals: {
    primary: string[];    // Must match (high weight: 0.4)
    secondary: string[];  // Nice to have (medium weight: 0.3)
    negative: string[];   // Red flags (reduce score: -0.3)
  };
  
  // Path-specific metadata
  isMastersPath?: boolean; // Does this path involve Masters decision?
  isStartupPath?: boolean; // Startup vs FAANG decision?
  requiresHighTechSkills?: boolean;
}

export const cseY4Paths: CSEY4Path[] = [
  {
    id: 'backend_systems_path',
    name: 'Backend & Systems Engineering',
    description: 'Backend development, distributed systems, infrastructure. Deep technical focus, systems thinking.',
    icon: '⚙️',
    gradient: 'from-blue-500 to-indigo-500',
    slideSequence: [
      'reality_check',
      'financial_reality',
      'startup_vs_faang',
      'interview_prep',
      'career_progression',
      'challenges_tradeoffs',
      'masters_vs_job',
      'how_better',
      'next_steps'
    ],
    scoringSignals: {
      primary: [
        'academic_problem_solving_readiness_index',
        'academic_conceptual_readiness_index',
        'problem_solving_index',
        'analytical_thinking_index'
      ],
      secondary: [
        'academic_practical_application_index',
        'cognitive_structuring_index',
        'pattern_recognition_index'
      ],
      negative: [
        'exploratory_thinking_index' // Too high = prefers variety over depth
      ]
    },
    isMastersPath: false,
    isStartupPath: false,
    requiresHighTechSkills: true
  },
  {
    id: 'fullstack_product_path',
    name: 'Full-Stack & Product Engineering',
    description: 'Full-stack development, product engineering, user-facing features. Balance of technical and product thinking.',
    icon: '🚀',
    gradient: 'from-purple-500 to-pink-500',
    slideSequence: [
      'reality_check',
      'financial_reality',
      'startup_vs_faang',
      'interview_prep',
      'career_progression',
      'challenges_tradeoffs',
      'masters_vs_job',
      'how_better',
      'next_steps'
    ],
    scoringSignals: {
      primary: [
        'academic_practical_application_index',
        'exploratory_thinking_index',
        'academic_problem_solving_readiness_index'
      ],
      secondary: [
        'academic_conceptual_readiness_index',
        'analytical_thinking_index',
        'decision_confidence_index'
      ],
      negative: [
        // No strong negatives - versatile path
      ]
    },
    isMastersPath: false,
    isStartupPath: true,
    requiresHighTechSkills: true
  },
  {
    id: 'data_ml_path',
    name: 'Data Engineering & Machine Learning',
    description: 'Data pipelines, ML engineering, AI systems. Math-heavy, research-oriented, growing field.',
    icon: '📊',
    gradient: 'from-green-500 to-emerald-500',
    slideSequence: [
      'reality_check',
      'why_fits',
      'tech_stack',
      'what_learn',
      'project_portfolio',
      'masters_vs_job',
      'financial_reality',
      'career_progression',
      'challenges_tradeoffs',
      'how_better',
      'next_steps'
    ],
    scoringSignals: {
      primary: [
        'academic_conceptual_readiness_index',
        'abstract_reasoning_index',
        'pattern_recognition_index',
        'academic_problem_solving_readiness_index'
      ],
      secondary: [
        'analytical_thinking_index',
        'academic_learning_stability_index',
        'cognitive_structuring_index'
      ],
      negative: [
        'academic_practical_application_index' // Too high = prefers hands-on over theory
      ]
    },
    isMastersPath: true,
    isStartupPath: false,
    requiresHighTechSkills: true
  },
  {
    id: 'devops_sre_path',
    name: 'DevOps & Site Reliability',
    description: 'Infrastructure, automation, reliability engineering. Operational focus, high responsibility.',
    icon: '🔧',
    gradient: 'from-orange-500 to-red-500',
    slideSequence: [
      'reality_check',
      'financial_reality',
      'startup_vs_faang',
      'interview_prep',
      'career_progression',
      'challenges_tradeoffs',
      'masters_vs_job',
      'how_better',
      'next_steps'
    ],
    scoringSignals: {
      primary: [
        'academic_practical_application_index',
        'problem_solving_index',
        'academic_problem_solving_readiness_index'
      ],
      secondary: [
        'cognitive_structuring_index',
        'decision_confidence_index',
        'academic_learning_stability_index'
      ],
      negative: [
        'abstract_reasoning_index' // Too high = prefers theory over operations
      ]
    },
    isMastersPath: false,
    isStartupPath: true,
    requiresHighTechSkills: true
  },
  {
    id: 'product_management_path',
    name: 'Technical Product Management',
    description: 'Product strategy, technical leadership, cross-functional work. Technical + business acumen.',
    icon: '💡',
    gradient: 'from-cyan-500 to-blue-500',
    slideSequence: [
      'reality_check',
      'why_fits',
      'what_learn',
      'financial_reality',
      'career_progression',
      'startup_vs_faang',
      'challenges_tradeoffs',
      'how_better',
      'next_steps'
    ],
    scoringSignals: {
      primary: [
        'exploratory_thinking_index',
        'decision_confidence_index',
        'academic_practical_application_index'
      ],
      secondary: [
        'analytical_thinking_index',
        'academic_problem_solving_readiness_index',
        'academic_conceptual_readiness_index'
      ],
      negative: [
        'academic_conceptual_readiness_index' // Too high = prefers deep tech over product
      ]
    },
    isMastersPath: false,
    isStartupPath: true,
    requiresHighTechSkills: false
  },
  {
    id: 'research_masters_path',
    name: 'Research & Advanced Studies',
    description: 'Masters/PhD, research labs, academia. Depth-oriented, delayed payoff, academic focus.',
    icon: '🔬',
    gradient: 'from-violet-500 to-purple-500',
    slideSequence: [
      'reality_check',
      'why_fits',
      'what_learn',
      'masters_vs_job',
      'financial_reality',
      'career_progression',
      'challenges_tradeoffs',
      'how_better',
      'next_steps'
    ],
    scoringSignals: {
      primary: [
        'academic_conceptual_readiness_index',
        'abstract_reasoning_index',
        'academic_learning_stability_index',
        'pattern_recognition_index'
      ],
      secondary: [
        'analytical_thinking_index',
        'cognitive_structuring_index',
        'academic_problem_solving_readiness_index'
      ],
      negative: [
        'academic_practical_application_index', // Too high = prefers industry over research
        'decision_confidence_index' // Too low = may struggle with research uncertainty
      ]
    },
    isMastersPath: true,
    isStartupPath: false,
    requiresHighTechSkills: true
  }
];

