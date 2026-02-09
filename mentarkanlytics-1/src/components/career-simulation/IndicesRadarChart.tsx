/**
 * INDICES RADAR CHART
 * 
 * Displays 15 indices (10 psychological + 5 academic) in a radar chart.
 * Uses neutral language - no "score" or "rank" terminology.
 */

"use client";

import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { TrendingUp } from "lucide-react";

export interface IndexData {
  index_name: string;
  value: number; // 0.0 - 1.0, will be converted to 0-100 for display
}

interface IndicesRadarChartProps {
  psychologicalIndices: IndexData[];
  academicIndices: IndexData[];
}

export function IndicesRadarChart({ 
  psychologicalIndices, 
  academicIndices 
}: IndicesRadarChartProps) {
  // Combine and format data for radar chart
  // Convert 0.0-1.0 to 0-100 for better visualization
  const radarData = [
    ...psychologicalIndices.map(idx => ({
      index: idx.index_name,
      value: Math.round(idx.value * 100),
    })),
    ...academicIndices.map(idx => ({
      index: idx.index_name.replace('academic_', '').replace('_index', '').replace(/_/g, ' '),
      value: Math.round(idx.value * 100),
    })),
  ];

  // Validate data
  if (radarData.length === 0) {
    return (
      <div className="bg-white p-6 rounded-3xl shadow-lg border border-slate-200">
        <div className="text-center text-slate-500 py-8">
          No indices data available
        </div>
      </div>
    );
  }

  // Custom tooltip with neutral language
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 rounded-lg shadow-lg border border-slate-200">
          <p className="font-semibold text-slate-900">{payload[0].payload.index}</p>
          <p className="text-sm text-slate-600">
            Relative capability indicator: {payload[0].value}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white p-6 rounded-3xl shadow-lg border border-slate-200">
      <div className="mb-4 flex items-center gap-2">
        <div className="p-2 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-400 text-white">
          <TrendingUp className="h-5 w-5" />
        </div>
        <h3 className="text-lg font-bold">Capability Profile</h3>
      </div>
      <div className="h-96 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={radarData}>
            <PolarGrid />
            <PolarAngleAxis 
              dataKey="index" 
              tick={{ fill: "#0f172a", fontSize: 11 }}
              style={{ textTransform: 'capitalize' }}
            />
            <Radar
              name="Capability"
              dataKey="value"
              stroke="rgb(59, 130, 246)"
              fill="rgb(59, 130, 246)"
              fillOpacity={0.25}
            />
            <Tooltip content={<CustomTooltip />} />
          </RadarChart>
        </ResponsiveContainer>
      </div>
      <p className="text-xs text-slate-500 mt-2 text-center">
        Relative capability indicators across psychological and academic dimensions
      </p>
    </div>
  );
}

