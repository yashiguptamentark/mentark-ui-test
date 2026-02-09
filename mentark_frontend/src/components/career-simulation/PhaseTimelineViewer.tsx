"use client";

interface PhaseTimelineViewerProps {
  timeline: Array<{
    phase: string;
    years_range: [number, number];
    trajectory_count: number;
    environment_count: number;
    has_explanation: boolean;
  }>;
}

export function PhaseTimelineViewer({ timeline }: PhaseTimelineViewerProps) {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-semibold mb-4">Phase Timeline</h2>
      <div className="space-y-4">
        {timeline.map((phase, index) => (
          <div key={index} className="flex items-center gap-4 border-l-4 border-blue-500 pl-4 py-2">
            <div className="font-semibold capitalize">{phase.phase} Phase</div>
            <div className="text-sm text-slate-600">
              Years {phase.years_range[0]}-{phase.years_range[1]}
            </div>
            <div className="text-sm text-slate-600">
              {phase.trajectory_count} trajectories, {phase.environment_count} environment(s)
            </div>
            {phase.has_explanation && (
              <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">Has Explanation</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}












