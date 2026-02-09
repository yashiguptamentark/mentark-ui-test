/**
 * B.PHARM YEAR 4 PATH DEFINITIONS
 * 
 * Defines 6 career paths with metadata, scoring signals, and slide sequences
 * These are data-driven, not full templates
 */

import { SlideType } from '../slide-templates';

export interface BPharmY4Path {
  id: string;
  name: string;
  description: string;
  icon: string;
  gradient: string;
  
  // Which slides to show for this path (6-8 slides)
  slideSequence: SlideType[];
  
  // Scoring signals (which analytics signals match this path)
  scoringSignals: {
    primary: string[];    // Must match (high weight)
    secondary: string[];  // Nice to have (medium weight)
    negative: string[];   // Red flags (reduce score)
  };
  
  // Path-specific metadata
  isMPharmPath?: boolean; // Does this path involve M.Pharm decision?
  requiresHighFinancialSupport?: boolean;
}

export const bpharmY4Paths: BPharmY4Path[] = [
  {
    id: 'structured_industry',
    name: 'Structured Industry Path',
    description: 'QA/QC, production, validation, manufacturing. Process-oriented, structured environments.',
    icon: '🏭',
    gradient: 'from-blue-500 to-cyan-500',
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
        'work_structure', // High structure need
        'financial_readiness', // High financial readiness
        'plant_fit', // High plant fit
        'process_orientation' // High process orientation
      ],
      secondary: [
        'structure_tolerance',
        'documentation_comfort',
        'team_structure_preference',
        'stability_bias'
      ],
      negative: [
        'ambiguity_tolerance', // Low ambiguity tolerance is good
        'research_drive', // High research drive is negative
        'flexibility_bias' // High flexibility bias is negative
      ]
    },
    isMPharmPath: false,
    requiresHighFinancialSupport: false
  },
  {
    id: 'scientific_depth',
    name: 'Scientific Depth Path',
    description: 'M.Pharm, PhD, research labs. Depth-oriented, academic, delayed payoff.',
    icon: '🔬',
    gradient: 'from-purple-500 to-indigo-500',
    slideSequence: [
      'reality_check',
      'why_fits',
      'what_learn',
      'mpharm_vs_job', // Critical decision slide
      'financial_reality',
      'career_progression',
      'challenges_tradeoffs',
      'how_better',
      'next_steps'
    ],
    scoringSignals: {
      primary: [
        'degree_identity', // High degree identity
        'research_drive', // High research drive
        'current_capacity', // High current capacity
        'academic_path_interest' // High academic interest
      ],
      secondary: [
        'theory_tolerance',
        'conceptual_priority',
        'long_term_pharma_alignment',
        'patience_orientation'
      ],
      negative: [
        'financial_readiness', // Low financial readiness is good (can afford delay)
        'income_urgency', // Low income urgency is good
        'financial_pressure' // Low financial pressure is good
      ]
    },
    isMPharmPath: true,
    requiresHighFinancialSupport: true
  },
  {
    id: 'clinical_interface',
    name: 'Clinical Interface Path',
    description: 'Hospital pharmacy, clinical research, CRO, patient-facing roles.',
    icon: '🏥',
    gradient: 'from-emerald-500 to-teal-500',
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
        'clinical_fit', // High clinical fit
        'skill_readiness', // High skill readiness
        'work_structure', // Moderate-high work structure
        'clinical_path_interest' // High clinical interest
      ],
      secondary: [
        'people_orientation',
        'communication_strength',
        'service_meaning',
        'patient_safety_focus'
      ],
      negative: [
        'uncertainty_tolerance', // Low uncertainty tolerance is good
        'plant_fit', // High plant fit is negative (prefers clinical)
        'research_aversion' // High research aversion is negative
      ]
    },
    isMPharmPath: false,
    requiresHighFinancialSupport: false
  },
  {
    id: 'regulatory_compliance',
    name: 'Regulatory & Compliance Path',
    description: 'Regulatory affairs, pharmacovigilance, compliance, drug inspector roles.',
    icon: '📋',
    gradient: 'from-amber-500 to-orange-500',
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
        'regulatory_path_interest', // High regulatory interest
        'structure_need', // High structure need
        'documentation_comfort', // High documentation comfort
        'compliance_orientation' // High compliance orientation
      ],
      secondary: [
        'process_orientation',
        'rule_driven',
        'long_term_planning',
        'stability_bias'
      ],
      negative: [
        'flexibility_bias', // High flexibility bias is negative
        'ambiguity_positive', // High ambiguity tolerance is negative
        'creative_energy' // High creative energy is negative
      ]
    },
    isMPharmPath: false,
    requiresHighFinancialSupport: false
  },
  {
    id: 'commercial_communication',
    name: 'Commercial & Communication Path',
    description: 'Medical sales, scientific writing, product management, pharma marketing.',
    icon: '💼',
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
        'commercial_path_interest', // High commercial interest
        'communication_strength', // High communication strength
        'people_orientation', // High people orientation
        'skill_readiness' // High skill readiness
      ],
      secondary: [
        'communication_convertibility',
        'verbal_expression_strength',
        'persuasion_comfort',
        'risk_tolerance'
      ],
      negative: [
        'sales_aversion', // High sales aversion is negative
        'communication_avoidance', // High communication avoidance is negative
        'introversion_preference' // High introversion is negative
      ]
    },
    isMPharmPath: false,
    requiresHighFinancialSupport: false
  },
  {
    id: 'transition_reinvention',
    name: 'Transition & Reinvention Path',
    description: 'MBA, data science, health informatics, pivot to non-pharma roles.',
    icon: '🔄',
    gradient: 'from-slate-500 to-gray-500',
    slideSequence: [
      'reality_check',
      'why_fits',
      'what_learn',
      'financial_reality',
      'career_progression',
      'comparison', // Compare with pharma paths
      'challenges_tradeoffs',
      'how_better',
      'next_steps'
    ],
    scoringSignals: {
      primary: [
        'degree_identity', // Moderate degree identity (not too high, not too low)
        'decision_confidence', // High decision confidence
        'execution_reliability', // High execution reliability
        'exit_intent' // High exit intent
      ],
      secondary: [
        'learning_agility',
        'flexibility_bias',
        'adjacent_transition_interest',
        'closure_rejection'
      ],
      negative: [
        'long_term_pharma_alignment', // High pharma alignment is negative
        'professional_identity_strong', // Strong pharma identity is negative
        'degree_alignment_high' // High degree alignment is negative
      ]
    },
    isMPharmPath: false,
    requiresHighFinancialSupport: false
  }
];


