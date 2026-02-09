"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { COURSE_STRUCTURE, CourseNode } from "@/lib/data/course-hierarchy";
import { COURSE_INSIGHTS } from "@/lib/data/course-insights";
import { CourseCard } from "@/components/courses/CourseCard";
import { LeafView } from "@/components/courses/LeafView";
import { Calendar } from "lucide-react";

export function CourseHubClient({ stream, course }: { stream: string, course: string }) {
    const router = useRouter();

    // Find the course node
    const findNode = (nodes: CourseNode[], id: string): CourseNode | undefined => {
        for (const node of nodes) {
            if (node.id === id) return node;
            if (node.children) {
                const found = findNode(node.children, id);
                if (found) return found;
            }
        }
        return undefined;
    };

    const courseNode = findNode(COURSE_STRUCTURE, course);

    if (!courseNode) {
        return (
            <div className="py-40 text-center bg-white min-h-screen">
                <h1 className="text-4xl font-bold text-slate-300">Course Not Found</h1>
                <button
                    onClick={() => router.push("/courses")}
                    className="mt-6 text-indigo-600 font-bold hover:underline"
                >
                    Return to Catalogue
                </button>
            </div>
        );
    }

    // Handle Leaf (Exam Attempts like /courses/jee/11th)
    if (courseNode.isLeaf || stream === 'jee' || stream === 'neet') {
        const handleStartAnalysis = () => {
            const attempt = courseNode.id;
            router.push(`/diagnostic/${stream}-${attempt}`);
        };

        const content = COURSE_INSIGHTS[course] || COURSE_INSIGHTS[`${stream}-${course}`];

        if (content) {
            return (
                <LeafView
                    title={courseNode.title}
                    category={stream}
                    accentBase={courseNode.accentColor.split('-')[0]}
                    content={content}
                    onStartAnalysis={handleStartAnalysis}
                    backPath={`/courses/${stream}`}
                />
            );
        }
    }

    // Handle Hub (Year Selection)
    const years = courseNode.children || [];

    return (
        <div className="py-20 px-6">
            <div className="max-w-7xl mx-auto space-y-16">
                {/* Header */}
                <div className="space-y-6">
                    <motion.div
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-${courseNode.accentColor?.split('-')[0] || 'indigo'}-50 text-${courseNode.accentColor?.split('-')[0] || 'indigo'}-600 text-xs font-bold tracking-widest uppercase`}
                    >
                        <span>{courseNode.title.toUpperCase()} HUB</span>
                    </motion.div>
                    <motion.h1
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="text-5xl md:text-6xl font-black text-slate-800 tracking-tight"
                    >
                        Select Your <span className={`text-${courseNode.accentColor?.split('-')[0] || 'indigo'}-600`}>Phase</span>
                    </motion.h1>
                    <p className="text-xl text-slate-500 max-w-2xl leading-relaxed">
                        Choose your current academic year or phase to view targeted insights and start your diagnostic session.
                    </p>
                </div>

                {/* Year/Phase Grid */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-8"
                >
                    {years.map((year) => (
                        <CourseCard
                            key={year.id}
                            title={year.title}
                            description={year.description}
                            accentColor={year.accentColor.split('-')[0] + '-' + (year.accentColor.split('-')[1] || '600')}
                            onClick={() => router.push(year.path)}
                            icon={<Calendar className="w-8 h-8" />}
                        />
                    ))}
                </motion.div>
            </div>
        </div>
    );
}
