"use client";

import { motion } from "framer-motion";
import { 
  Sparkles, 
  Heart, 
  Lightbulb, 
  Target, 
  TrendingUp,
  MessageCircle,
  CheckCircle2
} from "lucide-react";
import { ReactNode } from "react";

interface AIInsightBlockProps {
  title: string;
  message: string;
  type?: "encouragement" | "insight" | "action" | "celebration" | "guidance";
  tips?: string[];
  theme?: "jee" | "neet";
  studentName?: string | null;
  delay?: number;
}

const typeConfig = {
  encouragement: {
    icon: Heart,
    bgClass: "from-rose-50 to-pink-50",
    borderClass: "border-rose-200",
    iconBg: "bg-rose-500",
    textClass: "text-rose-800",
    tipBg: "bg-rose-50",
    tipText: "text-rose-700",
  },
  insight: {
    icon: Lightbulb,
    bgClass: "from-amber-50 to-yellow-50",
    borderClass: "border-amber-200",
    iconBg: "bg-amber-500",
    textClass: "text-amber-800",
    tipBg: "bg-amber-50",
    tipText: "text-amber-700",
  },
  action: {
    icon: Target,
    bgClass: "from-blue-50 to-indigo-50",
    borderClass: "border-blue-200",
    iconBg: "bg-blue-600",
    textClass: "text-blue-800",
    tipBg: "bg-blue-50",
    tipText: "text-blue-700",
  },
  celebration: {
    icon: Sparkles,
    bgClass: "from-emerald-50 to-green-50",
    borderClass: "border-emerald-200",
    iconBg: "bg-emerald-500",
    textClass: "text-emerald-800",
    tipBg: "bg-emerald-50",
    tipText: "text-emerald-700",
  },
  guidance: {
    icon: MessageCircle,
    bgClass: "from-violet-50 to-purple-50",
    borderClass: "border-violet-200",
    iconBg: "bg-violet-600",
    textClass: "text-violet-800",
    tipBg: "bg-violet-50",
    tipText: "text-violet-700",
  },
};

export default function AIInsightBlock({
  title,
  message,
  type = "insight",
  tips,
  theme = "jee",
  studentName,
  delay = 0,
}: AIInsightBlockProps) {
  const config = typeConfig[type];
  const Icon = config.icon;
  
  // Personalize message if student name is provided
  const personalizedMessage = studentName 
    ? message.replace(/\{name\}/g, studentName.split(' ')[0])
    : message.replace(/\{name\},?\s*/g, '');

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className={`relative overflow-hidden rounded-2xl border-2 ${config.borderClass} bg-gradient-to-br ${config.bgClass} p-6 shadow-sm`}
    >
      {/* Decorative element */}
      <div className="absolute top-0 right-0 w-32 h-32 opacity-5">
        <Sparkles className="w-full h-full" />
      </div>

      <div className="relative">
        {/* Header with icon */}
        <div className="flex items-start gap-4 mb-4">
          <div className={`p-3 rounded-xl ${config.iconBg} text-white shadow-lg flex-shrink-0`}>
            <Icon className="h-6 w-6" />
          </div>
          <div className="flex-1">
            <h3 className={`text-xl font-bold ${config.textClass} mb-1`}>
              {title}
            </h3>
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">
                AI Mentor Insight
              </span>
              <Sparkles className="h-3 w-3 text-slate-400" />
            </div>
          </div>
        </div>

        {/* Main message - Elder brother/sister tone */}
        <p className={`text-lg leading-relaxed ${config.textClass} mb-4`}>
          {personalizedMessage}
        </p>

        {/* Tips/Actions */}
        {tips && tips.length > 0 && (
          <div className={`mt-4 p-4 rounded-xl ${config.tipBg} border ${config.borderClass}`}>
            <h4 className={`font-semibold ${config.tipText} mb-3 flex items-center gap-2`}>
              <TrendingUp className="h-4 w-4" />
              What You Can Do
            </h4>
            <ul className="space-y-2">
              {tips.map((tip, index) => (
                <li key={index} className={`flex items-start gap-2 text-sm ${config.tipText}`}>
                  <CheckCircle2 className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </motion.div>
  );
}

// Pre-built elder brother/sister messages for common scenarios
export const elderSiblingMessages = {
  // JEE Messages
  jee: {
    strongAcademic: {
      title: "Hey, Your Foundation is Solid! 💪",
      message: "{name}, I can see you've put in real work on your academics. Your PCM concepts are clearly strong - that's not something that happens by accident. You've earned this. Now the question is: how do we channel this strength into even better results?",
      type: "celebration" as const,
    },
    needsImprovement: {
      title: "Let's Talk Real for a Second 🎯",
      message: "{name}, I'm not going to sugarcoat this - there are gaps in your preparation that we need to address. But here's what I want you to understand: identifying these gaps is the first step to fixing them. Many toppers started exactly where you are right now.",
      type: "guidance" as const,
    },
    stressHigh: {
      title: "I See You're Under a Lot of Pressure 💙",
      message: "{name}, your stress levels are showing in your responses, and that's completely valid. JEE pressure is real, and anyone who says otherwise hasn't been through it. But here's what I've learned: the students who manage stress well often outperform those who just study hard. Let's work on both.",
      type: "encouragement" as const,
    },
    habitIssues: {
      title: "Your Study Routine Needs Some Love ⚡",
      message: "{name}, I can see your potential, but your current study habits might be holding you back. The good news? Habits are changeable. Small consistent changes can lead to big improvements. Let me show you what's worked for others in your situation.",
      type: "action" as const,
    },
    repeaterComeBack: {
      title: "This Is Your Comeback Story 🔥",
      message: "{name}, taking a drop year takes courage - don't let anyone tell you otherwise. You've already learned what doesn't work. That experience is valuable. Now we have a clear picture of your gaps and strengths. Let's make this year count.",
      type: "encouragement" as const,
    },
  },
  // NEET Messages
  neet: {
    strongAcademic: {
      title: "Your Biology Game is Strong! 🧬",
      message: "{name}, your conceptual understanding in Biology and Chemistry shows real depth. Medical colleges look for exactly this kind of foundational strength. You're building the right habits for a doctor's mindset - analytical and thorough.",
      type: "celebration" as const,
    },
    needsImprovement: {
      title: "Let's Build This Foundation Together 🎯",
      message: "{name}, I want to be honest with you - there are areas that need more attention. But medicine is a marathon, not a sprint. The students who succeed aren't always the smartest at the start - they're the ones who identify weaknesses and work on them systematically.",
      type: "guidance" as const,
    },
    stressHigh: {
      title: "Your Well-being Matters Too 💚",
      message: "{name}, NEET preparation is intense, and I can see it's taking a toll. Remember: you're preparing to be a healer, and that starts with taking care of yourself. Burnout helps no one. Let's find a sustainable pace that works for you.",
      type: "encouragement" as const,
    },
    habitIssues: {
      title: "Small Changes, Big Results ⚡",
      message: "{name}, your study patterns show room for improvement. Medical students need to retain massive amounts of information - that requires smart study habits, not just more hours. Let me share what works based on your learning style.",
      type: "action" as const,
    },
    repeaterComeBack: {
      title: "Your Persistence Will Pay Off 🌟",
      message: "{name}, many successful doctors took multiple attempts to crack NEET. What matters is that you're still here, still fighting. Your experience from the previous attempt is invaluable - you know the exam, you know yourself better. Let's use that.",
      type: "encouragement" as const,
    },
  },
};
