"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Settings, AlertCircle, RefreshCw, Share2 } from "lucide-react";
import { useAuthStore } from "@/store/authStore";
import { getAnonymousId } from "@/lib/profile/profile-manager";
import { AuthModal } from "@/components/auth/AuthModal";
import { shareContent, generateProfileShareData } from "@/lib/utils/share";

// Components
import TransitionPreloader from "@/components/ui/TransitionPreloader";
import ProfileHeader from "./components/ProfileHeader";
import ContextCard from "./components/ContextCard";
import ExamToggle from "./components/ExamToggle";
import AssessmentList from "./components/AssessmentList";
import QuickActions from "./components/QuickActions";
import StatsFooter from "./components/StatsFooter";
import EditProfileModal from "./components/EditProfileModal";
import ProfileSkeleton from "./components/ProfileSkeleton";

// ============================================================================
// TYPES
// ============================================================================

interface DiagnosticAssessment {
  type: "diagnostic";
  session_id: string;
  exam_type: "jee" | "neet";
  status: "in_progress" | "completed" | "abandoned";
  started_at: string;
  completed_at: string | null;
  current_section?: number;
  current_question_index?: number;
  scores: {
    academic_strength: number;
    cognitive_blueprint: number;
    exam_mindset: number;
    study_habits: number;
    rank_potential: number;
  } | null;
  rank_prediction: {
    estimated_score: number;
    score_range: [number, number];
    predicted_rank_range: string;
    confidence_level: number;
    stability_index: number;
    improvement_potential: number;
  } | null;
}

interface PossibilityAssessment {
  type: "possibility";
  session_id: string;
  exam_type: "jee" | "neet";
  attempt_type: "first_time" | "repeater";
  status: "in_progress" | "completed";
  completed_at: string | null;
  top_categories: Array<{
    id: string;
    name: string;
    fit_score: number;
  }>;
}

type Assessment = DiagnosticAssessment | PossibilityAssessment;

interface ProfileData {
  user: {
    id: string;
    email: string | null;
    created_at: string;
    last_active_at: string;
  };
  profile: {
    full_name: string;
    age: number;
    gender: string;
    city_name: string;
    city_state: string;
  } | null;
  education: {
    institution_type: string;
    institution_name: string;
    degree_type: string | null;
    college_name_raw: string | null;
    college_source: string | null;
    preparation_method: string | null;
  } | null;
  context: {
    academic_level: string;
    exam_type: string | null;
    class: number | null;
    stream: string | null;
    degree_type: string | null;
    year: number | null;
  } | null;
  jee_assessments: Assessment[];
  neet_assessments: Assessment[];
  has_jee: boolean;
  has_neet: boolean;
  stats: {
    total_assessments: number;
    completed_assessments: number;
    in_progress_assessments: number;
    first_assessment_date: string | null;
    last_assessment_date: string | null;
  };
}

// ============================================================================
// COMPONENT
// ============================================================================

export default function ProfileClient() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuthStore();

  // State
  const [profileData, setProfileData] = useState<ProfileData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeExam, setActiveExam] = useState<"jee" | "neet">("jee");
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);

  // Fetch profile data
  const fetchProfileData = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const anonymousId = getAnonymousId();
      
      if (!anonymousId) {
        setError("No user identifier found. Please complete an assessment first.");
        setIsLoading(false);
        return;
      }

      const response = await fetch(`/api/profile/full?anonymous_id=${encodeURIComponent(anonymousId)}`);
      
      if (!response.ok) {
        if (response.status === 404) {
          setError("Profile not found. Please complete your profile first.");
        } else {
          const errorData = await response.json();
          setError(errorData.error || "Failed to load profile");
        }
        setIsLoading(false);
        return;
      }

      const result = await response.json();
      
      if (result.success && result.data) {
        setProfileData(result.data);
        
        // Auto-select exam type based on what assessments exist
        if (result.data.has_jee && !result.data.has_neet) {
          setActiveExam("jee");
        } else if (result.data.has_neet && !result.data.has_jee) {
          setActiveExam("neet");
        } else if (result.data.context?.exam_type) {
          // Use context's exam type if both exist
          setActiveExam(result.data.context.exam_type.toLowerCase() as "jee" | "neet");
        }
        // Default is jee if neither or both exist
      }
    } catch (err) {
      console.error("Error fetching profile:", err);
      setError("Failed to load profile. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Initial load
  useEffect(() => {
    // Wait for auth to initialize before checking
    if (authLoading) return;

    // For now, allow both authenticated and anonymous users
    // The profile data will be fetched based on anonymous_id
    fetchProfileData();
  }, [authLoading, fetchProfileData]);

  // Handle profile update success
  const handleProfileUpdate = useCallback(() => {
    setShowEditModal(false);
    fetchProfileData();
  }, [fetchProfileData]);

  // Get current assessments based on active exam
  const currentAssessments = activeExam === "jee" 
    ? profileData?.jee_assessments || []
    : profileData?.neet_assessments || [];

  // Get current stats for active exam
  const currentStats = {
    total: currentAssessments.length,
    completed: currentAssessments.filter(a => a.status === "completed").length,
    in_progress: currentAssessments.filter(a => a.status === "in_progress").length,
  };

  // Handle share
  const handleShare = async () => {
    const shareData = generateProfileShareData();
    const result = await shareContent(shareData);
    
    if (result.success && result.method === "clipboard") {
      // Show toast or feedback
      alert("Link copied to clipboard!");
    }
  };

  // ============================================================================
  // RENDER
  // ============================================================================

  // Transition preloader - show first before any content
  if (!preloaderDone) {
    return (
      <TransitionPreloader
        onComplete={() => setPreloaderDone(true)}
        text="Loading your dashboard..."
      />
    );
  }

  // Loading state
  if (isLoading || authLoading) {
    return <ProfileSkeleton />;
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8 max-w-md w-full text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-8 h-8 text-red-600" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-2">Unable to Load Profile</h2>
          <p className="text-slate-600 mb-6">{error}</p>
          <div className="flex flex-col gap-3">
            <button
              onClick={fetchProfileData}
              className="flex items-center justify-center gap-2 w-full py-3 px-4 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              Try Again
            </button>
            <button
              onClick={() => router.push("/")}
              className="w-full py-3 px-4 bg-slate-100 text-slate-700 rounded-xl font-semibold hover:bg-slate-200 transition-colors"
            >
              Go Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  // No profile data
  if (!profileData || !profileData.profile) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8 max-w-md w-full text-center">
          <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-8 h-8 text-amber-600" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-2">Complete Your Profile</h2>
          <p className="text-slate-600 mb-6">
            Start a JEE or NEET assessment to create your profile.
          </p>
          <div className="flex flex-col gap-3">
            <button
              onClick={() => router.push("/jee")}
              className="w-full py-3 px-4 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl font-semibold hover:opacity-90 transition-opacity"
            >
              Start JEE Assessment
            </button>
            <button
              onClick={() => router.push("/neet")}
              className="w-full py-3 px-4 bg-gradient-to-r from-rose-500 to-orange-500 text-white rounded-xl font-semibold hover:opacity-90 transition-opacity"
            >
              Start NEET Assessment
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Main profile page
  return (
    <div className={`min-h-screen ${
      activeExam === "jee" 
        ? "bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50" 
        : "bg-gradient-to-br from-rose-50 via-pink-50 to-orange-50"
    }`}>
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200/50 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3">
          <div className="flex items-center justify-between">
            <button 
              onClick={() => router.back()}
              className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Back</span>
            </button>
            
            <h1 className="text-lg font-bold text-slate-900">My Profile</h1>
            
            <div className="flex items-center gap-2">
              <button 
                onClick={handleShare}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                title="Share Profile"
              >
                <Share2 className="w-5 h-5 text-slate-600" />
              </button>
              <button 
                onClick={() => setShowEditModal(true)}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                title="Settings"
              >
                <Settings className="w-5 h-5 text-slate-600" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Exam Toggle (only if both exist) */}
      {profileData.has_jee && profileData.has_neet && (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
          <ExamToggle
            activeExam={activeExam}
            onToggle={setActiveExam}
            hasJee={profileData.has_jee}
            hasNeet={profileData.has_neet}
          />
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeExam}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-6"
          >
            {/* Profile Header */}
            <ProfileHeader
              profile={profileData.profile}
              memberSince={profileData.user.created_at}
              examType={activeExam}
              onEditClick={() => setShowEditModal(true)}
            />

            {/* Context Card */}
            <ContextCard
              education={profileData.education}
              context={profileData.context}
              examType={activeExam}
            />

            {/* Assessment List */}
            <AssessmentList
              assessments={currentAssessments}
              examType={activeExam}
            />

            {/* Quick Actions */}
            <QuickActions
              examType={activeExam}
              hasCompletedDiagnostic={currentAssessments.some(
                a => a.type === "diagnostic" && a.status === "completed"
              )}
              hasCompletedPossibility={currentAssessments.some(
                a => a.type === "possibility" && a.status === "completed"
              )}
            />

            {/* Stats Footer */}
            <StatsFooter
              stats={currentStats}
              examType={activeExam}
            />
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Auth Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onSuccess={() => {
          setShowAuthModal(false);
          fetchProfileData();
        }}
      />

      {/* Edit Profile Modal */}
      <EditProfileModal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        profile={profileData.profile}
        education={profileData.education}
        onSave={handleProfileUpdate}
      />
    </div>
  );
}
