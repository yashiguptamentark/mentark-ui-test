import { Suspense } from "react";
import NEET12thAnalyticsClient from "./client";

export default function NEET12thAnalyticsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-amber-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-rose-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-600">Loading analytics...</p>
        </div>
      </div>
    }>
      <NEET12thAnalyticsClient />
    </Suspense>
  );
}


