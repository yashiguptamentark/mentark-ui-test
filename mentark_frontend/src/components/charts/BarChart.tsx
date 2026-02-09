"use client";

import { BarChart, Bar, XAxis, YAxis, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { motion } from 'framer-motion';

interface BarChartData {
  name: string;
  value: number;
  color?: string;
}

interface AnalyticsBarChartProps {
  data: BarChartData[];
  height?: number;
  colors?: string[];
  xAxisLabel?: string;
  yAxisLabel?: string;
}

const DEFAULT_BAR_COLORS = [
  '#10b981', // emerald-500
  '#3b82f6', // blue-500
  '#8b5cf6', // purple-500
  '#f59e0b', // amber-500
  '#ef4444', // red-500
];

export function AnalyticsBarChart({
  data,
  height = 300,
  colors = DEFAULT_BAR_COLORS,
  xAxisLabel,
  yAxisLabel,
}: AnalyticsBarChartProps) {
  if (!data || data.length === 0) {
    return (
      <div className="w-full flex items-center justify-center" style={{ minHeight: `${height}px` }}>
        <p className="text-slate-500 text-sm">No data available</p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="w-full"
      style={{ minHeight: `${height}px` }}
    >
      <ResponsiveContainer width="100%" height={height}>
        <BarChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="value">
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color || colors[index % colors.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  );
}


