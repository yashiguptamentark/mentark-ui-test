/**
 * COMPOSED OUTPUT VIEWER
 * 
 * Main component for rendering the entire composed output.
 */

"use client";

import { ComposedOutput } from "@/lib/composition/types";
import { TrajectoryViewer } from "./TrajectoryViewer";
import { EnvironmentViewer } from "./EnvironmentViewer";
import { PhaseTimelineViewer } from "./PhaseTimelineViewer";
import { ExplanationViewer } from "./ExplanationViewer";
import { IndicesRadarChart } from "./IndicesRadarChart";
import { AcademicIndicesBarChart } from "./AcademicIndicesBarChart";
import { AcademicReadinessProfile } from "./AcademicReadinessProfile";
import { PsychologicalCapabilityProfile } from "./PsychologicalCapabilityProfile";
import { CareerAlignmentSummary } from "./CareerAlignmentSummary";
import { HistoricalComparison } from "./HistoricalComparison";
import { YearWiseOutputViewer } from "./YearWiseOutputViewer";

interface ComposedOutputViewerProps {
  output: ComposedOutput;
  psychologicalIndices?: Array<{ index_name: string; value: number }>;
  academicIndices?: Array<{ index_name: string; value: number }>;
  userId?: string | null;
}

export function ComposedOutputViewer({ 
  output, 
  psychologicalIndices = [],
  academicIndices = [],
  userId = null
}: ComposedOutputViewerProps) {
  // Validate indices are in [0, 1] range
  const validateIndices = (indices: Array<{ value: number }>) => {
    return indices.every(idx => idx.value >= 0 && idx.value <= 1);
  };

  const hasValidPsychological = psychologicalIndices.length > 0 && validateIndices(psychologicalIndices);
  const hasValidAcademic = academicIndices.length > 0 && validateIndices(academicIndices);

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow p-6">
          <h1 className="text-3xl font-bold mb-2">Career Simulation Results</h1>
          <p className="text-slate-600">
            Version {output.version} • Generated {new Date(output.composition_metadata.composed_at).toLocaleDateString()}
          </p>
        </div>

        {/* Summary */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Summary</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <div className="text-sm text-slate-600">Trajectories</div>
              <div className="text-2xl font-bold">{output.presentation.summary.trajectories_count}</div>
            </div>
            <div>
              <div className="text-sm text-slate-600">Environments</div>
              <div className="text-2xl font-bold">{output.presentation.summary.environments_count}</div>
            </div>
            <div>
              <div className="text-sm text-slate-600">Phases Analyzed</div>
              <div className="text-2xl font-bold">{output.presentation.summary.phases_analyzed}</div>
            </div>
            <div>
              <div className="text-sm text-slate-600">Has Explanations</div>
              <div className="text-2xl font-bold">{output.presentation.summary.has_explanations ? 'Yes' : 'No'}</div>
            </div>
          </div>
        </div>

        {/* Year-Wise Output (if available) - Show prominently at top */}
        {output.year_wise_output && (
          <YearWiseOutputViewer yearWiseOutput={output.year_wise_output} />
        )}

        {/* Safety Annotations */}
        {output.explanation_data?.safety_annotations && output.explanation_data.safety_annotations.length > 0 && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <h3 className="font-semibold text-yellow-800 mb-2">Important Notes</h3>
            <ul className="list-disc list-inside space-y-1 text-sm text-yellow-700">
              {output.explanation_data.safety_annotations.map((annotation, index) => (
                <li key={index}>{annotation}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Visual Analytics Section */}
        {(hasValidPsychological || hasValidAcademic) && (
          <div className="space-y-8">
            <h2 className="text-2xl font-bold text-slate-900">Analytics</h2>
            
            {/* Charts */}
            <div className="grid md:grid-cols-2 gap-8">
              {hasValidPsychological && hasValidAcademic && (
                <IndicesRadarChart
                  psychologicalIndices={psychologicalIndices}
                  academicIndices={academicIndices}
                />
              )}
              {hasValidAcademic && (
                <AcademicIndicesBarChart academicIndices={academicIndices} />
              )}
            </div>
          </div>
        )}

        {/* Career Alignment Summary */}
        <CareerAlignmentSummary composedOutput={output} />

        {/* Academic Readiness Profile */}
        {hasValidAcademic && (
          <AcademicReadinessProfile academicIndices={academicIndices} />
        )}

        {/* Psychological Capability Profile */}
        {hasValidPsychological && (
          <PsychologicalCapabilityProfile psychologicalIndices={psychologicalIndices} />
        )}

        {/* Trajectories */}
        <TrajectoryViewer trajectories={output.presentation.trajectories_by_variant} />

        {/* Environments */}
        <EnvironmentViewer
          environments={output.presentation.environments_by_alignment}
          explanations={output.explanation_data?.environment_explanations}
        />

        {/* Phase Timeline */}
        <PhaseTimelineViewer timeline={output.presentation.phase_timeline} />

        {/* Explanations */}
        {output.explanation_data && (
          <ExplanationViewer explanation={output.explanation_data} />
        )}

        {/* Historical Comparison */}
        {userId && hasValidPsychological && hasValidAcademic && (
          <HistoricalComparison
            userId={userId}
            currentPsychological={psychologicalIndices}
            currentAcademic={academicIndices}
          />
        )}
      </div>
    </div>
  );
}












