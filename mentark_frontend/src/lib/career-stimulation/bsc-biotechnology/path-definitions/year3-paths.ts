/**
 * B.Sc Biotechnology Year 3 Path Definitions
 */

import { SlideType } from '../../bsc/slide-templates';

export interface BScBiotechY3Path {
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
  isMastersPath?: boolean;
  mastersType?: 'msc' | 'mtech';
}

export const bscBiotechY3Paths: BScBiotechY3Path[] = [
  {
    id: 'msc_phd_academia',
    name: 'M.Sc → PhD → Academia',
    description: 'Pursuing advanced research through M.Sc and PhD programs for academic careers.',
    icon: '🎓',
    gradient: 'from-blue-700 to-indigo-700',
    slideSequence: ['reality_check', 'why_fits', 'financial_reality', 'masters_vs_job', 'career_progression', 'challenges_tradeoffs', 'comparison', 'next_steps'],
    scoringSignals: {
      primary: ['research_reasoning_readiness', 'biological_synthesis_capability', 'intellectual_endurance'],
      secondary: ['experimental_reasoning', 'conceptual_integration', 'ambiguity_tolerance'],
      negative: ['stress_reactivity']
    },
    isMastersPath: true,
    mastersType: 'msc'
  },
  {
    id: 'msc_industry_rd',
    name: 'M.Sc → Industry R&D',
    description: 'Pursuing M.Sc for research and development roles in pharmaceutical companies.',
    icon: '🔬',
    gradient: 'from-purple-700 to-indigo-700',
    slideSequence: ['reality_check', 'why_fits', 'financial_reality', 'masters_vs_job', 'career_progression', 'challenges_tradeoffs', 'comparison', 'next_steps'],
    scoringSignals: {
      primary: ['research_reasoning_readiness', 'biological_synthesis_capability', 'theory_application_ability'],
      secondary: ['systems_thinking_entry', 'experimental_reasoning', 'learning_stability'],
      negative: []
    },
    isMastersPath: true,
    mastersType: 'msc'
  },
  {
    id: 'direct_job_qc_qa',
    name: 'Direct Job → QC/QA Roles',
    description: 'Entering quality control and quality assurance roles directly after B.Sc.',
    icon: '✅',
    gradient: 'from-green-700 to-emerald-700',
    slideSequence: ['reality_check', 'why_fits', 'financial_reality', 'career_progression', 'challenges_tradeoffs', 'comparison', 'next_steps'],
    scoringSignals: {
      primary: ['lab_literacy_entry', 'learning_stability', 'effort_sustainability'],
      secondary: ['biological_process_entry', 'theory_application_ability', 'comparative_reasoning'],
      negative: []
    }
  },
  {
    id: 'msc_clinical_research',
    name: 'M.Sc → Clinical Research',
    description: 'Pursuing M.Sc for clinical research and regulatory affairs careers.',
    icon: '🏥',
    gradient: 'from-orange-700 to-red-700',
    slideSequence: ['reality_check', 'why_fits', 'financial_reality', 'masters_vs_job', 'career_progression', 'challenges_tradeoffs', 'comparison', 'next_steps'],
    scoringSignals: {
      primary: ['experimental_reasoning', 'research_reasoning_readiness', 'learning_stability'],
      secondary: ['lab_literacy_entry', 'theory_application_ability', 'effort_sustainability'],
      negative: []
    },
    isMastersPath: true,
    mastersType: 'msc'
  },
  {
    id: 'msc_bioinformatics_industry',
    name: 'M.Sc Bioinformatics → Industry',
    description: 'Pursuing M.Sc in Bioinformatics for computational biology roles in industry.',
    icon: '💻',
    gradient: 'from-pink-700 to-rose-700',
    slideSequence: ['reality_check', 'why_fits', 'financial_reality', 'masters_vs_job', 'career_progression', 'challenges_tradeoffs', 'comparison', 'next_steps'],
    scoringSignals: {
      primary: ['biological_synthesis_capability', 'systems_thinking_entry', 'conceptual_integration'],
      secondary: ['research_reasoning_readiness', 'theory_application_ability', 'intellectual_endurance'],
      negative: []
    },
    isMastersPath: true,
    mastersType: 'msc'
  }
];

