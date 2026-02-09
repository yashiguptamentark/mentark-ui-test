"use client";

/**
 * COMPUTER SCIENCE CAREER STIMULATION CTA
 * 
 * Shows top 3 personalized career paths at the end of results page
 * User clicks a path → generates personalized slides → shows StorySlideshow
 */

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Loader2, Zap } from 'lucide-react';
import { StorySlideshow } from './StorySlideshow';
import type { GeneratedPath } from '@/lib/career-stimulation/bscCsPathGenerator';
import type { PathTemplate } from '@/lib/career-stimulation/bscMathPathGenerator';
import { getTop3RecommendedCsPaths } from '@/lib/career-stimulation/csPathRecommendation';
import type { BScMathAnalytics } from '@/lib/career-stimulation/bscMathPathGenerator';
import type { BScCsY1Analytics } from '@/lib/analytics/bsc-cs-y1-analytics';
import type { BScCsY2Analytics } from '@/lib/analytics/bsc-cs-y2-analytics';
import type { BScCsY3Analytics } from '@/lib/analytics/bsc-cs-y3-analytics';
import { transformCsY1Analytics, transformCsY2Analytics } from '@/lib/career-stimulation/bscCsAnalyticsTransformer';
import { getBScCsTemplates } from '@/lib/career-stimulation/pathTemplates/getBScCsTemplates';

interface CsCareerStimulationCTAProps {
  userId: string;
  year: 1 | 2 | 3;
  csAnalytics: BScCsY1Analytics | BScCsY2Analytics | BScCsY3Analytics;
}

export function CsCareerStimulationCTA({
  userId,
  year,
  csAnalytics,
}: CsCareerStimulationCTAProps) {
  const [selectedPath, setSelectedPath] = useState<GeneratedPath | null>(null);
  const [isGenerating, setIsGenerating] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  // Transform CS analytics to path generator format based on year
  let pathAnalytics: BScMathAnalytics;
  let recommendedPaths: PathTemplate[] = [];
  
  if (year === 1) {
    pathAnalytics = transformCsY1Analytics(csAnalytics as BScCsY1Analytics, userId, 19);
    recommendedPaths = getTop3RecommendedCsPaths(pathAnalytics, csAnalytics as BScCsY1Analytics);
  } else if (year === 2) {
    pathAnalytics = transformCsY2Analytics(csAnalytics as BScCsY2Analytics, userId, 20);
    // For Year 2, get available templates (currently returns empty array until Y2 templates are created)
    const allTemplates = getBScCsTemplates(2);
    if (allTemplates.length > 0) {
      // When Y2 templates exist, we can use recommendation logic here
      recommendedPaths = allTemplates.slice(0, 3);
    }
    // If no templates, recommendedPaths stays empty and component will return null
  } else {
    // Year 3 - use templates if available
    const allTemplates = getBScCsTemplates(3);
    if (allTemplates.length > 0) {
      recommendedPaths = allTemplates.slice(0, 3);
    } else {
      recommendedPaths = [];
    }
  }
  
  // Don't show CTA if no paths are available
  if (recommendedPaths.length === 0) {
    return null;
  }
  
  const handlePathClick = async (path: PathTemplate) => {
    setIsGenerating(path.id);
    setError(null);
    
    try {
      const response = await fetch('/api/career-paths/bsc-cs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          user_id: userId,
          year,
          path_ids: [path.id],
        }),
      });
      
      if (!response.ok) {
        let errorMessage = 'Failed to generate path';
        try {
          const errorData = await response.json();
          errorMessage = errorData.error || errorData.details || errorMessage;
        } catch (parseError) {
          // If JSON parsing fails, use status text
          errorMessage = response.statusText || errorMessage;
        }
        throw new Error(errorMessage);
      }
      
      let data;
      try {
        data = await response.json();
      } catch (parseError) {
        throw new Error('Invalid response format from server');
      }
      
      // API returns { paths: [...], metadata: {...} }
      if (data.paths && Array.isArray(data.paths) && data.paths.length > 0) {
        setSelectedPath(data.paths[0] as GeneratedPath);
      } else {
        throw new Error(data.error || 'No paths generated');
      }
    } catch (err) {
      setError((err as Error).message);
      console.error('Path generation error:', err);
    } finally {
      setIsGenerating(null);
    }
  };
  
  const handleBack = () => {
    setSelectedPath(null);
    setError(null);
  };
  
  // Show slideshow if path is generated
  if (selectedPath) {
    return (
      <div className="fixed inset-0 z-50 bg-black">
        <StorySlideshow
          path={selectedPath}
          onClose={() => {
            setSelectedPath(null);
            setError(null);
          }}
          onBack={handleBack}
        />
      </div>
    );
  }
  
  // Show CTA with 3 recommended paths
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8 }}
      className="mb-8"
    >
      <div className="bg-gradient-to-br from-blue-600 via-cyan-600 to-teal-600 rounded-3xl shadow-2xl p-8 md:p-12 text-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }} />
        </div>
        
        <div className="relative z-10">
          {/* Header */}
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.9, type: "spring" }}
              className="inline-flex items-center justify-center w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full mb-4"
            >
              <Sparkles className="w-8 h-8 text-white" />
            </motion.div>
            
            <h2 className="text-4xl md:text-5xl font-black mb-4">
              Your Personalized Career Paths
            </h2>
            <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto">
              Based on your computer science profile, here are the 3 best career paths for you. 
              Click any path to see your personalized journey.
            </p>
          </div>
          
          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-500/20 border border-red-400/50 rounded-xl backdrop-blur-sm">
              <p className="text-red-100 font-medium">{error}</p>
            </div>
          )}
          
          {/* 3 Recommended Paths */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {recommendedPaths.map((path, idx) => (
              <motion.button
                key={path.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.0 + idx * 0.1 }}
                onClick={() => handlePathClick(path)}
                disabled={isGenerating !== null}
                className={`
                  relative group p-6 rounded-2xl border-2 transition-all
                  bg-gradient-to-br ${path.gradient}
                  ${isGenerating === path.id ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105 hover:shadow-2xl'}
                  border-white/30 hover:border-white/50
                  text-left
                `}
              >
                {/* Badge */}
                <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1 text-sm font-bold">
                  #{idx + 1} Match
                </div>
                
                {/* Icon */}
                <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform">
                  {path.icon}
                </div>
                
                {/* Title */}
                <h3 className="text-2xl font-black text-white mb-2">
                  {path.title}
                </h3>
                
                {/* Name */}
                <p className="text-white/90 text-sm font-medium mb-3">
                  {path.name}
                </p>
                
                {/* Description */}
                <p className="text-white/80 text-sm leading-relaxed mb-4">
                  {path.description}
                </p>
                
                {/* CTA */}
                <div className="flex items-center gap-2 text-white font-bold text-sm group-hover:gap-3 transition-all">
                  <span>Explore Path</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
                
                {/* Loading Overlay */}
                {isGenerating === path.id && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-2xl backdrop-blur-sm">
                    <div className="text-center">
                      <Loader2 className="w-8 h-8 text-white animate-spin mx-auto mb-2" />
                      <p className="text-white text-sm font-medium">Generating...</p>
                    </div>
                  </div>
                )}
                
                {/* Hover Effect */}
                <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity" />
              </motion.button>
            ))}
          </div>
          
          {/* Footer Info */}
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
              <Zap className="w-5 h-5" />
              <p className="text-white/90 text-sm font-medium">
                Each path is AI-generated and personalized to your profile. Generation takes 10-30 seconds.
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

