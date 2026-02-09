"use client";

import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import clsx from "clsx";
import { DegreeType, Year } from "@/lib/types/graduate";
import { getDegreeConfig } from "@/lib/data/graduate-data";

interface YearScreenProps {
  degreeType: DegreeType | null;
  selected: Year | null;
  onSelect: (year: Year) => void;
  onBack: () => void;
}

const yearLabels: Record<Year, string> = {
  1: 'Freshman',
  2: 'Sophomore',
  3: 'Junior',
  4: 'Senior',
};

export default function YearScreen({ degreeType, selected, onSelect, onBack }: YearScreenProps) {
  const degreeConfig = getDegreeConfig(degreeType);
  // 4-year programs: Engineering and Pharmacy
  const isFourYearProgram = degreeType === 'engineering' || degreeType === 'bpharm';
  const years: Year[] = isFourYearProgram ? [1, 2, 3, 4] : [1, 2, 3];

  if (!degreeType || !degreeConfig) {
    return null;
  }

  return (
    <div className="space-y-6">
      <div
        className={clsx(
          "text-center space-y-2 mb-8 p-6 rounded-2xl bg-gradient-to-r",
          degreeConfig.gradient,
          "text-white"
        )}
      >
        <h2 className="text-3xl font-bold">Which year are you in?</h2>
        <p className="text-lg text-white/90">This helps us ask the right questions</p>
      </div>

      {/* Timeline (Optional Decorative) */}
      {isFourYearProgram && (
        <div className="max-w-2xl mx-auto mb-8">
          <div className="relative flex items-center justify-between px-8">
            <div className="absolute top-6 left-8 right-8 h-0.5 bg-white/30" />
            {years.map((year) => (
              <div key={year} className="relative flex flex-col items-center z-10">
                <div
                  className={clsx(
                    "w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg transition-all",
                    selected === year
                      ? "bg-white text-blue-600 scale-110 shadow-lg"
                      : "bg-white/30 text-white/70"
                  )}
                >
                  {year}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Year Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
        {years.map((year, index) => {
          const isSelected = selected === year;
          return (
            <motion.button
              key={year}
              onClick={() => onSelect(year)}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={clsx(
                "relative p-6 rounded-2xl text-center transition-all border-2",
                isSelected
                  ? "border-blue-500 bg-blue-50 shadow-lg"
                  : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-md"
              )}
            >
              <div className="text-4xl font-bold text-slate-900 mb-2">Year {year}</div>
              <div className="text-slate-600 text-sm mb-4">{yearLabels[year]}</div>
              {isSelected && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-4 right-4"
                >
                  <CheckCircle2 className="h-6 w-6 text-blue-500" />
                </motion.div>
              )}
            </motion.button>
          );
        })}
      </div>

      <div className="flex justify-center mt-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>
      </div>
    </div>
  );
}

