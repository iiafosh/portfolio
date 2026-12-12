import type { Community } from "./types"

// Community tab — clubs and communities, each one a badge on a lanyard.

export const communities: Community[] = [
  {
    // TODO(afosh): confirm when you became Head of AI.
    slug: "mcc-hue",
    name: "Microsoft Campus Club – HUE",
    badge: "MCC HUE",
    kind: "Student club",
    role: "Head of AI",
    since: "2026-11",
    sinceLabel: "2026–27 season — now",
    where: "Horus University",
    description:
      "As Head of AI I plan and build the club's AI Engineering season: five sessions that take members from how chatbots work to shipping their own AI app, with no machine-learning background needed.",
    highlights: [
      "Five 3-hour sessions: How AI Chatbots Work, Prompt Engineering, Using AI in Python, Building an AI App, and Smart Search",
      "The season opened in December 2026 with How AI Chatbots Work",
      "Members build a Study Buddy app across the season and show it at Demo Day",
      "Made the decks, shared speaker and pitch templates, a run sheet and a speaker kit with tested reference code",
      "Made a step-by-step Ollama setup video in English and Arabic so every member can run a model on their own laptop",
    ],
    stats: [
      { label: "Sessions", value: "5" },
      { label: "Each", value: "3 h" },
      { label: "Languages", value: "EN · AR" },
    ],
    tags: ["Generative AI", "Prompt engineering", "Python", "Ollama", "Teaching"],
    links: [],
    strap: "#22c55e",
    kit: {
      mark: "microsoft",
      card: { base: "#7a1626", accent: "#f97316" },
      shirt: { garment: "tee", fabric: "#8e9196", ink: "#ffffff", front: "patch", print: "MCC HUE", back: "HEAD OF AI" },
    },
  },
  {
    slug: "icpc-hue",
    name: "ICPC HUE",
    badge: "ICPC HUE",
    kind: "Competitive programming community",
    role: "Head of HR · Contestant",
    since: "2026-01",
    sinceLabel: "Jan 2026 — now",
    where: "Horus University",
    description:
      "One day I was sitting in college doing nothing much when I stumbled on a community called ICPC HUE. I had no idea what ICPC even was — so I joined to find out. Eight months later the community had grown to 16 teams, and we went to the ECPC qualifications together.",
    highlights: [
      "Head of HR in the ICPC HUE community",
      "Organizing committee and contestant (team 2MA) for the ECPC 2026 qualifications",
      "Training on algorithms and data structures for ICPC-style contests",
      "My team ranked #1 at Horus in the ECPC 2026 qualifications",
      "Hoping to qualify next year with the community",
    ],
    stats: [
      { label: "Teams", value: "16" },
      { label: "ECPC at HUE", value: "#1" },
      { label: "Problems", value: "4 / 5h" },
    ],
    people: {
      label: "Coaches & TAs",
      list: [{ name: "Fatma Magdy" }, { name: "Asem Gado" }, { name: "Raafat M. Elmenayar" }, { name: "Sara Lotfy" }],
    },
    tags: ["C++", "Algorithms", "Problem solving"],
    links: [
      { label: "icpchue.com", href: "https://icpchue.com", kind: "site" },
      { label: "Committee & contestant", href: "/media/certificates/icpc-hue.webp", kind: "certificate" },
    ],
    kit: {
      mark: "icpc",
      card: { base: "#4a2e22", accent: "#e7c9a0" },
      shirt: { garment: "tee", fabric: "#1d2b5c", ink: "#f8fafc", front: "center", print: "ICPC HUE", back: "HEAD OF HR", backSmall: "TEAM 2MA · ECPC 2026" },
    },
    strap: "#3b82f6",
  },
  {
    slug: "axis",
    name: "AXIS",
    badge: "AXIS",
    kind: "Student club · Faculty of AI",
    role: "AXIS Elite",
    since: "2025-12",
    sinceLabel: "Dec 2025 — Dec 2026",
    where: "Horus University · hybrid",
    description:
      "I was on the technical staff of AXIS (Artificial X-factor Intelligence Solutions), one of the student clubs at the Faculty of Artificial Intelligence at Horus University.",
    highlights: [
      "Joined the technical staff in my first semester and was named AXIS Elite",
      "Left the team in December 2026",
      "Built the budget analysis and database for FinScope with the AXIS HUE team",
    ],
    tags: ["Python", "Teamwork"],
    links: [
      { label: "Intro to AI workshop", href: "/media/certificates/axis-intro-ai.webp", kind: "certificate" },
      { label: "Team appreciation", href: "/media/certificates/axis-appreciation.webp", kind: "certificate" },
    ],
    strap: "#a855f7",
    kit: {
      mark: "axis",
      card: { base: "#13203d", accent: "#d6a84a" },
      shirt: {
        garment: "hoodie",
        fabric: "#1b2644",
        ink: "#e8e4da",
        front: "center",
        print: "AXIS",
        backName: "A.X.I.S",
        back: "ELITE · KMAL",
        backSmall: "HORUS UNIVERSITY · EGYPT",
      },
    },
  },
]
