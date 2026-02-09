/**
 * Year 2 Dashboard Component
 * 
 * Displays Year 2 specific analytics:
 * - Branch topic exploration
 * - Subject & concept exploration
 * - Interview preparation (early stage)
 */

"use client";

import { motion } from "framer-motion";
import { Compass, Briefcase, Target, CheckCircle2, ArrowRight } from "lucide-react";
import { Year2Suggestions } from "@/lib/analytics/aiSuggestions/year2Suggestions";

interface Year2DashboardProps {
  suggestions: Year2Suggestions;
}

export default function Year2Dashboard({ suggestions }: Year2DashboardProps) {
  return (
    <div className="space-y-8">
      {/* Branch Topic Exploration */}
      {suggestions.branchTopicExploration && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-lg p-8 border border-[var(--color-border)]"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-400 text-white">
              <Compass className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-2xl font-bold">Branch Topic Exploration</h3>
              <p className="text-sm text-slate-600">Explore topics within your selected branch</p>
            </div>
          </div>

          {suggestions.branchTopicExploration.explanation && (
            <p className="text-slate-700 mb-6">{suggestions.branchTopicExploration.explanation}</p>
          )}

          {/* Recommended Topics */}
          <div className="grid md:grid-cols-2 gap-6">
            {suggestions.branchTopicExploration.recommendedTopics?.map((topic, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-200"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="font-bold text-lg text-slate-900">{topic.topic}</h4>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        topic.difficultyLevel === 'beginner' ? 'bg-green-100 text-green-700' :
                        topic.difficultyLevel === 'intermediate' ? 'bg-amber-100 text-amber-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {topic.difficultyLevel}
                      </span>
                    </div>
                    <div className="text-sm text-slate-600 mb-3">Subject: {topic.subject}</div>
                    {topic.cognitiveAlignment && topic.cognitiveAlignment.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-4">
                        {topic.cognitiveAlignment.map((alignment, i) => (
                          <span
                            key={i}
                            className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full"
                          >
                            {alignment.replace(/_/g, ' ')}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Learning Path */}
                {topic.learningPath && topic.learningPath.length > 0 && (
                  <div className="border-t border-blue-200 pt-4">
                    <div className="text-xs font-semibold text-slate-600 mb-2">Learning Path</div>
                    <div className="flex flex-wrap gap-2">
                      {topic.learningPath.map((step, i) => (
                        <div key={i} className="flex items-center gap-1">
                          <span className="px-2 py-1 bg-white text-slate-700 text-xs rounded border border-blue-200">
                            {step}
                          </span>
                          {i < topic.learningPath!.length - 1 && (
                            <ArrowRight className="h-3 w-3 text-blue-400" />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Prerequisites */}
                {topic.prerequisites && topic.prerequisites.length > 0 && (
                  <div className="mt-3 text-xs text-slate-600">
                    <span className="font-semibold">Prerequisites: </span>
                    {topic.prerequisites.join(', ')}
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Exploration Map */}
          {suggestions.branchTopicExploration.explorationMap && (
            <div className="mt-6 bg-slate-50 rounded-xl p-6 border border-slate-200">
              <div className="font-semibold text-slate-900 mb-4">Exploration Map</div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <div className="text-sm font-semibold text-slate-700 mb-2">Subjects</div>
                  <div className="flex flex-wrap gap-2">
                    {suggestions.branchTopicExploration.explorationMap.subjects?.map((subject, i) => (
                      <span key={i} className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full">
                        {subject}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-700 mb-2">Key Concepts</div>
                  <div className="flex flex-wrap gap-2">
                    {suggestions.branchTopicExploration.explorationMap.concepts
                      ?.slice(0, 8)
                      .map((concept, i) => (
                        <span key={i} className="px-3 py-1 bg-indigo-100 text-indigo-700 text-sm rounded-full">
                          {concept.concept}
                        </span>
                      ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      )}

      {/* Interview Preparation */}
      {suggestions.interviewPreparation && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-3xl shadow-lg p-8 border border-[var(--color-border)]"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-400 text-white">
              <Briefcase className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-2xl font-bold">Interview Preparation (Early Stage)</h3>
              <p className="text-sm text-slate-600">Start preparing for technical interviews</p>
            </div>
          </div>

          {/* Readiness Score */}
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200 mb-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-slate-600 mb-2">Interview Readiness Score</div>
                <div className="text-4xl font-bold text-purple-600">
                  {suggestions.interviewPreparation.readinessScore}%
                </div>
              </div>
              <Target className="h-16 w-16 text-purple-300" />
            </div>
          </div>

          {suggestions.interviewPreparation.explanation && (
            <p className="text-slate-700 mb-6">{suggestions.interviewPreparation.explanation}</p>
          )}

          {/* Preparation Roadmap */}
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-slate-50 rounded-xl p-5 border border-slate-200">
              <div className="font-semibold text-slate-900 mb-3">6-Month Plan</div>
              <ul className="space-y-2">
                {suggestions.interviewPreparation.preparationRoadmap?.sixMonth?.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                    <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-slate-50 rounded-xl p-5 border border-slate-200">
              <div className="font-semibold text-slate-900 mb-3">1-Year Plan</div>
              <ul className="space-y-2">
                {suggestions.interviewPreparation.preparationRoadmap?.oneYear?.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                    <CheckCircle2 className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Core Topics */}
          {suggestions.interviewPreparation.coreTopics && suggestions.interviewPreparation.coreTopics.length > 0 && (
            <div className="mb-6">
              <div className="font-semibold text-slate-900 mb-3">Core Topics to Master</div>
              <div className="grid md:grid-cols-2 gap-3">
                {suggestions.interviewPreparation.coreTopics.map((topic, idx) => (
                  <div
                    key={idx}
                    className="bg-blue-50 rounded-xl p-4 border border-blue-200"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="font-semibold text-slate-900">{topic.topic}</div>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        topic.priority === 'high' ? 'bg-red-100 text-red-700' :
                        topic.priority === 'medium' ? 'bg-amber-100 text-amber-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {topic.priority.toUpperCase()}
                      </span>
                    </div>
                    <div className="text-sm text-slate-700">{topic.reason}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Practice Recommendations */}
          {suggestions.interviewPreparation.practiceRecommendations &&
            suggestions.interviewPreparation.practiceRecommendations.length > 0 && (
              <div className="mb-6">
                <div className="font-semibold text-slate-900 mb-3">Practice Recommendations</div>
                <ul className="space-y-2">
                  {suggestions.interviewPreparation.practiceRecommendations.map((rec, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-slate-700 bg-amber-50 rounded-lg p-3 border border-amber-200">
                      <Target className="h-4 w-4 text-amber-500 mt-0.5 flex-shrink-0" />
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

          {/* Mock Interview Schedule */}
          {suggestions.interviewPreparation.mockInterviewSchedule &&
            suggestions.interviewPreparation.mockInterviewSchedule.length > 0 && (
              <div className="bg-purple-50 rounded-xl p-5 border border-purple-200">
                <div className="font-semibold text-slate-900 mb-3">Mock Interview Schedule</div>
                <ul className="space-y-2">
                  {suggestions.interviewPreparation.mockInterviewSchedule.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-slate-700">
                      <CheckCircle2 className="h-4 w-4 text-purple-500 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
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
              <Target className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-2xl font-bold">Year 2 Focus Areas</h3>
              <p className="text-sm text-slate-600">Guidance tailored for your second year</p>
            </div>
          </div>

          {suggestions.yearSpecificGuidance.focusAreas && suggestions.yearSpecificGuidance.focusAreas.length > 0 && (
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              {suggestions.yearSpecificGuidance.focusAreas.map((area, idx) => (
                <div
                  key={idx}
                  className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-200"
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




