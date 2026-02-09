"use client";

import { motion } from "framer-motion";
import { Link, TrendingUp, Target, AlertCircle, Sparkles, ArrowRight } from "lucide-react";
import clsx from "clsx";
import { getDiagnosticSummary, getDiagnosticPossibilityConnections } from "@/lib/utils/cross-layer-insights";

interface CrossLayerInsightsProps {
  examType: 'neet' | 'jee';
  possibilityCategories: Array<{ id: string; label: string }>;
}

export function CrossLayerInsights({ examType, possibilityCategories }: CrossLayerInsightsProps) {
  const diagnosticSummary = getDiagnosticSummary(examType);
  
  if (!diagnosticSummary.hasDiagnostic) {
    return null;
  }
  
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-12"
    >
      <div className="bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 rounded-3xl p-8 md:p-10 border-2 border-blue-200 shadow-xl">
        {/* Header */}
        <div className="flex items-start gap-4 mb-6">
          <div className="p-3 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-500 text-white">
            <Link className="h-6 w-6" />
          </div>
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-slate-900 mb-2">
              Insights from Your Diagnostic Analysis
            </h3>
            <p className="text-slate-700">
              Connecting your diagnostic results with possibility paths
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Strengths */}
          {diagnosticSummary.topStrengths.length > 0 && (
            <div className="p-5 rounded-2xl bg-white border-2 border-emerald-200">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="h-5 w-5 text-emerald-600" />
                <h4 className="font-bold text-slate-900">Top Strengths (Diagnostic)</h4>
              </div>
              <ul className="space-y-2">
                {diagnosticSummary.topStrengths.map((strength, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm text-slate-700">
                    <span className="text-emerald-600">✓</span>
                    <span>{strength}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Challenges */}
          {diagnosticSummary.topChallenges.length > 0 && (
            <div className="p-5 rounded-2xl bg-white border-2 border-amber-200">
              <div className="flex items-center gap-2 mb-4">
                <Target className="h-5 w-5 text-amber-600" />
                <h4 className="font-bold text-slate-900">Areas for Growth (Diagnostic)</h4>
              </div>
              <ul className="space-y-2">
                {diagnosticSummary.topChallenges.map((challenge, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm text-slate-700">
                    <span className="text-amber-600">•</span>
                    <span>{challenge}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Rank Prediction */}
        {diagnosticSummary.predictedRank && (
          <div className="p-5 rounded-2xl bg-white border-2 border-blue-200 mb-6">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="h-5 w-5 text-blue-600" />
              <h4 className="font-bold text-slate-900">Diagnostic Rank Prediction</h4>
            </div>
            <p className="text-lg font-semibold text-blue-700">
              {diagnosticSummary.predictedRank}
            </p>
            <p className="text-xs text-slate-600 mt-2">
              This prediction from your diagnostic analysis can help inform your possibility path decisions.
            </p>
          </div>
        )}

        {/* Connections */}
        {possibilityCategories.length > 0 && (
          <div className="space-y-4">
            <h4 className="font-bold text-slate-900 flex items-center gap-2">
              <Link className="h-5 w-5 text-blue-600" />
              How Your Diagnostic Connects to Possibility Paths
            </h4>
            {possibilityCategories.slice(0, 2).map((category) => {
              const connections = getDiagnosticPossibilityConnections(examType, category.id);
              if (connections.length === 0) return null;
              
              return (
                <div key={category.id} className="p-5 rounded-xl bg-white/80 border border-blue-200">
                  <div className="font-semibold text-slate-900 mb-2">{category.label}</div>
                  {connections.map((conn, idx) => (
                    <div key={idx} className="text-sm text-slate-700 mb-2">
                      <span className="text-blue-600 font-medium">{conn.connection}:</span>{' '}
                      {conn.diagnosticInsight}
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        )}

        {/* CTA */}
        <div className="mt-6 p-4 rounded-xl bg-blue-100 border border-blue-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-slate-900 mb-1">Want to improve your ranking?</p>
              <p className="text-sm text-slate-700">
                Your diagnostic analysis provides detailed improvement strategies.
              </p>
            </div>
            <a
              href={`/${examType}/diagnostic`}
              className={clsx(
                "flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-all",
                examType === 'neet'
                  ? "bg-gradient-to-r from-rose-500 to-pink-500 text-white hover:shadow-lg"
                  : "bg-gradient-to-r from-blue-500 to-indigo-500 text-white hover:shadow-lg"
              )}
            >
              View Diagnostic
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </motion.section>
  );
}




