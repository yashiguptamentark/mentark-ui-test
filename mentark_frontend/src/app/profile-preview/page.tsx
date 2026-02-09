"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
    User,
    Settings,
    Zap,
    Target,
    TrendingUp,
    Clock,
    Award,
    Lock,
    ChevronRight,
    Eye,
    GraduationCap
} from "lucide-react";

// Components
import TransitionPreloader from "@/components/ui/TransitionPreloader";

export default function ProfilePreviewPage() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(true);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <>
            <TransitionPreloader
                onComplete={() => setIsLoading(false)}
                text="Loading preview..."
            />

            {!isLoading && (
                <div className="min-h-screen bg-slate-50 relative overflow-hidden">
                    {/* Preview Banner */}
                    <div className="bg-indigo-600 text-white text-center py-2 text-sm font-medium sticky top-0 z-50 shadow-md flex items-center justify-center gap-2">
                        <Eye className="w-4 h-4" />
                        You are viewing a preview of the Student Dashboard. <button onClick={() => router.push('/')} className="underline underline-offset-2 hover:text-indigo-100">Sign in to access your real data.</button>
                    </div>

                    {/* Creative Background Elements */}
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-indigo-100/60 rounded-full blur-3xl mix-blend-multiply opacity-60" />
                        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-rose-100/60 rounded-full blur-3xl mix-blend-multiply opacity-60" />
                    </div>

                    <div className="max-w-7xl mx-auto px-6 py-12 relative z-10 blur-[0.5px] select-none pointer-events-none opacity-90">
                        {/* Note: pointer-events-none makes this click-through, simulating a 'locked' view */}
                        <motion.div
                            initial="hidden"
                            animate="visible"
                            variants={containerVariants}
                            className="space-y-8"
                        >
                            {/* Header Section */}
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                                <motion.div variants={itemVariants} className="flex items-center gap-4">
                                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
                                        <User className="w-8 h-8" />
                                    </div>
                                    <div>
                                        <h1 className="text-3xl font-bold text-slate-900">
                                            Welcome back, Student
                                        </h1>
                                        <p className="text-slate-500 text-lg">Your academic journey continues.</p>
                                    </div>
                                </motion.div>

                                <motion.div variants={itemVariants} className="flex gap-3 opacity-50">
                                    <div className="p-3 rounded-xl bg-white border border-slate-200 text-slate-400">
                                        <Settings className="w-5 h-5" />
                                    </div>
                                </motion.div>
                            </div>

                            {/* Stats Grid */}
                            <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {[
                                    { label: "Tests Taken", value: "12", icon: <Zap className="w-5 h-5 text-amber-500" />, bg: "bg-amber-50" },
                                    { label: "Avg. Score", value: "88%", icon: <TrendingUp className="w-5 h-5 text-emerald-500" />, bg: "bg-emerald-50" },
                                    { label: "Time Spent", value: "24h", icon: <Clock className="w-5 h-5 text-blue-500" />, bg: "bg-blue-50" },
                                ].map((stat, idx) => (
                                    <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                                        <div className="flex items-center justify-between mb-4">
                                            <div className={`p-3 rounded-xl ${stat.bg}`}>
                                                {stat.icon}
                                            </div>
                                            <span className="text-sm font-medium text-slate-400">This Month</span>
                                        </div>
                                        <div className="text-3xl font-bold text-slate-900 mb-1">{stat.value}</div>
                                        <div className="text-sm text-slate-500">{stat.label}</div>
                                    </div>
                                ))}
                            </motion.div>

                            <div className="grid lg:grid-cols-3 gap-8">
                                {/* Main Content Area */}
                                <div className="lg:col-span-2 space-y-8">

                                    {/* Quick Actions */}
                                    <motion.div variants={itemVariants}>
                                        <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                                            <Zap className="w-5 h-5 text-indigo-500" />
                                            Continue Learning
                                        </h2>
                                        <div className="grid sm:grid-cols-2 gap-4">
                                            <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">
                                                <div className="relative z-10">
                                                    <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center mb-4">
                                                        <Zap className="w-6 h-6" />
                                                    </div>
                                                    <h3 className="text-lg font-bold text-slate-900 mb-1">JEE Preparation</h3>
                                                    <p className="text-sm text-slate-500 mb-4">Continue your engineering entrance prep.</p>
                                                    <div className="flex items-center text-indigo-600 text-sm font-semibold">
                                                        Resume <ChevronRight className="w-4 h-4 ml-1" />
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">
                                                <div className="relative z-10">
                                                    <div className="w-12 h-12 bg-rose-100 text-rose-600 rounded-xl flex items-center justify-center mb-4">
                                                        <Target className="w-6 h-6" />
                                                    </div>
                                                    <h3 className="text-lg font-bold text-slate-900 mb-1">NEET Preparation</h3>
                                                    <p className="text-sm text-slate-500 mb-4">Master your medical entrance concepts.</p>
                                                    <div className="flex items-center text-rose-600 text-sm font-semibold">
                                                        Resume <ChevronRight className="w-4 h-4 ml-1" />
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden sm:col-span-2">
                                                <div className="relative z-10">
                                                    <div className="w-12 h-12 bg-violet-100 text-violet-600 rounded-xl flex items-center justify-center mb-4">
                                                        <GraduationCap className="w-6 h-6" />
                                                    </div>
                                                    <h3 className="text-lg font-bold text-slate-900 mb-1">Graduate Analytics</h3>
                                                    <p className="text-sm text-slate-500 mb-4">Explore career paths for higher education.</p>
                                                    <div className="flex items-center text-violet-600 text-sm font-semibold">
                                                        Resume <ChevronRight className="w-4 h-4 ml-1" />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                </div>

                                {/* Sidebar */}
                                <div className="space-y-8">
                                    <motion.div variants={itemVariants} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                                        <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                                            <Clock className="w-5 h-5 text-slate-400" />
                                            Recent Activity
                                        </h2>
                                        <div className="space-y-4">
                                            {[1, 2].map((_, idx) => (
                                                <div key={idx} className="flex items-start gap-4 p-3 rounded-xl bg-slate-50">
                                                    <div className="mt-1 w-2 h-2 rounded-full bg-slate-300 ring-4 bg-slate-100" />
                                                    <div>
                                                        <div className="h-4 w-24 bg-slate-200 rounded mb-1" />
                                                        <div className="h-3 w-16 bg-slate-100 rounded" />
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </motion.div>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* CTA Overlay */}
                    <div className="fixed inset-0 z-40 flex items-center justify-center pointer-events-none">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.5 }}
                            className="bg-white/90 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-white/50 max-w-md text-center pointer-events-auto mx-4"
                        >
                            <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                                <Lock className="w-8 h-8" />
                            </div>
                            <h2 className="text-2xl font-bold text-slate-900 mb-3">Unlock Your Dashboard</h2>
                            <p className="text-slate-600 mb-8">
                                Sign in to track your progress, access personalized recommendations, and save your test results.
                            </p>
                            <button
                                onClick={() => router.push('/')}
                                className="w-full py-3.5 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-colors shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0"
                            >
                                Sign In to Continue
                            </button>
                        </motion.div>
                    </div>
                </div>
            )}
        </>
    );
}
