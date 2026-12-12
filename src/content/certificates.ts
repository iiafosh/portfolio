import type { Certificate } from "./types"

// Certificates wall on the Achievements page. Newest first; undated last.
// Images live in public/media/certificates. The names printed on them are
// left as the issuer wrote them.

const cert = (slug: string) => `/media/certificates/${slug}.webp`

export const certificates: Certificate[] = [
  {
    slug: "icpc-hue",
    title: "ICPC HUE organizing committee & contestant",
    kind: "appreciation",
    issuer: "ICPC HUE Community · Horus University",
    date: "2026-10",
    dateLabel: "17 Oct 2026",
    line: "For helping run the ICPC HUE community and competing as team 2MA in the ECPC 2026 qualifications.",
    image: { src: cert("icpc-hue"), alt: "ICPC HUE certificate of appreciation for Mostafa Kmal", width: 1600, height: 1130 },
    related: [
      { label: "ICPC HUE", href: "/community?c=icpc-hue" },
      { label: "#1 at Horus", href: "/achievements?a=ecpc-2026" },
    ],
  },
  {
    slug: "math-ai-conference",
    title: "Conference on Mathematics, AI and Their Applications",
    kind: "attendance",
    issuer: "Mansoura University & Horus University",
    date: "2026-07",
    dateLabel: "13–14 Jul 2026",
    line: "Attended the second conference on Mathematics, Artificial Intelligence and Their Applications.",
    image: {
      src: cert("math-ai-conference"),
      alt: "Certificate of attendance, second Conference on Mathematics, AI and Their Applications",
      width: 1600,
      height: 1124,
    },
  },
  {
    slug: "damietta-ai-hackathon",
    title: "Damietta AI Hackathon final stage",
    kind: "achievement",
    issuer: "Faculty of Computers and AI · Damietta University",
    // The certificate carries no date; the month is the hackathon's.
    date: "2026-07",
    dateLabel: "Jul 2026",
    line: "Our AXIS team reached the final stage of the Damietta AI Hackathon.",
    image: {
      src: cert("damietta-ai-hackathon"),
      alt: "Certificate of achievement to the AXIS Team for reaching the final stage of the Damietta AI Hackathon",
      width: 1600,
      height: 1132,
    },
    related: [{ label: "Damietta Hackathon", href: "/hackathons#damietta-hackathon" }],
  },
  {
    slug: "msc-hue-ai-workshop",
    title: "From AI Basics to Building with LLMs",
    kind: "achievement",
    issuer: "Microsoft Student Clubs · Horus University",
    date: "2026-02",
    dateLabel: "7 Feb 2026",
    line: "Finished the Artificial Intelligence workshop, from the basics up to building with LLMs.",
    image: {
      src: cert("msc-hue-ai-workshop"),
      alt: "Microsoft Student Clubs certificate for the AI workshop From AI Basics to Building with LLMs",
      width: 1280,
      height: 904,
    },
  },
  {
    slug: "axis-intro-ai",
    title: "Introduction to AI workshop · From Magic to Logic",
    kind: "completion",
    issuer: "AXIS Family · Faculty of AI, Horus University",
    date: "2026-01",
    dateLabel: "25–29 Jan 2026",
    line: "An intensive program on AI fundamentals, prompt engineering and building real AI applications.",
    image: {
      src: cert("axis-intro-ai"),
      alt: "Certificate of completion for the AXIS Introduction to AI workshop, From Magic to Logic",
      width: 1600,
      height: 1112,
    },
    related: [{ label: "AXIS", href: "/community?c=axis" }],
  },
  {
    slug: "axis-appreciation",
    title: "AXIS team member",
    kind: "appreciation",
    issuer: "AXIS · Horus University",
    line: "For effort, dedication and active participation as a member of the AXIS team.",
    image: { src: cert("axis-appreciation"), alt: "AXIS certificate of appreciation", width: 1600, height: 1128 },
    related: [{ label: "AXIS", href: "/community?c=axis" }],
  },
]
