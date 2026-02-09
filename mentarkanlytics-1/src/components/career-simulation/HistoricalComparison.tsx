/**
 * HISTORICAL COMPARISON
 * 
 * Shows comparison between current and previous attempt.
 * Uses neutral language: "Change over time" not "improvement" or "decline".
 */

"use client";

import { useEffect, useState } from "react";
import { TrendingUp, TrendingDown, Minus, Clock } from "lucide-react";

interface HistoricalComparisonProps {
  userId: string;
  currentPsychological: Array<{ index_name: string; value: number }>;
  currentAcademic: Array<{ index_name: string; value: number }>;
}

interface HistoricalEntry {
  id: string;
  attempt_id: string;
  created_at: string;
  psychological_indices_snapshot: Array<{ index_name: string; score: number }>;
  academic_indices_snapshot: Array<{ index_name: string; score: number }>;
}

export function HistoricalComparison({
  userId,
  currentPsychological,
  currentAcademic,
}: HistoricalComparisonProps) {
  const [previousAttempt, setPreviousAttempt] = useState<HistoricalEntry | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await fetch(`/api/career-stimulation/history?user_id=${userId}&limit=2`);
        if (response.ok) {
          const data = await response.json();
          if (data.success && data.history && data.history.length > 1) {
            // Get the second most recent (previous) attempt
            setPreviousAttempt(data.history[1]);
          }
        }
      } catch (error) {
        console.warn('[HistoricalComparison] Failed to fetch history:', error);
      } finally {
        setLoading(false);
      }
    };

    if (userId) {
      fetchHistory();
    } else {
      setLoading(false);
    }
  }, [userId]);

  if (loading) {
    return null;
  }

  if (!previousAttempt) {
    return null; // No previous attempt to compare
  }

  // Calculate deltas for psychological indices
  const psychologicalDeltas = currentPsychological.map(current => {
    const previous = previousAttempt.psychological_indices_snapshot.find(
      p => p.index_name === current.index_name
    );
    if (!previous) return null;
    
    const delta = current.value - previous.score;
    return {
      index_name: current.index_name,
      current: current.value,
      previous: previous.score,
      delta,
    };
  }).filter((d): d is NonNullable<typeof d> => d !== null);

  // Calculate deltas for academic indices
  const academicDeltas = currentAcademic.map(current => {
    const previous = previousAttempt.academic_indices_snapshot.find(
      p => p.index_name === current.index_name
    );
    if (!previous) return null;
    
    const delta = current.value - previous.score;
    return {
      index_name: current.index_name,
      current: current.value,
      previous: previous.score,
      delta,
    };
  }).filter((d): d is NonNullable<typeof d> => d !== null);

  const formatIndexName = (name: string): string => {
    return name
      .replace('academic_', '')
      .replace('_index', '')
      .replace(/_/g, ' ')
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  const getDeltaIcon = (delta: number) => {
    if (Math.abs(delta) < 0.01) return <Minus className="h-4 w-4 text-slate-400" />;
    if (delta > 0) return <TrendingUp className="h-4 w-4 text-green-500" />;
    return <TrendingDown className="h-4 w-4 text-blue-500" />;
  };

  const formatDelta = (delta: number): string => {
    const percentage = Math.round(delta * 100);
    return percentage >= 0 ? `+${percentage}` : `${percentage}`;
  };

  return (
    <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-200">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 text-white">
          <Clock className="h-6 w-6" />
        </div>
        <div>
          <h3 className="text-2xl font-bold">Change Over Time</h3>
          <p className="text-slate-600">
            Comparison with previous attempt ({new Date(previousAttempt.created_at).toLocaleDateString()})
          </p>
        </div>
      </div>

      {/* Psychological Indices Comparison */}
      {psychologicalDeltas.length > 0 && (
        <div className="mb-6">
          <h4 className="font-semibold text-lg mb-4">Psychological Capability Indicators</h4>
          <div className="space-y-3">
            {psychologicalDeltas.map((delta) => (
              <div
                key={delta.index_name}
                className="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-slate-200"
              >
                <div className="flex-1">
                  <div className="font-medium text-slate-900">{delta.index_name}</div>
                  <div className="text-sm text-slate-600">
                    {Math.round(delta.previous * 100)} → {Math.round(delta.current * 100)}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {getDeltaIcon(delta.delta)}
                  <span className="text-sm font-medium text-slate-700">
                    {formatDelta(delta.delta)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Academic Indices Comparison */}
      {academicDeltas.length > 0 && (
        <div>
          <h4 className="font-semibold text-lg mb-4">Academic Readiness Indicators</h4>
          <div className="space-y-3">
            {academicDeltas.map((delta) => (
              <div
                key={delta.index_name}
                className="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-slate-200"
              >
                <div className="flex-1">
                  <div className="font-medium text-slate-900">{formatIndexName(delta.index_name)}</div>
                  <div className="text-sm text-slate-600">
                    {Math.round(delta.previous * 100)} → {Math.round(delta.current * 100)}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {getDeltaIcon(delta.delta)}
                  <span className="text-sm font-medium text-slate-700">
                    {formatDelta(delta.delta)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <p className="text-xs text-slate-500 mt-4 text-center">
        Changes reflect shifts in capability indicators over time, not improvements or declines
      </p>
    </div>
  );
}

