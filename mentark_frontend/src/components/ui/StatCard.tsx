"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  icon: LucideIcon;
  value: string;
  label: string;
  gradient: string;
  delay?: number;
}

export default function StatCard({
  icon: Icon,
  value,
  label,
  gradient,
  delay = 0,
}: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      className="text-center"
    >
      <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${gradient} mb-4 shadow-lg`}>
        <Icon className="h-8 w-8 text-white" />
      </div>
      <div className="text-4xl font-bold text-slate-900 mb-2">{value}</div>
      <div className="text-slate-600 font-medium">{label}</div>
    </motion.div>
  );
}
