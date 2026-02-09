"use client";

interface TrajectoryViewerProps {
  trajectories: {
    typical?: Array<{ trajectory_id: string; career_environment_id: string; timeline_phases: unknown[] }>;
    strained?: Array<{ trajectory_id: string; career_environment_id: string; timeline_phases: unknown[] }>;
    adaptive?: Array<{ trajectory_id: string; career_environment_id: string; timeline_phases: unknown[] }>;
  };
}

export function TrajectoryViewer({ trajectories }: TrajectoryViewerProps) {
  const variants = [
    { key: 'typical' as const, label: 'Typical Trajectories', color: 'blue' },
    { key: 'strained' as const, label: 'Strained Trajectories', color: 'red' },
    { key: 'adaptive' as const, label: 'Adaptive Trajectories', color: 'green' },
  ];

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-semibold mb-4">Simulation Trajectories</h2>
      <div className="space-y-6">
        {variants.map(({ key, label, color }) => {
          const variantTrajectories = trajectories[key];
          if (!variantTrajectories || variantTrajectories.length === 0) return null;

          return (
            <div key={key} className="border-l-4 border-${color}-500 pl-4">
              <h3 className="font-semibold mb-2">{label}</h3>
              <div className="space-y-4">
                {variantTrajectories.map((traj) => (
                  <div key={traj.trajectory_id} className="bg-slate-50 rounded p-4">
                    <div className="text-sm text-slate-600 mb-2">
                      Trajectory ID: {traj.trajectory_id}
                    </div>
                    <div className="text-sm text-slate-600 mb-2">
                      Environment: {traj.career_environment_id}
                    </div>
                    <div className="text-sm">
                      Phases: {traj.timeline_phases.length}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}












