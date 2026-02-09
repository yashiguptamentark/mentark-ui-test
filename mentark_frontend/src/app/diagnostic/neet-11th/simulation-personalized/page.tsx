import { Suspense } from "react";
import NEET11thSimulationClient from "./client";

export default function NEET11thSimulationPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-cyan-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-teal-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-600">Generating personalized roadmap...</p>
        </div>
      </div>
    }>
      <NEET11thSimulationClient />
    </Suspense>
  );
}


