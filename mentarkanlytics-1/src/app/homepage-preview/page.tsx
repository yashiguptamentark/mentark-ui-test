"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { 
  Sparkles, 
  Brain, 
  Map, 
  TrendingUp, 
  ArrowRight, 
  Check, 
  Clock, 
  DollarSign, 
  UserCheck, 
  Briefcase,
  GraduationCap,
  Target,
  Zap,
  Users,
  Shield,
  Eye,
  BarChart3,
  PlayCircle,
  Quote,
  Mail,
  Facebook,
  Twitter,
  Linkedin
} from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.4, 0, 0.2, 1] as const,
    },
  },
};

const fadeInVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.8 },
  },
};

export default function HomepagePreview() {
  const router = useRouter();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/50 shadow-sm"
      >
        <nav className="mx-auto max-w-7xl px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-sky)] text-white">
                <Sparkles className="h-5 w-5" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-sky)] bg-clip-text text-transparent">
                Mentark
              </span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <button 
                onClick={() => scrollToSection("features")}
                className="text-slate-600 hover:text-slate-900 transition-colors font-medium"
              >
                Features
              </button>
              <button 
                onClick={() => scrollToSection("how-it-works")}
                className="text-slate-600 hover:text-slate-900 transition-colors font-medium"
              >
                How It Works
              </button>
              <button 
                onClick={() => scrollToSection("pricing")}
                className="text-slate-600 hover:text-slate-900 transition-colors font-medium"
              >
                Pricing
              </button>
              <button
                onClick={() => router.push("/jee")}
                className="px-4 py-2 bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-sky)] text-white rounded-lg font-semibold hover:shadow-lg transition-all"
              >
                Get Started
              </button>
            </div>
          </div>
        </nav>
      </motion.header>

      {/* Hero Section */}
      <section className="relative isolate overflow-hidden pt-20 pb-32 bg-white">
        {/* Creative Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-300/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-300/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>
        
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="mx-auto max-w-7xl px-6 lg:px-8 relative"
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight mb-6"
            >
              <span className="text-slate-900">
                Stop guessing.
              </span>
              <br />
              <span className="bg-gradient-to-r from-[var(--color-electric)] via-blue-600 to-[var(--color-rose)] bg-clip-text text-transparent">
                Start seeing.
              </span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-xl md:text-2xl text-slate-600 leading-relaxed mb-4 max-w-3xl mx-auto"
            >
              See what usually happens when people like you take different paths
            </motion.p>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-lg text-slate-500 mb-8"
            >
              before you commit years to them.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-full mb-8"
            >
              <span className="text-sm font-semibold text-slate-900">No predictions.</span>
              <span className="w-1 h-1 bg-slate-400 rounded-full" />
              <span className="text-sm font-semibold text-slate-900">No rankings.</span>
              <span className="w-1 h-1 bg-slate-400 rounded-full" />
              <span className="text-sm font-semibold bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-rose)] bg-clip-text text-transparent">Just clarity.</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-4"
            >
              <button
                onClick={() => scrollToSection("categories")}
                className="px-8 py-4 bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-sky)] text-white rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all flex items-center gap-2"
              >
                Start Your Analysis
                <ArrowRight className="h-5 w-5" />
              </button>
              <button
                onClick={() => scrollToSection("how-it-works")}
                className="px-8 py-4 bg-white border-2 border-slate-300 text-slate-700 rounded-xl font-semibold text-lg hover:border-slate-400 hover:shadow-lg transition-all"
              >
                See How It Works
              </button>
            </motion.div>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="text-sm text-slate-500"
            >
              Takes 15-20 minutes. No commitments. Just clarity.
            </motion.p>
          </motion.div>
        </motion.div>
      </section>

      {/* Category Selection Section */}
      <section id="categories" className="py-24 bg-slate-50 -mt-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            <motion.div variants={itemVariants} className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
                Choose Your Path
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {/* JEE/NEET Card */}
              <motion.div
                variants={itemVariants}
                whileHover={{ y: -12, scale: 1.02 }}
                onClick={() => router.push("/jee")}
                className="group relative cursor-pointer"
              >
                <div className="bg-white rounded-3xl p-10 shadow-xl border-2 border-blue-200 hover:border-blue-400 hover:shadow-2xl transition-all overflow-hidden">
                  {/* Creative Visual Element - Abstract Pattern */}
                  <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-3xl -mr-32 -mt-32" />
                  <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-cyan-400/20 to-blue-400/20 rounded-full blur-2xl -ml-24 -mb-24" />
                  
                  <div className="relative">
                    {/* Creative Icon - Abstract Shape */}
                    <div className="mb-6 flex items-center gap-4">
                      <div className="relative">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center transform group-hover:rotate-6 transition-transform shadow-lg">
                          <div className="w-8 h-8 border-4 border-white rounded-lg rotate-45" />
                        </div>
                        <div className="absolute -top-1 -right-1 w-6 h-6 bg-cyan-400 rounded-full blur-sm opacity-75" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-blue-600 mb-1">EXAM PREPARATION</div>
                        <h3 className="text-2xl font-bold text-slate-900">For JEE & NEET Students</h3>
                      </div>
                    </div>
                    
                    <p className="text-slate-600 mb-6 text-lg leading-relaxed">
                      Understand your preparation patterns. Get rank predictions. Explore alternatives if the exam doesn't work out.
                    </p>
                    
                    <div className="space-y-3 mb-8">
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <div className="w-2 h-2 bg-blue-600 rounded-full" />
                        </div>
                        <span className="text-slate-700">Personalized rank prediction</span>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <div className="w-2 h-2 bg-blue-600 rounded-full" />
                        </div>
                        <span className="text-slate-700">Subject-wise analysis</span>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <div className="w-2 h-2 bg-blue-600 rounded-full" />
                        </div>
                        <span className="text-slate-700">Study strategy insights</span>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <div className="w-2 h-2 bg-blue-600 rounded-full" />
                        </div>
                        <span className="text-slate-700">Alternative career paths</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 text-blue-600 font-semibold group-hover:gap-4 transition-all">
                      <span>Start JEE/NEET Analysis</span>
                      <ArrowRight className="h-5 w-5" />
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Graduate Students Card */}
              <motion.div
                variants={itemVariants}
                whileHover={{ y: -12, scale: 1.02 }}
                onClick={() => router.push("/graduate-analytics")}
                className="group relative cursor-pointer"
              >
                <div className="bg-white rounded-3xl p-10 shadow-xl border-2 border-emerald-200 hover:border-emerald-400 hover:shadow-2xl transition-all overflow-hidden relative">
                  {/* Creative Visual Element - Abstract Pattern */}
                  <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-emerald-400/20 to-teal-400/20 rounded-full blur-3xl -mr-32 -mt-32" />
                  <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-green-400/20 to-emerald-400/20 rounded-full blur-2xl -ml-24 -mb-24" />
                  
                  <div className="relative">
                    {/* Creative Icon - Abstract Shape */}
                    <div className="mb-6 flex items-center gap-4">
                      <div className="relative">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center transform group-hover:rotate-6 transition-transform shadow-lg">
                          <div className="w-8 h-8 border-4 border-white rounded-t-2xl rounded-b-sm" />
                        </div>
                        <div className="absolute -top-1 -right-1 w-6 h-6 bg-teal-400 rounded-full blur-sm opacity-75" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-emerald-600 mb-1">CAREER DIRECTION</div>
                        <h3 className="text-2xl font-bold text-slate-900">For College Students</h3>
                      </div>
                    </div>
                    
                    <p className="text-slate-600 mb-6 text-lg leading-relaxed">
                      Find clarity in your degree journey. Year-specific analytics. Career path simulations.
                    </p>
                    
                    <div className="space-y-3 mb-8">
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <div className="w-2 h-2 bg-emerald-600 rounded-full" />
                        </div>
                        <span className="text-slate-700">Year-specific insights (Year 1-4)</span>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <div className="w-2 h-2 bg-emerald-600 rounded-full" />
                        </div>
                        <span className="text-slate-700">Academic + cognitive analysis</span>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <div className="w-2 h-2 bg-emerald-600 rounded-full" />
                        </div>
                        <span className="text-slate-700">Career path simulations</span>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <div className="w-2 h-2 bg-emerald-600 rounded-full" />
                        </div>
                        <span className="text-slate-700">Transition readiness</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 text-emerald-600 font-semibold group-hover:gap-4 transition-all">
                      <span>Start Graduate Analysis</span>
                      <ArrowRight className="h-5 w-5" />
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Problem Statement Section */}
      <section id="problem" className="py-24 bg-white relative overflow-hidden">
        {/* Creative Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, rgb(99 102 241) 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }} />
        </div>
        
        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            <motion.div variants={itemVariants} className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8">
                You've studied. You've struggled. You've prepared.
              </h2>
              <p className="text-2xl md:text-3xl text-slate-700 max-w-3xl mx-auto leading-relaxed mb-4">
                But now you're standing at a crossroads.
              </p>
              <div className="inline-block mt-8 px-6 py-3 bg-slate-100 rounded-full">
                <p className="text-2xl md:text-3xl text-slate-900 font-semibold italic">
                  "What if I choose wrong?"
                </p>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="max-w-4xl mx-auto text-center mb-16">
              <p className="text-xl text-slate-700 mb-6">
                Mentark exists for this moment.
              </p>
              <p className="text-lg text-slate-600 mb-4">
                Not to tell you what to do.
              </p>
              <p className="text-lg text-slate-600 mb-8">
                But to show you what usually happens.
              </p>
              <p className="text-xl font-semibold text-slate-900">
                So you can choose with clarity, not confusion.
              </p>
            </motion.div>

            {/* Creative Cost Cards */}
            <motion.div variants={itemVariants} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {[
                { label: "Time", gradient: "from-blue-500 to-cyan-500", shape: "rounded-full" },
                { label: "Money", gradient: "from-green-500 to-emerald-500", shape: "rounded-lg rotate-45" },
                { label: "Confidence", gradient: "from-purple-500 to-pink-500", shape: "rounded-2xl" },
                { label: "Careers", gradient: "from-orange-500 to-red-500", shape: "rounded-t-3xl rounded-b-lg" },
              ].map((item, index) => (
                <motion.div
                  key={item.label}
                  variants={itemVariants}
                  whileHover={{ y: -8, scale: 1.05, rotate: index % 2 === 0 ? 2 : -2 }}
                  className="bg-white border-2 border-slate-200 rounded-2xl p-8 text-center hover:border-slate-300 hover:shadow-xl transition-all relative overflow-hidden group"
                >
                  <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${item.gradient} opacity-10 ${item.shape} -mr-10 -mt-10 group-hover:opacity-20 transition-opacity`} />
                  <div className={`w-20 h-20 mx-auto mb-4 ${item.shape} bg-gradient-to-br ${item.gradient} flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform`}>
                    <div className="w-12 h-12 border-4 border-white/50 rounded-full" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">{item.label}</h3>
                </motion.div>
              ))}
            </motion.div>

            <motion.div variants={itemVariants} className="text-center">
              <p className="text-lg text-slate-600 mb-4">
                Wrong degree. Wrong drop. Wrong college. Wrong pivot.
              </p>
              <p className="text-xl font-semibold text-slate-900 mb-8">
                And those mistakes cost everything.
              </p>
              <p className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                Mentark fixes that.
              </p>
              <p className="text-lg text-slate-600 mt-6 max-w-3xl mx-auto mb-8">
                We turn your real patterns — how you think, study, handle pressure, and choose — into a map of real possibilities that exist in the world.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <span className="px-4 py-2 bg-slate-100 rounded-full text-slate-600 text-sm font-medium">No astrology</span>
                <span className="px-4 py-2 bg-slate-100 rounded-full text-slate-600 text-sm font-medium">No motivational nonsense</span>
                <span className="px-4 py-2 bg-slate-100 rounded-full text-slate-600 text-sm font-medium">No fake promises</span>
                <span className="px-4 py-2 bg-gradient-to-r from-[var(--color-electric)]/20 to-[var(--color-rose)]/20 text-[var(--color-electric)] font-bold rounded-full text-sm">
                  Just clarity
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            <motion.div variants={itemVariants} className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
                What You Actually Get
              </h2>
              <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                Mentark gives you three things:
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Pattern Analysis - Creative Visual */}
              <motion.div
                variants={itemVariants}
                whileHover={{ y: -12, scale: 1.02 }}
                className="bg-white rounded-3xl p-8 shadow-xl border-2 border-transparent hover:border-purple-300 hover:shadow-2xl transition-all relative overflow-hidden group"
              >
                {/* Creative Background Element */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-purple-400/20 to-indigo-400/20 rounded-full blur-2xl -mr-20 -mt-20 group-hover:scale-150 transition-transform" />
                
                {/* Creative Icon - Abstract Pattern */}
                <div className="relative mb-6">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center shadow-lg transform group-hover:rotate-6 transition-transform">
                    <div className="relative">
                      <div className="w-12 h-12 border-4 border-white/90 rounded-lg" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-6 h-6 bg-white/60 rounded-full" />
                      </div>
                      <div className="absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full" />
                      <div className="absolute -bottom-1 -left-1 w-3 h-3 bg-white/80 rounded-full" />
                    </div>
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-purple-300/50 rounded-full blur-md" />
                </div>
                
                <h3 className="text-2xl font-bold text-slate-900 mb-4">
                  Understand Your Patterns
                </h3>
                <p className="text-slate-600 mb-6">
                  We analyze how you actually operate:
                </p>
                <ul className="space-y-3 mb-6">
                  {[
                    "How you think and process information",
                    "How you handle pressure and stress",
                    "How disciplined you are naturally",
                    "What kind of work suits you",
                    "What you secretly care about",
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <div className="w-2 h-2 bg-purple-600 rounded-full" />
                      </div>
                      <span className="text-slate-700 text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl p-4 border border-purple-100">
                  <p className="text-sm text-slate-600 mb-1">Not grades. Not rank.</p>
                  <p className="text-base font-bold text-slate-900">You.</p>
                  <p className="text-xs text-slate-600 mt-2">
                    8 simple cards explaining your patterns in plain language.
                  </p>
                </div>
              </motion.div>

              {/* See Real Paths - Creative Visual */}
              <motion.div
                variants={itemVariants}
                whileHover={{ y: -12, scale: 1.02 }}
                className="bg-white rounded-3xl p-8 shadow-xl border-2 border-transparent hover:border-rose-300 hover:shadow-2xl transition-all relative overflow-hidden group"
              >
                {/* Creative Background Element */}
                <div className="absolute bottom-0 left-0 w-40 h-40 bg-gradient-to-tr from-rose-400/20 to-pink-400/20 rounded-full blur-2xl -ml-20 -mb-20 group-hover:scale-150 transition-transform" />
                
                {/* Creative Icon - Abstract Shape */}
                <div className="relative mb-6">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-rose-500 to-pink-600 flex items-center justify-center shadow-lg transform group-hover:rotate-6 transition-transform">
                    <div className="relative">
                      <div className="w-10 h-10 border-3 border-white/90 rounded-full" />
                      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-6 h-6 border-3 border-white/90 rounded-full" />
                      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full" />
                      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 w-2 h-2 bg-white/80 rounded-full" />
                    </div>
                  </div>
                  <div className="absolute -bottom-2 -left-2 w-8 h-8 bg-rose-300/50 rounded-full blur-md" />
                </div>
                
                <h3 className="text-2xl font-bold text-slate-900 mb-4">
                  See Real Paths
                </h3>
                <p className="text-slate-600 mb-3 text-sm">
                  Instead of: "You should do X"
                </p>
                <p className="text-slate-700 font-semibold mb-6 text-sm">
                  We show: "These are the real paths that exist — and who they usually suit."
                </p>
                <div className="space-y-3 mb-6">
                  <p className="text-xs text-slate-600">Paths like:</p>
                  <div className="flex flex-wrap gap-2">
                    {["Engineering & Tech", "Applied Science", "Digital & Computing", "Government", "Practical Industry", "Flexible Paths"].map((path, index) => (
                      <span key={index} className="px-2.5 py-1 bg-gradient-to-r from-rose-50 to-pink-50 text-slate-700 rounded-full text-xs font-medium border border-rose-100">
                        {path}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl p-4 border border-rose-100">
                  <p className="text-xs text-slate-600">No rankings. No pressure.</p>
                  <p className="text-sm font-bold text-slate-900">Just awareness.</p>
                </div>
              </motion.div>

              {/* Preview Before You Commit - Creative Visual */}
              <motion.div
                variants={itemVariants}
                whileHover={{ y: -12, scale: 1.02 }}
                className="bg-white rounded-3xl p-8 shadow-xl border-2 border-transparent hover:border-cyan-300 hover:shadow-2xl transition-all relative overflow-hidden group"
              >
                {/* Creative Background Element */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-gradient-to-br from-cyan-400/15 to-blue-400/15 rounded-full blur-3xl group-hover:scale-150 transition-transform" />
                
                {/* Creative Icon - Timeline/Flow Shape */}
                <div className="relative mb-6">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg transform group-hover:rotate-6 transition-transform">
                    <div className="relative flex items-center gap-1">
                      <div className="w-3 h-8 bg-white/90 rounded-full" />
                      <div className="w-3 h-10 bg-white rounded-full" />
                      <div className="w-3 h-6 bg-white/80 rounded-full" />
                    </div>
                  </div>
                  <div className="absolute -top-1 -right-1 w-6 h-6 bg-cyan-300/60 rounded-full blur-sm" />
                </div>
                
                <h3 className="text-2xl font-bold text-slate-900 mb-4">
                  Preview Before You Commit
                </h3>
                <p className="text-slate-700 font-semibold mb-3 text-sm">
                  This is what makes Mentark different.
                </p>
                <p className="text-slate-600 mb-6 text-sm">
                  You can preview how different paths usually unfold over time.
                </p>
                <div className="space-y-3 mb-6">
                  <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-lg p-3 border border-cyan-100">
                    <p className="text-xs text-slate-700 italic">"If I choose this kind of degree..."</p>
                  </div>
                  <p className="text-xs text-slate-600 font-medium">You'll see:</p>
                  <ul className="space-y-2 text-xs text-slate-700">
                    <li className="flex items-start gap-2">
                      <div className="w-4 h-4 rounded-full bg-cyan-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <div className="w-1.5 h-1.5 bg-cyan-600 rounded-full" />
                      </div>
                      <span>What the first year usually feels like</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-4 h-4 rounded-full bg-cyan-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <div className="w-1.5 h-1.5 bg-cyan-600 rounded-full" />
                      </div>
                      <span>What starts to matter after a few years</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-4 h-4 rounded-full bg-cyan-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <div className="w-1.5 h-1.5 bg-cyan-600 rounded-full" />
                      </div>
                      <span>How life tends to evolve long-term</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-4 border border-cyan-100">
                  <p className="text-xs text-slate-600">Not success stories. Not fear stories.</p>
                  <p className="text-sm font-bold text-slate-900">Just reality.</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Target Audience Section */}
      <section id="audience" className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            <motion.div variants={itemVariants} className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                Who Mentark Is For
              </h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                Mentark is built for students who are tired of guessing.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="grid md:grid-cols-2 gap-6 mb-12">
              {[
                {
                  icon: Target,
                  title: "JEE / NEET Students",
                  description: "Who didn't get the rank they hoped for",
                  gradient: "from-blue-500 to-cyan-500",
                },
                {
                  icon: Users,
                  title: "Confused Students",
                  description: "Between dropping, changing, or continuing",
                  gradient: "from-purple-500 to-pink-500",
                },
                {
                  icon: GraduationCap,
                  title: "College Students",
                  description: "BA, BBA, BCom, BPharm, Engineering students wondering what comes next",
                  gradient: "from-green-500 to-emerald-500",
                },
                {
                  icon: Clock,
                  title: "Time-Conscious Students",
                  description: "Anyone scared of wasting more time",
                  gradient: "from-orange-500 to-red-500",
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="bg-white border-2 border-slate-200 rounded-2xl p-8 hover:border-slate-300 hover:shadow-xl transition-all"
                >
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mb-4`}>
                    <item.icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-slate-600">{item.description}</p>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="bg-gradient-to-r from-[var(--color-electric)]/10 to-[var(--color-rose)]/10 rounded-3xl p-8 md:p-12 border-2 border-[var(--color-electric)]/20 text-center"
            >
              <p className="text-2xl md:text-3xl font-semibold text-slate-900 mb-4">
                If you're thinking:
              </p>
              <p className="text-3xl md:text-4xl font-bold text-slate-900 italic mb-6">
                "I just want to make one right decision now"
              </p>
              <p className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-rose)] bg-clip-text text-transparent">
                Mentark is for you.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Trust Section */}
      <section id="trust" className="py-24 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            <motion.div variants={itemVariants} className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                Why Parents Trust Mentark
              </h2>
            </motion.div>

            <motion.div variants={itemVariants} className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="bg-white rounded-3xl p-8 border-2 border-red-200">
                <h3 className="text-2xl font-bold text-red-600 mb-6 flex items-center gap-2">
                  <span className="text-3xl">✗</span>
                  We Don't
                </h3>
                <ul className="space-y-4">
                  {[
                    "Manipulate emotions",
                    "Sell dreams",
                    "Push careers",
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                        <span className="text-red-600 font-bold">×</span>
                      </div>
                      <span className="text-lg text-slate-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-3xl p-8 border-2 border-green-200">
                <h3 className="text-2xl font-bold text-green-600 mb-6 flex items-center gap-2">
                  <span className="text-3xl">✓</span>
                  We Show
                </h3>
                <ul className="space-y-4">
                  {[
                    "Real options",
                    "Real trade-offs",
                    "Real patterns",
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                        <Check className="h-4 w-4 text-green-600" />
                      </div>
                      <span className="text-lg text-slate-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="text-center">
              <p className="text-2xl md:text-3xl font-bold text-slate-900">
                So students choose with logic — not panic.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24 bg-slate-50 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(45deg, transparent 40%, rgb(99 102 241) 50%, transparent 60%)`,
            backgroundSize: '60px 60px'
          }} />
        </div>
        
        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            <motion.div variants={itemVariants} className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                How It Works
              </h2>
            </motion.div>

            <div className="relative">
              {/* Creative Timeline Line for Desktop */}
              <div className="hidden md:block absolute top-20 left-8 right-8 h-0.5">
                <div className="h-full bg-gradient-to-r from-purple-400 via-blue-400 to-rose-400 rounded-full" />
              </div>

              <div className="grid md:grid-cols-5 gap-6 relative">
                {[
                  { 
                    num: 1, 
                    title: "Answer Simple Questions", 
                    desc: "Just honest answers. No right or wrong. Takes 15-20 minutes.",
                    gradient: "from-purple-500 to-indigo-600",
                    shape: "rounded-2xl"
                  },
                  { 
                    num: 2, 
                    title: "We Analyze Your Patterns", 
                    desc: "How you think. How you study. How you handle pressure.",
                    gradient: "from-blue-500 to-cyan-600",
                    shape: "rounded-t-2xl rounded-b-3xl"
                  },
                  { 
                    num: 3, 
                    title: "See Your Insights", 
                    desc: "8 simple cards explaining your patterns in plain language.",
                    gradient: "from-indigo-500 to-purple-600",
                    shape: "rounded-3xl"
                  },
                  { 
                    num: 4, 
                    title: "Explore Real Paths", 
                    desc: "See what paths exist — and who they usually suit.",
                    gradient: "from-rose-500 to-pink-600",
                    shape: "rounded-l-3xl rounded-r-2xl"
                  },
                  { 
                    num: 5, 
                    title: "Preview Path Outcomes", 
                    desc: "See how different paths usually unfold over time.",
                    gradient: "from-orange-500 to-rose-600",
                    shape: "rounded-full"
                  },
                ].map((step, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className="relative group"
                  >
                    <div className="bg-white border-2 border-slate-200 rounded-2xl p-6 text-center hover:border-purple-300 hover:shadow-xl transition-all relative overflow-hidden">
                      {/* Creative Background Blur */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${step.gradient} opacity-0 group-hover:opacity-5 transition-opacity ${step.shape}`} />
                      
                      {/* Creative Step Number */}
                      <div className="relative mb-4">
                        <div className={`w-14 h-14 mx-auto ${step.shape} bg-gradient-to-br ${step.gradient} flex items-center justify-center text-white text-xl font-bold shadow-lg transform group-hover:scale-110 group-hover:rotate-6 transition-all`}>
                          {step.num}
                        </div>
                        <div className={`absolute inset-0 mx-auto w-14 h-14 ${step.shape} bg-gradient-to-br ${step.gradient} opacity-20 blur-xl`} />
                      </div>
                      
                      <h3 className="text-base font-bold text-slate-900 mb-2">{step.title}</h3>
                      <p className="text-xs text-slate-600 leading-relaxed">{step.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <motion.div variants={itemVariants} className="text-center mt-16">
              <div className="inline-flex flex-wrap justify-center gap-3 mb-8">
                <span className="px-4 py-2 bg-white border border-slate-200 rounded-full text-slate-600 text-sm font-medium shadow-sm">No counselling calls</span>
                <span className="px-4 py-2 bg-white border border-slate-200 rounded-full text-slate-600 text-sm font-medium shadow-sm">No awkward selling</span>
                <span className="px-4 py-2 bg-white border border-slate-200 rounded-full text-slate-600 text-sm font-medium shadow-sm">No pressure</span>
              </div>
              <p className="text-3xl font-bold text-slate-900 mb-8">That's it.</p>
              <p className="text-lg text-slate-600 mb-8">Just clarity.</p>
              <button
                onClick={() => scrollToSection("categories")}
                className="px-8 py-4 bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-sky)] text-white rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all"
              >
                Get Started Now
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 bg-white relative overflow-hidden">
        {/* Background Decoration */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-purple-200/10 to-blue-200/10 rounded-full blur-3xl -mr-48 -mt-48" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-rose-200/10 to-pink-200/10 rounded-full blur-3xl -ml-48 -mb-48" />
        
        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            <motion.div variants={itemVariants} className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
                Simple Pricing
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-12">
              {/* JEE & NEET Package */}
              <motion.div
                variants={itemVariants}
                whileHover={{ y: -12, scale: 1.02 }}
                className="bg-white rounded-3xl p-10 shadow-xl border-2 border-blue-200 hover:border-blue-400 hover:shadow-2xl transition-all relative overflow-hidden group"
              >
                {/* Creative Background Element */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-400/20 to-cyan-400/20 rounded-full blur-2xl -mr-16 -mt-16 group-hover:scale-150 transition-transform" />
                
                <h3 className="text-2xl font-bold text-slate-900 mb-2">For JEE & NEET Students</h3>
                <div className="my-8">
                  <span className="text-6xl font-bold text-slate-900">₹199</span>
                </div>
                <div className="space-y-5 mb-10">
                  <p className="text-lg font-semibold text-slate-700">What's Included:</p>
                  <div className="space-y-4">
                    {[
                      "Full pattern analysis",
                      "Rank prediction (JEE/NEET)",
                      "Subject-wise insights",
                      "Alternative paths exploration",
                      "2 path simulations"
                    ].map((item, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <div className="w-3 h-3 bg-blue-600 rounded-full" />
                        </div>
                        <span className="text-slate-700">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <button
                  onClick={() => router.push("/jee")}
                  className="w-full py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-bold text-lg hover:shadow-xl hover:scale-[1.02] transition-all"
                >
                  Choose This Plan
                </button>
              </motion.div>

              {/* College Students Package */}
              <div className="relative pt-6">
                <motion.div
                  variants={itemVariants}
                  whileHover={{ y: -12, scale: 1.02 }}
                  className="bg-white rounded-3xl p-10 shadow-xl border-2 border-emerald-200 hover:border-emerald-400 hover:shadow-2xl transition-all relative overflow-hidden group"
                >
                  {/* Popular Badge */}
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-5 py-1.5 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-full text-sm font-bold shadow-lg z-10">
                    Most Popular
                  </div>
                
                {/* Creative Background Element */}
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-emerald-400/20 to-teal-400/20 rounded-full blur-2xl -ml-16 -mb-16 group-hover:scale-150 transition-transform" />
                
                <h3 className="text-2xl font-bold text-slate-900 mb-2 mt-2">For College Students & Graduates</h3>
                <div className="my-8">
                  <span className="text-6xl font-bold text-slate-900">₹299</span>
                </div>
                <div className="space-y-5 mb-10">
                  <p className="text-lg font-semibold text-slate-700">What's Included:</p>
                  <div className="space-y-4">
                    {[
                      "Full pattern analysis (3 sets)",
                      "Year-specific analytics",
                      "All career path insights",
                      "Unlimited path simulations",
                      "Transition readiness analysis"
                    ].map((item, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <div className="w-3 h-3 bg-emerald-600 rounded-full" />
                        </div>
                        <span className="text-slate-700">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <button
                  onClick={() => router.push("/graduate-analytics")}
                  className="w-full py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl font-bold text-lg hover:shadow-xl hover:scale-[1.02] transition-all"
                >
                  Choose This Plan
                </button>
              </motion.div>
              </div>
            </div>

            <motion.div variants={itemVariants} className="text-center">
              <p className="text-xl font-bold text-slate-900">One payment. Full clarity. No subscriptions.</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Belief Section */}
      <section id="belief" className="py-24 bg-white">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            <motion.div variants={itemVariants} className="text-center">
              <Quote className="h-12 w-12 text-slate-400 mx-auto mb-8" />
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8">
                Our Belief
              </h2>
              <p className="text-2xl md:text-3xl text-slate-700 leading-relaxed mb-12 italic">
                Mentark doesn't try to predict your future.
              </p>
              <p className="text-3xl md:text-4xl text-slate-900 font-semibold leading-relaxed mb-12">
                It simply answers one powerful question:
              </p>
              <div className="bg-gradient-to-r from-[var(--color-electric)]/10 to-[var(--color-rose)]/10 rounded-3xl p-8 md:p-12 border-2 border-[var(--color-electric)]/20 mb-12">
                <p className="text-2xl md:text-3xl text-slate-900 font-bold leading-relaxed">
                  "If someone like me walks down this road… what usually happens?"
                </p>
              </div>
              <p className="text-2xl md:text-3xl text-slate-700 font-semibold mb-12">
                That's enough to change everything.
              </p>
              <div className="mt-12">
                <p className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-rose)] bg-clip-text text-transparent mb-8">
                  Mentark
                </p>
                <p className="text-2xl md:text-3xl font-semibold text-slate-900 mb-8">
                  Better than regret.
                </p>
                <button
                  onClick={() => router.push("/jee")}
                  className="px-10 py-5 bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-rose)] text-white rounded-xl font-bold text-xl hover:shadow-2xl hover:scale-105 transition-all flex items-center gap-3 mx-auto"
                >
                  Start Your Journey
                  <ArrowRight className="h-6 w-6" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="p-2 rounded-xl bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-sky)] text-white">
                  <Sparkles className="h-5 w-5" />
                </div>
                <span className="text-xl font-bold">Mentark</span>
              </div>
              <p className="text-slate-400 text-sm">
                See where your choices usually lead — before you commit years to them.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><button onClick={() => scrollToSection("features")} className="hover:text-white transition-colors">Features</button></li>
                <li><button onClick={() => scrollToSection("how-it-works")} className="hover:text-white transition-colors">How It Works</button></li>
                <li><button onClick={() => scrollToSection("pricing")} className="hover:text-white transition-colors">Pricing</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <div className="flex gap-4">
                <a href="#" className="text-slate-400 hover:text-white transition-colors">
                  <Facebook className="h-5 w-5" />
                </a>
                <a href="#" className="text-slate-400 hover:text-white transition-colors">
                  <Twitter className="h-5 w-5" />
                </a>
                <a href="#" className="text-slate-400 hover:text-white transition-colors">
                  <Linkedin className="h-5 w-5" />
                </a>
                <a href="mailto:connect@mentark.com" className="text-slate-400 hover:text-white transition-colors">
                  <Mail className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-slate-400 text-sm">
            <p>© {new Date().getFullYear()} Mentark. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

