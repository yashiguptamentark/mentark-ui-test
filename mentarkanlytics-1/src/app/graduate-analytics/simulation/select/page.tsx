"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { CommerceAnalytics } from "@/lib/analytics/commerce-analytics";
import { getEligibleSimulationPaths, simulationPaths, SimulationPath } from "@/lib/data/commerce-content";
import { BBAY1Analytics } from "@/lib/analytics/bba-y1-analytics";
import { BBAY2Analytics } from "@/lib/analytics/bba-y2-analytics";
import { BBAY3Analytics } from "@/lib/analytics/bba-y3-analytics";
import { getEligibleBBASimulationPaths, getEligibleBBASimulationPathsY2, getEligibleBBASimulationPathsY3, bbaSimulationPathsY1, bbaSimulationPathsY2, bbaSimulationPathsY3, SimulationPath as BBASimulationPath } from "@/lib/data/bba-content";
import { BScPhysicsY1Analytics } from "@/lib/analytics/bsc-physics-y1-analytics";
import { getEligibleBScPhysicsSimulationPaths, bscPhysicsSimulationPathsY1, BScPhysicsSimulationPath } from "@/lib/data/bsc-physics-content";
import { BScBiologyY1Analytics } from "@/lib/analytics/bsc-biology-y1-analytics";
import { BScBiologyY2Analytics } from "@/lib/analytics/bsc-biology-y2-analytics";
import { BScBiologyY3Analytics } from "@/lib/analytics/bsc-biology-y3-analytics";
import { getEligibleBScBiologySimulationPaths, bscBiologySimulationPathsY1, bscBiologySimulationPathsY2, bscBiologySimulationPathsY3, BScBiologySimulationPath } from "@/lib/data/bsc-biology-content";
import { bscChemistrySimulationPathsY1, BScChemistrySimulationPath } from "@/lib/data/bsc-chemistry-content";
import { getBScChemistryTemplates } from "@/lib/career-stimulation/pathTemplates/getBScChemistryTemplates";
import { BScChemistryY1Analytics } from "@/lib/analytics/bsc-chemistry-y1-analytics";
import { BScChemistryY2Analytics } from "@/lib/analytics/bsc-chemistry-y2-analytics";
import { BScChemistryY3Analytics } from "@/lib/analytics/bsc-chemistry-y3-analytics";
import { BScMathY1Analytics } from "@/lib/analytics/bsc-math-y1-analytics";
import { BScMathY2Analytics } from "@/lib/analytics/bsc-math-y2-analytics";
import { BScMathY3Analytics } from "@/lib/analytics/bsc-math-y3-analytics";
import { getBScMathTemplates } from "@/lib/career-stimulation/pathTemplates/getBScMathTemplates";

export default function CommerceSimulationSelectPage() {
  const router = useRouter();
  const [analytics, setAnalytics] = useState<CommerceAnalytics | BBAY1Analytics | BBAY2Analytics | BBAY3Analytics | BScPhysicsY1Analytics | BScBiologyY1Analytics | BScBiologyY2Analytics | BScBiologyY3Analytics | BScChemistryY1Analytics | BScChemistryY2Analytics | BScChemistryY3Analytics | BScMathY1Analytics | BScMathY2Analytics | BScMathY3Analytics | null>(null);
  const [year, setYear] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [eligiblePaths, setEligiblePaths] = useState<(SimulationPath | BBASimulationPath | BScPhysicsSimulationPath | BScBiologySimulationPath | BScChemistrySimulationPath | any)[]>([]);
  const [branch, setBranch] = useState<string>('COMMERCE');

  useEffect(() => {
    const storedUserId = sessionStorage.getItem("career-simulation-user-id");
    const storedContext = sessionStorage.getItem("graduate-context");

    if (!storedUserId || !storedContext) {
      setError("Missing user information. Please start from the beginning.");
      setLoading(false);
      return;
    }

    const fetchAnalytics = async () => {
      try {
        let yearValue: number | null = null;
        let branchValue: string = 'COMMERCE';
        try {
          const context = JSON.parse(storedContext);
          if (context.year) {
            yearValue = context.year;
          }
          if (context.stream) {
            // Map stream to branch
            if (context.stream === 'BBA') {
              branchValue = 'BBA';
            } else if (context.stream === 'BCOM' || context.stream === 'COMMERCE') {
              branchValue = 'COMMERCE';
            } else if (context.stream === 'physics' || context.stream === 'BSC_PHYSICS') {
              branchValue = 'BSC_PHYSICS';
            } else if (context.stream === 'biology' || context.stream === 'BSC_BIOLOGY' || context.stream === 'BSC_BIO') {
              branchValue = 'BSC_BIOLOGY';
            } else if (context.stream === 'chemistry' || context.stream === 'BSC_CHEMISTRY' || context.stream === 'BSC_CHEM') {
              branchValue = 'BSC_CHEMISTRY';
            } else if (context.stream === 'mathematics' || context.stream === 'BSC_MATH' || context.stream === 'MATH') {
              branchValue = 'BSC_MATH';
            }
          }
        } catch (e) {
          console.error("Failed to parse context:", e);
        }

        if (!yearValue) {
          setError("Missing year information.");
          setLoading(false);
          return;
        }

        setBranch(branchValue);
        setYear(yearValue);

        // Fetch analytics based on branch
        let apiEndpoint: string;
        if (branchValue === 'BBA') {
          apiEndpoint = `/api/analytics/bba?user_id=${storedUserId}&academic_year=${yearValue}`;
        } else if (branchValue === 'BSC_PHYSICS') {
          apiEndpoint = `/api/analytics/bsc-physics?user_id=${storedUserId}&academic_year=${yearValue}`;
        } else if (branchValue === 'BSC_BIOLOGY') {
          apiEndpoint = `/api/analytics/bsc-biology?user_id=${storedUserId}&academic_year=${yearValue}`;
        } else if (branchValue === 'BSC_CHEMISTRY') {
          apiEndpoint = `/api/analytics/bsc-chemistry?user_id=${storedUserId}&academic_year=${yearValue}`;
        } else {
          apiEndpoint = `/api/analytics/commerce?user_id=${storedUserId}&academic_year=${yearValue}`;
        }

        const response = await fetch(apiEndpoint);

        if (!response.ok) {
          let errorMessage = "Failed to fetch analytics";
          try {
            const errorData = await response.json();
            errorMessage = errorData.error || errorMessage;
          } catch {
            // If response is not JSON, use status text
            errorMessage = response.statusText || errorMessage;
          }
          throw new Error(errorMessage);
        }

        const result = await response.json();
        
        if (branchValue === 'BBA') {
          // BBA analytics (Year 1, Year 2, or Year 3)
          const analyticsData = result.analytics as BBAY1Analytics | BBAY2Analytics | BBAY3Analytics;
          setAnalytics(analyticsData);
          
          // Get eligible BBA simulation paths based on year
          let eligible: BBASimulationPath[] = [];
          if (yearValue === 1) {
            eligible = getEligibleBBASimulationPaths({
              indices: (analyticsData as BBAY1Analytics).indices,
            });
          } else if (yearValue === 2) {
            eligible = getEligibleBBASimulationPathsY2({
              indices: (analyticsData as BBAY2Analytics).indices,
              positioning_momentum: (analyticsData as BBAY2Analytics).positioning_momentum,
              exposure_gap: (analyticsData as BBAY2Analytics).exposure_gap,
              initiative_pattern: (analyticsData as BBAY2Analytics).initiative_pattern,
              skill_direction_health: (analyticsData as BBAY2Analytics).skill_direction_health,
            });
          } else if (yearValue === 3) {
            eligible = getEligibleBBASimulationPathsY3({
              indices: (analyticsData as BBAY3Analytics).indices,
              access_reality: (analyticsData as BBAY3Analytics).access_reality,
              mba_dependence_risk: (analyticsData as BBAY3Analytics).mba_dependence_risk,
            });
          }
          setEligiblePaths(eligible);
        } else if (branchValue === 'BSC_PHYSICS') {
          // B.Sc Physics analytics
          const analyticsData = result.data.analytics as BScPhysicsY1Analytics;
          setAnalytics(analyticsData);
          
          // Get eligible Physics simulation paths
          const eligible = getEligibleBScPhysicsSimulationPaths(analyticsData);
          setEligiblePaths(eligible);
        } else if (branchValue === 'BSC_BIOLOGY') {
          // B.Sc Biology analytics (Year 1, 2, or 3)
          const analyticsData = result.data.analytics as BScBiologyY1Analytics | BScBiologyY2Analytics | BScBiologyY3Analytics;
          setAnalytics(analyticsData);
          
          // Get eligible Biology simulation paths (function handles Y1, Y2, Y3 automatically)
          const eligible = getEligibleBScBiologySimulationPaths(analyticsData);
          setEligiblePaths(eligible);
        } else if (branchValue === 'BSC_CHEMISTRY') {
          // B.Sc Chemistry analytics (Year 1, 2, or 3)
          const analyticsData = result.data.analytics as BScChemistryY1Analytics | BScChemistryY2Analytics | BScChemistryY3Analytics;
          setAnalytics(analyticsData);
          
          // Get eligible Chemistry simulation paths
          if (yearValue === 1) {
            // Y1 has static paths
            const eligible = bscChemistrySimulationPathsY1.filter(path => {
              // Basic eligibility check - can be enhanced later
              return true;
            });
            setEligiblePaths(eligible);
          } else {
            // Y2 and Y3: Fetch path templates from career-paths API
            // These are AI-generated paths, so we'll use the templates as placeholders
            // Users will generate actual paths when they click on them
            try {
              const templates = getBScChemistryTemplates(yearValue as 2 | 3);
              // Convert templates to simulation path format for display
              const templatePaths = templates.map(template => ({
                id: template.id,
                path_id: template.id,
                title: template.title,
                name: template.title,
                icon: template.icon ?? '🔬',
                gradient: template.gradient ?? 'from-blue-500 to-purple-600',
                description: 'AI-generated personalized career path',
                slides: {
                  slide1: 'Path will be generated when selected',
                  slide2: '',
                  slide3: '',
                  slide4: '',
                  slide5: '',
                },
                isAIGenerated: true,
              }));
              setEligiblePaths(templatePaths);
            } catch (error) {
              console.error('Failed to load Chemistry templates:', error);
              setEligiblePaths([]);
            }
          }
        } else if (branchValue === 'BSC_MATH') {
          // B.Sc Mathematics analytics (Year 1, 2, or 3)
          const analyticsData = result.data.analytics as BScMathY1Analytics | BScMathY2Analytics | BScMathY3Analytics;
          setAnalytics(analyticsData);
          
          // Mathematics uses AI-generated paths for all years via career-paths API
          // Get templates as placeholders
          try {
            const templates = getBScMathTemplates(yearValue as 1 | 2 | 3);
            // Convert templates to simulation path format for display
            const templatePaths = templates.map(template => ({
              id: template.id,
              path_id: template.id,
              title: template.name,
              name: template.name,
              icon: '📐',
              gradient: 'from-indigo-500 to-purple-600',
              description: template.description || 'AI-generated personalized career path',
              slides: {
                slide1: 'Path will be generated when selected',
                slide2: '',
                slide3: '',
                slide4: '',
                slide5: '',
              },
              isAIGenerated: true,
            }));
            setEligiblePaths(templatePaths);
          } catch (error) {
            console.error('Failed to load Mathematics templates:', error);
            setEligiblePaths([]);
          }
        } else {
          // Commerce analytics
          if (result.success && result.data) {
            const analyticsData = result.data as CommerceAnalytics;
            setAnalytics(analyticsData);
            
            // Get eligible Commerce simulation paths
            const eligible = getEligibleSimulationPaths({
              indices: analyticsData.indices,
              masters_vs_job: analyticsData.masters_vs_job,
              geographic_leverage: analyticsData.geographic_leverage,
            });
            setEligiblePaths(eligible);
          } else {
            throw new Error("Invalid response from API");
          }
        }
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Failed to load analytics";
        setError(errorMessage);
        // Log error for debugging (in development) or monitoring (in production)
        if (process.env.NODE_ENV === 'development') {
          console.error("Failed to fetch analytics:", err);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  const handlePathSelect = async (pathId: string) => {
    const selectedPath = pathsToShow.find((p) => p.id === pathId);
    
    // Check if this is an AI-generated path (Chemistry Y2/Y3 or Mathematics)
    if (selectedPath && (selectedPath as any).isAIGenerated) {
      // For AI-generated paths, we need to generate them via the career-paths API
      const storedUserId = sessionStorage.getItem("career-simulation-user-id");
      if (!storedUserId) {
        alert("Missing user ID. Please start from the beginning.");
        return;
      }

      try {
        // Determine the API endpoint based on branch
        let apiEndpoint = '';
        if (branch === 'BSC_CHEMISTRY') {
          apiEndpoint = '/api/career-paths/bsc-chemistry';
        } else if (branch === 'BSC_MATH') {
          apiEndpoint = '/api/career-paths/bsc-math';
        } else {
          // Fallback to regular path
          sessionStorage.setItem("commerce-simulation-selected-path", pathId);
          router.push(`/graduate-analytics/simulation/path?path=${pathId}&branch=${branch}&year=${year || ''}`);
          return;
        }

        // Generate the path via API
        const response = await fetch(apiEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            user_id: storedUserId,
            year: year,
            path_ids: [pathId],
          }),
        });

        if (!response.ok) {
          const errorData = await response.json();
          alert(errorData.error || 'Failed to generate path. Please try again.');
          return;
        }

        const data = await response.json();
        if (data.success && data.paths && data.paths.length > 0) {
          // Store the generated path and redirect to path viewer
          sessionStorage.setItem('ai-generated-path', JSON.stringify(data.paths[0]));
          router.push(`/graduate-analytics/simulation/path-ai?path_id=${pathId}&branch=${branch}&year=${year || ''}`);
        } else {
          alert('No path generated. Please try again.');
        }
      } catch (error) {
        console.error('Path generation error:', error);
        alert('Failed to generate path. Please try again.');
      }
    } else {
      // Regular static path
      sessionStorage.setItem("commerce-simulation-selected-path", pathId);
      router.push(`/graduate-analytics/simulation/path?path=${pathId}&branch=${branch}&year=${year || ''}`);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-700 font-medium">Loading simulation paths...</p>
        </div>
      </div>
    );
  }

  if (error || !analytics) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <p className="text-red-600 mb-4">{error || "Failed to load analytics"}</p>
          <button
            onClick={() => router.push("/graduate-analytics/results/commerce")}
            className="px-6 py-3 rounded-xl bg-emerald-500 text-white font-semibold hover:bg-emerald-600 transition shadow-lg hover:shadow-xl"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  // Show all paths, but highlight eligible ones
  let pathsToShow: (SimulationPath | BBASimulationPath | BScPhysicsSimulationPath | BScBiologySimulationPath | BScChemistrySimulationPath | any)[];
  if (branch === 'BBA') {
    pathsToShow = year === 3 ? bbaSimulationPathsY3 : year === 2 ? bbaSimulationPathsY2 : bbaSimulationPathsY1;
  } else if (branch === 'BSC_PHYSICS') {
    pathsToShow = bscPhysicsSimulationPathsY1;
  } else if (branch === 'BSC_BIOLOGY') {
    pathsToShow = year === 3 ? bscBiologySimulationPathsY3 : year === 2 ? bscBiologySimulationPathsY2 : bscBiologySimulationPathsY1;
  } else if (branch === 'BSC_CHEMISTRY') {
    if (year === 1) {
      pathsToShow = bscChemistrySimulationPathsY1;
    } else {
      // Y2 and Y3: Use templates converted to simulation paths
      pathsToShow = eligiblePaths;
    }
  } else if (branch === 'BSC_MATH') {
    // Mathematics: Use templates converted to simulation paths for all years
    pathsToShow = eligiblePaths;
  } else {
    pathsToShow = simulationPaths;
  }
  
  const allPaths = pathsToShow.map(path => ({
    ...path,
    isEligible: eligiblePaths.some(p => p.id === path.id),
  }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-emerald-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push("/graduate-analytics/results/commerce")}
              className="flex items-center gap-2 text-slate-600 hover:text-emerald-600 transition font-medium"
            >
              <ArrowLeft className="h-5 w-5" />
              <span className="hidden sm:inline">Back to Analytics</span>
            </button>
            <div className="text-center">
              <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                Next-Step Path Simulations
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Pattern-based insights, not predictions
              </p>
            </div>
            <div className="w-20 sm:w-24"></div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-slate-900">
            Choose a Path to Explore
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            These are <strong>next-step simulations</strong>, not identity ones. Each path shows what typically
            happens in the short-term, mid-term, hidden costs, and what breaks first. These are pattern-based
            insights, not predictions or advice.
          </p>
          {eligiblePaths.length > 0 && (
            <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-emerald-100 rounded-full">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              <span className="text-sm font-medium text-emerald-800">
                {eligiblePaths.length} path{eligiblePaths.length !== 1 ? 's' : ''} align with your profile
              </span>
            </div>
          )}
        </motion.div>

        {/* Simulation Paths */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {allPaths.map((path, idx) => (
            <motion.button
              key={path.id}
              onClick={() => handlePathSelect(path.id)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ scale: 1.02, y: -4 }}
              whileTap={{ scale: 0.98 }}
              className={`relative overflow-hidden rounded-3xl border-2 text-left transition-all ${
                path.isEligible
                  ? `bg-white border-emerald-300 hover:border-emerald-500 shadow-xl hover:shadow-2xl`
                  : `bg-slate-50 border-slate-300 hover:border-slate-400 shadow-lg hover:shadow-xl opacity-75`
              }`}
            >
              {/* Background gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${path.gradient} opacity-5`}></div>
              
              <div className="relative p-6 sm:p-8">
                {/* Header */}
                <div className="flex items-start gap-4 mb-4">
                  <div className={`text-5xl flex-shrink-0`}>{path.icon}</div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-2xl font-bold text-slate-900">{path.name}</h3>
                      {path.isEligible && (
                        <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-semibold">
                          Aligned
                        </span>
                      )}
                    </div>
                    <p className="text-slate-600 leading-relaxed">{path.description}</p>
                  </div>
                </div>

                {/* Eligibility Info */}
                {!path.isEligible && (
                  <div className="mt-4 p-3 bg-slate-100 rounded-xl">
                    <p className="text-xs text-slate-600">
                      This path may not align with your current profile, but you can still explore it to understand
                      different possibilities.
                    </p>
                  </div>
                )}

                {/* CTA */}
                <div className="mt-6 flex items-center gap-2 text-emerald-600 font-semibold">
                  <span>Explore this path</span>
                  <ArrowRight className="h-5 w-5" />
                </div>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Information Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-6 sm:p-8"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-blue-100">
              <Sparkles className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h4 className="font-bold text-blue-900 mb-3 text-lg">About These Simulations</h4>
              <ul className="space-y-2 text-sm text-blue-800">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>
                    <strong>Pattern-based, not predictive:</strong> These show common patterns, not what will happen to you
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>
                    <strong>No "you will":</strong> Language is descriptive, not prescriptive
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>
                    <strong>Calm, adult, consequence-aware:</strong> Tone is realistic, not motivational
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>
                    <strong>4 fixed sections:</strong> Each path shows short-term experience, mid-term pattern, hidden
                    cost, and what typically breaks first
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}


