/**
 * HISTORICAL TRACKING
 * 
 * Tracks diagnostic history for trend analysis.
 * Updated to work with new signal-based architecture.
 */

import { FinalSignals } from '../types/signals';
import { AIInsights } from './aiLanguageLayer';
import { RankPrediction } from './rankPredictor';
import { logger } from './logger';

export interface HistoricalDiagnosticResult {
  id: string;
  timestamp: Date;
  signals: FinalSignals;
  rankPrediction: RankPrediction;
  aiInsights?: AIInsights;
  responses: Record<string, string>;
}

export interface TrendAnalysis {
  scoreProgression: {
    firstScore: number;
    latestScore: number;
    improvement: number;
    improvementRate: number;
    trend: 'improving' | 'stable' | 'declining' | 'fluctuating';
  };
  signalImprovements: {
    academic: { first: number; latest: number; improvement: number };
    cognitive: { first: number; latest: number; improvement: number };
    mindset: { first: number; latest: number; improvement: number };
    habits: { first: number; latest: number; improvement: number };
    rank: { first: number; latest: number; improvement: number };
  };
  conflictEvolution: {
    resolvedConflicts: string[];
    newConflicts: string[];
    persistentConflicts: string[];
  };
  timeline: {
    daysBetween: number;
    testsCompleted: number;
    averageImprovementPerTest: number;
  };
  insights: string[];
  subjectImprovements?: Record<string, { first: number; latest: number; improvement: number }>;
  weaknessEvolution?: {
    fixedWeaknesses: string[];
    persistentWeaknesses: string[];
    newWeaknesses: string[];
  };
}

const STORAGE_KEY = 'mentark-diagnostic-history';

export const saveDiagnosticResult = (
  signals: FinalSignals,
  rankPrediction: RankPrediction,
  responses: Record<string, string>,
  aiInsights?: AIInsights
): void => {
  try {
    const history = getDiagnosticHistory();
    const newEntry: HistoricalDiagnosticResult = {
      id: `diagnostic-${Date.now()}`,
      timestamp: new Date(),
      signals,
      rankPrediction,
      aiInsights,
      responses
    };
    
    history.push(newEntry);
    
    // Keep only last 10 diagnostics
    const recentHistory = history.slice(-10);
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(recentHistory));
  } catch (error) {
    logger.error('Failed to save diagnostic result', error);
  }
};

export const getDiagnosticHistory = (): HistoricalDiagnosticResult[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    
    const history = JSON.parse(stored) as Array<Omit<HistoricalDiagnosticResult, 'timestamp'> & { timestamp: string }>;
    // Convert timestamp strings back to Date objects
    return history.map((entry) => ({
      ...entry,
      timestamp: new Date(entry.timestamp)
    }));
  } catch (error) {
    logger.error('Failed to load diagnostic history', error);
    return [];
  }
};

export const analyzeTrends = (): TrendAnalysis | null => {
  try {
    const history = getDiagnosticHistory();
    
    if (history.length < 2) {
      return null; // Need at least 2 diagnostics to analyze trends
    }
    
    const first = history[0];
    const latest = history[history.length - 1];
    
    if (!first?.signals || !latest?.signals) {
      logger.warn('Missing signals data in history');
      return null;
    }
    
    // Calculate average signal score for progression
    const firstAvg = (
      first.signals.signalBands.academic +
      first.signals.signalBands.cognitive +
      first.signals.signalBands.mindset +
      first.signals.signalBands.habits +
      first.signals.signalBands.rank
    ) / 5;
    
    const latestAvg = (
      latest.signals.signalBands.academic +
      latest.signals.signalBands.cognitive +
      latest.signals.signalBands.mindset +
      latest.signals.signalBands.habits +
      latest.signals.signalBands.rank
    ) / 5;
    
    const improvement = latestAvg - firstAvg;
    const improvementRate = firstAvg > 0 ? (improvement / firstAvg) * 100 : 0;
    
    // Determine trend
    let trend: 'improving' | 'stable' | 'declining' | 'fluctuating' = 'stable';
    if (history.length >= 3) {
      const averages = history.map(h => {
        const s = h.signals.signalBands;
        return (s.academic + s.cognitive + s.mindset + s.habits + s.rank) / 5;
      });
      
      const isIncreasing = averages.every((avg, i) => i === 0 || avg >= averages[i - 1]);
      const isDecreasing = averages.every((avg, i) => i === 0 || avg <= averages[i - 1]);
      
      if (isIncreasing && improvement > 5) trend = 'improving';
      else if (isDecreasing && improvement < -5) trend = 'declining';
      else if (Math.abs(improvement) < 5) trend = 'stable';
      else trend = 'fluctuating';
    } else {
      trend = improvement > 5 ? 'improving' : improvement < -5 ? 'declining' : 'stable';
    }
    
    // Signal improvements
    const signalImprovements = {
      academic: {
        first: first.signals.signalBands.academic,
        latest: latest.signals.signalBands.academic,
        improvement: latest.signals.signalBands.academic - first.signals.signalBands.academic
      },
      cognitive: {
        first: first.signals.signalBands.cognitive,
        latest: latest.signals.signalBands.cognitive,
        improvement: latest.signals.signalBands.cognitive - first.signals.signalBands.cognitive
      },
      mindset: {
        first: first.signals.signalBands.mindset,
        latest: latest.signals.signalBands.mindset,
        improvement: latest.signals.signalBands.mindset - first.signals.signalBands.mindset
      },
      habits: {
        first: first.signals.signalBands.habits,
        latest: latest.signals.signalBands.habits,
        improvement: latest.signals.signalBands.habits - first.signals.signalBands.habits
      },
      rank: {
        first: first.signals.signalBands.rank,
        latest: latest.signals.signalBands.rank,
        improvement: latest.signals.signalBands.rank - first.signals.signalBands.rank
      }
    };
    
    // Conflict evolution
    const firstConflicts = first.signals.conflictFlags.conflicts.map(c => c.type);
    const latestConflicts = latest.signals.conflictFlags.conflicts.map(c => c.type);
    
    const resolvedConflicts = firstConflicts.filter(c => !latestConflicts.includes(c));
    const newConflicts = latestConflicts.filter(c => !firstConflicts.includes(c));
    const persistentConflicts = firstConflicts.filter(c => latestConflicts.includes(c));
    
    // Timeline
    const firstTimestamp = first.timestamp instanceof Date ? first.timestamp : new Date(first.timestamp);
    const latestTimestamp = latest.timestamp instanceof Date ? latest.timestamp : new Date(latest.timestamp);
    
    const daysBetween = Math.floor(
      (latestTimestamp.getTime() - firstTimestamp.getTime()) / (1000 * 60 * 60 * 24)
    );
    const testsCompleted = history.length;
    const averageImprovementPerTest = testsCompleted > 0 ? improvement / testsCompleted : 0;
  
    // Generate insights
    const insights: string[] = [];
  
    if (trend === 'improving') {
      insights.push(`Great progress! Your overall score improved by ${improvement.toFixed(1)} points.`);
    } else if (trend === 'declining') {
      insights.push(`Your score has decreased. Let's identify what changed and get back on track.`);
    }
  
    const bestSignal = Object.entries(signalImprovements)
      .sort((a, b) => b[1].improvement - a[1].improvement)[0];
  
    if (bestSignal[1].improvement > 5) {
      insights.push(`${bestSignal[0].charAt(0).toUpperCase() + bestSignal[0].slice(1)} improved by ${bestSignal[1].improvement.toFixed(1)} points - keep it up!`);
    }
  
    if (resolvedConflicts.length > 0) {
      insights.push(`You've resolved ${resolvedConflicts.length} conflicts - excellent work!`);
    }
  
    if (persistentConflicts.length > 0) {
      insights.push(`${persistentConflicts.length} conflicts still need attention - focus on these next.`);
    }
  
    return {
      scoreProgression: {
        firstScore: firstAvg,
        latestScore: latestAvg,
        improvement,
        improvementRate,
        trend
      },
      signalImprovements,
      conflictEvolution: {
        resolvedConflicts,
        newConflicts,
        persistentConflicts
      },
      timeline: {
        daysBetween,
        testsCompleted,
        averageImprovementPerTest
      },
      insights
    };
  } catch (error) {
    console.error('Error analyzing trends:', error);
    return null;
  }
};

export const getLatestDiagnostic = (): HistoricalDiagnosticResult | null => {
  const history = getDiagnosticHistory();
  return history.length > 0 ? history[history.length - 1] : null;
};

export const clearDiagnosticHistory = (): void => {
  localStorage.removeItem(STORAGE_KEY);
};
