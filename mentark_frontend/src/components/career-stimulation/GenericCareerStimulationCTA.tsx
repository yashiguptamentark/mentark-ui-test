"use client";

/**
 * GENERIC CAREER STIMULATION CTA
 * 
 * A reusable CTA component that works with /api/career-paths/generate
 * Shows personalized career paths with exciting descriptions
 */

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Loader2, Zap, Target, Rocket, TrendingUp } from 'lucide-react';
import { StorySlideshow } from './StorySlideshow';

interface GenericCareerStimulationCTAProps {
  userId: string;
  year: 1 | 2 | 3 | 4;
  branch: string; // Branch code for API (e.g., 'CSE', 'BA', 'Commerce')
  degreeName: string; // Display name (e.g., "Computer Science", "Sociology")
  description: string; // Personalized hook description
  gradient: string; // Tailwind gradient classes
  icon: React.ReactNode; // Icon component
  alignments?: Array<{ id: 'strong' | 'moderate' | 'exploratory'; label: string; description: string; icon: React.ReactNode }>;
}

export function GenericCareerStimulationCTA({
  userId,
  year,
  branch,
  degreeName,
  description,
  gradient,
  icon,
  alignments = [
    { id: 'strong', label: 'Strong Match', description: 'Paths that align perfectly with your profile', icon: <Target className="w-5 h-5" /> },
    { id: 'moderate', label: 'Moderate Fit', description: 'Paths with good potential for growth', icon: <TrendingUp className="w-5 h-5" /> },
    { id: 'exploratory', label: 'Exploratory', description: 'New directions worth exploring', icon: <Rocket className="w-5 h-5" /> },
  ],
}: GenericCareerStimulationCTAProps) {
  const [selectedAlignment, setSelectedAlignment] = useState<'strong' | 'moderate' | 'exploratory' | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedPath, setGeneratedPath] = useState<any>(null);

  const handleGeneratePath = async (alignment: 'strong' | 'moderate' | 'exploratory') => {
    setSelectedAlignment(alignment);
    setIsGenerating(true);
    setError(null);

    try {
      const response = await fetch('/api/career-paths/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          user_id: userId,
          branch,
          year,
          selected_alignment: alignment,
        }),
      });

      if (!response.ok) {
        let errorMessage = 'Failed to generate career path';
        try {
          const errorData = await response.json();
          errorMessage = errorData.error || errorData.details || errorMessage;
        } catch (parseError) {
          errorMessage = response.statusText || errorMessage;
        }
        throw new Error(errorMessage);
      }

      const data = await response.json();
      
      if (data.success && data.data && data.data.career_paths && data.data.career_paths.length > 0) {
        // The API returns CareerPath format, but StorySlideshow expects GeneratedPath format
        // For now, redirect to path stimulation page instead of showing slideshow directly
        // This is a simpler approach that works for all degrees
        window.location.href = `/graduate-analytics/path-stimulation?user_id=${userId}&branch=${branch}&year=${year}&alignment=${alignment}`;
        return;
      } else {
        throw new Error(data.error || 'No path generated');
      }
    } catch (err) {
      setError((err as Error).message);
      console.error('Path generation error:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleBack = () => {
    setGeneratedPath(null);
    setSelectedAlignment(null);
    setError(null);
  };

  // Show slideshow if path is generated
  if (generatedPath) {
    return (
      <div className="fixed inset-0 z-50 bg-black">
        <StorySlideshow
          path={generatedPath}
          onClose={() => {
            setGeneratedPath(null);
            setSelectedAlignment(null);
            setError(null);
          }}
          onBack={handleBack}
        />
      </div>
    );
  }

  // Show CTA with alignment options
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8 }}
      className="mb-8"
    >
      <div className={`bg-gradient-to-br ${gradient} rounded-3xl shadow-2xl p-8 md:p-12 text-white relative overflow-hidden`}>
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
              {icon}
            </motion.div>
            
            <h2 className="text-4xl md:text-5xl font-black mb-4">
              Your Personalized Career Paths
            </h2>
            <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto mb-2">
              {description}
            </p>
            <p className="text-lg text-white/80 max-w-xl mx-auto">
              Choose an alignment style to see your personalized journey tailored to your {degreeName} profile.
            </p>
          </div>
          
          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-500/20 border border-red-400/50 rounded-xl backdrop-blur-sm">
              <p className="text-red-100 font-medium">{error}</p>
            </div>
          )}
          
          {/* Alignment Options */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {alignments.map((alignment, idx) => (
              <motion.button
                key={alignment.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.0 + idx * 0.1 }}
                onClick={() => handleGeneratePath(alignment.id)}
                disabled={isGenerating}
                className={`
                  relative group p-6 rounded-2xl border-2 transition-all
                  bg-white/10 backdrop-blur-sm
                  ${isGenerating ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105 hover:bg-white/20 hover:shadow-2xl'}
                  border-white/30 hover:border-white/50
                  text-left
                `}
              >
                {/* Icon */}
                <div className="text-4xl mb-4 transform group-hover:scale-110 transition-transform text-white">
                  {alignment.icon}
                </div>
                
                {/* Title */}
                <h3 className="text-2xl font-black text-white mb-2">
                  {alignment.label}
                </h3>
                
                {/* Description */}
                <p className="text-white/80 text-sm leading-relaxed mb-4">
                  {alignment.description}
                </p>
                
                {/* CTA */}
                <div className="flex items-center gap-2 text-white font-bold text-sm group-hover:gap-3 transition-all">
                  <span>Explore Path</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
                
                {/* Loading Overlay */}
                {isGenerating && selectedAlignment === alignment.id && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-2xl backdrop-blur-sm">
                    <div className="text-center">
                      <Loader2 className="w-8 h-8 text-white animate-spin mx-auto mb-2" />
                      <p className="text-white text-sm font-medium">Generating your path...</p>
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
