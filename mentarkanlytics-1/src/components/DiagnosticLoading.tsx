"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FlaskConical, Calculator, Brain, Zap, Target, BookOpen, Clock, TrendingUp } from "lucide-react";
import clsx from "clsx";

type ExamType = "jee" | "neet" | "jee-repeater" | "neet-repeater" | "neet-12th" | "neet-11th" | "jee-11th" | "jee-12th";

type SubjectStep = {
  subject: string;
  message: string;
  icon: React.ReactNode;
  color: string;
};

const examConfigs: Record<ExamType, SubjectStep[]> = {
  "jee": [
    {
      subject: "Physics",
      message: "Analyzing Physics patterns...",
      icon: <Zap className="h-8 w-8" />,
      color: "text-[var(--color-electric)]",
    },
    {
      subject: "Chemistry",
      message: "Decoding Chemistry readiness...",
      icon: <FlaskConical className="h-8 w-8" />,
      color: "text-[var(--color-amber)]",
    },
    {
      subject: "Math",
      message: "Crunching Math performance...",
      icon: <Calculator className="h-8 w-8" />,
      color: "text-[var(--color-mint)]",
    },
    {
      subject: "Blueprint",
      message: "Crafting your personalized blueprint...",
      icon: <Target className="h-8 w-8" />,
      color: "text-[var(--color-electric)]",
    },
  ],
  "neet": [
    {
      subject: "Biology",
      message: "Mapping Biology mastery...",
      icon: <Brain className="h-8 w-8" />,
      color: "text-[var(--color-mint)]",
    },
    {
      subject: "Chemistry",
      message: "Analyzing Chemistry patterns...",
      icon: <FlaskConical className="h-8 w-8" />,
      color: "text-[var(--color-amber)]",
    },
    {
      subject: "Physics",
      message: "Decoding Physics readiness...",
      icon: <Zap className="h-8 w-8" />,
      color: "text-[var(--color-electric)]",
    },
    {
      subject: "Blueprint",
      message: "Crafting your personalized blueprint...",
      icon: <Target className="h-8 w-8" />,
      color: "text-[var(--color-rose)]",
    },
  ],
  "jee-repeater": [
    {
      subject: "Physics",
      message: "Analyzing Physics patterns...",
      icon: <Zap className="h-8 w-8" />,
      color: "text-[var(--color-electric)]",
    },
    {
      subject: "Chemistry",
      message: "Decoding Chemistry readiness...",
      icon: <FlaskConical className="h-8 w-8" />,
      color: "text-[var(--color-amber)]",
    },
    {
      subject: "Math",
      message: "Crunching Math performance...",
      icon: <Calculator className="h-8 w-8" />,
      color: "text-[var(--color-mint)]",
    },
    {
      subject: "Comeback",
      message: "Synthesizing your comeback plan...",
      icon: <Target className="h-8 w-8" />,
      color: "text-[var(--color-orange)]",
    },
  ],
  "neet-repeater": [
    {
      subject: "Biology",
      message: "Mapping Biology recovery...",
      icon: <Brain className="h-8 w-8" />,
      color: "text-[var(--color-mint)]",
    },
    {
      subject: "Chemistry",
      message: "Analyzing Chemistry gaps...",
      icon: <FlaskConical className="h-8 w-8" />,
      color: "text-[var(--color-amber)]",
    },
    {
      subject: "Physics",
      message: "Decoding Physics readiness...",
      icon: <Zap className="h-8 w-8" />,
      color: "text-[var(--color-electric)]",
    },
    {
      subject: "Comeback",
      message: "Synthesizing your comeback plan...",
      icon: <Target className="h-8 w-8" />,
      color: "text-[var(--color-orange)]",
    },
  ],
  "neet-12th": [
    {
      subject: "Foundation",
      message: "Assessing your academic foundation...",
      icon: <BookOpen className="h-8 w-8" />,
      color: "text-[var(--color-electric)]",
    },
    {
      subject: "Time",
      message: "Optimizing your study schedule...",
      icon: <Clock className="h-8 w-8" />,
      color: "text-[var(--color-amber)]",
    },
    {
      subject: "Strategy",
      message: "Building your strategic roadmap...",
      icon: <Target className="h-8 w-8" />,
      color: "text-[var(--color-rose)]",
    },
    {
      subject: "Blueprint",
      message: "Crafting your first-attempt blueprint...",
      icon: <Brain className="h-8 w-8" />,
      color: "text-[var(--color-mint)]",
    },
  ],
  "neet-11th": [
    {
      subject: "Foundation",
      message: "Assessing your 10th foundation...",
      icon: <BookOpen className="h-8 w-8" />,
      color: "text-[var(--color-electric)]",
    },
    {
      subject: "Thinking",
      message: "Analyzing your critical thinking...",
      icon: <Brain className="h-8 w-8" />,
      color: "text-[var(--color-mint)]",
    },
    {
      subject: "Strategy",
      message: "Building your smart study plan...",
      icon: <Target className="h-8 w-8" />,
      color: "text-[var(--color-rose)]",
    },
    {
      subject: "Roadmap",
      message: "Creating your 2-year roadmap...",
      icon: <TrendingUp className="h-8 w-8" />,
      color: "text-[var(--color-amber)]",
    },
  ],
  "jee-11th": [
    {
      subject: "Foundation",
      message: "Assessing your 10th foundation...",
      icon: <BookOpen className="h-8 w-8" />,
      color: "text-[var(--color-electric)]",
    },
    {
      subject: "Problem Solving",
      message: "Analyzing your critical thinking...",
      icon: <Brain className="h-8 w-8" />,
      color: "text-[var(--color-mint)]",
    },
    {
      subject: "Strategy",
      message: "Building your smart study plan...",
      icon: <Target className="h-8 w-8" />,
      color: "text-[var(--color-rose)]",
    },
    {
      subject: "Roadmap",
      message: "Creating your 2-year JEE roadmap...",
      icon: <TrendingUp className="h-8 w-8" />,
      color: "text-[var(--color-amber)]",
    },
  ],
  "jee-12th": [
    {
      subject: "Foundation",
      message: "Assessing your academic foundation...",
      icon: <BookOpen className="h-8 w-8" />,
      color: "text-[var(--color-electric)]",
    },
    {
      subject: "Problem Solving",
      message: "Analyzing problem-solving speed...",
      icon: <Zap className="h-8 w-8" />,
      color: "text-[var(--color-amber)]",
    },
    {
      subject: "Time Management",
      message: "Optimizing board-JEE balance...",
      icon: <Clock className="h-8 w-8" />,
      color: "text-[var(--color-rose)]",
    },
    {
      subject: "Blueprint",
      message: "Crafting your JEE first-attempt blueprint...",
      icon: <Target className="h-8 w-8" />,
      color: "text-[var(--color-mint)]",
    },
  ],
};

interface DiagnosticLoadingProps {
  examType: ExamType;
}

export default function DiagnosticLoading({ examType }: DiagnosticLoadingProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const steps = examConfigs[examType];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % steps.length);
    }, 2000); // Change step every 2 seconds

    return () => clearInterval(interval);
  }, [steps.length]);

  const currentSubject = steps[currentStep];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[var(--color-background)] via-white to-[var(--color-background)] flex items-center justify-center p-4">
      <div className="text-center space-y-8 max-w-md w-full">
        {/* Animated Icon Container */}
        <div className="relative flex items-center justify-center">
          {/* Pulsing rings */}
          <motion.div
            className="absolute w-32 h-32 rounded-full border-2 border-[var(--color-electric)]/20"
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.3, 0, 0.3],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute w-24 h-24 rounded-full border-2 border-[var(--color-electric)]/30"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.4, 0, 0.4],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.3,
            }}
          />
          
          {/* Main Icon */}
          <motion.div
            key={currentStep}
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 180 }}
            transition={{
              type: "spring",
              stiffness: 200,
              damping: 15,
            }}
            className={clsx(
              "relative z-10 p-6 rounded-3xl bg-white shadow-xl ring-1 ring-[var(--color-border)]",
              "flex items-center justify-center"
            )}
          >
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear",
              }}
              className={currentSubject.color}
            >
              {currentSubject.icon}
            </motion.div>
          </motion.div>
        </div>

        {/* Subject Name */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-2"
          >
            <h2 className={clsx("text-2xl font-bold", currentSubject.color)}>
              {currentSubject.subject}
            </h2>
            <p className="text-lg text-slate-600 font-medium">
              {currentSubject.message}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Progress Dots */}
        <div className="flex items-center justify-center gap-2 pt-4">
          {steps.map((_, index) => (
            <motion.div
              key={index}
              className={clsx(
                "h-2 rounded-full transition-all duration-300",
                index === currentStep
                  ? "w-8 bg-[var(--color-electric)]"
                  : "w-2 bg-slate-300"
              )}
              initial={false}
              animate={{
                width: index === currentStep ? 32 : 8,
                opacity: index === currentStep ? 1 : 0.5,
              }}
            />
          ))}
        </div>

        {/* Subtle hint */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-sm text-slate-500 pt-4"
        >
          This will only take a moment...
        </motion.p>
      </div>
    </div>
  );
}

