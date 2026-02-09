"use client";

import { useRouter } from "next/navigation";
import { COURSE_STRUCTURE, CourseNode } from "@/lib/data/course-hierarchy";
import { COURSE_INSIGHTS } from "@/lib/data/course-insights";
import { LeafView } from "@/components/courses/LeafView";

export function CourseLeafClient({ stream, course, leaf }: { stream: string, course: string, leaf: string }) {
    const router = useRouter();

    // Find Node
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

    const leafNode = findNode(COURSE_STRUCTURE, leaf);

    // Content Integration
    const content = COURSE_INSIGHTS[leaf] || COURSE_INSIGHTS[`${course}-${leaf}`] || COURSE_INSIGHTS[course];

    const handleStartAnalysis = () => {
        // Navigate to correct graduate analytics route
        // Note: FINAL_PAGE_LIST shows routes like /graduate-analytics/ba-general-y1
        const analyticId = `${course}-${leaf.replace('year-', 'y')}`;
        router.push(`/graduate-analytics/${analyticId}`);
    };

    if (!content) {
        return (
            <div className="py-40 text-center bg-white min-h-screen">
                <h1 className="text-4xl font-black text-slate-800 tracking-tight">Trajectory Synchronizing...</h1>
                <button
                    onClick={() => router.back()}
                    className="mt-8 px-8 py-3 bg-slate-900 text-white font-bold rounded-xl"
                >
                    Go Back
                </button>
            </div>
        );
    }

    return (
        <LeafView
            title={leafNode?.title || content.title}
            category={course}
            accentBase={leafNode?.accentColor?.split('-')[0] || "indigo"}
            content={content}
            onStartAnalysis={handleStartAnalysis}
            backPath={`/courses/${stream}/${course}`}
        />
    );
}
