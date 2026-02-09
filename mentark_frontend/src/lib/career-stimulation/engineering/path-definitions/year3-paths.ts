/**
 * ENGINEERING YEAR 3 PATH DEFINITIONS
 * 
 * Defines career paths for Engineering Year 3 students (CSE, ME, ECE, EE)
 * Year 3 Focus: Placement preparation, specialization, career decisions
 */

import { SlideType } from '../../bpharm/slide-templates';

export interface EngineeringY3Path {
  id: string;
  name: string;
  description: string;
  icon: string;
  gradient: string;
  branch: 'CSE' | 'ME' | 'ECE' | 'EE' | 'ALL'; // 'ALL' means applicable to all branches
  
  slideSequence: SlideType[];
  
  scoringSignals: {
    primary: string[];
    secondary: string[];
    negative: string[];
  };
  
  salaryRange?: string;
  placementFrequency?: 'high' | 'medium' | 'low';
}

export function getEngineeringY3Paths(branch: 'CSE' | 'ME' | 'ECE' | 'EE'): EngineeringY3Path[] {
  const allPaths: EngineeringY3Path[] = [
    // CSE-specific paths
    {
      id: 'software_engineering',
      name: 'Software Engineering',
      description: 'Core software development roles (SDE, Full-Stack Developer, Backend Engineer). High placement frequency, ₹8-15 LPA.',
      icon: '💻',
      gradient: 'from-blue-500 to-cyan-500',
      branch: 'CSE',
      slideSequence: [
        'reality_check',
        'why_fits',
        'what_learn',
        'financial_reality',
        'career_progression',
        'challenges_tradeoffs',
        'how_better',
        'next_steps'
      ],
      scoringSignals: {
        primary: ['software_engineering', 'academic_readiness', 'problem_solving'],
        secondary: ['cognitive_flexibility', 'subject_mastery'],
        negative: [],
      },
      salaryRange: '₹8-15 LPA',
      placementFrequency: 'high',
    },
    {
      id: 'data_science',
      name: 'Data Science & Analytics',
      description: 'Data science, ML engineering, and analytics roles. Growing field, ₹10-18 LPA.',
      icon: '📊',
      gradient: 'from-purple-500 to-pink-500',
      branch: 'CSE',
      slideSequence: [
        'reality_check',
        'why_fits',
        'what_learn',
        'financial_reality',
        'career_progression',
        'challenges_tradeoffs',
        'how_better',
        'next_steps'
      ],
      scoringSignals: {
        primary: ['data_science', 'cognitive_depth', 'conceptual_integration'],
        secondary: ['academic_readiness', 'problem_solving'],
        negative: [],
      },
      salaryRange: '₹10-18 LPA',
      placementFrequency: 'medium',
    },
    {
      id: 'product_management',
      name: 'Product Management',
      description: 'Product management and strategy roles. Requires strong communication and strategic thinking. ₹12-20 LPA.',
      icon: '🚀',
      gradient: 'from-orange-500 to-red-500',
      branch: 'CSE',
      slideSequence: [
        'reality_check',
        'why_fits',
        'what_learn',
        'financial_reality',
        'career_progression',
        'challenges_tradeoffs',
        'how_better',
        'next_steps'
      ],
      scoringSignals: {
        primary: ['product_management', 'cognitive_flexibility', 'cognitive_speed'],
        secondary: ['cognitive_persistence', 'problem_solving'],
        negative: ['academic_readiness'], // Low academic focus might be okay for PM
      },
      salaryRange: '₹12-20 LPA',
      placementFrequency: 'low',
    },
    // ME-specific paths
    {
      id: 'design_engineering',
      name: 'Design & Manufacturing Engineering',
      description: 'CAD/CAM, design engineering, and manufacturing roles. Core ME path, ₹7-12 LPA.',
      icon: '⚙️',
      gradient: 'from-green-500 to-teal-500',
      branch: 'ME',
      slideSequence: [
        'reality_check',
        'why_fits',
        'what_learn',
        'financial_reality',
        'career_progression',
        'challenges_tradeoffs',
        'how_better',
        'next_steps'
      ],
      scoringSignals: {
        primary: ['design_engineering', 'academic_readiness', 'conceptual_integration'],
        secondary: ['cognitive_depth', 'subject_mastery'],
        negative: [],
      },
      salaryRange: '₹7-12 LPA',
      placementFrequency: 'high',
    },
    {
      id: 'automotive',
      name: 'Automotive Engineering',
      description: 'Automotive design, manufacturing, and R&D roles. Industry-focused, ₹8-14 LPA.',
      icon: '🚗',
      gradient: 'from-red-500 to-orange-500',
      branch: 'ME',
      slideSequence: [
        'reality_check',
        'why_fits',
        'what_learn',
        'financial_reality',
        'career_progression',
        'challenges_tradeoffs',
        'how_better',
        'next_steps'
      ],
      scoringSignals: {
        primary: ['automotive', 'academic_readiness', 'problem_solving'],
        secondary: ['cognitive_persistence', 'subject_mastery'],
        negative: [],
      },
      salaryRange: '₹8-14 LPA',
      placementFrequency: 'medium',
    },
    // ECE/EE-specific paths
    {
      id: 'embedded_systems',
      name: 'Embedded Systems & IoT',
      description: 'Embedded systems, IoT, and hardware-software integration roles. Growing field, ₹8-15 LPA.',
      icon: '🔌',
      gradient: 'from-yellow-500 to-orange-500',
      branch: 'ECE',
      slideSequence: [
        'reality_check',
        'why_fits',
        'what_learn',
        'financial_reality',
        'career_progression',
        'challenges_tradeoffs',
        'how_better',
        'next_steps'
      ],
      scoringSignals: {
        primary: ['embedded_systems', 'academic_readiness', 'problem_solving'],
        secondary: ['cognitive_depth', 'conceptual_integration'],
        negative: [],
      },
      salaryRange: '₹8-15 LPA',
      placementFrequency: 'medium',
    },
    {
      id: 'vlsi',
      name: 'VLSI Design & Chip Design',
      description: 'VLSI design, chip design, and semiconductor roles. High technical depth required, ₹10-18 LPA.',
      icon: '🔬',
      gradient: 'from-indigo-500 to-purple-500',
      branch: 'ECE',
      slideSequence: [
        'reality_check',
        'why_fits',
        'what_learn',
        'financial_reality',
        'career_progression',
        'challenges_tradeoffs',
        'how_better',
        'next_steps'
      ],
      scoringSignals: {
        primary: ['vlsi', 'cognitive_depth', 'academic_readiness'],
        secondary: ['conceptual_integration', 'subject_mastery'],
        negative: [],
      },
      salaryRange: '₹10-18 LPA',
      placementFrequency: 'medium',
    },
    // EE-specific paths
    {
      id: 'power_systems',
      name: 'Power Systems & Energy',
      description: 'Power systems, energy management, and infrastructure roles. Stable industry, ₹7-13 LPA.',
      icon: '⚡',
      gradient: 'from-yellow-400 to-yellow-600',
      branch: 'EE',
      slideSequence: [
        'reality_check',
        'why_fits',
        'what_learn',
        'financial_reality',
        'career_progression',
        'challenges_tradeoffs',
        'how_better',
        'next_steps'
      ],
      scoringSignals: {
        primary: ['power_systems', 'academic_readiness', 'conceptual_integration'],
        secondary: ['cognitive_persistence', 'subject_mastery'],
        negative: [],
      },
      salaryRange: '₹7-13 LPA',
      placementFrequency: 'high',
    },
    // Common paths (applicable to all branches)
    {
      id: 'higher_education',
      name: 'Higher Education (M.Tech/MS)',
      description: 'Pursue M.Tech or MS for specialization and research. 2-year investment, ₹15-25 LPA post-graduation.',
      icon: '🎓',
      gradient: 'from-blue-600 to-indigo-600',
      branch: 'ALL',
      slideSequence: [
        'reality_check',
        'why_fits',
        'what_learn',
        'financial_reality',
        'career_progression',
        'challenges_tradeoffs',
        'how_better',
        'next_steps'
      ],
      scoringSignals: {
        primary: ['research_academic', 'cognitive_depth', 'academic_readiness'],
        secondary: ['conceptual_integration', 'cognitive_persistence'],
        negative: [],
      },
      salaryRange: '₹15-25 LPA (post-graduation)',
      placementFrequency: 'low',
    },
    {
      id: 'entrepreneurship',
      name: 'Entrepreneurship & Startups',
      description: 'Start your own venture or join early-stage startups. High risk, high reward potential.',
      icon: '💡',
      gradient: 'from-green-600 to-emerald-600',
      branch: 'ALL',
      slideSequence: [
        'reality_check',
        'why_fits',
        'what_learn',
        'financial_reality',
        'career_progression',
        'challenges_tradeoffs',
        'how_better',
        'next_steps'
      ],
      scoringSignals: {
        primary: ['cognitive_flexibility', 'cognitive_speed', 'cognitive_persistence'],
        secondary: ['problem_solving', 'academic_readiness'],
        negative: ['cognitive_depth'], // Over-analysis can hinder entrepreneurship
      },
      salaryRange: 'Variable (equity-based)',
      placementFrequency: 'low',
    },
  ];
  
  // Filter paths by branch
  return allPaths.filter(path => path.branch === branch || path.branch === 'ALL');
}

