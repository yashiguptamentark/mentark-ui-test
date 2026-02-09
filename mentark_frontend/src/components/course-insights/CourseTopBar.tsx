import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import React from 'react';

export const CourseTopBar: React.FC = () => {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
            {/* Glass Background */}
            <div className="absolute inset-0 bg-white/70 backdrop-blur-md border-b border-slate-200" />

            <div className="relative max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                {/* Left: Back Navigation */}
                <Link
                    href="/courses"
                    className="group flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors"
                >
                    <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform duration-300" />
                    <span className="text-sm font-medium tracking-wide">Back to Courses</span>
                </Link>

                {/* Right: Logo */}
                <Link href="/" className="flex items-center gap-2 group">
                    {/* Simple Logo Placeholder - Replace with Image if available, or text */}
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center shadow-lg group-hover:shadow-indigo-500/25 transition-all">
                        <span className="text-white font-bold text-lg">M</span>
                    </div>
                    <span className="text-slate-900 font-bold text-lg tracking-tight hidden sm:block">Mentark</span>
                </Link>
            </div>
        </nav>
    );
};
