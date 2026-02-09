/**
 * Subject Readiness Overview Component
 * 
 * Displays subjects in the Academic Readiness Overview format (donut charts)
 * Replaces the general academic indices with branch/year-specific subjects
 */

"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { SubjectAnalysis } from "@/lib/analytics/academicAnalysis/subjectAnalysis";

interface SubjectReadinessOverviewProps {
  subjects: SubjectAnalysis[];
  branch?: string;
  year?: number;
}

export default function SubjectReadinessOverview({ 
  subjects, 
  branch, 
  year 
}: SubjectReadinessOverviewProps) {
  // Readiness level colors matching the design
  const READINESS_COLORS = {
    beginner: '#f59e0b',      // amber-500 (orange)
    working: '#0ea5e9',       // sky-500 (blue)
    strong: '#10b981',        // emerald-500 (green/teal)
  };

  const badgeColors = {
    beginner: 'from-[var(--color-amber)] to-[var(--color-sunset)]',
    working: 'from-[var(--color-sky)] to-cyan-500',
    strong: 'from-[var(--color-mint)] to-emerald-500',
  };

  // Transform subjects to pie chart data
  const subjectPieData = subjects.map((subject, idx) => {
    // Format subject name - use short name or abbreviation
    let displayName = subject.subjectName;
    
    // Create abbreviations for common subjects
    const abbreviations: Record<string, string> = {
      'Data Structures & Algorithms': 'DSA',
      'Object-Oriented Programming': 'OOP',
      'Database Management Systems': 'DBMS',
      'Operating Systems': 'OS',
      'Computer Networks': 'CN',
      'Machine Learning Basics': 'ML',
      'System Design': 'System Design',
      'Strength of Materials': 'SOM',
      'Electrical Machines': 'Machines',
      'Power Systems Basics': 'Power Systems',
      'Control Systems': 'Control Systems',
      'Advanced Power Systems': 'Power Systems',
      'Analog Electronics': 'Analog Electronics',
      'Digital Electronics': 'Digital Electronics',
      'Signals & Systems': 'Signals & Systems',
      'Communication Systems': 'Comm Systems',
      'VLSI Design': 'VLSI',
      'Wireless Communication': 'Wireless',
    };
    
    displayName = abbreviations[subject.subjectName] || subject.subjectName;
    
    return {
      name: displayName,
      fullName: subject.subjectName,
      value: Math.round(subject.overallScore),
      fullValue: subject.overallScore,
      readinessLevel: subject.readinessLevel,
      description: subject.description || `Performance in ${subject.subjectName}`,
      tooltip: subject.description || `Your readiness level for ${subject.subjectName}`,
      color: READINESS_COLORS[subject.readinessLevel],
      subjectId: subject.subjectId,
    };
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="bg-white rounded-3xl shadow-lg p-8 border border-[var(--color-border)]"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 rounded-xl bg-gradient-to-r from-[var(--color-mint)] to-[var(--color-electric)] text-white">
          <GraduationCap className="h-6 w-6" />
        </div>
        <div>
          <h3 className="text-2xl font-bold">Academic Readiness Overview</h3>
          <p className="text-sm text-slate-600">
            {branch && year 
              ? `${branch} Year ${year} subjects - Performance across key areas`
              : 'Subject-wise performance and readiness levels'}
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {subjectPieData.map((data, idx) => (
          <motion.div
            key={data.subjectId}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 + idx * 0.1, duration: 0.3 }}
            className="bg-slate-50 p-6 rounded-3xl shadow-md border border-[var(--color-border)]"
          >
            {/* Pie Chart */}
            <div className="h-64 w-full mb-4 relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={[
                      { name: 'Score', value: data.value },
                      { name: 'Remaining', value: 100 - data.value }
                    ]}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    startAngle={90}
                    endAngle={-270}
                    dataKey="value"
                  >
                    <Cell fill={data.color} />
                    <Cell fill="#e2e8f0" />
                  </Pie>
                  <Tooltip
                    formatter={(value: number | undefined) => value !== undefined ? `${value}%` : '0%'}
                    contentStyle={{ 
                      borderRadius: 12, 
                      border: "1px solid #e2e8f0",
                      backgroundColor: "white"
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              {/* Center Label */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="text-center">
                  <div className="text-3xl font-bold" style={{ color: data.color }}>
                    {data.value}%
                  </div>
                </div>
              </div>
            </div>
            
            {/* Title, Badge, and Description */}
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-2 flex-wrap">
                <h4 className="font-semibold text-slate-900">{data.name}</h4>
                <span className={`px-2 py-1 text-xs font-semibold rounded-full bg-gradient-to-r ${badgeColors[data.readinessLevel]} text-white`}>
                  {data.readinessLevel.charAt(0).toUpperCase() + data.readinessLevel.slice(1)}
                </span>
              </div>
              <p className="text-sm text-slate-600 mb-2">{data.description}</p>
              {data.tooltip && (
                <p className="text-xs text-slate-500 italic">
                  {data.tooltip}
                </p>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}




