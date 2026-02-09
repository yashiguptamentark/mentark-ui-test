/**
 * Shared Types for B.Sc Career Stimulation
 */

export type BScDegree = 'computer_science' | 'biotechnology' | 'mathematics' | 'physics';

export interface BScPath {
  id: string;
  name: string;
  description: string;
  icon: string;
  gradient: string;
  
  // Which slides to show for this path
  slideSequence: string[];
  
  // Scoring signals (which analytics signals match this path)
  scoringSignals: {
    primary: string[];    // Must match (high weight)
    secondary: string[];  // Nice to have (medium weight)
    negative: string[];   // Red flags (reduce score)
  };
}

export type { SlideType } from './slide-templates';

