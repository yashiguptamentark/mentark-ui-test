import { motion } from "framer-motion";

export interface StructuredDescription {
    what_this_means: string[];
    who_typically_shows_this: string[];
    what_it_typically_indicates: string[];
    what_to_be_mindful_of: string[];
    how_it_can_evolve: string[];
}

interface StructuredDescriptionDisplayProps {
    structured: StructuredDescription;
    textColor?: string;
    bulletColor?: string;
    compact?: boolean;
}

export function StructuredDescriptionDisplay({
    structured,
    textColor = "text-slate-700",
    bulletColor = "text-slate-600",
    compact = false,
}: StructuredDescriptionDisplayProps) {
    const sections = [
        { key: 'what_this_means' as const, label: 'What This Means', icon: '💡' },
        { key: 'who_typically_shows_this' as const, label: 'Who Typically Shows This', icon: '👥' },
        { key: 'what_it_typically_indicates' as const, label: 'What It Typically Indicates', icon: '📊' },
        { key: 'what_to_be_mindful_of' as const, label: 'What to Be Mindful Of', icon: '⚠️' },
        { key: 'how_it_can_evolve' as const, label: 'How It Can Evolve', icon: '🔄' },
    ];

    return (
        <div className={compact ? "space-y-3" : "space-y-4"}>
            {sections.map((section, idx) => {
                const items = structured[section.key];
                if (!items || items.length === 0) return null;

                return (
                    <motion.div
                        key={section.key}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-4 border border-slate-200"
                    >
                        <div className="flex items-center gap-2 mb-2">
                            <span className="text-lg">{section.icon}</span>
                            <h5 className="font-semibold text-slate-900 text-sm">{section.label}</h5>
                        </div>
                        <ul className="space-y-1.5">
                            {items.map((item, itemIdx) => (
                                <li key={itemIdx} className="flex items-start gap-2">
                                    <span className={`${bulletColor} mt-1.5 text-xs`}>•</span>
                                    <span className={`${textColor} text-sm leading-relaxed flex-1`}>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                );
            })}
        </div>
    );
}
