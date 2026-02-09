/**
 * CSE YEAR 1 PATH DEFINITIONS
 * 
 * Defines career paths for CSE Year 1 students
 * Year 1 Focus: "Job Role Roadmaps" - Concept exploration, students don't know what roles exist
 */

import { SlideType } from '../../slide-templates';

export interface CSEY1Path {
  id: string;
  name: string;
  description: string;
  icon: string;
  gradient: string;
  
  // Which slides to show for this path (5-6 slides, Year 1 is simpler)
  slideSequence: SlideType[];
  
  // Scoring signals (which analytics signals match this path)
  scoringSignals: {
    primary: string[];    // Must match (high weight: 0.4)
    secondary: string[];  // Nice to have (medium weight: 0.3)
    negative: string[];   // Red flags (reduce score: -0.3)
  };
  
  // Path-specific metadata
  isFoundationFocused?: boolean;
  requiresEarlyExposure?: boolean;
}

export const cseY1Paths: CSEY1Path[] = [
  {
    id: 'backend_systems_engineer_roadmap',
    name: 'Backend & Systems Engineer (Roadmap)',
    description: 'Exploring the role of Backend & Systems Engineer - designing, building, and maintaining server-side systems and infrastructure.',
    icon: '⚙️',
    gradient: 'from-blue-500 to-indigo-500',
    slideSequence: [
      'reality_check',
      'career_progression',
      'what_learn',
      'comparison',
      'why_fits',
      'next_steps'
    ],
    scoringSignals: {
      primary: [
        'academic_problem_solving_readiness_index',
        'academic_conceptual_readiness_index',
        'problem_solving_index'
      ],
      secondary: [
        'analytical_thinking_index',
        'cognitive_structuring_index',
        'academic_practical_application_index'
      ],
      negative: [
        'exploratory_thinking_index' // Too high = prefers variety over depth
      ]
    },
    isFoundationFocused: true,
    requiresEarlyExposure: true
  },
  {
    id: 'fullstack_engineer_roadmap',
    name: 'Full-Stack Engineer (Roadmap)',
    description: 'Exploring the role of Full-Stack Engineer - building end-to-end web applications, working with both frontend and backend technologies.',
    icon: '🌐',
    gradient: 'from-purple-500 to-pink-500',
    slideSequence: [
      'reality_check',
      'career_progression',
      'what_learn',
      'comparison',
      'why_fits',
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
    isFoundationFocused: true,
    requiresEarlyExposure: true
  },
  {
    id: 'data_ml_engineer_roadmap',
    name: 'Data & ML Engineer (Roadmap)',
    description: 'Exploring the role of Data & ML Engineer - building data pipelines, machine learning models, and AI systems.',
    icon: '📊',
    gradient: 'from-green-500 to-emerald-500',
    slideSequence: [
      'reality_check',
      'career_progression',
      'what_learn',
      'comparison',
      'why_fits',
      'next_steps'
    ],
    scoringSignals: {
      primary: [
        'academic_conceptual_readiness_index',
        'abstract_reasoning_index',
        'pattern_recognition_index'
      ],
      secondary: [
        'analytical_thinking_index',
        'academic_problem_solving_readiness_index',
        'academic_learning_stability_index'
      ],
      negative: [
        'academic_practical_application_index' // Too high = prefers hands-on over theory
      ]
    },
    isFoundationFocused: true,
    requiresEarlyExposure: true
  },
  {
    id: 'mobile_engineer_roadmap',
    name: 'Mobile Engineer (Roadmap)',
    description: 'Exploring the role of Mobile Engineer - developing iOS and Android applications, mobile-first user experiences.',
    icon: '📱',
    gradient: 'from-cyan-500 to-blue-500',
    slideSequence: [
      'reality_check',
      'career_progression',
      'what_learn',
      'comparison',
      'why_fits',
      'next_steps'
    ],
    scoringSignals: {
      primary: [
        'academic_practical_application_index',
        'exploratory_thinking_index',
        'academic_problem_solving_readiness_index'
      ],
      secondary: [
        'decision_confidence_index',
        'academic_conceptual_readiness_index',
        'analytical_thinking_index'
      ],
      negative: [
        'abstract_reasoning_index' // Too high = prefers theory over practical
      ]
    },
    isFoundationFocused: true,
    requiresEarlyExposure: true
  },
  {
    id: 'devops_engineer_roadmap',
    name: 'DevOps & Infrastructure Engineer (Roadmap)',
    description: 'Exploring the role of DevOps Engineer - managing infrastructure, automation, cloud platforms, and deployment pipelines.',
    icon: '🔧',
    gradient: 'from-orange-500 to-red-500',
    slideSequence: [
      'reality_check',
      'career_progression',
      'what_learn',
      'comparison',
      'why_fits',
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
    isFoundationFocused: true,
    requiresEarlyExposure: true
  },
  {
    id: 'product_engineer_roadmap',
    name: 'Product Engineer (Roadmap)',
    description: 'Exploring the role of Product Engineer - combining technical skills with product thinking, working on user-facing features.',
    icon: '💡',
    gradient: 'from-violet-500 to-purple-500',
    slideSequence: [
      'reality_check',
      'career_progression',
      'what_learn',
      'comparison',
      'why_fits',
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
    isFoundationFocused: true,
    requiresEarlyExposure: false
  }
];

