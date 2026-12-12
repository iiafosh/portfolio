import type { Metadata } from "next"

import { CertificateWall } from "@/components/achievements/certificate-wall"
import { TrophyShelf } from "@/components/achievements/trophy-shelf"
import { PageHeader, SectionTag } from "@/components/marks"
import { achievements } from "@/content/achievements"
import { certificates } from "@/content/certificates"
import { site } from "@/content/site"

export const metadata: Metadata = {
  title: "Achievements",
  description: `Awards and ranks won by ${site.name}: #1 Horus University team in the ECPC 2026 qualifications, 3rd place at Green Loop, qualifying for the Damietta Hackathon, and ${certificates.length} certificates from ICPC HUE, AXIS, Microsoft Student Clubs and more.`,
  alternates: { canonical: "/achievements" },
}

export default function AchievementsPage() {
  return (
    <div className="mx-auto w-full max-w-[var(--column)] px-6">
      <PageHeader eyebrow="Achievements" title="Achievements" count={achievements.length} stamp={4}>
        <p>
          Everything so far, on one shelf. Pick a trophy to read its plate — the ranks, the team and the proof.
        </p>
      </PageHeader>
      <TrophyShelf items={achievements} />

      <section id="certificates" className="mt-20 scroll-mt-24">
        <SectionTag index={1} className="enter">
          Certificates
        </SectionTag>
        <p className="enter mt-4 text-[0.9375rem] text-muted-foreground">
          The paper trail: workshops, a conference, the Damietta final stage and the ICPC HUE committee. Tap one to
          see it full size.
        </p>
        <CertificateWall items={certificates} />
      </section>
    </div>
  )
}
