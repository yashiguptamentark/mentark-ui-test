import { Suspense } from "react";
import NEETRepeaterPossibilityAnalyticsClient from "./client";

export default function NEETRepeaterPossibilityAnalyticsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[var(--color-background)] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[var(--color-rose)] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-[var(--color-foreground)]/80">Loading analytics...</p>
        </div>
      </div>
    }>
      <NEETRepeaterPossibilityAnalyticsClient />
    </Suspense>
  );
}




