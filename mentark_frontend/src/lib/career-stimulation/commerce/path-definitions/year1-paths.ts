/**
 * COMMERCE YEAR 1 PATH DEFINITIONS
 * 
 * Defines 6 career paths with metadata, scoring signals, and slide sequences
 * Focus: CA Dream & Orientation (CA Foundation, Exploration, Early Awareness)
 */

import { SlideType } from '../../bpharm/slide-templates';

export interface CommerceY1Path {
  id: string;
  name: string;
  description: string;
  icon: string;
  gradient: string;
  
  // Which slides to show for this path (5-6 slides)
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

export const commerceY1Paths: CommerceY1Path[] = [
  {
    id: 'ca_preparation',
    name: 'CA Preparation Path',
    description: 'Start CA Foundation/Inter preparation. Understand the CA grind, failure rates, and commitment needed.',
    icon: '📊',
    gradient: 'from-blue-500 to-indigo-600',
    slideSequence: [
      'reality_check',
      'why_fits',
      'what_learn',
      'career_progression',
      'how_better',
      'next_steps',
    ],
    scoringSignals: {
      primary: [
        'commercial_orientation', // High commercial orientation
        'analytical_operational_fit', // Analytical fit for CA
        'confidence_stability', // Stable confidence for CA awareness
      ],
      secondary: [
        'execution_consistency', // High execution for CA prep
        'opportunity_awareness', // Aware of CA opportunities
        'motivation_source', // High motivation for CA
      ],
      negative: [
        'orientation_gap', // If primary_insight is orientation_gap (not ready)
        'confidence_instability', // If primary_insight is confidence_instability (not ready)
        'passive_drift', // If primary_insight is passive_drift (not ready)
      ],
    },
    isCAPath: true,
    requiresHighFinancialSupport: false, // CA Foundation is affordable
  },
  {
    id: 'finance_accounting',
    name: 'Finance & Accounting Path',
    description: 'Explore finance and accounting roles. CA alternative, structured roles, stable growth.',
    icon: '💼',
    gradient: 'from-blue-500 to-cyan-500',
    slideSequence: [
      'reality_check',
      'why_fits',
      'what_learn',
      'career_progression',
      'how_better',
      'next_steps',
    ],
    scoringSignals: {
      primary: [
        'finance_accounting', // Top cluster: finance_accounting
        'commercial_orientation', // High commercial orientation
        'analytical_operational_fit', // Analytical fit
      ],
      secondary: [
        'execution_consistency', // High execution
        'confidence_stability', // Stable confidence
        'opportunity_awareness', // Opportunity awareness
      ],
      negative: [
        'sales_growth', // If top cluster is sales_growth (different path)
        'entrepreneurial', // If top cluster is entrepreneurial (different path)
        'orientation_gap', // If primary_insight is orientation_gap
      ],
    },
    isCAPath: false,
    requiresHighFinancialSupport: false,
  },
  {
    id: 'operations_support',
    name: 'Operations & Support Path',
    description: 'Operations & Business Support roles. Structured, execution-heavy, stable growth.',
    icon: '⚙️',
    gradient: 'from-emerald-500 to-teal-500',
    slideSequence: [
      'reality_check',
      'why_fits',
      'what_learn',
      'career_progression',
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
        'confidence_stability', // Stable confidence
        'commercial_orientation', // Commercial orientation
        'motivation_source', // Motivation source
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
    id: 'sales_growth',
    name: 'Sales & Growth Path',
    description: 'Sales, Growth & Client Roles. People-facing, relationship-driven, high energy.',
    icon: '📈',
    gradient: 'from-rose-500 to-pink-500',
    slideSequence: [
      'reality_check',
      'why_fits',
      'what_learn',
      'career_progression',
      'how_better',
      'next_steps',
    ],
    scoringSignals: {
      primary: [
        'sales_growth', // Top cluster: sales_growth
        'confidence_stability', // High confidence for sales
        'risk_appetite', // High risk appetite for sales
      ],
      secondary: [
        'commercial_orientation', // Commercial orientation
        'opportunity_awareness', // Opportunity awareness
        'execution_consistency', // Execution consistency
      ],
      negative: [
        'operations_support', // If top cluster is operations_support (different path)
        'analytics_data', // If top cluster is analytics_data (different path)
        'confidence_instability', // If primary_insight is confidence_instability (not ready)
      ],
    },
    isCAPath: false,
    requiresHighFinancialSupport: false,
  },
  {
    id: 'analytics_data',
    name: 'Analytics & Data Path',
    description: 'Analytics & Data-Adjacent Roles. Insight-oriented, pattern recognition, data-driven decisions.',
    icon: '📉',
    gradient: 'from-purple-500 to-violet-500',
    slideSequence: [
      'reality_check',
      'why_fits',
      'what_learn',
      'career_progression',
      'how_better',
      'next_steps',
    ],
    scoringSignals: {
      primary: [
        'analytics_data', // Top cluster: analytics_data
        'analytical_operational_fit', // High analytical fit
        'execution_consistency', // High execution
      ],
      secondary: [
        'opportunity_awareness', // Opportunity awareness
        'confidence_stability', // Stable confidence
        'commercial_orientation', // Commercial orientation
      ],
      negative: [
        'sales_growth', // If top cluster is sales_growth (different path)
        'operations_support', // If top cluster is operations_support (different path)
        'orientation_gap', // If primary_insight is orientation_gap
      ],
    },
    isCAPath: false,
    requiresHighFinancialSupport: false,
  },
  {
    id: 'flexible_exploration',
    name: 'Flexible Exploration Path',
    description: 'Keep options open. Explore multiple paths, build awareness, avoid premature commitment.',
    icon: '🔍',
    gradient: 'from-orange-500 to-amber-500',
    slideSequence: [
      'reality_check',
      'why_fits',
      'what_learn',
      'career_progression',
      'how_better',
      'next_steps',
    ],
    scoringSignals: {
      primary: [
        'opportunity_awareness', // High opportunity awareness
        'risk_appetite', // Moderate risk appetite for exploration
        'execution_consistency', // High execution for exploration
      ],
      secondary: [
        'commercial_orientation', // Commercial orientation
        'motivation_source', // Motivation source
        'confidence_stability', // Stable confidence
      ],
      negative: [
        'healthy_early_stage', // If primary_insight is healthy_early_stage (ready to commit)
        'directional_clarity', // High clarity means should commit, not explore
        'confidence_instability', // If primary_insight is confidence_instability (not ready)
      ],
    },
    isCAPath: false,
    requiresHighFinancialSupport: false,
  },
];



