"use client";

/**
 * SIMPLE CAREER STIMULATION CTA
 * 
 * A redirect-based CTA component for degrees that use path stimulation pages
 * Shows personalized descriptions and redirects to path stimulation
 */

import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Zap } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface SimpleCareerStimulationCTAProps {
  userId: string;
  year: 1 | 2 | 3 | 4;
  degreeName: string;
  description: string;
  gradient: string;
  icon: React.ReactNode;
  redirectPath: string; // Path to redirect to (e.g., '/graduate-analytics/ba-sociology-y1/path-stimulation')
}

export function SimpleCareerStimulationCTA({
  userId,
  year,
  degreeName,
  description,
  gradient,
  icon,
  redirectPath,
}: SimpleCareerStimulationCTAProps) {
  const router = useRouter();

  const handleExplore = () => {
    router.push(`${redirectPath}?user_id=${userId}`);
  };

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
              Click below to explore AI-powered career paths tailored to your {degreeName} profile.
            </p>
          </div>
          
          {/* CTA Button */}
          <div className="text-center mb-6">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleExplore}
              className="inline-flex items-center gap-3 px-10 py-5 bg-white text-slate-900 font-bold rounded-xl hover:bg-slate-50 transition-all shadow-2xl hover:shadow-3xl text-lg"
            >
              <span>Explore Your Career Paths</span>
              <ArrowRight className="w-6 h-6" />
            </motion.button>
          </div>
          
          {/* Footer Info */}
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
              <Zap className="w-5 h-5" />
              <p className="text-white/90 text-sm font-medium">
                AI-powered personalized career paths with detailed insights, timelines, and reality checks.
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
