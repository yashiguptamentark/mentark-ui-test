import { Suspense } from "react";
import JEE12thPossibilityAnalyticsClient from "./client";

export default function JEE12thPossibilityAnalyticsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-600">Loading analytics...</p>
        </div>
      </div>
    }>
      <JEE12thPossibilityAnalyticsClient />
    </Suspense>
  );
}


