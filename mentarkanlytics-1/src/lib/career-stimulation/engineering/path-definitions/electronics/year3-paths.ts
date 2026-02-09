/**
 * ELECTRONICS YEAR 3 PATH DEFINITIONS
 * 
 * Defines career paths for Electronics Year 3 students
 * Year 3 Focus: "Internship-Focused + Benefits" - Start with internship preparation and add other beneficial information
 */

import { SlideType } from '../../slide-templates';

export interface ElectronicsY3Path {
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

export const electronicsY3Paths: ElectronicsY3Path[] = [
  {
    id: 'vlsi_design_specialization',
    name: 'VLSI & Chip Design Specialization',
    description: 'Specializing in VLSI design, chip architecture, and semiconductor industry.',
    icon: '🔬',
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
    isMastersPath: true,
    isInternshipFocused: true
  },
  {
    id: 'embedded_systems_specialization',
    name: 'Embedded Systems & IoT Specialization',
    description: 'Specializing in embedded systems, IoT, and firmware development.',
    icon: '⚙️',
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
    isMastersPath: false,
    isInternshipFocused: true
  },
  {
    id: 'hardware_engineering_specialization',
    name: 'Hardware Engineering Specialization',
    description: 'Specializing in circuit design, PCB design, and hardware testing.',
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
    isMastersPath: false,
    isInternshipFocused: true
  },
  {
    id: 'signal_processing_specialization',
    name: 'Signal Processing Specialization',
    description: 'Specializing in signal processing, communication systems, and DSP.',
    icon: '📡',
    gradient: 'from-purple-500 to-pink-500',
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
        'academic_practical_application_index'
      ]
    },
    isMastersPath: true,
    isInternshipFocused: true
  },
  {
    id: 'power_electronics_specialization',
    name: 'Power Electronics Specialization',
    description: 'Specializing in power systems, energy management, and electrical systems.',
    icon: '⚡',
    gradient: 'from-yellow-500 to-orange-500',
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
    isMastersPath: false,
    isInternshipFocused: true
  }
];

