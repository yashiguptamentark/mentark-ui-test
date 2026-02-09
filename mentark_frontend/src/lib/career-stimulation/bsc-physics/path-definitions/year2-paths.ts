/**
 * B.Sc Physics Year 2 Path Definitions
 */

import { SlideType } from '../../bsc/slide-templates';

export interface BScPhysicsY2Path {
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

export const bscPhysicsY2Paths: BScPhysicsY2Path[] = [
  {
    id: 'iit_msc_phd_academia',
    name: 'IIT M.Sc → PhD → Academia',
    description: 'Pursuing M.Sc at IIT leading to PhD and academic research careers.',
    icon: '🎓',
    gradient: 'from-blue-600 to-indigo-600',
    slideSequence: ['reality_check', 'why_fits', 'what_learn', 'career_progression', 'how_better', 'next_steps'],
    scoringSignals: {
      primary: ['research_interest', 'theoretical_curiosity', 'mathematical_comfort'],
      secondary: ['intrinsic_interest', 'derivation_patience', 'learning_patience'],
      negative: ['financial_pressure', 'engineering_backup']
    }
  },
  {
    id: 'iiser_niser_research_scientist',
    name: 'IISER/NISER M.Sc → Research Scientist',
    description: 'Pursuing M.Sc at IISER/NISER for research lab positions.',
    icon: '🔬',
    gradient: 'from-purple-600 to-indigo-600',
    slideSequence: ['reality_check', 'why_fits', 'what_learn', 'career_progression', 'how_better', 'next_steps'],
    scoringSignals: {
      primary: ['research_interest', 'experimental_affinity', 'mathematical_comfort'],
      secondary: ['intrinsic_interest', 'lab_comfort', 'data_analysis_interest'],
      negative: ['financial_pressure']
    }
  },
  {
    id: 'data_science_transition',
    name: 'Data Science Transition',
    description: 'Transitioning to data science through skill building and projects.',
    icon: '💻',
    gradient: 'from-green-600 to-emerald-600',
    slideSequence: ['reality_check', 'why_fits', 'what_learn', 'career_progression', 'how_better', 'next_steps'],
    scoringSignals: {
      primary: ['mathematical_comfort', 'data_analysis_interest', 'problem_persistence'],
      secondary: ['tech_interest', 'abstract_visualization', 'learning_patience'],
      negative: []
    }
  },
  {
    id: 'teaching_certification',
    name: 'Teaching Certification',
    description: 'Pursuing teaching certification and education careers.',
    icon: '👨‍🏫',
    gradient: 'from-orange-600 to-red-600',
    slideSequence: ['reality_check', 'why_fits', 'what_learn', 'career_progression', 'how_better', 'next_steps'],
    scoringSignals: {
      primary: ['teaching_interest', 'conceptual_learning', 'derivation_patience'],
      secondary: ['intrinsic_interest', 'learning_patience', 'problem_persistence'],
      negative: []
    }
  },
  {
    id: 'industry_rd_applied',
    name: 'Industry R&D & Applied Physics',
    description: 'Pursuing industry R&D roles in semiconductors, materials, and applied physics.',
    icon: '🏭',
    gradient: 'from-pink-600 to-rose-600',
    slideSequence: ['reality_check', 'why_fits', 'what_learn', 'career_progression', 'how_better', 'next_steps'],
    scoringSignals: {
      primary: ['industry_interest', 'experimental_affinity', 'instrument_handling'],
      secondary: ['lab_comfort', 'problem_solving_learning', 'data_analysis_interest'],
      negative: []
    }
  }
];

