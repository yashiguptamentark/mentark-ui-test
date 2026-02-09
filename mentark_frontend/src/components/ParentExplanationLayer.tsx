"use client";

import { motion } from "framer-motion";
import { Users, AlertTriangle, CheckCircle2, Info, Shield } from "lucide-react";
import clsx from "clsx";
// Import both types to handle NEET and JEE
type DropProfileBase = {
  id: string;
  label: string;
  description: string;
  preview: string;
  realityNote: string;
  signalIndicators?: Record<string, any>;
};

interface ParentExplanationLayerProps {
  dropProfile?: DropProfileBase;
  attemptType: 'first_time' | 'repeater';
  examType: 'neet' | 'jee';
  domainScores: Record<string, { score: number; band: string }>;
  builtCards: Array<{ title: string; description: string }>;
}

const dropProfileLabels: Record<string, { title: string; severity: 'low' | 'medium' | 'high'; icon: React.ReactNode }> = {
  structured: {
    title: 'Structured Drop Possibility',
    severity: 'low',
    icon: <CheckCircle2 className="h-5 w-5" />,
  },
  conditional: {
    title: 'Conditional Drop Possibility',
    severity: 'medium',
    icon: <AlertTriangle className="h-5 w-5" />,
  },
  high_risk: {
    title: 'High-Risk Drop Possibility',
    severity: 'high',
    icon: <AlertTriangle className="h-5 w-5" />,
  },
  non_ideal: {
    title: 'Non-Ideal Drop Possibility',
    severity: 'high',
    icon: <AlertTriangle className="h-5 w-5" />,
  },
};

export function ParentExplanationLayer({ 
  dropProfile, 
  attemptType, 
  examType,
  domainScores,
  builtCards 
}: ParentExplanationLayerProps) {
  if (!dropProfile) return null;

  const profileInfo = dropProfileLabels[dropProfile.id] || {
    title: dropProfile.label,
    severity: 'medium' as const,
    icon: <Info className="h-5 w-5" />,
  };

  const severityColors = {
    low: 'from-emerald-500 to-teal-500',
    medium: 'from-amber-500 to-orange-500',
    high: 'from-red-500 to-rose-500',
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-12"
    >
      {/* Parent-Only Section Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-xl bg-blue-100">
          <Users className="h-6 w-6 text-blue-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            For Parents: Drop Year Realism
          </h2>
          <p className="text-sm text-slate-600">
            Clear, honest assessment to help family discussions
          </p>
        </div>
      </div>

      {/* Drop Realism Profile Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className={clsx(
          "rounded-3xl p-8 md:p-10 border-2 shadow-xl overflow-hidden",
          profileInfo.severity === 'low' ? "bg-gradient-to-br from-emerald-50 to-teal-50 border-emerald-200" :
          profileInfo.severity === 'medium' ? "bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200" :
          "bg-gradient-to-br from-red-50 to-rose-50 border-red-200"
        )}
      >
        {/* Header */}
        <div className="flex items-start gap-4 mb-6">
          <div className={clsx(
            "p-3 rounded-xl text-white",
            `bg-gradient-to-r ${severityColors[profileInfo.severity]}`
          )}>
            {profileInfo.icon}
          </div>
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-slate-900 mb-2">
              {dropProfile.label}
            </h3>
            <p className="text-slate-700 leading-relaxed">
              {dropProfile.description}
            </p>
          </div>
        </div>

        {/* Preview Box */}
        <div className="mb-6 p-6 rounded-2xl bg-white/80 border border-slate-200">
          <h4 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
            <Info className="h-5 w-5 text-blue-600" />
            What This Means:
          </h4>
          <p className="text-slate-700 leading-relaxed">
            {dropProfile.preview}
          </p>
        </div>

        {/* Reality Note */}
        <div className="p-6 rounded-2xl bg-white/80 border-2 border-amber-200">
          <h4 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
            <Shield className="h-5 w-5 text-amber-600" />
            Important Reality Check:
          </h4>
          <p className="text-slate-700 leading-relaxed">
            {dropProfile.realityNote}
          </p>
        </div>
      </motion.div>

      {/* No-Drop Path Preview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mt-8 rounded-3xl p-8 bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-200"
      >
        <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
          <CheckCircle2 className="h-6 w-6 text-blue-600" />
          Alternative: Joining a Degree Program Now
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-5 rounded-xl bg-white border border-blue-100">
            <h4 className="font-semibold text-slate-900 mb-2">What Usually Happens:</h4>
            <ul className="space-y-2 text-sm text-slate-700">
              <li className="flex gap-2">
                <span className="text-blue-600">✓</span>
                <span>Earlier identity stabilization</span>
              </li>
              <li className="flex gap-2">
                <span className="text-blue-600">✓</span>
                <span>Reduced exam pressure</span>
              </li>
              <li className="flex gap-2">
                <span className="text-blue-600">✓</span>
                <span>Gradual confidence recovery</span>
              </li>
            </ul>
          </div>
          <div className="p-5 rounded-xl bg-white border border-blue-100">
            <h4 className="font-semibold text-slate-900 mb-2">Trade-offs:</h4>
            <ul className="space-y-2 text-sm text-slate-700">
              <li className="flex gap-2">
                <span className="text-slate-400">•</span>
                <span>Letting go of rank obsession</span>
              </li>
              <li className="flex gap-2">
                <span className="text-slate-400">•</span>
                <span>Choosing growth over prestige</span>
              </li>
              <li className="flex gap-2">
                <span className="text-blue-600">✓</span>
                <span>Preserving emotional health</span>
              </li>
            </ul>
          </div>
        </div>
      </motion.div>

      {/* Parent Summary Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-8 rounded-3xl p-8 bg-gradient-to-br from-slate-50 to-slate-100 border-2 border-slate-300 shadow-lg"
      >
        <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
          <Users className="h-6 w-6 text-slate-600" />
          Parent Summary
        </h3>
        
        <div className="space-y-6">
          {/* Preparation Snapshot */}
          <div className="p-5 rounded-xl bg-white border border-slate-200">
            <h4 className="font-semibold text-slate-900 mb-3">1. Preparation Snapshot</h4>
            <p className="text-slate-700 text-sm leading-relaxed mb-3">
              Your child has developed discipline, subject familiarity, and exam exposure through their preparation journey.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
              {builtCards.slice(0, 4).map((card, idx) => (
                <div key={idx} className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <p className="text-xs font-semibold text-slate-900">{card.title}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Drop Realism */}
          <div className="p-5 rounded-xl bg-white border border-slate-200">
            <h4 className="font-semibold text-slate-900 mb-3">2. Drop Realism Assessment</h4>
            <p className="text-slate-700 text-sm leading-relaxed">
              {profileInfo.severity === 'low' 
                ? "A drop year may align with your child's current emotional capacity and preparation stability."
                : profileInfo.severity === 'medium'
                ? "A drop year may work if emotional load is reduced and expectations are recalibrated."
                : "A drop year may increase emotional strain. Exploring alternate paths earlier often restores balance."
              }
            </p>
          </div>

          {/* Degree Safety */}
          <div className="p-5 rounded-xl bg-white border border-slate-200">
            <h4 className="font-semibold text-slate-900 mb-3">3. Degree Pathway Safety</h4>
            <p className="text-slate-700 text-sm leading-relaxed">
              Alternate {examType === 'neet' ? 'medical and health-related' : 'engineering and technical'} paths preserve stability and dignity. 
              These paths respect the 2+ years of preparation investment while providing clarity and progress.
            </p>
          </div>

          {/* Disclaimer */}
          <div className="p-5 rounded-xl bg-amber-50 border-2 border-amber-200">
            <h4 className="font-semibold text-amber-900 mb-2 flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Important Disclaimer
            </h4>
            <p className="text-sm text-amber-900 leading-relaxed">
              Mentark explains patterns and possibilities. It does not predict outcomes or replace family decisions. 
              This analysis is based on preparation patterns, not absolute guarantees. Please consult with counselors 
              and trusted advisors before making final decisions.
            </p>
          </div>
        </div>
      </motion.div>
    </motion.section>
  );
}

