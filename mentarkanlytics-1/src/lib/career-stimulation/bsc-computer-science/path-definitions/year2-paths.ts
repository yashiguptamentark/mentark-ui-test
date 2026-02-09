/**
 * B.Sc Computer Science Year 2 Path Definitions
 * 
 * Year 2 Focus: "Capability Testing" - Projects, exposure, testing fit
 */

import { SlideType } from '../../bsc/slide-templates';

export interface BScCSY2Path {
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
}

export const bscCsY2Paths: BScCSY2Path[] = [
  {
    id: 'fullstack_development',
    name: 'Full-Stack Development',
    description: 'Building end-to-end web applications with frontend and backend technologies.',
    icon: '🔄',
    gradient: 'from-blue-600 to-cyan-600',
    slideSequence: [
      'reality_check',
      'why_fits',
      'what_learn',
      'career_progression',
      'how_better',
      'next_steps'
    ],
    scoringSignals: {
      primary: [
        'problem_structuring_strength',
        'systems_interaction_thinking',
        'execution_endurance'
      ],
      secondary: [
        'abstraction_decomposition',
        'systematic_debugging',
        'data_structure_reasoning'
      ],
      negative: [
        'debugging_anxiety',
        'task_avoidance',
        'syntax_reliance'
      ]
    }
  },
  {
    id: 'data_engineering',
    name: 'Data Engineering',
    description: 'Building data pipelines, ETL processes, and data infrastructure.',
    icon: '📈',
    gradient: 'from-purple-600 to-indigo-600',
    slideSequence: [
      'reality_check',
      'why_fits',
      'what_learn',
      'career_progression',
      'how_better',
      'next_steps'
    ],
    scoringSignals: {
      primary: [
        'systems_interaction_thinking',
        'data_structure_reasoning',
        'problem_structuring_strength'
      ],
      secondary: [
        'math_to_computation_linking',
        'execution_endurance',
        'systematic_debugging'
      ],
      negative: [
        'example_dependent_learning',
        'comfort_based_choice'
      ]
    }
  },
  {
    id: 'ml_ai_engineering',
    name: 'ML/AI Engineering',
    description: 'Building machine learning models, AI systems, and intelligent applications.',
    icon: '🤖',
    gradient: 'from-green-600 to-emerald-600',
    slideSequence: [
      'reality_check',
      'why_fits',
      'what_learn',
      'career_progression',
      'how_better',
      'next_steps'
    ],
    scoringSignals: {
      primary: [
        'math_to_computation_linking',
        'abstraction_decomposition',
        'algorithmic_reasoning_entry'
      ],
      secondary: [
        'logic_first_orientation',
        'data_structure_reasoning',
        'systems_interaction_thinking'
      ],
      negative: [
        'syntax_reliance',
        'example_dependent_learning',
        'trial_error_preference'
      ]
    }
  },
  {
    id: 'backend_systems',
    name: 'Backend Systems',
    description: 'Building scalable backend systems, APIs, and server infrastructure.',
    icon: '⚙️',
    gradient: 'from-orange-600 to-red-600',
    slideSequence: [
      'reality_check',
      'why_fits',
      'what_learn',
      'career_progression',
      'how_better',
      'next_steps'
    ],
    scoringSignals: {
      primary: [
        'systems_interaction_thinking',
        'problem_structuring_strength',
        'execution_endurance'
      ],
      secondary: [
        'data_structure_reasoning',
        'systematic_debugging',
        'complexity_navigation'
      ],
      negative: [
        'debugging_anxiety',
        'task_avoidance',
        'avoidant_engagement'
      ]
    }
  },
  {
    id: 'frontend_specialization',
    name: 'Frontend Specialization',
    description: 'Building user interfaces, frontend frameworks, and user experience.',
    icon: '🎨',
    gradient: 'from-pink-600 to-rose-600',
    slideSequence: [
      'reality_check',
      'why_fits',
      'what_learn',
      'career_progression',
      'how_better',
      'next_steps'
    ],
    scoringSignals: {
      primary: [
        'abstraction_decomposition',
        'systematic_debugging',
        'execution_endurance'
      ],
      secondary: [
        'trial_error_preference',
        'practice_dependence',
        'analogy_based_understanding'
      ],
      negative: [
        'syntax_reliance',
        'debugging_anxiety'
      ]
    }
  }
];

