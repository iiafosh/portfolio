// Club artwork drawn as SVG: the real member IDs and the print on each
// club's shirt, redrawn from photos of the originals. Everything here is
// plain shapes and text, so it stays sharp at any size.

import { useId } from "react"

import { site } from "@/content/site"

const GOLD = "#c9a24e"
const GOLD_LIGHT = "#e9cf8a"

function useSvgId(name: string) {
  return `${name}-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`
}

/* ── Small marks shared by the IDs and the shirts ───────────────────── */

export function MsSquares({ x = 0, y = 0, s = 12 }: { x?: number; y?: number; s?: number }) {
  const h = s / 2 - s * 0.04
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={h} height={h} fill="#f25022" />
      <rect x={s - h} width={h} height={h} fill="#7fba00" />
      <rect y={s - h} width={h} height={h} fill="#00a4ef" />
      <rect x={s - h} y={s - h} width={h} height={h} fill="#ffb900" />
    </g>
  )
}

function EyeOfHorus({ color, x = 0, y = 0, s = 1 }: { color: string; x?: number; y?: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={color} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 4 Q20 -3 38 3" />
      <path d="M4 12 Q20 2 36 12 Q20 20 4 12Z" />
      <circle cx="20" cy="11.5" r="3.6" fill={color} stroke="none" />
      <path d="M17 19 L15 27 Q13 31 9 29" />
      <path d="M24 18 Q27 26 33 25 Q37 23 35 19" />
    </g>
  )
}

/** Horus University's logo: the eye in a box, then HUE. */
export function HueLogo({ color, bg, x = 0, y = 0, s = 1 }: { color: string; bg: string; x?: number; y?: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect width="36" height="34" fill={color} />
      <EyeOfHorus color={bg} x={4} y={6} s={0.7} />
      <rect x="40" y="1.2" width="94" height="31.6" fill="none" stroke={color} strokeWidth="2.4" />
      <text x="87" y="27.5" textAnchor="middle" fontSize="27" fontWeight="800" fill={color} style={{ fontFamily: "var(--font-display)" }}>
        HUE
      </text>
      <text x="67" y="45" textAnchor="middle" fontSize="7.4" fill={color} opacity="0.85" style={{ letterSpacing: "0.04em" }}>
        HORUS UNIVERSITY — EGYPT
      </text>
    </g>
  )
}

/** A robot head in profile with the eye of Horus: the AXIS emblem. */
export function RobotHead({ x = 0, y = 0, s = 1, eye = "#e8c46a" }: { x?: number; y?: number; s?: number; eye?: string }) {
  const g = useSvgId("robot")
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        <linearGradient id={g} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#6f8bb5" />
          <stop offset="0.55" stopColor="#3a5079" />
          <stop offset="1" stopColor="#1c2b49" />
        </linearGradient>
      </defs>
      {/* neck */}
      <path d="M38 74 L40 100 M46 76 L47 100 M54 76 L54 100 M61 74 L60 100" stroke="#5c75a0" strokeWidth="2.2" />
      <path d="M30 22 Q48 6 68 14 Q82 22 84 40 L88 50 L82 54 L84 62 Q82 70 74 71 L67 72 L64 80 Q50 86 36 80 Q24 68 22 48 Q22 32 30 22Z" fill={`url(#${g})`} />
      {/* helmet seams */}
      <g fill="none" stroke="#9fb4d6" strokeOpacity="0.55" strokeWidth="1.3">
        <path d="M30 24 Q46 30 50 50 Q50 66 40 78" />
        <path d="M56 12 Q60 26 62 38" />
        <path d="M64 56 L76 58" />
      </g>
      {/* ear disc */}
      <circle cx="40" cy="50" r="11" fill="#2a3d62" stroke="#9fb4d6" strokeOpacity="0.7" strokeWidth="1.6" />
      <circle cx="40" cy="50" r="5" fill="#4a6593" />
      <EyeOfHorus color={eye} x={62} y={36} s={0.5} />
    </g>
  )
}

/** A ring seal with text running round the top and bottom. */
function RingSeal({
  cx,
  cy,
  r,
  top,
  bottom,
  ring,
  band,
  text,
  face,
  children,
}: {
  cx: number
  cy: number
  r: number
  top: string
  bottom: string
  ring: string
  band: string
  text: string
  face: string
  children: React.ReactNode
}) {
  const t = useSvgId("seal-top")
  const b = useSvgId("seal-bottom")
  const rt = r * 0.8
  const rb = r * 0.9
  const fs = r * 0.15
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={band} stroke={ring} strokeWidth={r * 0.05} />
      <circle cx={cx} cy={cy} r={r * 0.66} fill={face} stroke={ring} strokeWidth={r * 0.03} />
      <path id={t} d={`M${cx - rt} ${cy} A${rt} ${rt} 0 0 1 ${cx + rt} ${cy}`} fill="none" />
      <path id={b} d={`M${cx - rb} ${cy} A${rb} ${rb} 0 0 0 ${cx + rb} ${cy}`} fill="none" />
      <text fontSize={fs} fontWeight="700" fill={text} style={{ letterSpacing: "0.04em" }}>
        <textPath href={`#${t}`} startOffset="50%" textAnchor="middle">
          {top}
        </textPath>
      </text>
      <text fontSize={fs} fontWeight="700" fill={text} style={{ letterSpacing: "0.04em" }}>
        <textPath href={`#${b}`} startOffset="50%" textAnchor="middle">
          {bottom}
        </textPath>
      </text>
      {children}
    </g>
  )
}

function AxisSeal({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <RingSeal
      cx={cx}
      cy={cy}
      r={r}
      top="ARTIFICIAL X-FACTOR INTELLIGENCE SOLUTIONS"
      bottom="HORUS UNIVERSITY IN EGYPT"
      ring={GOLD}
      band="#0d1a33"
      text={GOLD_LIGHT}
      face="#22355a"
    >
      <RobotHead x={cx - r * 0.5} y={cy - r * 0.55} s={r * 0.0105} />
    </RingSeal>
  )
}

function FacultySeal({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <RingSeal
      cx={cx}
      cy={cy}
      r={r}
      top="FACULTY OF ARTIFICIAL INTELLIGENCE"
      bottom="HORUS UNIVERSITY IN EGYPT"
      ring={GOLD}
      band="#f3efe4"
      text="#13254a"
      face="#e9e3d2"
    >
      <g stroke="#13254a" strokeOpacity="0.25" strokeWidth={r * 0.02}>
        <path d={`M${cx - r * 0.5} ${cy - r * 0.2} h${r * 0.25} v${-r * 0.2} M${cx + r * 0.5} ${cy + r * 0.25} h${-r * 0.22} v${r * 0.15}`} fill="none" />
      </g>
      <EyeOfHorus color="#13254a" x={cx - r * 0.38} y={cy - r * 0.2} s={r * 0.019} />
    </RingSeal>
  )
}

/** The winged sun disk across the top of the AXIS card. */
function WingedSun({ cx, cy }: { cx: number; cy: number }) {
  const wing = (dir: 1 | -1) => (
    <g transform={`translate(${cx} ${cy}) scale(${dir} 1)`}>
      <path d="M22 -10 Q80 -26 134 -18 L126 -8 Q80 -12 24 2Z" fill={GOLD} />
      <path d="M24 4 Q74 -4 120 -2 L110 8 Q70 8 26 14Z" fill={GOLD} opacity="0.9" />
      <g stroke="#0e2246" strokeWidth="1.4">
        {[40, 56, 72, 88, 104].map((x) => (
          <path key={x} d={`M${x} ${-20 + (x - 40) * 0.02} L${x - 2} ${10}`} />
        ))}
      </g>
    </g>
  )
  return (
    <g>
      {wing(1)}
      {wing(-1)}
      <circle cx={cx} cy={cy} r="16" fill={GOLD} />
      <circle cx={cx} cy={cy} r="9.5" fill="#0e2246" />
      <circle cx={cx} cy={cy} r="5" fill={GOLD} />
      <path d={`M${cx - 7} ${cy + 15} L${cx} ${cy + 30} L${cx + 7} ${cy + 15}Z`} fill={GOLD} />
      <path d={`M${cx - 170} ${cy - 4} H${cx - 145} M${cx + 145} ${cy - 4} H${cx + 170}`} stroke={GOLD} strokeWidth="1.5" />
    </g>
  )
}

/** One side column of hieroglyphs on the AXIS card. */
function GlyphColumn({ x }: { x: number }) {
  const w = 56
  const cx = x + w / 2
  const water = (y: number) => (
    <g key={`w${y}`}>
      {[0, 9, 18].map((d) => (
        <path key={d} d={`M${cx - 15} ${y + d} q3.75 -4 7.5 0 t7.5 0 t7.5 0 t7.5 0`} />
      ))}
    </g>
  )
  return (
    <g fill="none" stroke={GOLD} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d={`M${x} 640 V86 Q${x} 56 ${cx} 56 Q${x + w} 56 ${x + w} 86 V640`} strokeWidth="2" />
      <path d={`M${x + 8} 640 V900`} strokeWidth="1.6" opacity="0.7" />
      {/* ankh */}
      <ellipse cx={cx} cy={84} rx="7" ry="10" />
      <path d={`M${cx - 13} 98 H${cx + 13} M${cx} 94 V126`} />
      {/* falcon */}
      <path d={`M${cx - 4} 176 q6 -6 12 -2 l6 3 l-6 2 q2 12 -4 26 l8 22 h-12 q-14 -14 -6 -40 q-2 -6 2 -11z`} />
      {water(256)}
      {/* papyrus column */}
      <path d={`M${cx - 15} 318 h30 l-4 10 h-22z M${cx - 7} 328 v44 M${cx + 7} 328 v44 M${cx - 13} 372 h26 M${cx - 15} 380 h30`} />
      {/* reeds */}
      <g>
        {[-10, 0, 10].map((d) => (
          <path key={d} d={`M${cx + d} 430 q-4 -14 2 -22 M${cx + d} 430 v26`} />
        ))}
      </g>
      {/* lotus */}
      <path d={`M${cx} 538 q-14 -12 -16 -32 q10 4 16 18 q6 -14 16 -18 q-2 20 -16 32z M${cx} 520 v-24`} />
      {water(590)}
    </g>
  )
}

/** A web of stars, like the one behind the photo on the AXIS card. */
function Constellation({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  const pts = Array.from({ length: 18 }, (_, i) => {
    const a = (i / 18) * Math.PI * 2 - Math.PI / 2
    const rr = r * (i % 2 ? 0.82 : 1)
    return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr] as const
  })
  const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ") + "Z"
  return (
    <g opacity="0.75">
      <path d={d} fill="none" stroke={GOLD} strokeWidth="1.4" />
      {pts.map(([x, y], i) =>
        i % 3 === 0 ? <path key={`l${i}`} d={`M${x} ${y} L${x + (x < cx ? -50 : 50)} ${y}`} stroke={GOLD} strokeWidth="1" opacity="0.6" /> : null,
      )}
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="4" fill={GOLD} />
      ))}
    </g>
  )
}

function CampusClubLogo({ x, y }: { x: number; y: number }) {
  const g = useSvgId("cc")
  return (
    <g transform={`translate(${x} ${y})`}>
      <defs>
        <linearGradient id={g} x1="0" x2="1">
          <stop offset="0" stopColor="#f0663a" />
          <stop offset="1" stopColor="#e3335a" />
        </linearGradient>
      </defs>
      <MsSquares x={42} y={0} s={11} />
      <text x="57" y="9.5" fontSize="10.5" fill="#fff" fontWeight="600">
        Microsoft
      </text>
      <text x="75" y="24" textAnchor="middle" fontSize="8.6" fill="#fff" opacity="0.85">
        Student Ambassadors
      </text>
      <path d="M2 46 Q2 31 18 31 H132 Q148 31 148 46 Q148 64 132 70 Q75 98 18 70 Q2 64 2 46Z" fill="#fff" />
      <path d="M4 56 H146 Q146 66 132 72 Q75 100 18 72 Q4 66 4 56Z" fill={`url(#${g})`} />
      <text x="75" y="52" textAnchor="middle" fontSize="19" fontWeight="800" fill="#262626">
        Campus Club
      </text>
      <path d="M75 86 q-9 -10 -9 -15 a9 9 0 0 1 18 0 q0 5 -9 15z" fill="#f59e0b" />
      <circle cx="75" cy="71" r="3.4" fill="#fff" />
    </g>
  )
}

/** The ECPC logo: a pyramid under the sun with an ankh, and the letters. */
export function EcpcLogo({ x = 0, y = 0, s = 1, subtitle = true }: { x?: number; y?: number; s?: number; subtitle?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g stroke="#f6b52c" strokeWidth="2.2" strokeLinecap="round">
        {Array.from({ length: 9 }, (_, i) => {
          const a = Math.PI + (i / 8) * Math.PI
          return <path key={i} d={`M${70 + Math.cos(a) * 20} ${34 + Math.sin(a) * 20} L${70 + Math.cos(a) * 29} ${34 + Math.sin(a) * 29}`} />
        })}
      </g>
      <path d="M52 34 A18 18 0 0 1 88 34Z" fill="#f8c33c" />
      <path d="M24 62 L48 30 L62 62Z" fill="#4f7fe0" />
      <path d="M40 62 L70 20 L100 62Z" fill="#f4c21f" />
      <path d="M70 20 L100 62 L82 62Z" fill="#d99a10" />
      <g fill="none" stroke="#e8476a" strokeWidth="2.6">
        <ellipse cx="108" cy="16" rx="5" ry="7" />
        <path d="M100 26 H116 M108 23 V44" />
      </g>
      <text x="70" y="90" textAnchor="middle" fontSize="32" fontWeight="900" style={{ fontFamily: "var(--font-display)", letterSpacing: "0.02em" }}>
        <tspan fill="#4f7fe0">E</tspan>
        <tspan fill="#f2b120">C</tspan>
        <tspan fill="#f59e0b">P</tspan>
        <tspan fill="#e8476a">C</tspan>
      </text>
      {subtitle ? (
        <>
          <text x="70" y="100" textAnchor="middle" fontSize="6.4" fontWeight="700" fill="#f2b120" style={{ letterSpacing: "0.06em" }}>
            EGYPTIAN COLLEGIATE
          </text>
          <text x="70" y="108" textAnchor="middle" fontSize="6.4" fontWeight="700" fill="#f2b120" style={{ letterSpacing: "0.06em" }}>
            PROGRAMMING CONTEST
          </text>
        </>
      ) : null}
    </g>
  )
}

/** The ACPC mark on the ECPC shirt: Africa in a hexagon. */
function AcpcLogo({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M10 0 L20 5.5 V16.5 L10 22 L0 16.5 V5.5Z" fill="#f5a524" stroke="#7c5cc4" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M7 5.5 L12.5 5 L14.5 7.5 L16 10.5 L13.8 12.6 L12.6 16.5 L10.6 17.8 L9.2 13.5 L7.6 11.2 L4.4 10.6 L4 7.6Z" fill="#fff" />
      <text x="10" y="31" textAnchor="middle" fontSize="7.4" fontWeight="800" fill="#fff">
        ACPC
      </text>
    </g>
  )
}

/** The Arab Academy seal on the ECPC badge and the shirt's sleeve. */
function AastSeal({ cx, cy, r, color }: { cx: number; cy: number; r: number; color: string }) {
  return (
    <g fill="none" stroke={color} strokeWidth={r * 0.06}>
      <circle cx={cx} cy={cy} r={r} />
      <circle cx={cx} cy={cy} r={r * 0.78} strokeWidth={r * 0.03} strokeDasharray={`${r * 0.05} ${r * 0.05}`} />
      <path d={`M${cx - r * 0.3} ${cy - r * 0.25} Q${cx} ${cy - r * 0.55} ${cx + r * 0.3} ${cy - r * 0.25} V${cy + r * 0.1} Q${cx} ${cy + r * 0.45} ${cx - r * 0.3} ${cy + r * 0.1}Z`} />
      <path d={`M${cx} ${cy - r * 0.2} V${cy + r * 0.25} M${cx - r * 0.15} ${cy - r * 0.05} H${cx + r * 0.15}`} />
      <path d={`M${cx - r * 0.62} ${cy + r * 0.25} Q${cx - r * 0.5} ${cy + r * 0.62} ${cx} ${cy + r * 0.66} Q${cx + r * 0.5} ${cy + r * 0.62} ${cx + r * 0.62} ${cy + r * 0.25}`} />
    </g>
  )
}

function DenLogo({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <text x="0" y="0" fontSize="64" fontWeight="900" fill="#2f8a3c" style={{ fontFamily: "var(--font-display)", letterSpacing: "0.01em" }}>
        DEN
      </text>
      <circle cx="146" cy="-8" r="11" fill="#e2582b" />
      <text x="146" y="-4.5" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fff">
        vc
      </text>
    </g>
  )
}

function CoachAcademy({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g fill="none" stroke="#2c5aa0" strokeWidth="3.4" strokeLinecap="round">
        <path d="M-26 6 A28 24 0 1 1 26 6" />
        <path d="M-17 6 A19 16 0 1 1 18 4" />
        <path d="M-8 6 Q-6 -6 4 -6 Q10 -6 10 0" />
      </g>
      <text y="22" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#2c5aa0" style={{ letterSpacing: "0.08em" }}>
        COACH ACADEMY
      </text>
    </g>
  )
}

/* ── The three IDs ──────────────────────────────────────────────────── */

export const ID_VIEWBOX = { mcc: "0 0 600 880", icpc: "0 0 600 880", axis: "0 0 600 956" } as const

export function MccIdFront({ role }: { role: string }) {
  const bg = useSvgId("mcc-bg")
  const fade = useSvgId("mcc-fade")
  const mask = useSvgId("mcc-mask")
  const clip = useSvgId("mcc-clip")
  const w1 = useSvgId("mcc-w1")
  const w2 = useSvgId("mcc-w2")
  const foot = useSvgId("mcc-foot")
  const icons = [
    [548, 250],
    [506, 332],
    [570, 352],
    [536, 422],
    [500, 490],
  ] as const
  return (
    <>
      <defs>
        <radialGradient id={bg} cx="0.62" cy="0.32" r="0.85">
          <stop offset="0" stopColor="#c8475a" />
          <stop offset="0.45" stopColor="#951f35" />
          <stop offset="1" stopColor="#4c0b18" />
        </radialGradient>
        <radialGradient id={fade} cx="0.5" cy="0.42" r="0.55">
          <stop offset="0.6" stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </radialGradient>
        <mask id={mask}>
          <rect x="40" y="96" width="520" height="520" fill={`url(#${fade})`} />
        </mask>
        <clipPath id={clip}>
          <rect width="600" height="880" rx="34" />
        </clipPath>
        <linearGradient id={w1} x1="0" x2="1">
          <stop offset="0" stopColor="#ff8a5c" />
          <stop offset="0.5" stopColor="#f4566a" />
          <stop offset="1" stopColor="#ffb071" />
        </linearGradient>
        <linearGradient id={w2} x1="0" x2="1">
          <stop offset="0" stopColor="#c0213e" />
          <stop offset="1" stopColor="#f06a3b" />
        </linearGradient>
        <linearGradient id={foot} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#3a0912" stopOpacity="0" />
          <stop offset="0.5" stopColor="#3a0912" stopOpacity="0.85" />
          <stop offset="1" stopColor="#2c060d" />
        </linearGradient>
      </defs>
      <g clipPath={`url(#${clip})`}>
        <rect width="600" height="880" fill={`url(#${bg})`} />
        <circle cx="300" cy="350" r="250" fill="none" stroke="#fff" strokeOpacity="0.16" strokeWidth="2" />
        <circle cx="470" cy="370" r="175" fill="none" stroke="#fff" strokeOpacity="0.12" strokeWidth="2" />
        {[
          [120, 230],
          [86, 330],
          [470, 200],
          [580, 300],
          [460, 470],
          [150, 470],
        ].map(([x, y]) => (
          <circle key={`${x}${y}`} cx={x} cy={y} r="4" fill="#fff" opacity="0.55" />
        ))}
        <image href="/media/mcc-portrait.webp" x="40" y="96" width="520" height="524" preserveAspectRatio="xMidYMid slice" mask={`url(#${mask})`} />
        <g fill="none" stroke="#fff" strokeOpacity="0.6" strokeWidth="2">
          {icons.map(([x, y]) => (
            <circle key={`${x}${y}`} cx={x} cy={y} r="24" />
          ))}
          <path d="M538 244 l-6 6 6 6 M558 244 l6 6 -6 6 M551 240 l-6 20" />
          <path d="M495 338 a8 8 0 0 1 4 -14 a10 10 0 0 1 18 2 a7 7 0 0 1 2 12z" />
          <path d="M560 344 q10 -8 20 0 q4 8 -2 14 q-8 6 -18 0 q-4 -8 0 -14z M570 342 v20" />
          <path d="M526 414 a10 4 0 0 0 20 0 a10 4 0 0 0 -20 0 v16 a10 4 0 0 0 20 0 v-16" />
          <path d="M500 480 v8 M492 496 h16 M492 496 v6 M508 496 v6 M494 480 h12 v-6 h-12z" />
        </g>
        {/* the ribbons */}
        <path d="M0 520 C120 470 230 620 360 590 S540 450 600 490 L600 560 C500 540 420 680 280 680 S80 560 0 610Z" fill={`url(#${w1})`} opacity="0.92" />
        <path d="M0 600 C140 560 220 700 380 660 S560 560 600 590 L600 660 C480 640 380 740 240 730 S60 650 0 680Z" fill={`url(#${w2})`} opacity="0.85" />
        <path d="M0 560 C150 520 260 670 400 630 S560 510 600 540" fill="none" stroke="#ffd0a8" strokeOpacity="0.55" strokeWidth="3" />
        <rect y="600" width="600" height="280" fill={`url(#${foot})`} />
        <CampusClubLogo x={38} y={34} />
        <HueLogo color="#fff" bg="#9b2236" x={444} y={62} s={0.92} />
        <rect x="258" y="18" width="84" height="22" rx="11" fill="#1a0408" />
        <text x="300" y="788" textAnchor="middle" fontSize="58" fontWeight="700" fill="#fff" style={{ fontFamily: "var(--font-display)" }}>
          {site.name}
        </text>
        <text x="300" y="846" textAnchor="middle" fontSize="40" fontWeight="700" fill="#ec6a3d" style={{ fontFamily: "var(--font-display)" }}>
          {role}
        </text>
      </g>
    </>
  )
}

export function EcpcIdFront({ day, team, uni }: { day: string; team: string; uni: string }) {
  const clip = useSvgId("ecpc-clip")
  const paper = useSvgId("ecpc-paper")
  const bumps = 10
  const bw = 600 / bumps
  let header = "M0 0 H600 V196"
  for (let i = bumps - 1; i >= 0; i--) header += ` A${bw / 2} ${bw / 2 - 4} 0 0 1 ${i * bw} 196`
  header += "Z"
  return (
    <>
      <defs>
        <clipPath id={clip}>
          <rect width="600" height="880" rx="22" />
        </clipPath>
        <linearGradient id={paper} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#f1efeb" />
          <stop offset="1" stopColor="#dedad3" />
        </linearGradient>
      </defs>
      <g clipPath={`url(#${clip})`}>
        <rect width="600" height="880" fill={`url(#${paper})`} />
        {/* the faint Giza scene printed under the text */}
        <g fill="#8a857c" opacity="0.18">
          <path d="M60 420 L190 300 L320 420Z M250 420 L370 320 L490 420Z M430 420 L520 345 L610 420Z" />
          <path d="M40 640 q20 -60 80 -60 q50 0 60 30 h60 q20 0 20 30 v20 h-220z" />
          <rect y="420" width="600" height="14" />
        </g>
        <text x="300" y="282" textAnchor="middle" fontSize="80" fontWeight="900" fill="#8a857c" opacity="0.16" style={{ fontFamily: "var(--font-display)" }}>
          Contestant
        </text>
        <path d={header} fill="#58392f" />
        <path d={header} fill="none" stroke="#3e2620" strokeWidth="2" />
        <g stroke="#6d4a3f" strokeWidth="1" opacity="0.6">
          {Array.from({ length: 20 }, (_, i) => (
            <path key={i} d={`M${i * 32} 14 l16 18 l16 -18`} fill="none" />
          ))}
        </g>
        <EcpcLogo x={22} y={56} s={1.02} />
        <text x="335" y="142" textAnchor="middle" fontSize="66" fontWeight="800" fill="#f5f1ea" style={{ fontFamily: "ui-rounded, 'Arial Rounded MT Bold', var(--font-display)" }}>
          Contestant
        </text>
        <AastSeal cx={538} cy={112} r={50} color="#f5f1ea" />
        <g fill="#1c1b19" style={{ fontFamily: "'Arial Narrow', var(--font-display)" }} fontWeight="800">
          <text x="44" y="340" fontSize="48" transform="scale(0.88 1)">
            {day}
          </text>
          <text x="340" y="468" textAnchor="middle" fontSize="48" transform="scale(0.88 1)">
            {site.name.toUpperCase()}
          </text>
          <text x="340" y="570" textAnchor="middle" fontSize="42" transform="scale(0.88 1)">
            {uni}
          </text>
          <text x="340" y="664" textAnchor="middle" fontSize="42" transform="scale(0.88 1)">
            {team}
          </text>
        </g>
        <path d="M30 760 H258 M342 760 H570" stroke="#1c1b19" strokeWidth="2.4" />
        <text x="300" y="768" textAnchor="middle" fontSize="22" fontWeight="900" fill="#1c1b19" style={{ letterSpacing: "-0.12em" }}>
          {"›››› ‹‹‹‹"}
        </text>
        <DenLogo x={70} y={840} s={1} />
        <CoachAcademy x={446} y={812} />
        <path d="M60 864 H540" stroke="#1c1b19" strokeOpacity="0.5" strokeWidth="1.5" strokeDasharray="3 5" />
      </g>
    </>
  )
}

function AxisFrame({ clip, bg }: { clip: string; bg: string }) {
  return (
    <>
      <defs>
        <linearGradient id={bg} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#11264d" />
          <stop offset="0.6" stopColor="#0d1f40" />
          <stop offset="1" stopColor="#0a1832" />
        </linearGradient>
        <clipPath id={clip}>
          <rect width="600" height="956" rx="34" />
        </clipPath>
      </defs>
      <rect width="600" height="956" rx="34" fill={`url(#${bg})`} />
      <rect x="9" y="9" width="582" height="938" rx="28" fill="none" stroke={GOLD} strokeWidth="2.4" />
      <GlyphColumn x={20} />
      <GlyphColumn x={524} />
      <WingedSun cx={300} cy={58} />
    </>
  )
}

export function AxisIdFront({ title }: { title: string }) {
  const clip = useSvgId("axis-clip")
  const bg = useSvgId("axis-bg")
  const fade = useSvgId("axis-fade")
  const mask = useSvgId("axis-mask")
  const foot = useSvgId("axis-foot")
  const line = useSvgId("axis-line")
  const [first, ...rest] = site.name.toUpperCase().split(" ")
  return (
    <>
      <defs>
        <radialGradient id={fade} cx="0.5" cy="0.4" r="0.6">
          <stop offset="0.55" stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </radialGradient>
        <mask id={mask}>
          <rect x="130" y="150" width="340" height="480" fill={`url(#${fade})`} />
        </mask>
        <linearGradient id={foot} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#0d1f40" stopOpacity="0" />
          <stop offset="0.45" stopColor="#0d1f40" stopOpacity="0.92" />
          <stop offset="1" stopColor="#0a1832" />
        </linearGradient>
        <linearGradient id={line} x1="0" x2="1">
          <stop offset="0" stopColor={GOLD} stopOpacity="0" />
          <stop offset="0.5" stopColor={GOLD} />
          <stop offset="1" stopColor={GOLD} stopOpacity="0" />
        </linearGradient>
      </defs>
      <AxisFrame clip={clip} bg={bg} />
      <g clipPath={`url(#${clip})`}>
        <Constellation cx={300} cy={330} r={200} />
        <image href="/media/axis-portrait.webp" x="130" y="150" width="340" height="484" preserveAspectRatio="xMidYMid slice" mask={`url(#${mask})`} />
        <rect x="80" y="560" width="440" height="200" fill={`url(#${foot})`} />
        <HueLogo color={GOLD} bg="#0e2246" x={414} y={104} s={0.84} />
        <g fill="#fff" fontWeight="900" textAnchor="middle" style={{ fontFamily: "var(--font-display)", letterSpacing: "0.04em" }}>
          <text x="300" y="690" fontSize="58">
            {first}
          </text>
          <text x="300" y="752" fontSize="58">
            {rest.join(" ")} (AFOSH)
          </text>
        </g>
        <text x="300" y="800" textAnchor="middle" fontSize="26" fontWeight="700" fill={GOLD} style={{ letterSpacing: "0.12em" }}>
          {title.toUpperCase()}
        </text>
        <rect x="140" y="836" width="320" height="2.4" fill={`url(#${line})`} />
        <AxisSeal cx={208} cy={892} r={46} />
        <path d="M300 860 V924" stroke={GOLD} strokeWidth="2" />
        <FacultySeal cx={392} cy={892} r={46} />
      </g>
    </>
  )
}

export function AxisIdBack() {
  const clip = useSvgId("axisb-clip")
  const bg = useSvgId("axisb-bg")
  const pyr = useSvgId("axisb-pyr")
  const line = useSvgId("axisb-line")
  return (
    <>
      <defs>
        <linearGradient id={pyr} x1="0" x2="1">
          <stop offset="0" stopColor="#f0d38c" />
          <stop offset="1" stopColor="#8d6c2c" />
        </linearGradient>
        <linearGradient id={line} x1="0" x2="1">
          <stop offset="0" stopColor={GOLD} stopOpacity="0" />
          <stop offset="0.5" stopColor={GOLD} />
          <stop offset="1" stopColor={GOLD} stopOpacity="0" />
        </linearGradient>
      </defs>
      <AxisFrame clip={clip} bg={bg} />
      <g clipPath={`url(#${clip})`}>
        <g stroke={GOLD} strokeOpacity="0.22" strokeWidth="1.2" fill="none">
          <path d="M300 110 L90 560 M300 110 L510 560 M300 110 L300 560" />
          {[460, 500, 540].map((y) => (
            <path key={y} d={`M${90 + (y - 110) * 0.05} ${y} Q300 ${y - 40} ${510 - (y - 110) * 0.05} ${y}`} />
          ))}
        </g>
        <AxisSeal cx={300} cy={295} r={155} />
        <text x="300" y="560" textAnchor="middle" fontSize="76" fontWeight="800" fill="#fff" style={{ fontFamily: "var(--font-display)", letterSpacing: "0.3em" }}>
          AXIS
        </text>
        <text x="300" y="626" textAnchor="middle" fontSize="27" fill="#fff" opacity="0.88">
          Artificial X-factor
        </text>
        <text x="300" y="664" textAnchor="middle" fontSize="27" fill="#fff" opacity="0.88">
          Intelligence Solutions
        </text>
        <rect x="150" y="724" width="300" height="2" fill={`url(#${line})`} />
        <g fill={`url(#${pyr})`}>
          <path d="M80 870 L170 770 L260 870Z" />
          <path d="M340 870 L430 770 L520 870Z" />
          <path d="M190 870 L230 826 L270 870Z M330 870 L370 826 L410 870Z" opacity="0.8" />
        </g>
        <FacultySeal cx={300} cy={820} r={54} />
        <path d="M120 905 H206 M394 905 H480" stroke={GOLD} strokeWidth="2.4" />
        <text x="300" y="914" textAnchor="middle" fontSize="28" fontWeight="700" fill={GOLD}>
          @axis.hue
        </text>
      </g>
    </>
  )
}

/* ── Shirt prints, in the shirt's 200 × 240 box ─────────────────────── */

/** The patch on the chest of the MCC team T-shirt. */
export function MccShirtFront() {
  return (
    <g transform="translate(114 54)">
      <path d="M0 0 H34 V25 Q34 36 17 43 Q0 36 0 25Z" fill="#26307d" stroke="#4aa8e8" strokeWidth="2.4" />
      <text x="17" y="9.5" textAnchor="middle" fontSize="5" fontWeight="700" fill="#fff">
        Microsoft
      </text>
      <text x="17" y="15" textAnchor="middle" fontSize="5" fill="#fff">
        Learn
      </text>
      <rect x="-3" y="18" width="40" height="7.4" fill="#1a1f4d" />
      <text x="17" y="23.4" textAnchor="middle" fontSize="3.1" fontWeight="700" fill="#fff" style={{ letterSpacing: "0.02em" }}>
        STUDENT AMBASSADOR
      </text>
      <g stroke="#3fc1ee" strokeWidth="1.8" strokeLinecap="round">
        <path d="M12.5 30 L21.5 37.5 M21.5 30 L12.5 37.5" />
      </g>
      <circle cx="17" cy="28.4" r="1.5" fill="#3fc1ee" />
    </g>
  )
}

export function EcpcShirtFront() {
  return (
    <>
      <text x="48" y="74" fontSize="9" fontWeight="900" fill="#69c34b" style={{ fontFamily: "var(--font-display)" }}>
        DEN
      </text>
      <circle cx="71.5" cy="71" r="2.2" fill="#e2582b" />
      <AcpcLogo x={120} y={56} s={1} />
      <AastSeal cx={176} cy={72} r={6.5} color="#f8f4ee" />
    </>
  )
}

export function EcpcShirtBack() {
  return <EcpcLogo x={34} y={36} s={0.95} />
}

export function AxisHoodieBack() {
  return (
    <>
      <path d="M100 14 l4.5 6.5 -4.5 6.5 -4.5 -6.5z" fill="#f4f1ea" />
      <text x="100" y="62" textAnchor="middle" fontSize="16" fontWeight="600" fill="#d8d5cd" style={{ fontFamily: "var(--font-display)", letterSpacing: "0.22em" }}>
        A.X.I.S
      </text>
      <g stroke="#3e5582" strokeWidth="1.1" fill="none" opacity="0.8">
        <path d="M44 118 H62 L70 110 M156 118 H138 L130 110 M48 150 H64 M152 150 H136" />
      </g>
      <RobotHead x={64} y={76} s={0.72} eye="#e8c46a" />
      <text x="100" y="168" textAnchor="middle" fontSize="5" fill="#d8d5cd" style={{ letterSpacing: "0.22em" }}>
        HORUS UNIVERSITY
      </text>
      <text x="100" y="176" textAnchor="middle" fontSize="5" fill="#d8d5cd" style={{ letterSpacing: "0.22em" }}>
        EGYPT
      </text>
    </>
  )
}
