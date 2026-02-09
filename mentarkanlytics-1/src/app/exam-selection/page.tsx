"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, Zap, Target, ArrowRight, Sparkles } from "lucide-react";
import TransitionPreloader from "@/components/ui/TransitionPreloader";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut" as const,
    },
  },
};

export default function ExamSelectionPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);

  const exams = [
    {
      id: "jee",
      title: "JEE",
      description: "Joint Entrance Examination - Engineering entrance exam for IITs, NITs, and other top engineering colleges.",
      icon: <Zap className="h-10 w-10" />,
      gradient: "from-[var(--color-electric)] via-blue-500 to-[var(--color-sky)]",
      route: "/jee",
      color: "electric",
    },
    {
      id: "neet",
      title: "NEET",
      description: "National Eligibility cum Entrance Test - Medical entrance exam for MBBS, BDS, and other medical courses.",
      icon: <Target className="h-10 w-10" />,
      gradient: "from-[var(--color-rose)] via-pink-500 to-[var(--color-amber)]",
      route: "/neet",
      color: "rose",
    },
  ];

  return (
    <>
      <TransitionPreloader
        onComplete={() => setIsLoading(false)}
        text="Calibrating academic pathways..."
      />

      {!isLoading && (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200/50 shadow-sm"
        >
          <nav className="mx-auto max-w-7xl px-6 py-4">
            <button
              onClick={() => router.push("/")}
              className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
              <span className="font-medium">Back to Home</span>
            </button>
          </nav>
        </motion.header>

        {/* Main Content */}
        <section className="relative isolate overflow-hidden pt-12 pb-32">
          <div className="absolute inset-0 pointer-events-none [mask-image:radial-gradient(circle_at_center,white,transparent_70%)]" />
          
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="mx-auto max-w-6xl px-6 lg:px-8"
          >
            {/* Header Text */}
            <motion.div variants={itemVariants} className="text-center mb-12">
              <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[var(--color-electric)]/10 to-[var(--color-rose)]/10 px-4 py-2 text-sm font-semibold border border-[var(--color-electric)]/20 mb-6">
                <Sparkles className="h-4 w-4 text-[var(--color-electric)]" />
                <span className="bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-rose)] bg-clip-text text-transparent">Exam Preparation</span>
              </div>
              
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold leading-tight tracking-tight mb-3 md:mb-4">
                <span className="bg-gradient-to-r from-[var(--color-electric)] via-blue-600 to-[var(--color-rose)] bg-clip-text text-transparent">
                  Choose Your Exam
                </span>
              </h1>
              
              <p className="max-w-2xl mx-auto text-sm md:text-base text-slate-600">
                Select the exam you're preparing for to get personalized insights and analytics
              </p>
            </motion.div>

            {/* Exam Cards */}
            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mt-12">
              {exams.map((exam, index) => (
                <motion.div
                  key={exam.id}
                  variants={itemVariants}
                  whileHover={{ scale: 1.03, y: -8 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => router.push(exam.route)}
                  className="group relative cursor-pointer"
                >
                  {/* Card */}
                  <div className="relative h-full bg-white rounded-3xl shadow-2xl border-2 border-transparent group-hover:border-slate-200 transition-all duration-300 overflow-hidden">
                    {/* Gradient Background */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${exam.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                    
                    {/* Content */}
                    <div className="relative p-10 h-full flex flex-col">
                      {/* Icon */}
                      <motion.div
                        whileHover={{ rotate: 360, scale: 1.1 }}
                        transition={{ duration: 0.6 }}
                        className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${exam.gradient} flex items-center justify-center text-white mb-6 shadow-xl`}
                      >
                        {exam.icon}
                      </motion.div>
                      
                      {/* Title */}
                      <h2 className="text-3xl font-bold text-slate-900 mb-4">
                        {exam.title}
                      </h2>
                      
                      {/* Description */}
                      <p className="text-slate-600 leading-relaxed mb-8 flex-grow text-lg">
                        {exam.description}
                      </p>
                      
                      {/* CTA */}
                      <div className={`flex items-center gap-3 text-lg font-semibold bg-gradient-to-r ${exam.gradient} bg-clip-text text-transparent group-hover:gap-4 transition-all`}>
                        <span>Get Started</span>
                        <ArrowRight className="h-6 w-6" />
                      </div>
                    </div>
                    
                    {/* Shine Effect */}
                    <div className="absolute inset-0 -left-full group-hover:left-full transition-all duration-1000 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
                    
                    {/* Corner Accent */}
                    <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${exam.gradient} opacity-5 rounded-bl-full`} />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>
    </div>
    )}
    </>
  );
}

