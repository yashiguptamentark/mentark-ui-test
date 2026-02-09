/**
 * B.Sc Physics Year 3 Path Definitions
 */

import { SlideType } from '../../bsc/slide-templates';

export interface BScPhysicsY3Path {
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

export const bscPhysicsY3Paths: BScPhysicsY3Path[] = [
  {
    id: 'msc_phd_academia',
    name: 'M.Sc → PhD → Academia',
    description: 'Pursuing advanced research through M.Sc and PhD for academic careers.',
    icon: '🎓',
    gradient: 'from-blue-700 to-indigo-700',
    slideSequence: ['reality_check', 'why_fits', 'financial_reality', 'masters_vs_job', 'career_progression', 'challenges_tradeoffs', 'comparison', 'next_steps'],
    scoringSignals: {
      primary: ['research_interest', 'theoretical_curiosity', 'mathematical_comfort'],
      secondary: ['intrinsic_interest', 'derivation_patience', 'learning_patience'],
      negative: ['financial_pressure', 'engineering_backup']
    },
    isMastersPath: true,
    mastersType: 'msc'
  },
  {
    id: 'msc_data_science_jobs',
    name: 'M.Sc → Data Science Jobs',
    description: 'Pursuing M.Sc for specialized data science roles in industry.',
    icon: '📊',
    gradient: 'from-purple-700 to-indigo-700',
    slideSequence: ['reality_check', 'why_fits', 'financial_reality', 'masters_vs_job', 'career_progression', 'challenges_tradeoffs', 'comparison', 'next_steps'],
    scoringSignals: {
      primary: ['mathematical_comfort', 'data_analysis_interest', 'problem_persistence'],
      secondary: ['tech_interest', 'abstract_visualization', 'learning_patience'],
      negative: []
    },
    isMastersPath: true,
    mastersType: 'msc'
  },
  {
    id: 'direct_job_analytics',
    name: 'Direct Job → Analytics Roles',
    description: 'Entering analytics and data roles directly after B.Sc.',
    icon: '💼',
    gradient: 'from-green-700 to-emerald-700',
    slideSequence: ['reality_check', 'why_fits', 'financial_reality', 'career_progression', 'challenges_tradeoffs', 'comparison', 'next_steps'],
    scoringSignals: {
      primary: ['mathematical_comfort', 'data_analysis_interest', 'problem_persistence'],
      secondary: ['tech_interest', 'abstract_visualization', 'learning_patience'],
      negative: []
    }
  },
  {
    id: 'teaching_career',
    name: 'Teaching Career',
    description: 'Pursuing teaching careers in schools, colleges, or online education.',
    icon: '👨‍🏫',
    gradient: 'from-orange-700 to-red-700',
    slideSequence: ['reality_check', 'why_fits', 'financial_reality', 'career_progression', 'challenges_tradeoffs', 'comparison', 'next_steps'],
    scoringSignals: {
      primary: ['teaching_interest', 'conceptual_learning', 'derivation_patience'],
      secondary: ['intrinsic_interest', 'learning_patience', 'problem_persistence'],
      negative: []
    }
  },
  {
    id: 'mtech_industry_rd',
    name: 'M.Tech → Industry R&D',
    description: 'Pursuing M.Tech for industry R&D roles in applied physics.',
    icon: '🏭',
    gradient: 'from-pink-700 to-rose-700',
    slideSequence: ['reality_check', 'why_fits', 'financial_reality', 'masters_vs_job', 'career_progression', 'challenges_tradeoffs', 'comparison', 'next_steps'],
    scoringSignals: {
      primary: ['industry_interest', 'experimental_affinity', 'instrument_handling'],
      secondary: ['lab_comfort', 'problem_solving_learning', 'data_analysis_interest'],
      negative: []
    },
    isMastersPath: true,
    mastersType: 'mtech'
  }
];

