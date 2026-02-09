"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, Code, Database, Layers, TrendingUp, AlertCircle, Loader2, Target, Compass, ChevronDown, ChevronRight } from "lucide-react";
import { CareerPath } from "@/lib/career-paths/types";
import { CareerPathTreeResponse } from "@/lib/career-paths/careerPathTreeGenerator";

export default function CareerPathTreePage() {
  const router = useRouter();
  const [careerTree, setCareerTree] = useState<CareerPathTreeResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [expandedCategories, setExpandedCategories] = useState<{
    strongly_aligned: boolean;
    moderately_aligned: boolean;
    exploratory: boolean;
  }>({
    strongly_aligned: true, // Expand first one by default
    moderately_aligned: false,
    exploratory: false,
  });

  const toggleCategory = (category: keyof typeof expandedCategories) => {
    console.log('[CareerPathTree] Toggle category clicked:', category);
    setExpandedCategories(prev => {
      const newState = {
        ...prev,
        [category]: !prev[category],
      };
      console.log('[CareerPathTree] New expanded state:', newState);
      return newState;
    });
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const fetchCareerTree = async () => {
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
            // Map stream to branch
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

        // Call career path tree generation API
        const response = await fetch('/api/career-paths/tree', {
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
          throw new Error(errorData.error || 'Failed to generate career path tree');
        }

        const result = await response.json();
        if (result.success && result.data) {
          setCareerTree(result.data);
        } else {
          throw new Error('Invalid response from API');
        }
      } catch (err) {
        console.error('Failed to fetch career path tree:', err);
        setError(err instanceof Error ? err.message : 'Failed to load career path tree');
      } finally {
        setLoading(false);
      }
    };

    fetchCareerTree();
  }, []);

  const alignmentConfigs = {
    strongly_aligned: {
      label: 'Strongly Aligned Career Path',
      description: 'This path typically aligns well with your cognitive profile, psychological patterns, and academic readiness.',
      gradient: 'from-green-500 to-emerald-500',
      bgGradient: 'from-green-50 to-emerald-50',
      borderColor: 'border-green-200',
      icon: Target,
    },
    moderately_aligned: {
      label: 'Moderately Aligned Career Path',
      description: 'This path often involves balanced adaptation and skill development aligned with your profile.',
      gradient: 'from-yellow-500 to-orange-500',
      bgGradient: 'from-yellow-50 to-orange-50',
      borderColor: 'border-yellow-200',
      icon: TrendingUp,
    },
    exploratory: {
      label: 'Exploratory Career Path',
      description: 'This path offers exploratory opportunities with learning-focused early stages.',
      gradient: 'from-blue-500 to-cyan-500',
      bgGradient: 'from-blue-50 to-cyan-50',
      borderColor: 'border-blue-200',
      icon: Compass,
    },
  };

  const renderCareerPath = (path: CareerPath, alignment: keyof CareerPathTreeResponse, index: number) => {
    const config = alignmentConfigs[alignment];
    const Icon = config.icon;
    const isExpanded = expandedCategories[alignment];

    return (
      <div
        key={alignment}
        className={`bg-white rounded-3xl shadow-lg border-2 ${config.borderColor} overflow-hidden relative`}
      >
        {/* Collapsible Header */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            console.log('[CareerPathTree] Button clicked for:', alignment, 'Current expanded:', isExpanded);
            toggleCategory(alignment);
          }}
          className={`w-full p-6 text-left hover:bg-slate-50 active:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all cursor-pointer relative z-10 select-none ${
            isExpanded ? `bg-gradient-to-r ${config.bgGradient}` : 'bg-white hover:shadow-md'
          }`}
          style={{ 
            pointerEvents: 'auto' as const,
            WebkitTapHighlightColor: 'transparent',
            touchAction: 'manipulation',
          }}
          aria-expanded={isExpanded}
          aria-label={`${isExpanded ? 'Collapse' : 'Expand'} ${config.label}`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 flex-1">
              <div className={`p-3 rounded-xl bg-gradient-to-r ${config.gradient} text-white shadow-md flex-shrink-0`}>
                <Icon className="h-6 w-6" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 flex-wrap">
                  <div className="flex-shrink-0">
                    {isExpanded ? (
                      <ChevronDown className="h-5 w-5 text-slate-600" />
                    ) : (
                      <ChevronRight className="h-5 w-5 text-slate-600" />
                    )}
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 flex-shrink-0">{config.label}</h3>
                  <span className="px-2 py-1 text-xs font-semibold rounded-full bg-white/80 text-slate-700 flex-shrink-0">
                    1 Path
                  </span>
                </div>
                <p className="text-sm text-slate-600 mt-1 ml-8">{config.description}</p>
                {!isExpanded && (
                  <p className="text-sm font-semibold text-slate-700 mt-2 ml-8 truncate">{path.path_name}</p>
                )}
              </div>
            </div>
          </div>
        </button>

        {/* Expandable Content */}
        {isExpanded && (
          <div className="p-8 bg-white">
            {/* Path Details */}
            <div className="mb-6">
              <h4 className="text-xl font-bold text-slate-900 mb-2">{path.path_name}</h4>
              <p className="text-slate-700 leading-relaxed">{path.why_this_path_aligns}</p>
            </div>

        {/* Career Stages */}
        <div className="space-y-6 mb-6">
          {path.career_stages.map((stage, stageIdx) => (
            <motion.div
              key={stageIdx}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.15 + stageIdx * 0.05 }}
              className="bg-white border-l-4 border-blue-500 pl-6 py-4 rounded-r-xl shadow-sm"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-semibold text-blue-600 bg-blue-100 px-2 py-1 rounded">
                      Stage {stage.stage}
                    </span>
                    <h4 className="text-xl font-bold text-slate-900">{stage.role_title}</h4>
                  </div>
                  <p className="text-slate-700 mb-4">{stage.role_description}</p>
                </div>
              </div>

              {/* Tools Used */}
              <div className="mb-4">
                <h5 className="text-sm font-semibold text-slate-700 mb-2">Tools & Technologies:</h5>
                <div className="flex flex-wrap gap-2">
                  {stage.tools_used.map((tool, toolIdx) => (
                    <span
                      key={toolIdx}
                      className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              {/* Skills Grid */}
              <div className="grid md:grid-cols-3 gap-4">
                {/* Technical Skills */}
                <div>
                  <h5 className="text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
                    <Database className="h-4 w-4" />
                    Technical Skills
                  </h5>
                  <ul className="space-y-1">
                    {stage.technical_skills_developed.map((skill, skillIdx) => (
                      <li key={skillIdx} className="text-sm text-slate-600 flex items-start gap-2">
                        <span className="text-blue-500 mt-1">•</span>
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Cognitive Skills */}
                <div>
                  <h5 className="text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
                    <Layers className="h-4 w-4" />
                    Cognitive Skills
                  </h5>
                  <ul className="space-y-1">
                    {stage.cognitive_skills_used.map((skill, skillIdx) => (
                      <li key={skillIdx} className="text-sm text-slate-600 flex items-start gap-2">
                        <span className="text-purple-500 mt-1">•</span>
                        <span>{skill.replace(/_/g, ' ')}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Soft Skills */}
                <div>
                  <h5 className="text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
                    <TrendingUp className="h-4 w-4" />
                    Soft Skills
                  </h5>
                  <ul className="space-y-1">
                    {stage.soft_skills_used.map((skill, skillIdx) => (
                      <li key={skillIdx} className="text-sm text-slate-600 flex items-start gap-2">
                        <span className="text-green-500 mt-1">•</span>
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Learning Curve Summary */}
        <div className="mb-4 p-4 bg-white border border-blue-200 rounded-xl">
          <h5 className="font-semibold text-blue-900 mb-2">Learning Curve</h5>
          <p className="text-sm text-blue-800">{path.learning_curve_summary}</p>
        </div>

        {/* Potential Friction Points */}
        {path.potential_friction_points && path.potential_friction_points.length > 0 && (
          <div className="p-4 bg-white border border-yellow-200 rounded-xl">
            <h5 className="font-semibold text-yellow-900 mb-2">Potential Areas of Focus</h5>
            <ul className="list-disc list-inside space-y-1 text-sm text-yellow-800">
              {path.potential_friction_points.map((point, pointIdx) => (
                <li key={pointIdx}>{point}</li>
              ))}
            </ul>
          </div>
        )}
          </div>
        )}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-blue-500 mx-auto mb-4" />
          <p className="text-slate-600">Generating career path tree...</p>
        </div>
      </div>
    );
  }

  if (error || !careerTree) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <p className="text-red-600 mb-4">{error || 'Failed to load career path tree'}</p>
          <button
            onClick={() => router.push('/graduate-analytics/results')}
            className="px-6 py-3 rounded-xl bg-blue-500 text-white hover:bg-blue-600 transition"
          >
            Back to Analytics
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push('/graduate-analytics/results')}
              className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Analytics
            </button>
            <h1 className="text-xl font-bold">Career Path Tree</h1>
            <div className="w-24"></div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h2 className="text-3xl font-bold mb-4">Your Career Path Tree</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Three distinct career paths aligned with your cognitive profile, psychological patterns, and academic readiness.
          </p>
          <p className="text-sm text-slate-500 mt-2 italic">
            These are categories based on alignment, not rankings. All three paths are different from each other.
          </p>
        </motion.div>

        {/* Career Path Tree */}
        <div className="space-y-8">
          {renderCareerPath(careerTree.strongly_aligned, 'strongly_aligned', 0)}
          {renderCareerPath(careerTree.moderately_aligned, 'moderately_aligned', 1)}
          {renderCareerPath(careerTree.exploratory, 'exploratory', 2)}
        </div>

        {/* Safety Notice */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="p-6 bg-slate-100 border border-slate-300 rounded-xl"
        >
          <p className="text-sm text-slate-700">
            <strong>Note:</strong> These career paths are industry-typical examples for informational purposes only.
            They are not recommendations, rankings, or guarantees. Career paths vary by individual circumstances,
            market conditions, and personal choices. All three paths are different and represent distinct career trajectories.
          </p>
        </motion.div>
      </div>
    </div>
  );
}

