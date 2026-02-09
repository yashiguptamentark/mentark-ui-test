import { Suspense } from "react";
import NEET12thPossibilityCategoriesClient from "./client";

export default function NEET12thPossibilityCategoriesPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[var(--color-background)] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[var(--color-rose)] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-[var(--color-foreground)]/80">Loading categories...</p>
        </div>
      </div>
    }>
      <NEET12thPossibilityCategoriesClient />
    </Suspense>
  );
}
