/**
 * Year 4 Dashboard Component
 * 
 * Displays Year 4 specific analytics:
 * - Job security analysis
 * - Job preparation study plan
 * - Interview readiness
 * - Masters program analysis
 * - Further studies pathway
 */

"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Target, TrendingUp, CheckCircle2, ArrowRight } from "lucide-react";
import { Year4Suggestions } from "@/lib/analytics/aiSuggestions/year4Suggestions";

interface Year4DashboardProps {
  suggestions: Year4Suggestions;
}

export default function Year4Dashboard({ suggestions }: Year4DashboardProps) {
  return (
    <div className="space-y-8">
      {/* Job Security Analysis */}
      {suggestions.jobSecurityAnalysis && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-lg p-8 border border-[var(--color-border)]"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 text-white">
              <Briefcase className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-2xl font-bold">Job Market Readiness</h3>
              <p className="text-sm text-slate-600">Assess your readiness for the job market</p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-6 border border-emerald-200 mb-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-slate-600 mb-2">Job Market Readiness Score</div>
                <div className="text-4xl font-bold text-emerald-600">
                  {suggestions.jobSecurityAnalysis.readinessScore}%
                </div>
              </div>
              <Target className="h-16 w-16 text-emerald-300" />
            </div>
          </div>

          {suggestions.jobSecurityAnalysis.industryAlignment && (
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <div className="bg-green-50 rounded-xl p-4 border border-green-200">
                <div className="font-semibold text-slate-900 mb-2">Aligned Skills</div>
                <ul className="space-y-1">
                  {suggestions.jobSecurityAnalysis.industryAlignment.aligned?.slice(0, 3).map((skill, i) => (
                    <li key={i} className="text-sm text-slate-700 flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-500 flex-shrink-0" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-amber-50 rounded-xl p-4 border border-amber-200">
                <div className="font-semibold text-slate-900 mb-2">Partially Aligned</div>
                <ul className="space-y-1">
                  {suggestions.jobSecurityAnalysis.industryAlignment.partiallyAligned?.slice(0, 3).map((skill, i) => (
                    <li key={i} className="text-sm text-slate-700 flex items-center gap-2">
                      <Target className="h-4 w-4 text-amber-500 flex-shrink-0" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-red-50 rounded-xl p-4 border border-red-200">
                <div className="font-semibold text-slate-900 mb-2">Skill Gaps</div>
                <ul className="space-y-1">
                  {suggestions.jobSecurityAnalysis.industryAlignment.gaps?.slice(0, 3).map((skill, i) => (
                    <li key={i} className="text-sm text-slate-700 flex items-center gap-2">
                      <ArrowRight className="h-4 w-4 text-red-500 flex-shrink-0" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {suggestions.jobSecurityAnalysis.explanation && (
            <p className="text-slate-700">{suggestions.jobSecurityAnalysis.explanation}</p>
          )}
        </motion.div>
      )}

      {/* Interview Readiness */}
      {suggestions.interviewReadiness && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-3xl shadow-lg p-8 border border-[var(--color-border)]"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-400 text-white">
              <Target className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-2xl font-bold">Interview Readiness</h3>
              <p className="text-sm text-slate-600">Comprehensive interview preparation</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
              <div className="text-sm text-slate-600 mb-2">Technical Readiness</div>
              <div className="text-4xl font-bold text-blue-600 mb-4">
                {suggestions.interviewReadiness.technicalReadiness.score}%
              </div>
              {suggestions.interviewReadiness.technicalReadiness.strengths &&
                suggestions.interviewReadiness.technicalReadiness.strengths.length > 0 && (
                  <div>
                    <div className="text-xs font-semibold text-slate-600 mb-2">Strengths</div>
                    <div className="space-y-1">
                      {suggestions.interviewReadiness.technicalReadiness.strengths.slice(0, 3).map((strength, i) => (
                        <div key={i} className="text-sm text-slate-700 flex items-center gap-2">
                          <CheckCircle2 className="h-3 w-3 text-green-500 flex-shrink-0" />
                          <span>{strength}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
            </div>
            <div className="bg-purple-50 rounded-xl p-6 border border-purple-200">
              <div className="text-sm text-slate-600 mb-2">Behavioral Readiness</div>
              <div className="text-4xl font-bold text-purple-600 mb-4">
                {suggestions.interviewReadiness.behavioralReadiness.score}%
              </div>
              {suggestions.interviewReadiness.behavioralReadiness.competencies &&
                suggestions.interviewReadiness.behavioralReadiness.competencies.length > 0 && (
                  <div>
                    <div className="text-xs font-semibold text-slate-600 mb-2">Competencies</div>
                    <div className="space-y-1">
                      {suggestions.interviewReadiness.behavioralReadiness.competencies.slice(0, 3).map((comp, i) => (
                        <div key={i} className="text-sm text-slate-700 flex items-center gap-2">
                          <CheckCircle2 className="h-3 w-3 text-purple-500 flex-shrink-0" />
                          <span>{comp}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
            </div>
          </div>
        </motion.div>
      )}

      {/* Masters Program Analysis */}
      {suggestions.mastersProgramAnalysis && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-3xl shadow-lg p-8 border border-[var(--color-border)]"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-400 text-white">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-2xl font-bold">Masters Program Analysis</h3>
              <p className="text-sm text-slate-600">Should you pursue further studies?</p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-200 mb-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-slate-600 mb-2">Masters Readiness Score</div>
                <div className="text-4xl font-bold text-indigo-600">
                  {suggestions.mastersProgramAnalysis.readinessScore}%
                </div>
              </div>
              <GraduationCap className="h-16 w-16 text-indigo-300" />
            </div>
          </div>

          {suggestions.mastersProgramAnalysis.recommendedPrograms &&
            suggestions.mastersProgramAnalysis.recommendedPrograms.length > 0 && (
              <div className="space-y-4">
                <div className="font-semibold text-slate-900 mb-3">Recommended Programs</div>
                {suggestions.mastersProgramAnalysis.recommendedPrograms.map((program, idx) => (
                  <div key={idx} className="bg-slate-50 rounded-xl p-5 border border-slate-200">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="font-semibold text-lg text-slate-900">{program.program}</div>
                        <div className="text-sm text-slate-600">{program.institutionType}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-indigo-600">{program.fitScore}%</div>
                        <div className="text-xs text-slate-600">Fit Score</div>
                      </div>
                    </div>
                    <div className="text-sm text-slate-700">{program.reason}</div>
                  </div>
                ))}
              </div>
            )}

          {suggestions.mastersProgramAnalysis.explanation && (
            <p className="text-slate-700 mt-4">{suggestions.mastersProgramAnalysis.explanation}</p>
          )}
        </motion.div>
      )}

      {/* Year-Specific Guidance */}
      {suggestions.yearSpecificGuidance && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-3xl shadow-lg p-8 border border-[var(--color-border)]"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-xl bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-sky)] text-white">
              <TrendingUp className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-2xl font-bold">Year 4 Focus Areas</h3>
              <p className="text-sm text-slate-600">Guidance tailored for your final year</p>
            </div>
          </div>

          {suggestions.yearSpecificGuidance.focusAreas && suggestions.yearSpecificGuidance.focusAreas.length > 0 && (
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              {suggestions.yearSpecificGuidance.focusAreas.map((area, idx) => (
                <div
                  key={idx}
                  className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-4 border border-emerald-200"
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




