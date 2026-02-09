import { Suspense } from "react";
import JEERepeaterPossibilityResultsClient from "./client";

export default function JEERepeaterPossibilityResultsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-600">Preparing your JEE Repeater Possibility Map…</p>
        </div>
      </div>
    }>
      <JEERepeaterPossibilityResultsClient />
    </Suspense>
  );
}







