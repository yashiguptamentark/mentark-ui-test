"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function BScBiologyResultsPage() {
  const router = useRouter();

  useEffect(() => {
    const storedContext = sessionStorage.getItem("graduate-context");
    let year = 1;

    if (storedContext) {
      try {
        const context = JSON.parse(storedContext);
        if (context.year) {
          year = context.year;
        }
      } catch (e) {
        // Ignore parsing errors
      }
    }

    router.replace(`/graduate-analytics/results/bsc-biology-y${year}`);
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-slate-600">Loading...</p>
      </div>
    </div>
  );
}

