/**
 * B.PHARM YEAR 3 PATH DEFINITIONS
 * 
 * Defines 6 career paths with metadata, scoring signals, and slide sequences
 * Year 3 Focus: "Direction & Differentiation" - Decision confidence + dignity + economic realism
 * 
 * Year 3 Psychology: Students are making decisions about internships, M.Pharm, and career direction
 */

import { SlideType } from '../slide-templates';

export interface BPharmY3Path {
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
  isInternshipFocused?: boolean; // Does this path focus on internships?
}

export const bpharmY3Paths: BPharmY3Path[] = [
  {
    id: 'structured_industry',
    name: 'Structured Industry Path',
    description: 'Focus shifts to understanding systems and processes. Consistency and compliance build credibility over time.',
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
        'structure_need', // High structure need
        'financial_readiness', // High financial readiness
        'industry_alignment', // High industry alignment
        'compliance_orientation' // High compliance orientation
      ],
      secondary: [
        'routine_stability',
        'production_path',
        'quality_path',
        'process_orientation'
      ],
      negative: [
        'research_drive', // High research drive is negative
        'flexibility_bias', // High flexibility bias is negative
        'teaching_orientation' // High teaching orientation is negative
      ]
    },
    isMPharmPath: false,
    requiresHighFinancialSupport: false,
    isInternshipFocused: true
  },
  {
    id: 'scientific_depth',
    name: 'Scientific Depth Path',
    description: 'Learning feels slow but meaningful. Expertise becomes your identity. Credibility outweighs visibility.',
    icon: '🔬',
    gradient: 'from-purple-500 to-indigo-500',
    slideSequence: [
      'reality_check',
      'why_fits',
      'what_learn',
      'mpharm_vs_job', // Critical decision slide for Year 3
      'financial_reality',
      'career_progression',
      'challenges_tradeoffs',
      'how_better',
      'next_steps'
    ],
    scoringSignals: {
      primary: [
        'core_interests', // High core interests
        'research_drive', // High research drive
        'thinking_style', // High thinking style (conceptual)
        'mpharm_interest' // High M.Pharm interest
      ],
      secondary: [
        'theoretical_learning',
        'conceptual_priority',
        'analytical_depth',
        'patience_orientation'
      ],
      negative: [
        'financial_readiness', // Low financial readiness is good (can afford delay)
        'early_income_priority', // Low early income priority is good
        'pressure_load' // High pressure load is negative
      ]
    },
    isMPharmPath: true,
    requiresHighFinancialSupport: true,
    isInternshipFocused: false
  },
  {
    id: 'clinical_interface',
    name: 'Clinical Interface Path',
    description: 'Learn to communicate science to practitioners. Responsibility grows through trust. Operate between medicine and systems.',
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
        'clinical_alignment', // High clinical alignment
        'clinical_orientation', // High clinical orientation
        'skill_orientation', // High skill orientation
        'cro_path' // High CRO path interest
      ],
      secondary: [
        'medical_communication_fit',
        'communication_skill',
        'people_orientation',
        'service_meaning'
      ],
      negative: [
        'plant_fit', // High plant fit is negative (prefers clinical)
        'research_aversion', // High research aversion is negative
        'sales_aversion' // High sales aversion is negative
      ]
    },
    isMPharmPath: false,
    requiresHighFinancialSupport: false,
    isInternshipFocused: true
  },
  {
    id: 'regulatory_documentation',
    name: 'Regulatory & Documentation Path',
    description: 'Work revolves around guidelines, submissions, and accuracy. Trust and responsibility increase as errors reduce.',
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
        'regulatory_alignment', // High regulatory alignment
        'structure_need', // High structure need
        'documentation_exposure', // High documentation exposure
        'regulatory_path' // High regulatory path interest
      ],
      secondary: [
        'compliance_orientation',
        'process_orientation',
        'rule_driven',
        'long_term_planning'
      ],
      negative: [
        'flexibility_bias', // High flexibility bias is negative
        'creative_energy', // High creative energy is negative
        'ambiguity_tolerance' // High ambiguity tolerance is negative
      ]
    },
    isMPharmPath: false,
    requiresHighFinancialSupport: false,
    isInternshipFocused: true
  },
  {
    id: 'commercial_transition',
    name: 'Commercial Transition Path',
    description: 'Transition from technical grounding to people, markets, and persuasion. Growth can accelerate, but pressure increases.',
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
        'commercial_alignment', // High commercial alignment
        'communication_skill', // High communication skill
        'skill_orientation', // High skill orientation
        'sales_path' // High sales path interest
      ],
      secondary: [
        'transferable_communication',
        'people_orientation',
        'risk_tolerance',
        'persuasion_comfort'
      ],
      negative: [
        'sales_aversion', // High sales aversion is negative
        'communication_avoidance', // High communication avoidance is negative
        'introversion_preference' // High introversion is negative
      ]
    },
    isMPharmPath: false,
    requiresHighFinancialSupport: false,
    isInternshipFocused: true
  },
  {
    id: 'flexible_reset',
    name: 'Flexible Reset Path',
    description: 'Pause rigid expectations and explore combinations of skills and exposure. Value emerges from adaptability and perspective.',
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
        'decision_confidence', // High decision confidence
        'execution_reliability', // High execution reliability
        'management_transition', // High management transition interest
        'exit_intent' // High exit intent
      ],
      secondary: [
        'learning_agility',
        'flexibility_bias',
        'adjacent_transition',
        'commercial_pivot'
      ],
      negative: [
        'long_term_pharma_commitment', // High pharma commitment is negative
        'professional_identity_strong', // Strong pharma identity is negative
        'degree_confidence' // High degree confidence is negative
      ]
    },
    isMPharmPath: false,
    requiresHighFinancialSupport: false,
    isInternshipFocused: false
  }
];


