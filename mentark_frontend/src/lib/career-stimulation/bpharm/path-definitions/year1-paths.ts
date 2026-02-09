/**
 * B.PHARM YEAR 1 PATH DEFINITIONS
 * 
 * Defines 6 career paths with metadata, scoring signals, and slide sequences
 * Year 1 Focus: "Foundation Building & Early Awareness" - Discovery, awareness, no pressure
 * 
 * Year 1 Psychology: Students are just starting, building foundation, exploring interests
 */

import { SlideType } from '../slide-templates';

export interface BPharmY1Path {
  id: string;
  name: string;
  description: string;
  icon: string;
  gradient: string;
  
  // Which slides to show for this path (5-6 slides, Year 1 is simpler)
  slideSequence: SlideType[];
  
  // Scoring signals (which analytics signals match this path)
  scoringSignals: {
    primary: string[];    // Must match (high weight)
    secondary: string[];  // Nice to have (medium weight)
    negative: string[];   // Red flags (reduce score)
  };
  
  // Path-specific metadata
  isFoundationFocused?: boolean; // Year 1 is all about foundation
  requiresEarlyExposure?: boolean; // Does this path benefit from early exposure?
}

export const bpharmY1Paths: BPharmY1Path[] = [
  {
    id: 'pharma_industry_awareness',
    name: 'Pharma Industry & Manufacturing (Awareness)',
    description: 'Building awareness of structured industry environments and manufacturing processes.',
    icon: '🏭',
    gradient: 'from-blue-500 to-cyan-500',
    slideSequence: [
      'reality_check',
      'why_fits',
      'what_learn',
      'career_progression',
      'how_better',
      'next_steps'
    ],
    scoringSignals: {
      primary: [
        'interest_pattern', // High interest pattern (Year 1 equivalent of subject affinity)
        'lab_comfort', // High lab comfort
        'adjustment_settlement', // High adjustment (comfortable with structure)
      ],
      secondary: [
        'learning_style',
        'clarity_stage',
        'social_dynamics',
      ],
      negative: [
        'social_dynamics', // Low social dynamics (prefers structured)
        'adjustment_settlement', // Low adjustment (struggling)
      ]
    },
    isFoundationFocused: true,
    requiresEarlyExposure: true
  },
  {
    id: 'clinical_research_awareness',
    name: 'Clinical Research & Healthcare (Awareness)',
    description: 'Building awareness of research protocols and clinical contexts.',
    icon: '🔬',
    gradient: 'from-purple-500 to-indigo-500',
    slideSequence: [
      'reality_check',
      'why_fits',
      'what_learn',
      'career_progression',
      'how_better',
      'next_steps'
    ],
    scoringSignals: {
      primary: [
        'interest_pattern', // High interest pattern
        'learning_style', // High learning style
        'clarity_stage', // High clarity stage
      ],
      secondary: [
        'lab_comfort',
        'adjustment_settlement',
        'social_dynamics',
      ],
      negative: [
        'adjustment_settlement', // Low adjustment (struggling)
        'social_dynamics', // Low social dynamics (prefers research)
      ]
    },
    isFoundationFocused: true,
    requiresEarlyExposure: true
  },
  {
    id: 'regulatory_compliance_awareness',
    name: 'Quality, Regulatory & Compliance (Awareness)',
    description: 'Building awareness of guidelines, documentation, and structured systems.',
    icon: '📋',
    gradient: 'from-amber-500 to-orange-500',
    slideSequence: [
      'reality_check',
      'why_fits',
      'what_learn',
      'career_progression',
      'how_better',
      'next_steps'
    ],
    scoringSignals: {
      primary: [
        'learning_style', // High learning style (structured)
        'lab_comfort', // High lab comfort (process-oriented)
        'adjustment_settlement', // High adjustment (comfortable with structure)
      ],
      secondary: [
        'interest_pattern',
        'clarity_stage',
        'social_dynamics',
      ],
      negative: [
        'social_dynamics', // Low social dynamics (prefers documentation)
        'adjustment_settlement', // Low adjustment (struggling)
      ]
    },
    isFoundationFocused: true,
    requiresEarlyExposure: false
  },
  {
    id: 'commercial_business_awareness',
    name: 'Commercial / Business Side (Awareness)',
    description: 'Building awareness of communication, markets, and business contexts.',
    icon: '💼',
    gradient: 'from-rose-500 to-pink-500',
    slideSequence: [
      'reality_check',
      'why_fits',
      'what_learn',
      'career_progression',
      'how_better',
      'next_steps'
    ],
    scoringSignals: {
      primary: [
        'social_dynamics', // High social dynamics (communication)
        'interest_pattern', // High interest pattern
        'clarity_stage', // High clarity stage
      ],
      secondary: [
        'learning_style',
        'adjustment_settlement',
        'lab_comfort',
      ],
      negative: [
        'lab_comfort', // Low lab comfort (prefers people)
        'learning_style', // Low learning style (prefers action)
      ]
    },
    isFoundationFocused: true,
    requiresEarlyExposure: false
  },
  {
    id: 'academic_teaching_awareness',
    name: 'Academic & Teaching (Awareness)',
    description: 'Building awareness of deep concept understanding and educational contexts.',
    icon: '📚',
    gradient: 'from-indigo-500 to-purple-500',
    slideSequence: [
      'reality_check',
      'why_fits',
      'what_learn',
      'career_progression',
      'how_better',
      'next_steps'
    ],
    scoringSignals: {
      primary: [
        'learning_style', // High learning style (conceptual)
        'interest_pattern', // High interest pattern
        'social_dynamics', // High social dynamics (teaching)
      ],
      secondary: [
        'clarity_stage',
        'adjustment_settlement',
        'lab_comfort',
      ],
      negative: [
        'adjustment_settlement', // Low adjustment (struggling)
        'lab_comfort', // Low lab comfort (prefers theory)
      ]
    },
    isFoundationFocused: true,
    requiresEarlyExposure: true
  },
  {
    id: 'flexible_exploration_awareness',
    name: 'Flexible / Multi-Domain Exploration',
    description: 'Building awareness across multiple areas without locking into one path.',
    icon: '🔄',
    gradient: 'from-slate-500 to-gray-500',
    slideSequence: [
      'reality_check',
      'why_fits',
      'what_learn',
      'career_progression',
      'comparison', // Compare exploration vs specialization
      'how_better',
      'next_steps'
    ],
    scoringSignals: {
      primary: [
        'clarity_stage', // High clarity stage (exploration readiness)
        'interest_pattern', // High interest pattern (multiple interests)
        'social_dynamics', // High social dynamics (multiple outlets)
      ],
      secondary: [
        'learning_style',
        'adjustment_settlement',
        'lab_comfort',
      ],
      negative: [
        'adjustment_settlement', // Low adjustment (struggling)
        'clarity_stage', // Low clarity stage (too uncertain)
      ]
    },
    isFoundationFocused: true,
    requiresEarlyExposure: false
  }
];


