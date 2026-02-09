/**
 * MECHANICAL YEAR 4 PATH DEFINITIONS
 * 
 * Defines career paths for Mechanical Year 4 students
 * Year 4 Focus: "Most Important Information" - Critical information for placement and career decisions
 */

import { SlideType } from '../../slide-templates';

export interface MechanicalY4Path {
  id: string;
  name: string;
  description: string;
  icon: string;
  gradient: string;
  slideSequence: SlideType[];
  scoringSignals: { primary: string[]; secondary: string[]; negative: string[]; };
  isMastersPath?: boolean;
  requiresHighTechSkills?: boolean;
}

export const mechanicalY4Paths: MechanicalY4Path[] = [
  {
    id: 'design_engineering_path',
    name: 'Design Engineering',
    description: 'CAD design, product design, engineering design. Creative problem-solving, design focus.',
    icon: '🎨',
    gradient: 'from-blue-500 to-indigo-500',
    slideSequence: ['reality_check', 'financial_reality', 'startup_vs_faang', 'interview_prep', 'career_progression', 'challenges_tradeoffs', 'masters_vs_job', 'how_better', 'next_steps'],
    scoringSignals: { primary: ['academic_problem_solving_readiness_index', 'academic_conceptual_readiness_index', 'analytical_thinking_index'], secondary: ['academic_practical_application_index', 'cognitive_structuring_index'], negative: ['exploratory_thinking_index'] },
    requiresHighTechSkills: true
  },
  {
    id: 'manufacturing_engineering_path',
    name: 'Manufacturing Engineering',
    description: 'Manufacturing processes, production, quality control. Process-oriented, industry-focused.',
    icon: '🏭',
    gradient: 'from-green-500 to-emerald-500',
    slideSequence: ['reality_check', 'financial_reality', 'startup_vs_faang', 'interview_prep', 'career_progression', 'challenges_tradeoffs', 'masters_vs_job', 'how_better', 'next_steps'],
    scoringSignals: { primary: ['academic_practical_application_index', 'academic_problem_solving_readiness_index', 'problem_solving_index'], secondary: ['academic_conceptual_readiness_index', 'cognitive_structuring_index'], negative: ['abstract_reasoning_index'] },
    requiresHighTechSkills: true
  },
  {
    id: 'automotive_engineering_path',
    name: 'Automotive Engineering',
    description: 'Automotive design, vehicle systems, automotive industry. Specialized, industry-focused.',
    icon: '🚗',
    gradient: 'from-orange-500 to-red-500',
    slideSequence: ['reality_check', 'financial_reality', 'startup_vs_faang', 'interview_prep', 'career_progression', 'challenges_tradeoffs', 'masters_vs_job', 'how_better', 'next_steps'],
    scoringSignals: { primary: ['academic_problem_solving_readiness_index', 'academic_practical_application_index', 'problem_solving_index'], secondary: ['academic_conceptual_readiness_index', 'cognitive_structuring_index'], negative: ['exploratory_thinking_index'] },
    requiresHighTechSkills: true
  },
  {
    id: 'thermal_fluids_path',
    name: 'Thermal & Fluids Engineering',
    description: 'Thermodynamics, fluid mechanics, heat transfer. Math-heavy, analysis-focused.',
    icon: '🌡️',
    gradient: 'from-purple-500 to-pink-500',
    slideSequence: ['reality_check', 'financial_reality', 'startup_vs_faang', 'interview_prep', 'career_progression', 'challenges_tradeoffs', 'masters_vs_job', 'how_better', 'next_steps'],
    scoringSignals: { primary: ['academic_conceptual_readiness_index', 'abstract_reasoning_index', 'academic_problem_solving_readiness_index'], secondary: ['analytical_thinking_index', 'pattern_recognition_index'], negative: ['academic_practical_application_index'] },
    isMastersPath: true,
    requiresHighTechSkills: true
  },
  {
    id: 'materials_engineering_path',
    name: 'Materials Engineering',
    description: 'Materials science, material selection, material testing. Research-oriented, specialized.',
    icon: '🔬',
    gradient: 'from-yellow-500 to-orange-500',
    slideSequence: ['reality_check', 'financial_reality', 'startup_vs_faang', 'interview_prep', 'career_progression', 'challenges_tradeoffs', 'masters_vs_job', 'how_better', 'next_steps'],
    scoringSignals: { primary: ['academic_conceptual_readiness_index', 'abstract_reasoning_index', 'pattern_recognition_index'], secondary: ['analytical_thinking_index', 'academic_problem_solving_readiness_index'], negative: ['academic_practical_application_index'] },
    isMastersPath: true,
    requiresHighTechSkills: true
  },
  {
    id: 'research_masters_path',
    name: 'Research & Advanced Studies',
    description: 'Masters/PhD, research labs, academia. Depth-oriented, delayed payoff.',
    icon: '🎓',
    gradient: 'from-violet-500 to-purple-500',
    slideSequence: ['reality_check', 'financial_reality', 'startup_vs_faang', 'interview_prep', 'career_progression', 'challenges_tradeoffs', 'masters_vs_job', 'how_better', 'next_steps'],
    scoringSignals: { primary: ['academic_conceptual_readiness_index', 'abstract_reasoning_index', 'academic_learning_stability_index', 'pattern_recognition_index'], secondary: ['analytical_thinking_index', 'cognitive_structuring_index'], negative: ['academic_practical_application_index', 'decision_confidence_index'] },
    isMastersPath: true,
    requiresHighTechSkills: true
  }
];

