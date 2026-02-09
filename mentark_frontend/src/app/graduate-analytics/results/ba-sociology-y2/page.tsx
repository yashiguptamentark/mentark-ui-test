'use client';

/**
 * BA SOCIOLOGY YEAR 2 - RESULTS PAGE
 * 
 * Year 2 context: Clarity Development & Foundation Building
 */

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Loader2, 
  ArrowRight, 
  CheckCircle2, 
  AlertTriangle,
  BookOpen,
  Target,
  Lightbulb,
  MessageSquare,
  ExternalLink,
  TrendingUp,
  Layers,
  Focus,
  GraduationCap,
  Briefcase,
  Building,
  Users,
} from 'lucide-react';
import { BASocY2Analytics, BASocY2CategoryId, BASocY2CategoryResult } from '@/lib/analytics/ba-sociology-y2/types';
import { BASocY2AIDescriptions, CategoryInsight } from '@/lib/ai/baSocY2AILanguageLayer';
import { BACareerStimulationCTA } from '@/components/career-stimulation/BACareerStimulationCTA';

// ============================================================================
// TYPES
// ============================================================================

interface APIResponse {
  success: boolean;
  analytics: BASocY2Analytics;
  ai_descriptions: BASocY2AIDescriptions | null;
  metadata: {
    computed_at: string;
    signal_count: number;
    duration_ms: number;
  };
}

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

function getCategoryIcon(categoryId: BASocY2CategoryId) {
  switch (categoryId) {
    case 'msw_track': return <Users className="w-5 h-5" />;
    case 'mba_hr_route': return <Briefcase className="w-5 h-5" />;
    case 'ma_research': return <GraduationCap className="w-5 h-5" />;
    case 'upsc_prep': return <Building className="w-5 h-5" />;
  }
}

function getCategoryGradient(categoryId: BASocY2CategoryId) {
  switch (categoryId) {
    case 'msw_track': return 'from-teal-500 to-cyan-600';
    case 'mba_hr_route': return 'from-blue-500 to-indigo-600';
    case 'ma_research': return 'from-purple-500 to-pink-600';
    case 'upsc_prep': return 'from-orange-500 to-red-600';
  }
}

function getAlignmentBadge(alignment: 'strong' | 'moderate' | 'exploratory') {
  switch (alignment) {
    case 'strong':
      return <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-700">Strong Fit</span>;
    case 'moderate':
      return <span className="px-2 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-700">Building</span>;
    case 'exploratory':
      return <span className="px-2 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-700">Exploratory</span>;
  }
}

// ============================================================================
// CATEGORY CARD COMPONENT
// ============================================================================

interface CategoryCardProps {
  category: BASocY2CategoryResult;
  aiInsight?: CategoryInsight;
  onExplore: () => void;
}

function CategoryCard({ category, aiInsight, onExplore }: CategoryCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow">
      <div className={`bg-gradient-to-r ${getCategoryGradient(category.category_id)} p-4 text-white`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {getCategoryIcon(category.category_id)}
            <h3 className="font-semibold">{category.label}</h3>
          </div>
          {getAlignmentBadge(category.alignment)}
        </div>
        <p className="text-sm text-white/90 mt-1">{category.one_liner}</p>
      </div>
      
      <div className="px-4 pt-3">
        <div className="flex justify-between text-sm mb-1">
          <span className="text-slate-600">Alignment Score</span>
          <span className="font-medium">{category.score}/100</span>
        </div>
        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
          <div 
            className={`h-full bg-gradient-to-r ${getCategoryGradient(category.category_id)} transition-all duration-500`}
            style={{ width: `${category.score}%` }}
          />
        </div>
      </div>
      
      <div className="p-4">
        {aiInsight ? (
          <div className="space-y-2">
            <p className="text-sm text-slate-700">{aiInsight.summary}</p>
            <p className="text-sm text-slate-600 italic">{aiInsight.foundation_focus}</p>
          </div>
        ) : (
          <div className="space-y-2">
            {category.clarity_indicators?.slice(0, 2).map((indicator, idx) => (
              <div key={idx} className="flex items-start gap-2 text-sm text-slate-600">
                <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                <span>{indicator}</span>
              </div>
            ))}
          </div>
        )}
        
        {category.blocked && (
          <div className="mt-3 p-2 bg-amber-50 rounded-lg border border-amber-200">
            <div className="flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-500 mt-0.5" />
              <div className="text-xs text-amber-700">
                <p className="font-medium">Consider:</p>
                <p>{category.blocker_reasons[0]}</p>
              </div>
            </div>
          </div>
        )}
      </div>
      
      <div className="px-4 pb-4">
        <button
          onClick={onExplore}
          className={`w-full py-2 px-4 rounded-lg bg-gradient-to-r ${getCategoryGradient(category.category_id)} text-white font-medium text-sm flex items-center justify-center gap-2 hover:opacity-90 transition-opacity`}
        >
          View Year 2 Plan
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN PAGE COMPONENT
// ============================================================================

export default function BASociologyY2ResultsPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<APIResponse | null>(null);
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    async function fetchAnalytics() {
      try {
        const storedUserId = sessionStorage.getItem('career-simulation-user-id');
        if (!storedUserId) {
          setError('No user session found. Please complete the assessment first.');
          setLoading(false);
          return;
        }

        setUserId(storedUserId);

        const res = await fetch(`/api/analytics/ba-sociology-y2?user_id=${encodeURIComponent(storedUserId)}`);
        if (!res.ok) {
          const errData = await res.json();
          throw new Error(errData.error || 'Failed to fetch analytics');
        }

        const result: APIResponse = await res.json();
        setData(result);
        sessionStorage.setItem('ba-sociology-y2-analytics', JSON.stringify(result));
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    }

    fetchAnalytics();
  }, []);

  if (loading || !data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-teal-500 mx-auto mb-4" />
          <p className="text-slate-600">Analyzing your Year 2 progress...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="text-center max-w-md">
          <AlertTriangle className="h-12 w-12 text-amber-500 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-slate-800 mb-2">Something went wrong</h2>
          <p className="text-slate-600 mb-4">{error}</p>
          <button
            onClick={() => router.push('/graduate-analytics/questions')}
            className="px-4 py-2 bg-teal-500 text-white rounded-lg hover:bg-teal-600"
          >
            Start Over
          </button>
        </div>
      </div>
    );
  }

  const { analytics, ai_descriptions } = data;

  const handleExploreCategory = (categoryId: BASocY2CategoryId) => {
    router.push(`/graduate-analytics/ba-sociology-y2/simulation?category=${categoryId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">
            Your BA Sociology Year 2 Analysis
          </h1>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Year 2 is about developing clarity and building foundation. 
            Your exploration should be narrowing toward focused preparation.
          </p>
        </div>

        {/* AI Clarity Snapshot */}
        {ai_descriptions?.clarity_snapshot && (
          <div className="bg-gradient-to-r from-teal-500 to-cyan-600 rounded-xl p-6 text-white mb-8 shadow-lg">
            <div className="flex items-start gap-3">
              <Focus className="w-6 h-6 flex-shrink-0 mt-1" />
              <div>
                <h2 className="font-semibold text-lg mb-2">Your Clarity Snapshot</h2>
                <p className="text-white/95">{ai_descriptions.clarity_snapshot}</p>
              </div>
            </div>
          </div>
        )}

        {/* Overview Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200">
            <div className="text-sm text-slate-500 mb-1">Primary Direction</div>
            <div className="font-semibold text-slate-800 capitalize">
              {analytics.top_category.replace('_', ' ')}
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200">
            <div className="text-sm text-slate-500 mb-1">Clarity Level</div>
            <div className="font-semibold text-slate-800 capitalize">
              {analytics.clarity_development.clarity_level.replace('_', ' ')}
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200">
            <div className="text-sm text-slate-500 mb-1">Foundation</div>
            <div className="font-semibold text-slate-800 capitalize">
              {analytics.foundation_strength.strength_band}
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200">
            <div className="text-sm text-slate-500 mb-1">Path Narrowing</div>
            <div className="font-semibold text-slate-800 capitalize">
              {analytics.path_narrowing.narrowing_status.replace('_', ' ')}
            </div>
          </div>
        </div>

        {/* Foundation Assessment */}
        {ai_descriptions?.foundation_assessment && (
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 mb-8">
            <div className="flex items-start gap-3">
              <Layers className="w-5 h-5 text-purple-500 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-slate-800 mb-2">Foundation Assessment</h3>
                <p className="text-slate-600">{ai_descriptions.foundation_assessment}</p>
              </div>
            </div>
          </div>
        )}

        {/* Path Narrowing Guidance */}
        {ai_descriptions?.path_narrowing_guidance && (
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-100 mb-8">
            <div className="flex items-start gap-3">
              <TrendingUp className="w-5 h-5 text-purple-500 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-slate-800 mb-2">Path Narrowing Guidance</h3>
                <p className="text-slate-600">{ai_descriptions.path_narrowing_guidance}</p>
                <p className="text-sm text-purple-700 mt-2 font-medium">
                  {analytics.path_narrowing.decision_timeline}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Career Path Categories */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-slate-800 mb-4 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-teal-500" />
            Year 2 Tracks
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {analytics.categories.map((category) => (
              <CategoryCard
                key={category.category_id}
                category={category}
                aiInsight={ai_descriptions?.category_insights?.[category.category_id]}
                onExplore={() => handleExploreCategory(category.category_id)}
              />
            ))}
          </div>
        </div>

        {/* Clarity Development */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-amber-500" />
              Clarity Signals
            </h3>
            <ul className="space-y-2">
              {analytics.clarity_development.clarity_signals.map((signal, idx) => (
                <li key={idx} className="flex items-start gap-2 text-slate-600">
                  <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>{signal}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
              <Target className="w-5 h-5 text-blue-500" />
              Questions to Resolve
            </h3>
            <ul className="space-y-2">
              {analytics.clarity_development.remaining_questions.map((question, idx) => (
                <li key={idx} className="flex items-start gap-2 text-slate-600">
                  <AlertTriangle className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                  <span>{question}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Foundation Building Checklist */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 mb-8">
          <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-teal-500" />
            Foundation Building Checklist
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <h4 className="text-sm font-medium text-green-700 mb-2">✅ Completed</h4>
              {analytics.foundation_strength.completed_foundations.map((item, idx) => (
                <p key={idx} className="text-sm text-slate-600 mb-1">• {item}</p>
              ))}
            </div>
            <div>
              <h4 className="text-sm font-medium text-yellow-700 mb-2">🔄 In Progress</h4>
              {analytics.foundation_strength.in_progress_foundations.map((item, idx) => (
                <p key={idx} className="text-sm text-slate-600 mb-1">• {item}</p>
              ))}
            </div>
            <div>
              <h4 className="text-sm font-medium text-red-700 mb-2">⚠️ Gaps to Address</h4>
              {analytics.foundation_strength.gaps_to_address.map((item, idx) => (
                <p key={idx} className="text-sm text-slate-600 mb-1">• {item}</p>
              ))}
            </div>
          </div>
        </div>

        {/* Parent Conversation */}
        <div className="bg-amber-50 rounded-xl p-6 border border-amber-200 mb-8">
          <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-amber-600" />
            Year 2 Talking Points for Parents
          </h3>
          <ul className="space-y-2">
            {analytics.parent_conversation_points.map((point, idx) => (
              <li key={idx} className="flex items-start gap-2 text-amber-900">
                <CheckCircle2 className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Resource Links */}
        {ai_descriptions?.resource_searches && ai_descriptions.resource_searches.length > 0 && (
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 mb-8">
            <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
              <ExternalLink className="w-5 h-5 text-blue-500" />
              Year 2 Resources
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              {ai_descriptions.resource_searches.map((search, idx) => (
                <a
                  key={idx}
                  href={`https://www.google.com/search?q=${encodeURIComponent(search.query)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors group"
                >
                  <div className="font-medium text-slate-800 group-hover:text-blue-600 flex items-center gap-2">
                    {search.query}
                    <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="text-sm text-slate-500">{search.context}</div>
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Career Stimulation CTA */}
        {userId && (
          <BACareerStimulationCTA
            userId={userId}
            year={2}
            stream="sociology"
          />
        )}
      </div>
    </div>
  );
}


