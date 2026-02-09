"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, BookOpen, Clock, Calendar, ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";


import { CyberGrid, DataStream, SecurityGrid, NeuralGrid } from "@/components/layout/Backgrounds";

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

const blogPosts = [
  {
    title: "What To Do After 12th Science Complete Guide 2024",
    excerpt: "Confused about what to do after 12th science? Get complete guide to engineering medical commerce and other career options.",
    category: "CAREER GUIDANCE",
    readTime: "8 MIN READ",
    slug: "what-to-do-after-12th-science",
    gradient: "from-blue-500 to-cyan-500",
    date: "2024-01-15",
    icon: BookOpen
  },
  {
    title: "Should I Drop For JEE Complete Analysis",
    excerpt: "Thinking about dropping a year for JEE? Get honest analysis of pros and cons. See real data on drop year success rates.",
    category: "JEE PREPARATION",
    readTime: "6 MIN READ",
    slug: "should-i-drop-for-jee",
    gradient: "from-purple-500 to-pink-500",
    date: "2024-01-10",
    icon: BookOpen
  },
  {
    title: "Career Options After Engineering 50+ Paths Explained",
    excerpt: "Explore 50+ career paths after engineering. Get AI-powered career simulation job opportunities salary insights.",
    category: "CAREER PATHS",
    readTime: "10 MIN READ",
    slug: "career-options-after-engineering",
    gradient: "from-emerald-500 to-teal-500",
    date: "2024-01-05",
    icon: BookOpen
  },
  {
    title: "JEE Class 11 Preparation Guide Build Strong Foundation",
    excerpt: "Complete JEE Class 11 preparation guide with study strategies foundation building tips and 2 year roadmap.",
    category: "JEE PREPARATION",
    readTime: "7 MIN READ",
    slug: "jee-class-11-preparation-guide",
    gradient: "from-orange-500 to-red-500",
    date: "2024-01-01",
    icon: BookOpen
  },
  {
    title: "JEE Class 12 Time Management Balancing Boards and JEE",
    excerpt: "Master time management for JEE Class 12. Learn how to balance board exams and JEE preparation effectively.",
    category: "JEE PREPARATION",
    readTime: "5 MIN READ",
    slug: "jee-class-12-time-management",
    gradient: "from-indigo-500 to-purple-500",
    date: "2023-12-28",
    icon: BookOpen
  },
  {
    title: "Career Options After 12th Commerce Ultimate Guide",
    excerpt: "Discover best career options after 12th commerce. Compare BCom vs BBA explore CA CMA CS.",
    category: "CAREER GUIDANCE",
    readTime: "9 MIN READ",
    slug: "career-options-after-12th-commerce",
    gradient: "from-rose-500 to-pink-500",
    date: "2023-12-25",
    icon: BookOpen
  },
];

const MotionLink = motion(Link);

export default function BlogPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen text-white relative overflow-hidden">
      <CyberGrid />
      <DataStream />
      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 relative">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="text-center"
          >
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-md">
              <Sparkles size={14} className="text-indigo-400" />
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400">Knowledge Repository</span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tighter"
            >
              MENTARK <span className="text-indigo-500">BLOGS</span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed font-medium"
            >
              Real advice. Real data. No fluff. Everything you need to make better career decisions through our processing pipeline.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-20 relative px-6">
        <SecurityGrid />
        <NeuralGrid />
        <div className="mx-auto max-w-7xl relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {blogPosts.map((post, i) => (
              <MotionLink
                key={i}
                href={`/blog/${post.slug}`}
                variants={itemVariants}
                className="glass-panel p-8 rounded-[32px] group cursor-pointer hover:border-indigo-500/50 transition-all bg-white/5 border-white/10 relative overflow-hidden flex flex-col h-full"
              >
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                  <post.icon size={120} />
                </div>

                <div className={`w-14 h-14 rounded-2xl mb-8 flex items-center justify-center transition-transform group-hover:scale-110 duration-500 bg-gradient-to-br ${post.gradient} mx-auto`}>
                  <post.icon className="text-white" size={28} />
                </div>

                <div className="pt-8 flex justify-center mb-6">
                  <div className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold text-indigo-400 uppercase tracking-[0.2em]">
                    {post.category}
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-indigo-400 transition-colors leading-tight min-h-[4rem] text-center">
                  {post.title}
                </h3>

                <p className="text-slate-400 text-sm mb-8 line-clamp-2 leading-relaxed flex-grow text-center">
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-slate-500 pt-6 border-t border-white/10">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-2"><Clock size={12} /> {post.readTime}</span>
                    <span className="flex items-center gap-2"><Calendar size={12} /> {new Date(post.date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}</span>
                  </div>
                  <span className="flex items-center gap-2 group-hover:translate-x-2 transition-all duration-300 text-cyan-400">READ MORE <ArrowRight size={14} /></span>
                </div>
              </MotionLink>
            ))}
          </motion.div>
        </div>
      </section>

    </div>
  );
}
