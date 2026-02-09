/**
 * B.Sc Computer Science Year 1 Path Definitions
 * 
 * Year 1 Focus: "Foundation Building & Early Awareness" - Discovery, awareness, no pressure
 */

import { SlideType } from '../../bsc/slide-templates';

export interface BScCSY1Path {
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

export const bscCsY1Paths: BScCSY1Path[] = [
  {
    id: 'software_development_awareness',
    name: 'Software Development (Awareness)',
    description: 'Building awareness of software development, coding practices, and programming fundamentals.',
    icon: '💻',
    gradient: 'from-blue-500 to-cyan-500',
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
        'logic_first_orientation',
        'algorithmic_reasoning_entry',
        'abstraction_decomposition'
      ],
      secondary: [
        'math_to_computation_linking',
        'systematic_debugging',
        'execution_endurance'
      ],
      negative: [
        'syntax_reliance',
        'debugging_anxiety',
        'task_avoidance'
      ]
    },
    isFoundationFocused: true,
    requiresEarlyExposure: true
  },
  {
    id: 'data_science_awareness',
    name: 'Data Science & Analytics (Awareness)',
    description: 'Building awareness of data analysis, statistics, and data-driven decision making.',
    icon: '📊',
    gradient: 'from-purple-500 to-indigo-500',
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
        'systematic_debugging',
        'analogy_based_understanding'
      ],
      negative: [
        'syntax_reliance',
        'example_dependent_learning'
      ]
    },
    isFoundationFocused: true,
    requiresEarlyExposure: true
  },
  {
    id: 'research_academia_awareness',
    name: 'Research & Academia (Awareness)',
    description: 'Building awareness of research paths, theoretical computer science, and academic careers.',
    icon: '🔬',
    gradient: 'from-green-500 to-emerald-500',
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
        'logic_first_orientation',
        'abstraction_decomposition',
        'algorithmic_reasoning_entry'
      ],
      secondary: [
        'math_to_computation_linking',
        'analogy_based_understanding',
        'execution_endurance'
      ],
      negative: [
        'trial_error_preference',
        'practice_dependence',
        'comfort_based_choice'
      ]
    },
    isFoundationFocused: true,
    requiresEarlyExposure: true
  },
  {
    id: 'systems_devops_awareness',
    name: 'System Administration & DevOps (Awareness)',
    description: 'Building awareness of system administration, infrastructure, and DevOps practices.',
    icon: '⚙️',
    gradient: 'from-orange-500 to-red-500',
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
        'procedural_following',
        'systematic_debugging',
        'practice_dependence'
      ],
      negative: [
        'debugging_anxiety',
        'task_avoidance',
        'avoidant_engagement'
      ]
    },
    isFoundationFocused: true,
    requiresEarlyExposure: true
  },
  {
    id: 'web_development_awareness',
    name: 'Web Development (Awareness)',
    description: 'Building awareness of web technologies, frontend/backend development, and web applications.',
    icon: '🌐',
    gradient: 'from-pink-500 to-rose-500',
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
        'pattern_lookup_dependency'
      ],
      negative: [
        'syntax_reliance',
        'debugging_anxiety'
      ]
    },
    isFoundationFocused: true,
    requiresEarlyExposure: true
  }
];

