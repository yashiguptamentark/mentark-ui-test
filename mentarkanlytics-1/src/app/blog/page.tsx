"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { BookOpen, Clock, Calendar, ArrowRight } from "lucide-react";
import Link from "next/link";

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
    excerpt: "Confused about what to do after 12th science? Get complete guide to engineering medical commerce and other career options. Make the right decision with real insights.",
    category: "Career Guidance",
    readTime: "8 min read",
    slug: "what-to-do-after-12th-science",
    gradient: "from-blue-500 to-cyan-500",
    date: "2024-01-15"
  },
  {
    title: "Should I Drop For JEE Complete Analysis",
    excerpt: "Thinking about dropping a year for JEE? Get honest analysis of pros and cons. See real data on drop year success rates and make informed decision.",
    category: "JEE Preparation",
    readTime: "6 min read",
    slug: "should-i-drop-for-jee",
    gradient: "from-purple-500 to-pink-500",
    date: "2024-01-10"
  },
  {
    title: "Career Options After Engineering 50+ Paths Explained",
    excerpt: "Explore 50+ career paths after engineering. Get AI-powered career simulation job opportunities salary insights and personalized recommendations.",
    category: "Career Paths",
    readTime: "10 min read",
    slug: "career-options-after-engineering",
    gradient: "from-emerald-500 to-teal-500",
    date: "2024-01-05"
  },
  {
    title: "JEE Class 11 Preparation Guide Build Strong Foundation",
    excerpt: "Complete JEE Class 11 preparation guide with study strategies foundation building tips and 2 year roadmap. Start your JEE journey right.",
    category: "JEE Preparation",
    readTime: "7 min read",
    slug: "jee-class-11-preparation-guide",
    gradient: "from-orange-500 to-red-500",
    date: "2024-01-01"
  },
  {
    title: "JEE Class 12 Time Management Balancing Boards and JEE",
    excerpt: "Master time management for JEE Class 12. Learn how to balance board exams and JEE preparation effectively. Get practical strategies that work.",
    category: "JEE Preparation",
    readTime: "5 min read",
    slug: "jee-class-12-time-management",
    gradient: "from-indigo-500 to-purple-500",
    date: "2023-12-28"
  },
  {
    title: "Career Options After 12th Commerce Ultimate Guide",
    excerpt: "Discover best career options after 12th commerce. Compare BCom vs BBA explore CA CMA CS and other commerce career paths with real insights.",
    category: "Career Guidance",
    readTime: "9 min read",
    slug: "career-options-after-12th-commerce",
    gradient: "from-rose-500 to-pink-500",
    date: "2023-12-25"
  },
];

export default function BlogPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-12 md:py-16 lg:py-20 bg-gradient-to-br from-slate-50 via-white to-blue-50/30">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="text-center"
          >
            <motion.h1
              variants={itemVariants}
              className="text-2xl md:text-3xl lg:text-4xl font-bold text-slate-900 mb-3 md:mb-4"
            >
              Mentark Blog
            </motion.h1>
            <motion.p
              variants={itemVariants}
              className="text-base md:text-lg lg:text-xl text-slate-600 max-w-2xl mx-auto px-4"
            >
              Real advice. Real data. No fluff. Everything you need to make better career decisions.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-8 md:py-12 lg:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          >
            {blogPosts.map((post, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -8, scale: 1.02 }}
                onClick={() => router.push(`/blog/${post.slug}`)}
                className="group cursor-pointer"
              >
                <div className="bg-white rounded-xl md:rounded-2xl p-4 md:p-6 shadow-lg border-2 border-slate-200 hover:border-slate-300 hover:shadow-xl transition-all h-full flex flex-col">
                  <div className={`w-10 h-10 md:w-12 md:h-12 rounded-lg md:rounded-xl bg-gradient-to-br ${post.gradient} flex items-center justify-center mb-3 md:mb-4 transform group-hover:rotate-6 transition-transform`}>
                    <BookOpen className="h-5 w-5 md:h-6 md:w-6 text-white" />
                  </div>
                  <span className="text-xs font-semibold text-slate-500 mb-1.5 md:mb-2">{post.category}</span>
                  <h3 className="text-base md:text-lg font-bold text-slate-900 mb-2 md:mb-3 group-hover:text-[var(--color-electric)] transition-colors leading-tight line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-slate-600 text-xs md:text-sm mb-3 md:mb-4 flex-grow line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between pt-3 md:pt-4 border-t border-slate-200">
                    <div className="flex items-center gap-2 md:gap-3 text-xs text-slate-500">
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        <span className="hidden sm:inline">{post.readTime}</span>
                        <span className="sm:hidden">{post.readTime.split(' ')[0]}</span>
                      </div>
                      <div className="hidden md:flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        <span>{new Date(post.date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 md:gap-2 text-[var(--color-electric)] font-semibold text-xs md:text-sm group-hover:gap-2 md:group-hover:gap-3 transition-all">
                      <span>Read</span>
                      <ArrowRight className="h-3 w-3 md:h-4 md:w-4" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
