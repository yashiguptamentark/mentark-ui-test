/**
 * MENTARK — JEE POSSIBILITY LAYER
 * 50 CLARITY QUESTIONS (JEE-ONLY VERSION)
 *
 * Audience: JEE 12th first attempt + repeaters
 * Purpose: Direction discovery (not prediction)
 */

import { PossibilityQuestion } from './types';

export const JEE_POSSIBILITY_QUESTIONS_V1: PossibilityQuestion[] = [
  // SECTION A — JEE PREPARATION REALITY (10)
  {
    id: '1',
    section: 'JEE Preparation Reality',
    prompt: 'During serious JEE prep days, you could study meaningfully for:',
    options: [
      { id: 'A', label: '7–9 hours' },
      { id: 'B', label: '5–7 hours' },
      { id: 'C', label: '3–5 hours' },
      { id: 'D', label: 'Less than 3 hours' },
    ],
  },
  {
    id: '2',
    section: 'JEE Preparation Reality',
    prompt: 'Your preparation relied more on:',
    options: [
      { id: 'A', label: 'Understanding concepts deeply' },
      { id: 'B', label: 'Understanding + practice' },
      { id: 'C', label: 'Formula-based problem solving' },
      { id: 'D', label: 'Pattern memorization' },
    ],
  },
  {
    id: '3',
    section: 'JEE Preparation Reality',
    prompt: 'How often did you revise PCM chapters properly?',
    options: [
      { id: 'A', label: 'Regularly with planning' },
      { id: 'B', label: 'Occasionally' },
      { id: 'C', label: 'Rarely' },
      { id: 'D', label: 'Almost never' },
    ],
  },
  {
    id: '4',
    section: 'JEE Preparation Reality',
    prompt: 'When stuck on a hard PCM problem, you usually:',
    options: [
      { id: 'A', label: 'Stayed until clarity' },
      { id: 'B', label: 'Took help and understood' },
      { id: 'C', label: 'Skipped and moved on' },
      { id: 'D', label: 'Avoided it' },
    ],
  },
  {
    id: '5',
    section: 'JEE Preparation Reality',
    prompt: 'Your daily JEE routine was:',
    options: [
      { id: 'A', label: 'Very structured' },
      { id: 'B', label: 'Mostly structured' },
      { id: 'C', label: 'Loose' },
      { id: 'D', label: 'Chaotic' },
    ],
  },
  {
    id: '6',
    section: 'JEE Preparation Reality',
    prompt: 'Your preparation felt more:',
    options: [
      { id: 'A', label: 'Self-driven' },
      { id: 'B', label: 'Balanced' },
      { id: 'C', label: 'Coaching-driven' },
      { id: 'D', label: 'Forced' },
    ],
  },
  {
    id: '7',
    section: 'JEE Preparation Reality',
    prompt: 'Near exams, your mental energy felt:',
    options: [
      { id: 'A', label: 'Stable' },
      { id: 'B', label: 'Slightly drained' },
      { id: 'C', label: 'Heavily drained' },
      { id: 'D', label: 'Exhausted' },
    ],
  },
  {
    id: '8',
    section: 'JEE Preparation Reality',
    prompt: 'On most days, you completed:',
    options: [
      { id: 'A', label: 'Almost all planned work' },
      { id: 'B', label: 'Most planned work' },
      { id: 'C', label: 'Some planned work' },
      { id: 'D', label: 'Very little' },
    ],
  },
  {
    id: '9',
    section: 'JEE Preparation Reality',
    prompt: 'JEE pressure generally:',
    options: [
      { id: 'A', label: 'Improved my focus' },
      { id: 'B', label: 'Had little effect' },
      { id: 'C', label: 'Reduced my focus' },
      { id: 'D', label: 'Overwhelmed me' },
    ],
  },
  {
    id: '10',
    section: 'JEE Preparation Reality',
    prompt: 'Overall, JEE preparation felt:',
    options: [
      { id: 'A', label: 'Sustainable' },
      { id: 'B', label: 'Heavy but manageable' },
      { id: 'C', label: 'Stressful' },
      { id: 'D', label: 'Overwhelming' },
    ],
  },

  // SECTION B — ENGINEERING THINKING STYLE (10)
  {
    id: '11',
    section: 'Engineering Thinking Style',
    prompt: 'You prefer solving:',
    options: [
      { id: 'A', label: 'Fewer, deep problems' },
      { id: 'B', label: 'Balanced mix' },
      { id: 'C', label: 'Many similar problems' },
      { id: 'D', label: 'Short, quick problems' },
    ],
  },
  {
    id: '12',
    section: 'Engineering Thinking Style',
    prompt: 'Abstract concepts (vectors, fields, calculus) feel:',
    options: [
      { id: 'A', label: 'Interesting' },
      { id: 'B', label: 'Okay with effort' },
      { id: 'C', label: 'Confusing' },
      { id: 'D', label: 'Very difficult' },
    ],
  },
  {
    id: '13',
    section: 'Engineering Thinking Style',
    prompt: 'When you make mistakes in PCM:',
    options: [
      { id: 'A', label: 'Analyze deeply' },
      { id: 'B', label: 'Note and move on' },
      { id: 'C', label: 'Feel frustrated' },
      { id: 'D', label: 'Feel demotivated' },
    ],
  },
  {
    id: '14',
    section: 'Engineering Thinking Style',
    prompt: 'Under time pressure in tests, you:',
    options: [
      { id: 'A', label: 'Think clearly' },
      { id: 'B', label: 'Manage with effort' },
      { id: 'C', label: 'Panic slightly' },
      { id: 'D', label: 'Panic heavily' },
    ],
  },
  {
    id: '15',
    section: 'Engineering Thinking Style',
    prompt: 'You learn best by:',
    options: [
      { id: 'A', label: 'Understanding theory' },
      { id: 'B', label: 'Solving problems' },
      { id: 'C', label: 'Applying concepts' },
      { id: 'D', label: 'Repeating examples' },
    ],
  },
  {
    id: '16',
    section: 'Engineering Thinking Style',
    prompt: 'Understanding “why” in Physics/Math feels:',
    options: [
      { id: 'A', label: 'Very important' },
      { id: 'B', label: 'Important' },
      { id: 'C', label: 'Not very important' },
      { id: 'D', label: 'Unnecessary' },
    ],
  },
  {
    id: '17',
    section: 'Engineering Thinking Style',
    prompt: 'When a study method fails, you:',
    options: [
      { id: 'A', label: 'Change approach' },
      { id: 'B', label: 'Ask for guidance' },
      { id: 'C', label: 'Repeat same method' },
      { id: 'D', label: 'Feel stuck' },
    ],
  },
  {
    id: '18',
    section: 'Engineering Thinking Style',
    prompt: 'You perform better in:',
    options: [
      { id: 'A', label: 'Structured systems' },
      { id: 'B', label: 'Semi-structured systems' },
      { id: 'C', label: 'Flexible environments' },
      { id: 'D', label: 'Very free environments' },
    ],
  },
  {
    id: '19',
    section: 'Engineering Thinking Style',
    prompt: 'In exams, you are usually:',
    options: [
      { id: 'A', label: 'Accurate' },
      { id: 'B', label: 'Balanced' },
      { id: 'C', label: 'Fast but error-prone' },
      { id: 'D', label: 'Inconsistent' },
    ],
  },
  {
    id: '20',
    section: 'Engineering Thinking Style',
    prompt: 'Long intellectual effort without quick results feels:',
    options: [
      { id: 'A', label: 'Comfortable' },
      { id: 'B', label: 'Manageable' },
      { id: 'C', label: 'Tiring' },
      { id: 'D', label: 'Very difficult' },
    ],
  },

  // SECTION C — PCM SUBJECT AFFINITY (8)
  {
    id: '21',
    section: 'PCM Subject Affinity',
    prompt: 'The PCM subject you enjoyed most:',
    options: [
      { id: 'A', label: 'Physics' },
      { id: 'B', label: 'Mathematics' },
      { id: 'C', label: 'Chemistry' },
      { id: 'D', label: 'None strongly' },
    ],
  },
  {
    id: '22',
    section: 'PCM Subject Affinity',
    prompt: 'The PCM subject that drained you most:',
    options: [
      { id: 'A', label: 'Physics' },
      { id: 'B', label: 'Mathematics' },
      { id: 'C', label: 'Chemistry' },
      { id: 'D', label: 'All equally' },
    ],
  },
  {
    id: '23',
    section: 'PCM Subject Affinity',
    prompt: 'Applying PCM concepts to real problems feels:',
    options: [
      { id: 'A', label: 'Enjoyable' },
      { id: 'B', label: 'Neutral' },
      { id: 'C', label: 'Stressful' },
      { id: 'D', label: 'Confusing' },
    ],
  },
  {
    id: '24',
    section: 'PCM Subject Affinity',
    prompt: 'Math-heavy thinking feels:',
    options: [
      { id: 'A', label: 'Comfortable' },
      { id: 'B', label: 'Manageable' },
      { id: 'C', label: 'Difficult' },
      { id: 'D', label: 'Very difficult' },
    ],
  },
  {
    id: '25',
    section: 'PCM Subject Affinity',
    prompt: 'Practical / lab-oriented work feels:',
    options: [
      { id: 'A', label: 'Interesting' },
      { id: 'B', label: 'Neutral' },
      { id: 'C', label: 'Stressful' },
      { id: 'D', label: 'Uncomfortable' },
    ],
  },
  {
    id: '26',
    section: 'PCM Subject Affinity',
    prompt: 'You prefer learning that is:',
    options: [
      { id: 'A', label: 'Mostly theoretical' },
      { id: 'B', label: 'Balanced' },
      { id: 'C', label: 'Mostly applied' },
      { id: 'D', label: 'Trial-and-error' },
    ],
  },
  {
    id: '27',
    section: 'PCM Subject Affinity',
    prompt: 'If forced to drop one forever:',
    options: [
      { id: 'A', label: 'Physics' },
      { id: 'B', label: 'Mathematics' },
      { id: 'C', label: 'Chemistry' },
      { id: 'D', label: 'Hard to choose' },
    ],
  },
  {
    id: '28',
    section: 'PCM Subject Affinity',
    prompt: 'You would be okay studying long-term in:',
    options: [
      { id: 'A', label: 'Physics' },
      { id: 'B', label: 'Mathematics' },
      { id: 'C', label: 'Computer-related fields' },
      { id: 'D', label: 'None' },
    ],
  },

  // SECTION D — PRESSURE, MINDSET & RECOVERY (8)
  {
    id: '29',
    section: 'Pressure, Mindset & Recovery',
    prompt: 'After poor results, you usually:',
    options: [
      { id: 'A', label: 'Reflect and adjust' },
      { id: 'B', label: 'Feel low briefly' },
      { id: 'C', label: 'Overthink' },
      { id: 'D', label: 'Lose motivation' },
    ],
  },
  {
    id: '30',
    section: 'Pressure, Mindset & Recovery',
    prompt: 'Peer comparison:',
    options: [
      { id: 'A', label: 'Motivates me' },
      { id: 'B', label: 'Barely affects me' },
      { id: 'C', label: 'Lowers confidence' },
      { id: 'D', label: 'Strongly affects me' },
    ],
  },
  {
    id: '31',
    section: 'Pressure, Mindset & Recovery',
    prompt: 'Family expectations feel:',
    options: [
      { id: 'A', label: 'Supportive' },
      { id: 'B', label: 'Neutral' },
      { id: 'C', label: 'Pressuring' },
      { id: 'D', label: 'Overwhelming' },
    ],
  },
  {
    id: '32',
    section: 'Pressure, Mindset & Recovery',
    prompt: 'Exam stress affected your health/motivation:',
    options: [
      { id: 'A', label: 'Very little' },
      { id: 'B', label: 'Slightly' },
      { id: 'C', label: 'Significantly' },
      { id: 'D', label: 'Severely' },
    ],
  },
  {
    id: '33',
    section: 'Pressure, Mindset & Recovery',
    prompt: 'When uncertain, you usually:',
    options: [
      { id: 'A', label: 'Act' },
      { id: 'B', label: 'Seek advice' },
      { id: 'C', label: 'Wait' },
      { id: 'D', label: 'Avoid' },
    ],
  },
  {
    id: '34',
    section: 'Pressure, Mindset & Recovery',
    prompt: 'After setbacks, you recover:',
    options: [
      { id: 'A', label: 'Quickly' },
      { id: 'B', label: 'Gradually' },
      { id: 'C', label: 'Slowly' },
      { id: 'D', label: 'With difficulty' },
    ],
  },
  {
    id: '35',
    section: 'Pressure, Mindset & Recovery',
    prompt: 'Fear generally:',
    options: [
      { id: 'A', label: 'Motivates me' },
      { id: 'B', label: 'Has mixed effect' },
      { id: 'C', label: 'Holds me back' },
      { id: 'D', label: 'Paralyzes me' },
    ],
  },
  {
    id: '36',
    section: 'Pressure, Mindset & Recovery',
    prompt: 'Right now, you prefer:',
    options: [
      { id: 'A', label: 'Stability' },
      { id: 'B', label: 'Balanced growth' },
      { id: 'C', label: 'Challenge' },
      { id: 'D', label: 'Flexibility' },
    ],
  },

  // SECTION E — INDIAN REALITIES & CONSTRAINTS (8)
  {
    id: '37',
    section: 'Indian Realities & Constraints',
    prompt: 'Studying outside your home state:',
    options: [
      { id: 'A', label: 'Completely okay' },
      { id: 'B', label: 'Possibly okay' },
      { id: 'C', label: 'Prefer not' },
      { id: 'D', label: 'Not comfortable' },
    ],
  },
  {
    id: '38',
    section: 'Indian Realities & Constraints',
    prompt: 'Early financial independence is:',
    options: [
      { id: 'A', label: 'Very important' },
      { id: 'B', label: 'Important' },
      { id: 'C', label: 'Somewhat important' },
      { id: 'D', label: 'Not urgent' },
    ],
  },
  {
    id: '39',
    section: 'Indian Realities & Constraints',
    prompt: 'Family comfort with education expenses:',
    options: [
      { id: 'A', label: 'Comfortable' },
      { id: 'B', label: 'Manageable' },
      { id: 'C', label: 'Limited' },
      { id: 'D', label: 'Very limited' },
    ],
  },
  {
    id: '40',
    section: 'Indian Realities & Constraints',
    prompt: 'Private engineering colleges are:',
    options: [
      { id: 'A', label: 'Acceptable if value is clear' },
      { id: 'B', label: 'Acceptable with caution' },
      { id: 'C', label: 'Prefer govt only' },
      { id: 'D', label: 'Not acceptable' },
    ],
  },
  {
    id: '41',
    section: 'Indian Realities & Constraints',
    prompt: 'Staying close to family is:',
    options: [
      { id: 'A', label: 'Very important' },
      { id: 'B', label: 'Important' },
      { id: 'C', label: 'Not very important' },
      { id: 'D', label: 'Not important' },
    ],
  },
  {
    id: '42',
    section: 'Indian Realities & Constraints',
    prompt: 'You’re comfortable with uncertainty for:',
    options: [
      { id: 'A', label: 'Several years' },
      { id: 'B', label: 'A short time' },
      { id: 'C', label: 'Very little time' },
      { id: 'D', label: 'Not at all' },
    ],
  },
  {
    id: '43',
    section: 'Indian Realities & Constraints',
    prompt: 'You prefer a path that is:',
    options: [
      { id: 'A', label: 'Stable' },
      { id: 'B', label: 'Balanced' },
      { id: 'C', label: 'High-risk' },
      { id: 'D', label: 'Flexible' },
    ],
  },
  {
    id: '44',
    section: 'Indian Realities & Constraints',
    prompt: 'Further studies after graduation feel:',
    options: [
      { id: 'A', label: 'Comfortable' },
      { id: 'B', label: 'Possible' },
      { id: 'C', label: 'Uncertain' },
      { id: 'D', label: 'Not preferred' },
    ],
  },

  // SECTION F — FUTURE DIRECTION (JEE CONTEXT) (6)
  {
    id: '45',
    section: 'Future Direction (JEE Context)',
    prompt: 'You want work that is more:',
    options: [
      { id: 'A', label: 'Practical' },
      { id: 'B', label: 'Intellectual' },
      { id: 'C', label: 'Balanced' },
      { id: 'D', label: 'Exploratory' },
    ],
  },
  {
    id: '46',
    section: 'Future Direction (JEE Context)',
    prompt: 'You see yourself mostly:',
    options: [
      { id: 'A', label: 'Building systems' },
      { id: 'B', label: 'Solving technical problems' },
      { id: 'C', label: 'Researching / analyzing' },
      { id: 'D', label: 'Managing / coordinating' },
    ],
  },
  {
    id: '47',
    section: 'Future Direction (JEE Context)',
    prompt: 'Societal impact matters to you:',
    options: [
      { id: 'A', label: 'A lot' },
      { id: 'B', label: 'Somewhat' },
      { id: 'C', label: 'A little' },
      { id: 'D', label: 'Not much' },
    ],
  },
  {
    id: '48',
    section: 'Future Direction (JEE Context)',
    prompt: 'You are open to changing paths later:',
    options: [
      { id: 'A', label: 'Very open' },
      { id: 'B', label: 'Somewhat open' },
      { id: 'C', label: 'Slightly open' },
      { id: 'D', label: 'Not open' },
    ],
  },
  {
    id: '49',
    section: 'Future Direction (JEE Context)',
    prompt: 'You prefer growth that is:',
    options: [
      { id: 'A', label: 'Slow & steady' },
      { id: 'B', label: 'Balanced' },
      { id: 'C', label: 'Fast with risk' },
      { id: 'D', label: 'Uncertain but flexible' },
    ],
  },
  {
    id: '50',
    section: 'Future Direction (JEE Context)',
    prompt: 'Right now, you need more:',
    options: [
      { id: 'A', label: 'Clarity' },
      { id: 'B', label: 'Direction' },
      { id: 'C', label: 'Stability' },
      { id: 'D', label: 'Time' },
    ],
  },
];


