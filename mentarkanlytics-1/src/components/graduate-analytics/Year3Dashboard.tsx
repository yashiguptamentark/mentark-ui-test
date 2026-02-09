/**
 * Year 3 Dashboard Component
 * 
 * Displays Year 3 specific analytics:
 * - Skill improvement
 * - Concept polishing
 * - Subject interest analysis
 * - Internship preparation
 */

"use client";

import { motion } from "framer-motion";
import { Briefcase, Target, TrendingUp, CheckCircle2, Lightbulb } from "lucide-react";
import { Year3Suggestions } from "@/lib/analytics/aiSuggestions/year3Suggestions";

interface Year3DashboardProps {
  suggestions: Year3Suggestions;
}

export default function Year3Dashboard({ suggestions }: Year3DashboardProps) {
  return (
    <div className="space-y-8">
      {/* Skill Improvement */}
      {suggestions.skillImprovement && (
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
              <h3 className="text-2xl font-bold">Skill Improvement</h3>
              <p className="text-sm text-slate-600">Identify and improve specific skills</p>
            </div>
          </div>

          {suggestions.skillImprovement.skillGapAnalysis && suggestions.skillImprovement.skillGapAnalysis.length > 0 && (
            <div className="space-y-4">
              {suggestions.skillImprovement.skillGapAnalysis.map((skill, idx) => (
                <div key={idx} className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-5 border border-indigo-200">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="font-semibold text-lg text-slate-900 mb-1">{skill.skill}</div>
                      <div className="text-sm text-slate-600">
                        {skill.currentLevel} → {skill.targetLevel}
                      </div>
                    </div>
                    <span className={`px-3 py-1 text-xs rounded-full font-semibold ${
                      skill.priority === 'high' ? 'bg-red-100 text-red-700' :
                      skill.priority === 'medium' ? 'bg-amber-100 text-amber-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {skill.priority.toUpperCase()} PRIORITY
                    </span>
                  </div>
                  {skill.improvementPlan && skill.improvementPlan.length > 0 && (
                    <ul className="space-y-2">
                      {skill.improvementPlan.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                          <CheckCircle2 className="h-4 w-4 text-indigo-500 mt-0.5 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          )}
        </motion.div>
      )}

      {/* Internship Preparation */}
      {suggestions.internshipPreparation && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-3xl shadow-lg p-8 border border-[var(--color-border)]"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 text-white">
              <Briefcase className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-2xl font-bold">Internship Preparation</h3>
              <p className="text-sm text-slate-600">Get ready for internship applications</p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-6 border border-emerald-200 mb-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-slate-600 mb-2">Internship Readiness Score</div>
                <div className="text-4xl font-bold text-emerald-600">
                  {suggestions.internshipPreparation.readinessScore}%
                </div>
              </div>
              <Target className="h-16 w-16 text-emerald-300" />
            </div>
          </div>

          {suggestions.internshipPreparation.requiredSkills && suggestions.internshipPreparation.requiredSkills.length > 0 && (
            <div className="space-y-4 mb-6">
              <div className="font-semibold text-slate-900">Required Skills Checklist</div>
              {suggestions.internshipPreparation.requiredSkills.map((skill, idx) => (
                <div key={idx} className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                  <div className="flex items-center justify-between mb-2">
                    <div className="font-semibold text-slate-900">{skill.skill}</div>
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      skill.status === 'strong' ? 'bg-green-100 text-green-700' :
                      skill.status === 'working' ? 'bg-amber-100 text-amber-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {skill.status.replace(/_/g, ' ').toUpperCase()}
                    </span>
                  </div>
                  {skill.actionItems && skill.actionItems.length > 0 && (
                    <ul className="space-y-1 mt-2">
                      {skill.actionItems.map((item, i) => (
                        <li key={i} className="text-sm text-slate-700 flex items-start gap-2">
                          <Lightbulb className="h-3 w-3 text-amber-500 mt-1 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          )}

          {suggestions.internshipPreparation.applicationStrategy && (
            <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
              <div className="font-semibold text-slate-900 mb-4">Application Strategy</div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <div className="text-sm font-semibold text-slate-700 mb-1">Company Targeting</div>
                  <div className="text-sm text-slate-600">{suggestions.internshipPreparation.applicationStrategy.companyTargeting}</div>
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-700 mb-1">Application Timeline</div>
                  <div className="text-sm text-slate-600">{suggestions.internshipPreparation.applicationStrategy.applicationTimeline}</div>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      )}

      {/* Year-Specific Guidance */}
      {suggestions.yearSpecificGuidance && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-3xl shadow-lg p-8 border border-[var(--color-border)]"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-xl bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-sky)] text-white">
              <TrendingUp className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-2xl font-bold">Year 3 Focus Areas</h3>
              <p className="text-sm text-slate-600">Guidance tailored for your third year</p>
            </div>
          </div>

          {suggestions.yearSpecificGuidance.focusAreas && suggestions.yearSpecificGuidance.focusAreas.length > 0 && (
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              {suggestions.yearSpecificGuidance.focusAreas.map((area, idx) => (
                <div
                  key={idx}
                  className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-4 border border-indigo-200"
                >
                  <div className="font-semibold text-slate-900">{area}</div>
                </div>
              ))}
            </div>
          )}

          {suggestions.yearSpecificGuidance.actionItems && suggestions.yearSpecificGuidance.actionItems.length > 0 && (
            <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
              <div className="font-semibold text-slate-900 mb-4">Action Items</div>
              <ul className="space-y-3">
                {suggestions.yearSpecificGuidance.actionItems.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
}




