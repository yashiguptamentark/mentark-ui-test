/**
 * BCA Year 2 Path Definitions
 */

import { SlideType } from '../../bsc/slide-templates';

export interface BCAY2Path {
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
}

export const bcaY2Paths: BCAY2Path[] = [
  {
    id: 'fullstack_web_development',
    name: 'Full-Stack Web Development',
    description: 'Building end-to-end web applications with frontend and backend technologies.',
    icon: '🔄',
    gradient: 'from-blue-600 to-cyan-600',
    slideSequence: ['reality_check', 'why_fits', 'what_learn', 'career_progression', 'how_better', 'next_steps'],
    scoringSignals: {
      primary: ['problem_decomposition', 'systems_thinking', 'execution_endurance'],
      secondary: ['application_reasoning', 'analytical_handling', 'programming_logic_entry'],
      negative: []
    }
  },
  {
    id: 'mobile_app_development',
    name: 'Mobile App Development',
    description: 'Building mobile applications for iOS and Android platforms.',
    icon: '📱',
    gradient: 'from-purple-600 to-indigo-600',
    slideSequence: ['reality_check', 'why_fits', 'what_learn', 'career_progression', 'how_better', 'next_steps'],
    scoringSignals: {
      primary: ['application_reasoning', 'problem_decomposition', 'execution_endurance'],
      secondary: ['analytical_handling', 'systems_thinking', 'programming_logic_entry'],
      negative: []
    }
  },
  {
    id: 'backend_development',
    name: 'Backend Development',
    description: 'Building server-side applications, APIs, and backend infrastructure.',
    icon: '⚙️',
    gradient: 'from-green-600 to-emerald-600',
    slideSequence: ['reality_check', 'why_fits', 'what_learn', 'career_progression', 'how_better', 'next_steps'],
    scoringSignals: {
      primary: ['systems_thinking', 'problem_decomposition', 'execution_endurance'],
      secondary: ['application_reasoning', 'analytical_handling', 'programming_logic_entry'],
      negative: []
    }
  },
  {
    id: 'frontend_specialization',
    name: 'Frontend Specialization',
    description: 'Building user interfaces, frontend frameworks, and user experience.',
    icon: '🎨',
    gradient: 'from-orange-600 to-red-600',
    slideSequence: ['reality_check', 'why_fits', 'what_learn', 'career_progression', 'how_better', 'next_steps'],
    scoringSignals: {
      primary: ['application_reasoning', 'problem_decomposition', 'execution_endurance'],
      secondary: ['analytical_handling', 'programming_logic_entry', 'systems_thinking'],
      negative: []
    }
  },
  {
    id: 'database_specialization',
    name: 'Database Specialization',
    description: 'Specializing in database design, administration, and data engineering.',
    icon: '🗄️',
    gradient: 'from-pink-600 to-rose-600',
    slideSequence: ['reality_check', 'why_fits', 'what_learn', 'career_progression', 'how_better', 'next_steps'],
    scoringSignals: {
      primary: ['analytical_handling', 'systems_thinking', 'application_reasoning'],
      secondary: ['problem_decomposition', 'programming_logic_entry', 'execution_endurance'],
      negative: []
    }
  }
];

