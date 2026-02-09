/**
 * Comparison Slide Template
 * 
 * Purpose: Compare with other paths, alternatives
 * Used in: Year 4 paths (critical decisions)
 */

export interface ComparisonSlideContext {
  pathName: string;
  otherPaths: string[]; // Top 2-3 alternative paths
  topClusters: string[];
}

export const comparisonSlideTemplate = {
  type: 'comparison' as const,
  heading: 'Path Comparison',
  subheading: 'How This Compares to Alternatives',
  emoji: '⚖️',
  
  buildPrompt(context: ComparisonSlideContext): string {
    return `Compare the ${context.pathName} path with alternative paths for a B.Pharm Year 4 student.

CURRENT PATH: ${context.pathName}
ALTERNATIVE PATHS: ${context.otherPaths.join(', ')}
TOP CLUSTERS: ${context.topClusters && context.topClusters.length > 0 ? context.topClusters.join(', ') : 'exploring options'}

CRITICAL RULES:
- Compare objectively (not favoring one path)
- Show trade-offs clearly
- Use specific comparisons (salary, timeline, challenges)
- Address which path fits their top clusters better
- Be honest about when each path makes sense
- No generic comparisons - be specific

COVER (300-350 words):
1. **Path A vs Path B:** Direct comparison of key factors (salary, timeline, fit)
2. **Cluster Alignment:** Which path aligns better with YOUR top clusters (${context.topClusters && context.topClusters.length > 0 ? context.topClusters.join(', ') : 'your emerging interests'})
3. **Trade-offs:** What do you gain/lose with each path?
4. **Decision Factors:** When does each path make more sense?
5. **Your Fit:** Based on YOUR profile, which path seems like a better fit?

TONE:
- Objective and balanced
- Specific comparisons
- Honest about trade-offs
- Helpful for decision-making
- No bias toward one path

Use GPT-4o for nuanced comparison.`;
  },
  
  generateStats(context: ComparisonSlideContext): Array<{ label: string; value: string; icon: string }> {
    return [
      { label: 'Alternatives', value: `${context.otherPaths.length} paths`, icon: '🔄' },
      { label: 'Top Cluster', value: context.topClusters && context.topClusters.length > 0 ? context.topClusters[0] : 'Exploring', icon: '⭐' },
    ];
  }
};


