"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle, ChevronRight, Menu, X, Play, PlayCircle, Brain, Target, Activity, Clock, DollarSign, Zap, Briefcase, Shield, Radio, Sparkles, Twitter, Linkedin, Facebook, Mail, Eye, XCircle, BookOpen, Layers, Cpu, Quote, Check } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { trackEvent } from "@/lib/posthog/analytics";
import { logout } from "@/lib/firebase";
import { useAuthModal } from "@/hooks/useAuthModal";
import { useAuthStore, useIsAuthenticated } from "@/store/authStore";
import { useModalStore } from "@/store/modalStore";
import { CyberGrid, HoloWaves, DigitalRain, ReactorCore, VoidNoise, DataStream, Constellation, ParticleField, NeuralGrid, DNAHelix, AnimatedCircuitBoard, SecurityGrid, FuturisticHeroBackground } from "@/components/layout/Backgrounds";


// --- ANIMATION VARIANTS ---
const fadeIn = {
  hidden: { opacity: 0, y: 20, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: "circOut" }
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const slideUp = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: "easeOut" as any }
  },
};

// Background components moved to @/components/layout/Backgrounds.tsx

// --- MAIN COMPONENT ---

export default function Home() {
  const router = useRouter();
  const { scrollY } = useScroll();
  const headerY = useTransform(scrollY, [0, 50], [0, -20]); // Reduced movement
  const headerOpacity = useTransform(scrollY, [0, 50], [1, 0]);
  // Navbar pill animation - REMOVED Y TRANSFORMATION as requested
  const pillOpacity = useTransform(scrollY, [50, 100], [0, 1]);

  const { requireAuth, openModal } = useAuthModal();
  const isAuthenticated = useIsAuthenticated();
  const { user } = useAuthStore();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => { trackEvent('homepage_viewed'); }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      trackEvent('homepage_section_scrolled', { section: id });
      setIsMobileMenuOpen(false);
    }
  };

  const handleProtectedNavigation = (destination: string, ctaType: string) => {
    trackEvent('homepage_cta_clicked', { cta_type: ctaType, destination });
    requireAuth(destination);
  };

  const handlePublicNavigation = (destination: string, ctaType: string) => {
    trackEvent('homepage_cta_clicked', { cta_type: ctaType, destination });
    router.push(destination);
  };

  const handleLogout = async () => {
    await logout();
    trackEvent('user_logged_out');
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-foreground)] selection:bg-[var(--color-cyan)]/30 font-sans overflow-x-hidden">
      {/* Header is now global in layout.tsx */}

      <main className="relative z-0">
        {/* 2. HERO: REACTOR CORE */}
        <section className="relative min-h-screen flex items-center justify-center px-6 pt-0 overflow-hidden">
          <CyberGrid />
          <DNAHelix />
          <ReactorCore /> {/* Double Layer for super futuristic look */}

          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-5xl mx-auto text-center relative z-10"
          >
            <motion.div variants={fadeIn} className="mb-6 flex justify-center">
              <motion.div
                animate={{ scale: [1, 1.05, 1], boxShadow: ["0 0 0px var(--color-cyan)", "0 0 20px var(--color-cyan)", "0 0 0px var(--color-cyan)"] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-[var(--color-electric)]/30 bg-[var(--color-electric)]/5 backdrop-blur-md cursor-default"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-cyan)] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--color-cyan)]"></span>
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--color-cyan)] font-mono">System Operational</span>
              </motion.div>
            </motion.div>

            <motion.h1 variants={slideUp} className="text-5xl md:text-7xl lg:text-9xl font-bold tracking-tighter mb-8 leading-[1.1] md:leading-[0.9]">
              <motion.span
                animate={{ textShadow: ["0 0 10px rgba(255,255,255,0)", "0 0 30px rgba(255,255,255,0.5)", "0 0 10px rgba(255,255,255,0)"] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="block text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-slate-500/20"
              >
                CLARITY
              </motion.span>
              <span className="block text-2xl md:text-4xl lg:text-6xl font-light text-slate-400 tracking-normal mt-2 md:mt-4">BEFORE COMMITMENT</span>
            </motion.h1>

            <motion.p variants={fadeIn} className="max-w-2xl mx-auto text-lg md:text-xl text-slate-400 font-light mb-10 leading-relaxed">
              Mentark creates a data-model of your future options.
              <span className="text-white font-medium"> Not advice. Simulation.</span>
            </motion.p>

            <motion.div variants={fadeIn} className="flex flex-col md:flex-row items-center justify-center gap-6">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px var(--color-cyan)" }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection("two-ways")}
                className="group relative px-10 py-5 bg-white text-black font-bold text-lg tracking-wide transition-all rounded-full overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-cyan)] via-white to-[var(--color-cyan)] opacity-0 group-hover:opacity-100 transition-opacity" />
                INITIATE SEQUENCE
              </motion.button>
              <motion.button
                whileHover={{ x: 5, color: "var(--color-cyan)" }}
                onClick={() => scrollToSection("how-it-works")}
                className="flex items-center gap-3 text-white/50 hover:text-white transition-all text-[10px] font-bold uppercase tracking-[0.3em] group"
              >
                <div className="p-2 rounded-full border border-white/10 group-hover:border-[var(--color-cyan)]/50 transition-colors">
                  <PlayCircle size={14} className="group-hover:text-[var(--color-cyan)]" />
                </div>
                HOW IT WORKS
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Decorative Data Tapes */}
          <div className="absolute bottom-10 left-10 hidden md:block font-mono text-[10px] text-[var(--color-border)] space-y-1 opacity-50">
            <motion.div animate={{ opacity: [0.3, 0.7, 0.3] }} transition={{ duration: 2, repeat: Infinity }}>COORDS: 34.552, -118.243</motion.div>
            <motion.div animate={{ opacity: [0.3, 0.7, 0.3] }} transition={{ duration: 3, repeat: Infinity }}>STATUS: AWAITING INPUT</motion.div>
            <div>VERSION: 2.4.0-RC</div>
          </div>
        </section>

        {/* 3. TRANSITION: EVERYONE REACHES THIS MOMENT */}
        <section className="py-10 px-6 relative border-t border-[var(--color-border)]/20 overflow-hidden">
          <HoloWaves />
          <VoidNoise />
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ margin: "-20%" }}
            className="max-w-4xl mx-auto text-center space-y-8"
          >
            <div className="space-y-4">
              <h3 className="text-[var(--color-electric)] font-mono text-xs uppercase tracking-[0.3em]">Phase 1: The Crossroads</h3>
              <p className="text-3xl md:text-5xl font-light text-slate-200 leading-tight">
                You have studied. You have prepared. <br />
                Now you stand at the edge.
              </p>
            </div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="inline-block p-8 rounded-2xl border border-[var(--color-error)]/30 bg-[var(--color-error)]/5 backdrop-blur-sm relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[var(--color-error)] to-transparent opacity-50" />
              <p className="text-2xl md:text-3xl font-bold text-[var(--color-error)] text-glow animate-pulse-slow">
                "What if I choose wrong?"
              </p>
            </motion.div>

            {/* Added HUD Elements to fill empty space - Increased Scale and Opacity */}
            <div className="absolute top-1/2 left-4 md:left-20 opacity-60 pointer-events-none hidden md:block">
              <div className="w-48 h-48 border-l-2 border-t-2 border-[var(--color-electric)] rounded-tl-[40px] shadow-[0_0_15px_var(--color-electric)]"></div>
              <div className="text-xs font-mono mt-2 text-[var(--color-electric)] tracking-[0.2em] animate-pulse">SEC.CROSS.01 // SYSTEM_READY</div>
            </div>
            <div className="absolute bottom-10 right-4 md:right-20 opacity-60 text-right pointer-events-none hidden md:block">
              <div className="w-48 h-48 border-r-2 border-b-2 border-[var(--color-electric)] rounded-br-[40px] ml-auto shadow-[0_0_15px_var(--color-electric)]"></div>
              <div className="text-xs font-mono mt-2 text-[var(--color-electric)] tracking-[0.2em] animate-pulse">SYNCING DATA...</div>
            </div>
          </motion.div>
        </section>

        {/* 4. METRICS: WHY DECISIONS FEEL IMPOSSIBLE */}
        <section className="py-10 px-6 relative">
          <ParticleField />
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }}>
                <h2 className="text-4xl md:text-6xl font-bold mb-8">The Cost <br /><span className="text-slate-500">of Guessing</span></h2>
                <div className="p-6 border-l-4 border-[var(--color-electric)] bg-[var(--color-surface)]/30 backdrop-blur-sm mb-8 rounded-r-xl">
                  <div className="flex items-center gap-3 mb-4 text-[var(--color-error)] font-mono text-xs tracking-widest uppercase">
                    <Activity size={16} className="animate-pulse" /> System Error Warning
                  </div>
                  <p className="text-xl text-slate-300 leading-relaxed">
                    Wrong degree. Wrong drop year. Wrong college.
                  </p>
                  <p className="text-white mt-4 font-bold text-lg">
                    The system is unforgiving of calculation errors.
                    <span className="block text-xs font-mono text-slate-500 mt-2 font-normal">// PROBABILITY OF RECOVERY: <span className="text-[var(--color-error)]">LOW</span></span>
                  </p>
                </div>
              </motion.div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { val: "TIME", icon: Clock, color: "var(--color-cyan)", border: "border-cyan-500/30" },
                  { val: "MONEY", icon: DollarSign, color: "var(--color-success)", border: "border-emerald-500/30" },
                  { val: "CONFIDENCE", icon: Zap, color: "var(--color-warning)", border: "border-amber-500/30" },
                  { val: "CAREER", icon: Briefcase, color: "var(--color-error)", border: "border-rose-500/30" }
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.05, y: -5, borderColor: item.color }}
                    className={`aspect-square glass-panel rounded-2xl flex flex-col items-center justify-center gap-4 relative group cursor-default overflow-hidden border ${item.border}`}
                  >
                    {/* Background Glow */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    {/* Scanline Effect */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-20 pointer-events-none bg-[linear-gradient(to_bottom,transparent_50%,rgba(255,255,255,0.1)_50%)] bg-[length:100%_4px] animate-[scan_2s_linear_infinite]" />

                    {/* Corner Accents */}
                    <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-white/20 group-hover:border-[var(--color-electric)] transition-colors" />
                    <div className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-white/20 group-hover:border-[var(--color-electric)] transition-colors" />

                    <item.icon
                      size={32}
                      className="transition-all duration-500 group-hover:scale-110"
                      style={{ color: item.color, filter: `drop-shadow(0 0 15px ${item.color}80)` }}
                    />

                    <div className="relative">
                      <span className="font-mono text-[10px] md:text-xs tracking-[0.3em] font-bold text-slate-300 group-hover:text-white transition-colors">
                        {item.val}
                      </span>
                      {/* Text Glow Underline */}
                      <motion.div
                        initial={{ width: 0 }}
                        whileHover={{ width: "100%" }}
                        className="absolute -bottom-1 left-0 h-[1px] bg-white/40 shadow-[0_0_8px_white]"
                      />
                    </div>

                    {/* Hacker Data Decoration */}
                    <div className="absolute bottom-1 left-1/2 -translate-x-1/2 font-mono text-[6px] opacity-0 group-hover:opacity-30 transition-opacity whitespace-nowrap text-[var(--color-electric)]">
                      LOAD_MODULE_0{i + 1} // HEX_X80
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. ANALYSIS: WHAT MENTARK LOOKS AT */}
        <section id="features" className="py-10 px-6 relative">
          <DataStream />
          <motion.div
            className="absolute inset-0 z-0 opacity-20"
            animate={{ backgroundPosition: ["0% 0%", "100% 100%"] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            style={{ backgroundImage: "radial-gradient(circle, var(--color-electric) 1px, transparent 1px)", backgroundSize: "30px 30px" }}
          />
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="text-center mb-8">
              <h2 className="text-4xl font-bold mb-4">Pattern Recognition</h2>
              <div className="h-1 w-20 bg-[var(--color-electric)] mx-auto" />
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: "Cognitive Processing", desc: "How you naturally structure information.", icon: Brain, delay: 0.1 },
                { title: "Stress Response", desc: "Performance degradation under pressure loads.", icon: Activity, delay: 0.2 },
                { title: "Innate Discipline", desc: "Natural vs. forced work capability.", icon: Target, delay: 0.3 },
                { title: "Cognitive Endurance", desc: "Sustained focus over varying timeframes.", icon: Clock, delay: 0.4 },
                { title: "Risk Tolerance", desc: "Decision making under uncertainty.", icon: Shield, delay: 0.5 },
                { title: "Core Values", desc: "What actually drives your satisfaction.", icon: Radio, delay: 0.6 },
              ].map((card, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: card.delay, duration: 0.6 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05, borderColor: "var(--color-electric)", boxShadow: "0 0 30px rgba(129, 140, 248, 0.4)" }}
                  className="glass-panel glass-panel-hover p-8 rounded-xl relative group overflow-hidden border border-white/5"
                >
                  {/* Border Beam Effect */}
                  <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[var(--color-cyan)] to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite]" />

                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-30 transition-opacity text-[var(--color-electric)]">
                    <card.icon size={64} />
                  </div>

                  <div className="relative z-10">
                    <div className="p-3 bg-[var(--color-surface)] rounded-lg w-fit mb-6 shadow-[inset_0_0_10px_rgba(0,0,0,0.5)] group-hover:shadow-[0_0_15px_var(--color-cyan)] transition-all">
                      <card.icon size={24} className="text-[var(--color-cyan)] group-hover:text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2 tracking-tight group-hover:text-[var(--color-cyan)] transition-colors">{card.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{card.desc}</p>
                  </div>

                  {/* Byte Decoration */}
                  <div className="absolute top-2 right-2 font-mono text-[8px] opacity-20 group-hover:opacity-40 transition-opacity text-[var(--color-cyan)] uppercase">
                    MK_PROTO_{i + 1}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. CATEGORY SELECTION: TWO WAYS */}
        <section id="two-ways" className="py-10 px-6 relative">
          <Constellation />
          <div className="max-w-7xl mx-auto">
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="text-center mb-8">
              <h2 className="text-5xl font-bold mb-6">Select Protocol</h2>
              <p className="font-mono text-[var(--color-electric)] text-xs tracking-[0.3em]">CHOOSE YOUR CONFIGURATION</p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-12">
              {/* JEE/NEET CARD */}
              <motion.div
                whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(129, 140, 248, 0.2)" }}
                className="relative group bg-[var(--color-surface)]/50 border border-[var(--color-border)] rounded-3xl overflow-hidden glass-panel"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-electric)]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="p-10 relative z-10">
                  <div className="flex justify-between items-start mb-8">
                    <Cpu className="text-[var(--color-electric)] w-12 h-12 group-hover:animate-spin" />
                    <div className="px-3 py-1 border border-[var(--color-electric)] text-[var(--color-electric)] text-[10px] font-mono rounded">EXAM_MODE</div>
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-4">JEE & NEET</h3>
                  <p className="text-slate-400 mb-8 h-20">Optimizes admission strategy. Simulates rank outcomes vs. realistic capability.</p>

                  <div className="space-y-4 mb-10">
                    <div className="flex items-center gap-3 text-sm text-slate-300">
                      <div className="w-1.5 h-1.5 bg-[var(--color-electric)] rounded-full animate-pulse" /> Rank Prediction Algo
                    </div>
                    <div className="flex items-center gap-3 text-sm text-slate-300">
                      <div className="w-1.5 h-1.5 bg-[var(--color-electric)] rounded-full animate-pulse" /> Alternative Path simulation
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handlePublicNavigation("/exam-selection", "jee_neet")}
                    className="w-full py-4 bg-[var(--color-electric)] text-white font-bold tracking-widest text-sm hover:brightness-110 transition-all rounded-xl"
                  >
                    INITIATE EXAM ANALYSIS
                  </motion.button>
                </div>
              </motion.div>

              {/* GRADUATE CARD */}
              <motion.div
                whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(52, 211, 153, 0.2)" }}
                className="relative group bg-[var(--color-surface)]/50 border border-[var(--color-border)] rounded-3xl overflow-hidden glass-panel"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-success)]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="p-10 relative z-10">
                  <div className="flex justify-between items-start mb-8">
                    <Layers className="text-[var(--color-success)] w-12 h-12 group-hover:animate-bounce" />
                    <div className="px-3 py-1 border border-[var(--color-success)] text-[var(--color-success)] text-[10px] font-mono rounded">DEGREE_MODE</div>
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-4">Degree & Career</h3>
                  <p className="text-slate-400 mb-8 h-20">Analyses long-term trajectory. Maps current degree to future market viability.</p>

                  <div className="space-y-4 mb-10">
                    <div className="flex items-center gap-3 text-sm text-slate-300">
                      <div className="w-1.5 h-1.5 bg-[var(--color-success)] rounded-full animate-pulse" /> Year-on-Year Progression
                    </div>
                    <div className="flex items-center gap-3 text-sm text-slate-300">
                      <div className="w-1.5 h-1.5 bg-[var(--color-success)] rounded-full animate-pulse" /> Market Fit Analysis
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handlePublicNavigation("/graduate-analytics", "graduate_analytics")}
                    className="w-full py-4 bg-[var(--color-success)] text-white font-bold tracking-widest text-sm hover:brightness-110 transition-all rounded-xl"
                  >
                    INITIATE DEGREE ANALYSIS
                  </motion.button>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 7. PATHWAYS: INSTEAD OF ADVICE */}
        <section className="py-8 px-6 bg-[var(--color-surface)]/20 border-y border-[var(--color-border)]/20 relative">
          <NeuralGrid />
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-8">
            <div className="md:w-1/2">
              <h2 className="text-4xl font-bold mb-4">Visualized Pathways. <br />Not Opinions.</h2>
              <p className="text-slate-400 text-lg">We map the territory. You choose the destination.</p>
            </div>
            <div className="md:w-1/2 flex flex-wrap gap-3">
              {["Engineering", "Applied Sciences", "Digital Economies", "Public Sector", "Industrial", "Research"].map((tag, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.1, color: "var(--color-cyan)", borderColor: "var(--color-cyan)" }}
                  className="px-4 py-2 border border-[var(--color-border)] rounded-lg bg-[var(--color-background)] text-xs font-mono text-slate-300 cursor-default transition-colors"
                >
                  {`// ${tag}`}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. TIMELINE PREVIEW */}
        <section className="py-10 px-6 relative overflow-hidden">
          {/* Subtle moving background for time */}
          <div className="absolute inset-0 opacity-10 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.05)_50%,transparent_75%,transparent_100%)] bg-[length:20px_20px]" />

          <div className="max-w-5xl mx-auto relative z-10">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center font-bold">
                <Eye size={24} />
              </div>
              <h2 className="text-3xl font-bold">Temporal Preview</h2>
            </div>

            <div className="border-l-2 border-[var(--color-border)] pl-8 space-y-12 relative">
              {/* Timeline Node Decor */}
              <div className="absolute left-[-5px] top-0 w-3 h-3 bg-[var(--color-electric)] rounded-full animate-ping" />

              {[
                { year: "T + 1 YEAR", title: "Immediate Reality", desc: "Acclimatization, workload verification, social restructuring." },
                { year: "T + 3 YEARS", title: "Core Competency", desc: "Skill crystallization, internship viability, initial market contact." },
                { year: "T + 5 YEARS", title: "Career Trajectory", desc: "Long-term earning potential, lifestyle stability, growth ceilings." }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  whileHover={{ x: 10, scale: 1.02, backgroundColor: "rgba(255,255,255,0.05)" }}
                  transition={{ delay: i * 0.2 }}
                  className="relative p-6 rounded-xl cursor-default border border-transparent hover:border-[var(--color-border)] transition-all bg-black/40 backdrop-blur-sm"
                >
                  <div className="absolute -left-[57px] top-8 w-5 h-5 bg-[var(--color-background)] border-2 border-[var(--color-electric)] rounded-full group-hover:bg-[var(--color-electric)] transition-colors shadow-[0_0_10px_var(--color-electric)]" />
                  <div className="text-[var(--color-electric)] font-mono text-xs mb-2 tracking-widest">{item.year}</div>
                  <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-slate-400">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 9. TRUST PROTOCOL (Image 1: Why Parents Trust Mentark) */}
        <section className="py-10 px-6 relative bg-[var(--color-surface)]/10">
          <NeuralGrid />
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold text-center mb-8">Why Users <span className="text-[var(--color-cyan)]">Trust Mentark</span></h2>
            <div className="grid md:grid-cols-2 gap-8">
              {/* We Don't */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="p-8 rounded-2xl border border-red-500/20 bg-red-950/10 backdrop-blur-sm relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(220,38,38,0.05)_50%,transparent_75%,transparent_100%)] bg-[length:20px_20px] opacity-20" />
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity duration-500">
                  <X size={120} className="text-red-500" />
                </div>
                <h3 className="text-2xl font-bold text-red-400 mb-6 flex items-center gap-2 relative z-10">
                  <XCircle size={24} /> WE DON'T
                </h3>
                <ul className="space-y-4 relative z-10">
                  {["Manipulate emotions", "Sell unrealistic dreams", "Push generic career paths"].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-slate-400">
                      <span className="w-1.5 h-1.5 bg-red-500 rounded-full shadow-[0_0_8px_red]" /> {item}
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* We Show */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="p-8 rounded-2xl border border-[var(--color-success)]/20 bg-[var(--color-success)]/5 backdrop-blur-sm relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(16,185,129,0.05)_50%,transparent_75%,transparent_100%)] bg-[length:20px_20px] opacity-20" />
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity duration-500">
                  <CheckCircle size={120} className="text-[var(--color-success)]" />
                </div>
                <h3 className="text-2xl font-bold text-[var(--color-success)] mb-6 flex items-center gap-2 relative z-10">
                  <Check size={24} /> WE SHOW
                </h3>
                <ul className="space-y-4 relative z-10">
                  {["Real-world options", "Calculated trade-offs", "Data-driven patterns"].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-slate-300">
                      <span className="w-1.5 h-1.5 bg-[var(--color-success)] rounded-full shadow-[0_0_8px_var(--color-success)]" /> {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 10. HOW IT WORKS: THE PIPELINE */}
        <section id="how-it-works" className="py-10 px-6 bg-black relative">
          <DigitalRain />
          <div className="max-w-7xl mx-auto relative z-10">
            <h2 className="text-4xl font-bold text-center mb-8">Processing Pipeline</h2>

            <div className="relative">
              {/* Connection Line */}
              <div className="absolute top-[28px] left-0 w-full h-0.5 bg-[var(--color-border)] hidden md:block" />

              <div className="grid md:grid-cols-5 gap-8 relative">
                {[
                  { step: "01", title: "INPUT", desc: "15 min cognitive assessment." },
                  { step: "02", title: "PROCESS", desc: "Pattern matching algorithm." },
                  { step: "03", title: "OUTPUT", desc: "8-point personality data card." },
                  { step: "04", title: "MATCH", desc: "Career compatibility index." },
                  { step: "05", title: "SIMULATE", desc: "Future timeline projection." }
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.1, zIndex: 10 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="relative z-10 bg-black pt-2 text-center group cursor-default"
                  >
                    <div className="w-14 h-14 mx-auto bg-[var(--color-surface)] border-2 border-[var(--color-border)] rounded-xl flex items-center justify-center font-mono text-lg font-bold mb-6 group-hover:border-[var(--color-electric)] group-hover:text-[var(--color-electric)] group-hover:shadow-[0_0_15px_var(--color-electric)] transition-all shadow-xl">
                      {item.step}
                    </div>
                    <h3 className="font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-xs text-slate-500 uppercase tracking-wide group-hover:text-slate-300 transition-colors">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 10. PRICING: ACCESS CREDITS */}
        <section id="pricing" className="py-10 px-6 relative overflow-hidden">
          <ReactorCore /> {/* Reuse background for dramatic effect */}
          <div className="max-w-5xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-8">Acquire Access</h2>

            <div className="grid md:grid-cols-2 gap-8">
              {/* STANDARD */}
              <motion.div
                whileHover={{ y: -10, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)" }}
                className="glass-panel p-10 rounded-[32px] flex flex-col hover:border-white/40 transition-all bg-white/5 border-white/10"
              >
                <div className="mb-6">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">ONE-TIME ANALYSIS</span>
                  <h3 className="text-3xl font-extrabold text-white mt-1">JEE / NEET</h3>
                </div>
                <div className="text-6xl font-black text-white mb-8 tracking-tighter">₹199</div>
                <div className="space-y-5 mb-auto text-base text-slate-400">
                  <p className="flex items-center gap-3"><Check size={18} className="text-indigo-500" /> Pattern Recognition</p>
                  <p className="flex items-center gap-3"><Check size={18} className="text-indigo-500" /> Rank Projector</p>
                  <p className="flex items-center gap-3"><Check size={18} className="text-indigo-500" /> 2 Path Simulations</p>
                </div>
                <button
                  onClick={() => handleProtectedNavigation("/exam-selection", "pricing_jee")}
                  className="w-full py-4 mt-8 bg-white/5 border border-white/10 text-white rounded-2xl hover:bg-white hover:text-black transition-all duration-500 font-bold uppercase tracking-[0.2em] text-xs shadow-inner"
                >
                  PURCHASE ENTRY
                </button>
              </motion.div>

              {/* PRO */}
              <motion.div
                whileHover={{ y: -10, boxShadow: "0 0 50px rgba(129, 140, 248, 0.3)" }}
                className="glass-panel p-10 rounded-[32px] flex flex-col border-indigo-500/50 bg-indigo-500/5 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 py-2 px-8 bg-indigo-600 text-white text-[10px] uppercase font-black tracking-[0.2em] rounded-bl-3xl shadow-[0_0_20px_rgba(79,70,229,0.5)]">
                  RECOMMENDED
                </div>

                <div className="mb-6">
                  <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-[0.2em]">FULL SUITE ANALYSIS</span>
                  <h3 className="text-3xl font-extrabold text-white mt-1">Graduate Degree</h3>
                </div>
                <div className="text-6xl font-black text-white mb-8 tracking-tighter flex items-start">
                  ₹299
                  <span className="text-lg text-indigo-400 ml-2 animate-pulse">*</span>
                </div>
                <div className="space-y-5 mb-auto text-base text-slate-300">
                  <p className="flex items-center gap-3"><Check size={18} className="text-indigo-400" /> Full Pattern Analysis</p>
                  <p className="flex items-center gap-3"><Check size={18} className="text-indigo-400" /> 4-Year Progression Map</p>
                  <p className="flex items-center gap-3"><Check size={18} className="text-indigo-400" /> Unlimited Simulations</p>
                </div>
                <button
                  onClick={() => handleProtectedNavigation("/graduate-analytics", "pricing_grad")}
                  className="w-full py-4 mt-8 bg-indigo-600 text-white rounded-2xl hover:bg-indigo-500 hover:shadow-[0_0_30px_rgba(79,70,229,0.6)] transition-all duration-500 font-bold uppercase tracking-[0.2em] text-xs active:scale-[0.98]"
                >
                  PURCHASE ENTRY
                </button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 13. LATEST INSIGHTS (Image 2: Blog Section) */}
        <section className="py-10 px-6 relative border-t border-[var(--color-border)]/20 overflow-hidden">
          <SecurityGrid />
          <NeuralGrid />
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="text-center mb-8">
              <h2 className="text-4xl font-bold mb-4">Latest Insights & Guides</h2>
              <p className="text-slate-400">Real advice. Real data. No fluff.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { cat: "Career Guidance", title: "What To Do After 12th Science?", desc: "Complete guide to engineering, medical, commerce and other carrier options...", time: "8 min read", icon: BookOpen, slug: "what-to-do-after-12th-science" },
                { cat: "JEE Preparation", title: "Should I Drop For JEE?", desc: "Honest analysis of pros and cons. Real data on drop year success rates...", time: "6 min read", icon: BookOpen, slug: "should-i-drop-for-jee" },
                { cat: "Career Paths", title: "Career Options After Engineering", desc: "Explore 50+ career paths after engineering. Get AI-powered career simulation...", time: "10 min read", icon: BookOpen, slug: "career-options-after-engineering" }
              ].map((post, i) => (
                <Link
                  key={i}
                  href={`/blog/${post.slug}`}
                  className="glass-panel p-8 rounded-[32px] group cursor-pointer hover:border-indigo-500/50 transition-all bg-white/5 border-white/10"
                >
                  <div className={`w-14 h-14 rounded-2xl mb-8 flex items-center justify-center transition-transform group-hover:scale-110 duration-500 ${i === 1 ? 'bg-pink-500' : (i === 2 ? 'bg-emerald-500' : 'bg-blue-500')}`}>
                    <post.icon className="text-white" size={28} />
                  </div>
                  <div className="text-[10px] font-bold text-indigo-400 uppercase tracking-[0.2em] mb-3">{post.cat}</div>
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-indigo-400 transition-colors leading-tight">{post.title}</h3>
                  <p className="text-slate-400 text-sm mb-8 line-clamp-2 leading-relaxed">{post.desc}</p>
                  <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-slate-500 pt-6 border-t border-white/10">
                    <span>{post.time}</span>
                    <span className="flex items-center gap-2 group-hover:translate-x-2 transition-all duration-300 text-cyan-400">READ MORE <ArrowRight size={14} /></span>
                  </div>
                </Link>
              ))}
            </div>
            <div className="mt-16 text-center">
              <button
                onClick={() => router.push('/blog')}
                className="group px-10 py-4 bg-indigo-600 text-white rounded-full font-bold uppercase tracking-[0.2em] text-xs hover:bg-indigo-500 hover:shadow-[0_0_30px_rgba(79,70,229,0.5)] transition-all flex items-center gap-3 mx-auto"
              >
                VIEW ALL ARTICLES
                <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
              </button>
            </div>
          </div>
        </section>

        {/* 14. COMPACT BELIEF CTA (Image 3: Compact Futuristic Module) */}
        <section className="py-10 px-6 relative">
          <div className="max-w-4xl mx-auto glass-panel p-1 rounded-3xl overflow-hidden relative neon-border">
            <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-electric)]/10 via-transparent to-[var(--color-cyan)]/10 animate-pulse-slow" />
            <div className="bg-black/80 backdrop-blur-xl rounded-[20px] p-8 md:p-12 text-center relative z-10">
              <Quote className="w-8 h-8 text-[var(--color-slate-500)] mx-auto mb-4 opacity-50" />
              <h3 className="text-lg md:text-xl font-medium text-slate-300 italic mb-8 leading-relaxed">
                "Mentark doesn't try to predict your future. It simply answers one powerful question: <br />
                <span className="text-white font-bold not-italic block mt-4 text-2xl md:text-3xl text-glow">'If someone like me walks down this road... what usually happens?'"</span>
              </h3>
              <div className="flex flex-col items-center gap-4">
                <p className="text-sm font-mono text-[var(--color-cyan)]">MENTARK // BETTER_THAN_REGRET</p>
                <button
                  onClick={() => openModal()}
                  className="mt-4 px-12 py-4 bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-violet)] text-white font-bold rounded-full text-lg hover:scale-105 hover:shadow-[0_0_30px_var(--color-electric)] transition-all group"
                >
                  START YOUR JOURNEY <ArrowRight className="inline-block ml-2 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </section>



      </main>
    </div >
  );
}
