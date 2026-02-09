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
      staggerChildren: 0.15,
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
      duration: 0.6,
      ease: "easeOut" as any as any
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
      subtitle: "Engineering Entrance",
      description: "Comprehensive analysis for JEE Mains & Advanced. Unlock your potential for top engineering colleges.",
      icon: <Zap className="h-8 w-8" />,
      gradient: "from-blue-600 to-cyan-500",
      bgGradient: "from-blue-500/10 to-cyan-500/10",
      accent: "text-blue-600",
      route: "/jee",
    },
    {
      id: "neet",
      title: "NEET",
      subtitle: "Medical Entrance",
      description: "In-depth diagnostics for NEET UG. pave your path to the best medical institutions.",
      icon: <Target className="h-8 w-8" />,
      gradient: "from-rose-600 to-pink-500",
      bgGradient: "from-rose-500/10 to-pink-500/10",
      accent: "text-rose-600",
      route: "/neet",
    },
  ];

  return (
    <>
      <TransitionPreloader
        onComplete={() => setIsLoading(false)}
        text="Calibrating academic pathways..."
      />

      {!isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="min-h-screen bg-slate-50 relative overflow-hidden"
        >
          {/* Creative Background Elements - Consistent with System Pages */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-[-10%] right-[-5%] w-[40rem] h-[40rem] bg-indigo-100/40 rounded-full blur-3xl mix-blend-multiply opacity-70 animate-pulse" />
            <div className="absolute bottom-[-10%] left-[-5%] w-[40rem] h-[40rem] bg-blue-100/40 rounded-full blur-3xl mix-blend-multiply opacity-70 animate-pulse" style={{ animationDelay: '1.5s' }} />
            <div className="absolute top-[20%] left-[10%] w-72 h-72 bg-purple-100/40 rounded-full blur-3xl mix-blend-multiply opacity-60" />
          </div>

          {/* Header */}
          <motion.header
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="sticky top-0 z-50 bg-white/70 backdrop-blur-xl border-b border-slate-200/50 shadow-sm"
          >
            <nav className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
              <button
                onClick={() => router.push("/")}
                className="group flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors"
              >
                <div className="p-2 rounded-full bg-slate-100 group-hover:bg-slate-200 transition-colors">
                  <ArrowLeft className="h-4 w-4" />
                </div>
                <span className="font-medium text-sm">Back to Home</span>
              </button>

              <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-slate-100 rounded-full border border-slate-200/50">
                <Sparkles className="h-3 w-3 text-indigo-500" />
                <span className="text-xs font-semibold text-slate-600">AI-Powered Analysis</span>
              </div>
            </nav>
          </motion.header>

          {/* Main Content */}
          <section className="relative z-10 pt-16 pb-32 px-6">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={containerVariants}
              className="mx-auto max-w-6xl"
            >
              {/* Header Text */}
              <motion.div variants={itemVariants} className="text-center mb-16 max-w-3xl mx-auto">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 mb-6">
                  Select Your
                  <span className="block mt-2 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                    Academic Trajectory
                  </span>
                </h1>

                <p className="text-lg md:text-xl text-slate-600 leading-relaxed">
                  Choose your target examination or course to unlock personalized insights,
                  performance analytics, and AI-driven career guidance.
                </p>
              </motion.div>

              {/* Exam Cards Grid */}
              <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                {exams.map((exam) => (
                  <motion.div
                    key={exam.id}
                    variants={itemVariants}
                    whileHover={{ y: -8, transition: { duration: 0.3 } }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => router.push(exam.route)}
                    className="group relative cursor-pointer"
                  >
                    <div className="relative h-full bg-white rounded-[2rem] p-8 shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-300">

                      {/* Hover Gradient Overlay */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${exam.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                      <div className="relative z-10 flex flex-col h-full">
                        {/* Icon & Badge */}
                        <div className="flex items-start justify-between mb-6">
                          <div className={`p-4 rounded-2xl bg-gradient-to-br ${exam.gradient} text-white shadow-lg shadow-indigo-500/20 group-hover:scale-110 transition-transform duration-500`}>
                            {exam.icon}
                          </div>
                          <div className="px-3 py-1 rounded-full bg-slate-50 border border-slate-100 text-xs font-semibold text-slate-500 group-hover:bg-white/80 transition-colors">
                            {exam.subtitle}
                          </div>
                        </div>

                        {/* Text Content */}
                        <h2 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-slate-900 group-hover:to-slate-700 transition-all">
                          {exam.title}
                        </h2>
                        <p className="text-slate-500 leading-relaxed mb-8 flex-grow">
                          {exam.description}
                        </p>

                        {/* CTA */}
                        <div className="flex items-center gap-2 font-semibold text-sm uppercase tracking-wide">
                          <span className={`${exam.accent} group-hover:underline underline-offset-4 decoration-2`}>Start Analysis</span>
                          <ArrowRight className={`h-4 w-4 ${exam.accent} group-hover:translate-x-1 transition-transform`} />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </section>
        </motion.div>
      )}
    </>
  );
}

