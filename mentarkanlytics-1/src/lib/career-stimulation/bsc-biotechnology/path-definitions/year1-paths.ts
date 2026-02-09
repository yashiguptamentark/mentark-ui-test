/**
 * B.Sc Biotechnology Year 1 Path Definitions
 */

import { SlideType } from '../../bsc/slide-templates';

export interface BScBiotechY1Path {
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

export const bscBiotechY1Paths: BScBiotechY1Path[] = [
  {
    id: 'research_academia_awareness',
    name: 'Research & Academia (Awareness)',
    description: 'Building awareness of research paths, PhD programs, and academic careers.',
    icon: '🔬',
    gradient: 'from-blue-500 to-cyan-500',
    slideSequence: ['reality_check', 'why_fits', 'what_learn', 'career_progression', 'how_better', 'next_steps'],
    scoringSignals: {
      primary: ['lab_literacy_entry', 'biological_process_entry', 'research_reasoning_readiness'],
      secondary: ['conceptual_integration', 'intellectual_endurance', 'ambiguity_tolerance'],
      negative: ['stress_reactivity']
    },
    isFoundationFocused: true,
    requiresEarlyExposure: true
  },
  {
    id: 'pharma_industry_awareness',
    name: 'Pharmaceutical Industry (Awareness)',
    description: 'Building awareness of pharmaceutical companies, manufacturing, and industry roles.',
    icon: '💊',
    gradient: 'from-purple-500 to-indigo-500',
    slideSequence: ['reality_check', 'why_fits', 'what_learn', 'career_progression', 'how_better', 'next_steps'],
    scoringSignals: {
      primary: ['lab_literacy_entry', 'biological_process_entry', 'theory_application_ability'],
      secondary: ['learning_stability', 'effort_sustainability', 'comparative_reasoning'],
      negative: ['stress_reactivity']
    },
    isFoundationFocused: true,
    requiresEarlyExposure: true
  },
  {
    id: 'clinical_research_awareness',
    name: 'Clinical Research (Awareness)',
    description: 'Building awareness of clinical trials, regulatory affairs, and healthcare research.',
    icon: '🏥',
    gradient: 'from-green-500 to-emerald-500',
    slideSequence: ['reality_check', 'why_fits', 'what_learn', 'career_progression', 'how_better', 'next_steps'],
    scoringSignals: {
      primary: ['lab_literacy_entry', 'experimental_reasoning', 'research_reasoning_readiness'],
      secondary: ['conceptual_integration', 'theory_application_ability', 'ambiguity_tolerance'],
      negative: []
    },
    isFoundationFocused: true,
    requiresEarlyExposure: true
  },
  {
    id: 'biotech_startups_awareness',
    name: 'Biotech Startups (Awareness)',
    description: 'Building awareness of startup ecosystem, innovation, and entrepreneurial paths.',
    icon: '🚀',
    gradient: 'from-orange-500 to-red-500',
    slideSequence: ['reality_check', 'why_fits', 'what_learn', 'career_progression', 'how_better', 'next_steps'],
    scoringSignals: {
      primary: ['biological_process_entry', 'systems_thinking_entry', 'experimental_reasoning'],
      secondary: ['ambiguity_tolerance', 'intellectual_endurance', 'theory_application_ability'],
      negative: ['stress_reactivity']
    },
    isFoundationFocused: true,
    requiresEarlyExposure: true
  },
  {
    id: 'qc_qa_awareness',
    name: 'Quality Control & Testing (Awareness)',
    description: 'Building awareness of QC/QA roles, quality assurance, and regulatory compliance.',
    icon: '✅',
    gradient: 'from-pink-500 to-rose-500',
    slideSequence: ['reality_check', 'why_fits', 'what_learn', 'career_progression', 'how_better', 'next_steps'],
    scoringSignals: {
      primary: ['lab_literacy_entry', 'learning_stability', 'effort_sustainability'],
      secondary: ['biological_process_entry', 'theory_application_ability', 'comparative_reasoning'],
      negative: []
    },
    isFoundationFocused: true,
    requiresEarlyExposure: true
  }
];

