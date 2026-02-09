"use client";

import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import clsx from "clsx";
import { DegreeType } from "@/lib/types/graduate";
import { degreeOptions } from "@/lib/data/graduate-data";

interface DegreeTypeScreenProps {
  selected: DegreeType | null;
  onSelect: (degreeType: DegreeType) => void;
  onBack?: () => void;
}

export default function DegreeTypeScreen({ selected, onSelect, onBack }: DegreeTypeScreenProps) {
  return (
    <div className="space-y-4 md:space-y-6">
      <div className="text-center space-y-1 md:space-y-2 mb-6 md:mb-8">
        <h2 className="text-xl md:text-2xl font-bold text-slate-900">What kind of degree are you pursuing?</h2>
        <p className="text-sm md:text-base text-slate-600">Select the category that best describes your field</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 max-w-4xl mx-auto">
        {degreeOptions.map((degree, index) => {
          const isSelected = selected === degree.id;
          return (
            <motion.button
              key={degree.id}
              onClick={() => onSelect(degree.id)}
              whileHover={{ scale: 1.02, y: -4 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={clsx(
                "relative p-4 md:p-6 rounded-2xl md:rounded-3xl text-left transition-all duration-200",
                "bg-gradient-to-br",
                degree.gradient,
                isSelected && "ring-4 ring-[var(--color-electric)] ring-offset-2 shadow-2xl scale-[1.02]",
                "hover:shadow-xl border-2",
                isSelected 
                  ? "border-[var(--color-electric)]" 
                  : "border-transparent hover:border-white/20"
              )}
            >
              <div className="relative z-10">
                <div className="text-3xl md:text-4xl mb-3 md:mb-4">{degree.icon}</div>
                <h3 className="text-base md:text-lg font-semibold text-white mb-1 md:mb-2">{degree.label}</h3>
                <p className="text-white/90 text-xs md:text-sm leading-relaxed">{degree.description}</p>
                {isSelected && (
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-lg"
                  >
                    <CheckCircle2 className="h-5 w-5 text-[var(--color-electric)]" />
                  </motion.div>
                )}
              </div>
            </motion.button>
          );
        })}
      </div>

      {onBack && (
        <div className="flex justify-center mt-8">
          <button
            onClick={onBack}
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>
        </div>
      )}
    </div>
  );
}
