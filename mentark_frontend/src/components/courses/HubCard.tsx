import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface HubCardProps {
    title: string;
    description?: string;
    href: string;
    accentColor?: string;
    index?: number;
}

export function HubCard({ title, description, href, accentColor = 'indigo', index = 0 }: HubCardProps) {
    const colorMap: Record<string, string> = {
        sky: 'hover:border-sky-500/50 hover:shadow-sky-500/20 group-hover:text-sky-400',
        emerald: 'hover:border-emerald-500/50 hover:shadow-emerald-500/20 group-hover:text-emerald-400',
        indigo: 'hover:border-indigo-500/50 hover:shadow-indigo-500/20 group-hover:text-indigo-400',
        rose: 'hover:border-rose-500/50 hover:shadow-rose-500/20 group-hover:text-rose-400',
        cyan: 'hover:border-cyan-500/50 hover:shadow-cyan-500/20 group-hover:text-cyan-400',
        fuchsia: 'hover:border-fuchsia-500/50 hover:shadow-fuchsia-500/20 group-hover:text-fuchsia-400',
        amber: 'hover:border-amber-500/50 hover:shadow-amber-500/20 group-hover:text-amber-400',
        violet: 'hover:border-violet-500/50 hover:shadow-violet-500/20 group-hover:text-violet-400',
        slate: 'hover:border-slate-500/50 hover:shadow-slate-500/20 group-hover:text-slate-400',
    };

    const borderClass = colorMap[accentColor] || colorMap.indigo;

    return (
        <Link href={href} className="block h-full">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`group relative h-full p-6 md:p-8 rounded-2xl border border-white/5 bg-white/5 backdrop-blur-sm transition-all duration-300 ${borderClass} hover:bg-white/10`}
            >
                <div className="flex flex-col h-full justify-between">
                    <div>
                        <h3 className="text-xl md:text-2xl font-bold text-white mb-2 group-hover:translate-x-1 transition-transform">
                            {title}
                        </h3>
                        {description && (
                            <p className="text-white/60 text-sm md:text-base leading-relaxed">
                                {description}
                            </p>
                        )}
                    </div>

                    <div className="mt-6 flex items-center text-sm font-medium text-white/40 group-hover:text-white transition-colors">
                        <span>Explore</span>
                        <ArrowRight className="w-4 h-4 ml-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                    </div>
                </div>
            </motion.div>
        </Link>
    );
}
