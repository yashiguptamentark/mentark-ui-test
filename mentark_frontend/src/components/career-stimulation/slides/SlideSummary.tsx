"use client";

/**
 * SLIDE 6: SUMMARY
 * Final recap card - Spotify Wrapped style summary
 */

import { motion } from "framer-motion";
import { CheckCircle2, Download, Share2, ArrowRight } from "lucide-react";
import { StorySlide } from "../StorySlideshow";

interface SlideSummaryProps {
  pathTitle: string;
  pathIcon: string;
  pathGradient: string;
  slides: StorySlide[];
  analytics?: any;
}

export function SlideSummary({
  pathTitle,
  pathIcon,
  pathGradient,
  slides,
  analytics,
}: SlideSummaryProps) {
  return (
    <div className={`h-full w-full bg-gradient-to-br ${pathGradient} flex items-center justify-center p-8`}>
      <div className="max-w-3xl w-full">
        {/* Header */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 150 }}
          className="text-center mb-12"
        >
          <div className="text-9xl mb-6">{pathIcon}</div>
          <h1 className="text-white text-5xl md:text-7xl font-black mb-4">
            {pathTitle}
          </h1>
          <p className="text-white/80 text-2xl font-medium">
            Your Journey Mapped
          </p>
        </motion.div>

        {/* Summary Cards */}
        <div className="grid gap-4 mb-8">
          {slides.map((slide, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.15 }}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 flex items-center gap-4"
            >
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-2xl">
                  {slide.emoji}
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-white font-bold text-lg mb-1">
                  {slide.content.heading}
                </h3>
                {slide.content.subheading && (
                  <p className="text-white/70 text-sm">{slide.content.subheading}</p>
                )}
              </div>
              <div className="flex-shrink-0">
                <CheckCircle2 className="w-6 h-6 text-green-400" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Key Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="bg-black/40 backdrop-blur-md rounded-3xl p-8 mb-8 border-2 border-white/20"
        >
          <h3 className="text-white text-center text-2xl font-bold mb-6">
            The Numbers
          </h3>
          <div className="grid grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-white text-4xl font-black mb-2">5</div>
              <div className="text-white/70 text-sm">Slides Completed</div>
            </div>
            <div className="text-center">
              <div className="text-white text-4xl font-black mb-2">100%</div>
              <div className="text-white/70 text-sm">Personalized</div>
            </div>
            <div className="text-center">
              <div className="text-white text-4xl font-black mb-2">✓</div>
              <div className="text-white/70 text-sm">Reality Checked</div>
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.0 }}
          className="text-center"
        >
          <p className="text-white text-xl mb-6">
            Now you know the full picture. The choice is yours.
          </p>
          
          <div className="flex gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-black rounded-full font-bold text-lg hover:bg-white/90 transition-all shadow-2xl flex items-center gap-2">
              <Share2 className="w-5 h-5" />
              Share This
            </button>
            <button className="px-8 py-4 bg-white/10 backdrop-blur-md text-white rounded-full font-bold text-lg hover:bg-white/20 transition-all border-2 border-white/30 flex items-center gap-2">
              <ArrowRight className="w-5 h-5" />
              View Other Paths
            </button>
          </div>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-12 text-center text-white/50 text-sm"
        >
          <p>
            Generated with AI • Personalized for you • {new Date().toLocaleDateString()}
          </p>
        </motion.div>
      </div>
    </div>
  );
}

