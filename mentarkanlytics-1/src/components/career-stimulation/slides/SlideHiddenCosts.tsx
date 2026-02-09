"use client";

/**
 * SLIDE 4: HIDDEN COSTS
 * What you sacrifice - opportunity cost, relationships, mental health
 */

import { motion } from "framer-motion";
import { DollarSign, Heart, Brain, Users } from "lucide-react";
import { StorySlide } from "../StorySlideshow";

interface SlideHiddenCostsProps {
  slide: StorySlide;
}

export function SlideHiddenCosts({ slide }: SlideHiddenCostsProps) {
  return (
    <div className={`h-full w-full bg-gradient-to-br ${slide.gradient} flex items-center justify-center p-8`}>
      <div className="max-w-4xl w-full">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="text-8xl mb-6"
          >
            {slide.emoji}
          </motion.div>
          <h1 className="text-white text-4xl md:text-6xl font-black mb-4">
            {slide.content.heading}
          </h1>
          {slide.content.subheading && (
            <p className="text-white/80 text-xl md:text-2xl font-medium">
              {slide.content.subheading}
            </p>
          )}
        </motion.div>

        {/* Cost Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {slide.content.body.split('\n\n').map((cost, idx) => {
            const icons = [DollarSign, Heart, Brain, Users];
            const Icon = icons[idx % icons.length];
            
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9, rotateX: -15 }}
                animate={{ opacity: 1, scale: 1, rotateX: 0 }}
                transition={{ delay: idx * 0.2, type: "spring" }}
                className="bg-black/40 backdrop-blur-md rounded-3xl p-8 border-2 border-white/10 hover:border-white/30 transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white/10 rounded-xl">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-white text-lg leading-relaxed">{cost}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Total Cost Summary */}
        {slide.content.stats && slide.content.stats.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="bg-gradient-to-r from-red-500/20 to-orange-500/20 backdrop-blur-md rounded-2xl p-8 border-2 border-red-500/30"
          >
            <h3 className="text-white text-2xl font-bold mb-4 text-center">
              The Real Cost
            </h3>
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

        {/* Warning */}
        {slide.content.callout && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="mt-8 text-center"
          >
            <p className="text-white/70 text-lg font-medium italic">
              {slide.content.callout.text}
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}

