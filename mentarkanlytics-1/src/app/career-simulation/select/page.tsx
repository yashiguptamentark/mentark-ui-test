"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, Target, Compass, TrendingUp, ArrowRight, CheckCircle2 } from "lucide-react";
import { ComposedOutput } from "@/lib/composition/types";

type AlignmentType = 'strong' | 'moderate' | 'exploratory';

interface AlignmentOption {
  type: AlignmentType;
  label: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  gradient: string;
  count: number;
}

export default function CareerAlignmentSelectionPage() {
  const router = useRouter();
  const [composedOutput, setComposedOutput] = useState<ComposedOutput | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Load composed output from sessionStorage
    const storedOutput = sessionStorage.getItem('career-simulation-composed-output');
    
    if (storedOutput && storedOutput !== 'undefined' && storedOutput.trim() !== '') {
      try {
        const parsed = JSON.parse(storedOutput) as ComposedOutput;
        if (parsed && typeof parsed === 'object' && parsed.presentation) {
          setComposedOutput(parsed);
        } else {
          setError('Invalid simulation results data format');
        }
      } catch (err) {
        setError('Failed to parse simulation results. Please complete the questions again.');
        console.error('Failed to parse composed output:', err);
      }
    } else {
      setError('No simulation results found. Please complete the questions first.');
    }
    
    setLoading(false);
  }, []);

  const handleAlignmentSelect = (alignment: AlignmentType) => {
    // Store selected alignment in sessionStorage
    sessionStorage.setItem('career-simulation-selected-alignment', alignment);
    // Navigate to career paths page (new route)
    router.push(`/career-simulation/paths?alignment=${alignment}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600">Loading alignment options...</p>
        </div>
      </div>
    );
  }

  if (error || !composedOutput) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <p className="text-red-600 mb-4">{error || 'No simulation data available'}</p>
          <button
            onClick={() => router.push('/graduate-analytics')}
            className="px-6 py-3 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  // Build alignment options - new year-wise system always returns one path per alignment
  // All alignments are always available
  const alignmentOptions: AlignmentOption[] = [
    {
      type: 'strong',
      label: 'Strongly Aligned Career Paths',
      description: 'Career environments that align strongly with your cognitive profile, psychological patterns, and academic readiness. These paths typically match your current capabilities well.',
      icon: <Target className="h-8 w-8" />,
      color: 'green',
      gradient: 'from-green-500 to-emerald-500',
      count: 1, // New system always returns one path per alignment
    },
    {
      type: 'moderate',
      label: 'Moderately Aligned Career Paths',
      description: 'Career environments with moderate alignment to your profile. These paths may require some adaptation but offer good potential for growth and development.',
      icon: <TrendingUp className="h-8 w-8" />,
      color: 'yellow',
      gradient: 'from-yellow-500 to-orange-500',
      count: 1, // New system always returns one path per alignment
    },
    {
      type: 'exploratory',
      label: 'Exploratory Career Paths',
      description: 'Career environments that offer exploratory opportunities. These paths may differ from your current profile but provide interesting alternatives to consider.',
      icon: <Compass className="h-8 w-8" />,
      color: 'blue',
      gradient: 'from-blue-500 to-cyan-500',
      count: 1, // New system always returns one path per alignment
    },
  ];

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
            <h1 className="text-xl font-bold">Career Path Stimulation</h1>
            <div className="w-24"></div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold mb-4">Choose Your Career Path Category</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            These are <strong>categories, not rankings</strong>. Each option represents different career environment types derived from deterministic affinity logic.
          </p>
          <p className="text-sm text-slate-500 mt-2 italic">
            AI does not decide these classifications—they are computed from your cognitive and academic profile.
          </p>
        </motion.div>

        {/* Alignment Options */}
        <div className="space-y-6">
          {alignmentOptions.map((option, idx) => (
            <motion.button
              key={option.type}
              onClick={() => handleAlignmentSelect(option.type)}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ scale: 1.02, y: -4 }}
              whileTap={{ scale: 0.98 }}
              disabled={option.count === 0}
              className={`w-full p-6 rounded-2xl border-2 transition-all text-left ${
                option.count === 0
                  ? 'bg-slate-100 border-slate-300 cursor-not-allowed opacity-50'
                  : option.color === 'green'
                  ? 'bg-white border-green-300 hover:border-green-500 hover:shadow-xl'
                  : option.color === 'yellow'
                  ? 'bg-white border-yellow-300 hover:border-yellow-500 hover:shadow-xl'
                  : 'bg-white border-blue-300 hover:border-blue-500 hover:shadow-xl'
              }`}
            >
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div className={`p-4 rounded-xl bg-gradient-to-r ${option.gradient} text-white flex-shrink-0`}>
                  {option.icon}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-2xl font-bold text-slate-900">{option.label}</h3>
                    {option.count > 0 && (
                      <div className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        option.color === 'green'
                          ? 'bg-green-100 text-green-700'
                          : option.color === 'yellow'
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-blue-100 text-blue-700'
                      }`}>
                        {option.count} {option.count === 1 ? 'path' : 'paths'}
                      </div>
                    )}
                  </div>
                  <p className="text-slate-600 mb-4">{option.description}</p>
                  
                  {option.count === 0 && (
                    <div className="flex items-center gap-2 text-slate-500 text-sm">
                      <CheckCircle2 className="h-4 w-4" />
                      <span>No environments available in this category</span>
                    </div>
                  )}
                  
                  {option.count > 0 && (
                    <div className="flex items-center gap-2 text-blue-600 font-semibold">
                      <span>Explore paths</span>
                      <ArrowRight className="h-5 w-5" />
                    </div>
                  )}
                </div>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Information Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8 p-6 bg-blue-50 border border-blue-200 rounded-xl"
        >
          <h4 className="font-semibold text-blue-900 mb-2">About These Categories</h4>
          <ul className="list-disc list-inside text-sm text-blue-800 space-y-1">
            <li>These classifications are <strong>categories, not rankings or scores</strong></li>
            <li>They are derived from <strong>deterministic affinity logic</strong>, not AI decisions</li>
            <li>Each category represents different work environment types</li>
            <li>Click any option to explore detailed career paths within that category</li>
          </ul>
        </motion.div>
      </div>
    </div>
  );
}

