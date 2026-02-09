"use client";

// CRITICAL: Force this route to be completely client-only
// This prevents Next.js from attempting any server-side rendering
export const dynamic = 'force-dynamic';

import DynamicQuestionsClient from 'next/dynamic';
import { Loader2 } from 'lucide-react';

// Force client-only rendering to prevent any SSR hydration mismatches
const QuestionsClient = DynamicQuestionsClient(() => import('./QuestionsClient'), {
  ssr: false,
  loading: () => (
    <div className="min-h-screen flex items-center justify-center bg-[var(--color-background)]">
      <div className="text-center">
        <Loader2 className="h-8 w-8 animate-spin text-[var(--color-electric)] mx-auto mb-4" />
        <p className="text-slate-600">Loading questions...</p>
      </div>
    </div>
  ),
});

export default function GraduateQuestionsPage() {
  return <QuestionsClient />;
}
