"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, TrendingUp, Compass, ArrowRight, Sparkles } from "lucide-react";
import ProfileGate from "@/components/profile/ProfileGate";
import { JeeLayout } from "@/components/jee/JeeLayout";
import { trackEvent } from "@/lib/posthog/analytics";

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

export default function JEESelectionPage() {
  const router = useRouter();

  const paths = [
    {
      id: "diagnostic",
      title: "Improve Your Ranking",
      description: "Get personalized diagnostics for Class 11, Class 12, or Repeater students. AI-powered insights, smart study strategies, chapter analysis, and rank predictions tailored to your stage.",
      icon: <TrendingUp className="h-10 w-10" />,
      gradient: "from-blue-500 via-indigo-500 to-sky-500",
      route: "/jee/diagnostic",
      color: "blue",
    },
    {
      id: "possibility",
      title: "Career Path & Alternatives",
      description: "Based on your 2 years of preparation, explore best career paths and alternative options if JEE doesn't happen. See what you've built and where you can go.",
      icon: <Compass className="h-10 w-10" />,
      gradient: "from-rose-500 via-pink-500 to-amber-500",
      route: "/jee/possibility",
      color: "rose",
    },
  ];

  return (
    <ProfileGate academicLevel="11_12">
      <JeeLayout className="min-h-screen">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="sticky top-0 z-50 bg-[#0f172a]/80 backdrop-blur-md border-b border-white/5 shadow-sm"
        >
          <nav className="mx-auto max-w-7xl px-6 py-4">
            <button
              onClick={() => router.push("/")}
              className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
              <span className="font-medium">Back to Home</span>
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
              <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/10 px-4 py-2 text-sm font-semibold border border-blue-500/20 mb-6 text-blue-400">
                <Sparkles className="h-4 w-4" />
                <span>The Strategic Order</span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight mb-4 text-white">
                <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                  Choose Your Path
                </span>
              </h1>

              <p className="max-w-2xl mx-auto text-lg text-slate-400">
                Select how you want to approach your JEE preparation journey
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
                  <div className="relative h-full bg-slate-900/50 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/10 group-hover:border-white/20 transition-all duration-300 overflow-hidden">
                    {/* Gradient Background */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${path.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />

                    {/* Content */}
                    <div className="relative p-10 h-full flex flex-col">
                      {/* Icon */}
                      <motion.div
                        whileHover={{ rotate: 360, scale: 1.1 }}
                        transition={{ duration: 0.6 }}
                        className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${path.gradient} flex items-center justify-center text-white mb-6 shadow-lg shadow-black/20`}
                      >
                        {path.icon}
                      </motion.div>

                      {/* Title */}
                      <h2 className="text-3xl font-bold text-white mb-4">
                        {path.title}
                      </h2>

                      {/* Description */}
                      <p className="text-slate-400 leading-relaxed mb-8 flex-grow text-lg">
                        {path.description}
                      </p>

                      {/* CTA */}
                      <div className={`flex items-center gap-3 text-lg font-semibold bg-gradient-to-r ${path.gradient} bg-clip-text text-transparent group-hover:gap-4 transition-all`}>
                        <span>Explore Path</span>
                        <ArrowRight className="h-6 w-6 text-white" />
                      </div>
                    </div>

                    {/* Shine Effect */}
                    <div className="absolute inset-0 -left-full group-hover:left-full transition-all duration-1000 bg-gradient-to-r from-transparent via-white/5 to-transparent" />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>
      </JeeLayout>
    </ProfileGate>
  );
}

