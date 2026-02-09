/**
 * BBA YEAR 3 PATH DEFINITIONS
 * 
 * Defines 6 career paths with metadata, scoring signals, and slide sequences
 * Year 3 Focus: "Placement & Decision" - Job vs MBA, salary reality, critical decisions
 * 
 * Year 3 Psychology: Students are in placement season, making critical decisions about
 * job vs MBA, comparing salaries, dealing with family pressure, and facing access reality
 */

import { SlideType } from '../../bpharm/slide-templates';

export interface BBAY3Path {
  id: string;
  name: string;
  description: string;
  icon: string;
  gradient: string;
  
  // Which slides to show for this path (7-8 slides, Year 3 is critical)
  slideSequence: SlideType[];
  
  // Scoring signals (which analytics signals match this path)
  scoringSignals: {
    primary: string[];    // Must match (high weight)
    secondary: string[];  // Nice to have (medium weight)
    negative: string[];   // Red flags (reduce score)
  };
  
  // Path-specific metadata
  isMBAPath?: boolean; // Does this path involve MBA decision?
  requiresHighAccess?: boolean; // Does this path require high campus leverage?
  salaryRange?: string; // Expected salary range (₹ LPA)
}

export const bbaY3Paths: BBAY3Path[] = [
  {
    id: 'corporate_job',
    name: 'Corporate Job Path',
    description: 'Direct job entry into corporate roles (Management Trainee, Executive, Analyst). Structured environments, ₹6-10 LPA starting.',
    icon: '💼',
    gradient: 'from-blue-500 to-indigo-500',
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
      primary: [
        'corporate_management', // High corporate cluster fit
        'execution_consistency', // High execution consistency
        'directional_clarity', // High directional clarity
      ],
      secondary: [
        'access_reality.recruiter_exposure', // Strong recruiter exposure
        'access_reality.campus_leverage', // High campus leverage
        'strengths', // Relevant strengths
      ],
      negative: [
        'mba_dependence_risk', // High MBA dependence (should consider MBA instead)
        'startup_early_stage', // High startup fit (might prefer startup)
        'risk_appetite', // Very high risk appetite (might prefer startup)
      ]
    },
    isMBAPath: false,
    requiresHighAccess: false,
    salaryRange: '₹6-10 LPA'
  },
  {
    id: 'mba_path',
    name: 'MBA Path',
    description: 'Pursue MBA (CAT/GMAT/XAT) for career acceleration, network access, and higher salary potential. 2-year investment, ₹15-25 LPA post-MBA.',
    icon: '🎓',
    gradient: 'from-purple-500 to-pink-500',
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
      primary: [
        'mba_dependence_risk', // Low MBA dependence (strategic choice, not escape)
        'analytical_operational_fit', // High analytical fit
        'confidence_stability', // High confidence
      ],
      secondary: [
        'consulting_advisory', // High consulting fit (MBA helps)
        'corporate_management', // Corporate interest (MBA accelerates)
        'directional_clarity', // Clear direction (knows why MBA)
      ],
      negative: [
        'mba_dependence_risk', // High MBA dependence (wrong reasons)
        'financial_pressure', // Very high financial pressure (can't afford)
        'startup_early_stage', // High startup fit (might not need MBA)
      ]
    },
    isMBAPath: true,
    requiresHighAccess: false,
    salaryRange: '₹15-25 LPA (post-MBA)'
  },
  {
    id: 'startup_job',
    name: 'Startup Job Path',
    description: 'Join early-stage startups or high-growth companies. Lower base salary (₹4-8 LPA) but equity, learning, and growth potential.',
    icon: '🚀',
    gradient: 'from-orange-500 to-red-500',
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
      primary: [
        'startup_early_stage', // High startup cluster fit
        'risk_appetite', // High risk appetite
        'motivation_source', // High intrinsic motivation
      ],
      secondary: [
        'entrepreneurship', // Entrepreneurship interest
        'opportunity_awareness', // High opportunity awareness
        'strengths', // Self-initiative strengths
      ],
      negative: [
        'constraint_sensitivity', // High constraint sensitivity (needs stability)
        'corporate_management', // High corporate fit (might prefer corporate)
        'mba_dependence_risk', // High MBA dependence (should consider MBA)
      ]
    },
    isMBAPath: false,
    requiresHighAccess: false,
    salaryRange: '₹4-8 LPA + equity'
  },
  {
    id: 'finance_job',
    name: 'Finance Job Path',
    description: 'Roles in banking, financial services, or corporate finance. ₹8-12 LPA starting, requires analytical skills and certifications.',
    icon: '📊',
    gradient: 'from-green-500 to-emerald-500',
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
      primary: [
        'finance_accounting', // Finance subject interest
        'analytical_operational_fit', // High analytical fit
        'execution_consistency', // High execution consistency
      ],
      secondary: [
        'corporate_management', // Corporate interest
        'strengths', // Analytical strengths
        'access_reality.recruiter_exposure', // Recruiter exposure
      ],
      negative: [
        'marketing_brand', // High marketing interest (different path)
        'startup_early_stage', // High startup fit (different path)
        'risk_appetite', // Very high risk appetite (might prefer startup)
      ]
    },
    isMBAPath: false,
    requiresHighAccess: false,
    salaryRange: '₹8-12 LPA'
  },
  {
    id: 'government_job',
    name: 'Government Job Path',
    description: 'SSC, Banking, PSUs, or other government roles. Stability, benefits, ₹5-8 LPA starting, requires exam preparation.',
    icon: '🏛️',
    gradient: 'from-amber-500 to-yellow-500',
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
      primary: [
        'constraint_sensitivity', // High constraint sensitivity (needs stability)
        'execution_consistency', // High execution consistency (for exam prep)
        'safe_corporate', // Safe corporate preference
      ],
      secondary: [
        'risk_appetite', // Low risk appetite
        'directional_clarity', // Clear direction
        'strengths', // Exam preparation strengths
      ],
      negative: [
        'risk_appetite', // Very high risk appetite (prefers startup)
        'startup_early_stage', // High startup fit
        'mba_dependence_risk', // High MBA dependence (should consider MBA)
      ]
    },
    isMBAPath: false,
    requiresHighAccess: false,
    salaryRange: '₹5-8 LPA'
  },
  {
    id: 'entrepreneurship',
    name: 'Entrepreneurship Path',
    description: 'Start your own business post-graduation. High risk, high reward, requires capital, network, and execution. Variable income.',
    icon: '💡',
    gradient: 'from-rose-500 to-pink-500',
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
      primary: [
        'entrepreneurship', // Entrepreneurship subject interest
        'risk_appetite', // Very high risk appetite
        'motivation_source', // High intrinsic motivation
      ],
      secondary: [
        'startup_early_stage', // Startup cluster fit
        'opportunity_awareness', // High opportunity awareness
        'strengths', // Self-initiative, leadership strengths
      ],
      negative: [
        'constraint_sensitivity', // High constraint sensitivity (needs stability)
        'mba_dependence_risk', // High MBA dependence (should consider MBA first)
        'corporate_management', // High corporate fit (might prefer corporate)
      ]
    },
    isMBAPath: false,
    requiresHighAccess: false,
    salaryRange: 'Variable (₹0-50+ LPA)'
  }
];


