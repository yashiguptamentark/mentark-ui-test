"use client";

import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import clsx from "clsx";

interface BAGeneralYearScreenProps {
  onBack: () => void;
}

const yearOptions = [
  {
    id: 1,
    label: 'Year 1',
    subtitle: 'Freshman',
    icon: '🌱',
    gradient: 'from-emerald-500 to-teal-400',
    route: '/graduate-analytics/ba-general-y1',
  },
  {
    id: 2,
    label: 'Year 2',
    subtitle: 'Sophomore',
    icon: '🌿',
    gradient: 'from-blue-500 to-cyan-400',
    route: '/graduate-analytics/ba-general-y2',
  },
  {
    id: 3,
    label: 'Year 3',
    subtitle: 'Junior',
    icon: '🌳',
    gradient: 'from-purple-500 to-indigo-400',
    route: '/graduate-analytics/ba-general-y3',
  },
];

export default function BAGeneralYearScreen({ onBack }: BAGeneralYearScreenProps) {
  const router = useRouter();

  const handleYearSelect = (route: string) => {
    router.push(route);
  };

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2 mb-8">
        <h2 className="text-3xl font-bold text-slate-900">BA General</h2>
        <p className="text-lg text-slate-600">Select your year to begin the assessment</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
        {yearOptions.map((year, index) => {
          return (
            <motion.button
              key={year.id}
              onClick={() => handleYearSelect(year.route)}
              whileHover={{ scale: 1.02, y: -4 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={clsx(
                "relative p-6 rounded-2xl text-left transition-all",
                "bg-gradient-to-br",
                year.gradient,
                "hover:shadow-xl"
              )}
            >
              <div className="relative z-10">
                <div className="text-5xl mb-4">{year.icon}</div>
                <h3 className="text-xl font-semibold text-white mb-2">{year.label}</h3>
                <p className="text-white/90 text-sm">{year.subtitle}</p>
              </div>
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

