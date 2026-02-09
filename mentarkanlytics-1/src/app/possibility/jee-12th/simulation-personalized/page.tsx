import { Suspense } from "react";
import JEE12thPersonalizedSimulationClient from "./client";

export default function JEE12thPersonalizedSimulationPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[var(--color-background)] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[var(--color-electric)] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-[var(--color-foreground)]/80">Loading personalized simulations...</p>
        </div>
      </div>
    }>
      <JEE12thPersonalizedSimulationClient />
    </Suspense>
  );
}


