"use client";

import { useEffect, useState, useMemo, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ComposedOutputViewer } from "@/components/career-simulation";
import { ComposedOutput } from "@/lib/composition/types";
import { ArrowLeft } from "lucide-react";

type AlignmentType = 'strong' | 'moderate' | 'exploratory';

function CareerSimulationResultsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [composedOutput, setComposedOutput] = useState<ComposedOutput | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [psychologicalIndices, setPsychologicalIndices] = useState<Array<{ index_name: string; value: number }>>([]);
  const [academicIndices, setAcademicIndices] = useState<Array<{ index_name: string; value: number }>>([]);
  
  // Get alignment filter from URL or sessionStorage
  const alignmentFilter = (searchParams?.get('alignment') || (typeof window !== 'undefined' ? sessionStorage.getItem('career-simulation-selected-alignment') : null)) as AlignmentType | null;

  // Filter composed output by alignment if filter is provided
  const filteredOutput = useMemo(() => {
    if (!composedOutput || !alignmentFilter) {
      return composedOutput;
    }

    // Create a filtered copy of the output
    const filtered: ComposedOutput = {
      ...composedOutput,
      presentation: {
        ...composedOutput.presentation,
        environments_by_alignment: {
          strong: alignmentFilter === 'strong' ? composedOutput.presentation.environments_by_alignment.strong : [],
          moderate: alignmentFilter === 'moderate' ? composedOutput.presentation.environments_by_alignment.moderate : [],
          exploratory: alignmentFilter === 'exploratory' ? composedOutput.presentation.environments_by_alignment.exploratory : [],
        },
        summary: {
          ...composedOutput.presentation.summary,
          environments_count: alignmentFilter === 'strong' 
            ? composedOutput.presentation.environments_by_alignment.strong.length
            : alignmentFilter === 'moderate'
            ? composedOutput.presentation.environments_by_alignment.moderate.length
            : composedOutput.presentation.environments_by_alignment.exploratory.length,
        },
      },
    };

    return filtered;
  }, [composedOutput, alignmentFilter]);

  useEffect(() => {
    const loadData = async () => {
      const storedOutput = sessionStorage.getItem('career-simulation-composed-output');
      const storedUserId = sessionStorage.getItem('career-simulation-user-id');
      
      // Check if stored value is valid (not null, not empty, not the string "undefined")
      if (storedOutput && storedOutput !== 'undefined' && storedOutput.trim() !== '') {
        try {
          const parsed = JSON.parse(storedOutput) as ComposedOutput;
          
          // Validate that parsed data is actually an object (not null or undefined)
          if (parsed && typeof parsed === 'object') {
            // Log structure for debugging
            console.log('[Results Page] Loaded composed output:', {
              hasVersion: !!parsed.version,
              hasPresentation: !!parsed.presentation,
              hasSimulationData: !!parsed.simulation_data,
              simulationDataLength: Array.isArray(parsed.simulation_data) ? parsed.simulation_data.length : 'not array',
              presentationSummary: parsed.presentation?.summary,
              alignmentFilter,
            });
            
            setComposedOutput(parsed);
            
            // Extract user_id from metadata or sessionStorage
            const extractedUserId = parsed.request_metadata?.user_id || storedUserId;
            if (extractedUserId) {
              setUserId(extractedUserId);
              
              // Fetch indices
              try {
                const response = await fetch(`/api/career-stimulation/indices?user_id=${extractedUserId}`);
                if (response.ok) {
                  const data = await response.json();
                  if (data.success) {
                    setPsychologicalIndices(
                      data.psychological.map((idx: { index_name: string; score: number }) => ({
                        index_name: idx.index_name,
                        value: idx.score,
                      }))
                    );
                    setAcademicIndices(
                      data.academic.map((idx: { index_name: string; score: number }) => ({
                        index_name: idx.index_name,
                        value: idx.score,
                      }))
                    );
                  }
                }
              } catch (indicesError) {
                console.warn('[Results Page] Failed to fetch indices:', indicesError);
                // Don't fail the page if indices fetch fails
              }
            }
          } else {
            setError('Invalid simulation results data format');
            console.error('Parsed output is not a valid object:', parsed);
          }
        } catch (err) {
          setError('Failed to parse simulation results. The stored data may be corrupted.');
          console.error('Failed to parse composed output:', err);
          console.error('Raw stored value:', storedOutput);
          
          // Clean up invalid data
          sessionStorage.removeItem('career-simulation-composed-output');
          sessionStorage.removeItem('career-simulation-execution-id');
          sessionStorage.removeItem('career-simulation-user-id');
        }
      } else {
        setError('No simulation results found. Please run a simulation first.');
        console.error('[Results Page] No stored output found. SessionStorage keys:', Object.keys(sessionStorage));
      }
      
      setLoading(false);
    };

    loadData();
  }, [alignmentFilter]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600">Loading simulation results...</p>
        </div>
      </div>
    );
  }

  if (error || !composedOutput || !filteredOutput) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error || 'No results available'}</p>
          <button
            onClick={() => router.push('/career-simulation/select')}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            Back to Alignment Selection
          </button>
        </div>
      </div>
    );
  }

  // Get alignment label for display
  const alignmentLabels = {
    strong: 'Strongly Aligned',
    moderate: 'Moderately Aligned',
    exploratory: 'Exploratory',
  };
  const alignmentLabel = alignmentFilter ? alignmentLabels[alignmentFilter] : null;

  return (
    <div>
      <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push('/career-simulation/select')}
              className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Selection
            </button>
            <div className="text-center">
              <h1 className="text-xl font-bold">Career Simulation Results</h1>
              {alignmentLabel && (
                <p className="text-sm text-slate-600">Showing: {alignmentLabel} Career Paths</p>
              )}
            </div>
            <div className="w-24"></div>
          </div>
        </div>
      </div>
      <ComposedOutputViewer 
        output={filteredOutput}
        psychologicalIndices={psychologicalIndices}
        academicIndices={academicIndices}
        userId={userId}
      />
    </div>
  );
}

export default function CareerSimulationResultsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600">Loading...</p>
        </div>
      </div>
    }>
      <CareerSimulationResultsContent />
    </Suspense>
  );
}








