"use client";

interface EnvironmentViewerProps {
  environments: {
    strong: Array<{ environment_id: string; alignment_classification: unknown }>;
    moderate: Array<{ environment_id: string; alignment_classification: unknown }>;
    exploratory: Array<{ environment_id: string; alignment_classification: unknown }>;
  };
  explanations?: Array<{ environment_id: string; explanation: string }>;
}

export function EnvironmentViewer({ environments, explanations }: EnvironmentViewerProps) {
  const alignments = [
    { key: 'strong' as const, label: 'Strong Alignment', color: 'green' },
    { key: 'moderate' as const, label: 'Moderate Alignment', color: 'yellow' },
    { key: 'exploratory' as const, label: 'Exploratory Alignment', color: 'blue' },
  ];

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-semibold mb-4">Environment Classifications</h2>
      <p className="text-sm text-slate-600 mb-4">
        Note: Classifications are categories, not rankings or scores.
      </p>
      <div className="space-y-6">
        {alignments.map(({ key, label, color }) => {
          const alignmentEnvs = environments[key];
          if (!alignmentEnvs || alignmentEnvs.length === 0) return null;

          return (
            <div key={key} className="border-l-4 border-${color}-500 pl-4">
              <h3 className="font-semibold mb-2">{label}</h3>
              <div className="space-y-4">
                {alignmentEnvs.map((env) => {
                  const explanation = explanations?.find(e => e.environment_id === env.environment_id);
                  return (
                    <div key={env.environment_id} className="bg-slate-50 rounded p-4">
                      <div className="font-medium mb-2">{env.environment_id}</div>
                      {explanation && (
                        <div className="text-sm text-slate-700 mt-2">{explanation.explanation}</div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}












