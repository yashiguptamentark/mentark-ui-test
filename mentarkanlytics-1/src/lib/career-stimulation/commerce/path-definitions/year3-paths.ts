/**
 * COMMERCE YEAR 3 PATH DEFINITIONS
 * 
 * Defines 6 career paths with metadata, scoring signals, and slide sequences
 * Focus: Final Push & Transition (CA Final, Job Entry, Masters Decision)
 */

import { SlideType } from '../../bpharm/slide-templates';

export interface CommerceY3Path {
  id: string;
  name: string;
  description: string;
  icon: string;
  gradient: string;
  
  // Which slides to show for this path (7-8 slides)
  slideSequence: SlideType[];
  
  // Scoring signals (which analytics signals match this path)
  scoringSignals: {
    primary: string[];    // Must match (high weight)
    secondary: string[];  // Nice to have (medium weight)
    negative: string[];   // Red flags (reduce score)
  };
  
  // Path-specific metadata
  isCAPath?: boolean; // Does this path involve CA?
  isMastersPath?: boolean; // Does this path involve Masters?
  requiresHighFinancialSupport?: boolean;
}

export const commerceY3Paths: CommerceY3Path[] = [
  {
    id: 'ca_final_push',
    name: 'CA Final Push Path',
    description: 'One more attempt at CA Final. Complete articleship, qualify, then freedom and high salary.',
    icon: '🏆',
    gradient: 'from-blue-700 to-indigo-800',
    slideSequence: [
      'reality_check',
      'why_fits',
      'what_learn',
      'financial_reality',
      'career_progression',
      'challenges_tradeoffs',
      'how_better',
      'next_steps',
    ],
    scoringSignals: {
      primary: [
        'execution_consistency', // High execution needed
        'directional_clarity', // High clarity for CA commitment
        'confidence_stability', // Stable confidence for CA grind
      ],
      secondary: [
        'commercial_orientation', // High commercial orientation
        'analytical_operational_fit', // Analytical fit for CA
        'opportunity_awareness', // Aware of CA opportunities
      ],
      negative: [
        'execution_fatigue', // If primary_risk is execution_fatigue
        'masters_escape_risk', // If masters_vs_job is escape_risk (wrong reason)
        'constraint_pressure', // If primary_risk is constraint_pressure
      ],
    },
    isCAPath: true,
    requiresHighFinancialSupport: false, // Articleship provides some income
  },
  {
    id: 'ca_exit_job',
    name: 'CA Exit & Job Path',
    description: 'Move on from CA, take job directly. Use CA knowledge in corporate finance, accounting, or banking.',
    icon: '💼',
    gradient: 'from-emerald-600 to-teal-700',
    slideSequence: [
      'reality_check',
      'why_fits',
      'what_learn',
      'financial_reality',
      'career_progression',
      'challenges_tradeoffs',
      'how_better',
      'next_steps',
    ],
    scoringSignals: {
      primary: [
        'execution_consistency', // High execution for job readiness
        'opportunity_awareness', // Aware of job opportunities
        'commercial_orientation', // Commercial orientation
      ],
      secondary: [
        'transition_readiness_score', // High transition readiness
        'geographic_leverage', // Geographic flexibility helps
        'analytical_operational_fit', // Fit for corporate roles
      ],
      negative: [
        'masters_accelerator', // If masters_vs_job is accelerator (should do masters)
        'direction_confusion', // If primary_risk is direction_confusion
        'confidence_drift', // If primary_risk is confidence_drift
      ],
    },
    isCAPath: false,
    requiresHighFinancialSupport: false,
  },
  {
    id: 'masters_path',
    name: 'Masters Path',
    description: 'M.Com, MBA, or specialized Masters. Accelerate trajectory with higher education.',
    icon: '🎓',
    gradient: 'from-purple-600 to-pink-700',
    slideSequence: [
      'reality_check',
      'why_fits',
      'what_learn',
      'financial_reality',
      'career_progression',
      'challenges_tradeoffs',
      'how_better',
      'next_steps',
    ],
    scoringSignals: {
      primary: [
        'masters_accelerator', // If masters_vs_job is accelerator
        'directional_clarity', // High clarity for masters decision
        'execution_consistency', // High execution for masters prep
      ],
      secondary: [
        'specialisation_readiness', // Ready to specialise
        'confidence_stability', // Stable confidence
        'opportunity_awareness', // Aware of masters opportunities
      ],
      negative: [
        'masters_escape_risk', // If masters_vs_job is escape_risk (wrong reason)
        'job_only_optimal', // If masters_vs_job is job_only_optimal
        'execution_fatigue', // If primary_risk is execution_fatigue
      ],
    },
    isMastersPath: true,
    requiresHighFinancialSupport: true, // Masters requires financial support
  },
  {
    id: 'finance_job',
    name: 'Finance Job Path',
    description: 'Direct entry into finance roles. Corporate finance, FP&A, equity research, banking.',
    icon: '📊',
    gradient: 'from-blue-500 to-cyan-500',
    slideSequence: [
      'reality_check',
      'why_fits',
      'what_learn',
      'financial_reality',
      'career_progression',
      'challenges_tradeoffs',
      'how_better',
      'next_steps',
    ],
    scoringSignals: {
      primary: [
        'finance_accounting', // Top cluster: finance_accounting
        'execution_consistency', // High execution
        'transition_readiness_score', // High transition readiness
      ],
      secondary: [
        'analytical_operational_fit', // Analytical fit
        'commercial_orientation', // Commercial orientation
        'opportunity_awareness', // Opportunity awareness
      ],
      negative: [
        'masters_accelerator', // If should do masters first
        'sales_growth', // If top cluster is sales_growth (different path)
        'entrepreneurial', // If top cluster is entrepreneurial (different path)
      ],
    },
    isCAPath: false,
    requiresHighFinancialSupport: false,
  },
  {
    id: 'operations_job',
    name: 'Operations Job Path',
    description: 'Operations & Business Support roles. Structured, execution-heavy, stable growth.',
    icon: '⚙️',
    gradient: 'from-emerald-500 to-teal-500',
    slideSequence: [
      'reality_check',
      'why_fits',
      'what_learn',
      'financial_reality',
      'career_progression',
      'challenges_tradeoffs',
      'how_better',
      'next_steps',
    ],
    scoringSignals: {
      primary: [
        'operations_support', // Top cluster: operations_support
        'execution_consistency', // High execution
        'analytical_operational_fit', // Operational fit (lower analytical)
      ],
      secondary: [
        'transition_readiness_score', // High transition readiness
        'confidence_stability', // Stable confidence
        'commercial_orientation', // Commercial orientation
      ],
      negative: [
        'sales_growth', // If top cluster is sales_growth (different path)
        'analytics_data', // If top cluster is analytics_data (different path)
        'risk_appetite', // High risk appetite doesn't fit operations
      ],
    },
    isCAPath: false,
    requiresHighFinancialSupport: false,
  },
  {
    id: 'geographic_leverage',
    name: 'Geographic Leverage Path',
    description: 'City-based strategy. Metro, Tier-1, or Tier-2 based on risk appetite and constraints.',
    icon: '🗺️',
    gradient: 'from-orange-500 to-amber-500',
    slideSequence: [
      'reality_check',
      'why_fits',
      'what_learn',
      'financial_reality',
      'career_progression',
      'challenges_tradeoffs',
      'how_better',
      'next_steps',
    ],
    scoringSignals: {
      primary: [
        'geographic_leverage', // Geographic leverage assessment
        'risk_appetite', // Risk appetite for city choice
        'constraint_sensitivity', // Constraint sensitivity (inverse)
      ],
      secondary: [
        'opportunity_awareness', // Opportunity awareness
        'transition_readiness_score', // Transition readiness
        'commercial_orientation', // Commercial orientation
      ],
      negative: [
        'stay_local', // If geographic_leverage is stay_local (no leverage needed)
        'constraint_pressure', // If primary_risk is constraint_pressure
        'direction_confusion', // If primary_risk is direction_confusion
      ],
    },
    isCAPath: false,
    requiresHighFinancialSupport: false,
  },
];


