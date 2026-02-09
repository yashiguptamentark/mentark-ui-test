/**
 * BBA YEAR 1 PATH DEFINITIONS
 * 
 * Defines 6 career paths with metadata, scoring signals, and slide sequences
 * Year 1 Focus: "Exploration & Foundation" - Discovering interests, building awareness, no pressure
 * 
 * Year 1 Psychology: Students are just starting, exploring business, trying everything.
 * Low pressure, high curiosity. Focus on awareness and exploration, not decisions.
 */

import { SlideType } from '../../bpharm/slide-templates';

export interface BBAY1Path {
  id: string;
  name: string;
  description: string;
  icon: string;
  gradient: string;
  
  // Which slides to show for this path (5-6 slides, Year 1 is lighter)
  slideSequence: SlideType[];
  
  // Scoring signals (which analytics signals match this path)
  scoringSignals: {
    primary: string[];    // Must match (high weight)
    secondary: string[];  // Nice to have (medium weight)
    negative: string[];   // Red flags (reduce score)
  };
  
  // Path-specific metadata
  isExplorationPath?: boolean; // Is this path for exploration?
  requiresHighClarity?: boolean; // Does this path require high directional clarity?
}

export const bbaY1Paths: BBAY1Path[] = [
  {
    id: 'corporate_exploration',
    name: 'Corporate Exploration Path',
    description: 'Explore structured corporate environments through internships and projects. Learn processes, hierarchy, and corporate culture. No commitment needed.',
    icon: '🏢',
    gradient: 'from-blue-500 to-indigo-500',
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
        'corporate_management', // High corporate path signal
        'routine_formation', // High routine formation
        'consistency_seed', // High consistency
      ],
      secondary: [
        'confidence_formation', // High confidence
        'learning_engagement', // High learning engagement
        'adjustment_rhythm', // Settling in
      ],
      negative: [
        'startup_early_stage', // High startup interest (different path)
        'risk_appetite', // Very high risk appetite (might prefer startup)
        'exploration_readiness', // Very high exploration (might prefer flexible)
      ]
    },
    isExplorationPath: true,
    requiresHighClarity: false
  },
  {
    id: 'marketing_exploration',
    name: 'Marketing Exploration Path',
    description: 'Explore marketing, branding, and creative work through projects and internships. Learn campaigns, consumer behavior, and digital marketing. Build awareness.',
    icon: '📱',
    gradient: 'from-pink-500 to-purple-500',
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
        'marketing_brand_roles', // High marketing path signal
        'curiosity_openness', // High curiosity
        'exploration_readiness', // High exploration readiness
      ],
      secondary: [
        'opportunity_awareness', // High opportunity awareness
        'learning_engagement', // High learning engagement
        'interest_diversity', // High interest diversity
      ],
      negative: [
        'operations_program_mgmt', // High operations interest (different path)
        'analytical_operational_fit', // Very high analytical fit (might prefer finance)
        'routine_formation', // Very high routine need (might prefer corporate)
      ]
    },
    isExplorationPath: true,
    requiresHighClarity: false
  },
  {
    id: 'finance_exploration',
    name: 'Finance Exploration Path',
    description: 'Explore finance, accounting, and analytical work through courses and projects. Learn Excel, financial concepts, and data analysis. Build analytical skills.',
    icon: '📊',
    gradient: 'from-green-500 to-emerald-500',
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
        'consulting_advisory', // High consulting path signal (analytical)
        'reflection_habit', // High reflection habit
        'analytical_operational_fit', // High analytical fit
      ],
      secondary: [
        'learning_engagement', // High learning engagement
        'routine_formation', // High routine formation
        'confidence_formation', // High confidence
      ],
      negative: [
        'marketing_brand_roles', // High marketing interest (different path)
        'startup_early_stage', // High startup interest (different path)
        'risk_appetite', // Very high risk appetite (might prefer startup)
      ]
    },
    isExplorationPath: true,
    requiresHighClarity: false
  },
  {
    id: 'entrepreneurship_exploration',
    name: 'Entrepreneurship Exploration Path',
    description: 'Explore business creation and startup culture through small projects and exposure. Learn about ideation, validation, and execution. Build entrepreneurial mindset.',
    icon: '🚀',
    gradient: 'from-orange-500 to-red-500',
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
        'startup_early_stage', // High startup path signal
        'autonomy_comfort', // High autonomy comfort
        'exploration_readiness', // High exploration readiness
      ],
      secondary: [
        'risk_appetite', // High risk appetite
        'curiosity_openness', // High curiosity
        'confidence_formation', // High confidence
      ],
      negative: [
        'safe_corporate', // High safe corporate preference (different path)
        'routine_formation', // Very high routine need (might prefer corporate)
        'constraint_sensitivity', // High constraint sensitivity (needs stability)
      ]
    },
    isExplorationPath: true,
    requiresHighClarity: false
  },
  {
    id: 'operations_exploration',
    name: 'Operations Exploration Path',
    description: 'Explore operations, supply chain, and process management through projects and internships. Learn about efficiency, optimization, and systems thinking.',
    icon: '⚙️',
    gradient: 'from-cyan-500 to-blue-500',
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
        'operations_program_mgmt', // High operations path signal
        'routine_formation', // High routine formation
        'consistency_seed', // High consistency
      ],
      secondary: [
        'learning_engagement', // High learning engagement
        'reflection_habit', // High reflection habit
        'execution_consistency', // High execution consistency
      ],
      negative: [
        'marketing_brand_roles', // High marketing interest (different path)
        'startup_early_stage', // High startup interest (different path)
        'risk_appetite', // Very high risk appetite (might prefer startup)
      ]
    },
    isExplorationPath: true,
    requiresHighClarity: false
  },
  {
    id: 'flexible_exploration',
    name: 'Flexible Exploration Path',
    description: 'Keep options open and explore multiple areas. Try different projects, internships, and courses. Build diverse skills and maintain flexibility. No rush to decide.',
    icon: '🌱',
    gradient: 'from-emerald-500 to-teal-500',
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
        'exploration_readiness', // High exploration readiness
        'curiosity_openness', // High curiosity
        'interest_diversity', // High interest diversity
      ],
      secondary: [
        'learning_orientation', // Active learning orientation
        'opportunity_awareness', // High opportunity awareness
        'adjustment_rhythm', // Still adjusting or exploring
      ],
      negative: [
        'directional_clarity', // Very high directional clarity (already knows direction)
        'corporate_management', // Very high corporate fit (already clear)
        'consulting_advisory', // Very high consulting fit (already clear)
      ]
    },
    isExplorationPath: true,
    requiresHighClarity: false
  }
];


