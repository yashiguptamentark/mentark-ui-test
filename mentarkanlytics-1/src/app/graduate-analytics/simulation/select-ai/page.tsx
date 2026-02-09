"use client";

/**
 * AI-POWERED CAREER PATH SELECTION PAGE
 * 
 * This page generates personalized career paths using AI based on student's analytics.
 * Replaces static path templates with dynamic AI-generated content.
 */

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Sparkles, Brain, Loader2, CheckCircle2, AlertCircle } from "lucide-react";

interface GeneratedPath {
  id: string;
  path_id: string;
  title: string;
  name: string;
  icon: string;
  gradient: string;
  description: string;
  slides: {
    slide1: string;
    slide2: string;
    slide3: string;
    slide4: string;
    slide5: string;
  };
  metadata: {
    generated_at: string;
    ai_models_used: string[];
    personalization_score: number;
    generation_time_ms: number;
  };
}

interface GeneratePathsResponse {
  success: boolean;
  paths: GeneratedPath[];
  metadata: {
    user_id: string;
    branch: string;
    year: number;
    path_count: number;
    generation_time_ms: number;
    generated_at: string;
  };
}

export default function AICareerPathSelectionPage() {
  const router = useRouter();
  
  // State
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [paths, setPaths] = useState<GeneratedPath[]>([]);
  const [userId, setUserId] = useState<string | null>(null);
  const [branch, setBranch] = useState<string | null>(null);
  const [year, setYear] = useState<number | null>(null);
  const [generationTime, setGenerationTime] = useState<number>(0);
  
  useEffect(() => {
    initializeAndGeneratePaths();
  }, []);
  
  const initializeAndGeneratePaths = async () => {
    try {
      // Get user info from session storage
      const storedUserId = sessionStorage.getItem("career-simulation-user-id");
      const storedContext = sessionStorage.getItem("graduate-context");
      
      if (!storedUserId || !storedContext) {
        setError("Missing user information. Please complete the diagnostic first.");
        setLoading(false);
        return;
      }
      
      setUserId(storedUserId);
      
      // Parse context to get branch and year
      const context = JSON.parse(storedContext);
      const yearValue = context.year;
      let branchValue = context.stream || context.branch || 'COMMERCE';
      
      // Normalize branch names
      if (branchValue === 'BCOM') branchValue = 'COMMERCE';
      if (branchValue === 'physics') branchValue = 'BSC_PHYSICS';
      
      setBranch(branchValue);
      setYear(yearValue);
      
      if (!yearValue) {
        setError("Missing year information.");
        setLoading(false);
        return;
      }
      
      setLoading(false);
      
      // Auto-generate paths
      await generatePersonalizedPaths(storedUserId, branchValue, yearValue);
      
    } catch (err) {
      console.error("Initialization error:", err);
      setError((err as Error).message || "Failed to initialize");
      setLoading(false);
    }
  };
  
  const generatePersonalizedPaths = async (userId: string, branch: string, year: number) => {
    setGenerating(true);
    setError(null);
    
    try {
      const response = await fetch('/api/career-paths/generate-personalized', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          user_id: userId,
          branch,
          year,
        }),
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to generate paths');
      }
      
      const data: GeneratePathsResponse = await response.json();
      
      if (!data.success || !data.paths || data.paths.length === 0) {
        throw new Error('No career paths generated. Please try again.');
      }
      
      setPaths(data.paths);
      setGenerationTime(data.metadata.generation_time_ms);
      
      // Store paths in session for path detail page
      sessionStorage.setItem('ai-generated-paths', JSON.stringify(data.paths));
      
    } catch (err) {
      console.error("Path generation error:", err);
      setError((err as Error).message || "Failed to generate career paths");
    } finally {
      setGenerating(false);
    }
  };
  
  const handlePathSelect = (pathId: string) => {
    const selectedPath = paths.find(p => p.path_id === pathId);
    if (selectedPath) {
      sessionStorage.setItem('selected-career-path', JSON.stringify(selectedPath));
      router.push(`/graduate-analytics/simulation/path-ai?path_id=${pathId}`);
    }
  };
  
  const handleBack = () => {
    router.back();
  };
  
  const handleRegenerate = () => {
    if (userId && branch && year) {
      generatePersonalizedPaths(userId, branch, year);
    }
  };
  
  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-indigo-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Initializing...</p>
        </div>
      </div>
    );
  }
  
  // Error state
  if (error && !generating) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8"
        >
          <div className="flex items-center gap-3 text-red-600 mb-4">
            <AlertCircle className="w-6 h-6" />
            <h2 className="text-xl font-bold">Error</h2>
          </div>
          <p className="text-gray-600 mb-6">{error}</p>
          <div className="flex gap-3">
            <button
              onClick={handleBack}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Go Back
            </button>
            {userId && branch && year && (
              <button
                onClick={handleRegenerate}
                className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
              >
                Try Again
              </button>
            )}
          </div>
        </motion.div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <button
            onClick={handleBack}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back</span>
          </button>
          
          <div className="flex items-center gap-2">
            <Brain className="w-5 h-5 text-indigo-600" />
            <span className="font-semibold text-gray-900">AI-Powered Career Paths</span>
          </div>
          
          {!generating && paths.length > 0 && (
            <button
              onClick={handleRegenerate}
              className="flex items-center gap-2 px-4 py-2 text-sm bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all"
            >
              <Sparkles className="w-4 h-4" />
              <span>Regenerate</span>
            </button>
          )}
        </div>
      </div>
      
      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Generation Status */}
        <AnimatePresence mode="wait">
          {generating ? (
            <motion.div
              key="generating"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-20"
            >
              <div className="inline-block relative mb-6">
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full blur-xl opacity-50 animate-pulse"></div>
                <div className="relative bg-white rounded-full p-6 shadow-2xl">
                  <Brain className="w-16 h-16 text-indigo-600 animate-pulse" />
                </div>
              </div>
              
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Generating Your Personalized Career Paths
              </h2>
              <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                Our AI is analyzing your analytics and creating brutally honest, personalized career trajectories tailored specifically to YOUR profile...
              </p>
              
              <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Using OpenAI GPT-4, Gemini Pro, and Perplexity...</span>
              </div>
              
              <div className="mt-8 max-w-md mx-auto bg-white/60 backdrop-blur-sm rounded-lg p-4">
                <div className="flex items-start gap-3 text-left">
                  <Sparkles className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-gray-700">
                    <p className="font-medium mb-1">What makes this different?</p>
                    <p>These aren't generic templates. Each slide references YOUR exact scores, weaknesses, and financial situation. This is career guidance that knows YOU.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : paths.length > 0 ? (
            <motion.div
              key="paths"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Success Header */}
              <div className="text-center mb-12">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-full mb-4"
                >
                  <CheckCircle2 className="w-5 h-5" />
                  <span className="font-medium">Paths Generated in {(generationTime / 1000).toFixed(1)}s</span>
                </motion.div>
                
                <h1 className="text-4xl font-bold text-gray-900 mb-4">
                  Your Personalized Career Paths
                </h1>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  We've generated {paths.length} career path{paths.length > 1 ? 's' : ''} tailored to YOUR analytics. 
                  Each includes brutally honest timelines, salaries, and failure modes specific to your profile.
                </p>
              </div>
              
              {/* Path Cards */}
              <div className="grid md:grid-cols-2 gap-6">
                {paths.map((path, index) => (
                  <motion.div
                    key={path.path_id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => handlePathSelect(path.path_id)}
                    className="group cursor-pointer"
                  >
                    <div className="h-full bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 border-transparent hover:border-indigo-200">
                      {/* Gradient Header */}
                      <div className={`bg-gradient-to-r ${path.gradient} p-6 text-white`}>
                        <div className="flex items-start justify-between mb-3">
                          <span className="text-4xl">{path.icon}</span>
                          <div className="flex items-center gap-1 px-2 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs">
                            <Brain className="w-3 h-3" />
                            <span>{path.metadata.personalization_score}% Personalized</span>
                          </div>
                        </div>
                        <h3 className="text-2xl font-bold mb-1">{path.title}</h3>
                        <p className="text-white/90 text-sm">{path.name}</p>
                      </div>
                      
                      {/* Content */}
                      <div className="p-6">
                        <p className="text-gray-600 mb-4">{path.description}</p>
                        
                        {/* AI Badge */}
                        <div className="flex items-center gap-2 text-xs text-gray-500 mb-4">
                          <Sparkles className="w-3 h-3 text-yellow-500" />
                          <span>AI-generated using {path.metadata.ai_models_used.join(', ')}</span>
                        </div>
                        
                        {/* CTA */}
                        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                          <span className="text-sm text-gray-600">View 5-slide journey</span>
                          <div className="flex items-center gap-2 text-indigo-600 font-medium group-hover:gap-3 transition-all">
                            <span>Explore Path</span>
                            <ArrowLeft className="w-5 h-5 rotate-180" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
              
              {/* Footer Info */}
              <div className="mt-12 text-center">
                <div className="inline-block bg-white/60 backdrop-blur-sm rounded-lg p-6 max-w-2xl">
                  <p className="text-sm text-gray-600 mb-2">
                    <strong className="text-gray-900">Why AI-generated?</strong>
                  </p>
                  <p className="text-sm text-gray-600">
                    Unlike static templates, these paths reference YOUR exact competitive position, 
                    YOUR specific weaknesses, and YOUR financial pressure level. Each "What Breaks First" 
                    section predicts failure modes based on YOUR actual profile. This is career guidance 
                    that knows you.
                  </p>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}

