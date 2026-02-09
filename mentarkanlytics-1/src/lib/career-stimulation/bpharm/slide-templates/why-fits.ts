/**
 * Why This Fits You Slide Template
 * 
 * Purpose: Connect student profile to the path
 * Used in: All paths, typically as second slide
 */

export interface WhyFitsSlideContext {
  pathName: string;
  topClusters: string[];
  analyticsSignals: string; // Human-readable signal summary
  insightCards: Array<{ card_id: string; score: number; band: string }>;
  year: number;
}

export const whyFitsSlideTemplate = {
  type: 'why_fits' as const,
  heading: 'Why This Path Fits You',
  subheading: 'Your Profile Alignment',
  emoji: '🎯',
  
  buildPrompt(context: WhyFitsSlideContext): string {
    // Defensive: ensure insightCards is always an array, handle missing/undefined/null cases
    const cards = (context?.insightCards && Array.isArray(context.insightCards)) ? context.insightCards : [];
    const topInsights = cards.length > 0
      ? [...cards].sort((a, b) => b.score - a.score).slice(0, 3).map(card => `${card.card_id} (${card.band})`).join(', ')
      : 'exploring options';
    
    return `Explain why the ${context.pathName} path aligns with a B.Pharm Year ${context.year} student's profile.

STUDENT PROFILE:
- Top career clusters: ${context.topClusters && context.topClusters.length > 0 ? context.topClusters.join(', ') : 'exploring options'}
- Top insight cards: ${topInsights}
- Analytics signals: ${context.analyticsSignals}

PATH: ${context.pathName}

CRITICAL RULES:
- Use descriptive, pattern-based language, NOT prescriptive ("you should", "you must")
- Use phrases like "students with similar profiles often", "this path typically aligns with", "your profile indicates"
- Connect their specific profile to this path
- Explain WHY it fits (not just that it fits) using descriptive patterns
- Use their top clusters and insight cards as evidence
- Be specific about alignment points
- Use "you" language for personalization, but avoid directives
- No generic statements - personalize it
- India-specific context
- NO prescriptive language - describe patterns and alignment, not commands

COVER (200-250 words):
1. **Profile Match:** How YOUR top clusters (${context.topClusters && context.topClusters.length > 0 ? context.topClusters.join(', ') : 'your emerging interests'}) align with this path
2. **Insight Alignment:** How YOUR insight cards (${topInsights}) support this path
3. **Signal Connection:** Specific signals that match this path's characteristics
4. **Natural Fit:** Why this path feels natural for YOUR profile

TONE:
- Validating and connecting
- Specific and personalized
- Evidence-based (use their analytics)
- Encouraging but realistic

Use Gemini for structured explanation.`;
  },
  
  generateStats(context: WhyFitsSlideContext): Array<{ label: string; value: string; icon: string }> {
    return [
      { label: 'Top Cluster', value: context.topClusters && context.topClusters.length > 0 ? context.topClusters[0] : 'Exploring', icon: '⭐' },
      { label: 'Alignment', value: 'Strong Match', icon: '🎯' },
    ];
  }
};


