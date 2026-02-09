"use client";

import { motion } from "framer-motion";
import { COURSE_STRUCTURE } from "@/lib/data/course-hierarchy";
import { CourseCard } from "@/components/courses/CourseCard";
import { BookOpen, Trophy, Microscope, Calculator } from "lucide-react";
import { useRouter } from "next/navigation";

export default function CoursesPage() {
    const router = useRouter();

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
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1 },
    };

    return (
        <div className="py-20 px-6">
            <div className="max-w-7xl mx-auto space-y-24">
                {/* Header Section */}
                <div className="text-center space-y-6 max-w-3xl mx-auto">
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-bold tracking-widest uppercase mb-4"
                    >
                        <BookOpen className="w-4 h-4" />
                        <span>Academic Catalogue</span>
                    </motion.div>
                    <motion.h1
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="text-5xl md:text-6xl font-black text-slate-900 tracking-tight leading-[1.1]"
                    >
                        Navigate Your <span className="text-indigo-600 underline decoration-indigo-200 underline-offset-8">Future</span>.
                    </motion.h1>
                    <motion.p
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.1 }}
                        className="text-lg text-slate-500 leading-relaxed font-medium"
                    >
                        Select your academic path to begin a deep diagnostic analysis. Our AI systems will map your conceptual strengths and career trajectories.
                    </motion.p>
                </div>

                {/* Categories Section */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-1 md:grid-cols-2 gap-12"
                >
                    {COURSE_STRUCTURE.map((group) => (
                        <div key={group.id} className="space-y-8">
                            <div className="flex items-center gap-4 px-2">
                                <div className={`w-1 h-8 bg-${group.accentColor.split('-')[0]}-600 rounded-full`} />
                                <h2 className="text-2xl font-black text-slate-800 tracking-tight uppercase">
                                    {group.title}
                                </h2>
                            </div>

                            <div className="grid gap-6">
                                {group.children?.map((course) => (
                                    <CourseCard
                                        key={course.id}
                                        title={course.title}
                                        description={course.description}
                                        accentColor={course.accentColor?.split('-')[0] + '-' + (course.accentColor?.split('-')[1] || '600')}
                                        onClick={() => router.push(course.path)}
                                        icon={
                                            course.id === 'jee' ? <Trophy className="w-8 h-8" /> :
                                                course.id === 'neet' ? <Microscope className="w-8 h-8" /> :
                                                    course.id === 'science' ? <Calculator className="w-8 h-8" /> :
                                                        <BookOpen className="w-8 h-8" />
                                        }
                                    />
                                ))}
                            </div>
                        </div>
                    ))}
                </motion.div>

                {/* Bottom CTA or Info */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="pt-20 text-center"
                >
                    <div className="inline-block p-1 rounded-2xl bg-slate-50 border border-slate-100 italic text-slate-400 text-sm px-6 py-3">
                        Showing all 293 supported academic trajectories.
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
