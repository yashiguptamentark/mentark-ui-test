/**
 * B.Sc Mathematics Year 3 Path Definitions
 */

import { SlideType } from '../../bsc/slide-templates';

export interface BScMathY3Path {
  id: string;
  name: string;
  description: string;
  icon: string;
  gradient: string;
  slideSequence: SlideType[];
  scoringSignals: { primary: string[]; secondary: string[]; negative: string[]; };
  isMastersPath?: boolean;
  mastersType?: 'msc' | 'mtech';
}

export const bscMathY3Paths: BScMathY3Path[] = [
  {
    id: 'msc_phd_academia',
    name: 'M.Sc → PhD → Academia',
    description: 'Pursuing advanced research through M.Sc and PhD for academic careers.',
    icon: '🎓',
    gradient: 'from-blue-700 to-indigo-700',
    slideSequence: ['reality_check', 'why_fits', 'financial_reality', 'masters_vs_job', 'career_progression', 'challenges_tradeoffs', 'comparison', 'next_steps'],
    scoringSignals: {
      primary: ['proof_endurance', 'axiomatic_reasoning_strength', 'advanced_abstraction_endurance'],
      secondary: ['mathematical_synthesis_orientation', 'abstraction_tolerance_depth', 'conceptual_derivation_focus'],
      negative: ['example_scaffold_dependence', 'practice_driven_confidence']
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
      primary: ['symbolic_decomposition', 'complexity_navigation', 'mathematical_synthesis_orientation'],
      secondary: ['logic_first_reasoning', 'structural_thinking_entry', 'conceptual_derivation_focus'],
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
      primary: ['logic_first_reasoning', 'symbolic_decomposition', 'complexity_navigation'],
      secondary: ['structural_thinking_entry', 'mathematical_synthesis_orientation', 'conceptual_derivation_focus'],
      negative: []
    }
  },
  {
    id: 'actuarial_science_insurance',
    name: 'Actuarial Science → Insurance',
    description: 'Pursuing actuarial science for insurance and finance careers.',
    icon: '💰',
    gradient: 'from-orange-700 to-red-700',
    slideSequence: ['reality_check', 'why_fits', 'financial_reality', 'career_progression', 'challenges_tradeoffs', 'comparison', 'next_steps'],
    scoringSignals: {
      primary: ['logic_first_reasoning', 'symbolic_decomposition', 'practice_driven_confidence'],
      secondary: ['structural_thinking_entry', 'complexity_navigation', 'conceptual_derivation_focus'],
      negative: []
    }
  },
  {
    id: 'msc_finance_quant',
    name: 'M.Sc → Finance/Quant Roles',
    description: 'Pursuing M.Sc for quantitative finance and trading roles.',
    icon: '📈',
    gradient: 'from-pink-700 to-rose-700',
    slideSequence: ['reality_check', 'why_fits', 'financial_reality', 'masters_vs_job', 'career_progression', 'challenges_tradeoffs', 'comparison', 'next_steps'],
    scoringSignals: {
      primary: ['symbolic_decomposition', 'complexity_navigation', 'mathematical_synthesis_orientation'],
      secondary: ['logic_first_reasoning', 'structural_thinking_entry', 'conceptual_derivation_focus'],
      negative: []
    },
    isMastersPath: true,
    mastersType: 'msc'
  }
];

