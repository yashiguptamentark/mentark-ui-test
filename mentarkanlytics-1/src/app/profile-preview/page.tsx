"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import TransitionPreloader from "@/components/ui/TransitionPreloader";
import {
  User,
  MapPin,
  GraduationCap,
  Calendar,
  ArrowLeft,
  Settings,
  ChevronRight,
  TrendingUp,
  Target,
  Brain,
  Compass,
  FileText,
  RefreshCw,
  Sparkles,
  Award,
  BookOpen,
  Briefcase,
  BarChart3,
  Zap,
  Clock,
  CheckCircle2,
  AlertCircle,
  Download,
  Share2,
  Edit3,
} from "lucide-react";

// ============================================================================
// MOCK DATA - Real looking data
// ============================================================================

const GRADUATE_USER = {
  profile: {
    full_name: "Priya Sharma",
    age: 20,
    gender: "Female",
    avatar_initials: "PS",
    city: "Mumbai",
    state: "Maharashtra",
    member_since: "January 2026",
  },
  education: {
    institution_type: "College",
    institution_name: "Narsee Monjee Institute of Management Studies",
    degree_type: "Commerce",
    stream: "BBA",
    year: 2,
    college_name: "NMIMS Mumbai",
  },
  assessments: [
    {
      id: "1",
      type: "graduate_analytics",
      title: "BBA Year 2 Analytics",
      icon: "📊",
      gradient: "from-blue-500 to-indigo-600",
      completed_at: "January 20, 2026",
      status: "completed",
      indices: [
        { name: "Execution Consistency", value: 0.72, color: "emerald" },
        { name: "Directional Clarity", value: 0.65, color: "blue" },
        { name: "Risk Appetite", value: 0.58, color: "amber" },
        { name: "Opportunity Awareness", value: 0.71, color: "purple" },
      ],
      primary_insight: "Strong operational focus with emerging entrepreneurial signals. Your positioning shows readiness for leadership exposure.",
      view_url: "/graduate-analytics/results/bba",
    },
    {
      id: "2",
      type: "career_simulation",
      title: "Marketing & Brand Management Path",
      icon: "🚀",
      gradient: "from-purple-500 to-pink-600",
      completed_at: "January 22, 2026",
      status: "completed",
      path_score: 85,
      slides_viewed: 5,
      total_slides: 5,
      view_url: "/graduate-analytics/bba-y2/path-stimulation",
    },
    {
      id: "3",
      type: "career_simulation",
      title: "Finance & Investment Banking Path",
      icon: "💼",
      gradient: "from-emerald-500 to-teal-600",
      completed_at: "January 23, 2026",
      status: "completed",
      path_score: 72,
      slides_viewed: 5,
      total_slides: 5,
      view_url: "/graduate-analytics/bba-y2/path-stimulation",
    },
  ],
  cognitive_summary: {
    strengths: [
      { name: "Analytical Thinking", score: 0.78 },
      { name: "Problem Solving", score: 0.72 },
      { name: "Pattern Recognition", score: 0.70 },
    ],
    development: [
      { name: "Decision Confidence", score: 0.45 },
      { name: "Risk Tolerance", score: 0.48 },
    ],
  },
};

const JEE_NEET_USER = {
  profile: {
    full_name: "Arjun Patel",
    age: 18,
    gender: "Male",
    avatar_initials: "AP",
    city: "Kota",
    state: "Rajasthan",
    member_since: "December 2025",
  },
  education: {
    institution_type: "JuniorCollege",
    institution_name: "Allen Career Institute",
    exam_type: "JEE",
    class: 12,
    preparation_method: "Coaching (Physical)",
  },
  assessments: [
    {
      id: "1",
      type: "diagnostic",
      title: "JEE Diagnostic Assessment",
      icon: "🔬",
      gradient: "from-blue-500 to-cyan-500",
      completed_at: "January 15, 2026",
      status: "completed",
      scores: {
        academic_strength: 72,
        cognitive_blueprint: 68,
        exam_mindset: 75,
        study_habits: 64,
        rank_potential: 71,
      },
      rank_prediction: {
        range: "15,000 - 25,000",
        confidence: 78,
        stability: "Medium",
      },
      view_url: "/jee/diagnostic/results",
    },
    {
      id: "2",
      type: "possibility",
      title: "Career Alternatives Explorer",
      icon: "🧭",
      gradient: "from-rose-500 to-orange-500",
      completed_at: "January 18, 2026",
      status: "completed",
      top_categories: [
        { name: "Data Science & Analytics", fit: 87 },
        { name: "Research & Academia", fit: 82 },
        { name: "Product Management", fit: 76 },
      ],
      view_url: "/jee/possibility/results",
    },
    {
      id: "3",
      type: "diagnostic",
      title: "JEE Diagnostic (Retake)",
      icon: "📈",
      gradient: "from-green-500 to-emerald-500",
      completed_at: null,
      status: "in_progress",
      progress: 65,
      view_url: "/jee/diagnostic",
    },
  ],
};

// ============================================================================
// COMPONENTS
// ============================================================================

function ProfileHeader({ 
  user, 
  userType,
  onEdit 
}: { 
  user: typeof GRADUATE_USER.profile | typeof JEE_NEET_USER.profile;
  userType: "graduate" | "jee_neet";
  onEdit: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden"
    >
      {/* Banner */}
      <div className={`h-24 bg-gradient-to-r ${
        userType === "graduate" 
          ? "from-blue-500 via-indigo-500 to-purple-600" 
          : "from-rose-500 via-pink-500 to-orange-500"
      }`} />
      
      {/* Profile Info */}
      <div className="px-6 pb-6">
        <div className="flex flex-col sm:flex-row sm:items-end gap-4 -mt-12">
          {/* Avatar */}
          <div className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${
            userType === "graduate" 
              ? "from-blue-500 to-indigo-600" 
              : "from-rose-500 to-orange-500"
          } flex items-center justify-center text-white text-3xl font-bold shadow-xl border-4 border-white`}>
            {user.avatar_initials}
          </div>
          
          {/* Name & Info */}
          <div className="flex-1 pt-2 sm:pt-0">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-2xl font-bold text-slate-900">{user.full_name}</h1>
                <div className="flex flex-wrap items-center gap-3 mt-1 text-sm text-slate-600">
                  <span className="flex items-center gap-1">
                    <User className="w-4 h-4" />
                    {user.age} years
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {user.city}, {user.state}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    Member since {user.member_since}
                  </span>
                </div>
              </div>
              
              <button
                onClick={onEdit}
                className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium text-sm transition-colors"
              >
                <Edit3 className="w-4 h-4" />
                Edit Profile
              </button>
            </div>
          </div>
        </div>
        
        {/* Mobile Edit Button */}
        <button
          onClick={onEdit}
          className="sm:hidden w-full mt-4 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium text-sm transition-colors"
        >
          <Edit3 className="w-4 h-4" />
          Edit Profile
        </button>
      </div>
    </motion.div>
  );
}

function ContextCard({ 
  education, 
  userType 
}: { 
  education: typeof GRADUATE_USER.education | typeof JEE_NEET_USER.education;
  userType: "graduate" | "jee_neet";
}) {
  const isGraduate = userType === "graduate";
  const gradEdu = education as typeof GRADUATE_USER.education;
  const jeeEdu = education as typeof JEE_NEET_USER.education;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${
          isGraduate ? "from-blue-500 to-indigo-600" : "from-rose-500 to-orange-500"
        } flex items-center justify-center`}>
          {isGraduate ? (
            <GraduationCap className="w-5 h-5 text-white" />
          ) : (
            <Target className="w-5 h-5 text-white" />
          )}
        </div>
        <h2 className="text-lg font-bold text-slate-900">
          {isGraduate ? "Academic Context" : "Preparation Context"}
        </h2>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        {isGraduate ? (
          <>
            <div className="p-3 bg-slate-50 rounded-xl">
              <p className="text-xs font-medium text-slate-500 mb-1">Degree</p>
              <p className="text-sm font-semibold text-slate-900">{gradEdu.degree_type}</p>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl">
              <p className="text-xs font-medium text-slate-500 mb-1">Stream</p>
              <p className="text-sm font-semibold text-slate-900">{gradEdu.stream}</p>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl">
              <p className="text-xs font-medium text-slate-500 mb-1">Year</p>
              <p className="text-sm font-semibold text-slate-900">Year {gradEdu.year}</p>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl">
              <p className="text-xs font-medium text-slate-500 mb-1">College</p>
              <p className="text-sm font-semibold text-slate-900 truncate">{gradEdu.college_name}</p>
            </div>
          </>
        ) : (
          <>
            <div className="p-3 bg-slate-50 rounded-xl">
              <p className="text-xs font-medium text-slate-500 mb-1">Exam</p>
              <div className="flex items-center gap-2">
                <span className={`px-2 py-0.5 text-xs font-bold rounded-full ${
                  jeeEdu.exam_type === "JEE" 
                    ? "bg-blue-100 text-blue-700" 
                    : "bg-rose-100 text-rose-700"
                }`}>
                  {jeeEdu.exam_type}
                </span>
              </div>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl">
              <p className="text-xs font-medium text-slate-500 mb-1">Class</p>
              <p className="text-sm font-semibold text-slate-900">Class {jeeEdu.class}</p>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl col-span-2">
              <p className="text-xs font-medium text-slate-500 mb-1">Preparation Method</p>
              <p className="text-sm font-semibold text-slate-900">{jeeEdu.preparation_method}</p>
            </div>
          </>
        )}
      </div>
      
      <div className="mt-4 p-3 bg-gradient-to-r from-slate-50 to-slate-100 rounded-xl border border-slate-200">
        <div className="flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-slate-500" />
          <p className="text-sm text-slate-600">
            <span className="font-medium">{education.institution_name}</span>
          </p>
        </div>
      </div>
    </motion.div>
  );
}

function AssessmentCard({ 
  assessment, 
  userType,
  index 
}: { 
  assessment: any;
  userType: "graduate" | "jee_neet";
  index: number;
}) {
  const isCompleted = assessment.status === "completed";
  const isInProgress = assessment.status === "in_progress";
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 + index * 0.05 }}
      className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden hover:shadow-xl transition-shadow"
    >
      {/* Header */}
      <div className={`bg-gradient-to-r ${assessment.gradient} p-4`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{assessment.icon}</span>
            <div>
              <h3 className="text-lg font-bold text-white">{assessment.title}</h3>
              <p className="text-sm text-white/80">
                {isCompleted ? `Completed: ${assessment.completed_at}` : "In Progress"}
              </p>
            </div>
          </div>
          {isCompleted ? (
            <CheckCircle2 className="w-6 h-6 text-white/90" />
          ) : (
            <Clock className="w-6 h-6 text-white/90" />
          )}
        </div>
      </div>
      
      {/* Content */}
      <div className="p-4">
        {/* Diagnostic Assessment Content */}
        {assessment.type === "diagnostic" && assessment.scores && (
          <div className="space-y-4">
            <div className="grid grid-cols-5 gap-2">
              {Object.entries(assessment.scores).map(([key, value]) => (
                <div key={key} className="text-center p-2 bg-slate-50 rounded-lg">
                  <p className="text-lg font-bold text-slate-900">{value as number}%</p>
                  <p className="text-[10px] text-slate-500 leading-tight">
                    {key.split("_").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")}
                  </p>
                </div>
              ))}
            </div>
            
            {assessment.rank_prediction && (
              <div className="p-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-blue-600">Predicted Rank Range</p>
                    <p className="text-xl font-bold text-blue-900">{assessment.rank_prediction.range}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-500">Confidence</p>
                    <p className="text-lg font-semibold text-slate-700">{assessment.rank_prediction.confidence}%</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
        
        {/* Possibility Layer Content */}
        {assessment.type === "possibility" && assessment.top_categories && (
          <div className="space-y-2">
            <p className="text-sm font-medium text-slate-700 mb-3">Top Career Matches:</p>
            {assessment.top_categories.map((cat: any, idx: number) => (
              <div key={idx} className="flex items-center justify-between p-2 bg-slate-50 rounded-lg">
                <span className="text-sm text-slate-700">{cat.name}</span>
                <span className={`px-2 py-0.5 text-xs font-bold rounded-full ${
                  cat.fit >= 80 ? "bg-emerald-100 text-emerald-700" :
                  cat.fit >= 70 ? "bg-blue-100 text-blue-700" :
                  "bg-amber-100 text-amber-700"
                }`}>
                  {cat.fit}% fit
                </span>
              </div>
            ))}
          </div>
        )}
        
        {/* Graduate Analytics Content */}
        {assessment.type === "graduate_analytics" && assessment.indices && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-2">
              {assessment.indices.map((idx: any) => {
                const colorMap: Record<string, { text: string; bg: string }> = {
                  emerald: { text: "text-emerald-600", bg: "bg-emerald-500" },
                  blue: { text: "text-blue-600", bg: "bg-blue-500" },
                  amber: { text: "text-amber-600", bg: "bg-amber-500" },
                  purple: { text: "text-purple-600", bg: "bg-purple-500" },
                };
                const colors = colorMap[idx.color] || colorMap.blue;
                
                return (
                  <div key={idx.name} className="p-3 bg-slate-50 rounded-xl">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-medium text-slate-600">{idx.name}</span>
                      <span className={`text-sm font-bold ${colors.text}`}>
                        {(idx.value * 100).toFixed(0)}%
                      </span>
                    </div>
                    <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${colors.bg} rounded-full`}
                        style={{ width: `${idx.value * 100}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
            
            {assessment.primary_insight && (
              <div className="p-3 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border border-indigo-100">
                <p className="text-xs font-medium text-indigo-600 mb-1">💡 Primary Insight</p>
                <p className="text-sm text-slate-700">{assessment.primary_insight}</p>
              </div>
            )}
          </div>
        )}
        
        {/* Career Simulation Content */}
        {assessment.type === "career_simulation" && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-500">Path Match Score</p>
                <p className="text-2xl font-bold text-slate-900">{assessment.path_score}%</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-500">Slides Viewed</p>
                <p className="text-lg font-semibold text-slate-700">
                  {assessment.slides_viewed}/{assessment.total_slides} ✓
                </p>
              </div>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <div 
                className={`h-full bg-gradient-to-r ${assessment.gradient} rounded-full`}
                style={{ width: `${assessment.path_score}%` }}
              />
            </div>
          </div>
        )}
        
        {/* In Progress Content */}
        {isInProgress && (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600">Progress</span>
              <span className="font-semibold text-slate-900">{assessment.progress}%</span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-amber-400 to-orange-500 rounded-full"
                style={{ width: `${assessment.progress}%` }}
              />
            </div>
            <p className="text-xs text-amber-600 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              Continue where you left off
            </p>
          </div>
        )}
      </div>
      
      {/* Actions */}
      <div className="px-4 pb-4 flex gap-2">
        <button className={`flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r ${assessment.gradient} text-white font-medium text-sm flex items-center justify-center gap-2 hover:opacity-90 transition-opacity`}>
          {isInProgress ? "Continue" : "View Details"}
          <ChevronRight className="w-4 h-4" />
        </button>
        {isCompleted && (
          <button className="py-2.5 px-4 rounded-xl bg-slate-100 text-slate-700 font-medium text-sm hover:bg-slate-200 transition-colors">
            <RefreshCw className="w-4 h-4" />
          </button>
        )}
      </div>
    </motion.div>
  );
}

function CognitiveSummary({ cognitive }: { cognitive: typeof GRADUATE_USER.cognitive_summary }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center">
          <Brain className="w-5 h-5 text-white" />
        </div>
        <h2 className="text-lg font-bold text-slate-900">Cognitive Profile Summary</h2>
      </div>
      
      <div className="grid md:grid-cols-2 gap-6">
        {/* Strengths */}
        <div>
          <h3 className="text-sm font-semibold text-emerald-600 mb-3 flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            Strengths
          </h3>
          <div className="space-y-3">
            {cognitive.strengths.map((item) => (
              <div key={item.name}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-700">{item.name}</span>
                  <span className="font-semibold text-emerald-600">{(item.score * 100).toFixed(0)}%</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full"
                    style={{ width: `${item.score * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Areas to Develop */}
        <div>
          <h3 className="text-sm font-semibold text-amber-600 mb-3 flex items-center gap-2">
            <TrendingUp className="w-4 h-4" />
            Areas to Develop
          </h3>
          <div className="space-y-3">
            {cognitive.development.map((item) => (
              <div key={item.name}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-700">{item.name}</span>
                  <span className="font-semibold text-amber-600">{(item.score * 100).toFixed(0)}%</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-amber-400 to-amber-600 rounded-full"
                    style={{ width: `${item.score * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function QuickActions({ userType }: { userType: "graduate" | "jee_neet" }) {
  const isGraduate = userType === "graduate";
  
  const actions = isGraduate ? [
    { icon: <BarChart3 className="w-5 h-5" />, label: "View Analytics", gradient: "from-blue-500 to-indigo-600" },
    { icon: <Compass className="w-5 h-5" />, label: "Explore Paths", gradient: "from-purple-500 to-pink-600" },
    { icon: <Download className="w-5 h-5" />, label: "Export PDF", gradient: "from-emerald-500 to-teal-600" },
    { icon: <RefreshCw className="w-5 h-5" />, label: "Retake Assessment", gradient: "from-amber-500 to-orange-600" },
  ] : [
    { icon: <TrendingUp className="w-5 h-5" />, label: "New Diagnostic", gradient: "from-blue-500 to-cyan-500" },
    { icon: <Compass className="w-5 h-5" />, label: "Explore Alternatives", gradient: "from-rose-500 to-orange-500" },
    { icon: <FileText className="w-5 h-5" />, label: "Study Roadmap", gradient: "from-emerald-500 to-teal-600" },
    { icon: <Share2 className="w-5 h-5" />, label: "Share Results", gradient: "from-purple-500 to-pink-600" },
  ];
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.35 }}
      className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
          <Zap className="w-5 h-5 text-white" />
        </div>
        <h2 className="text-lg font-bold text-slate-900">Quick Actions</h2>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {actions.map((action, idx) => (
          <button
            key={idx}
            className={`p-4 rounded-xl bg-gradient-to-br ${action.gradient} text-white hover:opacity-90 transition-opacity group`}
          >
            <div className="flex flex-col items-center gap-2">
              <div className="p-2 bg-white/20 rounded-lg group-hover:scale-110 transition-transform">
                {action.icon}
              </div>
              <span className="text-xs font-medium text-center">{action.label}</span>
            </div>
          </button>
        ))}
      </div>
    </motion.div>
  );
}

// ============================================================================
// MAIN PAGE
// ============================================================================

export default function ProfilePreviewPage() {
  const [userType, setUserType] = useState<"graduate" | "jee_neet">("graduate");
  const [isLoading, setIsLoading] = useState(true);
  
  const currentUser = userType === "graduate" ? GRADUATE_USER : JEE_NEET_USER;
  
  return (
    <>
      <TransitionPreloader
        onComplete={() => setIsLoading(false)}
        text="Loading preview..."
      />

      {!isLoading && (
    <div className={`min-h-screen ${
      userType === "graduate" 
        ? "bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50" 
        : "bg-gradient-to-br from-rose-50 via-pink-50 to-orange-50"
    }`}>
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200/50 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3">
          <div className="flex items-center justify-between">
            <button className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors">
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Back</span>
            </button>
            
            <h1 className="text-lg font-bold text-slate-900">My Profile</h1>
            
            <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
              <Settings className="w-5 h-5 text-slate-600" />
            </button>
          </div>
        </div>
      </nav>
      
      {/* User Type Toggle (Preview Only) */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
        <div className="bg-white rounded-xl p-2 inline-flex gap-2 shadow-lg border border-slate-200">
          <button
            onClick={() => setUserType("graduate")}
            className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
              userType === "graduate"
                ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-md"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            🎓 Graduate View
          </button>
          <button
            onClick={() => setUserType("jee_neet")}
            className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
              userType === "jee_neet"
                ? "bg-gradient-to-r from-rose-500 to-orange-500 text-white shadow-md"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            🎯 JEE/NEET View
          </button>
        </div>
        <p className="text-xs text-slate-500 mt-2">
          ↑ Preview toggle only - in production, this is auto-detected from user data
        </p>
      </div>
      
      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={userType}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-6"
          >
            {/* Profile Header */}
            <ProfileHeader 
              user={currentUser.profile} 
              userType={userType}
              onEdit={() => alert("Edit profile modal would open")}
            />
            
            {/* Context Card */}
            <ContextCard 
              education={currentUser.education as any} 
              userType={userType}
            />
            
            {/* Assessments */}
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                Assessment History
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {currentUser.assessments.map((assessment, idx) => (
                  <AssessmentCard 
                    key={assessment.id} 
                    assessment={assessment}
                    userType={userType}
                    index={idx}
                  />
                ))}
              </div>
            </div>
            
            {/* Cognitive Summary (Graduate Only) */}
            {userType === "graduate" && (
              <CognitiveSummary cognitive={GRADUATE_USER.cognitive_summary} />
            )}
            
            {/* Quick Actions */}
            <QuickActions userType={userType} />
            
            {/* Stats Footer */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6"
            >
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div>
                  <p className="text-3xl font-bold text-slate-900">
                    {currentUser.assessments.filter(a => a.status === "completed").length}
                  </p>
                  <p className="text-sm text-slate-600">Assessments Completed</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-slate-900">
                    {userType === "graduate" ? "2" : "3"}
                  </p>
                  <p className="text-sm text-slate-600">Career Paths Explored</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-slate-900">
                    {userType === "graduate" ? "85%" : "72%"}
                  </p>
                  <p className="text-sm text-slate-600">Best Path Match</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-slate-900">
                    <Award className="w-8 h-8 mx-auto text-amber-500" />
                  </p>
                  <p className="text-sm text-slate-600">Explorer Badge</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
    )}
    </>
  );
}
