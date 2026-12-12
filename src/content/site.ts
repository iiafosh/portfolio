// Who this site is about. Everything personal lives here.
// Sources: Mostafa's LinkedIn posts (Oct 2026), github.com/iiafosh and the
// first afosh portfolio (github.com/iiafosh/portfolio).

export const site = {
  name: "Mostafa Kmal",
  fullName: "Mostafa Kmal",
  firstName: "Mostafa",
  handle: "afosh",
  headline: "AI & Informatics (Robotics) student",
  tagline: "Games, apps & hardware — built at hackathons and late at night.",
  description:
    "Mostafa Kmal (afosh) is an AI & Informatics (Robotics) student at Horus University in Egypt who builds games, mobile apps and hardware: the fosh&fish fishing game, the ReSpark e-waste app and an ESP32 smart medical watch.",
  url: "https://afosh.dev",
  university: {
    name: "Horus University in Egypt",
    short: "HUE",
    faculty: "Faculty of Artificial Intelligence",
    program: "AI & Informatics (Robotics)",
    level: "Level 2",
    href: "https://horus.edu.eg",
  },
  location: "Mansoura, Egypt",
  timeZone: "Africa/Cairo",
  email: "mk1440165@gmail.com",
  availability: "Open to internships & freelance",
  avatar: "/media/avatar.webp",
  // The banner across the top of the home page (1600×560). To swap it, point src
  // at another file: /media/cover-hue.webp is the Horus University folder version.
  cover: {
    src: "/media/cover.webp",
    alt: "Mostafa Kmal — AI & Informatics (Robotics) at Horus University: 1st place at GENOVATE, Head of AI at Microsoft Campus Club, fosh&fish 1.1, #1 at Horus in ECPC 2026",
    width: 1600,
    height: 560,
  },
  socials: {
    github: { label: "GitHub", handle: "iiafosh", href: "https://github.com/iiafosh" },
    linkedin: {
      label: "LinkedIn",
      handle: "mostafakmal",
      href: "https://www.linkedin.com/in/mostafakmal/",
    },
  },
  /** LinkedIn activity feed — the source for every story on this site. */
  posts: "https://www.linkedin.com/in/mostafakmal/recent-activity/all/",
  repo: "https://github.com/iiafosh/portfolio",
  /** The pet that lives in the dock. */
  pet: { name: "Rimuru" },
  /** "What I do" on the home page. The headline above stays the student line. */
  roles: [
    { title: "Head of AI", where: "Microsoft Campus Club", line: "Planning and teaching the club's AI Engineering season" },
    { title: "Game developer", where: "fosh&fish", line: "My own Godot 4 game, live at foshfish.xyz" },
    { title: "AI designer", where: "Independent", line: "Art, covers and visuals made with AI tools" },
    { title: "Head of HR", where: "ICPC HUE", line: "Organizing committee and contestant, team 2MA at ECPC 2026" },
    { title: "Member of Technical Staff", where: "AXIS", line: "AXIS Elite, building FinScope with the AXIS HUE team" },
    // TODO(Mostafa): mentor role, once you say where, what program and since when.
  ],
} as const

export type Site = typeof site
