/**
 * SIGNAL TYPES
 * 
 * Core types for the signal-based architecture.
 * Signals are the ONLY thing AI receives - never raw answers.
 */

export interface SignalBands {
  academic: number;      // 0-100
  cognitive: number;      // 0-100
  mindset: number;       // 0-100
  habits: number;        // 0-100
  rank: number;          // 0-100
}

export interface ConflictFlag {
  type: string;
  description: string;
  severity: 'low' | 'medium' | 'high';
  affectedModules: string[];
  resolution?: string;
}

export interface ConflictFlags {
  hasConflicts: boolean;
  conflicts: ConflictFlag[];
}

export interface TagExtraction {
  tag: string;
  count: number;
  sourceQuestionIds: string[];
}

export interface UserContext {
  examType: 'jee' | 'neet';
  timestamp: string;
}

export interface FinalSignals {
  signalBands: SignalBands;
  conflictFlags: ConflictFlags;
  tagExtractions: TagExtraction[];
  userContext: UserContext;
  calculationDetails: {
    version: string;
    tagWeightsUsed: Record<string, number>;
    formula: string;
    normalization: string;
  };
}

