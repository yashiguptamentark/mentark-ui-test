"use client";

/**
 * ENGINEERING CAREER STIMULATION CTA
 * 
 * Personalized CTA for Engineering streams (CSE, ECE, EE, ME)
 */

import { SimpleCareerStimulationCTA } from './SimpleCareerStimulationCTA';
import { Cpu, Zap, Cog, Wrench } from 'lucide-react';

interface EngineeringCareerStimulationCTAProps {
  userId: string;
  year: 1 | 2 | 3 | 4;
  branch: 'CSE' | 'ECE' | 'EE' | 'ME';
}

const BRANCH_CONFIG = {
  CSE: {
    name: 'Computer Science',
    icon: <Cpu className="w-8 h-8 text-white" />,
    gradient: 'from-blue-600 via-cyan-600 to-teal-600',
    descriptions: {
      1: 'Your coding journey is just beginning. Year 1 reveals your problem-solving style and technical interests—let\'s map them to exciting tech careers.',
      2: 'Year 2 shows your growing technical depth and specialization interests. Explore career paths that match your coding strengths and passion for innovation.',
      3: 'With Year 3 clarity, you\'re ready to see how your CS skills translate into high-impact tech careers. Get personalized paths in software, AI, and emerging technologies.',
      4: 'Final year brings focus—you know your technical strengths. Discover career paths that align with your expertise and passion for building the future.',
    },
    redirectPaths: {
      1: '/graduate-analytics/engineering-cse-y1/path-stimulation',
      2: '/graduate-analytics/engineering-cse-y2/path-stimulation',
      3: '/graduate-analytics/engineering-cse-y3/path-stimulation',
      4: '/graduate-analytics/engineering-cse-y4/path-stimulation',
    },
  },
  ECE: {
    name: 'Electronics & Communication',
    icon: <Zap className="w-8 h-8 text-white" />,
    gradient: 'from-purple-600 via-indigo-600 to-blue-600',
    descriptions: {
      1: 'Your fascination with circuits and communication systems is taking shape. Year 1 insights reveal your analytical strengths—let\'s connect them to careers in electronics and telecom.',
      2: 'Year 2 shows deeper understanding of signal processing and embedded systems. Explore career paths that leverage your ECE expertise and innovation mindset.',
      3: 'With Year 3 clarity, you\'re ready to see how your ECE skills translate into impactful careers. Get personalized paths in VLSI, telecom, and embedded systems.',
      4: 'Final year brings focus—you know your technical strengths. Discover career paths that align with your ECE expertise and passion for innovation.',
    },
    redirectPaths: {
      1: '/graduate-analytics/engineering-ece-y1/path-stimulation',
      2: '/graduate-analytics/engineering-ece-y2/path-stimulation',
      3: '/graduate-analytics/engineering-ece-y3/path-stimulation',
      4: '/graduate-analytics/engineering-ece-y4/path-stimulation',
    },
  },
  EE: {
    name: 'Electrical Engineering',
    icon: <Cog className="w-8 h-8 text-white" />,
    gradient: 'from-orange-600 via-red-600 to-pink-600',
    descriptions: {
      1: 'Your interest in power systems and electrical design is developing. Year 1 insights reveal your problem-solving strengths—let\'s map them to careers in power, automation, and energy.',
      2: 'Year 2 shows deeper engagement with electrical systems and control theory. Explore career paths that match your EE expertise and passion for sustainable energy.',
      3: 'With Year 3 clarity, you\'re ready to see how your electrical engineering skills translate into impactful careers. Get personalized paths in power systems, automation, and renewable energy.',
      4: 'Final year brings focus—you know your technical strengths. Discover career paths that align with your EE expertise and passion for electrical innovation.',
    },
    redirectPaths: {
      1: '/graduate-analytics/engineering-ee-y1/path-stimulation',
      2: '/graduate-analytics/engineering-ee-y2/path-stimulation',
      3: '/graduate-analytics/engineering-ee-y3/path-stimulation',
      4: '/graduate-analytics/engineering-ee-y4/path-stimulation',
    },
  },
  ME: {
    name: 'Mechanical Engineering',
    icon: <Wrench className="w-8 h-8 text-white" />,
    gradient: 'from-green-600 via-emerald-600 to-teal-600',
    descriptions: {
      1: 'Your fascination with machines and mechanical systems is growing. Year 1 insights reveal your design strengths—let\'s connect them to careers in manufacturing, automotive, and robotics.',
      2: 'Year 2 shows deeper understanding of thermodynamics, mechanics, and design principles. Explore career paths that leverage your ME expertise and innovation mindset.',
      3: 'With Year 3 clarity, you\'re ready to see how your mechanical engineering skills translate into impactful careers. Get personalized paths in design, manufacturing, and automation.',
      4: 'Final year brings focus—you know your technical strengths. Discover career paths that align with your ME expertise and passion for mechanical innovation.',
    },
    redirectPaths: {
      1: '/graduate-analytics/engineering-me-y1/path-stimulation',
      2: '/graduate-analytics/engineering-me-y2/path-stimulation',
      3: '/graduate-analytics/engineering-me-y3/path-stimulation',
      4: '/graduate-analytics/engineering-me-y4/path-stimulation',
    },
  },
};

export function EngineeringCareerStimulationCTA({
  userId,
  year,
  branch,
}: EngineeringCareerStimulationCTAProps) {
  const config = BRANCH_CONFIG[branch];
  
  return (
    <SimpleCareerStimulationCTA
      userId={userId}
      year={year}
      degreeName={config.name}
      description={config.descriptions[year as keyof typeof config.descriptions]}
      gradient={config.gradient}
      icon={config.icon}
      redirectPath={config.redirectPaths[year]}
    />
  );
}

