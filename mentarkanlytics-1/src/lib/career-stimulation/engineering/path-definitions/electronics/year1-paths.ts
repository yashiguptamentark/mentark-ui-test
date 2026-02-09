/**
 * ELECTRONICS YEAR 1 PATH DEFINITIONS
 * 
 * Defines career paths for Electronics Year 1 students
 * Year 1 Focus: "Job Role Roadmaps" - Concept exploration, students don't know what roles exist
 */

import { SlideType } from '../../slide-templates';

export interface ElectronicsY1Path {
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

export const electronicsY1Paths: ElectronicsY1Path[] = [
  {
    id: 'vlsi_engineer_roadmap',
    name: 'VLSI & Chip Design Engineer (Roadmap)',
    description: 'Exploring the role of VLSI Engineer - designing chips, semiconductor architecture, and hardware systems.',
    icon: '🔬',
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
        'abstract_reasoning_index'
      ],
      secondary: [
        'analytical_thinking_index',
        'cognitive_structuring_index',
        'pattern_recognition_index'
      ],
      negative: [
        'exploratory_thinking_index'
      ]
    },
    isFoundationFocused: true,
    requiresEarlyExposure: true
  },
  {
    id: 'embedded_engineer_roadmap',
    name: 'Embedded Systems Engineer (Roadmap)',
    description: 'Exploring the role of Embedded Systems Engineer - developing firmware, IoT devices, and hardware-software integration.',
    icon: '⚙️',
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
    isFoundationFocused: true,
    requiresEarlyExposure: true
  },
  {
    id: 'hardware_engineer_roadmap',
    name: 'Hardware Engineer (Roadmap)',
    description: 'Exploring the role of Hardware Engineer - designing circuits, PCBs, and testing hardware systems.',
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
    id: 'signal_processing_engineer_roadmap',
    name: 'Signal Processing Engineer (Roadmap)',
    description: 'Exploring the role of Signal Processing Engineer - working with DSP, communication systems, and signal analysis.',
    icon: '📡',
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
        'academic_practical_application_index'
      ]
    },
    isFoundationFocused: true,
    requiresEarlyExposure: true
  },
  {
    id: 'power_electronics_engineer_roadmap',
    name: 'Power Electronics Engineer (Roadmap)',
    description: 'Exploring the role of Power Electronics Engineer - designing power conversion systems and energy management solutions.',
    icon: '⚡',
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
    isFoundationFocused: true,
    requiresEarlyExposure: true
  }
];

