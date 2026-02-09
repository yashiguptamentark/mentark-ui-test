'use client';

/**
 * BA SOCIOLOGY YEAR 1 - RESULTS PAGE
 * 
 * Displays analytics results with AI-enhanced sections.
 * Year 1 context: EXPLORATION, not decision.
 */

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Loader2, 
  ArrowRight, 
  CheckCircle2, 
  AlertTriangle,
  BookOpen,
  Users,
  Briefcase,
  GraduationCap,
  Building,
  Target,
  Lightbulb,
  MessageSquare,
  ExternalLink,
} from 'lucide-react';
import { BASocY1Analytics, BASocY1CategoryId, BASocY1CategoryResult } from '@/lib/analytics/ba-sociology-y1/types';
import { BASocY1AIDescriptions, CategoryInsight } from '@/lib/ai/baSocY1AILanguageLayer';
import { BACareerStimulationCTA } from '@/components/career-stimulation/BACareerStimulationCTA';

// ============================================================================
// TYPES
// ============================================================================

interface APIResponse {
  success: boolean;
  analytics: BASocY1Analytics;
  ai_descriptions: BASocY1AIDescriptions | null;
  metadata: {
    computed_at: string;
    signal_count: number;
    duration_ms: number;
  };
}

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

function getCategoryIcon(categoryId: BASocY1CategoryId) {
  switch (categoryId) {
    case 'social_work': return <Users className="w-5 h-5" />;
    case 'corporate_hr': return <Briefcase className="w-5 h-5" />;
    case 'research_academia': return <GraduationCap className="w-5 h-5" />;
    case 'civil_services': return <Building className="w-5 h-5" />;
  }
}

function getCategoryGradient(categoryId: BASocY1CategoryId) {
  switch (categoryId) {
    case 'social_work': return 'from-teal-500 to-cyan-600';
    case 'corporate_hr': return 'from-blue-500 to-indigo-600';
    case 'research_academia': return 'from-purple-500 to-pink-600';
    case 'civil_services': return 'from-orange-500 to-red-600';
  }
}

function getAlignmentBadge(alignment: 'strong' | 'moderate' | 'exploratory') {
  switch (alignment) {
    case 'strong':
      return <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-700">Strong Fit</span>;
    case 'moderate':
      return <span className="px-2 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-700">Worth Exploring</span>;
    case 'exploratory':
      return <span className="px-2 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-700">Exploratory</span>;
  }
}

// ============================================================================
// CATEGORY CARD COMPONENT
// ============================================================================

interface CategoryCardProps {
  category: BASocY1CategoryResult;
  aiInsight?: CategoryInsight;
  onExplore: () => void;
}

function CategoryCard({ category, aiInsight, onExplore }: CategoryCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow">
      {/* Header */}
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
      
      {/* Score Bar */}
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
      
      {/* AI Insight or Default Content */}
      <div className="p-4">
        {aiInsight ? (
          <div className="space-y-2">
            <p className="text-sm text-slate-700">{aiInsight.summary}</p>
            <p className="text-sm text-slate-600 italic">{aiInsight.why_this_might_fit}</p>
          </div>
        ) : (
          <div className="space-y-2">
            {category.why_fit.slice(0, 2).map((reason, idx) => (
              <div key={idx} className="flex items-start gap-2 text-sm text-slate-600">
                <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                <span>{reason}</span>
              </div>
            ))}
          </div>
        )}
        
        {/* Blockers Warning */}
        {category.blocked && (
          <div className="mt-3 p-2 bg-amber-50 rounded-lg border border-amber-200">
            <div className="flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-500 mt-0.5" />
              <div className="text-xs text-amber-700">
                <p className="font-medium">Consider this:</p>
                <p>{category.blocker_reasons[0]}</p>
              </div>
            </div>
          </div>
        )}
      </div>
      
      {/* Explore Button */}
      <div className="px-4 pb-4">
        <button
          onClick={onExplore}
          className={`w-full py-2 px-4 rounded-lg bg-gradient-to-r ${getCategoryGradient(category.category_id)} text-white font-medium text-sm flex items-center justify-center gap-2 hover:opacity-90 transition-opacity`}
        >
          Explore This Path
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN PAGE COMPONENT
// ============================================================================

export default function BASociologyY1ResultsPage() {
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

        const res = await fetch(`/api/analytics/ba-sociology-y1?user_id=${encodeURIComponent(storedUserId)}`);
        if (!res.ok) {
          const errData = await res.json();
          throw new Error(errData.error || 'Failed to fetch analytics');
        }

        const result: APIResponse = await res.json();
        setData(result);
        
        // Store for simulation page
        sessionStorage.setItem('ba-sociology-y1-analytics', JSON.stringify(result));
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
          <p className="text-slate-600">Analyzing your responses...</p>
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

  const handleExploreCategory = (categoryId: BASocY1CategoryId) => {
    router.push(`/graduate-analytics/ba-sociology-y1/simulation?category=${categoryId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">
            Your BA Sociology Year 1 Exploration Results
          </h1>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Year 1 is about exploration, not decisions. These results help you discover which paths 
            resonate with your interests and strengths.
          </p>
        </div>

        {/* AI Foundation Snapshot */}
        {ai_descriptions?.foundation_snapshot && (
          <div className="bg-gradient-to-r from-teal-500 to-cyan-600 rounded-xl p-6 text-white mb-8 shadow-lg">
            <div className="flex items-start gap-3">
              <Lightbulb className="w-6 h-6 flex-shrink-0 mt-1" />
              <div>
                <h2 className="font-semibold text-lg mb-2">Your Exploration Snapshot</h2>
                <p className="text-white/95">{ai_descriptions.foundation_snapshot}</p>
              </div>
            </div>
          </div>
        )}

        {/* Overview Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200">
            <div className="text-sm text-slate-500 mb-1">Top Orientation</div>
            <div className="font-semibold text-slate-800 capitalize">
              {analytics.top_category.replace('_', ' ')}
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200">
            <div className="text-sm text-slate-500 mb-1">Exploration Readiness</div>
            <div className="font-semibold text-slate-800 capitalize">
              {analytics.exploration_snapshot.exploration_readiness}
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200">
            <div className="text-sm text-slate-500 mb-1">Foundation Status</div>
            <div className="font-semibold text-slate-800 capitalize">
              {analytics.foundation_readiness.readiness_band}
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200">
            <div className="text-sm text-slate-500 mb-1">Foundation Score</div>
            <div className="font-semibold text-slate-800">
              {analytics.foundation_readiness.readiness_score}/100
            </div>
          </div>
        </div>

        {/* Primary Insight */}
        {ai_descriptions?.primary_insight && (
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 mb-8">
            <div className="flex items-start gap-3">
              <Target className="w-5 h-5 text-teal-500 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-slate-800 mb-2">Primary Direction</h3>
                <p className="text-slate-600">{ai_descriptions.primary_insight}</p>
              </div>
            </div>
          </div>
        )}

        {/* Career Path Categories */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-slate-800 mb-4 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-teal-500" />
            Career Paths to Explore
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

        {/* Interest Discovery */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Curiosity Areas */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-amber-500" />
              What Sparks Your Curiosity
            </h3>
            <ul className="space-y-2">
              {analytics.interest_discovery.curiosity_areas.map((area, idx) => (
                <li key={idx} className="flex items-start gap-2 text-slate-600">
                  <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Foundation Strengths */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
              <Target className="w-5 h-5 text-teal-500" />
              Your Strengths
            </h3>
            <ul className="space-y-2">
              {analytics.foundation_readiness.strengths.map((strength, idx) => (
                <li key={idx} className="flex items-start gap-2 text-slate-600">
                  <CheckCircle2 className="w-4 h-4 text-teal-500 mt-0.5 flex-shrink-0" />
                  <span>{strength}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Focus Areas */}
        {ai_descriptions?.focus_areas && (
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-100 mb-8">
            <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
              <Target className="w-5 h-5 text-purple-500" />
              Focus Areas for Rest of Year 1
            </h3>
            <div className="text-slate-700 whitespace-pre-line">
              {ai_descriptions.focus_areas}
            </div>
          </div>
        )}

        {/* Parent Conversation Section */}
        <div className="bg-amber-50 rounded-xl p-6 border border-amber-200 mb-8">
          <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-amber-600" />
            Talking Points for Parents
          </h3>
          <p className="text-sm text-amber-800 mb-4">
            Share these points to help your family understand your exploration journey:
          </p>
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
              Explore Further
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
            year={1}
            stream="sociology"
          />
        )}
      </div>
    </div>
  );
}


