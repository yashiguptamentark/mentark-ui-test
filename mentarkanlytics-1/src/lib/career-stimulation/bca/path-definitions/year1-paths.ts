/**
 * BCA Year 1 Path Definitions
 */

import { SlideType } from '../../bsc/slide-templates';

export interface BCAY1Path {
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
  isFoundationFocused?: boolean;
  requiresEarlyExposure?: boolean;
}

export const bcaY1Paths: BCAY1Path[] = [
  {
    id: 'software_development_awareness',
    name: 'Software Development (Awareness)',
    description: 'Building awareness of software development, coding practices, and programming fundamentals.',
    icon: '💻',
    gradient: 'from-blue-500 to-cyan-500',
    slideSequence: ['reality_check', 'why_fits', 'what_learn', 'career_progression', 'how_better', 'next_steps'],
    scoringSignals: {
      primary: ['programming_logic_entry', 'problem_decomposition', 'analytical_handling'],
      secondary: ['application_reasoning', 'execution_endurance', 'systems_thinking'],
      negative: []
    },
    isFoundationFocused: true,
    requiresEarlyExposure: true
  },
  {
    id: 'web_development_awareness',
    name: 'Web Development (Awareness)',
    description: 'Building awareness of web technologies, frontend/backend development, and web applications.',
    icon: '🌐',
    gradient: 'from-purple-500 to-indigo-500',
    slideSequence: ['reality_check', 'why_fits', 'what_learn', 'career_progression', 'how_better', 'next_steps'],
    scoringSignals: {
      primary: ['problem_decomposition', 'application_reasoning', 'execution_endurance'],
      secondary: ['programming_logic_entry', 'analytical_handling', 'systems_thinking'],
      negative: []
    },
    isFoundationFocused: true,
    requiresEarlyExposure: true
  },
  {
    id: 'mobile_development_awareness',
    name: 'Mobile App Development (Awareness)',
    description: 'Building awareness of mobile app development, iOS/Android, and mobile technologies.',
    icon: '📱',
    gradient: 'from-green-500 to-emerald-500',
    slideSequence: ['reality_check', 'why_fits', 'what_learn', 'career_progression', 'how_better', 'next_steps'],
    scoringSignals: {
      primary: ['application_reasoning', 'problem_decomposition', 'execution_endurance'],
      secondary: ['programming_logic_entry', 'analytical_handling', 'systems_thinking'],
      negative: []
    },
    isFoundationFocused: true,
    requiresEarlyExposure: true
  },
  {
    id: 'systems_administration_awareness',
    name: 'Systems Administration (Awareness)',
    description: 'Building awareness of system administration, infrastructure, and DevOps practices.',
    icon: '⚙️',
    gradient: 'from-orange-500 to-red-500',
    slideSequence: ['reality_check', 'why_fits', 'what_learn', 'career_progression', 'how_better', 'next_steps'],
    scoringSignals: {
      primary: ['systems_thinking', 'application_reasoning', 'execution_endurance'],
      secondary: ['problem_decomposition', 'analytical_handling', 'programming_logic_entry'],
      negative: []
    },
    isFoundationFocused: true,
    requiresEarlyExposure: true
  },
  {
    id: 'database_management_awareness',
    name: 'Database Management (Awareness)',
    description: 'Building awareness of database design, SQL, and data management systems.',
    icon: '🗄️',
    gradient: 'from-pink-500 to-rose-500',
    slideSequence: ['reality_check', 'why_fits', 'what_learn', 'career_progression', 'how_better', 'next_steps'],
    scoringSignals: {
      primary: ['analytical_handling', 'application_reasoning', 'systems_thinking'],
      secondary: ['problem_decomposition', 'programming_logic_entry', 'execution_endurance'],
      negative: []
    },
    isFoundationFocused: true,
    requiresEarlyExposure: true
  }
];

