/**
 * ELECTRONICS YEAR 2 PATH DEFINITIONS
 * 
 * Defines career paths for Electronics Year 2 students
 * Year 2 Focus: "Project-Oriented" - Theory isn't enough, practical implementation is key
 */

import { SlideType } from '../../slide-templates';

export interface ElectronicsY2Path {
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
  isExplorationFocused?: boolean;
  requiresProjectWork?: boolean;
}

export const electronicsY2Paths: ElectronicsY2Path[] = [
  {
    id: 'vlsi_projects',
    name: 'VLSI & Chip Design Projects',
    description: 'Building practical skills through VLSI projects - chip design, simulation, verification, semiconductor systems.',
    icon: '🔬',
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
        'academic_conceptual_readiness_index',
        'academic_problem_solving_readiness_index',
        'abstract_reasoning_index',
        'analytical_thinking_index'
      ],
      secondary: [
        'academic_practical_application_index',
        'cognitive_structuring_index',
        'pattern_recognition_index'
      ],
      negative: [
        'exploratory_thinking_index'
      ]
    },
    isExplorationFocused: true,
    requiresProjectWork: true
  },
  {
    id: 'embedded_projects',
    name: 'Embedded Systems & IoT Projects',
    description: 'Building practical skills through embedded systems projects - firmware development, IoT devices, microcontroller programming.',
    icon: '⚙️',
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
        'academic_practical_application_index',
        'academic_problem_solving_readiness_index',
        'problem_solving_index'
      ],
      secondary: [
        'academic_conceptual_readiness_index',
        'cognitive_structuring_index',
        'decision_confidence_index'
      ],
      negative: [
        'abstract_reasoning_index'
      ]
    },
    isExplorationFocused: true,
    requiresProjectWork: true
  },
  {
    id: 'hardware_projects',
    name: 'Hardware Engineering Projects',
    description: 'Building practical skills through hardware projects - circuit design, PCB layout, hardware prototyping, testing.',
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
    isExplorationFocused: true,
    requiresProjectWork: true
  },
  {
    id: 'signal_processing_projects',
    name: 'Signal Processing Projects',
    description: 'Building practical skills through signal processing projects - DSP implementation, communication systems, signal analysis.',
    icon: '📡',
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
        'academic_practical_application_index'
      ]
    },
    isExplorationFocused: true,
    requiresProjectWork: true
  },
  {
    id: 'power_electronics_projects',
    name: 'Power Electronics Projects',
    description: 'Building practical skills through power electronics projects - power conversion, energy management, electrical systems.',
    icon: '⚡',
    gradient: 'from-yellow-500 to-orange-500',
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
        'problem_solving_index'
      ],
      secondary: [
        'academic_practical_application_index',
        'cognitive_structuring_index',
        'decision_confidence_index'
      ],
      negative: [
        'exploratory_thinking_index'
      ]
    },
    isExplorationFocused: true,
    requiresProjectWork: true
  }
];

