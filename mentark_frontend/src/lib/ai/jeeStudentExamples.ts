/**
 * JEE STUDENT EXAMPLES LIBRARY
 * 
 * Real-life student stories and examples for JEE aspirants (11th, 12th, Repeater).
 * Used to make analytics descriptions more relatable, motivating, and simple.
 * 
 * Tone: Analytical but motivating, focusing on logic, strategy, and resilience.
 */

export interface JeeStudentExample {
  story: string;
  lesson: string;
  context: '11th' | '12th' | 'repeater' | 'all';
  category: 'success' | 'struggle_to_success' | 'strategy' | 'mindset' | 'mistake_learning';
}

/**
 * Class 11 Examples - Foundation & Logic Building
 */
export const JEE_11TH_EXAMPLES: JeeStudentExample[] = [
  {
    story: "Karthik started 11th thinking JEE was about memorizing formulas. He failed his first Mechanics test miserably. Then he changed his approach: he spent 2 hours just visualizing the problem before solving it. No calculator, just logic. By the end of 11th, Physics was his strongest subject.",
    lesson: "JEE tests your logic, not your memory. Visualize first, solve later.",
    context: '11th',
    category: 'strategy'
  },
  {
    story: "Simran was great at school Math but struggled with JEE Calculus. She felt 'dumb' compared to the toppers. Instead of giving up, she went back to basics—functions and graphs. She mastered graphs for 1 month. That one move made Calculus easy for her in 12th.",
    lesson: "Don't rush to advanced problems. Master the tools (like graphs) first.",
    context: '11th',
    category: 'success'
  },
  {
    story: "Rohan ignored Chemistry in 11th because he 'loved' Physics. He called Chemistry 'boring'. In the final mock test, Physics got him 60 marks, but Chemistry got him only 10. He realized too late that Chemistry is the rank booster. Don't make Rohan's mistake.",
    lesson: "Chemistry is the easiest way to improve your rank. Don't ignore it.",
    context: '11th',
    category: 'mistake_learning'
  },
  {
    story: "Aditya wasted 6 months playing games. He had a huge backlog in Mechanics. He didn't try to cover everything. He just picked 3 chapters: NLM, Work Power Energy, and Rotation. He solved them perfectly. That confidence helped him cover the rest in 12th.",
    lesson: "Quality > Quantity. It's better to know 3 chapters perfectly than 10 chapters poorly.",
    context: '11th',
    category: 'struggle_to_success'
  }
];

/**
 * Class 12 Examples - Speed & Accuracy
 */
export const JEE_12TH_EXAMPLES: JeeStudentExample[] = [
  {
    story: "Let's talk about Vikram. He was good at solving problems but very slow. He couldn't finish the paper. He started doing 'Time Trials'—solving 10 questions in 30 minutes. It was stressful at first, but his brain adapted. He cleared JEE Advanced with a good rank.",
    lesson: "Speed is a skill. You have to train for it like a sport.",
    context: '12th',
    category: 'strategy'
  },
  {
    story: "Anjali panicked when her mock score dropped to 120/300 in January. She stopped studying new topics and just analyzed her errors. She found she was making 15 'silly mistakes' per paper. She fixed just that, and her score jumped to 180.",
    lesson: "Fixing silly mistakes is the fastest way to increase your score.",
    context: '12th',
    category: 'mindset'
  },
  {
    story: "Rahul tried to study for Boards and JEE separately. He burned out. Then he realized: Physics is Physics. Whether it's for Boards or JEE, the concept is the same. He integrated his prep and aced both.",
    lesson: "Don't treat Boards and JEE as enemies. Concepts are the same; only the question style changes.",
    context: '12th',
    category: 'success'
  },
  {
    story: "Sneha focused only on 'hard' problems to impress her friends. She ignored the easy ones. In JEE Main, she missed 5 easy questions because she was too busy fighting with one hard question. She learned the hard way: every question carries equal marks.",
    lesson: "Ego has no place in the exam hall. Pick the easy marks first.",
    context: '12th',
    category: 'mistake_learning'
  }
];

/**
 * Repeater Examples - Strategy & Precision
 */
export const JEE_REPEATER_EXAMPLES: JeeStudentExample[] = [
  {
    story: "Amit dropped a year with a rank of 40k. He was devastated. He realized he knew the concepts but lacked practice. He solved 50 questions daily without fail. No theory, just problems. Next year, his rank was 4k. Practice was the missing link.",
    lesson: "Theory gets you started; practice gets you the rank.",
    context: 'repeater',
    category: 'success'
  },
  {
    story: "Kavya was a repeater who got distracted by social media. She deleted Instagram and WhatsApp. For 8 months, her only friends were H.C. Verma and I.E. Irodov. It was lonely, but when she walked into IIT Bombay, she knew it was worth it.",
    lesson: "Sacrifice is necessary. Distractions are the enemy of excellence.",
    context: 'repeater',
    category: 'mindset'
  },
  {
    story: "Raj tried to solve every book in the market during his drop year. He finished none. He ended up confused. His friend stuck to just coaching material and PYQs (Previous Year Questions). The friend got into NIT Trichy; Raj didn't qualify.",
    lesson: "Stick to one source and finish it. Don't be a book collector.",
    context: 'repeater',
    category: 'mistake_learning'
  },
  {
    story: "Deepa had a weak Math base. She spent the first 2 months of her drop year just fixing her Algebra. Everyone told her she was wasting time. But because her Algebra became strong, Calculus became easy. She scored 99 percentile in Math.",
    lesson: "Fixing your weak link boosts your entire performance.",
    context: 'repeater',
    category: 'strategy'
  }
];

/**
 * Get relevant example based on context
 */
export function getRelevantJeeExample(
  context: '11th' | '12th' | 'repeater',
  category?: JeeStudentExample['category']
): JeeStudentExample | null {
  let examples: JeeStudentExample[] = [];
  
  switch(context) {
    case '11th': examples = JEE_11TH_EXAMPLES; break;
    case '12th': examples = JEE_12TH_EXAMPLES; break;
    case 'repeater': examples = JEE_REPEATER_EXAMPLES; break;
    default: examples = [...JEE_11TH_EXAMPLES, ...JEE_12TH_EXAMPLES, ...JEE_REPEATER_EXAMPLES];
  }
  
  // Filter by category if provided
  let filtered = category 
    ? examples.filter(e => e.category === category)
    : examples;
  
  // If no match for category, fall back to any example from that context
  if (filtered.length === 0) {
    filtered = examples;
  }
  
  if (filtered.length === 0) return null;
  
  // Return random example
  return filtered[Math.floor(Math.random() * filtered.length)];
}
