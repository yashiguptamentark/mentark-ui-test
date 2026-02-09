/**
 * MECHANICAL YEAR 1 PATH DEFINITIONS
 * 
 * Defines career paths for Mechanical Year 1 students
 * Year 1 Focus: "Job Role Roadmaps" - Concept exploration, students don't know what roles exist
 */

import { SlideType } from '../../slide-templates';

export interface MechanicalY1Path {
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

export const mechanicalY1Paths: MechanicalY1Path[] = [
  {
    id: 'design_engineer_roadmap',
    name: 'Design Engineer (Roadmap)',
    description: 'Exploring the role of Design Engineer - CAD design, product design, and engineering design.',
    icon: '🎨',
    gradient: 'from-blue-500 to-indigo-500',
    slideSequence: ['reality_check', 'career_progression', 'what_learn', 'comparison', 'why_fits', 'next_steps'],
    scoringSignals: { primary: ['academic_problem_solving_readiness_index', 'academic_conceptual_readiness_index', 'analytical_thinking_index'], secondary: ['academic_practical_application_index', 'cognitive_structuring_index'], negative: ['exploratory_thinking_index'] },
    isFoundationFocused: true,
    requiresEarlyExposure: true
  },
  {
    id: 'manufacturing_engineer_roadmap',
    name: 'Manufacturing Engineer (Roadmap)',
    description: 'Exploring the role of Manufacturing Engineer - manufacturing processes, production, and quality control.',
    icon: '🏭',
    gradient: 'from-green-500 to-emerald-500',
    slideSequence: ['reality_check', 'career_progression', 'what_learn', 'comparison', 'why_fits', 'next_steps'],
    scoringSignals: { primary: ['academic_practical_application_index', 'academic_problem_solving_readiness_index', 'problem_solving_index'], secondary: ['academic_conceptual_readiness_index', 'cognitive_structuring_index'], negative: ['abstract_reasoning_index'] },
    isFoundationFocused: true,
    requiresEarlyExposure: true
  },
  {
    id: 'automotive_engineer_roadmap',
    name: 'Automotive Engineer (Roadmap)',
    description: 'Exploring the role of Automotive Engineer - automotive design, vehicle systems, and automotive industry.',
    icon: '🚗',
    gradient: 'from-orange-500 to-red-500',
    slideSequence: ['reality_check', 'career_progression', 'what_learn', 'comparison', 'why_fits', 'next_steps'],
    scoringSignals: { primary: ['academic_problem_solving_readiness_index', 'academic_practical_application_index', 'problem_solving_index'], secondary: ['academic_conceptual_readiness_index', 'cognitive_structuring_index'], negative: ['exploratory_thinking_index'] },
    isFoundationFocused: true,
    requiresEarlyExposure: true
  },
  {
    id: 'thermal_fluids_engineer_roadmap',
    name: 'Thermal & Fluids Engineer (Roadmap)',
    description: 'Exploring the role of Thermal & Fluids Engineer - thermodynamics, fluid mechanics, and heat transfer systems.',
    icon: '🌡️',
    gradient: 'from-purple-500 to-pink-500',
    slideSequence: ['reality_check', 'career_progression', 'what_learn', 'comparison', 'why_fits', 'next_steps'],
    scoringSignals: { primary: ['academic_conceptual_readiness_index', 'abstract_reasoning_index', 'academic_problem_solving_readiness_index'], secondary: ['analytical_thinking_index', 'pattern_recognition_index'], negative: ['academic_practical_application_index'] },
    isFoundationFocused: true,
    requiresEarlyExposure: true
  },
  {
    id: 'materials_engineer_roadmap',
    name: 'Materials Engineer (Roadmap)',
    description: 'Exploring the role of Materials Engineer - materials science, material selection, and material testing.',
    icon: '🔬',
    gradient: 'from-yellow-500 to-orange-500',
    slideSequence: ['reality_check', 'career_progression', 'what_learn', 'comparison', 'why_fits', 'next_steps'],
    scoringSignals: { primary: ['academic_conceptual_readiness_index', 'abstract_reasoning_index', 'pattern_recognition_index'], secondary: ['analytical_thinking_index', 'academic_problem_solving_readiness_index'], negative: ['academic_practical_application_index'] },
    isFoundationFocused: true,
    requiresEarlyExposure: true
  }
];

