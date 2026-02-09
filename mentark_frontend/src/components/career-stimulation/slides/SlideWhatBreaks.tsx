"use client";

/**
 * SLIDE 5: WHAT BREAKS FIRST
 * Realistic failure modes with percentages
 */

import { motion } from "framer-motion";
import { AlertTriangle, TrendingDown, RotateCcw } from "lucide-react";
import { StorySlide } from "../StorySlideshow";

interface SlideWhatBreaksProps {
  slide: StorySlide;
}

export function SlideWhatBreaks({ slide }: SlideWhatBreaksProps) {
  return (
    <div className={`h-full w-full bg-gradient-to-br ${slide.gradient} flex items-center justify-center p-8`}>
      <div className="max-w-4xl w-full">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <motion.div
            animate={{ rotate: [0, 5, -5, 5, 0] }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="text-8xl mb-6"
          >
            {slide.emoji}
          </motion.div>
          <h1 className="text-white text-4xl md:text-6xl font-black mb-4">
            {slide.content.heading}
          </h1>
          {slide.content.subheading && (
            <p className="text-white/80 text-xl font-medium">
              {slide.content.subheading}
            </p>
          )}
        </motion.div>

        {/* Failure Mode Cards */}
        <div className="space-y-4 mb-8">
          {slide.content.body.split('\n\n').map((failureMode, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.2 }}
              className="bg-black/40 backdrop-blur-md rounded-2xl p-6 border-l-4 border-red-500"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center">
                    <AlertTriangle className="w-6 h-6 text-red-400" />
                  </div>
                </div>
                <div className="flex-1">
                  <p className="text-white text-lg leading-relaxed">{failureMode}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Success Rate */}
        {slide.content.stats && slide.content.stats.length > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 }}
            className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 backdrop-blur-md rounded-2xl p-8 border-2 border-green-500/30"
          >
            <div className="text-center mb-6">
              <h3 className="text-white text-2xl font-bold mb-2">
                But for those who make it...
              </h3>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {slide.content.stats.map((stat, idx) => (
                <div key={idx} className="text-center">
                  <div className="text-white text-3xl font-black mb-1">{stat.value}</div>
                  <div className="text-white/80 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Bottom Message */}
        {slide.content.callout && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="mt-8 bg-yellow-500/10 border border-yellow-500/30 rounded-2xl p-6"
          >
            <div className="flex items-center gap-3">
              <RotateCcw className="w-6 h-6 text-yellow-400" />
              <p className="text-white text-lg font-medium">
                {slide.content.callout.text}
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

