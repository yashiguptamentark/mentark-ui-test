"use client";

import { motion } from 'framer-motion';

interface GaugeChartProps {
  value: number;
  max?: number;
  label?: string;
  height?: number;
  color?: string;
}

export function GaugeChart({
  value,
  max = 100,
  label,
  height = 200,
  color = '#3b82f6',
}: GaugeChartProps) {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);
  const circumference = 2 * Math.PI * 90; // radius = 90
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="w-full flex flex-col items-center justify-center"
      style={{ minHeight: `${height}px` }}
    >
      <div className="relative" style={{ width: height, height: height }}>
        <svg className="transform -rotate-90" width={height} height={height}>
          <circle
            cx={height / 2}
            cy={height / 2}
            r={90}
            stroke="#e5e7eb"
            strokeWidth="20"
            fill="none"
          />
          <circle
            cx={height / 2}
            cy={height / 2}
            r={90}
            stroke={color}
            strokeWidth="20"
            fill="none"
            strokeDasharray={strokeDasharray}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-500"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="text-4xl font-bold" style={{ color }}>
            {Math.round(percentage)}%
          </div>
          {label && (
            <div className="text-sm text-slate-600 mt-1">{label}</div>
          )}
        </div>
      </div>
    </motion.div>
  );
}


