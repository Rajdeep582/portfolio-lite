/**
 * Optional features — status "to be decided" by Rajdeep.
 * Built and tested, but OFF. Set a flag to true to ship it; when false, no markup or JS is emitted.
 */
export const features = {
  /** Light/dark toggle in the nav; respects system preference, remembers choice. */
  darkMode: false,
  /** Ctrl/⌘ + K quick-jump palette. */
  commandPalette: false,
  /** One-screen recruiter summary, opened with the "R" key or the nav button. */
  recruiterSnapshot: false,
} as const;
