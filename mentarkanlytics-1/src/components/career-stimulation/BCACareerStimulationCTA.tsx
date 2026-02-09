"use client";

/**
 * BCA CAREER STIMULATION CTA
 * 
 * Personalized CTA for BCA (Bachelor of Computer Applications)
 */

import { SimpleCareerStimulationCTA } from './SimpleCareerStimulationCTA';
import { Code } from 'lucide-react';

interface BCACareerStimulationCTAProps {
  userId: string;
  year: 1 | 2 | 3;
}

const YEAR_DESCRIPTIONS = {
  1: 'Your programming journey is just beginning. Year 1 reveals your coding style and application development interests—let\'s map them to exciting tech careers in software, web, and mobile development.',
  2: 'Year 2 shows your growing technical depth and specialization interests. Explore career paths that match your application development strengths and passion for building digital solutions.',
  3: 'With Year 3 clarity, you\'re ready to see how your BCA skills translate into high-impact tech careers. Get personalized paths in software development, system administration, and emerging technologies.',
};

const REDIRECT_PATHS = {
  1: '/graduate-analytics/bca-y1/path-stimulation',
  2: '/graduate-analytics/bca-y2/path-stimulation',
  3: '/graduate-analytics/bca-y3/path-stimulation',
};

export function BCACareerStimulationCTA({
  userId,
  year,
}: BCACareerStimulationCTAProps) {
  return (
    <SimpleCareerStimulationCTA
      userId={userId}
      year={year}
      degreeName="Computer Applications"
      description={YEAR_DESCRIPTIONS[year]}
      gradient="from-blue-600 via-indigo-600 to-purple-600"
      icon={<Code className="w-8 h-8 text-white" />}
      redirectPath={REDIRECT_PATHS[year]}
    />
  );
}
