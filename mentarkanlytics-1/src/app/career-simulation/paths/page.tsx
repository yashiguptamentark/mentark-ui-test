"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AlertCircle, Loader2, ArrowLeft, Code } from "lucide-react";
import { CareerPathsResponse } from "@/lib/career-paths/types";
import CareerPathSlider from "@/components/career-simulation/CareerPathSlider";

function CareerPathsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [careerPaths, setCareerPaths] = useState<CareerPathsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const alignment = searchParams?.get('alignment') as 'strong' | 'moderate' | 'exploratory' | null;

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const fetchCareerPaths = async () => {
      try {
        // Get user_id and context from sessionStorage
        const userId = sessionStorage.getItem('career-simulation-user-id');
        const context = sessionStorage.getItem('graduate-context');

        if (!userId || !context) {
          setError('Missing user information. Please start from the beginning.');
          setLoading(false);
          return;
        }

        let branch: string | null = null;
        let year: number | null = null;

        try {
          const parsedContext = JSON.parse(context);
          if (parsedContext.stream) {
            // Map stream to branch using streamMapper
            const { mapStreamToBranch } = await import('@/lib/utils/streamMapper');
            branch = mapStreamToBranch(parsedContext.stream);
          }
          if (parsedContext.year) {
            year = parsedContext.year;
          }
        } catch (e) {
          console.error('Failed to parse context:', e);
        }

        if (!branch || !year) {
          setError('Missing branch or year information. Please start from the beginning.');
          setLoading(false);
          return;
        }

        // Call career paths simulation API (transition-based)
        // If alignment is not specified, API will auto-generate all three paths
        const response = await fetch('/api/career-paths/simulate', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            user_id: userId,
            branch,
            year,
            ...(alignment && { selected_alignment: alignment }),
          }),
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || 'Failed to generate career paths');
        }

        const result = await response.json();
        if (result.success && result.data) {
          setCareerPaths(result.data);
        } else {
          throw new Error('Invalid response from API');
        }
      } catch (err) {
        console.error('Failed to fetch career paths:', err);
        setError(err instanceof Error ? err.message : 'Failed to load career paths');
      } finally {
        setLoading(false);
      }
    };

    fetchCareerPaths();
  }, [alignment]);

  const alignmentLabels = {
    strong: 'Strongly Aligned',
    moderate: 'Moderately Aligned',
    exploratory: 'Exploratory',
  };

  const alignmentColors = {
    strong: 'from-green-500 to-emerald-500',
    moderate: 'from-yellow-500 to-orange-500',
    exploratory: 'from-blue-500 to-cyan-500',
  };

  // Auto-select first path if only one path or if alignment is selected (single path mode)
  const [selectedPathIndex, setSelectedPathIndex] = useState<number | null>(null);

  // Auto-select first path if single alignment mode (not auto mode)
  useEffect(() => {
    if (careerPaths && careerPaths.alignment !== 'auto' && careerPaths.career_paths.length === 1 && selectedPathIndex === null) {
      setSelectedPathIndex(0);
    }
  }, [careerPaths, selectedPathIndex]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-blue-500 mx-auto mb-4" />
          <p className="text-slate-600">Generating career paths...</p>
        </div>
      </div>
    );
  }

  if (error || !careerPaths) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <p className="text-red-600 mb-4">{error || 'Failed to load career paths'}</p>
          <button
            onClick={() => router.push('/career-simulation/select')}
            className="px-6 py-3 rounded-xl bg-blue-500 text-white hover:bg-blue-600 transition"
          >
            Back to Selection
          </button>
        </div>
      </div>
    );
  }

  // If a path is selected, show the slider
  if (selectedPathIndex !== null && careerPaths.career_paths[selectedPathIndex]) {
    const selectedPath = careerPaths.career_paths[selectedPathIndex];
    const pathAlignment = selectedPath.alignment || careerPaths.alignment;
    
    // Determine back navigation: if alignment is set, go back to selection page; otherwise go back to path list
    const handleBack = () => {
      if (alignment) {
        // User came from alignment selection, go back there
        router.push('/career-simulation/select');
      } else {
        // User came from path list (auto mode), go back to list
        setSelectedPathIndex(null);
      }
    };
    
    return (
      <CareerPathSlider
        path={selectedPath}
        alignment={pathAlignment as 'strong' | 'moderate' | 'exploratory'}
        alignmentColor={alignmentColors[pathAlignment as keyof typeof alignmentColors] || alignmentColors.strong}
        onBack={handleBack}
        backLabel={alignment ? 'Back to Selection' : 'Back to Paths'}
      />
    );
  }

  // Show path selection (for auto mode with multiple paths)
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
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
              <h1 className="text-xl font-bold">Career Paths</h1>
              <p className="text-sm text-slate-600">
                {careerPaths.alignment === 'auto' 
                  ? 'All Alignment Categories' 
                  : alignmentLabels[careerPaths.alignment]}
              </p>
            </div>
            <div className="w-24"></div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        {/* Header Section */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-4">
            {careerPaths.alignment === 'auto' 
              ? 'Your Career Path Categories' 
              : `${alignmentLabels[careerPaths.alignment]} Career Paths`}
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-4">
            {careerPaths.alignment === 'auto'
              ? 'Choose a career path to explore in detail. Each path shows realistic job transitions selected at industry-standard tenure checkpoints.'
              : 'Explore your simulated career path with realistic job transitions based on your cognitive and academic profile.'}
          </p>
          <p className="text-sm text-slate-500 max-w-2xl mx-auto italic">
            This is a simulation showing how careers typically unfold, not a prediction or recommendation.
          </p>
        </div>

        {/* Career Path Cards - Click to View Slides */}
        {careerPaths.career_paths.map((path, pathIdx: number) => {
          const pathAlignment = path.alignment || careerPaths.alignment;
          const isAutoMode = careerPaths.alignment === 'auto';
          
          return (
            <div
              key={pathIdx}
              className="bg-white rounded-2xl shadow-lg p-8 border border-slate-200 hover:shadow-xl transition-all cursor-pointer"
              onClick={() => setSelectedPathIndex(pathIdx)}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className={`p-4 rounded-xl bg-gradient-to-r ${alignmentColors[pathAlignment as keyof typeof alignmentColors] || alignmentColors.strong} text-white`}>
                  <Code className="h-8 w-8" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-slate-900 mb-1">{path.path_name}</h3>
                  {isAutoMode && pathAlignment && (
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      pathAlignment === 'strong'
                        ? 'bg-green-100 text-green-700'
                        : pathAlignment === 'moderate'
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-blue-100 text-blue-700'
                    }`}>
                      {alignmentLabels[pathAlignment as keyof typeof alignmentLabels]}
                    </span>
                  )}
                </div>
                <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold hover:shadow-lg transition">
                  View Path →
                </button>
              </div>
              <p className="text-slate-700 leading-relaxed mb-4">{path.why_this_path_aligns}</p>
              <div className="text-sm text-slate-500">
                {path.career_stages.length} career stages • Click to explore
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function CareerPathsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-blue-500 mx-auto mb-4" />
          <p className="text-slate-600">Loading...</p>
        </div>
      </div>
    }>
      <CareerPathsContent />
    </Suspense>
  );
}

