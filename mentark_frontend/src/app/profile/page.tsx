"use client";

import { useState, useEffect } from "react";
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
    ChevronRight,
    LogOut,
    GraduationCap
} from "lucide-react";
import { useAuthStore } from "@/store/authStore";
import { withAuthGuard } from "@/components/auth";

// Components
import TransitionPreloader from "@/components/ui/TransitionPreloader";

function ProfilePage() {
    const router = useRouter();
    const { user, signOut } = useAuthStore();
    const [isLoading, setIsLoading] = useState(true);

    // Mock progress data - in a real app this would come from an API
    const progressStats = [
        { label: "Tests Taken", value: "3", icon: <Zap className="w-5 h-5 text-amber-500" />, bg: "bg-amber-50" },
        { label: "Avg. Score", value: "78%", icon: <TrendingUp className="w-5 h-5 text-emerald-500" />, bg: "bg-emerald-50" },
        { label: "Time Spent", value: "4.5h", icon: <Clock className="w-5 h-5 text-blue-500" />, bg: "bg-blue-50" },
    ];

    const recentActivity = [
        { title: "JEE Mains Diagnostic", date: "2 days ago", score: "82%", status: "Completed", color: "text-blue-600", bg: "bg-blue-50" },
        { title: "Physics Chapter Test", date: "5 days ago", score: "65%", status: "Review Needed", color: "text-amber-600", bg: "bg-amber-50" },
    ];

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

    const handleSignOut = async () => {
        await signOut();
        router.push("/");
    };

    return (
        <>
            <TransitionPreloader
                onComplete={() => setIsLoading(false)}
                text="Loading your dashboard..."
            />

            {!isLoading && (
                <div className="min-h-screen bg-slate-50 relative overflow-hidden">
                    {/* Creative Background Elements */}
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-indigo-100/60 rounded-full blur-3xl mix-blend-multiply opacity-60 animate-pulse" />
                        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-rose-100/60 rounded-full blur-3xl mix-blend-multiply opacity-60 animate-pulse" style={{ animationDelay: '2s' }} />
                    </div>

                    <div className="max-w-7xl mx-auto px-6 py-12 relative z-10">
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
                                            Welcome back, {user?.displayName?.split(' ')[0] || 'Scholar'}
                                        </h1>
                                        <p className="text-slate-500 text-lg">Your academic journey continues.</p>
                                    </div>
                                </motion.div>

                                <motion.div variants={itemVariants} className="flex gap-3">
                                    <button
                                        onClick={() => router.push('/profile/settings')}
                                        className="p-3 rounded-xl bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors shadow-sm"
                                    >
                                        <Settings className="w-5 h-5" />
                                    </button>
                                    <button
                                        onClick={handleSignOut}
                                        className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-slate-200 text-red-600 hover:bg-red-50 hover:border-red-100 transition-colors shadow-sm font-medium"
                                    >
                                        <LogOut className="w-5 h-5" />
                                        <span>Sign Out</span>
                                    </button>
                                </motion.div>
                            </div>

                            {/* Stats Grid */}
                            <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {progressStats.map((stat, idx) => (
                                    <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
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
                                            <button
                                                onClick={() => router.push('/jee')}
                                                className="group p-6 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg hover:border-indigo-100 transition-all text-left relative overflow-hidden"
                                            >
                                                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110" />
                                                <div className="relative z-10">
                                                    <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                                        <Zap className="w-6 h-6" />
                                                    </div>
                                                    <h3 className="text-lg font-bold text-slate-900 mb-1">JEE Preparation</h3>
                                                    <p className="text-sm text-slate-500 mb-4">Continue your engineering entrance prep.</p>
                                                    <div className="flex items-center text-indigo-600 text-sm font-semibold">
                                                        Resume <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                                                    </div>
                                                </div>
                                            </button>

                                            <button
                                                onClick={() => router.push('/neet')}
                                                className="group p-6 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg hover:border-rose-100 transition-all text-left relative overflow-hidden"
                                            >
                                                <div className="absolute top-0 right-0 w-32 h-32 bg-rose-50 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110" />
                                                <div className="relative z-10">
                                                    <div className="w-12 h-12 bg-rose-100 text-rose-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                                        <Target className="w-6 h-6" />
                                                    </div>
                                                    <h3 className="text-lg font-bold text-slate-900 mb-1">NEET Preparation</h3>
                                                    <p className="text-sm text-slate-500 mb-4">Master your medical entrance concepts.</p>
                                                    <div className="flex items-center text-rose-600 text-sm font-semibold">
                                                        Resume <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                                                    </div>
                                                </div>
                                            </button>

                                            <button
                                                onClick={() => router.push('/graduate-analytics')}
                                                className="group p-6 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg hover:border-violet-100 transition-all text-left relative overflow-hidden sm:col-span-2"
                                            >
                                                <div className="absolute top-0 right-0 w-32 h-32 bg-violet-50 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110" />
                                                <div className="relative z-10">
                                                    <div className="w-12 h-12 bg-violet-100 text-violet-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                                        <GraduationCap className="w-6 h-6" />
                                                    </div>
                                                    <h3 className="text-lg font-bold text-slate-900 mb-1">Graduate Analytics</h3>
                                                    <p className="text-sm text-slate-500 mb-4">Explore career paths for higher education.</p>
                                                    <div className="flex items-center text-violet-600 text-sm font-semibold">
                                                        Resume <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                                                    </div>
                                                </div>
                                            </button>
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
                                            {recentActivity.map((activity, idx) => (
                                                <div key={idx} className="flex items-start gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer">
                                                    <div className={`mt-1 w-2 h-2 rounded-full ${activity.color.replace('text-', 'bg-')} ring-4 ${activity.bg}`} />
                                                    <div>
                                                        <h4 className="text-sm font-semibold text-slate-900">{activity.title}</h4>
                                                        <p className="text-xs text-slate-500 mt-0.5">{activity.date} • {activity.status}</p>
                                                    </div>
                                                    <div className={`ml-auto text-xs font-bold ${activity.color}`}>
                                                        {activity.score}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                        <button className="w-full mt-6 py-2 text-sm font-semibold text-slate-500 hover:text-indigo-600 transition-colors border-t border-slate-100">
                                            View All History
                                        </button>
                                    </motion.div>

                                    <motion.div variants={itemVariants} className="bg-gradient-to-br from-indigo-900 to-slate-900 p-6 rounded-2xl shadow-xl text-white relative overflow-hidden">
                                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10" />
                                        <Award className="w-8 h-8 text-yellow-400 mb-4" />
                                        <h3 className="text-lg font-bold mb-2">Pro Analytics</h3>
                                        <p className="text-indigo-200 text-sm mb-6">Unlock deep insights into your performance patterns.</p>
                                        <button className="w-full py-2.5 bg-white text-indigo-900 font-bold rounded-lg hover:bg-indigo-50 transition-colors text-sm">
                                            Upgrade Now
                                        </button>
                                    </motion.div>
                                </div>

                            </div>
                        </motion.div>
                    </div>
                </div>
            )}
        </>
    );
}

export default withAuthGuard(ProfilePage);
