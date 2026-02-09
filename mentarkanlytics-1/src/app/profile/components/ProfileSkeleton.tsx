"use client";

import { motion } from "framer-motion";

/**
 * ProfileSkeleton - Loading skeleton for the profile page
 */
export default function ProfileSkeleton() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Navigation Skeleton */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200/50 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3">
          <div className="flex items-center justify-between">
            <div className="w-20 h-6 bg-slate-200 rounded animate-pulse" />
            <div className="w-24 h-6 bg-slate-200 rounded animate-pulse" />
            <div className="w-8 h-8 bg-slate-200 rounded animate-pulse" />
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Profile Header Skeleton */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden"
        >
          {/* Banner */}
          <div className="h-24 bg-gradient-to-r from-slate-200 to-slate-300 animate-pulse" />
          
          {/* Profile Info */}
          <div className="px-6 pb-6">
            <div className="flex flex-col sm:flex-row sm:items-end gap-4 -mt-12">
              {/* Avatar Skeleton */}
              <div className="w-24 h-24 rounded-2xl bg-slate-300 animate-pulse border-4 border-white shadow-xl" />
              
              {/* Name & Info Skeleton */}
              <div className="flex-1 pt-2 sm:pt-0 space-y-2">
                <div className="w-48 h-8 bg-slate-200 rounded animate-pulse" />
                <div className="flex flex-wrap gap-3">
                  <div className="w-20 h-4 bg-slate-200 rounded animate-pulse" />
                  <div className="w-32 h-4 bg-slate-200 rounded animate-pulse" />
                  <div className="w-28 h-4 bg-slate-200 rounded animate-pulse" />
                </div>
              </div>
              
              {/* Edit Button Skeleton */}
              <div className="hidden sm:block w-28 h-10 bg-slate-200 rounded-xl animate-pulse" />
            </div>
          </div>
        </motion.div>

        {/* Context Card Skeleton */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-slate-200 animate-pulse" />
            <div className="w-36 h-6 bg-slate-200 rounded animate-pulse" />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="p-3 bg-slate-50 rounded-xl">
                <div className="w-16 h-3 bg-slate-200 rounded animate-pulse mb-2" />
                <div className="w-24 h-5 bg-slate-200 rounded animate-pulse" />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Assessment List Skeleton */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-5 h-5 bg-slate-200 rounded animate-pulse" />
            <div className="w-40 h-6 bg-slate-200 rounded animate-pulse" />
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.15 + i * 0.05 }}
                className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden"
              >
                {/* Card Header */}
                <div className="h-20 bg-gradient-to-r from-slate-200 to-slate-300 animate-pulse p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-white/30" />
                    <div className="space-y-2">
                      <div className="w-32 h-4 bg-white/40 rounded" />
                      <div className="w-24 h-3 bg-white/30 rounded" />
                    </div>
                  </div>
                </div>
                
                {/* Card Content */}
                <div className="p-4 space-y-3">
                  <div className="grid grid-cols-5 gap-2">
                    {[1, 2, 3, 4, 5].map((j) => (
                      <div key={j} className="p-2 bg-slate-50 rounded-lg">
                        <div className="w-8 h-5 bg-slate-200 rounded animate-pulse mx-auto mb-1" />
                        <div className="w-full h-2 bg-slate-200 rounded animate-pulse" />
                      </div>
                    ))}
                  </div>
                  
                  <div className="p-3 bg-slate-50 rounded-xl">
                    <div className="flex justify-between">
                      <div className="space-y-1">
                        <div className="w-24 h-3 bg-slate-200 rounded animate-pulse" />
                        <div className="w-32 h-6 bg-slate-200 rounded animate-pulse" />
                      </div>
                      <div className="space-y-1 text-right">
                        <div className="w-16 h-3 bg-slate-200 rounded animate-pulse ml-auto" />
                        <div className="w-12 h-5 bg-slate-200 rounded animate-pulse ml-auto" />
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Card Actions */}
                <div className="px-4 pb-4 flex gap-2">
                  <div className="flex-1 h-10 bg-slate-200 rounded-xl animate-pulse" />
                  <div className="w-10 h-10 bg-slate-100 rounded-xl animate-pulse" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Quick Actions Skeleton */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
          className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-slate-200 animate-pulse" />
            <div className="w-28 h-6 bg-slate-200 rounded animate-pulse" />
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="p-4 rounded-xl bg-slate-100 animate-pulse">
                <div className="flex flex-col items-center gap-2">
                  <div className="w-10 h-10 bg-slate-200 rounded-lg" />
                  <div className="w-16 h-3 bg-slate-200 rounded" />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Stats Footer Skeleton */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {[1, 2, 3, 4].map((i) => (
              <div key={i}>
                <div className="w-12 h-12 rounded-xl bg-slate-100 animate-pulse mx-auto mb-2" />
                <div className="w-8 h-8 bg-slate-200 rounded animate-pulse mx-auto mb-1" />
                <div className="w-20 h-3 bg-slate-200 rounded animate-pulse mx-auto" />
              </div>
            ))}
          </div>
        </motion.div>
      </main>
    </div>
  );
}
