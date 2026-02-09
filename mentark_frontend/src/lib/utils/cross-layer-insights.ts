/**
 * Cross-layer insights - showing diagnostic data in possibility results
 */

import type { FinalSignals } from "@/lib/types/signals";
import type { AIInsights } from "@/lib/utils/aiLanguageLayer";
import type { RankPrediction } from "@/lib/utils/rankPredictor";

export interface DiagnosticInsights {
  signals: FinalSignals | null;
  aiInsights: AIInsights | null;
  rankPrediction: RankPrediction | null;
  hasData: boolean;
}

export function getDiagnosticInsights(examType: 'neet' | 'jee'): DiagnosticInsights {
  try {
    const signalsKey = `${examType}-diagnostic-signals`;
    const aiInsightsKey = `${examType}-ai-insights`;
    const rankPredictionKey = `${examType}-rank-prediction`;
    
    const signalsStr = sessionStorage.getItem(signalsKey);
    const aiInsightsStr = sessionStorage.getItem(aiInsightsKey);
    const rankPredictionStr = sessionStorage.getItem(rankPredictionKey);
    
    let signals: FinalSignals | null = null;
    let aiInsights: AIInsights | null = null;
    let rankPrediction: RankPrediction | null = null;
    
    if (signalsStr) {
      try {
        signals = JSON.parse(signalsStr);
      } catch {
        // Invalid data, ignore
      }
    }
    
    if (aiInsightsStr) {
      try {
        aiInsights = JSON.parse(aiInsightsStr);
      } catch {
        // Invalid data, ignore
      }
    }
    
    if (rankPredictionStr) {
      try {
        rankPrediction = JSON.parse(rankPredictionStr);
      } catch {
        // Invalid data, ignore
      }
    }
    
    return {
      signals,
      aiInsights,
      rankPrediction,
      hasData: !!(signals || aiInsights || rankPrediction),
    };
  } catch {
    return {
      signals: null,
      aiInsights: null,
      rankPrediction: null,
      hasData: false,
    };
  }
}

export function getDiagnosticSummary(examType: 'neet' | 'jee'): {
  hasDiagnostic: boolean;
  topStrengths: string[];
  topChallenges: string[];
  predictedRank?: string;
} {
  const insights = getDiagnosticInsights(examType);
  
  if (!insights.hasData) {
    return {
      hasDiagnostic: false,
      topStrengths: [],
      topChallenges: [],
    };
  }
  
  const topStrengths: string[] = [];
  const topChallenges: string[] = [];
  
  // Extract strengths from signal bands
  if (insights.signals?.signalBands) {
    const bands = insights.signals.signalBands;
    const bandEntries = Object.entries(bands);
    
    // Sort by score (highest first)
    bandEntries.sort((a, b) => b[1] - a[1]);
    
    // Top 2 strengths
    topStrengths.push(
      ...bandEntries.slice(0, 2).map(([key]) => {
        const labels: Record<string, string> = {
          academic: 'Academic Strength',
          cognitive: 'Cognitive Power',
          mindset: 'Exam Mindset',
          habits: 'Study Habits',
          rank: 'Performance Potential',
        };
        return labels[key] || key;
      })
    );
    
    // Top 2 challenges (lowest scores)
    bandEntries.reverse();
    topChallenges.push(
      ...bandEntries.slice(0, 2).map(([key]) => {
        const labels: Record<string, string> = {
          academic: 'Academic Strength',
          cognitive: 'Cognitive Power',
          mindset: 'Exam Mindset',
          habits: 'Study Habits',
          rank: 'Performance Potential',
        };
        return labels[key] || key;
      })
    );
  }
  
  // Extract rank prediction
  let predictedRank: string | undefined;
  if (insights.rankPrediction?.predictedRankRange) {
    predictedRank = insights.rankPrediction.predictedRankRange;
  } else if (insights.rankPrediction?.rankRangeLow && insights.rankPrediction?.rankRangeHigh) {
    predictedRank = `${insights.rankPrediction.rankRangeLow.toLocaleString()} - ${insights.rankPrediction.rankRangeHigh.toLocaleString()}`;
  } else if (insights.rankPrediction?.rankRangeLow) {
    predictedRank = `Above ${insights.rankPrediction.rankRangeLow.toLocaleString()}`;
  }
  
  return {
    hasDiagnostic: true,
    topStrengths,
    topChallenges,
    predictedRank,
  };
}

export function getDiagnosticPossibilityConnections(
  examType: 'neet' | 'jee',
  possibilityCategory: string
): {
  connection: string;
  diagnosticInsight: string;
}[] {
  const insights = getDiagnosticInsights(examType);
  const connections: { connection: string; diagnosticInsight: string }[] = [];
  
  if (!insights.hasData || !insights.signals) {
    return connections;
  }
  
  // Add connections based on signals and possibility category
  // This is a simplified version - can be expanded based on specific mappings
  
  if (examType === 'neet') {
    if (possibilityCategory === 'clinical_medicine' && insights.signals.signalBands?.mindset > 70) {
      connections.push({
        connection: 'Strong exam mindset aligns with clinical paths',
        diagnosticInsight: 'Your diagnostic showed strong exam mindset and pressure handling, which supports clinical medicine paths.',
      });
    }
    
    if (possibilityCategory === 'allied_health_clinical' && insights.signals.signalBands?.habits > 65) {
      connections.push({
        connection: 'Study habits support allied health',
        diagnosticInsight: 'Your consistent study habits from diagnostic analysis align well with allied health career paths.',
      });
    }
  }
  
  if (examType === 'jee') {
    if (possibilityCategory === 'core_engineering_tech' && insights.signals.signalBands?.academic > 70) {
      connections.push({
        connection: 'Academic strength supports core engineering',
        diagnosticInsight: 'Your strong academic performance aligns with core engineering and technology paths.',
      });
    }
  }
  
  return connections;
}

