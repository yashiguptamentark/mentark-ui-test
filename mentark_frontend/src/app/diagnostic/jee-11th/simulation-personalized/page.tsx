import { Suspense } from "react";
import JEE11thPersonalizedSimulationClient from "./client";

export default function JEE11thPersonalizedSimulationPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-blue-200">Building your foundation map...</p>
        </div>
      </div>
    }>
      <JEE11thPersonalizedSimulationClient />
    </Suspense>
  );
}


