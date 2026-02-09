/**
 * B.Sc Computer Science Year 3 Path Definitions
 * 
 * Year 3 Focus: "Critical Decisions" - M.Sc vs Job, placement prep, specialization
 */

import { SlideType } from '../../bsc/slide-templates';

export interface BScCSY3Path {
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
  mastersType?: 'msc' | 'mtech';
}

export const bscCsY3Paths: BScCSY3Path[] = [
  {
    id: 'msc_cs_phd_academia',
    name: 'M.Sc CS → PhD → Academia',
    description: 'Pursuing advanced research in computer science through M.Sc and PhD programs.',
    icon: '🎓',
    gradient: 'from-blue-700 to-indigo-700',
    slideSequence: [
      'reality_check',
      'why_fits',
      'financial_reality',
      'masters_vs_job',
      'career_progression',
      'challenges_tradeoffs',
      'comparison',
      'next_steps'
    ],
    scoringSignals: {
      primary: [
        'logic_first_orientation',
        'abstraction_decomposition',
        'advanced_systems_thinking'
      ],
      secondary: [
        'algorithmic_reasoning_entry',
        'mathematical_synthesis_orientation',
        'complexity_navigation'
      ],
      negative: [
        'trial_error_preference',
        'practice_dependence',
        'comfort_based_choice'
      ]
    },
    isMastersPath: true,
    mastersType: 'msc'
  },
  {
    id: 'mtech_industry_research',
    name: 'M.Tech → Industry Research',
    description: 'Pursuing M.Tech for specialized industry research roles in tech companies.',
    icon: '🔬',
    gradient: 'from-purple-700 to-indigo-700',
    slideSequence: [
      'reality_check',
      'why_fits',
      'financial_reality',
      'masters_vs_job',
      'career_progression',
      'challenges_tradeoffs',
      'comparison',
      'next_steps'
    ],
    scoringSignals: {
      primary: [
        'advanced_systems_thinking',
        'complexity_navigation',
        'problem_structuring_strength'
      ],
      secondary: [
        'systems_interaction_thinking',
        'data_structure_reasoning',
        'execution_endurance'
      ],
      negative: [
        'task_avoidance',
        'debugging_anxiety'
      ]
    },
    isMastersPath: true,
    mastersType: 'mtech'
  },
  {
    id: 'direct_job_product_companies',
    name: 'Direct Job → Product Companies',
    description: 'Entering product companies directly after B.Sc for software development roles.',
    icon: '💼',
    gradient: 'from-green-700 to-emerald-700',
    slideSequence: [
      'reality_check',
      'why_fits',
      'financial_reality',
      'career_progression',
      'challenges_tradeoffs',
      'comparison',
      'next_steps'
    ],
    scoringSignals: {
      primary: [
        'execution_endurance',
        'problem_structuring_strength',
        'systems_interaction_thinking'
      ],
      secondary: [
        'data_structure_reasoning',
        'systematic_debugging',
        'incremental_problem_solving'
      ],
      negative: [
        'task_avoidance',
        'avoidant_engagement',
        'debugging_anxiety'
      ]
    }
  },
  {
    id: 'direct_job_startups',
    name: 'Direct Job → Startups',
    description: 'Joining startups for rapid growth, diverse experience, and equity opportunities.',
    icon: '🚀',
    gradient: 'from-orange-700 to-red-700',
    slideSequence: [
      'reality_check',
      'why_fits',
      'financial_reality',
      'career_progression',
      'challenges_tradeoffs',
      'comparison',
      'next_steps'
    ],
    scoringSignals: {
      primary: [
        'execution_endurance',
        'trial_error_preference',
        'incremental_problem_solving'
      ],
      secondary: [
        'problem_structuring_strength',
        'systems_interaction_thinking',
        'practice_dependence'
      ],
      negative: [
        'task_avoidance',
        'comfort_based_choice',
        'avoidant_engagement'
      ]
    }
  },
  {
    id: 'msc_data_science_industry',
    name: 'M.Sc Data Science → Industry',
    description: 'Pursuing M.Sc in Data Science for specialized analytics and ML roles in industry.',
    icon: '📊',
    gradient: 'from-pink-700 to-rose-700',
    slideSequence: [
      'reality_check',
      'why_fits',
      'financial_reality',
      'masters_vs_job',
      'career_progression',
      'challenges_tradeoffs',
      'comparison',
      'next_steps'
    ],
    scoringSignals: {
      primary: [
        'math_to_computation_linking',
        'data_structure_reasoning',
        'abstraction_decomposition'
      ],
      secondary: [
        'algorithmic_reasoning_entry',
        'systems_interaction_thinking',
        'execution_endurance'
      ],
      negative: [
        'syntax_reliance',
        'example_dependent_learning'
      ]
    },
    isMastersPath: true,
    mastersType: 'msc'
  }
];

