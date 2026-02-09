import { Suspense } from "react";
import NEETRepeaterPossibilityQuestionsClient from "./client";

export default function NEETRepeaterPossibilityQuestionsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-amber-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[var(--color-rose)] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-600">Loading questions for NEET Repeater Possibility...</p>
        </div>
      </div>
    }>
      <NEETRepeaterPossibilityQuestionsClient />
    </Suspense>
  );
}








