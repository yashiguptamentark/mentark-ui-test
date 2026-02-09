"use client";

import { PieChart as RechartsPieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { motion } from 'framer-motion';

interface PieChartData {
  name: string;
  value: number;
  color?: string;
}

interface PieChartProps {
  data: PieChartData[];
  height?: number;
  colors?: string[];
  showLegend?: boolean;
  innerRadius?: number; // For donut charts
  outerRadius?: number;
}

const DEFAULT_COLORS = [
  '#10b981', // emerald-500
  '#3b82f6', // blue-500
  '#8b5cf6', // purple-500
  '#f59e0b', // amber-500
  '#ef4444', // red-500
  '#06b6d4', // cyan-500
  '#ec4899', // pink-500
  '#14b8a6', // teal-500
];

export default function AnalyticsPieChart({
  data,
  height = 300,
  colors = DEFAULT_COLORS,
  showLegend = true,
  innerRadius = 0,
  outerRadius = 80,
}: PieChartProps) {
  // Handle empty data
  if (!data || data.length === 0) {
    return (
      <div className="w-full flex items-center justify-center" style={{ minHeight: `${height}px` }}>
        <p className="text-slate-500 text-sm">No data available</p>
      </div>
    );
  }

  const chartData = data.map((item, index) => ({
    name: item.name,
    value: Math.round((item.value || 0) * 100), // Convert to percentage
    color: item.color || colors[index % colors.length],
  }));

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="w-full"
      style={{ minHeight: `${height}px`, minWidth: '300px' }}
    >
      <ResponsiveContainer width="100%" height={height} minHeight={height} minWidth={300}>
        <RechartsPieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, percent }) => `${name}: ${((percent || 0) * 100).toFixed(0)}%`}
            outerRadius={outerRadius}
            innerRadius={innerRadius}
            fill="#8884d8"
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            content={({ active, payload }) => {
              if (active && payload && payload.length && payload[0]) {
                return (
                  <div className="bg-white rounded-lg shadow-lg border border-slate-200 p-3">
                    <p className="font-semibold text-slate-900">{payload[0].name}</p>
                    <p className="text-emerald-600 font-bold">{payload[0].value}%</p>
                  </div>
                );
              }
              return null;
            }}
          />
          {showLegend && (
            <Legend
              verticalAlign="bottom"
              height={36}
              formatter={(value) => <span className="text-sm text-slate-700">{value}</span>}
            />
          )}
        </RechartsPieChart>
      </ResponsiveContainer>
    </motion.div>
  );
}

