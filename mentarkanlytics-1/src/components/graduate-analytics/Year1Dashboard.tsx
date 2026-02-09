/**
 * Year 1 Dashboard Component
 * 
 * Displays Year 1 specific analytics:
 * - Subject exploration (interest/disinterest)
 * - Engineering test study strategy
 * - Score improvement plan
 * - Subject options & study plans
 */

"use client";

import { motion } from "framer-motion";
import { BookOpen, TrendingUp, Target, Calendar, CheckCircle2, AlertCircle, Lightbulb } from "lucide-react";
import { Year1Suggestions } from "@/lib/analytics/aiSuggestions/year1Suggestions";

interface Year1DashboardProps {
  suggestions: Year1Suggestions;
}

export default function Year1Dashboard({ suggestions }: Year1DashboardProps) {
  return (
    <div className="space-y-8">
      {/* Subject Exploration */}
      {suggestions.subjectExploration && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-lg p-8 border border-[var(--color-border)]"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-400 text-white">
              <BookOpen className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-2xl font-bold">Subject Exploration</h3>
              <p className="text-sm text-slate-600">Discover subjects aligned with your cognitive profile</p>
            </div>
          </div>

          {suggestions.subjectExploration.explanation && (
            <p className="text-slate-700 mb-6">{suggestions.subjectExploration.explanation}</p>
          )}

          {/* Recommended Subjects */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            {suggestions.subjectExploration.recommendedSubjects?.map((subject, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border border-blue-200"
              >
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-bold text-lg text-slate-900">{subject.name}</h4>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-blue-600">{subject.interestScore}%</div>
                    <div className="text-xs text-slate-600">Interest</div>
                  </div>
                </div>
                <p className="text-sm text-slate-700 mb-3">{subject.reason}</p>
                {subject.cognitiveAlignment && subject.cognitiveAlignment.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {subject.cognitiveAlignment.map((alignment, i) => (
                      <span
                        key={i}
                        className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full"
                      >
                        {alignment.replace(/_/g, ' ')}
                      </span>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Disinterested Subjects */}
          {suggestions.subjectExploration.disinterestedSubjects &&
            suggestions.subjectExploration.disinterestedSubjects.length > 0 && (
              <div className="mt-6">
                <h4 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                  <AlertCircle className="h-5 w-5 text-amber-500" />
                  Subjects to Approach Cautiously
                </h4>
                <div className="grid md:grid-cols-2 gap-3">
                  {suggestions.subjectExploration.disinterestedSubjects.map((subject, idx) => (
                    <div
                      key={idx}
                      className="bg-amber-50 rounded-xl p-4 border border-amber-200"
                    >
                      <div className="font-semibold text-slate-900 mb-1">{subject.name}</div>
                      <div className="text-sm text-slate-700">{subject.reason}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
        </motion.div>
      )}

      {/* Engineering Test Study Strategy */}
      {suggestions.engineeringTestStudyStrategy && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-3xl shadow-lg p-8 border border-[var(--color-border)]"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-400 text-white">
              <Calendar className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-2xl font-bold">Engineering Test Study Strategy</h3>
              <p className="text-sm text-slate-600">Personalized study plan based on your cognitive profile</p>
            </div>
          </div>

          <div className="mb-6">
            <div className="bg-purple-50 rounded-xl p-4 mb-4">
              <div className="font-semibold text-slate-900 mb-2">Recommended Study Method</div>
              <div className="text-slate-700">{suggestions.engineeringTestStudyStrategy.studyMethod}</div>
            </div>

            {suggestions.engineeringTestStudyStrategy.explanation && (
              <p className="text-slate-700 mb-4">{suggestions.engineeringTestStudyStrategy.explanation}</p>
            )}
          </div>

          {/* Timeline Options */}
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
              <div className="font-semibold text-slate-900 mb-2">3-Month Plan</div>
              <div className="text-sm text-slate-700">
                {suggestions.engineeringTestStudyStrategy.timeline?.threeMonth}
              </div>
            </div>
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
              <div className="font-semibold text-slate-900 mb-2">6-Month Plan</div>
              <div className="text-sm text-slate-700">
                {suggestions.engineeringTestStudyStrategy.timeline?.sixMonth}
              </div>
            </div>
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
              <div className="font-semibold text-slate-900 mb-2">1-Year Plan</div>
              <div className="text-sm text-slate-700">
                {suggestions.engineeringTestStudyStrategy.timeline?.oneYear}
              </div>
            </div>
          </div>

          {/* Weekly Schedule */}
          {suggestions.engineeringTestStudyStrategy.weeklySchedule && (
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
              <div className="font-semibold text-slate-900 mb-3">Weekly Schedule</div>
              <div className="text-sm text-slate-700 mb-4">
                {suggestions.engineeringTestStudyStrategy.weeklySchedule.structure}
              </div>
              {suggestions.engineeringTestStudyStrategy.weeklySchedule.subjects &&
                suggestions.engineeringTestStudyStrategy.weeklySchedule.subjects.length > 0 && (
                  <div className="space-y-2">
                    {suggestions.engineeringTestStudyStrategy.weeklySchedule.subjects.map((subject, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between bg-white rounded-lg p-3"
                      >
                        <div>
                          <div className="font-medium text-slate-900">{subject.subject}</div>
                          <div className="text-xs text-slate-600">
                            Priority:{" "}
                            <span
                              className={`font-semibold ${
                                subject.priority === "high"
                                  ? "text-red-600"
                                  : subject.priority === "medium"
                                  ? "text-amber-600"
                                  : "text-blue-600"
                              }`}
                            >
                              {subject.priority.toUpperCase()}
                            </span>
                          </div>
                        </div>
                        <div className="text-lg font-bold text-purple-600">{subject.hours}h</div>
                      </div>
                    ))}
                  </div>
                )}
            </div>
          )}

          {suggestions.engineeringTestStudyStrategy.revisionSchedule && (
            <div className="mt-4 bg-blue-50 rounded-xl p-4 border border-blue-200">
              <div className="font-semibold text-slate-900 mb-2">Revision Schedule</div>
              <div className="text-sm text-slate-700">
                {suggestions.engineeringTestStudyStrategy.revisionSchedule}
              </div>
            </div>
          )}
        </motion.div>
      )}

      {/* Score Improvement Plan */}
      {suggestions.scoreImprovementPlan && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-3xl shadow-lg p-8 border border-[var(--color-border)]"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 text-white">
              <Target className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-2xl font-bold">Score Improvement Plan</h3>
              <p className="text-sm text-slate-600">Actionable steps to improve your engineering scores</p>
            </div>
          </div>

          {/* Score Comparison */}
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
              <div className="text-sm text-slate-600 mb-2">Current Estimated Score</div>
              <div className="text-4xl font-bold text-slate-900">
                {suggestions.scoreImprovementPlan.currentEstimatedScore}%
              </div>
            </div>
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-6 border border-emerald-200">
              <div className="text-sm text-slate-600 mb-2">Target Score</div>
              <div className="text-4xl font-bold text-emerald-600">
                {suggestions.scoreImprovementPlan.targetScore}%
              </div>
            </div>
          </div>

          {/* Improvement Areas */}
          {suggestions.scoreImprovementPlan.improvementAreas &&
            suggestions.scoreImprovementPlan.improvementAreas.length > 0 && (
              <div className="space-y-4 mb-6">
                <h4 className="font-semibold text-slate-900">Key Improvement Areas</h4>
                {suggestions.scoreImprovementPlan.improvementAreas.map((area, idx) => (
                  <div key={idx} className="bg-blue-50 rounded-xl p-5 border border-blue-200">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="font-semibold text-slate-900 mb-1">{area.area}</div>
                        <div className="text-sm text-slate-600">Current: {area.currentLevel}</div>
                      </div>
                      <CheckCircle2 className="h-5 w-5 text-blue-500 flex-shrink-0" />
                    </div>
                    {area.actionItems && area.actionItems.length > 0 && (
                      <ul className="space-y-2">
                        {area.actionItems.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                            <Lightbulb className="h-4 w-4 text-amber-500 mt-0.5 flex-shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            )}

          {suggestions.scoreImprovementPlan.timeline && (
            <div className="bg-amber-50 rounded-xl p-4 border border-amber-200">
              <div className="font-semibold text-slate-900 mb-2">Improvement Timeline</div>
              <div className="text-sm text-slate-700">{suggestions.scoreImprovementPlan.timeline}</div>
            </div>
          )}

          {suggestions.scoreImprovementPlan.explanation && (
            <p className="text-slate-700 mt-4">{suggestions.scoreImprovementPlan.explanation}</p>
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
              <h3 className="text-2xl font-bold">Year 1 Focus Areas</h3>
              <p className="text-sm text-slate-600">Guidance tailored for your first year</p>
            </div>
          </div>

          {suggestions.yearSpecificGuidance.focusAreas && suggestions.yearSpecificGuidance.focusAreas.length > 0 && (
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              {suggestions.yearSpecificGuidance.focusAreas.map((area, idx) => (
                <div
                  key={idx}
                  className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4 border border-blue-200"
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

          {suggestions.yearSpecificGuidance.explanation && (
            <p className="text-slate-700 mt-4">{suggestions.yearSpecificGuidance.explanation}</p>
          )}
        </motion.div>
      )}
    </div>
  );
}




