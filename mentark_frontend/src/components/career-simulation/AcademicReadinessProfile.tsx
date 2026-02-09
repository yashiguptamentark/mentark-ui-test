/**
 * ACADEMIC READINESS PROFILE
 * 
 * Displays academic indices with static explanations.
 * No subject names, no rankings.
 */

"use client";

import { BookOpen } from "lucide-react";
import { AcademicIndexData } from "./AcademicIndicesBarChart";

interface AcademicReadinessProfileProps {
  academicIndices: AcademicIndexData[];
}

// Static explanations for each academic index
const INDEX_EXPLANATIONS: Record<string, string> = {
  'academic_conceptual_readiness_index': 'Reflects comfort with abstract concepts and theoretical understanding',
  'academic_problem_solving_readiness_index': 'Indicates ability to break down and solve complex problems systematically',
  'academic_learning_stability_index': 'Shows consistency in learning and retention over time',
  'academic_practical_application_index': 'Measures ability to apply theoretical knowledge to practical situations',
  'academic_feedback_and_adaptability_index': 'Reflects responsiveness to feedback and ability to adjust learning approaches',
};

export function AcademicReadinessProfile({ 
  academicIndices 
}: AcademicReadinessProfileProps) {
  if (!academicIndices || academicIndices.length === 0) {
    return null;
  }

  // Format index names for display
  const formatIndexName = (name: string): string => {
    return name
      .replace('academic_', '')
      .replace('_index', '')
      .replace(/_/g, ' ')
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  return (
    <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-200">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-400 text-white">
          <BookOpen className="h-6 w-6" />
        </div>
        <div>
          <h3 className="text-2xl font-bold">Academic Readiness Profile</h3>
          <p className="text-slate-600">Academic capability indicators</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {academicIndices.map((index) => {
          const displayName = formatIndexName(index.index_name);
          const explanation = INDEX_EXPLANATIONS[index.index_name] || 'Academic capability indicator';
          const percentage = Math.round(index.value * 100);

          return (
            <div 
              key={index.index_name}
              className="p-4 rounded-xl bg-slate-50 border border-slate-200"
            >
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold text-slate-900">{displayName}</h4>
                <div className="text-2xl font-bold text-blue-600">
                  {percentage}
                </div>
              </div>
              <p className="text-sm text-slate-600">{explanation}</p>
              
              {/* Progress bar */}
              <div className="mt-3 h-2 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all"
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

