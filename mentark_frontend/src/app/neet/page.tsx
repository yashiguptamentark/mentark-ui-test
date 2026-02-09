"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, TrendingUp, Compass, ArrowRight, Sparkles } from "lucide-react";
import ProfileGate from "@/components/profile/ProfileGate";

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

export default function NEETSelectionPage() {
  const router = useRouter();

  const paths = [
    {
      id: "diagnostic",
      title: "Improve Your Ranking",
      description: "Get personalized diagnostics for Class 11, Class 12, or Repeater students. AI-powered insights, smart study strategies, chapter analysis, stimulation roadmaps, and rank predictions tailored to your stage.",
      icon: <TrendingUp className="h-10 w-10" />,
      gradient: "from-[var(--color-rose)] via-pink-500 to-[var(--color-amber)]",
      route: "/neet/diagnostic",
      color: "rose",
    },
    {
      id: "possibility",
      title: "Career Path & Alternatives",
      description: "Based on your 2 years of preparation, explore best career paths and alternative options if NEET doesn't happen. See what you've built and where you can go.",
      icon: <Compass className="h-10 w-10" />,
      gradient: "from-[var(--color-rose)] via-purple-500 to-blue-500",
      route: "/neet/possibility",
      color: "purple",
    },
  ];

  return (
    <ProfileGate academicLevel="11_12">
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-amber-50">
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
            <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[var(--color-rose)]/10 to-[var(--color-rose)]/5 px-4 py-2 text-sm font-semibold border border-[var(--color-rose)]/20 mb-6">
              <Sparkles className="h-4 w-4 text-[var(--color-rose)]" />
              <span className="text-[var(--color-rose)]">NEET Preparation</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight mb-4">
              <span className="bg-gradient-to-r from-[var(--color-rose)] to-pink-600 bg-clip-text text-transparent">
                Choose Your Path
              </span>
            </h1>
            
            <p className="max-w-2xl mx-auto text-lg text-slate-600">
              Select how you want to approach your NEET preparation journey
            </p>
          </motion.div>

          {/* Path Cards */}
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mt-12">
            {paths.map((path, index) => (
              <motion.div
                key={path.id}
                variants={itemVariants}
                whileHover={{ scale: 1.03, y: -8 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => router.push(path.route)}
                className="group relative cursor-pointer"
              >
                {/* Card */}
                <div className="relative h-full bg-white rounded-3xl shadow-2xl border-2 border-transparent group-hover:border-slate-200 transition-all duration-300 overflow-hidden">
                  {/* Gradient Background */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${path.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                  
                  {/* Content */}
                  <div className="relative p-10 h-full flex flex-col">
                    {/* Icon */}
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                      className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${path.gradient} flex items-center justify-center text-white mb-6 shadow-xl`}
                    >
                      {path.icon}
                    </motion.div>
                    
                    {/* Title */}
                    <h2 className="text-3xl font-bold text-slate-900 mb-4">
                      {path.title}
                    </h2>
                    
                    {/* Description */}
                    <p className="text-slate-600 leading-relaxed mb-8 flex-grow text-lg">
                      {path.description}
                    </p>
                    
                    {/* CTA */}
                    <div className={`flex items-center gap-3 text-lg font-semibold bg-gradient-to-r ${path.gradient} bg-clip-text text-transparent group-hover:gap-4 transition-all`}>
                      <span>Explore Path</span>
                      <ArrowRight className="h-6 w-6" />
                    </div>
                  </div>
                  
                  {/* Shine Effect */}
                  <div className="absolute inset-0 -left-full group-hover:left-full transition-all duration-1000 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
                  
                  {/* Corner Accent */}
                  <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${path.gradient} opacity-5 rounded-bl-full`} />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>
    </div>
    </ProfileGate>
  );
}

