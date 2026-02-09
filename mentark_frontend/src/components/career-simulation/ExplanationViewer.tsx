"use client";

interface ExplanationViewerProps {
  explanation: {
    overview?: string;
    phase_explanations?: Array<{ phase: string; years_range: [number, number]; explanation: string }>;
    environment_explanations?: Array<{ environment_id: string; explanation: string }>;
    pattern_explanations?: Array<{ pattern_type: string; explanation: string }>;
    safety_annotations?: string[];
  };
}

export function ExplanationViewer({ explanation }: ExplanationViewerProps) {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-semibold mb-4">Explanations</h2>
      
      {explanation.overview && (
        <div className="mb-6">
          <h3 className="font-semibold mb-2">Overview</h3>
          <p className="text-slate-700">{explanation.overview}</p>
        </div>
      )}

      {explanation.phase_explanations && explanation.phase_explanations.length > 0 && (
        <div className="mb-6">
          <h3 className="font-semibold mb-2">Phase Explanations</h3>
          <div className="space-y-4">
            {explanation.phase_explanations.map((phase, index) => (
              <div key={index} className="bg-slate-50 rounded p-4">
                <div className="font-medium mb-2 capitalize">
                  {phase.phase} Phase (Years {phase.years_range[0]}-{phase.years_range[1]})
                </div>
                <p className="text-sm text-slate-700">{phase.explanation}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {explanation.environment_explanations && explanation.environment_explanations.length > 0 && (
        <div className="mb-6">
          <h3 className="font-semibold mb-2">Environment Explanations</h3>
          <div className="space-y-4">
            {explanation.environment_explanations.map((env, index) => (
              <div key={index} className="bg-slate-50 rounded p-4">
                <div className="font-medium mb-2">{env.environment_id}</div>
                <p className="text-sm text-slate-700">{env.explanation}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}












