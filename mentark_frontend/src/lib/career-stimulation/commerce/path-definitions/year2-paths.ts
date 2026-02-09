/**
 * COMMERCE YEAR 2 PATH DEFINITIONS
 * 
 * Defines 6 career paths with metadata, scoring signals, and slide sequences
 * Focus: CA Reality & Decision Readiness (CA Inter, Articleship, Pivot Decisions)
 */

import { SlideType } from '../../bpharm/slide-templates';

export interface CommerceY2Path {
  id: string;
  name: string;
  description: string;
  icon: string;
  gradient: string;
  
  // Which slides to show for this path (6-7 slides)
  slideSequence: SlideType[];
  
  // Scoring signals (which analytics signals match this path)
  scoringSignals: {
    primary: string[];    // Must match (high weight)
    secondary: string[];  // Nice to have (medium weight)
    negative: string[];   // Red flags (reduce score)
  };
  
  // Path-specific metadata
  isCAPath?: boolean; // Does this path involve CA?
  requiresHighFinancialSupport?: boolean;
}

export const commerceY2Paths: CommerceY2Path[] = [
  {
    id: 'ca_continuation',
    name: 'CA Continuation Path',
    description: 'Keep trying CA. Continue with CA Inter, start articleship, push through the grind.',
    icon: '📚',
    gradient: 'from-blue-600 to-indigo-700',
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
        'execution_consistency', // High execution needed for CA grind
        'directional_clarity', // High clarity for CA commitment
        'confidence_stability', // Stable confidence for CA challenges
      ],
      secondary: [
        'commercial_orientation', // High commercial orientation
        'analytical_operational_fit', // Analytical fit for CA
        'decision_readiness_score', // High decision readiness
      ],
      negative: [
        'decision_avoidance', // If primary_insight is decision_avoidance
        'execution_gap', // If primary_insight is execution_gap
        'comparison_paralysis', // If primary_insight is comparison_paralysis
      ],
    },
    isCAPath: true,
    requiresHighFinancialSupport: false, // Articleship provides some income
  },
  {
    id: 'ca_pivot',
    name: 'CA Pivot Path',
    description: 'Quit CA, explore alternatives. Use CA knowledge in CS, banking, or corporate roles.',
    icon: '🔄',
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
        'opportunity_awareness', // Aware of alternative opportunities
        'risk_appetite', // Moderate risk appetite for pivot
      ],
      secondary: [
        'decision_readiness_score', // High decision readiness for pivot
        'commercial_orientation', // Commercial orientation
        'analytical_operational_fit', // Fit for alternative roles
      ],
      negative: [
        'healthy_commitment', // If primary_insight is healthy_commitment (should continue CA)
        'directional_clarity', // High clarity means should stick with CA
        'decision_avoidance', // If primary_insight is decision_avoidance (not ready to pivot)
      ],
    },
    isCAPath: false,
    requiresHighFinancialSupport: false,
  },
  {
    id: 'finance_job',
    name: 'Finance Job Path',
    description: 'Direct entry into finance roles. Banking, financial analyst, corporate finance.',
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
        'decision_readiness_score', // High decision readiness
      ],
      secondary: [
        'analytical_operational_fit', // Analytical fit
        'commercial_orientation', // Commercial orientation
        'opportunity_awareness', // Opportunity awareness
      ],
      negative: [
        'marketing_sales', // If top cluster is marketing_sales (different path)
        'entrepreneurship', // If top cluster is entrepreneurship (different path)
        'decision_avoidance', // If primary_insight is decision_avoidance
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
        'operations_supply_chain', // Top cluster: operations_supply_chain
        'execution_consistency', // High execution
        'analytical_operational_fit', // Operational fit (lower analytical)
      ],
      secondary: [
        'decision_readiness_score', // High decision readiness
        'confidence_stability', // Stable confidence
        'commercial_orientation', // Commercial orientation
      ],
      negative: [
        'marketing_sales', // If top cluster is marketing_sales (different path)
        'consulting', // If top cluster is consulting (different path)
        'risk_appetite', // High risk appetite doesn't fit operations
      ],
    },
    isCAPath: false,
    requiresHighFinancialSupport: false,
  },
  {
    id: 'masters_prep',
    name: 'Masters Preparation Path',
    description: 'Prepare for M.Com, MBA, or specialized Masters. Build foundation for higher education.',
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
        'directional_clarity', // High clarity for masters decision
        'execution_consistency', // High execution for masters prep
        'confidence_stability', // Stable confidence
      ],
      secondary: [
        'opportunity_awareness', // Aware of masters opportunities
        'commercial_orientation', // Commercial orientation
        'decision_readiness_score', // High decision readiness
      ],
      negative: [
        'execution_gap', // If primary_insight is execution_gap (not ready)
        'decision_avoidance', // If primary_insight is decision_avoidance
        'over_generalization', // If primary_insight is over_generalization
      ],
    },
    isCAPath: false,
    requiresHighFinancialSupport: true, // Masters requires financial support
  },
  {
    id: 'skill_building',
    name: 'Skill Building Path',
    description: 'Build skills first, then decide. Focus on capability testing and exposure before committing.',
    icon: '🚀',
    gradient: 'from-orange-500 to-amber-500',
    slideSequence: [
      'reality_check',
      'why_fits',
      'what_learn',
      'career_progression',
      'challenges_tradeoffs',
      'how_better',
      'next_steps',
    ],
    scoringSignals: {
      primary: [
        'opportunity_awareness', // High opportunity awareness
        'risk_appetite', // Moderate risk appetite for exploration
        'execution_consistency', // High execution for skill building
      ],
      secondary: [
        'commercial_orientation', // Commercial orientation
        'analytical_operational_fit', // Fit for skill building
        'decision_readiness_score', // Moderate decision readiness (exploring)
      ],
      negative: [
        'healthy_commitment', // If primary_insight is healthy_commitment (ready to commit)
        'directional_clarity', // High clarity means should commit, not explore
        'comparison_paralysis', // If primary_insight is comparison_paralysis (not ready)
      ],
    },
    isCAPath: false,
    requiresHighFinancialSupport: false,
  },
];


