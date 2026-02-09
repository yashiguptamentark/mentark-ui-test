/**
 * BCA Year 3 Path Definitions
 */

import { SlideType } from '../../bsc/slide-templates';

export interface BCAY3Path {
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

export const bcaY3Paths: BCAY3Path[] = [
  {
    id: 'direct_job_software_development',
    name: 'Direct Job → Software Development',
    description: 'Entering software development roles directly after BCA.',
    icon: '💼',
    gradient: 'from-blue-700 to-indigo-700',
    slideSequence: ['reality_check', 'why_fits', 'financial_reality', 'career_progression', 'challenges_tradeoffs', 'comparison', 'next_steps'],
    scoringSignals: {
      primary: ['execution_endurance', 'problem_decomposition', 'systems_thinking'],
      secondary: ['application_reasoning', 'analytical_handling', 'programming_logic_entry'],
      negative: []
    }
  },
  {
    id: 'direct_job_web_development',
    name: 'Direct Job → Web Development Companies',
    description: 'Entering web development companies directly after BCA.',
    icon: '🌐',
    gradient: 'from-purple-700 to-indigo-700',
    slideSequence: ['reality_check', 'why_fits', 'financial_reality', 'career_progression', 'challenges_tradeoffs', 'comparison', 'next_steps'],
    scoringSignals: {
      primary: ['application_reasoning', 'problem_decomposition', 'execution_endurance'],
      secondary: ['systems_thinking', 'analytical_handling', 'programming_logic_entry'],
      negative: []
    }
  },
  {
    id: 'mca_advanced_studies',
    name: 'M.C.A → Advanced Studies',
    description: 'Pursuing M.C.A for advanced computer applications and specialized roles.',
    icon: '🎓',
    gradient: 'from-green-700 to-emerald-700',
    slideSequence: ['reality_check', 'why_fits', 'financial_reality', 'masters_vs_job', 'career_progression', 'challenges_tradeoffs', 'comparison', 'next_steps'],
    scoringSignals: {
      primary: ['systems_thinking', 'problem_decomposition', 'application_reasoning'],
      secondary: ['analytical_handling', 'programming_logic_entry', 'execution_endurance'],
      negative: []
    },
    isMastersPath: true,
    mastersType: 'msc'
  },
  {
    id: 'direct_job_startups',
    name: 'Direct Job → Startups',
    description: 'Joining startups for rapid growth, diverse experience, and equity opportunities.',
    icon: '🚀',
    gradient: 'from-orange-700 to-red-700',
    slideSequence: ['reality_check', 'why_fits', 'financial_reality', 'career_progression', 'challenges_tradeoffs', 'comparison', 'next_steps'],
    scoringSignals: {
      primary: ['execution_endurance', 'application_reasoning', 'transition_readiness'],
      secondary: ['problem_decomposition', 'systems_thinking', 'analytical_handling'],
      negative: []
    }
  },
  {
    id: 'mtech_computer_science',
    name: 'M.Tech Computer Science',
    description: 'Pursuing M.Tech in Computer Science for specialized technical roles.',
    icon: '🔬',
    gradient: 'from-pink-700 to-rose-700',
    slideSequence: ['reality_check', 'why_fits', 'financial_reality', 'masters_vs_job', 'career_progression', 'challenges_tradeoffs', 'comparison', 'next_steps'],
    scoringSignals: {
      primary: ['systems_thinking', 'problem_decomposition', 'analytical_handling'],
      secondary: ['application_reasoning', 'programming_logic_entry', 'execution_endurance'],
      negative: []
    },
    isMastersPath: true,
    mastersType: 'mtech'
  }
];

