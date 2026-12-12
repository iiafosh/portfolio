import type { Metadata } from "next"

import { HackathonList } from "@/components/hackathons/hackathon-list"
import { PageHeader } from "@/components/marks"
import { hackathons } from "@/content/hackathons"
import { site } from "@/content/site"

export const metadata: Metadata = {
  title: "Hackathons",
  description: `Hackathons ${site.name} has competed in: 1st place at GENOVATE with bataa.app, 3rd place at Green Loop with ReSpark, the Damietta Hackathon with an ESP32 smart medical watch, and Loadout's AI Game Jam with fosh&fish.`,
  alternates: { canonical: "/hackathons" },
}

export default function HackathonsPage() {
  const podiums = hackathons.filter((h) => h.result.kind === "place").length
  return (
    <div className="mx-auto w-full max-w-[var(--column)] px-6">
      <PageHeader eyebrow="Hackathons" title="Hackathons" count={hackathons.length} stamp={2}>
        <p>
          {hackathons.length} hackathons and game jams so far — {podiums} on the podium. Each one shipped
          something real; the full story behind every build is one tap away.
        </p>
      </PageHeader>
      <HackathonList items={hackathons} />
    </div>
  )
}
