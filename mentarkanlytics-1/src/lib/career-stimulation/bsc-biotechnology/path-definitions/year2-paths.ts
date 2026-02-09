/**
 * B.Sc Biotechnology Year 2 Path Definitions
 */

import { SlideType } from '../../bsc/slide-templates';

export interface BScBiotechY2Path {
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

export const bscBiotechY2Paths: BScBiotechY2Path[] = [
  {
    id: 'msc_biotech_research',
    name: 'M.Sc Biotechnology → Research',
    description: 'Pursuing M.Sc in Biotechnology for research-oriented careers.',
    icon: '🔬',
    gradient: 'from-blue-600 to-cyan-600',
    slideSequence: ['reality_check', 'why_fits', 'what_learn', 'career_progression', 'how_better', 'next_steps'],
    scoringSignals: {
      primary: ['research_reasoning_readiness', 'experimental_reasoning', 'biological_synthesis_capability'],
      secondary: ['lab_literacy_entry', 'systems_thinking_entry', 'intellectual_endurance'],
      negative: ['stress_reactivity']
    }
  },
  {
    id: 'msc_microbiology_industry',
    name: 'M.Sc Microbiology → Industry',
    description: 'Pursuing M.Sc in Microbiology for industry roles.',
    icon: '🦠',
    gradient: 'from-purple-600 to-indigo-600',
    slideSequence: ['reality_check', 'why_fits', 'what_learn', 'career_progression', 'how_better', 'next_steps'],
    scoringSignals: {
      primary: ['biological_process_entry', 'systems_thinking_entry', 'theory_application_ability'],
      secondary: ['lab_literacy_entry', 'learning_stability', 'comparative_reasoning'],
      negative: []
    }
  },
  {
    id: 'msc_genetics_research',
    name: 'M.Sc Genetics → Research Labs',
    description: 'Pursuing M.Sc in Genetics for research laboratory positions.',
    icon: '🧬',
    gradient: 'from-green-600 to-emerald-600',
    slideSequence: ['reality_check', 'why_fits', 'what_learn', 'career_progression', 'how_better', 'next_steps'],
    scoringSignals: {
      primary: ['research_reasoning_readiness', 'biological_synthesis_capability', 'experimental_reasoning'],
      secondary: ['systems_thinking_entry', 'conceptual_integration', 'intellectual_endurance'],
      negative: []
    }
  },
  {
    id: 'industry_internship_job',
    name: 'Industry Internship → Direct Job',
    description: 'Gaining industry experience through internships leading to direct job placement.',
    icon: '💼',
    gradient: 'from-orange-600 to-red-600',
    slideSequence: ['reality_check', 'why_fits', 'what_learn', 'career_progression', 'how_better', 'next_steps'],
    scoringSignals: {
      primary: ['lab_literacy_entry', 'theory_application_ability', 'learning_stability'],
      secondary: ['biological_process_entry', 'effort_sustainability', 'comparative_reasoning'],
      negative: []
    }
  },
  {
    id: 'clinical_research_coordinator',
    name: 'Clinical Research Coordinator',
    description: 'Coordinating clinical trials and managing research protocols.',
    icon: '📋',
    gradient: 'from-pink-600 to-rose-600',
    slideSequence: ['reality_check', 'why_fits', 'what_learn', 'career_progression', 'how_better', 'next_steps'],
    scoringSignals: {
      primary: ['experimental_reasoning', 'research_reasoning_readiness', 'learning_stability'],
      secondary: ['lab_literacy_entry', 'theory_application_ability', 'effort_sustainability'],
      negative: []
    }
  }
];

