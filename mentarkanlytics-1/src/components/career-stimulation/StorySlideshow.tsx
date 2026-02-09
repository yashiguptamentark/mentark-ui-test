"use client";

/**
 * SPOTIFY WRAPPED-STYLE STORY SLIDESHOW
 * 
 * Full-screen immersive slide experience for career path exploration
 * Features: Swipe navigation, progress dots, animations, share functionality
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Share2, ArrowRight, ArrowLeft, Download } from "lucide-react";
import { SlideRealityCheck } from "./slides/SlideRealityCheck";
import { SlideTheGrind } from "./slides/SlideTheGrind";
import { SlideTimeline } from "./slides/SlideTimeline";
import { SlideHiddenCosts } from "./slides/SlideHiddenCosts";
import { SlideWhatBreaks } from "./slides/SlideWhatBreaks";
import { SlideSummary } from "./slides/SlideSummary";
import type { GeneratedPath as PhysicsGeneratedPath } from "@/lib/career-stimulation/bscPhysicsPathGenerator";
import type { GeneratedPath as MathGeneratedPath } from "@/lib/career-stimulation/bscMathPathGenerator";
import type { GeneratedPath as CsGeneratedPath } from "@/lib/career-stimulation/bscCsPathGenerator";

// Union type to support Physics, Math, and CS paths
type GeneratedPath = PhysicsGeneratedPath | MathGeneratedPath | CsGeneratedPath;

export interface StorySlide {
  id: number;
  title: string;
  emoji: string;
  gradient: string;
  content: {
    heading: string;
    subheading?: string;
    body: string;
    stats?: Array<{ label: string; value: string; icon?: string }>;
    callout?: { type: "warning" | "info" | "success"; text: string };
  };
}

interface StorySlideshowProps {
  path: GeneratedPath;
  analytics?: any;
  onClose: () => void;
  onBack?: () => void;
  onComplete?: () => void;
}

export function StorySlideshow({
  path,
  analytics,
  onClose,
  onBack,
  onComplete,
}: StorySlideshowProps) {
  // Extract data from GeneratedPath
  const pathTitle = path.title;
  const pathIcon = path.icon;
  const pathGradient = path.gradient;
  const slides = path.slides.map(slide => ({
    id: slide.id,
    title: slide.title,
    emoji: slide.emoji,
    gradient: slide.gradient,
    content: slide.content,
  }));
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState<"forward" | "backward">("forward");
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const totalSlides = slides.length + 1; // +1 for summary slide
  const isLastSlide = currentSlide === totalSlides - 1;

  // Swipe detection
  const minSwipeDistance = 50;

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe && currentSlide < totalSlides - 1) {
      handleNext();
    }
    if (isRightSwipe && currentSlide > 0) {
      handlePrevious();
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" && currentSlide < totalSlides - 1) {
        handleNext();
      }
      if (e.key === "ArrowLeft" && currentSlide > 0) {
        handlePrevious();
      }
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentSlide, totalSlides]);

  const handleNext = () => {
    if (currentSlide < totalSlides - 1) {
      setDirection("forward");
      setCurrentSlide(currentSlide + 1);
      
      if (currentSlide === totalSlides - 2) {
        onComplete?.();
      }
    }
  };

  const handlePrevious = () => {
    if (currentSlide > 0) {
      setDirection("backward");
      setCurrentSlide(currentSlide - 1);
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${pathTitle} - Career Path`,
          text: `Check out this career path analysis for ${pathTitle}`,
          url: window.location.href,
        });
      } catch (err) {
        console.log("Share failed:", err);
      }
    }
  };

  const slideVariants = {
    enter: (direction: "forward" | "backward") => ({
      x: direction === "forward" ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction: "forward" | "backward") => ({
      zIndex: 0,
      x: direction === "forward" ? -1000 : 1000,
      opacity: 0,
    }),
  };

  const renderSlide = () => {
    if (currentSlide === totalSlides - 1) {
      return (
        <SlideSummary
          pathTitle={pathTitle}
          pathIcon={pathIcon}
          pathGradient={pathGradient}
          slides={slides}
          analytics={analytics}
        />
      );
    }

    const slide = slides[currentSlide];
    
    // Render different slide components based on ID
    switch (slide.id) {
      case 1:
        return <SlideRealityCheck slide={slide} />;
      case 2:
        return <SlideTheGrind slide={slide} />;
      case 3:
        return <SlideTimeline slide={slide} />;
      case 4:
        return <SlideHiddenCosts slide={slide} />;
      case 5:
        return <SlideWhatBreaks slide={slide} />;
      default:
        return <SlideRealityCheck slide={slide} />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black">
      {/* Top Bar */}
      <div className="absolute top-0 left-0 right-0 z-10 bg-gradient-to-b from-black/80 to-transparent p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-4xl">{pathIcon}</span>
            <div>
              <h2 className="text-white font-bold text-lg">{pathTitle}</h2>
              <p className="text-white/70 text-sm">
                {currentSlide + 1} of {totalSlides}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            {onBack && (
              <button
                onClick={onBack}
                className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white text-sm font-medium"
              >
                ← Back
              </button>
            )}
            <button
              onClick={handleShare}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            >
              <Share2 className="w-5 h-5 text-white" />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            >
              <X className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="flex gap-1 mt-4">
          {Array.from({ length: totalSlides }).map((_, idx) => (
            <div
              key={idx}
              className="flex-1 h-1 rounded-full overflow-hidden bg-white/20"
            >
              <motion.div
                className="h-full bg-white"
                initial={{ width: "0%" }}
                animate={{ width: idx <= currentSlide ? "100%" : "0%" }}
                transition={{ duration: 0.3 }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Slide Content */}
      <div
        className="h-full w-full flex items-center justify-center"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentSlide}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 },
            }}
            className="w-full h-full"
          >
            {renderSlide()}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Buttons */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 z-10">
        {currentSlide > 0 && (
          <button
            onClick={handlePrevious}
            className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-medium flex items-center gap-2 transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
            Previous
          </button>
        )}
        
        {currentSlide < totalSlides - 1 && (
          <button
            onClick={handleNext}
            className="px-6 py-3 rounded-full bg-white hover:bg-white/90 text-black font-medium flex items-center gap-2 transition-all shadow-lg"
          >
            {isLastSlide ? "Finish" : "Next"}
            <ArrowRight className="w-5 h-5" />
          </button>
        )}
        
        {isLastSlide && (
          <button
            onClick={onClose}
            className="px-6 py-3 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-medium flex items-center gap-2 transition-all shadow-lg"
          >
            Back to Results
            <Download className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Progress Dots (Mobile) */}
      <div className="md:hidden absolute bottom-20 left-1/2 -translate-x-1/2 flex gap-2">
        {Array.from({ length: totalSlides }).map((_, idx) => (
          <button
            key={idx}
            onClick={() => {
              setDirection(idx > currentSlide ? "forward" : "backward");
              setCurrentSlide(idx);
            }}
            className={`w-2 h-2 rounded-full transition-all ${
              idx === currentSlide
                ? "bg-white w-6"
                : "bg-white/40 hover:bg-white/60"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

