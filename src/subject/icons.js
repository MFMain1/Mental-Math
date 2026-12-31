/**
 * subject/icons.js: the icons that stand for this subject inside the app.
 * Pick any icon from https://lucide.dev/icons (they are bundled, so they work offline):
 * import it by its name in PascalCase and assign it below.
 *
 * The Home Screen icon and favicon are image files in public/ (see NEW_SUBJECT.md).
 */
import { createLucideIcon, ListChecks, Shapes } from 'lucide-react'

/** Spins on the loading screen while saved progress opens: a small abacus, drawn here. */
export const AppIcon = createLucideIcon('Abacus', [
  ['rect', { x: '3', y: '3', width: '18', height: '18', rx: '2', key: 'frame' }],
  ['path', { d: 'M3 9h18', key: 'beam' }],
  ['path', { d: 'M8 3v18', key: 'rod1' }],
  ['path', { d: 'M16 3v18', key: 'rod2' }],
  ['circle', { cx: '8', cy: '6', r: '1.5', fill: 'currentColor', key: 'b1' }],
  ['circle', { cx: '16', cy: '6', r: '1.5', fill: 'currentColor', key: 'b2' }],
  ['circle', { cx: '8', cy: '13', r: '1.5', fill: 'currentColor', key: 'b3' }],
  ['circle', { cx: '8', cy: '17', r: '1.5', fill: 'currentColor', key: 'b4' }],
  ['circle', { cx: '16', cy: '17', r: '1.5', fill: 'currentColor', key: 'b5' }],
])

/** The method sheet: its bottom tab and the header button inside lessons and exams. */
export const ReferenceIcon = Shapes

/** The number facts tab (off for now) and its hint cards. */
export const SkillsIcon = ListChecks
