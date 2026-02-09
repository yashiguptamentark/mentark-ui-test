"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface InsightCardProps {
    title: string;
    children: React.ReactNode;
    className?: string;
    delay?: number;
    accentColor?: string;
}

export default function InsightCard({ title, children, className, delay = 0, accentColor = "indigo" }: InsightCardProps) {

    const getAccentClass = () => {
        switch (accentColor) {
            case "indigo": return "border-indigo-100 group-hover:border-indigo-400 group-hover:shadow-indigo-100/50";
            case "blue": return "border-blue-100 group-hover:border-blue-400 group-hover:shadow-blue-100/50";
            case "rose": return "border-rose-100 group-hover:border-rose-400 group-hover:shadow-rose-100/50";
            case "teal": return "border-teal-100 group-hover:border-teal-400 group-hover:shadow-teal-100/50";
            case "violet": return "border-violet-100 group-hover:border-violet-400 group-hover:shadow-violet-100/50";
            case "emerald": return "border-emerald-100 group-hover:border-emerald-400 group-hover:shadow-emerald-100/50";
            case "green": return "border-green-100 group-hover:border-green-400 group-hover:shadow-green-100/50";
            case "slate": return "border-slate-100 group-hover:border-slate-400 group-hover:shadow-slate-100/50";
            case "orange": return "border-orange-100 group-hover:border-orange-400 group-hover:shadow-orange-100/50";
            case "cyan": return "border-cyan-100 group-hover:border-cyan-400 group-hover:shadow-cyan-100/50";
            case "pink": return "border-pink-100 group-hover:border-pink-400 group-hover:shadow-pink-100/50";
            case "fuchsia": return "border-fuchsia-100 group-hover:border-fuchsia-400 group-hover:shadow-fuchsia-100/50";
            case "lime": return "border-lime-100 group-hover:border-lime-400 group-hover:shadow-lime-100/50";
            case "sky": return "border-sky-100 group-hover:border-sky-400 group-hover:shadow-sky-100/50";
            case "amber": return "border-amber-100 group-hover:border-amber-400 group-hover:shadow-amber-100/50";
            default: return "border-gray-100 group-hover:border-gray-400 group-hover:shadow-gray-100/50";
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay }}
            className={cn(
                "group relative overflow-hidden rounded-2xl border bg-white/60 p-6 backdrop-blur-md transition-all hover:shadow-lg hover:bg-white/80",
                getAccentClass(),
                className
            )}
        >
            <div className="relative z-10">
                <h3 className={cn("mb-4 text-xs font-semibold uppercase tracking-wider text-gray-400",
                    accentColor === "indigo" && "text-indigo-500",
                    accentColor === "blue" && "text-blue-500",
                    accentColor === "rose" && "text-rose-500",
                    accentColor === "teal" && "text-teal-500",
                    accentColor === "violet" && "text-violet-500",
                    accentColor === "emerald" && "text-emerald-500",
                    accentColor === "green" && "text-green-500",
                    accentColor === "slate" && "text-slate-500",
                    accentColor === "orange" && "text-orange-500",
                    accentColor === "cyan" && "text-cyan-500",
                    accentColor === "pink" && "text-pink-500",
                    accentColor === "fuchsia" && "text-fuchsia-500",
                    accentColor === "lime" && "text-lime-500",
                    accentColor === "sky" && "text-sky-500",
                    accentColor === "amber" && "text-amber-500",
                )}>
                    {title}
                </h3>
                <div className="text-gray-700 leading-relaxed space-y-3">
                    {children}
                </div>
            </div>

            {/* Subtle Gradient Glow on Hover */}
            <div className={cn("absolute -right-20 -top-20 h-40 w-40 rounded-full blur-3xl transition-opacity opacity-0 group-hover:opacity-20",
                accentColor === "indigo" && "bg-indigo-400",
                accentColor === "blue" && "bg-blue-400",
                accentColor === "rose" && "bg-rose-400",
                accentColor === "teal" && "bg-teal-400",
                accentColor === "violet" && "bg-violet-400",
                accentColor === "emerald" && "bg-emerald-400",
                accentColor === "green" && "bg-green-400",
                accentColor === "slate" && "bg-slate-400",
                accentColor === "orange" && "bg-orange-400",
                accentColor === "cyan" && "bg-cyan-400",
                accentColor === "pink" && "bg-pink-400",
                accentColor === "fuchsia" && "bg-fuchsia-400",
                accentColor === "lime" && "bg-lime-400",
                accentColor === "sky" && "bg-sky-400",
                accentColor === "amber" && "bg-amber-400",
            )} />

        </motion.div>
    );
}
