import Image from "next/image"
import Link from "next/link"
import type { CSSProperties } from "react"

import type { Certificate, CertificateKind } from "@/content/types"
import { ArrowNE } from "../icons"

// The certificates as a pinned wall: each one opens full size in a new tab,
// and its chips lead to the hackathon, club or award it belongs to.

const KIND: Record<CertificateKind, string> = {
  appreciation: "Appreciation",
  completion: "Completion",
  attendance: "Attendance",
  achievement: "Achievement",
}

export function CertificateWall({ items }: { items: Certificate[] }) {
  return (
    <ul className="mt-6 grid gap-x-5 gap-y-8 sm:grid-cols-2">
      {items.map((c, i) => (
        <li
          key={c.slug}
          id={`cert-${c.slug}`}
          className="enter scroll-mt-24"
          style={{ "--enter-delay": `${80 + i * 40}ms` } as CSSProperties}
        >
          <a
            href={c.image.src}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open the ${c.title} certificate full size`}
            className="group block overflow-hidden rounded-xl bg-surface-1 shadow-[inset_0_0_0_1px_var(--border)]"
          >
            <Image
              src={c.image.src}
              alt={c.image.alt}
              width={c.image.width}
              height={c.image.height}
              sizes="(min-width: 640px) 20rem, 100vw"
              className="aspect-[3/2] w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              style={{ objectPosition: c.image.position ?? "50% 50%" }}
            />
          </a>
          <p className="mt-3 flex items-center gap-2 font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
            <span className="rounded-[3px] px-1 py-px shadow-[inset_0_0_0_1px_var(--border)]">{KIND[c.kind]}</span>
            {c.dateLabel ? <span>{c.dateLabel}</span> : null}
          </p>
          <h3 className="mt-1.5 font-medium text-foreground">{c.title}</h3>
          <p className="mt-0.5 text-xs text-muted-foreground">{c.issuer}</p>
          <p className="mt-2 text-[0.875rem] text-muted-foreground">{c.line}</p>
          <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1.5 text-xs">
            <a
              href={c.image.src}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 text-muted-foreground transition-colors duration-150 hover:text-foreground"
            >
              <span className="underline decoration-border decoration-dotted underline-offset-4 group-hover:decoration-current">
                View certificate
              </span>
              <ArrowNE className="external-mark size-3" />
            </a>
            {c.related?.map((r) => (
              <Link
                key={r.href}
                href={r.href}
                className="text-muted-foreground underline decoration-border decoration-dotted underline-offset-4 transition-colors duration-150 hover:text-foreground hover:decoration-current"
              >
                {r.label}
              </Link>
            ))}
          </div>
        </li>
      ))}
    </ul>
  )
}
