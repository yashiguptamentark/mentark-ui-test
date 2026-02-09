"use client";

import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { graduateEvents } from "@/lib/posthog/analytics";
import { ArrowLeft, Lock } from "lucide-react";
import clsx from "clsx";
import { GraduateContext } from "@/lib/types/graduate";
import { getDegreeConfig, getStreamLabel } from "@/lib/data/graduate-data";
import UserProfileModal, { type UserProfileData } from "@/components/profile/UserProfileModal";
import { getAnonymousId, createProfile, createContext } from "@/lib/profile/profile-manager";
import { inferContextFromGraduateAnalytics } from "@/lib/profile/context-inference";

// Context Collection Screens
import TransitionPreloader from "@/components/ui/TransitionPreloader";

import UGLevelScreen from "@/components/graduate/UGLevelScreen";
import DegreeTypeScreen from "@/components/graduate/DegreeTypeScreen";
import StreamScreen from "@/components/graduate/StreamScreen";
import YearScreen from "@/components/graduate/YearScreen";
import BAGeneralYearScreen from "@/components/graduate/BAGeneralYearScreen";

type Screen = 'level' | 'degree' | 'stream' | 'year' | 'ba-general-year' | 'context-locked';

export default function GraduateAnalyticsPage() {
  const router = useRouter();
  const pathname = usePathname();
  const [currentScreen, setCurrentScreen] = useState<Screen>('level');
  const [isLoading, setIsLoading] = useState(true);
  const [showProfileModal, setShowProfileModal] = useState(false);

  const [context, setContext] = useState<GraduateContext>({
    level: 'undergraduate',
    degree_type: null,
    stream: null,
    specialization: null,
    year: null,
  });

  // All flows now have 4 steps: level → degree → stream → year
  const totalSteps = 4;
  const currentStep =
    currentScreen === 'level' ? 1 :
      currentScreen === 'degree' ? 2 :
        currentScreen === 'stream' ? 3 :
          currentScreen === 'year' ? 4 :
            currentScreen === 'ba-general-year' ? 4 : 4;

  const progress = (currentStep / totalSteps) * 100;

  const handleLevelSelect = () => {
    setContext(prev => ({ ...prev, level: 'undergraduate' }));
    setCurrentScreen('degree');
  };

  const handleDegreeSelect = (degreeType: GraduateContext['degree_type']) => {
    setContext(prev => ({ ...prev, degree_type: degreeType, stream: null }));
    setCurrentScreen('stream');
  };

  const handleStreamSelect = (stream: GraduateContext['stream']) => {
    setContext(prev => ({ ...prev, stream }));
    // BA General has a special year screen, others go directly to year selection
    if (stream === 'ba_general') {
      setCurrentScreen('ba-general-year');
    } else {
      setCurrentScreen('year');
    }
  };

  const handleYearSelect = (year: GraduateContext['year']) => {
    setContext(prev => ({ ...prev, year }));
    setCurrentScreen('context-locked');
  };

  const resolveCourseSlug = (degree: string | null, stream: string | null): string | null => {
    if (degree === 'commerce') {
      if (stream === 'bcom') return 'bcom';
      if (stream === 'bba') return 'bba';
    }
    if (degree === 'arts') {
      if (stream === 'psychology') return 'ba-psychology';
      if (stream === 'sociology') return 'ba-sociology';
      if (stream === 'political_science') return 'ba-political-science';
      if (stream === 'mass_communication') return 'ba-mass-communication';
      if (stream === 'ba_general') return 'ba-general';
    }
    if (degree === 'science') {
      if (stream === 'mathematics') return 'bsc-mathematics';
      if (stream === 'biology') return 'bsc-biology';
      if (stream === 'computer_science') return 'bsc-computer-science';
    }
    if (degree === 'bpharm') {
      return 'bpharm';
    }
    return null;
  };

  const navigateToQuestions = () => {
    // Store context in sessionStorage
    sessionStorage.setItem('graduate-context', JSON.stringify(context));

    // Track graduate analytics started
    if (context.degree_type && context.year) {
      graduateEvents.started(context.degree_type, context.year);
    }

    const slug = resolveCourseSlug(context.degree_type, context.stream);
    if (slug) {
      router.push(`/courses/${slug}?target=/graduate-analytics/info`);
      return;
    }

    // Navigate to info screen
    router.push('/graduate-analytics/info');
  };

  const handleProfileSubmit = async (data: UserProfileData) => {
    try {
      const anonymousId = getAnonymousId();

      // Create profile - degree_type comes from context, not form
      const result = await createProfile({
        anonymous_id: anonymousId,
        full_name: data.full_name,
        age: data.age,
        gender: data.gender,
        city: data.city,
        institution: data.institution,
        degree_type: context.degree_type || undefined, // From context, not form
        college_name: data.college_name,
        college_source: data.college_source,
      });

      // Infer and create context from graduate context
      const inferredContext = inferContextFromGraduateAnalytics(context, pathname);
      if (inferredContext && result.userId) {
        await createContext({
          user_id: result.userId,
          context: inferredContext,
        });
      }

      setShowProfileModal(false);
      // Navigate to questions after profile is created
      navigateToQuestions();
    } catch (error) {
      console.error("Error creating profile:", error);
      throw error;
    }
  };

  const handleBack = () => {
    if (currentScreen === 'degree') setCurrentScreen('level');
    else if (currentScreen === 'stream') setCurrentScreen('degree');
    else if (currentScreen === 'year') setCurrentScreen('stream');
    else if (currentScreen === 'ba-general-year') setCurrentScreen('stream');
  };

  const handleStartQuestions = async () => {
    // Always show profile modal when "Start Questions" is clicked
    setShowProfileModal(true);
  };

  const canGoBack = currentScreen !== 'level';
  const degreeConfig = getDegreeConfig(context.degree_type);

  // Find where the JSX 'return (' starts.
  // Instead of replacing the whole file which is HUGE, I'll return the new structure.
  // But wait, replace_file_content works on contiguous blocks. I need to be careful.
  // The 'return' statement is at line 136.

  return (
    <>
      <TransitionPreloader
        onComplete={() => setIsLoading(false)}
        text="Mapping career trajectories..."
      />

      {!isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="min-h-screen bg-[var(--color-background)]"
        >
          {/* Header */}
          <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-[var(--color-border)] shadow-sm">
            <div className="mx-auto max-w-4xl px-3 md:px-4 py-2 md:py-3">
              <div className="flex items-center justify-between">
                <button
                  onClick={() => router.push('/')}
                  className="flex items-center gap-1.5 md:gap-2 text-slate-600 hover:text-slate-900 transition font-medium text-sm md:text-base"
                >
                  <ArrowLeft className="h-3.5 w-3.5 md:h-4 md:w-4" />
                  <span className="hidden sm:inline">Back to Home</span>
                </button>
                <div className="text-center flex-1">
                  <h1 className="text-base md:text-lg font-bold bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-sky)] bg-clip-text text-transparent">
                    Graduate Analytics
                  </h1>
                  <p className="text-xs md:text-sm text-slate-600 mt-0.5">
                    Step {currentStep} of {totalSteps}
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-xs md:text-sm font-semibold text-slate-700">{Math.round(progress)}%</div>
                  <div className="w-20 md:w-24 h-2 md:h-2.5 bg-slate-200 rounded-full overflow-hidden shadow-inner">
                    <motion.div
                      className={clsx(
                        "h-full rounded-full transition-all shadow-sm",
                        degreeConfig ? `bg-gradient-to-r ${degreeConfig.gradient}` : "bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-sky)]"
                      )}
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.3, ease: "easeOut" as any }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>


          {/* Screen Content */}
          <div className="mx-auto max-w-4xl px-3 md:px-4 py-4 md:py-8">
            <AnimatePresence mode="wait">
              {currentScreen === 'level' && (
                <motion.div
                  key="level"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <UGLevelScreen onSelect={handleLevelSelect} />
                </motion.div>
              )}

              {currentScreen === 'degree' && (
                <motion.div
                  key="degree"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <DegreeTypeScreen
                    selected={context.degree_type}
                    onSelect={handleDegreeSelect}
                    onBack={canGoBack ? handleBack : undefined}
                  />
                </motion.div>
              )}

              {currentScreen === 'stream' && (
                <motion.div
                  key="stream"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <StreamScreen
                    degreeType={context.degree_type}
                    selected={context.stream}
                    onSelect={handleStreamSelect}
                    onBack={handleBack}
                  />
                </motion.div>
              )}

              {currentScreen === 'year' && (
                <motion.div
                  key="year"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <YearScreen
                    degreeType={context.degree_type}
                    selected={context.year}
                    onSelect={handleYearSelect}
                    onBack={handleBack}
                  />
                </motion.div>
              )}

              {currentScreen === 'ba-general-year' && (
                <motion.div
                  key="ba-general-year"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <BAGeneralYearScreen onBack={handleBack} />
                </motion.div>
              )}

              {currentScreen === 'context-locked' && (
                <motion.div
                  key="context-locked"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="max-w-2xl mx-auto"
                >
                  <div className="bg-white rounded-3xl p-8 shadow-lg border border-[var(--color-border)]">
                    <div className="text-center space-y-6">
                      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-100">
                        <Lock className="h-8 w-8 text-emerald-600" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold text-slate-900 mb-2">Context Locked</h2>
                        <p className="text-slate-600">Your selections have been saved</p>
                      </div>
                      <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                        <p className="text-sm font-medium text-slate-700 mb-1">Your Profile</p>
                        <p className="text-lg font-semibold text-slate-900">
                          {degreeConfig?.label}
                          {context.stream && ` • ${getStreamLabel(context.stream)}`}
                          {context.year && ` • Year ${context.year}`}
                        </p>
                      </div>

                      <button
                        onClick={handleStartQuestions}
                        className={clsx(
                          "w-full py-4 px-6 rounded-xl font-semibold text-white shadow-lg hover:shadow-xl transition-all",
                          "bg-gradient-to-r",
                          degreeConfig?.gradient || "from-blue-500 to-cyan-400",
                          "hover:scale-[1.02] active:scale-[0.98]"
                        )}
                      >
                        Start Questions →
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}

      {/* Profile Modal - shown when user clicks "Start Questions" if profile doesn't exist */}
      <UserProfileModal
        isOpen={showProfileModal}
        onClose={() => {
          setShowProfileModal(false);
        }}
        onSubmit={handleProfileSubmit}
        academicLevel="Graduate"
      />
    </>
  );
}

