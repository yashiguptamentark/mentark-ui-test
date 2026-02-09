import { Suspense } from "react";
import JEE12thPersonalizedSimulationClient from "./client";

export default function JEE12thPersonalizedSimulationPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-600">Loading personalized simulations...</p>
        </div>
      </div>
    }>
      <JEE12thPersonalizedSimulationClient />
    </Suspense>
  );
}


