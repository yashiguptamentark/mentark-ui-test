import { Suspense } from "react";
import NEETRepeaterPossibilityPersonalizedSimulationClient from "./client";

export default function NEETRepeaterPossibilityPersonalizedSimulationPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[var(--color-background)] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[var(--color-rose)] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-[var(--color-foreground)]/80">Crafting your personalized career journey...</p>
        </div>
      </div>
    }>
      <NEETRepeaterPossibilityPersonalizedSimulationClient />
    </Suspense>
  );
}




