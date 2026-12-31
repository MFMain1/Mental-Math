/**
 * Small diagrams for the method sheet. Each one is a 120 x 72 SVG that shows what its entry says
 * as a picture: hops on a number line, a distance, a digit and its partner. Ones are teal, tens
 * purple and hundreds yellow. Built from the engine's primitives and registered in ./index.js.
 */
import { C, Frame, Label } from '../../components/diagrams/primitives.jsx'

const ONE = C.lime
const TEN = C.pink
const HUNDRED = C.violet

/** The number line itself, with places marked: [{ x, text, color }]. */
function Line({ y = 48, marks = [] }) {
  return (
    <g>
      <line x1={6} y1={y} x2={114} y2={y} stroke={C.axis} strokeWidth={1.2} />
      {marks.map((m) => (
        <g key={m.x}>
          <circle cx={m.x} cy={y} r={2.4} fill={m.color ?? C.text} />
          <Label x={m.x} y={y + 12} anchor="middle" color={m.color}>
            {m.text}
          </Label>
        </g>
      ))}
    </g>
  )
}

/** A hop from x1 to x2 with its size written over it (or under it). */
function Hop({ x1, x2, y = 48, h = 20, color = TEN, text }) {
  const mid = (x1 + x2) / 2
  return (
    <g>
      <path d={`M${x1} ${y} Q${mid} ${y - 2 * h} ${x2} ${y}`} fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" />
      <Label x={mid} y={h > 0 ? y - h - 3 : y - h + 9} anchor="middle" color={color}>
        {text}
      </Label>
    </g>
  )
}

/* ---------------- Module 1: add and subtract from the left ---------------- */

export function TensThenOnes() {
  return (
    <Frame label="From 48, a long hop of 30 to 78, then a short hop of 6 to 84">
      <Line marks={[{ x: 14, text: '48' }, { x: 78, text: '78', color: TEN }, { x: 102, text: '84', color: ONE }]} />
      <Hop x1={14} x2={78} text="+30" />
      <Hop x1={78} x2={102} h={14} color={ONE} text="+6" />
    </Frame>
  )
}

function Bar({ x, y, w, color, text }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={14} rx={4} fill={color} fillOpacity={0.3} stroke={color} strokeWidth={1.2} />
      <Label x={x + w / 2} y={y + 10} anchor="middle" color={color}>
        {text}
      </Label>
    </g>
  )
}

export function SwapOrder() {
  return (
    <Frame label="Two bars, 17 then 68 and 68 then 17, with the same total length">
      <Bar x={10} y={14} w={24} color={ONE} text="17" />
      <Bar x={35} y={14} w={75} color={TEN} text="68" />
      <Bar x={10} y={42} w={75} color={TEN} text="68" />
      <Bar x={86} y={42} w={24} color={ONE} text="17" />
    </Frame>
  )
}

export function SizeFromTens() {
  return (
    <Frame label="A floor of 70 set by the tens, with a band of 18 above it for the ones">
      <Line marks={[{ x: 58, text: '70', color: TEN }, { x: 104, text: '88', color: ONE }]} />
      <rect x={58} y={36} width={46} height={12} rx={3} fill={ONE} fillOpacity={0.25} />
      <Hop x1={8} x2={58} text="tens" />
      <Label x={81} y={31} anchor="middle" color={ONE}>
        ones
      </Label>
    </Frame>
  )
}

export function Overshoot() {
  return (
    <Frame label="From 48, a hop of 40 to 88, then a step back of 1 to 87">
      <Line y={42} marks={[{ x: 12, text: '48' }]} />
      <Hop x1={12} x2={102} y={42} h={24} text="+40" />
      <path d="M102 42 Q95 58 88 42" fill="none" stroke={ONE} strokeWidth={2} strokeLinecap="round" />
      <circle cx={88} cy={42} r={2.6} fill={ONE} />
      <Label x={95} y={62} anchor="middle" color={ONE}>
        −1
      </Label>
    </Frame>
  )
}

export function MoveAcross() {
  return (
    <Frame label="Two towers, 48 and 37. Two units move across, and they become 50 and 35">
      <Bar x={10} y={14} w={56} color={TEN} text="48" />
      <Bar x={68} y={14} w={42} color={HUNDRED} text="37" />
      <Bar x={10} y={42} w={62} color={TEN} text="50" />
      <Bar x={74} y={42} w={36} color={HUNDRED} text="35" />
      <path d="M72 30 H66" stroke={ONE} strokeWidth={2} strokeLinecap="round" />
      <path d="M66 30 l3 -2.5 M66 30 l3 2.5" stroke={ONE} strokeWidth={1.6} strokeLinecap="round" />
      <Label x={77} y={38} color={ONE}>
        2
      </Label>
    </Frame>
  )
}

export function CountUp() {
  return (
    <Frame label="From 47, a short hop of 3 to 50, then a long hop of 33 to 83">
      <Line marks={[{ x: 12, text: '47' }, { x: 32, text: '50', color: ONE }, { x: 106, text: '83', color: TEN }]} />
      <Hop x1={12} x2={32} h={13} color={ONE} text="+3" />
      <Hop x1={32} x2={106} h={22} text="+33" />
    </Frame>
  )
}

export function SlideBoth() {
  const gap = (x, y, l, r, color) => (
    <g>
      <line x1={x} y1={y} x2={x + 66} y2={y} stroke={color} strokeWidth={4} strokeLinecap="round" strokeOpacity={0.55} />
      <Label x={x - 4} y={y + 3} anchor="end" color={color}>
        {l}
      </Label>
      <Label x={x + 71} y={y + 3} color={color}>
        {r}
      </Label>
    </g>
  )
  return (
    <Frame label="The gap from 47 to 83 slides right by 3 and becomes the gap from 50 to 86">
      {gap(16, 20, '47', '83', TEN)}
      {gap(26, 52, '50', '86', ONE)}
      <path d="M48 31 L56 41 M56 41 l-5 -1.4 M56 41 l-0.6 -5" fill="none" stroke={C.text} strokeWidth={1.4} strokeLinecap="round" />
      <Label x={62} y={39}>+3 each</Label>
    </Frame>
  )
}

export function TakeFromLeft() {
  return (
    <Frame label="From 87, a long hop back of 30 to 57, then a short hop back of 4 to 53">
      <Line marks={[{ x: 14, text: '53', color: ONE }, { x: 36, text: '57', color: TEN }, { x: 104, text: '87' }]} />
      <Hop x1={104} x2={36} h={22} text="−30" />
      <Hop x1={36} x2={14} h={13} color={ONE} text="−4" />
    </Frame>
  )
}

export function NinesThenTen() {
  const cols = [
    ['6', '3', '9', HUNDRED],
    ['3', '6', '9', TEN],
    ['7', '3', '10', ONE],
  ]
  return (
    <Frame label="The digits 6, 3, 7 with their partners 3, 6, 3, which make 9, 9 and 10">
      {cols.map(([top, low, sum, color], i) => (
        <g key={sum + top}>
          <Label x={30 + i * 30} y={20} anchor="middle" size={13} color={color}>
            {top}
          </Label>
          <Label x={30 + i * 30} y={38} anchor="middle" size={13} color={color}>
            {low}
          </Label>
          <line x1={20 + i * 30} y1={44} x2={40 + i * 30} y2={44} stroke={C.axis} strokeWidth={1} />
          <Label x={30 + i * 30} y={57} anchor="middle" size={10}>
            {sum}
          </Label>
        </g>
      ))}
    </Frame>
  )
}
