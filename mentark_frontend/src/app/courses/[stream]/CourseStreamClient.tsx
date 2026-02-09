"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { COURSE_STRUCTURE } from "@/lib/data/course-hierarchy";
import { COURSE_REDIRECT_MAP } from "@/lib/data/course-routes";
import { CourseCard } from "@/components/courses/CourseCard";
import { BookOpen } from "lucide-react";
import { useEffect } from "react";

export function CourseStreamClient({ stream }: { stream: string }) {
    const router = useRouter();

    // Redirection for legacy slugs
    useEffect(() => {
        if (COURSE_REDIRECT_MAP[stream]) {
            const params = new URLSearchParams(window.location.search);
            const queryString = params.toString() ? `?${params.toString()}` : '';
            router.replace(`${COURSE_REDIRECT_MAP[stream]}${queryString}`);
        }
    }, [stream, router]);

    // Flatten the structure to find the stream node
    const allStreams = COURSE_STRUCTURE.flatMap(group => group.children || []);
    const streamNode = allStreams.find(s => s.id === stream);

    if (!streamNode && !COURSE_REDIRECT_MAP[stream]) {
        return (
            <div className="py-40 text-center">
                <h1 className="text-4xl font-bold text-slate-300">Stream Not Found</h1>
                <button
                    onClick={() => router.push("/courses")}
                    className="mt-6 text-indigo-600 font-bold hover:underline"
                >
                    Return to Catalogue
                </button>
            </div>
        );
    }

    // While redirecting, don't attempt to render
    if (!streamNode) return null;

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    return (
        <div className="py-20 px-6">
            <div className="max-w-7xl mx-auto space-y-16">
                {/* Header */}
                <div className="space-y-6">
                    <motion.div
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-${streamNode.accentColor.split('-')[0]}-50 text-${streamNode.accentColor.split('-')[0]}-600 text-xs font-bold tracking-widest uppercase`}
                    >
                        <span>{stream.toUpperCase()} CATEGORY</span>
                    </motion.div>
                    <motion.h1
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="text-5xl md:text-6xl font-black text-slate-800 tracking-tight"
                    >
                        {streamNode.title}
                    </motion.h1>
                    <motion.p
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-slate-500 max-w-2xl leading-relaxed"
                    >
                        {streamNode.description}
                    </motion.p>
                </div>

                {/* Options Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {streamNode.children?.map((node) => (
                        <CourseCard
                            key={node.id}
                            title={node.title}
                            description={node.description}
                            accentColor={node.accentColor.split('-')[0] + '-' + (node.accentColor.split('-')[1] || '600')}
                            onClick={() => router.push(node.path)}
                            icon={<BookOpen className="w-8 h-8" />}
                        />
                    ))}
                </motion.div>
            </div>
        </div>
    );
}
