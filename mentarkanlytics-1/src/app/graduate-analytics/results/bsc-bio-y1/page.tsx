"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Sparkles,
  Target,
  Brain,
  Zap,
  FlaskConical,
  BookOpen,
  GraduationCap,
  TrendingUp,
  Briefcase,
  DollarSign,
  Award,
  Microscope,
  Dna,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { BScBioY1Analytics } from "@/lib/analytics/bsc-bio-y1-analytics";
import { AnalyticsBarChart, GaugeChart } from "@/components/charts";

// =====================================================
// STRUCTURED DESCRIPTION COMPONENT
// =====================================================

interface StructuredDescriptionDisplayProps {
  structured: {
    what_this_means: string[];
    who_typically_shows_this: string[];
    what_it_typically_indicates: string[];
    what_to_be_mindful_of: string[];
    how_it_can_evolve: string[];
  };
  textColor?: string;
  bulletColor?: string;
  compact?: boolean;
}

function StructuredDescriptionDisplay({
  structured,
  textColor = "text-slate-700",
  bulletColor = "text-blue-500",
  compact = false,
}: StructuredDescriptionDisplayProps) {
  const sections = [
    { title: "What This Means", items: structured.what_this_means, bg: "bg-blue-50", text: "text-blue-800", bullet: "text-blue-500" },
    { title: "Who Typically Shows This", items: structured.who_typically_shows_this, bg: "bg-purple-50", text: "text-purple-800", bullet: "text-purple-500" },
    { title: "What It Typically Indicates", items: structured.what_it_typically_indicates, bg: "bg-cyan-50", text: "text-cyan-800", bullet: "text-cyan-500" },
    { title: "What to Be Mindful Of", items: structured.what_to_be_mindful_of, bg: "bg-amber-50", text: "text-amber-800", bullet: "text-amber-500" },
    { title: "How It Can Evolve", items: structured.how_it_can_evolve, bg: "bg-emerald-50", text: "text-emerald-800", bullet: "text-emerald-500" },
  ];

  return (
    <div className={`space-y-4 ${compact ? "text-sm" : ""}`}>
      {sections.map((section, idx) => (
        <div key={idx} className={`rounded-xl p-4 ${section.bg}`}>
          <h4 className={`font-semibold mb-2 ${section.text} ${compact ? "text-sm" : "text-base"}`}>
            {section.title}
          </h4>
          <ul className="space-y-1.5">
            {section.items?.map((item, itemIdx) => (
              <li key={itemIdx} className="flex items-start gap-2">
                <span className={`${section.bullet} mt-1.5 flex-shrink-0 text-xs`}>●</span>
                <span className={`${textColor} text-sm leading-relaxed whitespace-pre-wrap`}>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

// =====================================================
// ANALYTICS CARD COMPONENT
// =====================================================

interface AnalyticsCardProps {
  title: string;
  subtitle?: string;
  icon: React.ReactNode;
  value: number;
  band?: string;
  summary: string;
  structured?: any;
  color: string;
  gradient: string;
}

function AnalyticsCard({
  title,
  subtitle,
  icon,
  value,
  band,
  summary,
  structured,
  color,
  gradient,
}: AnalyticsCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden"
    >
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={`p-3 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center`}>
              {icon}
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">{title}</h2>
              {subtitle && <p className="text-slate-600 text-sm">{subtitle}</p>}
            </div>
          </div>
          {structured && (
            <button
              onClick={() => setExpanded(!expanded)}
              className="text-slate-400 hover:text-slate-600 transition-colors p-1"
            >
              {expanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </button>
          )}
        </div>

        {value > 0 && (
          <div className="mb-4">
            <GaugeChart
              value={value}
              max={100}
              label={title}
              color={value >= 70 ? '#10b981' : value >= 50 ? '#f59e0b' : '#ef4444'}
            />
          </div>
        )}

        {band && <p className={`text-lg font-medium text-${color}-600 mb-3 capitalize`}>{band}</p>}

        <div className="prose prose-slate max-w-none">
          <p className="text-slate-700 leading-relaxed whitespace-pre-wrap">
            {summary}
          </p>
        </div>

        {structured && !expanded && (
          <button
            onClick={() => setExpanded(true)}
            className={`mt-4 text-sm font-medium text-${color}-600 hover:underline flex items-center gap-1`}
          >
            View Detailed Analysis <ChevronDown size={14} />
          </button>
        )}
      </div>

      {expanded && structured && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="bg-slate-50 border-t border-slate-100 p-6"
        >
          <StructuredDescriptionDisplay structured={structured} />
          <button
            onClick={() => setExpanded(false)}
            className="mt-4 text-sm text-slate-500 hover:text-slate-700 font-medium flex items-center gap-1"
          >
            Show Less <ChevronUp size={14} />
          </button>
        </motion.div>
      )}
    </motion.div>
  );
}

export default function BScBioY1ResultsPage() {
  const router = useRouter();
  const [analyticsData, setAnalyticsData] = useState<{
    analytics: BScBioY1Analytics;
    ai_descriptions?: any;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    const storedUserId = sessionStorage.getItem("career-simulation-user-id");
    const storedContext = sessionStorage.getItem("graduate-context");

    let userId: string | null = null;

    if (storedUserId) {
      userId = storedUserId;
      setUserId(userId);
    }

    if (!userId) {
      setError("Missing user ID. Please start from the beginning.");
      setLoading(false);
      return;
    }

    const fetchAnalytics = async () => {
      try {
        const response = await fetch(
          `/api/analytics/bsc-bio?user_id=${userId}&academic_year=1`
        );

        if (!response.ok) {
          let errorMessage = "Failed to fetch analytics";
          try {
            const errorData = await response.json();
            errorMessage = errorData.error || errorMessage;
          } catch {
            errorMessage = response.statusText || errorMessage;
          }
          throw new Error(errorMessage);
        }

        const result = await response.json();
        setAnalyticsData(result.data);
      } catch (err) {
        console.error("Error fetching analytics:", err);
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="w-16 h-16 border-4 border-green-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-600 font-medium">Analyzing your biotechnology profile...</p>
        </motion.div>
      </div>
    );
  }

  if (error || !analyticsData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 to-orange-50 p-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center"
        >
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">⚠️</span>
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Error Loading Analytics</h2>
          <p className="text-slate-600 mb-6">{error}</p>
          <button
            onClick={() => router.push("/")}
            className="px-6 py-3 bg-green-500 text-white rounded-xl hover:bg-green-600 transition-colors"
          >
            Go Back Home
          </button>
        </motion.div>
      </div>
    );
  }

  const { analytics, ai_descriptions } = analyticsData;
  const { indices, career_clusters_preview, foundation_readiness, learning_recommendations } = analytics;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push("/graduate-analytics/questions")}
              className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Back</span>
            </button>
            <div className="flex items-center gap-3">
              <div className="text-2xl">🧬</div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">B.Sc Biotechnology - Year 1</h1>
                <p className="text-sm text-slate-600">Your Biotechnology Profile</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl">
                <Sparkles className="w-5 h-5" />
                <span className="font-semibold">{analytics.confidence_score}% Confidence</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Identity Clarity */}
        <div className="mb-8">
          <AnalyticsCard
            title="Identity Clarity"
            subtitle="Why you chose biotechnology"
            icon={<Target className="w-6 h-6 text-white" />}
            value={0} // No specific gauge for identity usually, or use context confidence
            summary={ai_descriptions?.identity_clarity?.summary || "Your choice reflects your unique journey into biotechnology."}
            structured={ai_descriptions?.identity_clarity?.structured}
            color="green"
            gradient="from-green-500 to-emerald-600"
            band={analytics.identity_clarity}
          />
        </div>

        {/* Lab Readiness */}
        <div className="mb-8">
          <AnalyticsCard
            title="Lab Readiness"
            subtitle="Your laboratory foundation"
            icon={<FlaskConical className="w-6 h-6 text-white" />}
            value={indices.lab_readiness_score}
            summary={ai_descriptions?.lab_readiness?.summary || "Your lab readiness shows your foundation for practical work."}
            structured={ai_descriptions?.lab_readiness?.structured}
            color="cyan"
            gradient="from-cyan-500 to-blue-600"
            band={analytics.lab_readiness}
          />
        </div>

        {/* Biological Thinking */}
        <div className="mb-8">
          <AnalyticsCard
            title="Biological Thinking"
            subtitle="Understanding biological processes"
            icon={<Dna className="w-6 h-6 text-white" />}
            value={indices.biological_thinking_score}
            summary={ai_descriptions?.biological_thinking?.summary || "Your biological thinking shows how you understand life sciences."}
            structured={ai_descriptions?.biological_thinking?.structured}
            color="purple"
            gradient="from-purple-500 to-pink-600"
            band={analytics.biological_thinking}
          />
        </div>

        {/* Learning & Career Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <AnalyticsCard
            title="Learning Orientation"
            icon={<BookOpen className="w-5 h-5 text-white" />}
            value={0}
            summary={`Primary Style: ${learning_recommendations.primary_style}. ${ai_descriptions?.learning_orientation?.summary || ''}`}
            structured={ai_descriptions?.learning_orientation?.structured}
            color="blue"
            gradient="from-blue-500 to-indigo-600"
            band={analytics.learning_orientation}
          />

          <AnalyticsCard
            title="Career Awareness"
            icon={<GraduationCap className="w-5 h-5 text-white" />}
            value={indices.career_clarity}
            summary={ai_descriptions?.career_awareness?.summary || "Your career awareness assessment."}
            structured={ai_descriptions?.career_awareness?.structured}
            color="indigo"
            gradient="from-indigo-500 to-purple-600"
            band={analytics.career_awareness}
          />
        </div>

        {/* Financial & Resilience Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <AnalyticsCard
            title="Financial Reality"
            icon={<DollarSign className="w-5 h-5 text-white" />}
            value={100 - indices.financial_pressure_index}
            summary={ai_descriptions?.financial_reality?.summary || "Your financial reality assessment."}
            structured={ai_descriptions?.financial_reality?.structured}
            color="yellow"
            gradient="from-yellow-500 to-orange-600"
            band={analytics.financial_reality}
          />

          <AnalyticsCard
            title="Resilience & Persistence"
            icon={<TrendingUp className="w-5 h-5 text-white" />}
            value={0}
            summary={ai_descriptions?.resilience_persistence?.summary || "Your resilience assessment."}
            structured={ai_descriptions?.resilience_persistence?.structured}
            color="emerald"
            gradient="from-emerald-500 to-teal-600"
            band={analytics.resilience_persistence}
          />
        </div>

        {/* Foundation Strength */}
        <div className="mb-8">
          <AnalyticsCard
            title="Foundation Strength"
            subtitle="Overall readiness assessment"
            icon={<Award className="w-6 h-6 text-white" />}
            value={foundation_readiness.score}
            summary={ai_descriptions?.foundation_strength?.summary || analytics.foundation_strength}
            structured={ai_descriptions?.foundation_strength?.structured}
            color="teal"
            gradient="from-teal-500 to-cyan-600"
            band={foundation_readiness.band}
          />

          {/* Static Details for Foundation Strength */}
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-200 mt-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-semibold text-slate-900 mb-2">Strengths</h4>
                <ul className="list-disc list-inside text-slate-600 space-y-1">
                  {foundation_readiness.strengths.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-2">Priority Areas</h4>
                <ul className="list-disc list-inside text-slate-600 space-y-1">
                  {foundation_readiness.priority_areas.map((a, i) => (
                    <li key={i}>{a}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Career Clusters Preview */}
        {career_clusters_preview.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mb-8"
          >
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200">
              <h3 className="text-xl font-bold text-slate-900 mb-4">Career Clusters Preview</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {career_clusters_preview.slice(0, 4).map((cluster, i) => (
                  <div key={i} className="p-4 bg-slate-50 rounded-xl">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-slate-900">{cluster.name}</span>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${cluster.band === 'high' ? 'bg-green-100 text-green-700' :
                        cluster.band === 'moderate' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-slate-100 text-slate-700'
                        }`}>
                        {cluster.fit_score}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.section>
        )}
      </div>
    </div>
  );
}



