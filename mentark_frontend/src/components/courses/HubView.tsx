"use client";

import { CourseNode } from "@/data/course-hierarchy";
import { HubCard } from "@/components/courses/HubCard";
import { motion } from "framer-motion";
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { usePathname } from 'next/navigation';

interface HubViewProps {
    node: CourseNode;
    backPath: string;
    accentColor?: string;
}

export function HubView({ node, backPath, accentColor = 'indigo' }: HubViewProps) {
    const themeColor = node.theme?.accent || accentColor;
    const pathname = usePathname();

    return (
        <div className="min-h-screen bg-[#050505] text-white selection:bg-white/20">
            <header className="fixed top-0 left-0 w-full z-50 px-6 py-6 flex justify-between items-center pointer-events-none">
                <Link href={backPath} className="pointer-events-auto flex items-center text-white/50 hover:text-white transition-colors">
                    <ArrowLeft className="w-5 h-5 mr-2" />
                    <span className="uppercase tracking-widest text-xs font-bold">Back</span>
                </Link>
                <div className="pointer-events-auto">
                    <span className="font-bold text-xl tracking-tighter">MENTARK</span>
                </div>
            </header>

            <main className="container mx-auto px-6 pt-32 pb-20">
                <div className="max-w-5xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-12"
                    >
                        <h1 className={`text-4xl md:text-5xl font-bold mb-4 tracking-tight`}>
                            <span className={`text-transparent bg-clip-text bg-gradient-to-r from-${themeColor}-400 to-white`}>
                                {node.title}
                            </span>
                        </h1>
                        {node.description && (
                            <p className="text-white/60 text-lg md:text-xl leading-relaxed max-w-2xl">
                                {node.description}
                            </p>
                        )}
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {node.children?.map((child, index) => (
                            <HubCard
                                key={child.id}
                                title={child.title}
                                description={child.description}
                                href={`${pathname}/${child.id}`}
                                accentColor={themeColor}
                                index={index}
                            />
                        ))}
                    </div>
                </div>
            </main>
        </div>
    );
}
