/**
 * B.Sc Physics Year 1 Path Definitions
 * Migrated from existing bsc-physics-content.ts
 */

import { SlideType } from '../../bsc/slide-templates';

export interface BScPhysicsY1Path {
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

export const bscPhysicsY1Paths: BScPhysicsY1Path[] = [
  {
    id: 'research_scholar_path',
    name: 'Research Scholar Path',
    description: 'The long but rewarding journey of academic research, driven by curiosity and discovery.',
    icon: '🔬',
    gradient: 'from-blue-500 to-purple-600',
    slideSequence: ['reality_check', 'why_fits', 'what_learn', 'career_progression', 'how_better', 'next_steps'],
    scoringSignals: {
      primary: ['research_interest', 'theoretical_curiosity', 'mathematical_comfort'],
      secondary: ['intrinsic_interest', 'derivation_patience', 'learning_patience'],
      negative: ['financial_pressure', 'engineering_backup']
    },
    isFoundationFocused: true,
    requiresEarlyExposure: true
  },
  {
    id: 'data_science_pivot',
    name: 'Data Science Pivot',
    description: 'Transitioning to data science through skill building and practical applications.',
    icon: '📊',
    gradient: 'from-purple-500 to-indigo-500',
    slideSequence: ['reality_check', 'why_fits', 'what_learn', 'career_progression', 'how_better', 'next_steps'],
    scoringSignals: {
      primary: ['mathematical_comfort', 'data_analysis_interest', 'problem_persistence'],
      secondary: ['tech_interest', 'abstract_visualization', 'learning_patience'],
      negative: []
    },
    isFoundationFocused: true,
    requiresEarlyExposure: true
  },
  {
    id: 'teaching_path',
    name: 'Teaching Path',
    description: 'Inspiring the next generation through teaching physics at schools, colleges, or online.',
    icon: '👨‍🏫',
    gradient: 'from-green-500 to-emerald-500',
    slideSequence: ['reality_check', 'why_fits', 'what_learn', 'career_progression', 'how_better', 'next_steps'],
    scoringSignals: {
      primary: ['teaching_interest', 'conceptual_learning', 'derivation_patience'],
      secondary: ['intrinsic_interest', 'learning_patience', 'problem_persistence'],
      negative: []
    },
    isFoundationFocused: true,
    requiresEarlyExposure: true
  },
  {
    id: 'industry_applications',
    name: 'Industry Applications',
    description: 'Apply physics to solve real-world problems in industry, semiconductors, and materials.',
    icon: '🏭',
    gradient: 'from-orange-500 to-red-500',
    slideSequence: ['reality_check', 'why_fits', 'what_learn', 'career_progression', 'how_better', 'next_steps'],
    scoringSignals: {
      primary: ['industry_interest', 'experimental_affinity', 'instrument_handling'],
      secondary: ['lab_comfort', 'problem_solving_learning', 'data_analysis_interest'],
      negative: []
    },
    isFoundationFocused: true,
    requiresEarlyExposure: true
  },
  {
    id: 'space_astronomy_path',
    name: 'Space/Astronomy Path',
    description: 'Exploring space, astronomy, and astrophysics through research and industry.',
    icon: '🌌',
    gradient: 'from-pink-500 to-rose-500',
    slideSequence: ['reality_check', 'why_fits', 'what_learn', 'career_progression', 'how_better', 'next_steps'],
    scoringSignals: {
      primary: ['space_astronomy_passion', 'theoretical_curiosity', 'research_interest'],
      secondary: ['intrinsic_interest', 'abstract_visualization', 'mathematical_comfort'],
      negative: []
    },
    isFoundationFocused: true,
    requiresEarlyExposure: true
  }
];

