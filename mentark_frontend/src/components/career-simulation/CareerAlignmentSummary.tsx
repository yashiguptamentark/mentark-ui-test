/**
 * CAREER ALIGNMENT SUMMARY
 * 
 * Displays career environment alignment categories.
 * Similar UX weight to JEE Rank Card.
 * Explicit disclaimer about categories vs rankings.
 */

"use client";

import { Target, Info } from "lucide-react";
import { ComposedOutput } from "@/lib/composition/types";

interface CareerAlignmentSummaryProps {
  composedOutput: ComposedOutput;
}

export function CareerAlignmentSummary({ 
  composedOutput 
}: CareerAlignmentSummaryProps) {
  const { environments_by_alignment } = composedOutput.presentation;
  
  const strongCount = environments_by_alignment.strong?.length || 0;
  const moderateCount = environments_by_alignment.moderate?.length || 0;
  const exploratoryCount = environments_by_alignment.exploratory?.length || 0;
  const totalCount = strongCount + moderateCount + exploratoryCount;

  if (totalCount === 0) {
    return null;
  }

  return (
    <div className="bg-gradient-to-r from-blue-500 to-cyan-400 p-8 rounded-3xl text-white shadow-lg">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 rounded-xl bg-white/20 text-white">
          <Target className="h-6 w-6" />
        </div>
        <div>
          <h3 className="text-2xl font-bold">Career Alignment Summary</h3>
          <p className="text-white/80">Environment alignment categories</p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white/10 p-6 rounded-xl backdrop-blur-sm">
          <div className="text-3xl font-bold mb-2">{strongCount}</div>
          <div className="text-white/80 text-sm">Strong Alignment</div>
          <div className="text-white/60 text-xs mt-1">
            Environments with high alignment indicators
          </div>
        </div>
        
        <div className="bg-white/10 p-6 rounded-xl backdrop-blur-sm">
          <div className="text-3xl font-bold mb-2">{moderateCount}</div>
          <div className="text-white/80 text-sm">Moderate Alignment</div>
          <div className="text-white/60 text-xs mt-1">
            Environments with moderate alignment indicators
          </div>
        </div>
        
        <div className="bg-white/10 p-6 rounded-xl backdrop-blur-sm">
          <div className="text-3xl font-bold mb-2">{exploratoryCount}</div>
          <div className="text-white/80 text-sm">Exploratory</div>
          <div className="text-white/60 text-xs mt-1">
            Environments for exploration and learning
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm border border-white/20">
        <div className="flex items-start gap-2">
          <Info className="h-5 w-5 text-white/80 mt-0.5 flex-shrink-0" />
          <div className="text-sm text-white/90">
            <p className="font-medium mb-1">Important Note</p>
            <p className="text-white/80">
              These are alignment categories based on capability indicators, not rankings or predictions. 
              All categories represent valid exploration paths.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

