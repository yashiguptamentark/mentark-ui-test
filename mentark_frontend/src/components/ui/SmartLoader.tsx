"use client";

import { Loader2 } from "lucide-react";
import React from "react";

interface SmartLoaderProps {
  message: string;
  description: string;
  theme: "rose" | "blue" | "violet" | "teal";
}

const themeColors = {
  rose: {
    spinner: "text-rose-500",
    text: "text-rose-600",
  },
  blue: {
    spinner: "text-blue-500",
    text: "text-blue-600",
  },
  violet: {
    spinner: "text-violet-500",
    text: "text-violet-600",
  },
  teal: {
    spinner: "text-teal-500",
    text: "text-teal-600",
  },
};

export function SmartLoader({ message, description, theme }: SmartLoaderProps) {
  const colors = themeColors[theme];

  return (
    <div className={`min-h-screen bg-white flex flex-col items-center justify-center p-4`}>
      <Loader2 className={`h-12 w-12 animate-spin ${colors.spinner} mb-4`} />
      <h2 className={`text-xl font-semibold ${colors.text} mb-2`}>{message}</h2>
      <p className="text-slate-500 max-w-md text-center mt-2">{description}</p>
    </div>
  );
}

export default SmartLoader;
