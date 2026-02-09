/**
 * BBA YEAR 2 PATH DEFINITIONS
 * 
 * Defines 6 career paths with metadata, scoring signals, and slide sequences
 * Year 2 Focus: "Internship & Exposure" - Testing fit, building skills, exploring options
 * 
 * Year 2 Psychology: Students are in their first internships, testing corporate vs startup,
 * building skills, and exploring career options. Medium pressure, focus on capability testing.
 */

import { SlideType } from '../../bpharm/slide-templates';

export interface BBAY2Path {
  id: string;
  name: string;
  description: string;
  icon: string;
  gradient: string;
  
  // Which slides to show for this path (6-7 slides, Year 2 is about exploration)
  slideSequence: SlideType[];
  
  // Scoring signals (which analytics signals match this path)
  scoringSignals: {
    primary: string[];    // Must match (high weight)
    secondary: string[];  // Nice to have (medium weight)
    negative: string[];   // Red flags (reduce score)
  };
  
  // Path-specific metadata
  isInternshipPath?: boolean; // Does this path involve internships?
  requiresHighSkills?: boolean; // Does this path require high skill level?
  isMBAPrep?: boolean; // Is this path for MBA preparation?
}

export const bbaY2Paths: BBAY2Path[] = [
  {
    id: 'corporate_internship',
    name: 'Corporate Internship Path',
    description: 'Structured internships in large corporations. Learn processes, hierarchy, and corporate culture. ₹5-15k/month stipend.',
    icon: '🏢',
    gradient: 'from-blue-500 to-indigo-500',
    slideSequence: [
      'reality_check',
      'why_fits',
      'what_learn',
      'career_progression',
      'challenges_tradeoffs',
      'how_better',
      'next_steps'
    ],
    scoringSignals: {
      primary: [
        'internship', // Career intention: internship
        'execution_consistency', // High execution consistency
        'job_readiness.overall_score', // Good job readiness
      ],
      secondary: [
        'current_skills', // Has relevant skills
        'positioning_momentum', // Compounding momentum
        'exposure_gap', // Ahead or on track
      ],
      negative: [
        'entrepreneurship', // High entrepreneurship interest (might prefer startup)
        'risk_appetite', // Very high risk appetite (might prefer startup)
        'exposure_gap', // Lagging exposure (not ready)
      ]
    },
    isInternshipPath: true,
    requiresHighSkills: false,
    isMBAPrep: false
  },
  {
    id: 'startup_internship',
    name: 'Startup Internship Path',
    description: 'Fast-paced internships in startups or high-growth companies. Wear multiple hats, learn quickly, variable stipend (₹3-20k/month).',
    icon: '🚀',
    gradient: 'from-orange-500 to-red-500',
    slideSequence: [
      'reality_check',
      'why_fits',
      'what_learn',
      'career_progression',
      'challenges_tradeoffs',
      'how_better',
      'next_steps'
    ],
    scoringSignals: {
      primary: [
        'internship', // Career intention: internship
        'risk_appetite', // High risk appetite
        'motivation_source', // High intrinsic motivation
      ],
      secondary: [
        'entrepreneurship', // Entrepreneurship interest
        'opportunity_awareness', // High opportunity awareness
        'initiative_pattern', // Self-driven
      ],
      negative: [
        'constraint_sensitivity', // High constraint sensitivity (needs structure)
        'job_readiness.overall_score', // Low job readiness (might struggle)
        'exposure_gap', // Lagging exposure
      ]
    },
    isInternshipPath: true,
    requiresHighSkills: false,
    isMBAPrep: false
  },
  {
    id: 'finance_internship',
    name: 'Finance Internship Path',
    description: 'Internships in banking, financial services, or corporate finance. Analytical work, Excel skills, ₹8-20k/month stipend.',
    icon: '📊',
    gradient: 'from-green-500 to-emerald-500',
    slideSequence: [
      'reality_check',
      'why_fits',
      'what_learn',
      'career_progression',
      'challenges_tradeoffs',
      'how_better',
      'next_steps'
    ],
    scoringSignals: {
      primary: [
        'internship', // Career intention: internship
        'analytical_operational_fit', // High analytical fit
        'current_skills', // Has financial/Excel skills
      ],
      secondary: [
        'execution_consistency', // High execution consistency
        'job_readiness.overall_score', // Good job readiness
        'positioning_momentum', // Compounding momentum
      ],
      negative: [
        'marketing_brand', // High marketing interest (different path)
        'startup_early_stage', // High startup interest (different path)
        'risk_appetite', // Very high risk appetite (might prefer startup)
      ]
    },
    isInternshipPath: true,
    requiresHighSkills: true,
    isMBAPrep: false
  },
  {
    id: 'marketing_internship',
    name: 'Marketing Internship Path',
    description: 'Internships in marketing, branding, or digital marketing. Creative work, campaigns, ₹5-15k/month stipend.',
    icon: '📱',
    gradient: 'from-pink-500 to-purple-500',
    slideSequence: [
      'reality_check',
      'why_fits',
      'what_learn',
      'career_progression',
      'challenges_tradeoffs',
      'how_better',
      'next_steps'
    ],
    scoringSignals: {
      primary: [
        'internship', // Career intention: internship
        'opportunity_awareness', // High opportunity awareness
        'current_skills', // Has marketing/creative skills
      ],
      secondary: [
        'motivation_source', // High intrinsic motivation
        'job_readiness.overall_score', // Good job readiness
        'positioning_momentum', // Compounding momentum
      ],
      negative: [
        'finance_accounting', // High finance interest (different path)
        'analytical_operational_fit', // Very high analytical fit (might prefer finance)
        'exposure_gap', // Lagging exposure
      ]
    },
    isInternshipPath: true,
    requiresHighSkills: false,
    isMBAPrep: false
  },
  {
    id: 'mba_preparation',
    name: 'MBA Preparation Path',
    description: 'Focus on building profile for MBA (CAT/GMAT/XAT). Strong academics, leadership, internships, and extracurriculars.',
    icon: '🎓',
    gradient: 'from-purple-500 to-indigo-500',
    slideSequence: [
      'reality_check',
      'why_fits',
      'what_learn',
      'career_progression',
      'challenges_tradeoffs',
      'how_better',
      'next_steps'
    ],
    scoringSignals: {
      primary: [
        'mba', // Career intention: MBA
        'execution_consistency', // High execution consistency
        'directional_clarity', // High directional clarity
      ],
      secondary: [
        'job_readiness.overall_score', // Good job readiness (helps profile)
        'positioning_momentum', // Compounding momentum
        'current_skills', // Has diverse skills
      ],
      negative: [
        'job', // High job intention (might not need MBA)
        'entrepreneurship', // High entrepreneurship interest (might not need MBA)
        'exposure_gap', // Lagging exposure (weak profile)
      ]
    },
    isInternshipPath: false,
    requiresHighSkills: false,
    isMBAPrep: true
  },
  {
    id: 'skill_building',
    name: 'Skill Building Path',
    description: 'Focus on building specific skills (Excel, programming, design, etc.) through courses, projects, and freelance work.',
    icon: '🛠️',
    gradient: 'from-amber-500 to-orange-500',
    slideSequence: [
      'reality_check',
      'why_fits',
      'what_learn',
      'career_progression',
      'challenges_tradeoffs',
      'how_better',
      'next_steps'
    ],
    scoringSignals: {
      primary: [
        'exploring', // Career intention: exploring
        'skill_gaps', // Has skill gaps
        'initiative_pattern', // Self-driven
      ],
      secondary: [
        'current_skills', // Has some skills (building on them)
        'positioning_momentum', // Neutral or drifting (needs direction)
        'job_readiness.overall_score', // Low job readiness (needs skills)
      ],
      negative: [
        'career_path_clarity.band', // Clear path (doesn't need skill building)
        'mba', // High MBA intention (different focus)
        'positioning_momentum', // Compounding momentum (already on track)
      ]
    },
    isInternshipPath: false,
    requiresHighSkills: false,
    isMBAPrep: false
  }
];


