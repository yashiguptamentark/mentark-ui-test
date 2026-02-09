"use client";

/**
 * BA DEGREES CAREER STIMULATION CTA
 * 
 * Personalized CTA for BA Sociology, Psychology, and Political Science
 */

import { SimpleCareerStimulationCTA } from './SimpleCareerStimulationCTA';
import { Users, Brain, Scale } from 'lucide-react';

interface BACareerStimulationCTAProps {
  userId: string;
  year: 1 | 2 | 3;
  stream: 'sociology' | 'psychology' | 'political_science';
}

const STREAM_CONFIG = {
  sociology: {
    name: 'Sociology',
    icon: <Users className="w-8 h-8 text-white" />,
    gradient: 'from-purple-600 via-pink-600 to-rose-600',
    descriptions: {
      1: 'Discover how your understanding of society, relationships, and human behavior can shape meaningful career paths. Your Year 1 insights reveal unique strengths—let\'s map them to real-world impact.',
      2: 'Your Year 2 journey shows deeper engagement with social structures and human dynamics. Explore career paths that leverage your analytical mind and passion for understanding communities.',
      3: 'With Year 3 clarity, you\'re ready to see how your sociological perspective translates into impactful careers. Get personalized paths that match your research interests and social change goals.',
    },
    redirectPaths: {
      1: '/graduate-analytics/ba-sociology-y1/path-stimulation',
      2: '/graduate-analytics/ba-sociology-y2/path-stimulation',
      3: '/graduate-analytics/ba-sociology-y3/path-stimulation',
    },
  },
  psychology: {
    name: 'Psychology',
    icon: <Brain className="w-8 h-8 text-white" />,
    gradient: 'from-indigo-600 via-purple-600 to-pink-600',
    descriptions: {
      1: 'Your fascination with the human mind is just beginning. See how your Year 1 psychological insights can unlock career paths in mental health, research, and human behavior.',
      2: 'Your Year 2 growth shows deeper understanding of cognitive patterns and emotional intelligence. Explore careers that let you apply psychological principles to help others.',
      3: 'Year 3 brings clarity—you know what drives you. Discover personalized career paths that align with your psychological strengths and passion for understanding human behavior.',
    },
    redirectPaths: {
      1: '/graduate-analytics/ba-psychology-y1/path-stimulation',
      2: '/graduate-analytics/ba-psychology-y2/path-stimulation',
      3: '/graduate-analytics/ba-psychology-y3/path-stimulation',
    },
  },
  political_science: {
    name: 'Political Science',
    icon: <Scale className="w-8 h-8 text-white" />,
    gradient: 'from-blue-600 via-cyan-600 to-teal-600',
    descriptions: {
      1: 'Your interest in governance, policy, and power structures is taking shape. Year 1 insights reveal your analytical strengths—let\'s connect them to careers in public service, research, and advocacy.',
      2: 'Year 2 shows your growing understanding of political systems and policy analysis. Explore career paths that match your passion for governance and social change.',
      3: 'With Year 3 clarity, you\'re ready to see how your political science expertise translates into impactful careers. Get personalized paths in policy, research, and public service.',
    },
    redirectPaths: {
      1: '/graduate-analytics/ba-political-science-y1/path-stimulation',
      2: '/graduate-analytics/ba-political-science-y2/path-stimulation',
      3: '/graduate-analytics/ba-political-science-y3/path-stimulation',
    },
  },
};

export function BACareerStimulationCTA({
  userId,
  year,
  stream,
}: BACareerStimulationCTAProps) {
  const config = STREAM_CONFIG[stream];
  
  return (
    <SimpleCareerStimulationCTA
      userId={userId}
      year={year}
      degreeName={config.name}
      description={config.descriptions[year as keyof typeof config.descriptions]}
      gradient={config.gradient}
      icon={config.icon}
      redirectPath={config.redirectPaths[year as keyof typeof config.redirectPaths]}
    />
  );
}
