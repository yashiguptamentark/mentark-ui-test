"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { TrendingUp, Compass, ArrowRight, Sparkles, Zap, Target } from "lucide-react";
import ProfileGate from "@/components/profile/ProfileGate";
import { 
  ExamPageWrapper, 
  ExamHeader, 
  ExamBadge, 
  ExamCard,
  containerVariants,
  itemVariants 
} from "@/components/theme/ExamTheme";

export default function JEESelectionPage() {
  const router = useRouter();

  const paths = [
    {
      id: "diagnostic",
      title: "Improve Your Ranking",
      description: "Get personalized diagnostics for Class 11, Class 12, or Repeater students. AI-powered insights, smart study strategies, chapter analysis, and rank predictions tailored to your stage.",
      icon: <TrendingUp className="h-8 w-8" />,
      route: "/jee/diagnostic",
    },
    {
      id: "possibility",
      title: "Career Path & Alternatives",
      description: "Based on your 2 years of preparation, explore best career paths and alternative options if JEE doesn't happen. See what you've built and where you can go.",
      icon: <Compass className="h-8 w-8" />,
      route: "/jee/possibility",
    },
  ];

  const features = [
    { icon: <Zap className="h-5 w-5" />, text: "AI-Powered Analysis" },
    { icon: <Target className="h-5 w-5" />, text: "Personalized Roadmap" },
    { icon: <Sparkles className="h-5 w-5" />, text: "Signal-Based Insights" },
  ];

  return (
    <ProfileGate academicLevel="11_12">
      <ExamPageWrapper exam="jee">
        {/* Header */}
        <ExamHeader exam="jee" backPath="/" backLabel="Back to Home" />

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
              <ExamBadge exam="jee" label="JEE Preparation" />
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight mb-4 mt-6 text-blue-900">
                Choose Your Path
              </h1>
              
              <p className="max-w-2xl mx-auto text-lg text-slate-600 mb-8">
                Select how you want to approach your JEE preparation journey
              </p>

              {/* Feature Pills */}
              <div className="flex flex-wrap justify-center gap-3">
                {features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-2 bg-blue-50 border-2 border-blue-200 rounded-full px-4 py-2">
                    <span className="text-blue-700">{feature.icon}</span>
                    <span className="text-sm font-semibold text-blue-800">{feature.text}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Path Cards */}
            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mt-12">
              {paths.map((path) => (
                <ExamCard
                  key={path.id}
                  exam="jee"
                  title={path.title}
                  description={path.description}
                  icon={path.icon}
                  onClick={() => router.push(path.route)}
                  ctaText="Explore Path"
                />
              ))}
            </div>

            {/* Bottom CTA */}
            <motion.div 
              variants={itemVariants}
              className="mt-16 text-center"
            >
              <div className="inline-flex items-center gap-2 bg-white border-2 border-blue-200 rounded-xl px-6 py-3 shadow-sm">
                <Sparkles className="h-5 w-5 text-blue-600" />
                <span className="text-slate-700">
                  <strong className="text-blue-800">15,000+</strong> students have discovered their potential
                </span>
              </div>
            </motion.div>
          </motion.div>
        </section>
      </ExamPageWrapper>
    </ProfileGate>
  );
}
