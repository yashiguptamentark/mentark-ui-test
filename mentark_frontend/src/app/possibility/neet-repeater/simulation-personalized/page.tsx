import { Suspense } from "react";
import NEETRepeaterPossibilityPersonalizedSimulationClient from "./client";

export default function NEETRepeaterPossibilityPersonalizedSimulationPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-amber-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[var(--color-electric)] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-600">Crafting your personalized career journey...</p>
        </div>
      </div>
    }>
      <NEETRepeaterPossibilityPersonalizedSimulationClient />
    </Suspense>
  );
}




