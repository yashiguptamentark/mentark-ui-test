/**
 * ELECTRICAL YEAR 4 PATH DEFINITIONS
 * 
 * Defines career paths for Electrical Year 4 students
 * Year 4 Focus: "Most Important Information" - Critical information for placement and career decisions
 */

import { SlideType } from '../../slide-templates';

export interface ElectricalY4Path {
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
  isMastersPath?: boolean;
  isStartupPath?: boolean;
  requiresHighTechSkills?: boolean;
}

export const electricalY4Paths: ElectricalY4Path[] = [
  {
    id: 'power_systems_career_path',
    name: 'Power Systems Career Path',
    description: 'Power systems engineering career - critical placement information, financial reality, and career progression for power utilities and grid operators.',
    icon: '⚡',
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
        'academic_conceptual_readiness_index',
        'academic_problem_solving_readiness_index',
        'analytical_thinking_index',
        'decision_confidence_index'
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
    isMastersPath: true,
    isStartupPath: false,
    requiresHighTechSkills: true
  },
  {
    id: 'control_systems_career_path',
    name: 'Control Systems Career Path',
    description: 'Control systems engineering career - critical placement information, financial reality, and career progression for automation and industrial control companies.',
    icon: '🎛️',
    gradient: 'from-green-500 to-emerald-500',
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
        'academic_conceptual_readiness_index',
        'abstract_reasoning_index',
        'analytical_thinking_index',
        'decision_confidence_index'
      ],
      secondary: [
        'academic_problem_solving_readiness_index',
        'academic_learning_stability_index',
        'cognitive_structuring_index'
      ],
      negative: [
        'academic_practical_application_index'
      ]
    },
    isMastersPath: true,
    isStartupPath: false,
    requiresHighTechSkills: true
  },
  {
    id: 'power_electronics_career_path',
    name: 'Power Electronics Career Path',
    description: 'Power electronics career - critical placement information, financial reality, and career progression for power conversion and electronics companies.',
    icon: '🔋',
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
        'academic_problem_solving_readiness_index',
        'academic_conceptual_readiness_index',
        'problem_solving_index',
        'decision_confidence_index'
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
    isMastersPath: true,
    isStartupPath: false,
    requiresHighTechSkills: true
  },
  {
    id: 'renewable_energy_career_path',
    name: 'Renewable Energy Career Path',
    description: 'Renewable energy career - critical placement information, financial reality, and career progression for solar, wind, and clean energy companies.',
    icon: '🌱',
    gradient: 'from-cyan-500 to-blue-500',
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
        'academic_problem_solving_readiness_index',
        'decision_confidence_index'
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
    isMastersPath: false,
    isStartupPath: true,
    requiresHighTechSkills: false
  },
  {
    id: 'smart_grid_career_path',
    name: 'Smart Grid Career Path',
    description: 'Smart grid career - critical placement information, financial reality, and career progression for grid modernization, IoT, and energy management companies.',
    icon: '🏭',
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
        'problem_solving_index',
        'decision_confidence_index'
      ],
      secondary: [
        'academic_problem_solving_readiness_index',
        'analytical_thinking_index',
        'cognitive_structuring_index'
      ],
      negative: [
        'abstract_reasoning_index'
      ]
    },
    isMastersPath: false,
    isStartupPath: true,
    requiresHighTechSkills: false
  }
];

