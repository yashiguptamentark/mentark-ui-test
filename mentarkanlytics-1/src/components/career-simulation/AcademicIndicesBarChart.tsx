/**
 * ACADEMIC INDICES BAR CHART
 * 
 * Displays 5 academic indices in a bar chart.
 * Labeled as "Academic Readiness Profile"
 */

"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { BookOpen } from "lucide-react";

export interface AcademicIndexData {
  index_name: string;
  value: number; // 0.0 - 1.0
}

interface AcademicIndicesBarChartProps {
  academicIndices: AcademicIndexData[];
}

const COLORS = [
  "rgb(59, 130, 246)",   // blue-500
  "rgb(245, 158, 11)",   // amber-500
  "rgb(34, 197, 94)",    // green-500
  "rgb(168, 85, 247)",   // purple-500
  "rgb(236, 72, 153)",   // pink-500
];

export function AcademicIndicesBarChart({ 
  academicIndices 
}: AcademicIndicesBarChartProps) {
  // Format data for bar chart
  // Convert 0.0-1.0 to 0-100 for display
  const barData = academicIndices.map((idx, index) => ({
    name: idx.index_name
      .replace('academic_', '')
      .replace('_index', '')
      .replace(/_/g, ' ')
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' '),
    value: Math.round(idx.value * 100),
    color: COLORS[index % COLORS.length],
  }));

  // Validate data
  if (barData.length === 0) {
    return (
      <div className="bg-white p-6 rounded-3xl shadow-lg border border-slate-200">
        <div className="text-center text-slate-500 py-8">
          No academic indices data available
        </div>
      </div>
    );
  }

  // Custom tooltip
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 rounded-lg shadow-lg border border-slate-200">
          <p className="font-semibold text-slate-900">{payload[0].payload.name}</p>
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
        <div className="p-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white">
          <BookOpen className="h-5 w-5" />
        </div>
        <h3 className="text-lg font-bold">Academic Readiness Profile</h3>
      </div>
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart 
            data={barData} 
            barSize={32}
            margin={{ left: -18, right: 8, top: 8, bottom: 8 }}
          >
            <XAxis 
              dataKey="name" 
              tick={{ fill: "#0f172a", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              angle={-45}
              textAnchor="end"
              height={80}
            />
            <YAxis 
              hide 
              domain={[0, 100]}
            />
            <Tooltip
              cursor={{ fill: "rgba(0,0,0,0.04)" }}
              content={<CustomTooltip />}
              contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0" }}
            />
            <Bar dataKey="value" radius={[6, 6, 6, 6]}>
              {barData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="text-xs text-slate-500 mt-2 text-center">
        Academic readiness indicators across key dimensions
      </p>
    </div>
  );
}

