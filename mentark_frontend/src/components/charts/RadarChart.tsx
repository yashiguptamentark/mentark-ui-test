"use client";

import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { motion } from 'framer-motion';

interface RadarChartData {
  subject: string;
  value: number;
  fullMark?: number;
}

interface AnalyticsRadarChartProps {
  data: RadarChartData[];
  height?: number;
  colors?: { fill: string; stroke: string };
}

export function AnalyticsRadarChart({ 
  data, 
  height = 300,
  colors = { fill: '#3b82f6', stroke: '#1e40af' }
}: AnalyticsRadarChartProps) {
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
        <RadarChart data={data}>
          <PolarGrid />
          <PolarAngleAxis dataKey="subject" />
          <Radar
            name="Score"
            dataKey="value"
            stroke={colors.stroke}
            fill={colors.fill}
            fillOpacity={0.6}
          />
          <Tooltip />
        </RadarChart>
      </ResponsiveContainer>
    </motion.div>
  );
}


