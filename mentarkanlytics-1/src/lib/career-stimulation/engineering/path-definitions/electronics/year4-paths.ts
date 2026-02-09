/**
 * ELECTRONICS YEAR 4 PATH DEFINITIONS
 * 
 * Defines career paths for Electronics Year 4 students
 * Year 4 Focus: "Most Important Information" - Critical information for placement and career decisions
 */

import { SlideType } from '../../slide-templates';

export interface ElectronicsY4Path {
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

export const electronicsY4Paths: ElectronicsY4Path[] = [
  {
    id: 'vlsi_design_path',
    name: 'VLSI & Chip Design',
    description: 'VLSI design, chip architecture, semiconductor industry. Deep technical focus, hardware design.',
    icon: '🔬',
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
    isStartupPath: false,
    requiresHighTechSkills: true
  },
  {
    id: 'embedded_systems_path',
    name: 'Embedded Systems & IoT',
    description: 'Embedded systems, IoT, firmware development. Hardware-software integration focus.',
    icon: '⚙️',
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
    isStartupPath: true,
    requiresHighTechSkills: true
  },
  {
    id: 'hardware_engineering_path',
    name: 'Hardware Engineering',
    description: 'Circuit design, PCB design, hardware testing. Product development focus.',
    icon: '🔧',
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
    isStartupPath: true,
    requiresHighTechSkills: true
  },
  {
    id: 'signal_processing_path',
    name: 'Signal Processing & Communication',
    description: 'Signal processing, communication systems, DSP. Math-heavy, algorithm-focused.',
    icon: '📡',
    gradient: 'from-purple-500 to-pink-500',
    slideSequence: [
      'reality_check',
      'why_fits',
      'tech_stack',
      'what_learn',
      'project_portfolio',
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
    isStartupPath: false,
    requiresHighTechSkills: true
  },
  {
    id: 'power_electronics_path',
    name: 'Power Electronics & Systems',
    description: 'Power systems, energy management, electrical systems. Industry-focused, stable career.',
    icon: '⚡',
    gradient: 'from-yellow-500 to-orange-500',
    slideSequence: [
      'reality_check',
      'why_fits',
      'tech_stack',
      'what_learn',
      'project_portfolio',
      'financial_reality',
      'career_progression',
      'challenges_tradeoffs',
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
    isMastersPath: false,
    isStartupPath: false,
    requiresHighTechSkills: true
  },
  {
    id: 'research_masters_path',
    name: 'Research & Advanced Studies',
    description: 'Masters/PhD, research labs, academia. Depth-oriented, delayed payoff.',
    icon: '🎓',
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
        'academic_practical_application_index',
        'decision_confidence_index'
      ]
    },
    isMastersPath: true,
    isStartupPath: false,
    requiresHighTechSkills: true
  }
];

