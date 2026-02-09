/**
 * ELECTRICAL YEAR 3 PATH DEFINITIONS
 * 
 * Defines career paths for Electrical Year 3 students
 * Year 3 Focus: "Internship-Focused + Benefits" - Start with internship preparation and add other beneficial information
 */

import { SlideType } from '../../slide-templates';

export interface ElectricalY3Path {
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
  isInternshipFocused?: boolean;
}

export const electricalY3Paths: ElectricalY3Path[] = [
  {
    id: 'power_systems_specialization',
    name: 'Power Systems Specialization',
    description: 'Specializing in power systems engineering - preparing for internships in power utilities, grid operators, and energy companies.',
    icon: '⚡',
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
    isInternshipFocused: true
  },
  {
    id: 'control_systems_specialization',
    name: 'Control Systems Specialization',
    description: 'Specializing in control systems engineering - preparing for internships in automation, manufacturing, and industrial control companies.',
    icon: '🎛️',
    gradient: 'from-green-500 to-emerald-500',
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
    isInternshipFocused: true
  },
  {
    id: 'power_electronics_specialization',
    name: 'Power Electronics Specialization',
    description: 'Specializing in power electronics - preparing for internships in power conversion, renewable energy, and electronics companies.',
    icon: '🔋',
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
    isInternshipFocused: true
  },
  {
    id: 'renewable_energy_specialization',
    name: 'Renewable Energy Specialization',
    description: 'Specializing in renewable energy systems - preparing for internships in solar, wind, and clean energy companies.',
    icon: '🌱',
    gradient: 'from-cyan-500 to-blue-500',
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
    isInternshipFocused: true
  },
  {
    id: 'smart_grid_specialization',
    name: 'Smart Grid Specialization',
    description: 'Specializing in smart grid technologies - preparing for internships in grid modernization, IoT, and energy management companies.',
    icon: '🏭',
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
    isInternshipFocused: true
  }
];

