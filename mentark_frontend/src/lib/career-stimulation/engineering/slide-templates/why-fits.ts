/**
 * Why This Fits You Slide Template (Engineering)
 * 
 * Purpose: Connect student profile to the engineering path
 * Used in: All paths, typically as second slide
 */

export interface WhyFitsSlideContext {
  pathName: string;
  branch: 'CSE' | 'Electrical' | 'Electronics' | 'Mechanical';
  topClusters: string[];
  analyticsSignals: string; // Human-readable signal summary
  insightCards: Array<{ card_id: string; score: number; band: string }>;
  year: number;
  subjectScores?: Array<{ subject_name: string; score: number }>;
}

export const whyFitsSlideTemplate = {
  type: 'why_fits' as const,
  heading: 'Why This Path Fits You',
  subheading: 'Your Profile Alignment',
  emoji: '🎯',
  
  buildPrompt(context: WhyFitsSlideContext): string {
    const cards = context.insightCards ?? [];
    const topInsights = cards.length > 0
      ? [...cards].sort((a, b) => b.score - a.score).slice(0, 3).map(card => `${card.card_id} (${card.band})`).join(', ')
      : 'exploring options';

    const subjectContext = context.subjectScores && context.subjectScores.length > 0
      ? `\n- Subject scores: ${context.subjectScores.map(s => `${s.subject_name}: ${s.score}`).join(', ')}`
      : '';
    
    const branchEnforcement = context.branch === 'Mechanical'
      ? 'CRITICAL ENFORCEMENT: This is MECHANICAL Engineering. Focus ONLY on Mechanical Engineering alignment (design, manufacturing, CAD, materials, etc.). NEVER reference CSE/web development skills like programming for web, React, Node.js, etc.'
      : context.branch === 'Electrical'
      ? 'CRITICAL ENFORCEMENT: This is ELECTRICAL Engineering. Focus ONLY on Electrical Engineering alignment (power systems, control systems, electrical design, etc.). NEVER reference CSE/web development skills unless in embedded/IoT context with proper qualification.'
      : context.branch === 'Electronics'
      ? 'CRITICAL ENFORCEMENT: This is ELECTRONICS Engineering. Focus ONLY on Electronics Engineering alignment (hardware, embedded systems, circuits, VLSI, etc.). NEVER reference CSE/web development skills unless in embedded systems/IoT context with proper qualification.'
      : context.branch === 'CSE'
      ? 'CRITICAL ENFORCEMENT: This is CSE Engineering. Focus on CSE alignment (programming, algorithms, systems, etc.). Do NOT reference Mechanical/Electrical/Electronics-specific skills like CAD design, power systems, etc.'
      : '';
    
    return `Explain why the ${context.pathName} path aligns with a ${context.branch} Engineering Year ${context.year} student's profile.

${branchEnforcement}

STUDENT PROFILE:
- Branch: ${context.branch} Engineering
- Top career clusters: ${context.topClusters && context.topClusters.length > 0 ? context.topClusters.join(', ') : 'exploring options'}
- Top insight cards: ${topInsights}
- Analytics signals: ${context.analyticsSignals}${subjectContext}

PATH: ${context.pathName}

CRITICAL RULES:
- Connect their specific ${context.branch} Engineering profile to this path
- Explain WHY it fits (not just that it fits)
- Use their top clusters and insight cards as evidence
- Be specific about ${context.branch} Engineering alignment points
- ${context.branch === 'CSE' ? 'Reference programming, algorithms, systems thinking' : context.branch === 'Electrical' ? 'Reference power systems, control systems, electrical design' : context.branch === 'Electronics' ? 'Reference hardware, embedded systems, circuits' : context.branch === 'Mechanical' ? 'Reference design, manufacturing, CAD' : 'Reference business, analytics'}
- Use "you" language
- No generic statements - personalize it
- India-specific context (FAANG, startups, Indian ${context.branch} Engineering companies)

COVER (200-250 words):
1. **Profile Match:** How YOUR top clusters (${context.topClusters && context.topClusters.length > 0 ? context.topClusters.join(', ') : 'your emerging interests'}) align with this ${context.branch} path
2. **Insight Alignment:** How YOUR insight cards (${topInsights}) support this path
3. **Signal Connection:** Specific ${context.branch} signals that match this path's characteristics
4. **Natural Fit:** Why this path feels natural for YOUR ${context.branch} profile
${context.subjectScores && context.subjectScores.length > 0 ? `5. **Subject Alignment:** How your subject scores (${context.subjectScores.map(s => s.subject_name).join(', ')}) support this path` : ''}

TONE:
- Validating and connecting
- Specific and personalized
- Evidence-based (use their analytics)
- Encouraging but realistic
- ${context.branch}-specific technical context

Use Gemini for structured explanation.`;
  },
  
  generateStats(context: WhyFitsSlideContext): Array<{ label: string; value: string; icon: string }> {
    return [
      { label: 'Top Cluster', value: context.topClusters && context.topClusters.length > 0 ? context.topClusters[0] : 'Exploring', icon: '⭐' },
      { label: 'Alignment', value: 'Strong Match', icon: '🎯' },
      { label: 'Branch', value: context.branch, icon: '🔧' },
    ];
  }
};

