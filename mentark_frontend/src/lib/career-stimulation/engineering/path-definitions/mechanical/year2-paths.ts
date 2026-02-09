/**
 * MECHANICAL YEAR 2 PATH DEFINITIONS
 * 
 * Defines career paths for Mechanical Year 2 students
 * Year 2 Focus: "Project-Oriented" - Theory isn't enough, practical implementation is key
 */

import { SlideType } from '../../slide-templates';

export interface MechanicalY2Path {
  id: string;
  name: string;
  description: string;
  icon: string;
  gradient: string;
  slideSequence: SlideType[];
  scoringSignals: { primary: string[]; secondary: string[]; negative: string[]; };
  isExplorationFocused?: boolean;
  requiresProjectWork?: boolean;
}

export const mechanicalY2Paths: MechanicalY2Path[] = [
  {
    id: 'design_projects',
    name: 'Design Engineering Projects',
    description: 'Building practical skills through design projects - CAD modeling, product design, engineering design, prototyping.',
    icon: '🎨',
    gradient: 'from-blue-500 to-indigo-500',
    slideSequence: ['reality_check', 'tech_stack', 'project_portfolio', 'what_learn', 'how_better', 'next_steps'],
    scoringSignals: { primary: ['academic_problem_solving_readiness_index', 'academic_conceptual_readiness_index', 'analytical_thinking_index'], secondary: ['academic_practical_application_index', 'cognitive_structuring_index'], negative: ['exploratory_thinking_index'] },
    isExplorationFocused: true,
    requiresProjectWork: true
  },
  {
    id: 'manufacturing_projects',
    name: 'Manufacturing Projects',
    description: 'Building practical skills through manufacturing projects - production processes, quality control, process optimization.',
    icon: '🏭',
    gradient: 'from-green-500 to-emerald-500',
    slideSequence: ['reality_check', 'tech_stack', 'project_portfolio', 'what_learn', 'how_better', 'next_steps'],
    scoringSignals: { primary: ['academic_practical_application_index', 'academic_problem_solving_readiness_index', 'problem_solving_index'], secondary: ['academic_conceptual_readiness_index', 'cognitive_structuring_index'], negative: ['abstract_reasoning_index'] },
    isExplorationFocused: true,
    requiresProjectWork: true
  },
  {
    id: 'automotive_projects',
    name: 'Automotive Projects',
    description: 'Building practical skills through automotive projects - vehicle design, automotive systems, automotive engineering.',
    icon: '🚗',
    gradient: 'from-orange-500 to-red-500',
    slideSequence: ['reality_check', 'tech_stack', 'project_portfolio', 'what_learn', 'how_better', 'next_steps'],
    scoringSignals: { primary: ['academic_problem_solving_readiness_index', 'academic_practical_application_index', 'problem_solving_index'], secondary: ['academic_conceptual_readiness_index', 'cognitive_structuring_index'], negative: ['exploratory_thinking_index'] },
    isExplorationFocused: true,
    requiresProjectWork: true
  },
  {
    id: 'thermal_fluids_projects',
    name: 'Thermal & Fluids Projects',
    description: 'Building practical skills through thermal and fluids projects - heat transfer systems, fluid mechanics, thermodynamics.',
    icon: '🌡️',
    gradient: 'from-purple-500 to-pink-500',
    slideSequence: ['reality_check', 'tech_stack', 'project_portfolio', 'what_learn', 'how_better', 'next_steps'],
    scoringSignals: { primary: ['academic_conceptual_readiness_index', 'abstract_reasoning_index', 'academic_problem_solving_readiness_index'], secondary: ['analytical_thinking_index', 'pattern_recognition_index'], negative: ['academic_practical_application_index'] },
    isExplorationFocused: true,
    requiresProjectWork: true
  },
  {
    id: 'materials_projects',
    name: 'Materials Engineering Projects',
    description: 'Building practical skills through materials projects - material selection, material testing, materials science applications.',
    icon: '🔬',
    gradient: 'from-yellow-500 to-orange-500',
    slideSequence: ['reality_check', 'tech_stack', 'project_portfolio', 'what_learn', 'how_better', 'next_steps'],
    scoringSignals: { primary: ['academic_conceptual_readiness_index', 'abstract_reasoning_index', 'pattern_recognition_index'], secondary: ['analytical_thinking_index', 'academic_problem_solving_readiness_index'], negative: ['academic_practical_application_index'] },
    isExplorationFocused: true,
    requiresProjectWork: true
  }
];

