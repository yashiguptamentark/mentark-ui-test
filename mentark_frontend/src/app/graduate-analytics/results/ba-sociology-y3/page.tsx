'use client';

/**
 * BA SOCIOLOGY YEAR 3 - RESULTS PAGE
 * 
 * Year 3 context: Decision support and transition readiness
 */

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Loader2, 
  ArrowRight, 
  CheckCircle2, 
  AlertTriangle,
  Target,
  Lightbulb,
  MessageSquare,
  ExternalLink,
  Clock,
  Zap,
  Shield,
  Users,
  Briefcase,
  GraduationCap,
  Building,
} from 'lucide-react';
import { BASocY3Analytics, BASocY3CategoryId, BASocY3CategoryResult } from '@/lib/analytics/ba-sociology-y3/types';
import { BASocY3AIDescriptions, CategoryInsight } from '@/lib/ai/baSocY3AILanguageLayer';
import { BACareerStimulationCTA } from '@/components/career-stimulation/BACareerStimulationCTA';

// ============================================================================
// TYPES
// ============================================================================

interface APIResponse {
  success: boolean;
  analytics: BASocY3Analytics;
  ai_descriptions: BASocY3AIDescriptions | null;
  metadata: {
    computed_at: string;
    signal_count: number;
    duration_ms: number;
  };
}

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

function getCategoryIcon(categoryId: BASocY3CategoryId) {
  switch (categoryId) {
    case 'msw_application': return <Users className="w-5 h-5" />;
    case 'mba_hr_application': return <Briefcase className="w-5 h-5" />;
    case 'ma_application': return <GraduationCap className="w-5 h-5" />;
    case 'upsc_fulltime': return <Building className="w-5 h-5" />;
  }
}

function getCategoryGradient(categoryId: BASocY3CategoryId) {
  switch (categoryId) {
    case 'msw_application': return 'from-teal-500 to-cyan-600';
    case 'mba_hr_application': return 'from-blue-500 to-indigo-600';
    case 'ma_application': return 'from-purple-500 to-pink-600';
    case 'upsc_fulltime': return 'from-orange-500 to-red-600';
  }
}

function getAlignmentBadge(alignment: 'strong' | 'moderate' | 'exploratory') {
  switch (alignment) {
    case 'strong':
      return <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-700">Ready</span>;
    case 'moderate':
      return <span className="px-2 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-700">Preparing</span>;
    case 'exploratory':
      return <span className="px-2 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-700">Considering</span>;
  }
}

// ============================================================================
// CATEGORY CARD COMPONENT
// ============================================================================

interface CategoryCardProps {
  category: BASocY3CategoryResult;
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
          <span className="text-slate-600">Readiness Score</span>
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
            <p className="text-sm text-slate-600 font-medium">Next: {aiInsight.next_step}</p>
          </div>
        ) : (
          <div className="space-y-2">
            {category.next_6_months_actions?.slice(0, 2).map((action, idx) => (
              <div key={idx} className="flex items-start gap-2 text-sm text-slate-600">
                <ArrowRight className="w-4 h-4 text-teal-500 mt-0.5 flex-shrink-0" />
                <span>{action}</span>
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
          View Execution Plan
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN PAGE COMPONENT
// ============================================================================

export default function BASociologyY3ResultsPage() {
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

        const res = await fetch(`/api/analytics/ba-sociology-y3?user_id=${encodeURIComponent(storedUserId)}`);
        if (!res.ok) {
          const errData = await res.json();
          throw new Error(errData.error || 'Failed to fetch analytics');
        }

        const result: APIResponse = await res.json();
        setData(result);
        sessionStorage.setItem('ba-sociology-y3-analytics', JSON.stringify(result));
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
          <p className="text-slate-600">Analyzing your final year status...</p>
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

  const handleExploreCategory = (categoryId: BASocY3CategoryId) => {
    router.push(`/graduate-analytics/ba-sociology-y3/simulation?category=${categoryId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">
            Your BA Sociology Year 3 Analysis
          </h1>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Final year — this is execution time. Applications, entrances, and transitions.
            Your 3 years of preparation lead to decisions now.
          </p>
        </div>

        {/* AI Decision Snapshot */}
        {ai_descriptions?.decision_snapshot && (
          <div className="bg-gradient-to-r from-teal-500 to-cyan-600 rounded-xl p-6 text-white mb-8 shadow-lg">
            <div className="flex items-start gap-3">
              <Zap className="w-6 h-6 flex-shrink-0 mt-1" />
              <div>
                <h2 className="font-semibold text-lg mb-2">Your Decision Status</h2>
                <p className="text-white/95">{ai_descriptions.decision_snapshot}</p>
              </div>
            </div>
          </div>
        )}

        {/* Overview Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200">
            <div className="text-sm text-slate-500 mb-1">Primary Path</div>
            <div className="font-semibold text-slate-800 capitalize">
              {analytics.top_category.replace(/_/g, ' ')}
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200">
            <div className="text-sm text-slate-500 mb-1">Decision Status</div>
            <div className="font-semibold text-slate-800 capitalize">
              {analytics.decision_support.decision_status}
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200">
            <div className="text-sm text-slate-500 mb-1">Transition Readiness</div>
            <div className="font-semibold text-slate-800 capitalize">
              {analytics.transition_readiness.readiness_band}
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200">
            <div className="text-sm text-slate-500 mb-1">Backup Plan</div>
            <div className="font-semibold text-slate-800">
              {analytics.action_plan.backup_activated ? '✅ Active' : '⚠️ Needs Work'}
            </div>
          </div>
        </div>

        {/* Action Guidance */}
        {ai_descriptions?.action_guidance && (
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 mb-8">
            <div className="flex items-start gap-3">
              <Target className="w-5 h-5 text-teal-500 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-slate-800 mb-2">Immediate Action</h3>
                <p className="text-slate-600">{ai_descriptions.action_guidance}</p>
              </div>
            </div>
          </div>
        )}

        {/* Transition Assessment */}
        {ai_descriptions?.transition_assessment && (
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-100 mb-8">
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-purple-500 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-slate-800 mb-2">Transition Assessment</h3>
                <p className="text-slate-600">{ai_descriptions.transition_assessment}</p>
                <p className="text-sm text-purple-700 mt-2 font-medium">
                  Timeline: {analytics.transition_readiness.application_timeline}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Career Paths */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-slate-800 mb-4 flex items-center gap-2">
            <Target className="w-5 h-5 text-teal-500" />
            Year 3 Execution Paths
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

        {/* Decision Support & Gaps */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-amber-500" />
              Decision Drivers
            </h3>
            <ul className="space-y-2">
              {analytics.decision_support.decision_drivers.map((driver, idx) => (
                <li key={idx} className="flex items-start gap-2 text-slate-600">
                  <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>{driver}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-500" />
              Gaps to Close
            </h3>
            <ul className="space-y-2">
              {analytics.transition_readiness.gaps_to_close.map((gap, idx) => (
                <li key={idx} className="flex items-start gap-2 text-slate-600">
                  <AlertTriangle className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                  <span>{gap}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Action Plan */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 mb-8">
          <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
            <Zap className="w-5 h-5 text-teal-500" />
            Your Action Plan
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <h4 className="text-sm font-medium text-teal-700 mb-2">⚡ Immediate (1-2 months)</h4>
              {analytics.action_plan.immediate_actions.map((action, idx) => (
                <p key={idx} className="text-sm text-slate-600 mb-1">• {action}</p>
              ))}
            </div>
            <div>
              <h4 className="text-sm font-medium text-blue-700 mb-2">📅 This Semester</h4>
              {analytics.action_plan.next_semester_actions.map((action, idx) => (
                <p key={idx} className="text-sm text-slate-600 mb-1">• {action}</p>
              ))}
            </div>
            <div>
              <h4 className="text-sm font-medium text-purple-700 mb-2">🎓 Post-Graduation</h4>
              <p className="text-sm text-slate-600">{analytics.action_plan.post_graduation_plan}</p>
              <div className={`mt-2 inline-block px-2 py-1 rounded text-xs ${analytics.action_plan.backup_activated ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                Backup: {analytics.action_plan.backup_activated ? 'Active' : 'Needs activation'}
              </div>
            </div>
          </div>
        </div>

        {/* Parent Conversation */}
        <div className="bg-amber-50 rounded-xl p-6 border border-amber-200 mb-8">
          <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-amber-600" />
            Year 3 Talking Points for Parents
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

        {/* Backup Routes */}
        <div className="bg-blue-50 rounded-xl p-6 border border-blue-200 mb-8">
          <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
            <Shield className="w-5 h-5 text-blue-600" />
            Backup Routes
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            {analytics.categories[0].backup_routes?.map((route, idx) => (
              <div key={idx} className="flex items-start gap-2 text-blue-900">
                <ArrowRight className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>{route}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Resource Links */}
        {ai_descriptions?.resource_searches && ai_descriptions.resource_searches.length > 0 && (
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 mb-8">
            <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
              <ExternalLink className="w-5 h-5 text-blue-500" />
              Year 3 Resources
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
            year={3}
            stream="sociology"
          />
        )}
      </div>
    </div>
  );
}


