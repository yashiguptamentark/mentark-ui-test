"use client";

/**
 * AI-POWERED CAREER PATH DETAIL PAGE
 * 
 * Displays the 5 AI-generated slides for a selected career path.
 * Each slide is personalized based on the student's analytics.
 */

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Brain,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  DollarSign,
  Clock,
  Heart,
  Zap,
  Sparkles,
} from "lucide-react";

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

const slideMetadata = [
  {
    key: "slide1",
    title: "Reality Check",
    subtitle: "Next 0-6 Months",
    icon: Zap,
    color: "from-yellow-500 to-orange-500",
  },
  {
    key: "slide2",
    title: "Short-Term Experience",
    subtitle: "6-24 Months",
    icon: TrendingUp,
    color: "from-blue-500 to-indigo-500",
  },
  {
    key: "slide3",
    title: "Mid-Term Pattern",
    subtitle: "2-8 Years",
    icon: Clock,
    color: "from-green-500 to-emerald-500",
  },
  {
    key: "slide4",
    title: "Hidden Costs",
    subtitle: "What You Sacrifice",
    icon: DollarSign,
    color: "from-purple-500 to-pink-500",
  },
  {
    key: "slide5",
    title: "What Breaks First",
    subtitle: "Realistic Failure Modes",
    icon: AlertTriangle,
    color: "from-red-500 to-rose-500",
  },
];

function AICareerPathDetailContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathId = searchParams.get("path_id");
  
  const [path, setPath] = useState<GeneratedPath | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  useEffect(() => {
    if (!pathId) {
      setError("No path selected");
      setLoading(false);
      return;
    }
    
    // Get path from session storage
    const storedPathsStr = sessionStorage.getItem('ai-generated-paths');
    const selectedPathStr = sessionStorage.getItem('selected-career-path');
    
    if (selectedPathStr) {
      try {
        const selectedPath = JSON.parse(selectedPathStr) as GeneratedPath;
        if (selectedPath.path_id === pathId) {
          setPath(selectedPath);
          setLoading(false);
          return;
        }
      } catch (err) {
        console.error("Failed to parse selected path:", err);
      }
    }
    
    if (storedPathsStr) {
      try {
        const paths = JSON.parse(storedPathsStr) as GeneratedPath[];
        const foundPath = paths.find(p => p.path_id === pathId);
        if (foundPath) {
          setPath(foundPath);
          sessionStorage.setItem('selected-career-path', JSON.stringify(foundPath));
          setLoading(false);
          return;
        }
      } catch (err) {
        console.error("Failed to parse paths:", err);
      }
    }
    
    setError("Path not found. Please go back and select a path.");
    setLoading(false);
  }, [pathId]);
  
  const handleNext = () => {
    if (currentSlide < slideMetadata.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };
  
  const handlePrevious = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };
  
  const handleBack = () => {
    router.back();
  };
  
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <Brain className="w-12 h-12 text-indigo-600 animate-pulse mx-auto mb-4" />
          <p className="text-gray-600">Loading path...</p>
        </div>
      </div>
    );
  }
  
  if (error || !path) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
          <AlertTriangle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Path Not Found</h2>
          <p className="text-gray-600 mb-6">{error || "Unable to load career path"}</p>
          <button
            onClick={handleBack}
            className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }
  
  const currentSlideData = slideMetadata[currentSlide];
  const SlideIcon = currentSlideData.icon;
  const slideContent = path.slides[currentSlideData.key as keyof typeof path.slides];
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between mb-3">
            <button
              onClick={handleBack}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Back</span>
            </button>
            
            <div className="flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-full">
              <Brain className="w-4 h-4 text-indigo-600" />
              <span className="text-sm font-medium text-indigo-700">
                {path.metadata.personalization_score}% Personalized
              </span>
            </div>
          </div>
          
          <div className="flex items-center gap-3 mb-2">
            <span className="text-3xl">{path.icon}</span>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{path.title}</h1>
              <p className="text-sm text-gray-600">{path.name}</p>
            </div>
          </div>
          
          {/* Progress Indicator */}
          <div className="flex items-center gap-2 mt-4">
            {slideMetadata.map((slide, index) => (
              <button
                key={slide.key}
                onClick={() => setCurrentSlide(index)}
                className="flex-1 group"
              >
                <div className="flex items-center gap-2 mb-1">
                  <div
                    className={`h-1.5 rounded-full transition-all ${
                      index === currentSlide
                        ? "bg-gradient-to-r " + slide.color
                        : index < currentSlide
                        ? "bg-green-400"
                        : "bg-gray-200"
                    }`}
                    style={{ width: "100%" }}
                  />
                </div>
                <p
                  className={`text-xs transition-colors ${
                    index === currentSlide ? "text-gray-900 font-medium" : "text-gray-500"
                  }`}
                >
                  {slide.title}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
      
      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-6 py-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {/* Slide Header */}
            <div className="mb-8">
              <div className={`inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r ${currentSlideData.color} text-white rounded-2xl mb-4`}>
                <SlideIcon className="w-6 h-6" />
                <div>
                  <h2 className="text-2xl font-bold">{currentSlideData.title}</h2>
                  <p className="text-white/90 text-sm">{currentSlideData.subtitle}</p>
                </div>
              </div>
            </div>
            
            {/* Slide Content */}
            <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
              <div className="prose prose-lg max-w-none">
                {slideContent.split('\n\n').map((paragraph, idx) => (
                  <p key={idx} className="text-gray-700 leading-relaxed mb-4">
                    {paragraph}
                  </p>
                ))}
              </div>
              
              {/* AI Attribution */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <Sparkles className="w-3 h-3 text-yellow-500" />
                  <span>
                    AI-generated using {path.metadata.ai_models_used.join(', ')} • 
                    Personalized for YOUR analytics • 
                    Generated {new Date(path.metadata.generated_at).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
        
        {/* Navigation */}
        <div className="flex items-center justify-between mt-8">
          <button
            onClick={handlePrevious}
            disabled={currentSlide === 0}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${
              currentSlide === 0
                ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                : "bg-white text-gray-700 hover:bg-gray-50 shadow-md hover:shadow-lg"
            }`}
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Previous</span>
          </button>
          
          <div className="text-center">
            <p className="text-sm text-gray-600">
              Slide {currentSlide + 1} of {slideMetadata.length}
            </p>
          </div>
          
          <button
            onClick={handleNext}
            disabled={currentSlide === slideMetadata.length - 1}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${
              currentSlide === slideMetadata.length - 1
                ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                : "bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700 shadow-md hover:shadow-lg"
            }`}
          >
            <span>Next</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
        
        {/* Completion CTA */}
        {currentSlide === slideMetadata.length - 1 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-12 text-center"
          >
            <div className="inline-block bg-white rounded-2xl shadow-xl p-8">
              <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                You've Seen the Full Picture
              </h3>
              <p className="text-gray-600 mb-6 max-w-md">
                This is what YOUR journey in {path.title} would realistically look like, 
                based on YOUR profile.
              </p>
              <div className="flex gap-3 justify-center">
                <button
                  onClick={handleBack}
                  className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                >
                  Explore Other Paths
                </button>
                <button
                  onClick={() => router.push('/graduate-analytics/results')}
                  className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all font-medium"
                >
                  Back to Results
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

// Export with Suspense boundary
export default function AICareerPathDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
          <div className="text-center">
            <Brain className="w-12 h-12 text-indigo-600 animate-pulse mx-auto mb-4" />
            <p className="text-gray-600">Loading path...</p>
          </div>
        </div>
      }
    >
      <AICareerPathDetailContent />
    </Suspense>
  );
}

