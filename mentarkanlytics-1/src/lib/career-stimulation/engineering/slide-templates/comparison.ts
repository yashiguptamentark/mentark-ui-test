/**
 * Comparison Slide Template (Engineering)
 * 
 * Purpose: Compare with other paths, alternatives for engineering
 * Used in: Year 4 paths (critical decisions)
 */

export interface ComparisonSlideContext {
  pathName: string;
  branch: 'CSE' | 'Electrical' | 'Electronics' | 'Mechanical';
  otherPaths: string[]; // Top 2-3 alternative paths
  topClusters: string[];
}

export const comparisonSlideTemplate = {
  type: 'comparison' as const,
  heading: 'Path Comparison',
  subheading: 'How This Compares to Alternatives',
  emoji: '⚖️',
  
  buildPrompt(context: ComparisonSlideContext): string {
    const branchEnforcement = context.branch === 'Mechanical'
      ? 'CRITICAL ENFORCEMENT: This is MECHANICAL Engineering. Compare ONLY Mechanical Engineering paths. NEVER mention CSE/web development paths or roles like backend engineer, frontend engineer, etc.'
      : context.branch === 'Electrical'
      ? 'CRITICAL ENFORCEMENT: This is ELECTRICAL Engineering. Compare ONLY Electrical Engineering paths. NEVER mention CSE/web development paths or roles like backend engineer, frontend engineer, etc.'
      : context.branch === 'Electronics'
      ? 'CRITICAL ENFORCEMENT: This is ELECTRONICS Engineering. Compare ONLY Electronics Engineering paths. NEVER mention CSE/web development paths or roles like backend engineer, frontend engineer, etc.'
      : context.branch === 'CSE'
      ? 'CRITICAL ENFORCEMENT: This is CSE Engineering. Compare ONLY CSE paths. Do NOT mention Mechanical/Electrical/Electronics-specific paths.'
      : '';
    
    return `Compare the ${context.pathName} path with alternative paths for a ${context.branch} Engineering Year 4 student.

${branchEnforcement}

CURRENT PATH: ${context.pathName}
ALTERNATIVE PATHS: ${context.otherPaths.join(', ')}
BRANCH: ${context.branch} Engineering
TOP CLUSTERS: ${context.topClusters && context.topClusters.length > 0 ? context.topClusters.join(', ') : 'exploring options'}

CRITICAL RULES:
- Compare objectively (not favoring one path)
- Show trade-offs clearly
- Use specific comparisons (salary, timeline, challenges, ${context.branch} Engineering-specific factors)
- Address which ${context.branch} path fits their top clusters better
- Be honest about when each ${context.branch} path makes sense
- No generic comparisons - be specific
- Include ${context.branch} Engineering-specific considerations ONLY

COVER (300-350 words):
1. **Path A vs Path B:** Direct comparison of key factors (salary, timeline, fit, ${context.branch} opportunities)
2. **Cluster Alignment:** Which path aligns better with YOUR top clusters (${context.topClusters && context.topClusters.length > 0 ? context.topClusters.join(', ') : 'your emerging interests'})
3. **Trade-offs:** What do you gain/lose with each path? (financial, time, career growth, ${context.branch} opportunities)
4. **Decision Factors:** When does each path make more sense? (financial pressure, skills, interests)
5. **Your Fit:** Based on YOUR ${context.branch} profile, which path seems like a better fit?

TONE:
- Objective and balanced
- Specific comparisons
- Honest about trade-offs
- Helpful for decision-making
- No bias toward one path
- ${context.branch}-specific context

Use GPT-4o for nuanced comparison.`;
  },
  
  generateStats(context: ComparisonSlideContext): Array<{ label: string; value: string; icon: string }> {
    return [
      { label: 'Alternatives', value: `${context.otherPaths.length} paths`, icon: '🔄' },
      { label: 'Top Cluster', value: context.topClusters && context.topClusters.length > 0 ? context.topClusters[0] : 'Exploring', icon: '⭐' },
      { label: 'Branch', value: context.branch, icon: '🔧' },
    ];
  }
};

