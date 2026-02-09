"use client";

import { Loader2 } from "lucide-react";
import React from "react";

interface SmartLoaderProps {
  message: string;
  description: string;
  theme: "rose" | "blue" | "violet" | "teal" | "dark";
}

const themeColors = {
  rose: {
    bg: "bg-white",
    spinner: "text-rose-500",
    text: "text-rose-600",
    desc: "text-slate-500",
  },
  blue: {
    bg: "bg-white",
    spinner: "text-blue-500",
    text: "text-blue-600",
    desc: "text-slate-500",
  },
  violet: {
    bg: "bg-white",
    spinner: "text-violet-500",
    text: "text-violet-600",
    desc: "text-slate-500",
  },
  teal: {
    bg: "bg-white",
    spinner: "text-teal-500",
    text: "text-teal-600",
    desc: "text-slate-500",
  },
  dark: {
    bg: "bg-[var(--color-background)]",
    spinner: "text-[var(--color-electric)]",
    text: "text-[var(--color-foreground)]",
    desc: "text-[var(--color-foreground)]/70",
  },
};

export function SmartLoader({ message, description, theme }: SmartLoaderProps) {
  const colors = themeColors[theme] ?? themeColors.blue;

  return (
    <div className={`min-h-screen ${colors.bg} flex flex-col items-center justify-center p-4`}>
      <Loader2 className={`h-12 w-12 animate-spin ${colors.spinner} mb-4`} />
      <h2 className={`text-xl font-semibold ${colors.text} mb-2`}>{message}</h2>
      <p className={`${colors.desc} max-w-md text-center mt-2`}>{description}</p>
    </div>
  );
}

export default SmartLoader;
