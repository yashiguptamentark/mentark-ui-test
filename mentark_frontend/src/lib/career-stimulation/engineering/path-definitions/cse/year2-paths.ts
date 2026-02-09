/**
 * CSE YEAR 2 PATH DEFINITIONS
 * 
 * Defines career paths for CSE Year 2 students
 * Year 2 Focus: "Project-Oriented" - Theory isn't enough, practical implementation is key
 */

import { SlideType } from '../../slide-templates';

export interface CSEY2Path {
  id: string;
  name: string;
  description: string;
  icon: string;
  gradient: string;
  
  // Which slides to show for this path (6-8 slides, Year 2 focused on exploration)
  slideSequence: SlideType[];
  
  // Scoring signals (which analytics signals match this path)
  scoringSignals: {
    primary: string[];    // Must match (high weight: 0.4)
    secondary: string[];  // Nice to have (medium weight: 0.3)
    negative: string[];   // Red flags (reduce score: -0.3)
  };
  
  // Path-specific metadata
  isExplorationFocused?: boolean;
  requiresProjectWork?: boolean;
}

export const cseY2Paths: CSEY2Path[] = [
  {
    id: 'backend_systems_projects',
    name: 'Backend & Systems Projects',
    description: 'Building practical skills through backend and systems projects - APIs, databases, distributed systems, infrastructure.',
    icon: '⚙️',
    gradient: 'from-blue-500 to-indigo-500',
    slideSequence: [
      'reality_check',
      'tech_stack',
      'project_portfolio',
      'what_learn',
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
    isExplorationFocused: true,
    requiresProjectWork: true
  },
  {
    id: 'fullstack_projects',
    name: 'Full-Stack Projects',
    description: 'Building practical skills through full-stack projects - web applications, APIs, databases, frontend frameworks.',
    icon: '🚀',
    gradient: 'from-purple-500 to-pink-500',
    slideSequence: [
      'reality_check',
      'tech_stack',
      'project_portfolio',
      'what_learn',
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
    isExplorationFocused: true,
    requiresProjectWork: true
  },
  {
    id: 'data_ml_projects',
    name: 'Data & ML Projects',
    description: 'Building practical skills through data and ML projects - data pipelines, machine learning models, AI applications.',
    icon: '📊',
    gradient: 'from-green-500 to-emerald-500',
    slideSequence: [
      'reality_check',
      'tech_stack',
      'project_portfolio',
      'what_learn',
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
    isExplorationFocused: true,
    requiresProjectWork: true
  },
  {
    id: 'devops_projects',
    name: 'DevOps & Infrastructure Projects',
    description: 'Building practical skills through DevOps projects - cloud infrastructure, CI/CD pipelines, automation, monitoring.',
    icon: '🔧',
    gradient: 'from-orange-500 to-red-500',
    slideSequence: [
      'reality_check',
      'tech_stack',
      'project_portfolio',
      'what_learn',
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
    isExplorationFocused: true,
    requiresProjectWork: true
  },
  {
    id: 'mobile_projects',
    name: 'Mobile App Projects',
    description: 'Building practical skills through mobile app projects - iOS/Android apps, cross-platform development, user experience.',
    icon: '📱',
    gradient: 'from-cyan-500 to-blue-500',
    slideSequence: [
      'reality_check',
      'tech_stack',
      'project_portfolio',
      'what_learn',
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
        'decision_confidence_index',
        'academic_conceptual_readiness_index',
        'analytical_thinking_index'
      ],
      negative: [
        'abstract_reasoning_index' // Too high = prefers theory over practical
      ]
    },
    isExplorationFocused: true,
    requiresProjectWork: true
  },
  {
    id: 'product_projects',
    name: 'Product Engineering Projects',
    description: 'Building practical skills through product engineering projects - user-facing features, product thinking, technical leadership.',
    icon: '💡',
    gradient: 'from-violet-500 to-purple-500',
    slideSequence: [
      'reality_check',
      'tech_stack',
      'project_portfolio',
      'what_learn',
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
        'academic_conceptual_readiness_index'
      ]
    },
    isExplorationFocused: true,
    requiresProjectWork: true
  }
];

