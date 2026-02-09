import { Suspense } from "react";
import NEETRepeaterPossibilityResultsClient from "./client";

export default function NEETRepeaterPossibilityResultsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-amber-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[var(--color-rose)] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-600">Preparing your NEET Repeater Possibility Map…</p>
        </div>
      </div>
    }>
      <NEETRepeaterPossibilityResultsClient />
    </Suspense>
  );
}








