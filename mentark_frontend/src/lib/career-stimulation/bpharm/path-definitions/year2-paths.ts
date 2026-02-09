/**
 * B.PHARM YEAR 2 PATH DEFINITIONS
 * 
 * Defines 6 career paths with metadata, scoring signals, and slide sequences
 * Year 2 Focus: "Capability Testing & Exposure" - Signal detection, exploration, non-urgent awareness
 * 
 * Year 2 Psychology: Students are exploring and discovering, not making final decisions
 */

import { SlideType } from '../slide-templates';

export interface BPharmY2Path {
  id: string;
  name: string;
  description: string;
  icon: string;
  gradient: string;
  
  // Which slides to show for this path (6-8 slides, Year 2 focused on exploration)
  slideSequence: SlideType[];
  
  // Scoring signals (which analytics signals match this path)
  scoringSignals: {
    primary: string[];    // Must match (high weight)
    secondary: string[];  // Nice to have (medium weight)
    negative: string[];   // Red flags (reduce score)
  };
  
  // Path-specific metadata
  isExplorationFocused?: boolean; // Year 2 is all about exploration
  requiresProjectWork?: boolean; // Does this path benefit from project work?
}

export const bpharmY2Paths: BPharmY2Path[] = [
  {
    id: 'pharma_industry_exploration',
    name: 'Pharma Industry & Manufacturing (Exploration)',
    description: 'Exploring structured industry environments and manufacturing processes.',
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
        'subject_affinity', // High subject affinity
        'lab_practical_comfort', // High lab comfort
        'career_awareness', // High career awareness (manufacturing interest)
      ],
      secondary: [
        'thinking_learning_style',
        'exploration_readiness',
        'skill_curiosity',
      ],
      negative: [
        'interests_expression', // Low expression (prefers structured)
        'financial_psychology', // High financial urgency (exploration not urgent)
      ]
    },
    isExplorationFocused: true,
    requiresProjectWork: true
  },
  {
    id: 'clinical_research_exploration',
    name: 'Clinical Research & CRO Ecosystem',
    description: 'Exploring research protocols and clinical decision-making processes.',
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
        'subject_affinity', // High subject affinity
        'thinking_learning_style', // High thinking style
        'career_awareness', // High career awareness (clinical interest)
      ],
      secondary: [
        'lab_practical_comfort',
        'skill_curiosity',
        'exploration_readiness',
      ],
      negative: [
        'financial_psychology', // High financial urgency
        'interests_expression', // Low expression (prefers research)
      ]
    },
    isExplorationFocused: true,
    requiresProjectWork: true
  },
  {
    id: 'regulatory_compliance_exploration',
    name: 'Quality, Regulatory & Compliance',
    description: 'Exploring guidelines, formats, and structured documentation systems.',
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
        'thinking_learning_style', // High thinking style (structured)
        'skill_curiosity', // High skill curiosity (regulatory writing)
        'career_awareness', // High career awareness (regulatory interest)
      ],
      secondary: [
        'subject_affinity',
        'lab_practical_comfort',
        'exploration_readiness',
      ],
      negative: [
        'interests_expression', // Low expression (prefers documentation)
        'financial_psychology', // High financial urgency
      ]
    },
    isExplorationFocused: true,
    requiresProjectWork: false
  },
  {
    id: 'commercial_business_exploration',
    name: 'Commercial / Business Side of Pharma',
    description: 'Exploring communication, markets, and business contexts in pharma.',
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
        'interests_expression', // High expression (communication)
        'skill_curiosity', // High skill curiosity (communication, business)
        'career_awareness', // High career awareness (commercial interest)
      ],
      secondary: [
        'subject_affinity',
        'thinking_learning_style',
        'exploration_readiness',
      ],
      negative: [
        'lab_practical_comfort', // Low lab comfort (prefers people)
        'thinking_learning_style', // Low thinking style (prefers action)
      ]
    },
    isExplorationFocused: true,
    requiresProjectWork: false
  },
  {
    id: 'academic_teaching_exploration',
    name: 'Academic & Teaching Foundation',
    description: 'Exploring deep concept understanding and educational contexts.',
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
        'thinking_learning_style', // High thinking style (conceptual)
        'subject_affinity', // High subject affinity
        'interests_expression', // High expression (teaching)
      ],
      secondary: [
        'career_awareness',
        'skill_curiosity',
        'exploration_readiness',
      ],
      negative: [
        'financial_psychology', // High financial urgency
        'lab_practical_comfort', // Low lab comfort (prefers theory)
      ]
    },
    isExplorationFocused: true,
    requiresProjectWork: true
  },
  {
    id: 'flexible_hybrid_exploration',
    name: 'Flexible / Hybrid Exploration',
    description: 'Exploring across multiple skills, roles, and interests without locking into one identity.',
    icon: '🔄',
    gradient: 'from-slate-500 to-gray-500',
    slideSequence: [
      'reality_check',
      'why_fits',
      'what_learn',
      'career_progression',
      'comparison', // Compare exploration vs commitment
      'how_better',
      'next_steps'
    ],
    scoringSignals: {
      primary: [
        'exploration_readiness', // High exploration readiness
        'skill_curiosity', // High skill curiosity (multiple skills)
        'interests_expression', // High expression (multiple outlets)
      ],
      secondary: [
        'career_awareness',
        'thinking_learning_style',
        'subject_affinity',
      ],
      negative: [
        'financial_psychology', // High financial urgency (needs direction)
        'career_awareness', // Low career awareness (too uncertain)
      ]
    },
    isExplorationFocused: true,
    requiresProjectWork: false
  }
];


