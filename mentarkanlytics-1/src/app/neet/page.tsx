"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { TrendingUp, Compass, Sparkles, Zap, Target } from "lucide-react";
import ProfileGate from "@/components/profile/ProfileGate";
import { 
  ExamPageWrapper, 
  ExamHeader, 
  ExamBadge, 
  ExamCard,
  containerVariants,
  itemVariants 
} from "@/components/theme/ExamTheme";

export default function NEETSelectionPage() {
  const router = useRouter();

  const paths = [
    {
      id: "diagnostic",
      title: "Improve Your Ranking",
      description: "Get personalized diagnostics for Class 11, Class 12, or Repeater students. AI-powered insights, smart study strategies, chapter analysis, stimulation roadmaps, and rank predictions tailored to your stage.",
      icon: <TrendingUp className="h-8 w-8" />,
      route: "/neet/diagnostic",
    },
    {
      id: "possibility",
      title: "Career Path & Alternatives",
      description: "Based on your 2 years of preparation, explore best career paths and alternative options if NEET doesn't happen. See what you've built and where you can go.",
      icon: <Compass className="h-8 w-8" />,
      route: "/neet/possibility",
    },
  ];

  const features = [
    { icon: <Zap className="h-5 w-5" />, text: "AI-Powered Analysis" },
    { icon: <Target className="h-5 w-5" />, text: "Personalized Roadmap" },
    { icon: <Sparkles className="h-5 w-5" />, text: "Signal-Based Insights" },
  ];

  return (
    <ProfileGate academicLevel="11_12">
      <ExamPageWrapper exam="neet">
        {/* Header */}
        <ExamHeader exam="neet" backPath="/" backLabel="Back to Home" />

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
              <ExamBadge exam="neet" label="NEET Preparation" />
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight mb-4 mt-6 text-rose-900">
                Choose Your Path
              </h1>
              
              <p className="max-w-2xl mx-auto text-lg text-slate-600 mb-8">
                Select how you want to approach your NEET preparation journey
              </p>

              {/* Feature Pills */}
              <div className="flex flex-wrap justify-center gap-3">
                {features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-2 bg-rose-50 border-2 border-rose-200 rounded-full px-4 py-2">
                    <span className="text-rose-700">{feature.icon}</span>
                    <span className="text-sm font-semibold text-rose-800">{feature.text}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Path Cards */}
            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mt-12">
              {paths.map((path) => (
                <ExamCard
                  key={path.id}
                  exam="neet"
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
              <div className="inline-flex items-center gap-2 bg-white border-2 border-rose-200 rounded-xl px-6 py-3 shadow-sm">
                <Sparkles className="h-5 w-5 text-rose-600" />
                <span className="text-slate-700">
                  <strong className="text-rose-800">15,000+</strong> students have discovered their potential
                </span>
              </div>
            </motion.div>
          </motion.div>
        </section>
      </ExamPageWrapper>
    </ProfileGate>
  );
}
