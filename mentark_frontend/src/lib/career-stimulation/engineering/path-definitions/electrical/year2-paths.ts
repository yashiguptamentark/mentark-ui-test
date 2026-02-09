/**
 * ELECTRICAL YEAR 2 PATH DEFINITIONS
 * 
 * Defines career paths for Electrical Year 2 students
 * Year 2 Focus: "Project-Oriented" - Theory isn't enough, practical implementation is key
 */

import { SlideType } from '../../slide-templates';

export interface ElectricalY2Path {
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

export const electricalY2Paths: ElectricalY2Path[] = [
  {
    id: 'power_systems_projects',
    name: 'Power Systems Projects',
    description: 'Building practical skills through power system design projects - load flow analysis, protection systems, grid stability.',
    icon: '⚡',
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
        'academic_practical_application_index',
        'academic_problem_solving_readiness_index',
        'problem_solving_index'
      ],
      secondary: [
        'academic_conceptual_readiness_index',
        'cognitive_structuring_index',
        'analytical_thinking_index'
      ],
      negative: [
        'exploratory_thinking_index'
      ]
    },
    isExplorationFocused: true,
    requiresProjectWork: true
  },
  {
    id: 'control_systems_projects',
    name: 'Control Systems Projects',
    description: 'Building practical skills through control system projects - PID controllers, automation, PLC programming, SCADA systems.',
    icon: '🎛️',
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
        'analytical_thinking_index',
        'cognitive_structuring_index'
      ],
      negative: [
        'abstract_reasoning_index'
      ]
    },
    isExplorationFocused: true,
    requiresProjectWork: true
  },
  {
    id: 'embedded_systems_projects',
    name: 'Embedded Systems Projects',
    description: 'Building practical skills through embedded systems projects - microcontroller programming, IoT applications, sensor integration.',
    icon: '🔌',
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
        'problem_solving_index',
        'academic_problem_solving_readiness_index'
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
    id: 'renewable_energy_projects',
    name: 'Renewable Energy Projects',
    description: 'Building practical skills through renewable energy projects - solar panel systems, wind energy, battery management, grid integration.',
    icon: '🌱',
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
        'academic_conceptual_readiness_index',
        'analytical_thinking_index',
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
    id: 'iot_smart_grid_projects',
    name: 'IoT & Smart Grid Projects',
    description: 'Building practical skills through IoT and smart grid projects - smart meters, energy monitoring, demand response systems, grid automation.',
    icon: '🏭',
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
        'exploratory_thinking_index',
        'problem_solving_index'
      ],
      secondary: [
        'academic_problem_solving_readiness_index',
        'cognitive_structuring_index',
        'analytical_thinking_index'
      ],
      negative: [
        'abstract_reasoning_index'
      ]
    },
    isExplorationFocused: true,
    requiresProjectWork: true
  }
];

