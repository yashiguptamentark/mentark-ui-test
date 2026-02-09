"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, Home, Search, AlertCircle } from "lucide-react";

export default function NotFound() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-[#fafafa] flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-blue-50/50 rounded-full blur-3xl mix-blend-multiply opacity-70" />
        <div className="absolute bottom-[-10%] left-[-5%] w-96 h-96 bg-indigo-50/50 rounded-full blur-3xl mix-blend-multiply opacity-70" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" as any }}
        className="max-w-lg w-full text-center relative z-10"
      >
        {/* Icon Abstract */}
        <motion.div
          initial={{ scale: 0.8, rotate: -10 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{
            type: "spring",
            stiffness: 200,
            damping: 15,
            delay: 0.1
          }}
          className="w-24 h-24 bg-white rounded-3xl shadow-xl shadow-slate-200/50 flex items-center justify-center mx-auto mb-8 border border-slate-100"
        >
          <div className="relative">
            <Search className="w-10 h-10 text-slate-400" />
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.4 }}
              className="absolute -top-1 -right-1 bg-amber-400 text-white w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shadow-sm"
            >
              ?
            </motion.div>
          </div>
        </motion.div>

        <h1 className="text-8xl font-black text-slate-900 tracking-tighter mb-2 opacity-10">
          404
        </h1>

        <div className="-mt-12 mb-8 relative">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-3">
            Page not found
          </h2>
          <p className="text-slate-500 text-lg leading-relaxed max-w-sm mx-auto">
            Sorry, we couldn&apos;t find the page you&apos;re looking for. It might have been moved or doesn&apos;t exist.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={() => router.back()}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-white text-slate-700 font-semibold rounded-xl border border-slate-200 hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Go Back</span>
          </button>

          <Link
            href="/"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-slate-900 text-white font-semibold rounded-xl hover:bg-slate-800 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            <Home className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-100">
          <div className="inline-flex items-center gap-2 text-sm text-slate-400 bg-slate-50 px-4 py-2 rounded-full">
            <AlertCircle className="w-4 h-4" />
            <span>Need help? <Link href="/contact" className="text-slate-600 hover:text-slate-900 font-medium ml-0.5 underline decoration-slate-300 underline-offset-2">Contact Support</Link></span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}