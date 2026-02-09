"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface AnalyticsCardProps {
  title: string;
  subtitle?: string;
  icon: ReactNode;
  children: ReactNode;
  theme?: "jee" | "neet";
  variant?: "default" | "highlight" | "warning" | "success";
  delay?: number;
  className?: string;
}

const themeColors = {
  jee: {
    default: {
      iconBg: "bg-blue-700",
      border: "border-blue-200",
      titleColor: "text-slate-900",
    },
    highlight: {
      iconBg: "bg-blue-700",
      border: "border-blue-300",
      titleColor: "text-blue-900",
    },
    warning: {
      iconBg: "bg-amber-600",
      border: "border-amber-200",
      titleColor: "text-amber-900",
    },
    success: {
      iconBg: "bg-emerald-600",
      border: "border-emerald-200",
      titleColor: "text-emerald-900",
    },
  },
  neet: {
    default: {
      iconBg: "bg-rose-700",
      border: "border-rose-200",
      titleColor: "text-slate-900",
    },
    highlight: {
      iconBg: "bg-rose-700",
      border: "border-rose-300",
      titleColor: "text-rose-900",
    },
    warning: {
      iconBg: "bg-amber-600",
      border: "border-amber-200",
      titleColor: "text-amber-900",
    },
    success: {
      iconBg: "bg-emerald-600",
      border: "border-emerald-200",
      titleColor: "text-emerald-900",
    },
  },
};

export default function AnalyticsCard({
  title,
  subtitle,
  icon,
  children,
  theme = "jee",
  variant = "default",
  delay = 0,
  className = "",
}: AnalyticsCardProps) {
  const colors = themeColors[theme][variant];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className={`bg-white rounded-2xl shadow-lg border-2 ${colors.border} overflow-hidden ${className}`}
    >
      <div className="p-6 sm:p-8">
        {/* Header */}
        <div className="flex items-start gap-4 mb-6">
          <div className={`p-3 rounded-xl ${colors.iconBg} text-white shadow-md flex-shrink-0`}>
            {icon}
          </div>
          <div>
            <h3 className={`text-2xl font-bold ${colors.titleColor}`}>
              {title}
            </h3>
            {subtitle && (
              <p className="text-slate-600 mt-1">{subtitle}</p>
            )}
          </div>
        </div>

        {/* Content */}
        <div>{children}</div>
      </div>
    </motion.div>
  );
}

// Score display component
interface ScoreDisplayProps {
  score: number;
  label: string;
  theme?: "jee" | "neet";
  size?: "sm" | "md" | "lg";
}

export function ScoreDisplay({ score, label, theme = "jee", size = "md" }: ScoreDisplayProps) {
  const bgColor = theme === "jee" ? "bg-blue-50" : "bg-rose-50";
  const textColor = theme === "jee" ? "text-blue-700" : "text-rose-700";
  const barColor = theme === "jee" ? "bg-blue-600" : "bg-rose-600";
  
  const sizeClasses = {
    sm: { container: "p-3", score: "text-xl", label: "text-xs" },
    md: { container: "p-4", score: "text-3xl", label: "text-sm" },
    lg: { container: "p-6", score: "text-4xl", label: "text-base" },
  };

  const getBandLabel = (score: number) => {
    if (score >= 80) return { label: "Strong", color: "text-emerald-600" };
    if (score >= 60) return { label: "Stable", color: "text-blue-600" };
    if (score >= 40) return { label: "Developing", color: "text-amber-600" };
    if (score >= 20) return { label: "Needs Work", color: "text-orange-600" };
    return { label: "Critical", color: "text-red-600" };
  };

  const band = getBandLabel(score);

  return (
    <div className={`rounded-xl ${bgColor} ${sizeClasses[size].container} text-center`}>
      <div className={`${sizeClasses[size].score} font-bold ${textColor} mb-1`}>
        {score}%
      </div>
      <div className={`${sizeClasses[size].label} font-medium text-slate-700 mb-2`}>
        {label}
      </div>
      <div className={`text-xs font-semibold ${band.color}`}>
        {band.label}
      </div>
      {/* Progress bar */}
      <div className="mt-2 h-2 bg-white/50 rounded-full overflow-hidden">
        <div 
          className={`h-full ${barColor} rounded-full transition-all duration-500`}
          style={{ width: `${score}%` }}
        />
      </div>
    </div>
  );
}

// Domain card for detailed domain analysis
interface DomainCardProps {
  domain: string;
  score: number;
  band: string;
  icon: ReactNode;
  description: string;
  strengths?: string[];
  improvements?: string[];
  theme?: "jee" | "neet";
  delay?: number;
}

export function DomainCard({
  domain,
  score,
  band,
  icon,
  description,
  strengths = [],
  improvements = [],
  theme = "jee",
  delay = 0,
}: DomainCardProps) {
  const primaryColor = theme === "jee" ? "blue" : "rose";
  
  const bandColors: Record<string, string> = {
    strong: "bg-emerald-100 text-emerald-800 border-emerald-300",
    stable: "bg-blue-100 text-blue-800 border-blue-300",
    developing: "bg-amber-100 text-amber-800 border-amber-300",
    strained: "bg-orange-100 text-orange-800 border-orange-300",
    fragile: "bg-red-100 text-red-800 border-red-300",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className={`bg-white rounded-2xl shadow-lg border-2 border-slate-100 hover:border-${primaryColor}-200 transition-all p-6`}
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className={`w-12 h-12 rounded-xl bg-${primaryColor}-700 flex items-center justify-center text-white shadow-md`}>
          {icon}
        </div>
        <div className="flex-1">
          <h4 className="font-bold text-slate-900">{domain}</h4>
          <div className="flex items-center gap-2 mt-1">
            <span className={`px-2 py-1 rounded-full text-xs font-semibold border ${bandColors[band] || bandColors.developing}`}>
              {band.charAt(0).toUpperCase() + band.slice(1)}
            </span>
            <span className="text-sm text-slate-600 font-medium">{score}/100</span>
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mb-4">
        <div className="h-3 bg-slate-200 rounded-full overflow-hidden">
          <motion.div
            className={`h-full bg-${primaryColor}-600 rounded-full`}
            initial={{ width: 0 }}
            animate={{ width: `${score}%` }}
            transition={{ delay: delay + 0.3, duration: 0.5 }}
          />
        </div>
      </div>

      {/* Description */}
      <p className="text-slate-700 text-sm leading-relaxed mb-4">
        {description}
      </p>

      {/* Strengths & Improvements */}
      <div className="space-y-3">
        {strengths.length > 0 && (
          <div>
            <h5 className="text-xs font-bold text-emerald-700 uppercase tracking-wide mb-2">
              ✓ What&apos;s Working
            </h5>
            <ul className="space-y-1">
              {strengths.slice(0, 2).map((s, i) => (
                <li key={i} className="text-xs text-slate-600 flex items-start gap-2">
                  <span className="text-emerald-500 mt-0.5">•</span>
                  {s}
                </li>
              ))}
            </ul>
          </div>
        )}
        
        {improvements.length > 0 && (
          <div>
            <h5 className="text-xs font-bold text-amber-700 uppercase tracking-wide mb-2">
              ↑ Focus Areas
            </h5>
            <ul className="space-y-1">
              {improvements.slice(0, 2).map((imp, i) => (
                <li key={i} className="text-xs text-slate-600 flex items-start gap-2">
                  <span className="text-amber-500 mt-0.5">•</span>
                  {imp}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </motion.div>
  );
}

// Stats grid component
interface StatItem {
  label: string;
  value: string | number;
  subtext?: string;
  icon?: ReactNode;
}

interface StatsGridProps {
  stats: StatItem[];
  theme?: "jee" | "neet";
  columns?: 2 | 3 | 4;
}

export function StatsGrid({ stats, theme = "jee", columns = 4 }: StatsGridProps) {
  const bgColor = theme === "jee" ? "bg-blue-700" : "bg-rose-700";
  const gridCols = {
    2: "grid-cols-2",
    3: "grid-cols-3",
    4: "grid-cols-2 sm:grid-cols-4",
  };

  return (
    <div className={`grid ${gridCols[columns]} gap-4`}>
      {stats.map((stat, index) => (
        <div 
          key={index}
          className={`${bgColor} text-white rounded-xl p-4 text-center shadow-lg`}
        >
          {stat.icon && (
            <div className="flex justify-center mb-2 opacity-80">
              {stat.icon}
            </div>
          )}
          <div className="text-2xl sm:text-3xl font-bold mb-1">
            {stat.value}
          </div>
          <div className="text-sm opacity-90 font-medium">
            {stat.label}
          </div>
          {stat.subtext && (
            <div className="text-xs opacity-70 mt-1">
              {stat.subtext}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
