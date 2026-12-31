/**
 * Diagram registry for this subject's reference sheet. An entry's "diagram" field in a module's
 * "equations" list names one of these. scripts/check-content.mjs reads the keys between the
 * braces below, so keep one per line.
 */
import * as D from './shapes.jsx'

export const DIAGRAMS = {
  'tens-then-ones': D.TensThenOnes,
  'swap-order': D.SwapOrder,
  'size-from-tens': D.SizeFromTens,
  overshoot: D.Overshoot,
  'move-across': D.MoveAcross,
  'count-up': D.CountUp,
  'slide-both': D.SlideBoth,
  'take-from-left': D.TakeFromLeft,
  'nines-then-ten': D.NinesThenTen,
}
