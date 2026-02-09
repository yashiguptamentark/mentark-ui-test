"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, BookOpenCheck, RotateCcw, ArrowRight } from "lucide-react";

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
      ease: "easeOut" as any,
    },
  },
};

export default function NEETPossibilityAttemptPage() {
  const router = useRouter();

  const attempts = [
    {
      id: "12th",
      title: "Class 12 (Post-Attempt)",
      description: "I've completed my NEET attempt in 12th grade and want to explore alternative healthcare paths",
      icon: <BookOpenCheck className="h-10 w-10" />,
      gradient: "from-[var(--color-rose)] via-pink-500 to-purple-500",
      route: "/neet/possibility/12th",
    },
    {
      id: "first-time",
      title: "Class 12 First-Time Taker",
      description: "I'm currently in 12th grade, preparing for my first NEET attempt and exploring alternative paths",
      icon: <BookOpenCheck className="h-10 w-10" />,
      gradient: "from-pink-400 via-purple-400 to-blue-400",
      route: "/neet/possibility/first-time",
    },
    {
      id: "repeater",
      title: "Repeater",
      description: "I'm a repeater, preparing for another attempt and exploring career alternatives based on my journey",
      icon: <RotateCcw className="h-10 w-10" />,
      gradient: "from-orange-400 via-orange-500 to-red-500",
      route: "/neet/possibility/repeater",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-purple-50">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200/50 shadow-sm"
      >
        <nav className="mx-auto max-w-7xl px-6 py-4">
          <button
            onClick={() => router.push("/neet")}
            className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
            <span className="font-medium">Back</span>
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
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight mb-4">
              <span className="bg-gradient-to-r from-[var(--color-rose)] to-purple-600 bg-clip-text text-transparent">
                Select Your Attempt Type
              </span>
            </h1>

            <p className="max-w-2xl mx-auto text-lg text-slate-600">
              Choose your current preparation stage to explore career paths and alternatives
            </p>
          </motion.div>

          {/* Attempt Cards */}
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mt-12">
            {attempts.map((attempt, index) => (
              <motion.div
                key={attempt.id}
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -8 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => router.push(`${attempt.route}/info`)}
                className="group relative cursor-pointer"
              >
                {/* Card */}
                <div className="relative h-full bg-white rounded-3xl shadow-2xl border-2 border-transparent group-hover:border-slate-200 transition-all duration-300 overflow-hidden">
                  {/* Gradient Background */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${attempt.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />

                  {/* Content */}
                  <div className="relative p-10 h-full flex flex-col">
                    {/* Icon */}
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                      className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${attempt.gradient} flex items-center justify-center text-white mb-6 shadow-xl`}
                    >
                      {attempt.icon}
                    </motion.div>

                    {/* Title */}
                    <h2 className="text-2xl font-bold text-slate-900 mb-4">
                      {attempt.title}
                    </h2>

                    {/* Description */}
                    <p className="text-slate-600 leading-relaxed mb-8 flex-grow text-lg">
                      {attempt.description}
                    </p>

                    {/* CTA */}
                    <div className={`flex items-center gap-3 text-lg font-semibold bg-gradient-to-r ${attempt.gradient} bg-clip-text text-transparent group-hover:gap-4 transition-all`}>
                      <span>Continue</span>
                      <ArrowRight className="h-6 w-6" />
                    </div>
                  </div>

                  {/* Shine Effect */}
                  <div className="absolute inset-0 -left-full group-hover:left-full transition-all duration-1000 bg-gradient-to-r from-transparent via-white/30 to-transparent" />

                  {/* Corner Accent */}
                  <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${attempt.gradient} opacity-5 rounded-bl-full`} />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>
    </div>
  );
}

