/**
 * CSE YEAR 3 PATH DEFINITIONS
 * 
 * Defines career paths for CSE Year 3 students
 * Year 3 Focus: "Internship-Focused + Benefits" - Start with internship preparation and add other beneficial information
 */

import { SlideType } from '../../slide-templates';

export interface CSEY3Path {
  id: string;
  name: string;
  description: string;
  icon: string;
  gradient: string;
  
  // Which slides to show for this path (7-9 slides)
  slideSequence: SlideType[];
  
  // Scoring signals (which analytics signals match this path)
  scoringSignals: {
    primary: string[];    // Must match (high weight: 0.4)
    secondary: string[];  // Nice to have (medium weight: 0.3)
    negative: string[];   // Red flags (reduce score: -0.3)
  };
  
  // Path-specific metadata
  isMastersPath?: boolean;
  requiresHighFinancialSupport?: boolean;
  isInternshipFocused?: boolean;
}

export const cseY3Paths: CSEY3Path[] = [
  {
    id: 'backend_systems_specialization',
    name: 'Backend & Systems Specialization',
    description: 'Specializing in backend development, distributed systems, and infrastructure. Deep technical focus.',
    icon: '⚙️',
    gradient: 'from-blue-500 to-indigo-500',
    slideSequence: [
      'reality_check',
      'interview_prep',
      'specialization',
      'project_portfolio',
      'financial_reality',
      'career_progression',
      'masters_vs_job',
      'challenges_tradeoffs',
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
    requiresHighFinancialSupport: false,
    isInternshipFocused: true
  },
  {
    id: 'fullstack_product_specialization',
    name: 'Full-Stack & Product Specialization',
    description: 'Specializing in full-stack development, product engineering, and user-facing features.',
    icon: '🚀',
    gradient: 'from-purple-500 to-pink-500',
    slideSequence: [
      'reality_check',
      'interview_prep',
      'specialization',
      'project_portfolio',
      'financial_reality',
      'career_progression',
      'masters_vs_job',
      'challenges_tradeoffs',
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
    requiresHighFinancialSupport: false,
    isInternshipFocused: true
  },
  {
    id: 'data_ml_specialization',
    name: 'Data Engineering & ML Specialization',
    description: 'Specializing in data pipelines, ML engineering, and AI systems. Math-heavy, research-oriented.',
    icon: '📊',
    gradient: 'from-green-500 to-emerald-500',
    slideSequence: [
      'reality_check',
      'why_fits',
      'tech_stack',
      'what_learn',
      'project_portfolio',
      'specialization',
      'masters_vs_job',
      'interview_prep',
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
    requiresHighFinancialSupport: true,
    isInternshipFocused: true
  },
  {
    id: 'devops_sre_specialization',
    name: 'DevOps & SRE Specialization',
    description: 'Specializing in infrastructure, automation, reliability engineering, and operations.',
    icon: '🔧',
    gradient: 'from-orange-500 to-red-500',
    slideSequence: [
      'reality_check',
      'interview_prep',
      'specialization',
      'project_portfolio',
      'financial_reality',
      'career_progression',
      'masters_vs_job',
      'challenges_tradeoffs',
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
    requiresHighFinancialSupport: false,
    isInternshipFocused: true
  },
  {
    id: 'product_management_specialization',
    name: 'Technical Product Management Specialization',
    description: 'Specializing in product strategy, technical leadership, and cross-functional work.',
    icon: '💡',
    gradient: 'from-cyan-500 to-blue-500',
    slideSequence: [
      'reality_check',
      'why_fits',
      'what_learn',
      'interview_prep',
      'financial_reality',
      'career_progression',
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
    requiresHighFinancialSupport: false,
    isInternshipFocused: true
  },
  {
    id: 'research_masters_specialization',
    name: 'Research & Advanced Studies Specialization',
    description: 'Specializing in research, Masters/PhD preparation, and academic depth.',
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
    requiresHighFinancialSupport: true,
    isInternshipFocused: false
  }
];

