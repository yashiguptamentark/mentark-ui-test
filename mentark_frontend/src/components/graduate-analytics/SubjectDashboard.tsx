/**
 * Subject Dashboard Component
 * 
 * Displays subject-wise academic analysis with scores, strengths, and improvement areas.
 */

"use client";

import { motion } from "framer-motion";
import { BookOpen, TrendingUp, AlertCircle, CheckCircle2, BarChart3 } from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from "recharts";
import { SubjectAnalysis } from "@/lib/analytics/academicAnalysis/subjectAnalysis";

interface SubjectDashboardProps {
  subjects: SubjectAnalysis[];
  summary?: {
    totalSubjects: number;
    averageScore: number;
    topSubject: SubjectAnalysis | null;
    weakestSubject: SubjectAnalysis | null;
  };
  onSelectSubject?: (subjectId: string) => void;
}

export default function SubjectDashboard({ subjects, summary, onSelectSubject }: SubjectDashboardProps) {
  // Prepare data for bar chart
  const chartData = subjects.map(subject => ({
    name: subject.subjectName.length > 20 
      ? subject.subjectName.substring(0, 20) + '...' 
      : subject.subjectName,
    fullName: subject.subjectName,
    score: subject.overallScore,
    level: subject.readinessLevel,
  }));

  // Color mapping for readiness levels
  const getColorForLevel = (level: string) => {
    switch (level) {
      case 'strong':
        return '#10b981'; // emerald-500
      case 'working':
        return '#f59e0b'; // amber-500
      case 'beginner':
        return '#ef4444'; // red-500
      default:
        return '#6b7280'; // slate-500
    }
  };

  // Sort by score for display
  const sortedSubjects = [...subjects].sort((a, b) => b.overallScore - a.overallScore);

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
            <div className="p-3 rounded-xl bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-sky)] text-white">
              <BarChart3 className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-2xl font-bold">Subject Analysis Summary</h3>
              <p className="text-sm text-slate-600">Overview of your academic performance</p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
              <div className="text-sm text-slate-600 mb-2">Total Subjects</div>
              <div className="text-3xl font-bold text-slate-900">{summary.totalSubjects}</div>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
              <div className="text-sm text-slate-600 mb-2">Average Score</div>
              <div className="text-3xl font-bold text-blue-600">{summary.averageScore}%</div>
            </div>
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-6 border border-emerald-200">
              <div className="text-sm text-slate-600 mb-2">Top Subject</div>
              <div className="text-lg font-bold text-emerald-600">
                {summary.topSubject?.subjectName || 'N/A'}
              </div>
              {summary.topSubject && (
                <div className="text-sm text-slate-600 mt-1">
                  {summary.topSubject.overallScore}%
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}

      {/* Subject Scores Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-3xl shadow-lg p-8 border border-[var(--color-border)]"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-400 text-white">
            <TrendingUp className="h-6 w-6" />
          </div>
          <div>
            <h3 className="text-2xl font-bold">Subject Scores</h3>
            <p className="text-sm text-slate-600">Performance across all subjects</p>
          </div>
        </div>

        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} layout="vertical">
              <XAxis type="number" domain={[0, 100]} />
              <YAxis 
                type="category" 
                dataKey="name" 
                width={150}
                tick={{ fill: '#0f172a', fontSize: 12 }}
              />
              <Tooltip
                formatter={(value: number | undefined) => value !== undefined ? [`${value}%`, 'Score'] : ['0%', 'Score']}
                labelFormatter={(label) => {
                  const data = chartData.find(d => d.name === label);
                  return data?.fullName || label;
                }}
                contentStyle={{
                  borderRadius: 12,
                  border: "1px solid #e2e8f0",
                  backgroundColor: "white",
                }}
              />
              <Bar dataKey="score" radius={[0, 8, 8, 0]}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={getColorForLevel(entry.level)} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Legend */}
        <div className="flex items-center justify-center gap-6 mt-6">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-emerald-500"></div>
            <span className="text-sm text-slate-600">Strong (≥70%)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-amber-500"></div>
            <span className="text-sm text-slate-600">Working (40-69%)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-red-500"></div>
            <span className="text-sm text-slate-600">Beginner (&lt;40%)</span>
          </div>
        </div>
      </motion.div>

      {/* Individual Subject Cards */}
      <div className="grid md:grid-cols-2 gap-6">
        {sortedSubjects.map((subject, idx) => (
          <motion.div
            key={subject.subjectId}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 + idx * 0.05 }}
            className={`bg-white rounded-3xl shadow-lg p-6 border border-[var(--color-border)] ${
              onSelectSubject ? 'cursor-pointer hover:shadow-xl transition-shadow' : ''
            }`}
            onClick={() => onSelectSubject?.(subject.subjectId)}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div
                  className={`p-2 rounded-xl ${
                    subject.readinessLevel === 'strong'
                      ? 'bg-emerald-100 text-emerald-600'
                      : subject.readinessLevel === 'working'
                      ? 'bg-amber-100 text-amber-600'
                      : 'bg-red-100 text-red-600'
                  }`}
                >
                  <BookOpen className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-slate-900">{subject.subjectName}</h4>
                  <div className="text-sm text-slate-600">
                    {subject.conceptCount} concepts
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div
                  className={`text-3xl font-bold ${
                    subject.readinessLevel === 'strong'
                      ? 'text-emerald-600'
                      : subject.readinessLevel === 'working'
                      ? 'text-amber-600'
                      : 'text-red-600'
                  }`}
                >
                  {subject.overallScore}%
                </div>
                <div className="text-xs text-slate-600 uppercase">
                  {subject.readinessLevel}
                </div>
              </div>
            </div>

            {subject.description && (
              <p className="text-sm text-slate-700 mb-4">{subject.description}</p>
            )}

            {/* Strengths */}
            {subject.strengths && subject.strengths.length > 0 && (
              <div className="mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  <div className="font-semibold text-sm text-slate-900">Strengths</div>
                </div>
                <ul className="space-y-1">
                  {subject.strengths.slice(0, 3).map((strength, i) => (
                    <li key={i} className="text-sm text-slate-700 flex items-start gap-2">
                      <span className="text-emerald-500 mt-1">•</span>
                      <span>{strength}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Improvement Areas */}
            {subject.improvementAreas && subject.improvementAreas.length > 0 && (
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <AlertCircle className="h-4 w-4 text-amber-500" />
                  <div className="font-semibold text-sm text-slate-900">Improvement Areas</div>
                </div>
                <ul className="space-y-1">
                  {subject.improvementAreas.slice(0, 3).map((area, i) => (
                    <li key={i} className="text-sm text-slate-700 flex items-start gap-2">
                      <span className="text-amber-500 mt-1">•</span>
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Concept Breakdown Preview */}
            {subject.conceptBreakdown && subject.conceptBreakdown.length > 0 && (
              <div className="mt-4 pt-4 border-t border-slate-200">
                <div className="text-xs font-semibold text-slate-600 mb-2">Top Concepts</div>
                <div className="flex flex-wrap gap-2">
                  {subject.conceptBreakdown.slice(0, 3).map((concept, i) => (
                    <div
                      key={i}
                      className="px-2 py-1 bg-slate-100 text-slate-700 text-xs rounded-full"
                    >
                      {concept.conceptName}: {Math.round(concept.score)}%
                    </div>
                  ))}
                  {subject.conceptBreakdown.length > 3 && (
                    <div className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-full">
                      +{subject.conceptBreakdown.length - 3} more
                    </div>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}




