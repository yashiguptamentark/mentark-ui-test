"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, BookOpen, BookOpenCheck, RotateCcw, ArrowRight } from "lucide-react";
import { JeeLayout } from "@/components/jee/JeeLayout";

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
      duration: 0.5,
      ease: "easeOut" as const,
    },
  },
};

export default function JEEDiagnosticAttemptPage() {
  const router = useRouter();

  const attempts = [
    {
      id: "11th",
      title: "Class 11",
      description: "Build a strong foundation early! Get personalized 2-year roadmap, smart study strategies, and foundation-building insights for JEE Main & Advanced",
      icon: <BookOpen className="h-10 w-10" />,
      gradient: "from-blue-400 via-blue-500 to-cyan-500",
      route: "/jee/diagnostic/11th/info",
    },
    {
      id: "12th",
      title: "Class 12",
      description: "Currently in 12th? Get strategic time management, early gap identification, and optimized study plan for your first JEE attempt",
      icon: <BookOpenCheck className="h-10 w-10" />,
      gradient: "from-blue-500 via-indigo-500 to-blue-600",
      route: "/jee/diagnostic/12th/info",
    },
    {
      id: "repeater",
      title: "Repeater",
      description: "Making a comeback? Get psychology-aware insights, rank growth simulation, and strategic recovery plan tailored for repeaters",
      icon: <RotateCcw className="h-10 w-10" />,
      gradient: "from-orange-400 via-orange-500 to-red-500",
      route: "/jee/diagnostic/repeater/info",
    },
  ];

  return (
    <JeeLayout>
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="sticky top-0 z-50 bg-[#0f172a]/80 backdrop-blur-md border-b border-white/5 shadow-sm"
      >
        <nav className="mx-auto max-w-7xl px-6 py-4">
          <button
            onClick={() => router.push("/jee")}
            className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
            <span className="font-medium">Back</span>
          </button>
        </nav>
      </motion.header>

      {/* Main Content */}
      <section className="relative isolate overflow-hidden pt-12 pb-32">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="mx-auto max-w-6xl px-6 lg:px-8"
        >
          {/* Header Text */}
          <motion.div variants={itemVariants} className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight mb-4">
              <span className="bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">
                Select Your Attempt Type
              </span>
            </h1>

            <p className="max-w-2xl mx-auto text-lg text-slate-400">
              Choose which stage of your JEE preparation you&apos;re currently at
            </p>
          </motion.div>

          {/* Attempt Cards */}
          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto mt-12">
            {attempts.map((attempt) => (
              <motion.div
                key={attempt.id}
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -8 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => router.push(attempt.route)}
                className="group relative cursor-pointer"
              >
                {/* Card - Dark theme */}
                <div className="relative h-full bg-slate-800/50 rounded-3xl shadow-xl border border-white/10 group-hover:border-blue-500/30 transition-all duration-300 overflow-hidden backdrop-blur-sm">
                  {/* Gradient Background on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${attempt.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />

                  {/* Content */}
                  <div className="relative p-8 h-full flex flex-col">
                    {/* Icon */}
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                      className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${attempt.gradient} flex items-center justify-center text-white mb-6 shadow-lg`}
                    >
                      {attempt.icon}
                    </motion.div>

                    {/* Title */}
                    <h2 className="text-2xl font-bold text-white mb-3">
                      {attempt.title}
                    </h2>

                    {/* Description */}
                    <p className="text-slate-400 leading-relaxed mb-6 flex-grow">
                      {attempt.description}
                    </p>

                    {/* CTA */}
                    <div className={`flex items-center gap-2 text-sm font-semibold bg-gradient-to-r ${attempt.gradient} bg-clip-text text-transparent group-hover:gap-3 transition-all`}>
                      <span>Continue</span>
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </div>

                  {/* Shine Effect */}
                  <div className="absolute inset-0 -left-full group-hover:left-full transition-all duration-1000 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>
    </JeeLayout>
  );
}
