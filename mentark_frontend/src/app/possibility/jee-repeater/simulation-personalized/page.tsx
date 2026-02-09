import { Suspense } from "react";
import JEERepeaterPersonalizedSimulationClient from "./client";

export default function JEERepeaterPersonalizedSimulationPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-slate-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-600">Loading personalized simulations...</p>
        </div>
      </div>
    }>
      <JEERepeaterPersonalizedSimulationClient />
    </Suspense>
  );
}


