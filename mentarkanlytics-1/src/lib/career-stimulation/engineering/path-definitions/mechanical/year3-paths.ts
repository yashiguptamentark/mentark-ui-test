/**
 * MECHANICAL YEAR 3 PATH DEFINITIONS
 * 
 * Defines career paths for Mechanical Year 3 students
 * Year 3 Focus: "Internship-Focused + Benefits" - Start with internship preparation and add other beneficial information
 */

import { SlideType } from '../../slide-templates';

export interface MechanicalY3Path {
  id: string;
  name: string;
  description: string;
  icon: string;
  gradient: string;
  slideSequence: SlideType[];
  scoringSignals: { primary: string[]; secondary: string[]; negative: string[]; };
  isMastersPath?: boolean;
  isInternshipFocused?: boolean;
}

export const mechanicalY3Paths: MechanicalY3Path[] = [
  {
    id: 'design_engineering_specialization',
    name: 'Design Engineering Specialization',
    description: 'Specializing in CAD design, product design, and engineering design.',
    icon: '🎨',
    gradient: 'from-blue-500 to-indigo-500',
    slideSequence: ['reality_check', 'interview_prep', 'specialization', 'project_portfolio', 'financial_reality', 'career_progression', 'masters_vs_job', 'challenges_tradeoffs', 'next_steps'],
    scoringSignals: { primary: ['academic_problem_solving_readiness_index', 'academic_conceptual_readiness_index', 'analytical_thinking_index'], secondary: ['academic_practical_application_index', 'cognitive_structuring_index'], negative: ['exploratory_thinking_index'] },
    isInternshipFocused: true
  },
  {
    id: 'manufacturing_engineering_specialization',
    name: 'Manufacturing Engineering Specialization',
    description: 'Specializing in manufacturing processes, production, and quality control.',
    icon: '🏭',
    gradient: 'from-green-500 to-emerald-500',
    slideSequence: ['reality_check', 'interview_prep', 'specialization', 'project_portfolio', 'financial_reality', 'career_progression', 'masters_vs_job', 'challenges_tradeoffs', 'next_steps'],
    scoringSignals: { primary: ['academic_practical_application_index', 'academic_problem_solving_readiness_index', 'problem_solving_index'], secondary: ['academic_conceptual_readiness_index', 'cognitive_structuring_index'], negative: ['abstract_reasoning_index'] },
    isInternshipFocused: true
  },
  {
    id: 'automotive_engineering_specialization',
    name: 'Automotive Engineering Specialization',
    description: 'Specializing in automotive design, vehicle systems, and automotive industry.',
    icon: '🚗',
    gradient: 'from-orange-500 to-red-500',
    slideSequence: ['reality_check', 'interview_prep', 'specialization', 'project_portfolio', 'financial_reality', 'career_progression', 'masters_vs_job', 'challenges_tradeoffs', 'next_steps'],
    scoringSignals: { primary: ['academic_problem_solving_readiness_index', 'academic_practical_application_index', 'problem_solving_index'], secondary: ['academic_conceptual_readiness_index', 'cognitive_structuring_index'], negative: ['exploratory_thinking_index'] },
    isInternshipFocused: true
  },
  {
    id: 'thermal_fluids_specialization',
    name: 'Thermal & Fluids Specialization',
    description: 'Specializing in thermodynamics, fluid mechanics, and heat transfer.',
    icon: '🌡️',
    gradient: 'from-purple-500 to-pink-500',
    slideSequence: ['reality_check', 'interview_prep', 'specialization', 'project_portfolio', 'financial_reality', 'career_progression', 'masters_vs_job', 'challenges_tradeoffs', 'next_steps'],
    scoringSignals: { primary: ['academic_conceptual_readiness_index', 'abstract_reasoning_index', 'academic_problem_solving_readiness_index'], secondary: ['analytical_thinking_index', 'pattern_recognition_index'], negative: ['academic_practical_application_index'] },
    isMastersPath: true,
    isInternshipFocused: true
  },
  {
    id: 'materials_engineering_specialization',
    name: 'Materials Engineering Specialization',
    description: 'Specializing in materials science, material selection, and material testing.',
    icon: '🔬',
    gradient: 'from-yellow-500 to-orange-500',
    slideSequence: ['reality_check', 'interview_prep', 'specialization', 'project_portfolio', 'financial_reality', 'career_progression', 'masters_vs_job', 'challenges_tradeoffs', 'next_steps'],
    scoringSignals: { primary: ['academic_conceptual_readiness_index', 'abstract_reasoning_index', 'pattern_recognition_index'], secondary: ['analytical_thinking_index', 'academic_problem_solving_readiness_index'], negative: ['academic_practical_application_index'] },
    isMastersPath: true,
    isInternshipFocused: true
  }
];

