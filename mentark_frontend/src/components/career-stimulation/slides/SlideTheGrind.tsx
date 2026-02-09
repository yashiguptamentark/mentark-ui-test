"use client";

/**
 * SLIDE 2: THE GRIND
 * Visceral, emotional slide showing daily reality
 */

import { motion } from "framer-motion";
import { Coffee, Moon, Heart, Users } from "lucide-react";
import { StorySlide } from "../StorySlideshow";

interface SlideTheGrindProps {
  slide: StorySlide;
}

export function SlideTheGrind({ slide }: SlideTheGrindProps) {
  return (
    <div className={`h-full w-full bg-gradient-to-br ${slide.gradient} flex items-center justify-center p-8`}>
      <div className="max-w-4xl w-full">
        {/* Animated Header */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="text-8xl mb-6"
          >
            {slide.emoji}
          </motion.div>
          <h1 className="text-white text-5xl md:text-7xl font-black mb-4">
            {slide.content.heading}
          </h1>
          {slide.content.subheading && (
            <p className="text-white/80 text-xl md:text-2xl font-medium">
              {slide.content.subheading}
            </p>
          )}
        </motion.div>

        {/* Timeline Cards */}
        <div className="space-y-4 mb-8">
          {slide.content.body.split('\n\n').map((section, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + idx * 0.2 }}
              className="bg-black/30 backdrop-blur-md rounded-2xl p-6 border border-white/10"
            >
              <p className="text-white text-lg md:text-xl leading-relaxed">
                {section}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Reality Icons */}
        {slide.content.stats && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 text-center">
              <Coffee className="w-8 h-8 text-white mx-auto mb-2" />
              <p className="text-white/80 text-sm">12-14 hour days</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 text-center">
              <Moon className="w-8 h-8 text-white mx-auto mb-2" />
              <p className="text-white/80 text-sm">Minimal sleep</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 text-center">
              <Heart className="w-8 h-8 text-white mx-auto mb-2" />
              <p className="text-white/80 text-sm">Dating? Maybe online</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 text-center">
              <Users className="w-8 h-8 text-white mx-auto mb-2" />
              <p className="text-white/80 text-sm">Friends = lab mates</p>
            </div>
          </motion.div>
        )}

        {/* Callout */}
        {slide.content.callout && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0 }}
            className="mt-8 bg-red-500/20 border-2 border-red-500/50 rounded-2xl p-6"
          >
            <p className="text-white text-xl font-bold text-center">
              {slide.content.callout.text}
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}

