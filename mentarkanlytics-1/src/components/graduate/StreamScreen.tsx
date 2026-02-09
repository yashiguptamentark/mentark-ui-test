"use client";

import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import clsx from "clsx";
import { DegreeType, Stream } from "@/lib/types/graduate";
import { getStreamsForDegree, getDegreeConfig } from "@/lib/data/graduate-data";

interface StreamScreenProps {
  degreeType: DegreeType | null;
  selected: Stream | null;
  onSelect: (stream: Stream) => void;
  onBack: () => void;
}

export default function StreamScreen({ degreeType, selected, onSelect, onBack }: StreamScreenProps) {
  const streams = getStreamsForDegree(degreeType);
  const degreeConfig = getDegreeConfig(degreeType);

  if (!degreeType || !degreeConfig) {
    return null;
  }

  return (
    <div className="space-y-4 md:space-y-6">
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className={clsx(
          "text-center space-y-1 md:space-y-2 mb-6 md:mb-8 p-4 md:p-6 lg:p-8 rounded-2xl md:rounded-3xl bg-gradient-to-r shadow-lg",
          degreeConfig.gradient,
          "text-white"
        )}
      >
        <h2 className="text-xl md:text-2xl font-bold mb-1 md:mb-2">Which stream are you in?</h2>
        <p className="text-sm md:text-base text-white/90">
          Select your {degreeConfig.label.toLowerCase()} specialization
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 max-w-4xl mx-auto">
        {streams.map((stream, index) => {
          const isSelected = selected === stream.id;
          return (
            <motion.button
              key={stream.id}
              onClick={() => onSelect(stream.id)}
              whileHover={{ scale: 1.01, y: -2 }}
              whileTap={{ scale: 0.99 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className={clsx(
                "relative p-4 md:p-6 rounded-2xl md:rounded-3xl text-left transition-all duration-200 border-2",
                isSelected
                  ? "border-[var(--color-electric)] bg-[var(--color-electric)]/5 shadow-lg"
                  : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-md"
              )}
            >
              <div className="flex items-start gap-3 md:gap-4">
                <div className="text-3xl md:text-4xl flex-shrink-0">{stream.icon}</div>
                <div className="flex-1 min-w-0">
                  <h3 className={clsx(
                    "text-base md:text-lg font-semibold mb-1 md:mb-2",
                    isSelected ? "text-[var(--color-electric)]" : "text-slate-900"
                  )}>
                    {stream.label}
                  </h3>
                  {stream.description && (
                    <p className={clsx(
                      "text-xs md:text-sm leading-relaxed",
                      isSelected ? "text-[var(--color-electric)]/80" : "text-slate-600"
                    )}>
                      {stream.description}
                    </p>
                  )}
                </div>
              </div>
              {isSelected && (
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-md"
                >
                  <CheckCircle2 className={clsx(
                    "h-5 w-5",
                    degreeConfig.gradient.includes('blue') && "text-blue-500",
                    degreeConfig.gradient.includes('emerald') && "text-emerald-500",
                    degreeConfig.gradient.includes('purple') && "text-purple-500",
                    degreeConfig.gradient.includes('rose') && "text-rose-500"
                  )} />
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
