import { Suspense } from "react";
import JEERepeaterPersonalizedSimulationClient from "./client";

export default function JEERepeaterPersonalizedSimulationPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-blue-200">Architecting your comeback...</p>
        </div>
      </div>
    }>
      <JEERepeaterPersonalizedSimulationClient />
    </Suspense>
  );
}


