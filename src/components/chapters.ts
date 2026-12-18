/** Chapter map — single source for nav, chapter rail and mobile menu. */
export interface Chapter { id: string; label: string; inNav: boolean }

export const chapters: Chapter[] = [
  { id: 'intro', label: 'Intro', inNav: false },
  { id: 'about', label: 'About', inNav: true },
  { id: 'what-i-do', label: 'What I do', inNav: true },
  { id: 'experience', label: 'Experience', inNav: true },
  { id: 'work', label: 'Work', inNav: false },
  { id: 'skills', label: 'Skills', inNav: true },
  { id: 'achievements', label: 'Achievements', inNav: false },
  { id: 'contact', label: 'Contact', inNav: true },
];
