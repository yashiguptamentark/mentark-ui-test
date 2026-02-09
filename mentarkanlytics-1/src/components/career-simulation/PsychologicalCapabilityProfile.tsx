/**
 * PSYCHOLOGICAL CAPABILITY PROFILE
 * 
 * Displays psychological indices grouped logically.
 * Neutral language only.
 */

"use client";

import { Brain } from "lucide-react";
import { IndexData } from "./IndicesRadarChart";

interface PsychologicalCapabilityProfileProps {
  psychologicalIndices: IndexData[];
}

// Group indices by category
const INDEX_GROUPS = {
  'Cognitive & Learning': [
    'Cognitive Structuring Index',
    'Exploratory Thinking Index',
    'Learning Adaptability Index',
  ],
  'Focus & Attention': [
    'Focus Sustainability Index',
  ],
  'Stress & Resilience': [
    'Stress Resilience Index',
    'Emotional Recovery Index',
  ],
  'Motivation & Decision': [
    'Motivation Consistency Index',
    'Decision Confidence Index',
  ],
  'Self-Awareness & Communication': [
    'Self-Awareness Index',
    'Communication Expression Index',
  ],
};

export function PsychologicalCapabilityProfile({ 
  psychologicalIndices 
}: PsychologicalCapabilityProfileProps) {
  if (!psychologicalIndices || psychologicalIndices.length === 0) {
    return null;
  }

  // Create a map for quick lookup
  const indexMap = new Map(
    psychologicalIndices.map(idx => [idx.index_name, idx.value])
  );

  // Group indices
  const groupedIndices = Object.entries(INDEX_GROUPS).map(([groupName, indexNames]) => ({
    groupName,
    indices: indexNames
      .map(name => {
        const value = indexMap.get(name);
        return value !== undefined ? { name, value } : null;
      })
      .filter((idx): idx is { name: string; value: number } => idx !== null),
  })).filter(group => group.indices.length > 0);

  return (
    <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-200">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white">
          <Brain className="h-6 w-6" />
        </div>
        <div>
          <h3 className="text-2xl font-bold">Psychological Capability Profile</h3>
          <p className="text-slate-600">Cognitive and behavioral capability indicators</p>
        </div>
      </div>

      <div className="space-y-6">
        {groupedIndices.map((group) => (
          <div key={group.groupName} className="border-b border-slate-200 last:border-b-0 pb-6 last:pb-0">
            <h4 className="font-semibold text-lg text-slate-900 mb-4">{group.groupName}</h4>
            <div className="grid md:grid-cols-2 gap-4">
              {group.indices.map((index) => {
                const percentage = Math.round(index.value * 100);

                return (
                  <div 
                    key={index.name}
                    className="p-4 rounded-xl bg-slate-50 border border-slate-200"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h5 className="font-medium text-slate-900">{index.name}</h5>
                      <div className="text-xl font-bold text-purple-600">
                        {percentage}
                      </div>
                    </div>
                    
                    {/* Progress bar */}
                    <div className="mt-2 h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

