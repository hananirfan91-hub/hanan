export type PalaceZone =
  | 'exterior'
  | 'entrance'
  | 'grand-hall'
  | 'about'
  | 'skills'
  | 'projects'
  | 'experience'
  | 'contact';

export interface PalaceRoomMeta {
  id: Exclude<PalaceZone, 'exterior' | 'entrance'>;
  number: string;
  label: string;
  shortLabel: string;
  subtitle: string;
}

export const PALACE_ROOMS: PalaceRoomMeta[] = [
  {
    id: 'grand-hall',
    number: '00',
    label: 'Grand Hall',
    shortLabel: 'Hall',
    subtitle: 'Central atrium and royal entrance',
  },
  {
    id: 'about',
    number: '01',
    label: 'About Me',
    shortLabel: 'About',
    subtitle: 'Biography, education and approach',
  },
  {
    id: 'skills',
    number: '02',
    label: 'Skills & Expertise',
    shortLabel: 'Skills',
    subtitle: 'AI, Full-Stack, SEO, AEO and GEO capabilities',
  },
  {
    id: 'projects',
    number: '03',
    label: 'Projects Gallery',
    shortLabel: 'Projects',
    subtitle: 'Interactive showcase of live builds and platforms',
  },
  {
    id: 'experience',
    number: '04',
    label: 'Experience & Honors',
    shortLabel: 'Experience',
    subtitle: 'Roles, certificates and verified achievements',
  },
  {
    id: 'contact',
    number: '05',
    label: 'Contact Office',
    shortLabel: 'Contact',
    subtitle: 'Direct channels, email and verified profiles',
  },
];
