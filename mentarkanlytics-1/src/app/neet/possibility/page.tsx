"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { BookOpenCheck, RotateCcw, Clock, CheckCircle, Users, Compass } from "lucide-react";
import { 
  ExamPageWrapper, 
  ExamHeader, 
  ExamBadge,
  containerVariants,
  itemVariants 
} from "@/components/theme/ExamTheme";

export default function NEETPossibilityAttemptPage() {
  const router = useRouter();

  const attempts = [
    {
      id: "12th",
      title: "Class 12 (Post-Attempt)",
      description: "I've completed my NEET attempt in 12th grade and want to explore alternative medical & healthcare paths",
      icon: <BookOpenCheck className="h-8 w-8" />,
      route: "/neet/possibility/12th/info",
      stats: { time: "15 min", questions: "30 signals" },
    },
    {
      id: "repeater",
      title: "Repeater",
      description: "I'm a repeater, preparing for another attempt and exploring career alternatives based on my journey",
      icon: <RotateCcw className="h-8 w-8" />,
      route: "/neet/possibility/repeater/info",
      stats: { time: "20 min", questions: "35 signals" },
    },
  ];

  return (
    <ExamPageWrapper exam="neet">
      {/* Header */}
      <ExamHeader exam="neet" backPath="/neet" backLabel="Back to NEET" />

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
            <ExamBadge 
              exam="neet" 
              label="Career Exploration" 
              icon={<Compass className="h-4 w-4 text-rose-800" />} 
            />
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight mb-4 mt-6 text-rose-900">
              Explore Your Possibilities
            </h1>
            
            <p className="max-w-2xl mx-auto text-lg text-slate-600">
              Choose your current stage to explore career paths and alternatives beyond NEET
            </p>
          </motion.div>

          {/* Attempt Cards */}
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mt-12">
            {attempts.map((attempt) => (
              <motion.div
                key={attempt.id}
                variants={itemVariants}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                whileTap={{ scale: 0.98 }}
                onClick={() => router.push(attempt.route)}
                className="group relative cursor-pointer"
              >
                <div className="relative h-full bg-white rounded-2xl shadow-lg border-2 border-rose-200 hover:border-rose-400 transition-all duration-300 overflow-hidden">
                  {/* Content */}
                  <div className="relative p-8 h-full flex flex-col">
                    {/* Icon Box */}
                    <div className="w-16 h-16 rounded-xl bg-rose-700 flex items-center justify-center text-white mb-6 shadow-md group-hover:scale-105 transition-transform">
                      {attempt.icon}
                    </div>
                    
                    {/* Title */}
                    <h2 className="text-2xl font-bold text-slate-900 mb-3">
                      {attempt.title}
                    </h2>
                    
                    {/* Description */}
                    <p className="text-slate-600 leading-relaxed mb-6 flex-grow">
                      {attempt.description}
                    </p>

                    {/* Stats */}
                    <div className="flex items-center gap-4 text-sm text-slate-500 mb-4">
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        <span>{attempt.stats.time}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <CheckCircle className="h-4 w-4" />
                        <span>{attempt.stats.questions}</span>
                      </div>
                    </div>
                    
                    {/* CTA */}
                    <div className="flex items-center gap-2 text-sm font-bold text-rose-700 group-hover:gap-3 transition-all">
                      <span>Explore Possibilities</span>
                      <span className="text-lg">→</span>
                    </div>
                  </div>
                  
                  {/* Bottom accent */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-rose-700 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Trust Badges */}
          <motion.div variants={itemVariants} className="mt-16">
            <div className="flex flex-wrap justify-center gap-6">
              <div className="flex items-center gap-2 text-slate-600">
                <Users className="h-5 w-5 text-rose-600" />
                <span className="text-sm"><strong className="text-rose-800">5,000+</strong> paths explored</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <CheckCircle className="h-5 w-5 text-rose-600" />
                <span className="text-sm"><strong className="text-rose-800">89%</strong> found new directions</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>
    </ExamPageWrapper>
  );
}
