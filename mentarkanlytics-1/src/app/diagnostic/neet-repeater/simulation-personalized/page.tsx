import { Suspense } from "react";
import NEETRepeaterSimulationClient from "./client";

export default function NEETRepeaterSimulationPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-violet-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-600">Generating personalized comeback plan...</p>
        </div>
      </div>
    }>
      <NEETRepeaterSimulationClient />
    </Suspense>
  );
}


