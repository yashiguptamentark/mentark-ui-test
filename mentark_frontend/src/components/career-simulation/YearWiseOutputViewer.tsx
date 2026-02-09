/**
 * Year-Wise Output Viewer
 * 
 * Renders year-specific career path output (Year 1-4).
 * Each year has distinct output structure following the year-wise strategy.
 */

"use client";

import { YearWiseOutput, Year1ExplorationOutput, Year2SkillBuildingOutput, Year3InternshipOutput, Year4CareerCommitmentOutput } from "@/lib/career-paths/yearWiseOutputTypes";

interface YearWiseOutputViewerProps {
  yearWiseOutput: YearWiseOutput;
}

export function YearWiseOutputViewer({ yearWiseOutput }: YearWiseOutputViewerProps) {
  // Route to year-specific renderer
  switch (yearWiseOutput.mode) {
    case 'exploration':
      return <Year1Viewer output={yearWiseOutput as Year1ExplorationOutput} />;
    case 'skill_building':
      return <Year2Viewer output={yearWiseOutput as Year2SkillBuildingOutput} />;
    case 'pre_professional':
      return <Year3Viewer output={yearWiseOutput as Year3InternshipOutput} />;
    case 'career_commitment':
      return <Year4Viewer output={yearWiseOutput as Year4CareerCommitmentOutput} />;
    default:
      return null;
  }
}

/**
 * Year 1: Exploration Mode Viewer
 */
function Year1Viewer({ output }: { output: Year1ExplorationOutput }) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-8 border border-slate-200">
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-slate-900 mb-2">
          Exploration Track: {output.domain_track.domain_name}
        </h2>
        <p className="text-lg text-slate-600">{output.domain_track.domain_description}</p>
      </div>

      <div className="space-y-6">
        {/* Corporate Roles Section */}
        <div>
          <h3 className="text-xl font-semibold text-slate-800 mb-4">Corporate Roles in This Domain</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {output.domain_track.corporate_roles.map((role, index) => (
              <div key={index} className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                <h4 className="font-semibold text-slate-900 mb-2">{role.role_title}</h4>
                <p className="text-sm text-slate-700 mb-3">{role.role_description}</p>
                <div className="flex flex-wrap gap-2">
                  {role.general_skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Subjects to Explore */}
        <div>
          <h3 className="text-xl font-semibold text-slate-800 mb-4">What to Explore in the Next 12 Months</h3>
          <div className="flex flex-wrap gap-2">
            {output.domain_track.subjects_to_explore.map((subject, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-lg text-sm font-medium"
              >
                {subject}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Year 2: Skill-Building Mode Viewer
 */
function Year2Viewer({ output }: { output: Year2SkillBuildingOutput }) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-8 border border-slate-200">
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-slate-900 mb-2">
          Skill Development Direction: {output.skill_direction.direction_name}
        </h2>
        <p className="text-lg text-slate-600">{output.skill_direction.direction_description}</p>
      </div>

      <div className="space-y-6">
        {/* Project Suggestions */}
        <div>
          <h3 className="text-xl font-semibold text-slate-800 mb-4">Project Suggestions</h3>
          <div className="space-y-4">
            {output.skill_direction.project_suggestions.map((project, index) => (
              <div key={index} className="p-5 rounded-lg bg-slate-50 border border-slate-200">
                <h4 className="font-semibold text-slate-900 mb-2">{project.project_type}</h4>
                <p className="text-sm text-slate-700 mb-3">{project.project_description}</p>
                <div className="text-xs text-slate-600">
                  <div className="mb-1">
                    <span className="font-medium">Aligned with:</span> Academic: {project.aligned_with.academic_performance.join(', ') || 'N/A'}
                  </div>
                  <div>
                    Cognitive: {project.aligned_with.cognitive_strengths.join(', ') || 'N/A'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tools to Practice */}
        <div>
          <h3 className="text-xl font-semibold text-slate-800 mb-4">Tools & Technologies to Practice</h3>
          <div className="flex flex-wrap gap-2">
            {output.skill_direction.tools_to_practice.map((tool, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-purple-100 text-purple-700 rounded-lg text-sm font-medium"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Year 3: Pre-Professional Mode Viewer
 */
function Year3Viewer({ output }: { output: Year3InternshipOutput }) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-8 border border-slate-200">
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-slate-900 mb-2">
          Internship Preparation: {output.internship_direction.internship_role_category}
        </h2>
        <p className="text-lg text-slate-600">{output.internship_direction.company_type_context}</p>
      </div>

      <div className="space-y-6">
        {/* Skill Readiness Checklist */}
        <div>
          <h3 className="text-xl font-semibold text-slate-800 mb-4">Skill Readiness Checklist</h3>
          <div className="space-y-3">
            {output.internship_direction.skill_readiness_checklist.map((skill, index) => (
              <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-slate-50 border border-slate-200">
                <span className="font-medium text-slate-900">{skill.skill_area}</span>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    skill.readiness_level === 'strong'
                      ? 'bg-green-100 text-green-700'
                      : skill.readiness_level === 'ready'
                      ? 'bg-blue-100 text-blue-700'
                      : 'bg-yellow-100 text-yellow-700'
                  }`}
                >
                  {skill.readiness_level.charAt(0).toUpperCase() + skill.readiness_level.slice(1)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Preparation Focus */}
        <div className="p-5 rounded-lg bg-blue-50 border border-blue-200">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">What This Prepares You For</h3>
          <p className="text-blue-800">{output.internship_direction.preparation_focus}</p>
        </div>
      </div>
    </div>
  );
}

/**
 * Year 4: Career Commitment Mode Viewer
 */
function Year4Viewer({ output }: { output: Year4CareerCommitmentOutput }) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-8 border border-slate-200">
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-slate-900 mb-2">
          Your Career Path: {output.career_path.final_role_path}
        </h2>
      </div>

      <div className="space-y-6">
        {/* Promotion Ladder */}
        <div>
          <h3 className="text-xl font-semibold text-slate-800 mb-4">Your Career Trajectory</h3>
          <div className="space-y-4">
            {output.career_path.promotion_ladder.map((stage, index) => (
              <div key={index} className="flex items-center gap-4 p-5 rounded-lg bg-slate-50 border border-slate-200">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold">
                  {stage.stage + 1}
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-slate-900">{stage.role_title}</h4>
                  <p className="text-sm text-slate-600">{stage.typical_timeline}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Work-Life Context */}
        <div className="p-5 rounded-lg bg-emerald-50 border border-emerald-200">
          <h3 className="text-lg font-semibold text-emerald-900 mb-2">Work-Life & Stability</h3>
          <p className="text-emerald-800">{output.career_path.work_life_context}</p>
        </div>

        {/* Next 12 Months */}
        <div>
          <h3 className="text-xl font-semibold text-slate-800 mb-4">Next 12 Months</h3>
          <div className="space-y-2">
            {output.career_path.next_12_month_focus.map((focus, index) => (
              <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-blue-50 border border-blue-200">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500 text-white flex items-center justify-center text-sm font-bold mt-0.5">
                  {index + 1}
                </span>
                <span className="text-blue-900">{focus}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}


