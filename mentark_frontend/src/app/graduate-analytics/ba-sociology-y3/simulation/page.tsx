'use client';

/**
 * BA SOCIOLOGY YEAR 3 - SIMULATION VIEWER PAGE
 * 
 * Year 3 context: Execution and transition
 */

import React, { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import {
  Loader2,
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Clock,
  Target,
  AlertTriangle,
  CheckCircle2,
  MessageSquare,
  Zap,
  RefreshCw,
  Users,
  Briefcase,
  GraduationCap,
  Building,
  Shield,
} from 'lucide-react';
import { BASocY3Analytics, BASocY3CategoryId, BASocY3Simulation } from '@/lib/analytics/ba-sociology-y3/types';
import { BA_SOC_Y3_SIMULATIONS } from '@/lib/analytics/ba-sociology-y3/content';

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

function getCategoryIcon(categoryId: BASocY3CategoryId) {
  switch (categoryId) {
    case 'msw_application': return <Users className="w-6 h-6" />;
    case 'mba_hr_application': return <Briefcase className="w-6 h-6" />;
    case 'ma_application': return <GraduationCap className="w-6 h-6" />;
    case 'upsc_fulltime': return <Building className="w-6 h-6" />;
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

// ============================================================================
// ACCORDION COMPONENT
// ============================================================================

interface AccordionProps {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

function Accordion({ title, icon, children, defaultOpen = false }: AccordionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors"
      >
        <div className="flex items-center gap-3">
          {icon}
          <span className="font-semibold text-slate-800">{title}</span>
        </div>
        {isOpen ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
      </button>
      {isOpen && <div className="px-6 pb-6 border-t border-slate-100">{children}</div>}
    </div>
  );
}

// ============================================================================
// TIMELINE CAROUSEL
// ============================================================================

interface TimelineCarouselProps {
  slides: BASocY3Simulation['slides'];
  gradient: string;
}

function TimelineCarousel({ slides, gradient }: TimelineCarouselProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  return (
    <div className="relative">
      <div className={`bg-gradient-to-r ${gradient} rounded-xl p-6 text-white min-h-[200px]`}>
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-medium bg-white/20 px-3 py-1 rounded-full">
            {slides[currentSlide].year_range}
          </span>
          <div className="flex gap-1">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`w-2 h-2 rounded-full transition-colors ${idx === currentSlide ? 'bg-white' : 'bg-white/40'}`}
              />
            ))}
          </div>
        </div>
        <h3 className="text-xl font-bold mb-3">{slides[currentSlide].title}</h3>
        <p className="text-white/90 leading-relaxed">{slides[currentSlide].content}</p>
      </div>
      
      <div className="flex justify-between mt-4">
        <button
          onClick={() => setCurrentSlide(Math.max(0, currentSlide - 1))}
          disabled={currentSlide === 0}
          className="px-4 py-2 bg-white rounded-lg shadow-sm border border-slate-200 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-50"
        >
          <ArrowLeft className="w-4 h-4" /> Previous
        </button>
        <button
          onClick={() => setCurrentSlide(Math.min(slides.length - 1, currentSlide + 1))}
          disabled={currentSlide === slides.length - 1}
          className="px-4 py-2 bg-white rounded-lg shadow-sm border border-slate-200 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-50"
        >
          Next <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

// ============================================================================
// PHASE SECTION
// ============================================================================

interface PhaseSectionProps {
  phase: BASocY3Simulation['decision_phase'];
  gradient: string;
}

function PhaseSection({ phase, gradient }: PhaseSectionProps) {
  return (
    <div className="pt-4">
      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-slate-50 rounded-lg p-4">
          <h4 className="font-medium text-slate-700 mb-3 flex items-center gap-2">
            <Target className="w-4 h-4 text-slate-500" /> Activities
          </h4>
          <ul className="space-y-2">
            {phase.activities.map((activity, idx) => (
              <li key={idx} className="text-sm text-slate-600 flex items-start gap-2">
                <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${gradient} mt-2 flex-shrink-0`} />
                {activity}
              </li>
            ))}
          </ul>
        </div>
        
        <div className="bg-green-50 rounded-lg p-4">
          <h4 className="font-medium text-green-700 mb-3 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" /> Goals
          </h4>
          <ul className="space-y-2">
            {phase.goals.map((goal, idx) => (
              <li key={idx} className="text-sm text-green-800 flex items-start gap-2">
                <CheckCircle2 className="w-3 h-3 mt-1 flex-shrink-0" />
                {goal}
              </li>
            ))}
          </ul>
        </div>
        
        <div className="bg-amber-50 rounded-lg p-4">
          <h4 className="font-medium text-amber-700 mb-3 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" /> Challenges
          </h4>
          <ul className="space-y-2">
            {phase.challenges.map((challenge, idx) => (
              <li key={idx} className="text-sm text-amber-800 flex items-start gap-2">
                <AlertTriangle className="w-3 h-3 mt-1 flex-shrink-0" />
                {challenge}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN CONTENT COMPONENT
// ============================================================================

function SimulationContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [analytics, setAnalytics] = useState<BASocY3Analytics | null>(null);
  const [loading, setLoading] = useState(true);
  
  const categoryId = searchParams.get('category') as BASocY3CategoryId | null;
  
  useEffect(() => {
    const stored = sessionStorage.getItem('ba-sociology-y3-analytics');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setAnalytics(parsed.analytics || parsed);
      } catch (e) {
        console.error('Failed to parse stored analytics', e);
      }
    }
    setLoading(false);
  }, []);
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-teal-500 mx-auto mb-4" />
          <p className="text-slate-600">Loading simulation...</p>
        </div>
      </div>
    );
  }
  
  if (!categoryId || !BA_SOC_Y3_SIMULATIONS[categoryId]) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="text-center">
          <AlertTriangle className="h-12 w-12 text-amber-500 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-slate-800 mb-2">Invalid Path</h2>
          <p className="text-slate-600 mb-4">Please select a valid execution path.</p>
          <button
            onClick={() => router.push('/graduate-analytics/results/ba-sociology-y3')}
            className="px-4 py-2 bg-teal-500 text-white rounded-lg hover:bg-teal-600"
          >
            Back to Results
          </button>
        </div>
      </div>
    );
  }
  
  const simulation = BA_SOC_Y3_SIMULATIONS[categoryId];
  const gradient = getCategoryGradient(categoryId);
  const categoryResult = analytics?.categories.find(c => c.category_id === categoryId);
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => router.push('/graduate-analytics/results/ba-sociology-y3')}
          className="mb-6 flex items-center gap-2 text-slate-600 hover:text-slate-800 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Results
        </button>
        
        {/* Header */}
        <div className={`bg-gradient-to-r ${gradient} rounded-xl p-6 text-white mb-8 shadow-lg`}>
          <div className="flex items-center gap-3 mb-4">
            {getCategoryIcon(categoryId)}
            <div>
              <h1 className="text-2xl font-bold">{simulation.title}</h1>
              {categoryResult && (
                <p className="text-white/80 text-sm">
                  Your readiness: {categoryResult.score}/100 ({categoryResult.alignment})
                </p>
              )}
            </div>
          </div>
          <p className="text-white/90">
            Year 3 is execution time. This simulation shows how to navigate applications, 
            entrances, and transitions for this path.
          </p>
        </div>
        
        {/* Timeline */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5 text-slate-500" /> Path Timeline
          </h2>
          <TimelineCarousel slides={simulation.slides} gradient={gradient} />
        </div>
        
        {/* Year 3 Phases */}
        <div className="space-y-4 mb-8">
          <Accordion 
            title={simulation.decision_phase.title}
            icon={<Zap className="w-5 h-5 text-amber-500" />}
            defaultOpen={true}
          >
            <PhaseSection phase={simulation.decision_phase} gradient={gradient} />
          </Accordion>
          
          <Accordion 
            title={simulation.application_phase.title}
            icon={<Target className="w-5 h-5 text-teal-500" />}
          >
            <PhaseSection phase={simulation.application_phase} gradient={gradient} />
          </Accordion>
          
          <Accordion 
            title={simulation.preparation_phase.title}
            icon={<CheckCircle2 className="w-5 h-5 text-blue-500" />}
          >
            <PhaseSection phase={simulation.preparation_phase} gradient={gradient} />
          </Accordion>
          
          <Accordion 
            title={simulation.transition_phase.title}
            icon={<ArrowRight className="w-5 h-5 text-purple-500" />}
          >
            <PhaseSection phase={simulation.transition_phase} gradient={gradient} />
          </Accordion>
        </div>
        
        {/* Year 3 Action Checklist */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 mb-8">
          <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-teal-500" /> Year 3 Action Checklist
          </h3>
          <div className="grid md:grid-cols-2 gap-3">
            {simulation.year3_action_items.map((item, idx) => (
              <div key={idx} className="flex items-start gap-2 text-slate-600">
                <div className="w-5 h-5 rounded border border-slate-300 flex-shrink-0 mt-0.5" />
                <span className="text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>
        
        {/* Application Checklist */}
        <div className="bg-teal-50 rounded-xl p-6 border border-teal-200 mb-8">
          <h3 className="font-semibold text-teal-800 mb-4 flex items-center gap-2">
            <Target className="w-5 h-5" /> Application Checklist
          </h3>
          <div className="grid md:grid-cols-2 gap-2">
            {simulation.application_checklist.map((item, idx) => (
              <div key={idx} className="flex items-start gap-2 text-teal-900">
                <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span className="text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>
        
        {/* Backup Preparation */}
        <div className="bg-blue-50 rounded-xl p-6 border border-blue-200 mb-8">
          <h3 className="font-semibold text-blue-800 mb-4 flex items-center gap-2">
            <Shield className="w-5 h-5" /> Backup Preparation
          </h3>
          <ul className="space-y-2">
            {simulation.backup_preparation.map((item, idx) => (
              <li key={idx} className="text-sm text-blue-900 flex items-start gap-2">
                <ArrowRight className="w-3 h-3 mt-1 flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        
        {/* Pivot Points */}
        <div className="bg-purple-50 rounded-xl p-6 border border-purple-200 mb-8">
          <h3 className="font-semibold text-purple-800 mb-4 flex items-center gap-2">
            <RefreshCw className="w-5 h-5" /> {simulation.pivot_points.title}
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-sm font-medium text-purple-700 mb-2">Alternative Paths</h4>
              <ul className="space-y-2">
                {simulation.pivot_points.common_pivots.map((pivot, idx) => (
                  <li key={idx} className="text-sm text-purple-900 flex items-start gap-2">
                    <ArrowRight className="w-3 h-3 mt-1 flex-shrink-0" />
                    {pivot}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-medium text-purple-700 mb-2">Leverage Points</h4>
              <ul className="space-y-2">
                {simulation.pivot_points.leverage_points.map((point, idx) => (
                  <li key={idx} className="text-sm text-purple-900 flex items-start gap-2">
                    <Target className="w-3 h-3 mt-1 flex-shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        
        {/* Common Concerns */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 mb-8">
          <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-purple-500" /> Common Questions
          </h3>
          <div className="space-y-4">
            {simulation.common_concerns.map((concern, idx) => (
              <div key={idx} className="border-b border-slate-100 pb-4 last:border-0 last:pb-0">
                <h4 className="font-medium text-slate-800 mb-2">{concern.question}</h4>
                <p className="text-sm text-slate-600">{concern.answer}</p>
              </div>
            ))}
          </div>
        </div>
        
        {/* Reality Check */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-green-50 rounded-xl p-6 border border-green-200">
            <h3 className="font-semibold text-green-800 mb-4">Ideal Scenario</h3>
            <ul className="space-y-2">
              {simulation.reality_check.ideal_scenario.map((item, idx) => (
                <li key={idx} className="text-sm text-green-900 flex items-start gap-2">
                  <CheckCircle2 className="w-3 h-3 mt-1 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-amber-50 rounded-xl p-6 border border-amber-200">
            <h3 className="font-semibold text-amber-800 mb-4">Reality Check</h3>
            <ul className="space-y-2">
              {simulation.reality_check.reality_check.map((item, idx) => (
                <li key={idx} className="text-sm text-amber-900 flex items-start gap-2">
                  <AlertTriangle className="w-3 h-3 mt-1 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="text-sm text-amber-800 mt-4 font-medium">
              {simulation.reality_check.timeline_expectations}
            </p>
          </div>
        </div>
        
        {/* Success Redefined */}
        <div className={`bg-gradient-to-r ${gradient} rounded-xl p-6 text-white mb-8`}>
          <h3 className="font-semibold text-lg mb-4">{simulation.success_redefined.title}</h3>
          <ul className="space-y-2 mb-4">
            {simulation.success_redefined.definition.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2 text-white/95">
                <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
          <p className="text-white/80 text-sm italic">{simulation.success_redefined.timeline}</p>
        </div>
        
        {/* Parent Conversation */}
        <div className="bg-amber-50 rounded-xl p-6 border border-amber-200">
          <h3 className="font-semibold text-amber-800 mb-4 flex items-center gap-2">
            <MessageSquare className="w-5 h-5" /> {simulation.parent_conversation.title}
          </h3>
          <ul className="space-y-3">
            {simulation.parent_conversation.key_points.map((point, idx) => (
              <li key={idx} className="text-sm text-amber-900 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0 text-amber-600" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN PAGE WITH SUSPENSE
// ============================================================================

export default function BASociologyY3SimulationPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-teal-500 mx-auto mb-4" />
          <p className="text-slate-600">Loading simulation...</p>
        </div>
      </div>
    }>
      <SimulationContent />
    </Suspense>
  );
}


