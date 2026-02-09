import { Suspense } from "react";
import JEE12thPersonalizedSimulationClient from "./client";

export default function JEE12thPersonalizedSimulationPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-blue-200">Generating your timeline...</p>
        </div>
      </div>
    }>
      <JEE12thPersonalizedSimulationClient />
    </Suspense>
  );
}


