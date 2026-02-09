/**
 * Concept Dashboard Component
 * 
 * Displays concept-wise analysis within a subject.
 */

"use client";

import { motion } from "framer-motion";
import { Lightbulb, Target, TrendingUp, AlertTriangle } from "lucide-react";
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
  Tooltip,
} from "recharts";
import { ConceptAnalysis } from "@/lib/analytics/academicAnalysis/conceptAnalysis";

interface ConceptDashboardProps {
  concepts: ConceptAnalysis[];
  subjectName?: string;
  summary?: {
    totalConcepts: number;
    averageScore: number;
    topConcept: ConceptAnalysis | null;
    weakestConcept: ConceptAnalysis | null;
    averageUnderstanding: number;
    averageProblemSolving: number;
    averageDecisionMaking: number;
  };
}

export default function ConceptDashboard({ concepts, subjectName, summary }: ConceptDashboardProps) {
  // Prepare data for radar chart (showing component scores)
  const radarData = concepts.map(concept => ({
    concept: concept.conceptName.length > 15 
      ? concept.conceptName.substring(0, 15) + '...' 
      : concept.conceptName,
    fullName: concept.conceptName,
    Understanding: concept.understandingScore,
    'Problem Solving': concept.problemSolvingScore,
    'Decision Making': concept.decisionMakingScore,
    Combined: concept.combinedScore,
  }));

  // Sort by combined score
  const sortedConcepts = [...concepts].sort((a, b) => b.combinedScore - a.combinedScore);

  const getColorForLevel = (level: string) => {
    switch (level) {
      case 'strong':
        return '#10b981';
      case 'working':
        return '#f59e0b';
      case 'beginner':
        return '#ef4444';
      default:
        return '#6b7280';
    }
  };

  return (
    <div className="space-y-8">
      {/* Summary Section */}
      {summary && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-lg p-8 border border-[var(--color-border)]"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-400 text-white">
              <Target className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-2xl font-bold">
                {subjectName ? `${subjectName} - Concept Analysis` : 'Concept Analysis'}
              </h3>
              <p className="text-sm text-slate-600">Detailed breakdown by concept</p>
            </div>
          </div>

          <div className="grid md:grid-cols-4 gap-4">
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
              <div className="text-xs text-slate-600 mb-1">Total Concepts</div>
              <div className="text-2xl font-bold text-slate-900">{summary.totalConcepts}</div>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4 border border-blue-200">
              <div className="text-xs text-slate-600 mb-1">Avg Understanding</div>
              <div className="text-2xl font-bold text-blue-600">{summary.averageUnderstanding}%</div>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-200">
              <div className="text-xs text-slate-600 mb-1">Avg Problem Solving</div>
              <div className="text-2xl font-bold text-purple-600">{summary.averageProblemSolving}%</div>
            </div>
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-4 border border-emerald-200">
              <div className="text-xs text-slate-600 mb-1">Avg Combined</div>
              <div className="text-2xl font-bold text-emerald-600">{summary.averageScore}%</div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Concept Scores Radar Chart */}
      {concepts.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-3xl shadow-lg p-8 border border-[var(--color-border)]"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-400 text-white">
              <TrendingUp className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-2xl font-bold">Concept Component Scores</h3>
              <p className="text-sm text-slate-600">Understanding, Problem-Solving, and Decision-Making</p>
            </div>
          </div>

          <div className="h-96 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData.slice(0, 5)}>
                <PolarGrid />
                <PolarAngleAxis 
                  dataKey="concept" 
                  tick={{ fill: '#0f172a', fontSize: 11 }}
                />
                <PolarRadiusAxis 
                  angle={90} 
                  domain={[0, 100]}
                  tick={{ fill: '#64748b', fontSize: 10 }}
                />
                <Radar
                  name="Understanding"
                  dataKey="Understanding"
                  stroke="#3b82f6"
                  fill="#3b82f6"
                  fillOpacity={0.3}
                />
                <Radar
                  name="Problem Solving"
                  dataKey="Problem Solving"
                  stroke="#8b5cf6"
                  fill="#8b5cf6"
                  fillOpacity={0.3}
                />
                <Radar
                  name="Decision Making"
                  dataKey="Decision Making"
                  stroke="#10b981"
                  fill="#10b981"
                  fillOpacity={0.3}
                />
                <Legend />
                <Tooltip
                  contentStyle={{
                    borderRadius: 12,
                    border: "1px solid #e2e8f0",
                    backgroundColor: "white",
                  }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          {concepts.length > 5 && (
            <div className="text-center text-sm text-slate-600 mt-4">
              Showing top 5 concepts. View individual concepts below for complete analysis.
            </div>
          )}
        </motion.div>
      )}

      {/* Individual Concept Cards */}
      <div className="grid md:grid-cols-2 gap-6">
        {sortedConcepts.map((concept, idx) => (
          <motion.div
            key={concept.conceptId}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 + idx * 0.05 }}
            className="bg-white rounded-3xl shadow-lg p-6 border border-[var(--color-border)]"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <div
                    className={`p-2 rounded-xl ${
                      concept.readinessLevel === 'strong'
                        ? 'bg-emerald-100 text-emerald-600'
                        : concept.readinessLevel === 'working'
                        ? 'bg-amber-100 text-amber-600'
                        : 'bg-red-100 text-red-600'
                    }`}
                  >
                    <Lightbulb className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-slate-900">{concept.conceptName}</h4>
                    <div className="text-xs text-slate-600 capitalize">
                      {concept.difficultyLevel} level
                    </div>
                  </div>
                </div>
                {concept.description && (
                  <p className="text-sm text-slate-700 mb-4">{concept.description}</p>
                )}
              </div>
              <div className="text-right ml-4">
                <div
                  className={`text-3xl font-bold ${
                    concept.readinessLevel === 'strong'
                      ? 'text-emerald-600'
                      : concept.readinessLevel === 'working'
                      ? 'text-amber-600'
                      : 'text-red-600'
                  }`}
                >
                  {concept.combinedScore}%
                </div>
                <div className="text-xs text-slate-600 uppercase">
                  {concept.readinessLevel}
                </div>
              </div>
            </div>

            {/* Component Scores */}
            <div className="grid grid-cols-3 gap-3 mb-4">
              <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
                <div className="text-xs text-blue-600 mb-1">Understanding</div>
                <div className="text-lg font-bold text-blue-700">
                  {concept.understandingScore}%
                </div>
              </div>
              <div className="bg-purple-50 rounded-lg p-3 border border-purple-200">
                <div className="text-xs text-purple-600 mb-1">Problem Solving</div>
                <div className="text-lg font-bold text-purple-700">
                  {concept.problemSolvingScore}%
                </div>
              </div>
              <div className="bg-emerald-50 rounded-lg p-3 border border-emerald-200">
                <div className="text-xs text-emerald-600 mb-1">Decision Making</div>
                <div className="text-lg font-bold text-emerald-700">
                  {concept.decisionMakingScore}%
                </div>
              </div>
            </div>

            {/* Prerequisites */}
            {concept.prerequisites && concept.prerequisites.length > 0 && (
              <div className="mb-4">
                <div className="text-xs font-semibold text-slate-600 mb-2">Prerequisites</div>
                <div className="flex flex-wrap gap-2">
                  {concept.prerequisites.map((prereq, i) => (
                    <div
                      key={i}
                      className="px-2 py-1 bg-slate-100 text-slate-700 text-xs rounded-full"
                    >
                      {prereq}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Improvement Recommendations */}
            {concept.improvementRecommendations && concept.improvementRecommendations.length > 0 && (
              <div className="border-t border-slate-200 pt-4">
                <div className="flex items-center gap-2 mb-3">
                  <AlertTriangle className="h-4 w-4 text-amber-500" />
                  <div className="font-semibold text-sm text-slate-900">Improvement Actions</div>
                </div>
                <ul className="space-y-2">
                  {concept.improvementRecommendations.slice(0, 3).map((recommendation, i) => (
                    <li key={i} className="text-sm text-slate-700 flex items-start gap-2">
                      <span className="text-amber-500 mt-1">•</span>
                      <span>{recommendation}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}


