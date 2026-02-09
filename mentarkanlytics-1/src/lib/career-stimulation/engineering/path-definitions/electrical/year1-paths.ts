/**
 * ELECTRICAL YEAR 1 PATH DEFINITIONS
 * 
 * Defines career paths for Electrical Year 1 students
 * Year 1 Focus: "Job Role Roadmaps" - Concept exploration, students don't know what roles exist
 */

import { SlideType } from '../../slide-templates';

export interface ElectricalY1Path {
  id: string;
  name: string;
  description: string;
  icon: string;
  gradient: string;
  slideSequence: SlideType[];
  scoringSignals: {
    primary: string[];
    secondary: string[];
    negative: string[];
  };
  isFoundationFocused?: boolean;
  requiresEarlyExposure?: boolean;
}

export const electricalY1Paths: ElectricalY1Path[] = [
  {
    id: 'power_systems_engineer_roadmap',
    name: 'Power Systems Engineer (Roadmap)',
    description: 'Exploring the role of Power Systems Engineer - designing, operating, and maintaining electrical power systems and grids.',
    icon: '⚡',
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
        'academic_conceptual_readiness_index',
        'academic_problem_solving_readiness_index',
        'analytical_thinking_index'
      ],
      secondary: [
        'pattern_recognition_index',
        'cognitive_structuring_index',
        'academic_learning_stability_index'
      ],
      negative: [
        'exploratory_thinking_index'
      ]
    },
    isFoundationFocused: true,
    requiresEarlyExposure: true
  },
  {
    id: 'control_systems_engineer_roadmap',
    name: 'Control Systems Engineer (Roadmap)',
    description: 'Exploring the role of Control Systems Engineer - designing and implementing automated control systems for industrial processes.',
    icon: '🎛️',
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
        'analytical_thinking_index'
      ],
      secondary: [
        'academic_problem_solving_readiness_index',
        'pattern_recognition_index',
        'cognitive_structuring_index'
      ],
      negative: [
        'academic_practical_application_index'
      ]
    },
    isFoundationFocused: true,
    requiresEarlyExposure: true
  },
  {
    id: 'electrical_design_engineer_roadmap',
    name: 'Electrical Design Engineer (Roadmap)',
    description: 'Exploring the role of Electrical Design Engineer - designing electrical systems, circuits, and components for various applications.',
    icon: '🔌',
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
        'academic_problem_solving_readiness_index',
        'problem_solving_index'
      ],
      secondary: [
        'academic_conceptual_readiness_index',
        'cognitive_structuring_index',
        'pattern_recognition_index'
      ],
      negative: [
        'abstract_reasoning_index'
      ]
    },
    isFoundationFocused: true,
    requiresEarlyExposure: true
  },
  {
    id: 'power_electronics_engineer_roadmap',
    name: 'Power Electronics Engineer (Roadmap)',
    description: 'Exploring the role of Power Electronics Engineer - designing power conversion systems, inverters, and energy management solutions.',
    icon: '🔋',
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
        'academic_problem_solving_readiness_index',
        'academic_conceptual_readiness_index',
        'problem_solving_index'
      ],
      secondary: [
        'academic_practical_application_index',
        'analytical_thinking_index',
        'cognitive_structuring_index'
      ],
      negative: [
        'exploratory_thinking_index'
      ]
    },
    isFoundationFocused: true,
    requiresEarlyExposure: true
  },
  {
    id: 'renewable_energy_engineer_roadmap',
    name: 'Renewable Energy Engineer (Roadmap)',
    description: 'Exploring the role of Renewable Energy Engineer - designing and implementing solar, wind, and other renewable energy systems.',
    icon: '🌱',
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
        'academic_conceptual_readiness_index',
        'analytical_thinking_index',
        'decision_confidence_index'
      ],
      negative: [
        'abstract_reasoning_index'
      ]
    },
    isFoundationFocused: true,
    requiresEarlyExposure: true
  },
  {
    id: 'grid_operations_engineer_roadmap',
    name: 'Grid Operations Engineer (Roadmap)',
    description: 'Exploring the role of Grid Operations Engineer - managing and optimizing electrical grid operations, load balancing, and system reliability.',
    icon: '🏭',
    gradient: 'from-yellow-500 to-orange-500',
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
        'analytical_thinking_index',
        'decision_confidence_index'
      ],
      secondary: [
        'academic_conceptual_readiness_index',
        'cognitive_structuring_index',
        'academic_learning_stability_index'
      ],
      negative: [
        'exploratory_thinking_index'
      ]
    },
    isFoundationFocused: true,
    requiresEarlyExposure: true
  },
  {
    id: 'electrical_project_manager_roadmap',
    name: 'Electrical Project Manager (Roadmap)',
    description: 'Exploring the role of Electrical Project Manager - leading electrical projects, coordinating teams, and managing resources.',
    icon: '📊',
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
        'academic_conceptual_readiness_index'
      ]
    },
    isFoundationFocused: true,
    requiresEarlyExposure: false
  },
  {
    id: 'rd_engineer_roadmap',
    name: 'Research & Development Engineer (Roadmap)',
    description: 'Exploring the role of R&D Engineer - conducting research, developing new electrical technologies, and innovation.',
    icon: '🔬',
    gradient: 'from-indigo-500 to-blue-500',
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
        'exploratory_thinking_index'
      ],
      secondary: [
        'analytical_thinking_index',
        'academic_problem_solving_readiness_index',
        'pattern_recognition_index'
      ],
      negative: [
        'academic_practical_application_index'
      ]
    },
    isFoundationFocused: true,
    requiresEarlyExposure: false
  }
];

