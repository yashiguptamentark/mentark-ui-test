"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import Image from "next/image";

interface TestimonialCardProps {
  quote: string;
  author: string;
  role: string;
  image?: string;
  delay?: number;
}

export default function TestimonialCard({
  quote,
  author,
  role,
  image,
  delay = 0,
}: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      className="bg-white rounded-3xl p-8 border border-slate-200 shadow-lg hover:shadow-xl transition-all"
    >
      <Quote className="h-8 w-8 text-[var(--color-electric)] mb-4" />
      <p className="text-slate-700 mb-6 leading-relaxed text-lg">{quote}</p>
      <div className="flex items-center gap-4">
        {image && (
          <div className="relative w-12 h-12 rounded-full overflow-hidden">
            <Image
              src={image}
              alt={author}
              fill
              className="object-cover"
            />
          </div>
        )}
        <div>
          <div className="font-semibold text-slate-900">{author}</div>
          <div className="text-sm text-slate-600">{role}</div>
        </div>
      </div>
    </motion.div>
  );
}
