"use client"

import {
  motion,
  useAnimationFrame,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react"
import Image from "next/image"
import { useRef, type KeyboardEvent, type PointerEvent } from "react"

import { site } from "@/content/site"
import type { ClubKit, ClubMark as ClubMarkName, Community } from "@/content/types"
import { SPRING_MOUSE } from "@/lib/ease"
import { Barcode } from "../barcode"

// A club's kit, drawn in code: the member ID floating in the air, and the
// club shirt as a 3D garment you can spin. Colors and marks come from the
// club's entry in content/community.ts, so a new club needs no photos.

/* ── Marks ──────────────────────────────────────────────────────────── */

export function ClubMark({ mark, size = 24 }: { mark: ClubMarkName; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <MarkShape mark={mark} />
    </svg>
  )
}

/* ── The floating ID ────────────────────────────────────────────────── */

export function FloatingId({ community: c, kit }: { community: Community; kit: ClubKit }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const srx = useSpring(rx, SPRING_MOUSE)
  const sry = useSpring(ry, SPRING_MOUSE)
  const sheenX = useTransform(sry, [-16, 16], [0, 100])
  const sheenA = useTransform(sheenX, (x) => x - 30)
  const sheenB = useTransform(sheenX, (x) => x + 30)
  const sheen = useMotionTemplate`linear-gradient(115deg, transparent ${sheenA}%, rgb(255 255 255 / 0.28) ${sheenX}%, transparent ${sheenB}%)`

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return
    const r = ref.current?.getBoundingClientRect()
    if (!r) return
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 32)
    rx.set((0.5 - (e.clientY - r.top) / r.height) * 24)
  }

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={() => {
        rx.set(0)
        ry.set(0)
      }}
      className="kit-stage"
      style={{ "--card": kit.card.base, "--card-accent": kit.card.accent } as React.CSSProperties}
    >
      <motion.div
        className="kit-float"
        animate={reduce ? undefined : { y: [0, -10, 0], rotateZ: [-1.5, 1.5, -1.5] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <motion.div className="kit-id" style={{ rotateX: srx, rotateY: sry }}>
          <span className="kit-id-slot" aria-hidden="true" />
          <svg className="kit-id-wave" viewBox="0 0 200 120" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 70 C40 40 80 110 130 72 S190 40 200 58 V120 H0Z" fill="var(--card-accent)" opacity="0.85" />
            <path d="M0 88 C50 64 90 120 140 92 S190 70 200 80 V120 H0Z" fill="var(--card-accent)" opacity="0.45" />
          </svg>
          <div className="kit-id-head">
            <ClubMark mark={kit.mark} size={18} />
            <span>{c.badge}</span>
          </div>
          <div className="kit-id-photo">
            <Image src={site.avatar} alt="" width={160} height={160} />
          </div>
          <p className="kit-id-name">{site.name}</p>
          <p className="kit-id-role">{c.role.split(" · ")[0]}</p>
          <p className="kit-id-since">{c.where.split(" · ")[0]}</p>
          <Barcode code={`${c.slug.toUpperCase()}-${c.since.replace("-", "")}`} className="kit-id-barcode" />
          <motion.span className="kit-id-sheen" style={{ background: sheen }} aria-hidden="true" />
        </motion.div>
      </motion.div>
      <motion.span
        className="kit-shadow"
        animate={reduce ? undefined : { scaleX: [1, 0.82, 1], opacity: [0.55, 0.35, 0.55] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      />
    </div>
  )
}

/* ── The 3D shirt ───────────────────────────────────────────────────── */

const TEE =
  "M70 22 Q100 36 130 22 L170 38 L197 84 L166 99 L160 86 L160 206 Q100 214 40 206 L40 86 L34 99 L3 84 L30 38 Z"
const HOODIE =
  "M68 28 Q100 42 132 28 L166 40 Q186 62 191 120 L196 180 L172 184 L163 116 L160 206 Q100 214 40 206 L37 116 L28 184 L4 180 L9 120 Q14 62 34 40 Z"
const LAYERS = 9 // slices between front and back that give the cloth its thickness
const DEPTH = 14

export function Shirt3D({ community: c, kit }: { community: Community; kit: ClubKit }) {
  const reduce = useReducedMotion()
  const angle = useMotionValue(-24)
  const drag = useRef<{ id: number; x: number; start: number } | null>(null)
  const idleUntil = useRef(0)
  const rotateY = useSpring(angle, { stiffness: 140, damping: 22, mass: 0.6 })
  const shadowScale = useTransform(rotateY, (a) => 0.55 + 0.45 * Math.abs(Math.cos((a * Math.PI) / 180)))

  useAnimationFrame((_, delta) => {
    if (reduce || drag.current || performance.now() < idleUntil.current) return
    angle.set(angle.get() + delta * 0.022)
  })

  const pause = () => {
    idleUntil.current = performance.now() + 2600
  }

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { id: e.pointerId, x: e.clientX, start: angle.get() }
  }
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    angle.set(d.start + (e.clientX - d.x) * 0.8)
  }
  const onUp = (e: PointerEvent<HTMLDivElement>) => {
    if (drag.current?.id !== e.pointerId) return
    drag.current = null
    pause()
  }
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.key === "ArrowLeft" ? -30 : e.key === "ArrowRight" ? 30 : 0
    if (!step) return
    e.preventDefault()
    angle.set(angle.get() + step)
    pause()
  }

  const s = kit.shirt
  const path = s.garment === "hoodie" ? HOODIE : TEE
  const garment = s.garment === "hoodie" ? "hoodie" : "T-shirt"

  return (
    <div
      className="kit-stage kit-shirt-stage"
      role="img"
      aria-label={`The ${c.badge} ${garment}, drawn in 3D. Drag or use the arrow keys to turn it.`}
      tabIndex={0}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      onKeyDown={onKey}
      style={{ "--fabric": s.fabric, "--ink": s.ink } as React.CSSProperties}
    >
      <motion.div className="kit-shirt" style={{ rotateY, rotateX: -8 }}>
        {Array.from({ length: LAYERS }, (_, i) => {
          const z = -DEPTH / 2 + (DEPTH * (i + 1)) / (LAYERS + 1)
          return (
            <svg key={i} className="kit-shirt-face" viewBox="0 -22 200 240" style={{ transform: `translateZ(${z}px)` }} aria-hidden="true">
              <path d={path} fill="var(--fabric)" style={{ filter: "brightness(0.62)" }} />
            </svg>
          )
        })}
        <svg className="kit-shirt-face" viewBox="0 -22 200 240" style={{ transform: `translateZ(${DEPTH / 2}px)` }} aria-hidden="true">
          <GarmentFace path={path} kit={kit} side="front" />
        </svg>
        <svg
          className="kit-shirt-face"
          viewBox="0 -22 200 240"
          style={{ transform: `rotateY(180deg) translateZ(${DEPTH / 2}px)` }}
          aria-hidden="true"
        >
          <GarmentFace path={path} kit={kit} side="back" />
        </svg>
      </motion.div>
      <motion.span className="kit-shadow" style={{ scaleX: shadowScale }} aria-hidden="true" />
      <span className="kit-hint" aria-hidden="true">
        Drag to turn
      </span>
    </div>
  )
}

function GarmentFace({ path, kit, side }: { path: string; kit: ClubKit; side: "front" | "back" }) {
  const s = kit.shirt
  const hoodie = s.garment === "hoodie"
  const id = `${kit.mark}-${side}`
  const back = side === "back"

  return (
    <>
      <defs>
        <linearGradient id={`${id}-shade`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity="0.38" />
          <stop offset="0.22" stopColor="#000" stopOpacity="0.06" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.1" />
          <stop offset="0.78" stopColor="#000" stopOpacity="0.06" />
          <stop offset="1" stopColor="#000" stopOpacity="0.4" />
        </linearGradient>
        <linearGradient id={`${id}-drop`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.12" />
          <stop offset="0.4" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.25" />
        </linearGradient>
        <clipPath id={`${id}-clip`}>
          <path d={path} />
        </clipPath>
      </defs>

      {/* the hood sits behind the body */}
      {hoodie ? (
        back ? (
          <path d="M62 30 Q56 -10 100 -16 Q144 -10 138 30 Q136 72 100 80 Q64 72 62 30Z" fill="var(--fabric)" />
        ) : (
          <path d="M64 32 Q58 -8 100 -14 Q142 -8 136 32 Q100 50 64 32Z" fill="var(--fabric)" style={{ filter: "brightness(0.7)" }} />
        )
      ) : null}

      <path d={path} fill="var(--fabric)" />

      <g clipPath={`url(#${id}-clip)`}>
        {/* folds */}
        <g fill="none" stroke="#000" strokeOpacity="0.14" strokeWidth="2" strokeLinecap="round">
          <path d="M58 150 Q64 176 56 204" />
          <path d="M142 140 Q136 170 146 204" />
          <path d="M92 196 Q100 186 112 198" />
          {hoodie ? (
            <>
              <path d="M30 140 Q22 160 26 182" />
              <path d="M170 140 Q178 160 174 182" />
            </>
          ) : null}
        </g>
        {/* seams */}
        <g fill="none" stroke="#000" strokeOpacity="0.22" strokeWidth="1.2">
          <path d={hoodie ? "M38 116 Q44 70 60 32" : "M40 88 Q44 62 54 30"} />
          <path d={hoodie ? "M162 116 Q156 70 140 32" : "M160 88 Q156 62 146 30"} />
          <path d="M40 200 Q100 207 160 200" strokeDasharray="3 3" />
        </g>
        <rect x="0" y="-22" width="200" height="240" fill={`url(#${id}-shade)`} />
        <rect x="0" y="-22" width="200" height="240" fill={`url(#${id}-drop)`} />
      </g>

      {/* neckline */}
      {hoodie && !back ? (
        <>
          <path d="M76 30 Q100 52 124 30 Q100 40 76 30Z" fill="#000" fillOpacity="0.45" />
          <g stroke="var(--ink)" strokeOpacity="0.85" strokeWidth="2" strokeLinecap="round">
            <path d="M90 44 Q88 66 90 86" fill="none" />
            <path d="M110 44 Q112 66 110 86" fill="none" />
          </g>
          <path d="M60 150 L140 150 L150 196 L50 196Z" fill="none" stroke="#000" strokeOpacity="0.25" strokeWidth="1.5" />
        </>
      ) : !hoodie ? (
        <path
          d={back ? "M70 22 Q100 32 130 22" : "M70 22 Q100 46 130 22"}
          fill="none"
          stroke="#000"
          strokeOpacity="0.3"
          strokeWidth="5"
        />
      ) : null}

      {hoodie && back ? (
        <g opacity="0.9">
          <rect x="95" y="-14" width="3" height="90" fill="#6b8fd6" />
          <rect x="102" y="-14" width="3" height="90" fill="#6b8fd6" />
        </g>
      ) : null}

      {back ? <BackPrint kit={kit} hoodie={hoodie} /> : <FrontPrint kit={kit} hoodie={hoodie} />}
    </>
  )
}

function FrontPrint({ kit, hoodie }: { kit: ClubKit; hoodie: boolean }) {
  const s = kit.shirt
  if (s.front === "patch") {
    // a shield patch on the chest, over the heart
    return (
      <g transform="translate(116 62)">
        <path d="M0 0 H34 V22 Q34 36 17 42 Q0 36 0 22Z" fill="#1e2b6b" stroke="#38bdf8" strokeWidth="2.5" />
        <g transform="translate(9 6) scale(0.68)">
          <MarkShape mark={kit.mark} />
        </g>
        <text x="17" y="33" textAnchor="middle" fontSize="5.5" fontWeight="700" fill="#fff" style={{ letterSpacing: "0.04em" }}>
          {s.print}
        </text>
      </g>
    )
  }
  return (
    <g transform={`translate(100 ${hoodie ? 104 : 92})`}>
      <g transform="translate(-14 -30) scale(1.17)">
        <MarkShape mark={kit.mark} />
      </g>
      <text
        y="14"
        textAnchor="middle"
        fontSize="13"
        fontWeight="800"
        fill="var(--ink)"
        style={{ fontFamily: "var(--font-display)", letterSpacing: "0.12em" }}
      >
        {s.print}
      </text>
    </g>
  )
}

function BackPrint({ kit, hoodie }: { kit: ClubKit; hoodie: boolean }) {
  const s = kit.shirt
  const top = hoodie ? 104 : 84
  return (
    <g fill="var(--ink)" textAnchor="middle" style={{ fontFamily: "var(--font-display)" }}>
      {!hoodie ? (
        <g transform="translate(93 38) scale(0.58)">
          <MarkShape mark={kit.mark} />
        </g>
      ) : null}
      <text x="100" y={top} fontSize="26" fontWeight="800" style={{ letterSpacing: "0.06em" }}>
        {s.backName ?? "KMAL"}
      </text>
      <text x="100" y={top + 18} fontSize="9.5" fontWeight="700" opacity="0.9" style={{ letterSpacing: "0.22em" }}>
        {s.back}
      </text>
      {s.backSmall ? (
        <text x="100" y={top + 70} fontSize="6" fontWeight="600" opacity="0.7" style={{ letterSpacing: "0.24em" }}>
          {s.backSmall}
        </text>
      ) : null}
    </g>
  )
}

// The mark as plain shapes, for drawing inside the garment's own SVG.
function MarkShape({ mark }: { mark: ClubMarkName }) {
  if (mark === "microsoft") {
    return (
      <>
        <rect x="1" y="1" width="10.5" height="10.5" fill="#f25022" />
        <rect x="12.5" y="1" width="10.5" height="10.5" fill="#7fba00" />
        <rect x="1" y="12.5" width="10.5" height="10.5" fill="#00a4ef" />
        <rect x="12.5" y="12.5" width="10.5" height="10.5" fill="#ffb900" />
      </>
    )
  }
  if (mark === "icpc") {
    return (
      <>
        <rect x="2" y="12" width="5.5" height="10" rx="1" fill="#facc15" />
        <rect x="9.25" y="6" width="5.5" height="16" rx="1" fill="#60a5fa" />
        <rect x="16.5" y="2" width="5.5" height="20" rx="1" fill="#ef4444" />
      </>
    )
  }
  return (
    <>
      <path d="M12 1.5 22.5 12 12 22.5 1.5 12Z" fill="#d6a84a" />
      <path d="M8 8l8 8M16 8l-8 8" stroke="#13203d" strokeWidth="2.4" strokeLinecap="round" />
    </>
  )
}
