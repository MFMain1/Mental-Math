/**
 * number-line: numbers are places on a line, sums are hops and differences are distances.
 * Ones hop in teal, tens in purple and hundreds in yellow, as in every picture of this app.
 *
 * mode 'hop'    start + a walk: its tens, then its ones (or ones first with onesFirst);
 *               swap: true sets off from start2 instead, toward the same end
 * mode 'round'  start + a walk done by overshooting to the next round hop, then stepping back
 * mode 'split'  two lengths laid end to end; the bead is the join between them
 * mode 'gap'    two beads and the distance between them; a finger between the beads slides both
 *               (lock: true allows only that slide)
 * mode 'change' a price and the 100 or 1,000 it is paid with, with the digits of both below
 *
 * quiet: true hides the readouts, for a question that asks for what they would show.
 *
 * Outputs: { add, sum } for hops, { left, right, easy } for split, { a, b, gap, easy } for gap and
 * { price, change } for change. easy is 1 when a number is round, so nothing carries or borrows.
 */
import { COLORS, clamp, clear, circle, line, readout, roundRect, text } from '../../utils/draw.js'

const ONE = COLORS.lime
const TEN = COLORS.pink
const HUNDRED = COLORS.violet
const commas = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, ',')

/** A number as readout pieces, each digit in the color of its place. */
function places(n) {
  const s = String(n)
  return [...s].map((d, i) => [(s.length > 3 && i === s.length - 3 ? ',' : '') + d, [ONE, TEN, HUNDRED][s.length - 1 - i] ?? COLORS.text])
}

/** An abacus bead threaded on the line. */
function bead(ctx, x, y, color, active) {
  ctx.save()
  ctx.globalAlpha = active ? 0.28 : 0.16
  ctx.fillStyle = color
  roundRect(ctx, x - 21, y - 25, 42, 50, 20)
  ctx.fill()
  ctx.globalAlpha = 1
  roundRect(ctx, x - 12, y - 16, 24, 32, 11)
  ctx.fill()
  ctx.strokeStyle = COLORS.bg
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(x, y - 8)
  ctx.lineTo(x, y + 8)
  ctx.stroke()
  ctx.restore()
}

/** One hop from x1 to x2 as an arc over the line (or under it), with its size at the top. */
function hop(ctx, x1, x2, y, color, label, { under = false, height } = {}) {
  const wide = Math.abs(x2 - x1)
  if (wide < 1) return
  const h = (height ?? Math.min(46, 12 + wide * 0.5)) * (under ? -1 : 1)
  const mid = (x1 + x2) / 2
  ctx.save()
  ctx.strokeStyle = color
  ctx.lineWidth = 3
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.moveTo(x1, y)
  ctx.quadraticCurveTo(mid, y - h * 2, x2, y)
  ctx.stroke()
  ctx.fillStyle = color
  ctx.beginPath()
  ctx.arc(x2, y, 4, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()
  if (label) text(ctx, label, mid, y - h - (under ? -11 : 11), { align: 'center', size: 13, weight: 700, color })
}

export default {
  defaults: { mode: 'hop', lo: 40, hi: 100, start: 48, start2: 48, swap: false, end: 48, a: 47, b: 83, total: 100, price: 30, step: 1, lock: false, onesFirst: false, quiet: false },
  aspect: 1.45,

  init(p) {
    return { end: p.end, a: p.a, b: p.b, price: p.price, drag: null, from: null }
  },

  /** Where a walk sets off. */
  from: (p) => (p.swap ? p.start2 : p.start),

  bounds(p) {
    return p.mode === 'change' ? [0, p.total] : [p.lo, p.hi]
  },

  layout(w, h, p) {
    const [lo, hi] = this.bounds(p)
    const left = 24
    const right = w - 24
    const y = p.mode === 'change' ? h * 0.5 : h * 0.64
    const k = (right - left) / (hi - lo)
    return { left, right, y, X: (n) => left + (n - lo) * k, at: (x) => lo + (x - left) / k }
  },

  ruler(ctx, p, { left, right, y, X }) {
    const [lo, hi] = this.bounds(p)
    line(ctx, left - 10, y, right + 10, y, { color: COLORS.axis, width: 2 })
    const big = hi - lo > 200 ? 100 : 10
    const every = hi - lo > 60 ? 2 : 1
    for (let n = Math.ceil(lo / big) * big, i = 0; n <= hi; n += big, i++) {
      line(ctx, X(n), y - 6, X(n), y + 6, { color: COLORS.axis, width: 1.5 })
      if ((n / big) % every === 0) text(ctx, commas(n), X(n), y + 34, { align: 'center', size: 11, color: COLORS.muted })
    }
  },

  draw(ctx, s, p, view) {
    clear(ctx, view.w, view.h)
    this.ruler(ctx, p, view.layout)
    if (p.mode === 'gap') this.drawGap(ctx, s, p, view)
    else if (p.mode === 'change') this.drawChange(ctx, s, p, view)
    else if (p.mode === 'split') this.drawSplit(ctx, s, p, view)
    else this.drawWalk(ctx, s, p, view)
  },

  drawWalk(ctx, s, p, view) {
    const { X, y } = view.layout
    const start = this.from(p)
    const end = Math.max(s.end, start)
    const add = end - start
    const ones = add % 10
    const tens = add - ones
    circle(ctx, X(start), y, 6, { color: COLORS.text, width: 2.5 })
    if (X(end) - X(start) > 26) text(ctx, String(start), X(start), y + 50, { align: 'center', size: 13, weight: 700, color: COLORS.muted })

    const tensHops = (from) => {
      for (let i = 0; i < tens / 10; i++) hop(ctx, X(from + i * 10), X(from + (i + 1) * 10), y, TEN, p.quiet ? '' : '+10')
    }
    if (p.mode === 'round') {
      const up = Math.ceil(add / 10) * 10
      const back = up - add
      for (let i = 0; i < up / 10; i++) hop(ctx, X(start + i * 10), X(start + (i + 1) * 10), y, TEN, '+10')
      bead(ctx, X(end), y, TEN, s.drag)
      if (back) hop(ctx, X(start + up), X(end), y, ONE, '', { under: true, height: 22 })
      if (add) {
        const x = 8 + readout(ctx, 8, 8, [[`${start} + `, COLORS.muted], ...places(add), [' = ', COLORS.muted], [`${end}`, COLORS.text]], { size: 15, height: 30 })
        readout(ctx, x + 6, 8, [[`${start} + `, COLORS.muted], [`${up}`, TEN], ...(back ? [[' − ', COLORS.muted], [`${back}`, ONE]] : [])], { size: 15, height: 30 })
      }
    } else {
      if (p.onesFirst) {
        if (ones) hop(ctx, X(start), X(start + ones), y, ONE, p.quiet ? '' : `+${ones}`)
        tensHops(start + ones)
      } else {
        tensHops(start)
        if (ones) hop(ctx, X(start + tens), X(end), y, ONE, p.quiet ? '' : `+${ones}`)
      }
      bead(ctx, X(end), y, TEN, s.drag)
      if (add && !p.quiet) {
        const x = 8 + readout(ctx, 8, 8, [[`${start} + `, COLORS.muted], ...places(add), [' = ', COLORS.muted], [`${end}`, COLORS.text]], { size: 15, height: 30 })
        const stop = p.onesFirst ? start + ones : start + tens
        if (ones && tens) readout(ctx, x + 6, 8, [['say ', COLORS.muted], [`${stop}`, p.onesFirst ? ONE : TEN], [`, ${end}`, COLORS.text]], { size: 15, height: 30 })
      }
    }
    if (!add) text(ctx, 'Drag the bead to the right', view.w / 2, 24, { align: 'center', size: 14, color: COLORS.muted })
    else if (p.mode === 'round' && add % 10) {
      const x = clamp(X(end), 60, view.w - 60)
      readout(ctx, x, y + 46, [[`${end + 10 - (add % 10)}`, TEN], [' − ', COLORS.muted], [`${10 - (add % 10)}`, ONE], [' = ', COLORS.muted], [`${end}`, COLORS.text]], { size: 14, align: 'center' })
    } else text(ctx, String(end), X(end), y + 50, { align: 'center', size: 13, weight: 700 })
  },

  drawSplit(ctx, s, p, view) {
    const { X, y } = view.layout
    const left = s.end
    const right = p.total - left
    line(ctx, X(0), y, X(left), y, { color: TEN, width: 9 })
    line(ctx, X(left), y, X(p.total), y, { color: HUNDRED, width: 9 })
    bead(ctx, X(left), y, COLORS.text, s.drag)
    text(ctx, String(left), X(left / 2), y - 26, { align: 'center', size: 17, weight: 700, color: TEN })
    text(ctx, String(right), X(left + right / 2), y - 26, { align: 'center', size: 17, weight: 700, color: HUNDRED })
    text(ctx, String(p.total), X(p.total), y + 50, { align: 'center', size: 13, weight: 700 })
    const x = 8 + readout(ctx, 8, 8, [[`${left}`, TEN], [' + ', COLORS.muted], [`${right}`, HUNDRED], [' = ', COLORS.muted], [`${p.total}`, COLORS.text]], { size: 15, height: 30 })
    if (this.output(s, p).easy) readout(ctx, x + 6, 8, [['nothing to carry', ONE]], { size: 13, height: 30 })
  },

  drawGap(ctx, s, p, view) {
    const { X, y } = view.layout
    const { a, b } = s
    const gap = b - a
    const round = Math.ceil(a / 10) * 10
    if (gap) {
      if (round >= b || round === a) hop(ctx, X(a), X(b), y - 16, round === a ? TEN : ONE, `${gap}`)
      else {
        hop(ctx, X(a), X(round), y - 16, ONE, `${round - a}`, { height: 20 })
        hop(ctx, X(round), X(b), y - 16, TEN, `${b - round}`)
      }
    }
    line(ctx, X(a), y, X(b), y, { color: COLORS.text, width: 5, alpha: 0.35 })
    bead(ctx, X(a), y, TEN, s.drag === 'a' || s.drag === 'both')
    bead(ctx, X(b), y, HUNDRED, s.drag === 'b' || s.drag === 'both')
    const close = X(b) - X(a) < 26
    text(ctx, String(a), X(a) - (close ? 10 : 0), y + 52, { align: 'center', size: 14, weight: 700, color: TEN })
    text(ctx, String(b), X(b) + (close ? 10 : 0), y + 52, { align: 'center', size: 14, weight: 700, color: HUNDRED })
    const x = 8 + readout(ctx, 8, 8, [[`${b}`, HUNDRED], [' − ', COLORS.muted], [`${a}`, TEN], [' = ', COLORS.muted], [`${gap}`, COLORS.text]], { size: 15, height: 30 })
    if (a % 10 === 0 && gap) readout(ctx, x + 6, 8, [['nothing to borrow', ONE]], { size: 13, height: 30 })
  },

  drawChange(ctx, s, p, view) {
    const { X, y } = view.layout
    const { total } = p
    const { price } = s
    const change = total - price
    const ten = Math.ceil(price / 10) * 10
    const hundred = Math.min(total, Math.ceil(price / 100) * 100)
    const tall = { height: 26 }
    if (!p.quiet) {
      hop(ctx, X(price), X(ten), y - 14, ONE, total > 100 ? '' : `${ten - price}`, tall)
      hop(ctx, X(ten), X(hundred), y - 14, TEN, hundred - ten ? `${hundred - ten}` : '', tall)
      hop(ctx, X(hundred), X(total), y - 14, HUNDRED, total - hundred ? `${total - hundred}` : '', tall)
    }
    bead(ctx, X(price), y, TEN, s.drag)
    circle(ctx, X(total), y, 6, { color: COLORS.text, width: 2.5 })
    if (p.quiet) {
      text(ctx, String(price), X(price), y - 38, { align: 'center', size: 15, weight: 700 })
      return
    }
    readout(ctx, 8, 8, [[`${commas(total)} − `, COLORS.muted], [`${price}`, COLORS.text], [' = ', COLORS.muted], ...places(change)], { size: 15, height: 30 })

    // The digits of the price and of the change, place by place.
    const n = String(total).length - 1
    const digits = (v) => String(v).padStart(n, '0').slice(-n)
    const P = digits(price)
    const C = digits(change)
    const last = P.search(/0*$/) - 1 // the last digit that is not zero
    const colW = 58
    const x0 = view.w / 2 - ((n - 1) * colW) / 2 + 28
    const top = view.h - 62
    text(ctx, 'price', x0 - 74, top, { align: 'center', size: 12, color: COLORS.muted })
    text(ctx, 'change', x0 - 74, top + 22, { align: 'center', size: 12, color: COLORS.muted })
    for (let i = 0; i < n; i++) {
      const x = x0 + i * colW
      const color = [ONE, TEN, HUNDRED][n - 1 - i]
      text(ctx, P[i], x, top, { align: 'center', size: 18, weight: 700, color })
      text(ctx, C[i], x, top + 22, { align: 'center', size: 18, weight: 700, color })
      line(ctx, x - 14, top + 34, x + 14, top + 34, { color: COLORS.faint, width: 1 })
      text(ctx, String(i < last ? 9 : i === last ? 10 : 0), x, top + 46, { align: 'center', size: 14, weight: 700, color: COLORS.text })
    }
  },

  pointerDown(s, pt, p, view) {
    const { X, y } = view.layout
    if (Math.abs(pt.y - y) > 90) return false
    if (p.mode !== 'gap') s.drag = 'end'
    else {
      const da = Math.abs(pt.x - X(s.a))
      const db = Math.abs(pt.x - X(s.b))
      const between = pt.x > X(s.a) && pt.x < X(s.b)
      s.drag = p.lock || (between && Math.min(da, db) > 20) ? 'both' : da < db ? 'a' : 'b'
      s.from = { x: pt.x, a: s.a, b: s.b }
    }
    this.pointerMove(s, pt, p, view)
    return true
  },

  pointerMove(s, pt, p, view) {
    if (!s.drag) return
    const { at } = view.layout
    const [lo, hi] = this.bounds(p)
    const n = Math.round(at(pt.x) / p.step) * p.step
    if (p.mode === 'gap') {
      if (s.drag === 'both') {
        const by = clamp(Math.round(at(pt.x) - at(s.from.x)), lo - s.from.a, hi - s.from.b)
        s.a = s.from.a + by
        s.b = s.from.b + by
      } else if (s.drag === 'a') s.a = clamp(n, lo, s.b)
      else s.b = clamp(n, s.a, hi)
    } else if (p.mode === 'change') s.price = clamp(n, p.step, p.total - p.step)
    else if (p.mode === 'split') s.end = clamp(n, 0, p.total)
    else s.end = clamp(n, this.from(p), hi)
    s.changed = true
  },

  pointerUp(s) {
    s.drag = null
    s.changed = true
  },

  action(s, id, p) {
    if (id === 'reset') Object.assign(s, this.init(p))
    if (id === 'up') s.price = Math.min(p.total - 1, s.price + 1)
    if (id === 'down') s.price = Math.max(1, s.price - 1)
    s.changed = true
  },

  output(s, p) {
    if (p.mode === 'gap') return { a: s.a, b: s.b, gap: s.b - s.a, easy: s.a % 10 === 0 ? 1 : 0 }
    if (p.mode === 'split') return { left: s.end, right: p.total - s.end, easy: s.end % 10 === 0 || (p.total - s.end) % 10 === 0 ? 1 : 0 }
    if (p.mode === 'change') return { price: s.price, change: p.total - s.price }
    return { add: Math.max(0, s.end - this.from(p)), sum: Math.max(s.end, this.from(p)) }
  },
}
