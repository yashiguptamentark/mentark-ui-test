"use client";

import { motion } from "framer-motion";
import {
  Heart,
  Lightbulb,
  Target,
  Star,
  TrendingUp,
  CheckCircle2,
  MessageCircle,
  Sparkles,
} from "lucide-react";

interface DiagnosticElderMessageProps {
  examType: "jee" | "neet";
  attemptType: "11th" | "12th" | "repeater";
  overallScore: number;
  studentName?: string | null;
  pressureScore?: number;
  enduranceScore?: number;
}

interface ElderMessage {
  title: string;
  message: string;
  type: "celebration" | "encouragement" | "action" | "insight";
  tips: string[];
}

function getElderMessage(
  examType: "jee" | "neet",
  attemptType: "11th" | "12th" | "repeater",
  overallScore: number,
  studentName: string | null,
  pressureScore: number = 50,
  enduranceScore: number = 50
): ElderMessage {
  const name = studentName ? studentName.split(' ')[0] : null;
  const greeting = name ? `${name}, ` : "";
  
  // JEE Messages
  if (examType === "jee") {
    if (attemptType === "11th") {
      if (overallScore >= 70) {
        return {
          title: `${greeting}You've Got a Great Start! 🌟`,
          message: "Class 11 is when champions are made. Your 10th foundation is solid, and you're showing the kind of thinking that JEE rewards. This is the year to build habits that'll carry you through. Don't rush into advanced topics – master the basics first. You've got two full years, and you're already ahead of most.",
          type: "celebration",
          tips: [
            "Focus on NCERT concepts before touching coaching material",
            "Build a 4-5 hour consistent daily study routine",
            "Start maintaining a formula book from day one",
            "Don't skip chapters – 11th forms 40% of JEE syllabus"
          ]
        };
      } else if (pressureScore < 40) {
        return {
          title: `${greeting}Let's Build This Foundation Together 💙`,
          message: "I see you might be feeling overwhelmed right now. Class 11 is a big jump from 10th, and it's okay to feel that way. But here's the thing – you have two years. That's a lot of time to improve. The students who succeed in JEE aren't always the ones who started strong; they're the ones who didn't give up.",
          type: "encouragement",
          tips: [
            "Start with just 2-3 hours of focused study and build up",
            "Pick one subject to improve first – small wins matter",
            "Find a study buddy or group for accountability",
            "Remember: JEE tests concepts, not just memory"
          ]
        };
      } else {
        return {
          title: `${greeting}Here's Your Honest Assessment 📊`,
          message: "Your profile shows areas that need work, and that's valuable information. Many JEE toppers weren't naturally brilliant in Class 11 – they were systematic. You now know exactly where to focus. Let's use this year to build a rock-solid foundation.",
          type: "insight",
          tips: [
            "Identify your 2 weakest topics and prioritize them this month",
            "Practice problems daily – even 10 quality problems help",
            "Revise weekly what you learned – spaced repetition works",
            "Don't compare with coaching toppers – run your own race"
          ]
        };
      }
    } else if (attemptType === "12th") {
      if (overallScore >= 70) {
        return {
          title: `${greeting}You're in the Final Stretch! 💪`,
          message: "Class 12 is make-or-break year, and your profile shows you're handling it well. Your PCM concepts are strong, and you've built good study habits. Now it's about optimization – maximizing what you already know and filling the remaining gaps. Trust your preparation but don't get complacent.",
          type: "celebration",
          tips: [
            "Focus on JEE Advanced patterns, not just Main",
            "Master previous year questions – patterns repeat",
            "Take full-length mock tests every week",
            "Boards and JEE preparation can complement each other"
          ]
        };
      } else if (enduranceScore < 40) {
        return {
          title: `${greeting}Feeling the Pressure? Let's Talk ⚡`,
          message: "Class 12 pressure is real – boards, JEE, college decisions all at once. I see from your responses that the intensity is getting to you. But here's what you need to know: this is normal. Almost everyone feels this way. The key is sustainable effort, not burning yourself out.",
          type: "action",
          tips: [
            "Create a realistic timetable that includes breaks",
            "Focus on high-weightage topics for quick score gains",
            "Don't sacrifice sleep – it hurts more than it helps",
            "Remember: there are multiple paths to good colleges"
          ]
        };
      } else {
        return {
          title: `${greeting}Let's Make This Year Count 🎯`,
          message: "You've got one year left, and there's still plenty of time to improve. The advantage you have is clarity – you now know exactly where you stand. Many students have turned things around in Class 12. Focus, consistency, and smart work can change everything.",
          type: "insight",
          tips: [
            "Prioritize Class 12 syllabus – it's 60% of JEE",
            "Don't try to cover everything – focus on high-ROI topics",
            "Join test series and analyze every mistake",
            "Keep board preparation as your base – it overlaps with JEE"
          ]
        };
      }
    } else { // repeater
      if (overallScore >= 70) {
        return {
          title: `${greeting}This Is Your Comeback Year! 🔥`,
          message: "Taking a drop year was a brave decision, and your profile shows it's paying off. You've learned from last year, you know the exam, and you're stronger for it. Many AIR under 1000 are droppers. This year, you're not starting from scratch – you're building on experience.",
          type: "celebration",
          tips: [
            "Use your exam experience to manage time better",
            "Focus on Advanced-level problems from day one",
            "Analyze where you lost marks last year and fix it",
            "Maintain a consistent schedule – don't burn out"
          ]
        };
      } else if (pressureScore < 40) {
        return {
          title: `${greeting}The Pressure is Real – But So Are You 💚`,
          message: "Being a repeater comes with unique pressure – the expectations, the fear of failing again, watching friends go to college. I see it in your responses. But remember: you chose to fight another year because you believe in yourself. That takes courage. Let's make sure this year is different.",
          type: "encouragement",
          tips: [
            "Your worth isn't defined by JEE – there are many paths",
            "Connect with other droppers – they understand your journey",
            "Take care of your mental health – it affects performance",
            "Celebrate small improvements – they add up"
          ]
        };
      } else {
        return {
          title: `${greeting}Let's Analyze and Improve 🎯`,
          message: "Your profile shows areas that need targeted improvement. That's exactly why you took this year – to fill those gaps. You have something first-timers don't: exam experience. You know the pressure, you know the patterns. Now let's use that knowledge strategically.",
          type: "insight",
          tips: [
            "Analyze your previous attempt – where did marks go?",
            "Focus 70% time on weak areas, 30% on maintaining strengths",
            "Take more mock tests than last year – comfort with exam conditions matters",
            "Have a backup plan – it reduces pressure and helps performance"
          ]
        };
      }
    }
  }
  
  // NEET Messages
  else {
    if (attemptType === "11th") {
      if (overallScore >= 70) {
        return {
          title: `${greeting}You're Building the Right Foundation! 🧬`,
          message: "Class 11 is when future doctors build their base. Your Biology concepts are developing well, and you're showing the dedication that medical schools look for. This is the year to fall in love with the subjects – the curiosity you build now will carry you through MBBS.",
          type: "celebration",
          tips: [
            "NCERT is your Bible for NEET – read it like a story",
            "Start building diagram books for Biology from now",
            "Understand concepts, don't just memorize – MCQs test understanding",
            "Physical Chemistry in Class 11 is crucial – don't skip it"
          ]
        };
      } else if (pressureScore < 40) {
        return {
          title: `${greeting}The Journey to Medicine Starts Here 💚`,
          message: "Feeling overwhelmed by the NEET syllabus is normal. It's vast, and the competition seems scary. But here's the truth: you have two full years. Many NEET toppers weren't star performers in early Class 11. What matters is building steady momentum.",
          type: "encouragement",
          tips: [
            "Start with just NCERT – don't pile up coaching material",
            "Biology is your scoring subject – give it love",
            "Find what makes science interesting to you",
            "Remember: you're preparing to heal people – that's beautiful"
          ]
        };
      } else {
        return {
          title: `${greeting}Here's Your Medical Journey Map 📊`,
          message: "Your profile shows where you need to focus, and that's valuable information. NEET rewards consistent preparation over two years. You don't need to be perfect now – you need to be improving. Let's build this foundation brick by brick.",
          type: "insight",
          tips: [
            "Master Class 11 Biology – it's 50% of NEET Biology",
            "Don't neglect Physics – it's your differentiator",
            "Create summary notes as you study – revision becomes easier",
            "Practice NCERT exemplar questions regularly"
          ]
        };
      }
    } else if (attemptType === "12th") {
      if (overallScore >= 70) {
        return {
          title: `${greeting}The Doctor in You is Emerging! 🌟`,
          message: "Class 12 is your decisive year, and you're handling it well. Your Biology retention is strong, and your analytical thinking is developing. Many NEET qualifiers felt exactly like you feel right now. Trust your preparation, stay consistent, and keep that medical dream alive.",
          type: "celebration",
          tips: [
            "Revise Class 11 alongside Class 12 – integration is key",
            "Take weekly mock tests and analyze Biology mistakes deeply",
            "Genetics and Human Physiology are high-weightage – master them",
            "Coordinate boards and NEET prep – there's 80% overlap"
          ]
        };
      } else if (enduranceScore < 40) {
        return {
          title: `${greeting}Medical Dreams Need a Healthy Dreamer ⚡`,
          message: "The pressure of Class 12 with NEET is intense, and I can see it's affecting you. Here's some perspective: you're preparing to heal others. Start by taking care of yourself. Burnout doesn't help anyone – not you, not your future patients.",
          type: "action",
          tips: [
            "Quality of study matters more than hours",
            "Include short breaks every 45-50 minutes",
            "Physical activity helps memory consolidation",
            "Sleep is not optional – it's when memory consolidates"
          ]
        };
      } else {
        return {
          title: `${greeting}Let's Make This Year Count 🎯`,
          message: "You're in the final year, and while there are gaps to fill, there's still time. Class 12 Biology and Chemistry topics are high-scoring if you prepare well. Focus on what matters most and trust the process.",
          type: "insight",
          tips: [
            "Prioritize Class 12 topics – they're 60% of NEET",
            "Genetics, Human Physiology, Ecology – master these first",
            "Chemistry equation practice can boost scores quickly",
            "Use flashcards for Biology facts – active recall works"
          ]
        };
      }
    } else { // repeater
      if (overallScore >= 70) {
        return {
          title: `${greeting}Your Persistence Will Pay Off! 🌟`,
          message: "Taking a drop year for NEET shows determination. Many successful doctors took multiple attempts. Your profile shows you're using this time well – your concepts are stronger, and you've learned from last year. This time, you know what to expect.",
          type: "celebration",
          tips: [
            "Analyze your previous attempt – where did you lose marks?",
            "Focus on speed with accuracy – NEET is about both",
            "Master Biology completely – it's your bread and butter",
            "Stay connected with the goal – why you want to be a doctor"
          ]
        };
      } else if (pressureScore < 40) {
        return {
          title: `${greeting}Healing Starts With Self-Care 💚`,
          message: "The pressure of being a NEET repeater is immense – I see it in your responses. The comparisons, the expectations, the self-doubt. But remember: your journey to medicine is uniquely yours. Many great doctors weren't first-attempt qualifiers. Your resilience is building character.",
          type: "encouragement",
          tips: [
            "Connect with other repeaters – shared struggle helps",
            "Set process goals, not just outcome goals",
            "Mental health matters – consider talking to someone",
            "Every doctor has a story – yours will include persistence"
          ]
        };
      } else {
        return {
          title: `${greeting}This Is Your Comeback Story 🎯`,
          message: "Your profile shows areas that need improvement – and that's exactly why you took this year. You now have something first-timers don't: exam experience and self-awareness. Many successful NEET qualifiers are repeaters who used this exact clarity to succeed.",
          type: "insight",
          tips: [
            "Where did you lose marks last year? Target those areas",
            "Don't redo everything – focus on filling specific gaps",
            "Take more mock tests than last year",
            "Have a backup plan – it actually reduces pressure"
          ]
        };
      }
    }
  }
}

export default function DiagnosticElderMessage({
  examType,
  attemptType,
  overallScore,
  studentName,
  pressureScore = 50,
  enduranceScore = 50,
}: DiagnosticElderMessageProps) {
  const message = getElderMessage(examType, attemptType, overallScore, studentName || null, pressureScore, enduranceScore);
  
  const typeStyles = {
    celebration: {
      border: "border-emerald-300",
      bg: "bg-emerald-50",
      iconBg: "bg-emerald-600",
      tipBg: "bg-emerald-100/50",
      tipBorder: "border-emerald-200",
      Icon: Star,
    },
    encouragement: {
      border: examType === "jee" ? "border-blue-300" : "border-rose-300",
      bg: examType === "jee" ? "bg-blue-50" : "bg-rose-50",
      iconBg: examType === "jee" ? "bg-blue-700" : "bg-rose-600",
      tipBg: examType === "jee" ? "bg-blue-100/50" : "bg-rose-100/50",
      tipBorder: examType === "jee" ? "border-blue-200" : "border-rose-200",
      Icon: Heart,
    },
    action: {
      border: examType === "jee" ? "border-blue-300" : "border-rose-300",
      bg: examType === "jee" ? "bg-blue-50" : "bg-rose-50",
      iconBg: examType === "jee" ? "bg-blue-700" : "bg-rose-700",
      tipBg: examType === "jee" ? "bg-blue-100/50" : "bg-rose-100/50",
      tipBorder: examType === "jee" ? "border-blue-200" : "border-rose-200",
      Icon: Target,
    },
    insight: {
      border: "border-amber-300",
      bg: "bg-amber-50",
      iconBg: "bg-amber-600",
      tipBg: "bg-amber-100/50",
      tipBorder: "border-amber-200",
      Icon: Lightbulb,
    },
  };
  
  const styles = typeStyles[message.type];
  const Icon = styles.Icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`relative overflow-hidden rounded-2xl border-2 p-8 mb-8 shadow-lg ${styles.border} ${styles.bg}`}
    >
      <div className="absolute top-0 right-0 w-40 h-40 opacity-5">
        <MessageCircle className="w-full h-full" />
      </div>
      
      <div className="relative">
        <div className="flex items-start gap-4 mb-6">
          <div className={`p-4 rounded-xl text-white shadow-lg flex-shrink-0 ${styles.iconBg}`}>
            <Icon className="h-7 w-7" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">
              {message.title}
            </h2>
            <div className="flex items-center gap-2">
              <Sparkles className={`h-4 w-4 ${examType === "jee" ? "text-blue-600" : "text-rose-600"}`} />
              <span className="text-sm font-medium text-slate-600">AI Mentor Insight</span>
            </div>
          </div>
        </div>

        <p className="text-lg leading-relaxed text-slate-800 mb-6">
          {message.message}
        </p>

        <div className={`p-5 rounded-xl border ${styles.tipBg} ${styles.tipBorder}`}>
          <h4 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            What You Should Do
          </h4>
          <ul className="space-y-3">
            {message.tips.map((tip, index) => (
              <li key={index} className="flex items-start gap-3 text-slate-700">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                <span className="font-medium">{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}
