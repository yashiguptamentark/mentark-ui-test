"use client";

/**
 * SLIDE 1: REALITY CHECK
 * Spotify Wrapped-style design with bold typography and stats
 */

import { motion } from "framer-motion";
import { AlertCircle, Target, Clock, TrendingUp } from "lucide-react";
import { StorySlide } from "../StorySlideshow";

interface SlideRealityCheckProps {
  slide: StorySlide;
}

export function SlideRealityCheck({ slide }: SlideRealityCheckProps) {
  return (
    <div className={`h-full w-full bg-gradient-to-br ${slide.gradient} flex items-center justify-center p-8`}>
      <div className="max-w-4xl w-full">
        {/* Emoji Header */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
          className="text-center mb-8"
        >
          <div className="text-9xl mb-4">{slide.emoji}</div>
          <h1 className="text-white text-5xl md:text-7xl font-black mb-4 tracking-tight">
            {slide.content.heading}
          </h1>
          {slide.content.subheading && (
            <p className="text-white/80 text-2xl md:text-3xl font-medium">
              {slide.content.subheading}
            </p>
          )}
        </motion.div>

        {/* Stats Grid */}
        {slide.content.stats && slide.content.stats.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
          >
            {slide.content.stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + idx * 0.1 }}
                className="bg-white/10 backdrop-blur-md rounded-2xl p-6 text-center"
              >
                {stat.icon && (
                  <div className="text-4xl mb-2">{stat.icon}</div>
                )}
                <div className="text-white text-3xl md:text-4xl font-bold mb-1">
                  {stat.value}
                </div>
                <div className="text-white/70 text-sm font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Body Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="bg-white/10 backdrop-blur-md rounded-3xl p-8 md:p-12 text-white"
        >
          <div className="prose prose-lg prose-invert max-w-none">
            {slide.content.body.split('\n\n').map((paragraph, idx) => (
              <p key={idx} className="text-white/90 text-lg md:text-xl leading-relaxed mb-4">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Callout */}
          {slide.content.callout && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.0 }}
              className={`mt-6 p-6 rounded-2xl flex items-start gap-4 ${
                slide.content.callout.type === "warning"
                  ? "bg-yellow-500/20 border-2 border-yellow-500/50"
                  : slide.content.callout.type === "info"
                  ? "bg-blue-500/20 border-2 border-blue-500/50"
                  : "bg-green-500/20 border-2 border-green-500/50"
              }`}
            >
              <AlertCircle className="w-6 h-6 flex-shrink-0 mt-1" />
              <p className="text-lg font-medium">{slide.content.callout.text}</p>
            </motion.div>
          )}
        </motion.div>

        {/* Swipe Hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, repeat: Infinity, duration: 2 }}
          className="text-center mt-8 text-white/50 text-sm font-medium"
        >
          Swipe or click "Next" to continue →
        </motion.div>
      </div>
    </div>
  );
}

