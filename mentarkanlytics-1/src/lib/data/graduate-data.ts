/**
 * GRADUATE ANALYTICS DATA
 * 
 * Degree types, streams, and related data
 */

import { DegreeOption, StreamOption, DegreeType, Stream } from '../types/graduate';

export const degreeOptions: DegreeOption[] = [
  {
    id: 'engineering',
    label: 'Engineering / Technology',
    icon: '⚙️',
    gradient: 'from-blue-500 to-cyan-400',
    description: 'B.Tech, B.E. (4 Years)',
  },
  {
    id: 'commerce',
    label: 'Commerce / Management',
    icon: '📈',
    gradient: 'from-emerald-500 to-teal-400',
    description: 'B.Com, BBA, BA Economics (3 Years)',
  },
  {
    id: 'science',
    label: 'Science (Pure / Applied)',
    icon: '⚛️',
    gradient: 'from-purple-500 to-violet-400',
    description: 'B.Sc (3 Years)',
  },
  {
    id: 'arts',
    label: 'Arts & Humanities',
    icon: '📚',
    gradient: 'from-rose-500 to-pink-400',
    description: 'BA (3 Years)',
  },
  {
    id: 'bpharm',
    label: 'Pharmacy',
    icon: '💊',
    gradient: 'from-orange-500 to-amber-400',
    description: 'B.Pharm (4 Years)',
  },
];

export const streamOptions: StreamOption[] = [
  // Engineering Streams
  {
    id: 'cs_it',
    label: 'Computer Science / IT',
    icon: '💻',
    applicable_degrees: ['engineering'],
  },
  {
    id: 'mechanical',
    label: 'Mechanical Engineering',
    icon: '⚙️',
    applicable_degrees: ['engineering'],
  },
  {
    id: 'electrical',
    label: 'Electrical Engineering',
    icon: '⚡',
    applicable_degrees: ['engineering'],
  },
  {
    id: 'electronics',
    label: 'Electronics Engineering',
    icon: '🔌',
    applicable_degrees: ['engineering'],
  },
  // Commerce Streams
  {
    id: 'bcom',
    label: 'B.Com (General Commerce)',
    icon: '📊',
    applicable_degrees: ['commerce'],
  },
  {
    id: 'bba',
    label: 'BBA (Management-Oriented)',
    icon: '💼',
    applicable_degrees: ['commerce'],
  },
  {
    id: 'ba_economics',
    label: 'BA Economics (Finance-Oriented)',
    icon: '📈',
    applicable_degrees: ['commerce'],
  },
  // Science Streams
  {
    id: 'computer_science',
    label: 'B.Sc. Computer Science',
    icon: '💻',
    applicable_degrees: ['science'],
  },
  {
    id: 'biotechnology',
    label: 'B.Sc. Biotechnology / Life Sciences',
    icon: '🧬',
    applicable_degrees: ['science'],
  },
  {
    id: 'mathematics',
    label: 'Mathematics',
    icon: 'π',
    applicable_degrees: ['science'],
  },
  {
    id: 'physics',
    label: 'B.Sc. Physics',
    icon: '⚛️',
    applicable_degrees: ['science'],
  },
  {
    id: 'chemistry',
    label: 'B.Sc. Chemistry',
    icon: '⚗️',
    applicable_degrees: ['science'],
  },
  {
    id: 'biology',
    label: 'B.Sc. Biology',
    icon: '🧬',
    applicable_degrees: ['science'],
  },
  // Arts Streams (ordered by popularity and support)
  {
    id: 'psychology',
    label: 'BA Psychology',
    icon: '🧠',
    applicable_degrees: ['arts'],
    description: 'Explore human behavior, mental processes, and psychological research methods',
  },
  {
    id: 'political_science',
    label: 'BA Political Science',
    icon: '🏛️',
    applicable_degrees: ['arts'],
    description: 'Study political systems, governance, and public policy analysis',
  },
  {
    id: 'sociology',
    label: 'BA Sociology',
    icon: '👥',
    applicable_degrees: ['arts'],
    description: 'Understand social structures, relationships, and cultural dynamics',
  },
  {
    id: 'mass_communication',
    label: 'BA Mass Communication / Media Studies',
    icon: '🎤',
    applicable_degrees: ['arts'],
    description: 'Learn media production, journalism, and communication strategies',
  },
  {
    id: 'ba_general',
    label: 'BA General',
    icon: '📚',
    applicable_degrees: ['arts'],
    description: 'Flexible program exploring multiple subjects across humanities',
  },
  // Note: BA English removed - not yet supported
  // Pharmacy Streams
  {
    id: 'bpharm',
    label: 'B.Pharm (Bachelor of Pharmacy)',
    icon: '💊',
    applicable_degrees: ['bpharm'],
  },
];

export function getStreamsForDegree(degreeType: DegreeType | null): StreamOption[] {
  if (!degreeType) return [];
  return streamOptions.filter(stream => stream.applicable_degrees.includes(degreeType));
}

export function getDegreeConfig(degreeType: DegreeType | null) {
  if (!degreeType) return null;
  return degreeOptions.find(d => d.id === degreeType);
}

export function getStreamLabel(streamId: Stream | null): string {
  if (!streamId) return '';
  const stream = streamOptions.find(s => s.id === streamId);
  return stream?.label || '';
}








