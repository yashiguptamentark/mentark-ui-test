/**
 * B.Sc Mathematics Year 2 Path Definitions
 */

import { SlideType } from '../../bsc/slide-templates';

export interface BScMathY2Path {
  id: string;
  name: string;
  description: string;
  icon: string;
  gradient: string;
  slideSequence: SlideType[];
  scoringSignals: { primary: string[]; secondary: string[]; negative: string[]; };
}

export const bscMathY2Paths: BScMathY2Path[] = [
  {
    id: 'msc_math_phd',
    name: 'M.Sc Mathematics → PhD',
    description: 'Pursuing M.Sc in Mathematics leading to PhD programs.',
    icon: '🎓',
    gradient: 'from-blue-600 to-cyan-600',
    slideSequence: ['reality_check', 'why_fits', 'what_learn', 'career_progression', 'how_better', 'next_steps'],
    scoringSignals: {
      primary: ['proof_endurance', 'axiomatic_reasoning_strength', 'abstraction_tolerance_depth'],
      secondary: ['mathematical_synthesis_orientation', 'advanced_abstraction_endurance', 'conceptual_derivation_focus'],
      negative: ['example_scaffold_dependence', 'practice_driven_confidence']
    }
  },
  {
    id: 'msc_statistics_industry',
    name: 'M.Sc Statistics → Industry',
    description: 'Pursuing M.Sc in Statistics for industry analytics roles.',
    icon: '📈',
    gradient: 'from-purple-600 to-indigo-600',
    slideSequence: ['reality_check', 'why_fits', 'what_learn', 'career_progression', 'how_better', 'next_steps'],
    scoringSignals: {
      primary: ['symbolic_decomposition', 'complexity_navigation', 'mathematical_synthesis_orientation'],
      secondary: ['logic_first_reasoning', 'structural_thinking_entry', 'conceptual_derivation_focus'],
      negative: []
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
      primary: ['logic_first_reasoning', 'symbolic_decomposition', 'complexity_navigation'],
      secondary: ['structural_thinking_entry', 'mathematical_synthesis_orientation', 'conceptual_derivation_focus'],
      negative: []
    }
  },
  {
    id: 'actuarial_exams_prep',
    name: 'Actuarial Exams Prep',
    description: 'Preparing for actuarial science exams and certifications.',
    icon: '📝',
    gradient: 'from-orange-600 to-red-600',
    slideSequence: ['reality_check', 'why_fits', 'what_learn', 'career_progression', 'how_better', 'next_steps'],
    scoringSignals: {
      primary: ['logic_first_reasoning', 'symbolic_decomposition', 'practice_driven_confidence'],
      secondary: ['structural_thinking_entry', 'complexity_navigation', 'conceptual_derivation_focus'],
      negative: []
    }
  },
  {
    id: 'teaching_certification',
    name: 'Teaching Certification',
    description: 'Pursuing teaching certification and education careers.',
    icon: '👨‍🏫',
    gradient: 'from-pink-600 to-rose-600',
    slideSequence: ['reality_check', 'why_fits', 'what_learn', 'career_progression', 'how_better', 'next_steps'],
    scoringSignals: {
      primary: ['conceptual_derivation_focus', 'structural_thinking_entry', 'logic_first_reasoning'],
      secondary: ['symbolic_decomposition', 'mathematical_synthesis_orientation', 'practice_driven_confidence'],
      negative: []
    }
  }
];

