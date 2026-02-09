"use client";

import { motion } from 'framer-motion';

interface ProgressBarProps {
  value: number; // 0-1
  label: string;
  color?: string;
  showValue?: boolean;
  height?: number;
  animated?: boolean;
}

export default function EnhancedProgressBar({
  value,
  label,
  color = '#10b981',
  showValue = true,
  height = 12,
  animated = true,
}: ProgressBarProps) {
  const percentage = Math.round(value * 100);

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-slate-700">{label}</span>
        {showValue && (
          <span className="text-sm font-semibold text-slate-900">{percentage}%</span>
        )}
      </div>
      <div 
        className="w-full bg-slate-200 rounded-full overflow-hidden"
        style={{ height: `${height}px` }}
      >
        <motion.div
          initial={animated ? { width: 0 } : { width: `${percentage}%` }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
        />
      </div>
    </div>
  );
}

