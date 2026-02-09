"use client";

import dynamic from 'next/dynamic';
import { Loader2 } from 'lucide-react';

// Dynamically import the client component with SSR disabled
// This prevents hydration mismatches by ensuring the component only renders on the client
const QuestionsClient = dynamic(() => import('./QuestionsClient'), {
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
