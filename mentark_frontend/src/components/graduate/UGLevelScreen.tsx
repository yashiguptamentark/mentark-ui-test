"use client";

import { motion } from "framer-motion";
import { GraduationCap, Lock } from "lucide-react";
import clsx from "clsx";

interface UGLevelScreenProps {
  onSelect: () => void;
}

export default function UGLevelScreen({ onSelect }: UGLevelScreenProps) {
  return (
    <div className="space-y-4 md:space-y-6">
      <div className="text-center space-y-1 md:space-y-2 mb-6 md:mb-8">
        <h2 className="text-xl md:text-2xl font-bold text-slate-900">Where are you right now?</h2>
        <p className="text-sm md:text-base text-slate-600">Help us personalize your experience</p>
      </div>

      <div className="space-y-3 md:space-y-4 max-w-2xl mx-auto">
        {/* Undergraduate Card - Active */}
        <motion.button
          onClick={onSelect}
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
          className={clsx(
            "w-full p-4 md:p-6 rounded-xl md:rounded-2xl border-[3px] border-blue-500 bg-blue-50",
            "shadow-lg hover:shadow-xl transition-all",
            "text-left relative overflow-hidden"
          )}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-cyan-400/10" />
          <div className="relative flex items-center gap-3 md:gap-4">
            <div className="flex-shrink-0 w-12 h-12 md:w-16 md:h-16 rounded-full bg-blue-500 flex items-center justify-center">
              <GraduationCap className="h-6 w-6 md:h-8 md:w-8 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-base md:text-lg font-semibold text-slate-900 mb-0.5 md:mb-1">
                Undergraduate Student
              </h3>
              <p className="text-xs md:text-sm text-slate-600">Currently pursuing a degree</p>
            </div>
            <div className="flex-shrink-0">
              <div className="w-6 h-6 rounded-full border-2 border-blue-500 bg-blue-500 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-white" />
              </div>
            </div>
          </div>
        </motion.button>

        {/* Postgraduate Card - Disabled */}
        <div className="w-full p-4 md:p-6 rounded-xl md:rounded-2xl border-2 border-slate-200 bg-slate-50 opacity-50 cursor-not-allowed">
          <div className="flex items-center gap-3 md:gap-4">
            <div className="flex-shrink-0 w-12 h-12 md:w-16 md:h-16 rounded-full bg-slate-300 flex items-center justify-center">
              <Lock className="h-6 w-6 md:h-8 md:w-8 text-slate-500" />
            </div>
            <div className="flex-1">
              <h3 className="text-base md:text-lg font-semibold text-slate-500 mb-0.5 md:mb-1">
                Postgraduate Student
              </h3>
              <p className="text-xs md:text-sm text-slate-400">Coming soon</p>
            </div>
          </div>
        </div>

        {/* Working Professional Card - Disabled */}
        <div className="w-full p-4 md:p-6 rounded-xl md:rounded-2xl border-2 border-slate-200 bg-slate-50 opacity-50 cursor-not-allowed">
          <div className="flex items-center gap-3 md:gap-4">
            <div className="flex-shrink-0 w-12 h-12 md:w-16 md:h-16 rounded-full bg-slate-300 flex items-center justify-center">
              <Lock className="h-6 w-6 md:h-8 md:w-8 text-slate-500" />
            </div>
            <div className="flex-1">
              <h3 className="text-base md:text-lg font-semibold text-slate-500 mb-0.5 md:mb-1">
                Working Professional
              </h3>
              <p className="text-xs md:text-sm text-slate-400">Coming soon</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

