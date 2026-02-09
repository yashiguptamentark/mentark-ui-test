"use client";

/**
 * SLIDE 3: TIMELINE
 * Mid-term progression with age markers
 */

import { motion } from "framer-motion";
import { Calendar, TrendingUp, Briefcase } from "lucide-react";
import { StorySlide } from "../StorySlideshow";

interface SlideTimelineProps {
  slide: StorySlide;
}

export function SlideTimeline({ slide }: SlideTimelineProps) {
  return (
    <div className={`h-full w-full bg-gradient-to-br ${slide.gradient} flex items-center justify-center p-8`}>
      <div className="max-w-4xl w-full">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="text-8xl mb-6">{slide.emoji}</div>
          <h1 className="text-white text-5xl md:text-7xl font-black mb-4">
            {slide.content.heading}
          </h1>
          {slide.content.subheading && (
            <p className="text-white/80 text-2xl font-medium">
              {slide.content.subheading}
            </p>
          )}
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-8 top-0 bottom-0 w-1 bg-white/20" />
          
          {/* Timeline Nodes */}
          <div className="space-y-8">
            {slide.content.body.split('\n\n').map((milestone, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.3 }}
                className="relative pl-20"
              >
                {/* Node */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: idx * 0.3 + 0.2, type: "spring" }}
                  className="absolute left-4 top-4 w-9 h-9 rounded-full bg-white flex items-center justify-center"
                >
                  <div className="w-4 h-4 rounded-full bg-gradient-to-br from-blue-500 to-purple-500" />
                </motion.div>

                {/* Content */}
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                  <p className="text-white text-lg md:text-xl leading-relaxed">
                    {milestone}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Stats */}
        {slide.content.stats && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0 }}
            className="mt-12 grid grid-cols-3 gap-4"
          >
            {slide.content.stats.map((stat, idx) => (
              <div key={idx} className="bg-white/10 backdrop-blur-md rounded-xl p-4 text-center">
                <div className="text-white text-3xl font-bold mb-1">{stat.value}</div>
                <div className="text-white/70 text-sm">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}

