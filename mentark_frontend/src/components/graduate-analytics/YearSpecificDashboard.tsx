/**
 * Year-Specific Dashboard Router
 * 
 * Renders the appropriate year-specific dashboard component based on the year.
 */

"use client";

import Year1Dashboard from "./Year1Dashboard";
import Year2Dashboard from "./Year2Dashboard";
import Year3Dashboard from "./Year3Dashboard";
import Year4Dashboard from "./Year4Dashboard";
import { EnhancedSuggestions } from "@/lib/analytics/aiSuggestions/enhancedSuggestions";

interface YearSpecificDashboardProps {
  year: 1 | 2 | 3 | 4;
  suggestions: EnhancedSuggestions;
}

export default function YearSpecificDashboard({ year, suggestions }: YearSpecificDashboardProps) {
  switch (year) {
    case 1:
      return <Year1Dashboard suggestions={suggestions as any} />;
    case 2:
      return <Year2Dashboard suggestions={suggestions as any} />;
    case 3:
      return <Year3Dashboard suggestions={suggestions as any} />;
    case 4:
      return <Year4Dashboard suggestions={suggestions as any} />;
    default:
      return (
        <div className="bg-white rounded-3xl shadow-lg p-8 border border-[var(--color-border)]">
          <p className="text-slate-600">Dashboard for Year {year} is not available.</p>
        </div>
      );
  }
}




