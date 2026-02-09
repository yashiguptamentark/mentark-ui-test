import React from 'react';
import { CourseBackgroundAnimation } from './CourseBackgroundAnimation';
import { CourseTopBar } from './CourseTopBar';

interface CourseInsightLayoutProps {
    children: React.ReactNode;
    animationType: string;
}

export const CourseInsightLayout: React.FC<CourseInsightLayoutProps> = ({ children, animationType }) => {
    return (
        <div className="relative min-h-screen bg-slate-50 text-slate-800 selection:bg-indigo-500/20 selection:text-indigo-900">

            {/* 1. Background Layer (Persistent) */}
            <CourseBackgroundAnimation type={animationType} />

            {/* 2. Top Navigation (Sticky) */}
            <CourseTopBar />

            {/* 3. Main Content Area */}
            {/* Added pt-20 to account for fixed header */}
            <main className="relative z-10 pt-24 pb-20 px-4 md:px-8 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                    {children}
                </div>
            </main>

        </div>
    );
};
