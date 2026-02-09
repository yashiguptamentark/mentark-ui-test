/**
 * Calculate subject-specific scores from tag extractions
 * This provides more accurate subject breakdowns than using a single academic band
 */

import { FinalSignals } from '../types/signals';

type SubjectScores = {
  [subject: string]: number;
};

/**
 * Calculate subject scores for JEE (Math, Physics, Chemistry)
 */
export function calculateJEESubjectScores(signals: FinalSignals): SubjectScores {
  const baseScore = signals.signalBands.academic;
  const tags = signals.tagExtractions;

  // Count positive and negative tags for each subject
  const mathTags = tags.filter(t => 
    t.tag.includes('math') || t.tag.includes('mathematics') || 
    t.tag.includes('calculus') || t.tag.includes('algebra') ||
    t.tag.includes('trigonometry') || t.tag.includes('geometry')
  );
  const physicsTags = tags.filter(t => 
    t.tag.includes('physics') || t.tag.includes('mechanics') ||
    t.tag.includes('electromagnetism') || t.tag.includes('optics') ||
    t.tag.includes('thermodynamics') || t.tag.includes('waves')
  );
  const chemistryTags = tags.filter(t => 
    t.tag.includes('chemistry') || t.tag.includes('organic') ||
    t.tag.includes('inorganic') || t.tag.includes('physical_chemistry') ||
    t.tag.includes('mechanism') || t.tag.includes('reaction')
  );

  // Calculate strength indicators
  const mathStrength = mathTags.filter(t => t.tag.includes('strong')).length;
  const mathWeakness = mathTags.filter(t => t.tag.includes('weak')).length;
  const physicsStrength = physicsTags.filter(t => t.tag.includes('strong')).length;
  const physicsWeakness = physicsTags.filter(t => t.tag.includes('weak')).length;
  const chemistryStrength = chemistryTags.filter(t => t.tag.includes('strong')).length;
  const chemistryWeakness = chemistryTags.filter(t => t.tag.includes('weak')).length;

  // Calculate scores with adjustments
  const mathScore = Math.max(0, Math.min(100, 
    baseScore + (mathStrength * 5) - (mathWeakness * 8)
  ));
  const physicsScore = Math.max(0, Math.min(100, 
    baseScore + (physicsStrength * 5) - (physicsWeakness * 8)
  ));
  const chemistryScore = Math.max(0, Math.min(100, 
    baseScore + (chemistryStrength * 5) - (chemistryWeakness * 8)
  ));

  return {
    Mathematics: mathScore,
    Physics: physicsScore,
    Chemistry: chemistryScore,
  };
}

/**
 * Calculate subject scores for NEET (Biology, Chemistry, Physics)
 */
export function calculateNEETSubjectScores(signals: FinalSignals): SubjectScores {
  const baseScore = signals.signalBands.academic;
  const tags = signals.tagExtractions;

  // Count positive and negative tags for each subject
  const biologyTags = tags.filter(t => 
    t.tag.includes('biology') || t.tag.includes('bio') ||
    t.tag.includes('botany') || t.tag.includes('zoology') ||
    t.tag.includes('anatomy') || t.tag.includes('physiology')
  );
  const chemistryTags = tags.filter(t => 
    t.tag.includes('chemistry') || t.tag.includes('organic') ||
    t.tag.includes('inorganic') || t.tag.includes('physical_chemistry') ||
    t.tag.includes('mechanism') || t.tag.includes('reaction')
  );
  const physicsTags = tags.filter(t => 
    t.tag.includes('physics') || t.tag.includes('mechanics') ||
    t.tag.includes('electromagnetism') || t.tag.includes('optics') ||
    t.tag.includes('thermodynamics') || t.tag.includes('waves')
  );

  // Calculate strength indicators
  const biologyStrength = biologyTags.filter(t => t.tag.includes('strong')).length;
  const biologyWeakness = biologyTags.filter(t => t.tag.includes('weak')).length;
  const chemistryStrength = chemistryTags.filter(t => t.tag.includes('strong')).length;
  const chemistryWeakness = chemistryTags.filter(t => t.tag.includes('weak')).length;
  const physicsStrength = physicsTags.filter(t => t.tag.includes('strong')).length;
  const physicsWeakness = physicsTags.filter(t => t.tag.includes('weak')).length;

  // Calculate scores with adjustments
  const biologyScore = Math.max(0, Math.min(100, 
    baseScore + (biologyStrength * 5) - (biologyWeakness * 8)
  ));
  const chemistryScore = Math.max(0, Math.min(100, 
    baseScore + (chemistryStrength * 5) - (chemistryWeakness * 8)
  ));
  const physicsScore = Math.max(0, Math.min(100, 
    baseScore + (physicsStrength * 5) - (physicsWeakness * 8)
  ));

  return {
    Biology: biologyScore,
    Chemistry: chemistryScore,
    Physics: physicsScore,
  };
}










