/**
 * B.Sc Mathematics Year 1 Path Definitions
 */

import { SlideType } from '../../bsc/slide-templates';

export interface BScMathY1Path {
  id: string;
  name: string;
  description: string;
  icon: string;
  gradient: string;
  slideSequence: SlideType[];
  scoringSignals: { primary: string[]; secondary: string[]; negative: string[]; };
  isFoundationFocused?: boolean;
  requiresEarlyExposure?: boolean;
}

export const bscMathY1Paths: BScMathY1Path[] = [
  {
    id: 'pure_math_research_awareness',
    name: 'Pure Mathematics Research (Awareness)',
    description: 'Building awareness of pure mathematics research, theoretical work, and academic paths.',
    icon: '📐',
    gradient: 'from-blue-500 to-cyan-500',
    slideSequence: ['reality_check', 'why_fits', 'what_learn', 'career_progression', 'how_better', 'next_steps'],
    scoringSignals: {
      primary: ['logic_first_reasoning', 'conceptual_derivation_focus', 'abstraction_tolerance_depth'],
      secondary: ['symbolic_decomposition', 'structural_thinking_entry', 'mathematical_synthesis_orientation'],
      negative: ['example_scaffold_dependence', 'practice_driven_confidence']
    },
    isFoundationFocused: true,
    requiresEarlyExposure: true
  },
  {
    id: 'applied_math_awareness',
    name: 'Applied Mathematics (Awareness)',
    description: 'Building awareness of applied mathematics, modeling, and industry applications.',
    icon: '🔢',
    gradient: 'from-purple-500 to-indigo-500',
    slideSequence: ['reality_check', 'why_fits', 'what_learn', 'career_progression', 'how_better', 'next_steps'],
    scoringSignals: {
      primary: ['conceptual_derivation_focus', 'structural_thinking_entry', 'complexity_navigation'],
      secondary: ['logic_first_reasoning', 'symbolic_decomposition', 'mathematical_synthesis_orientation'],
      negative: []
    },
    isFoundationFocused: true,
    requiresEarlyExposure: true
  },
  {
    id: 'data_science_pivot_awareness',
    name: 'Data Science Pivot (Awareness)',
    description: 'Building awareness of transitioning to data science and analytics roles.',
    icon: '📊',
    gradient: 'from-green-500 to-emerald-500',
    slideSequence: ['reality_check', 'why_fits', 'what_learn', 'career_progression', 'how_better', 'next_steps'],
    scoringSignals: {
      primary: ['logic_first_reasoning', 'symbolic_decomposition', 'complexity_navigation'],
      secondary: ['structural_thinking_entry', 'mathematical_synthesis_orientation', 'conceptual_derivation_focus'],
      negative: []
    },
    isFoundationFocused: true,
    requiresEarlyExposure: true
  },
  {
    id: 'actuarial_science_awareness',
    name: 'Actuarial Science (Awareness)',
    description: 'Building awareness of actuarial science, insurance, and finance roles.',
    icon: '💰',
    gradient: 'from-orange-500 to-red-500',
    slideSequence: ['reality_check', 'why_fits', 'what_learn', 'career_progression', 'how_better', 'next_steps'],
    scoringSignals: {
      primary: ['logic_first_reasoning', 'symbolic_decomposition', 'complexity_navigation'],
      secondary: ['structural_thinking_entry', 'conceptual_derivation_focus', 'practice_driven_confidence'],
      negative: []
    },
    isFoundationFocused: true,
    requiresEarlyExposure: true
  },
  {
    id: 'teaching_education_awareness',
    name: 'Teaching & Education (Awareness)',
    description: 'Building awareness of teaching careers, education, and academic instruction.',
    icon: '👨‍🏫',
    gradient: 'from-pink-500 to-rose-500',
    slideSequence: ['reality_check', 'why_fits', 'what_learn', 'career_progression', 'how_better', 'next_steps'],
    scoringSignals: {
      primary: ['conceptual_derivation_focus', 'structural_thinking_entry', 'logic_first_reasoning'],
      secondary: ['symbolic_decomposition', 'mathematical_synthesis_orientation', 'practice_driven_confidence'],
      negative: []
    },
    isFoundationFocused: true,
    requiresEarlyExposure: true
  }
];

