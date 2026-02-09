"use client";

import React from 'react';

interface ProgressStepperProps {
  currentStep: number;
  totalSteps: number;
  theme: "rose" | "blue" | "violet" | "teal";
}

const themeColors = {
  rose: {
    active: "bg-rose-500",
    inactive: "bg-rose-200",
  },
  blue: {
    active: "bg-blue-500",
    inactive: "bg-blue-200",
  },
  violet: {
    active: "bg-violet-500",
    inactive: "bg-violet-200",
  },
  teal: {
    active: "bg-teal-500",
    inactive: "bg-teal-200",
  },
};

export function ProgressStepper({ currentStep, totalSteps, theme }: ProgressStepperProps) {
  const colors = themeColors[theme];

  return (
    <div className="flex items-center justify-center space-x-2 w-full">
      {Array.from({ length: totalSteps }).map((_, index) => (
        <div
          key={index}
          className={`h-2 rounded-full transition-all duration-300 ${
            index <= currentStep ? colors.active : colors.inactive
          }`}
          style={{ width: `${100 / totalSteps}%` }}
        />
      ))}
    </div>
  );
}

export default ProgressStepper;
