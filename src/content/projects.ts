import { site } from "./site"
import type { Project, ProjectCategory } from "./types"

// Projects tab. Newest first; `size: "hero"` fills the bento's full width at
// double height, `size: "wide"` takes both columns.
// Stories are Mostafa's own LinkedIn posts, translated from Arabic.

export const PROJECT_CATEGORIES: readonly ("All" | ProjectCategory)[] = [
  "All",
  "Games",
  "Hardware",
  "AI",
  "Apps",
  "Web",
]

export const projects: Project[] = [
  {
    slug: "fosh-and-fish",
    title: "fosh&fish",
    tagline: "My first game — a cozy fishing game in Godot 4, live at foshfish.xyz",
    summary:
      "A cozy top-down fishing game rebuilt from the Virtual Fisher Discord bot I was hooked on. Cast, catch, sell, upgrade your rod and boat, and travel through 7 biomes from the River to the Abyss — free in the browser and on Windows, Linux and Android.",
    date: "2026-10",
    period: "Oct 2026 — now",
    categories: ["Games"],
    status: "1.1 · live at foshfish.xyz",
    size: "hero",
    featured: true,
    cover: {
      src: "/media/fosh-and-fish-cover.webp",
      alt: "fosh&fish cover: a fisherman casting from a boat near a beach shop",
      width: 1280,
      height: 720,
    },
    cardImage: {
      src: "/media/fosh-and-fish-gameplay.webp",
      alt: "fosh&fish gameplay: a cruise ship fishing in a coral sea",
      position: "50% 46%",
      zoom: 1.2,
      width: 1280,
      height: 720,
    },
    gallery: [
      { src: "/media/fosh-and-fish-gameplay.webp", alt: "fosh&fish gameplay", width: 1280, height: 720 },
      { src: "/media/fosh-and-fish-biomes.webp", alt: "The seven fosh&fish biomes", width: 1280, height: 720 },
      { src: "/media/fosh-and-fish-shop.webp", alt: "The fosh&fish shop screen", width: 1280, height: 720 },
    ],
    video: {
      src: "/media/fosh-and-fish-trailer.webm",
      poster: "/media/fosh-and-fish-cover.webp",
    },
    vignette: "fish",
    role: "Solo — design, Godot scripting, Blender art pipeline, releases",
    stack: ["Godot 4", "GDScript", "Blender", "Python", "AI-assisted dev"],
    highlights: [
      "20 fish, 21 rods, 17 boats, 8 baits and 7 biomes, balanced against the original bot's data",
      "Ships to Web, Windows, Linux and Android from one Godot project, with its own site at foshfish.xyz",
      "Accounts with cloud saves, a leaderboard and a weekly Fishing Derby",
      "Named one of the best of 300 submissions by Loadout's founder (AI Game Jam, Nov 2026)",
      "Every sprite rendered through a scripted Blender pipeline",
      "Headless simulation tests for mechanics and balance, plus an automated trailer pipeline",
    ],
    links: [
      { label: "Play in the browser", href: "https://foshfish.xyz/play/", kind: "live" },
      { label: "foshfish.xyz", href: "https://foshfish.xyz", kind: "site" },
      { label: "Source on GitHub", href: "https://github.com/iiafosh/fosh-and-fish", kind: "repo" },
      { label: "Download for Windows, Linux, Android", href: "https://github.com/iiafosh/fosh-and-fish/releases/latest", kind: "download" },
    ],
    hackathon: "loadout-ai-game-jam",
    story: [
      {
        title: "Why a fishing game?",
        body: [
          "It started with a strange addiction: a fishing bot inside Discord. The game has no UI/UX at all — it's a button press in a chat. So I asked myself: what if I rebuilt it from scratch as a real game on an engine like Godot?",
          "The result turned out even more addictive than the original.",
        ],
      },
      {
        title: "Art before code",
        body: [
          "Before writing a single line I lived on Pinterest to settle the art style and the theme. I don't believe in reinventing the wheel, so I collected free 3D models from itch.io and Sketchfab and reworked them in Blender.",
        ],
      },
      {
        title: "Into Godot",
        body: [
          "My first time with the engine. I learned how to compose a scene and wire 3D models to scripts, movement and interaction.",
        ],
        quote:
          "Honestly, I leaned on AI to write and tune the scripts. After some mutual suffering with it, the first version came to life.",
      },
      {
        title: "From 0.1 beta to 1.1",
        body: [
          "0.1 beta went out in October 2026 as a first public test. A week later, because of the feedback players sent, 0.5 let you sail the boat yourself between biomes and added FishTok, the Reel it in! mini-game, cloud saves, a leaderboard, a whole new look and updates that arrive inside the game. The 1.0 line then turned it into a live game:",
        ],
        list: [
          "Shiny fish: only 3,000 of each species exist, numbered and handed out by the server",
          "A live event every 10 minutes of play, and a boss fish to wear down",
          "The weekly Fishing Derby with its own board",
          "Seven outlaw fish to hunt across the biomes, each with their own gags",
          "Idle play: auto-fish, a fleet of crews that fish while the game is closed, and daily rewards",
          "FishTok, an in-game phone you can scroll beside the game while you keep fishing",
        ],
      },
      {
        title: "Loadout's AI Game Jam",
        body: [
          "I entered fosh&fish in Loadout's AI Game Jam, which drew about 300 submissions. When the winners were announced, Loadout's founder wrote to me that fosh&fish was one of the best of them.",
        ],
      },
    ],
  },
  {
    slug: "what-remains",
    title: "What Remains",
    tagline: "Fall from orbit onto five landmarks, each holding one sentence",
    summary:
      "A web experience on the real 3D Earth. Pick a country, plunge through the clouds and land on its best-known landmark, where one sentence is written in light onto the monument in that country's language.",
    date: "2026-12",
    period: "Dec 2026",
    categories: ["Web"],
    status: "Live on the web",
    cover: {
      src: "/media/what-remains-cover.jpg",
      alt: "What Remains: the Earth seen from orbit",
      width: 1200,
      height: 630,
    },
    vignette: "portfolio",
    role: "Solo",
    stack: ["CesiumJS", "Google Photorealistic 3D Tiles", "JavaScript", "WebGL shaders", "Web Audio"],
    highlights: [
      "Five places: the Great Pyramid, the Colosseum, the Parthenon, the Matterhorn and Mount Fuji",
      "One continuous flight from space through re-entry and the cloud layer down to the ground",
      "The sentence is fitted to the real 3D surface and written line by line, right to left for Arabic",
      "A soundscape for the fall, then real field recordings on the ground",
    ],
    links: [
      { label: "Open it", href: "https://what-remains-ruddy.vercel.app/", kind: "live" },
      { label: "Source on GitHub", href: "https://github.com/iiafosh/what-remains", kind: "repo" },
    ],
    story: [
      {
        title: "The idea",
        body: [
          "Everything changes, and some things stay. Each landmark carries the same thought in its own language, from \"وسط كل التغيير، فيه حاجات بتفضل\" on the pyramid to Japanese on Mount Fuji.",
        ],
      },
    ],
  },
  {
    slug: "bataa",
    title: "bataa",
    tagline: "An AI mentor you learn by doing with — 1st at GENOVATE",
    summary:
      "A 3D duck on your desktop that teaches tools like Blender and Godot step by step, plus a five-minutes-a-day mobile app for learning to code. It won first place in GENOVATE's EdTech track.",
    date: "2026-11",
    period: "Nov 2026",
    categories: ["AI", "Web", "Apps"],
    status: "1st place · GENOVATE",
    vignette: "chat",
    role: "Web app and the assistant in the mobile app",
    team: [
      { name: "Abdelrahman Mohsen" },
      { name: "Yousef Mohamed Salah", href: "https://yust.dev" },
    ],
    stack: ["React", "Vite", "Lenis"],
    highlights: [
      "First place and 46,000 EGP in GENOVATE's EdTech track",
      "Landing page with interactive How Bataa Works tabs and demos",
      "The full 15-slide pitch deck, browsable and downloadable on the site",
      "Four mobile app screens with a direct APK download",
    ],
    links: [
      { label: "bataa.app", href: "https://bataa.app", kind: "live" },
      { label: "My post", href: site.posts, kind: "post" },
    ],
    hackathon: "genovate-2026",
    story: [
      {
        title: "My part",
        body: [
          "Abdelrahman built the desktop app and pitched, Yousef built the mobile app and the brand, and I built the web app at bataa.app and the assistant in the mobile app.",
        ],
      },
    ],
  },
  {
    slug: "finscope",
    title: "FinScope",
    tagline: "A budget app that warns you before you overspend",
    summary:
      "A desktop app that stores and analyses your monthly budget. You set a budget for each category, like groceries, bills and transport, and it compares every new purchase with your usual spending.",
    date: "2026-11",
    period: "Nov 2026 — now",
    categories: ["Apps"],
    status: "Early version · AXIS HUE",
    vignette: "numlab",
    role: "Budget analysis and the database",
    team: [{ name: "Ibrahim Kaml" }, { name: "Ahmed Ayman" }],
    stack: ["Python", "PySide", "Database"],
    highlights: [
      "A monthly budget for each spending category",
      "Flags a purchase that is well above what you usually spend",
      "Built with the AXIS HUE team at the Faculty of AI",
    ],
    links: [{ label: "My post", href: site.posts, kind: "post" }],
    story: [
      {
        title: "Why",
        body: [
          "Every student has bought the fancy fries and then found nothing left for the ride home. FinScope is our answer. It's still in testing and the look will change a lot. My part was the budget analysis and connecting it to the database.",
        ],
      },
    ],
  },
  {
    slug: "competitor-market-intelligence",
    title: "Competitor Market Intelligence",
    tagline: "A pipeline that scrapes competitors and has AI analyse every product",
    summary:
      "An end-to-end Python pipeline that collects competitor products from three online catalogues, cleans them with pandas, benchmarks every price, and asks an OpenAI model for a structured analysis of each product.",
    date: "2026-10",
    period: "Oct 2026",
    categories: ["AI"],
    status: "Course capstone",
    vignette: "chat",
    role: "Solo",
    stack: ["Python", "pandas", "Web scraping", "OpenAI API", "pytest"],
    highlights: [
      "62 products analysed out of 62, with no failures, for about two cents in total",
      "Polite crawling with robots.txt, rate limits and retries: 76 requests and no errors",
      "Strict JSON output from the model, checked again locally, with token and cost tracking",
      "401 offline tests",
    ],
    links: [
      { label: "Source on GitHub", href: "https://github.com/iiafosh/competitor-market-intelligence", kind: "repo" },
    ],
    story: [
      {
        title: "The brief",
        body: [
          "A capstone for data and web scraping plus the OpenAI API. The client was a made-up analytics firm whose analysts copied competitor prices by hand. The pipeline does it end to end and hands back a CSV, a full JSON report and a short written briefing.",
        ],
      },
    ],
  },
  {
    slug: "respark",
    title: "ReSpark",
    tagline: "Give tech a second life — e-waste on two fronts",
    summary:
      "A website and mobile app that recycles e-waste on two fronts: students sell the parts of old hardware projects to other students, and AI workloads get software strategies that cut the energy and water data centers burn.",
    date: "2026-09",
    period: "Sep 2026",
    categories: ["Apps", "Web", "AI"],
    status: "3rd place · Green Loop",
    featured: true,
    cover: {
      src: "/media/respark-booth.webp",
      alt: "Standing next to the ReSpark roll-up banner at Green Loop",
      position: "50% 30%",
      width: 960,
      height: 1706,
    },
    vignette: "respark",
    role: "Mobile app — built with Abdelrahman Mohsen",
    team: [
      { name: "Yousef Mohammed Salah", href: "https://yust.dev" },
      { name: "Abdelrahman Mohsen" },
    ],
    stack: ["Mobile app", "Web platform", "Green AI", "Team of 3"],
    highlights: [
      "3rd place in the Horus University round — qualified to represent HUE nationally",
      "I built the mobile application with a teammate",
    ],
    links: [
      { label: "respark.tech", href: "https://respark.tech", kind: "live" },
      { label: "The story on LinkedIn", href: site.posts, kind: "post" },
    ],
    hackathon: "green-loop",
    story: [
      {
        title: "Physical e-waste",
        body: [
          "Built a hardware project for a course or a training that's now collecting dust? Instead of throwing it away, ReSpark lets you take it apart and sell its parts to other students who can use them — and make some money back.",
        ],
      },
      {
        title: "Virtual e-waste",
        body: [
          "AI models run inside data centers that consume huge amounts of electricity, and water for cooling. ReSpark offers specific software strategies that reduce the load on AI — saving real energy and resources, and cutting your AI costs when you build on ReSpark.",
        ],
      },
      {
        title: "My part",
        body: [
          "I built the mobile application together with Abdelrahman Mohsen, with Yousef Mohammed Salah — the best team I've worked with.",
        ],
      },
    ],
  },
  {
    slug: "smart-medical-watch",
    title: "Smart Medical Watch",
    tagline: "An ESP32 wearable streaming heart rate & steps live",
    summary:
      "A wearable that counts steps and reads heart rate, then streams the data over Wi-Fi to a live web dashboard — hardware and software, built for the Damietta Hackathon.",
    date: "2026-07",
    period: "Jul 2026",
    categories: ["Hardware"],
    status: "Hackathon build",
    cover: {
      src: "/media/damietta-hackathon.webp",
      alt: "The team at the Damietta Hackathon with the dashboard on two laptops",
      position: "50% 40%",
      width: 652,
      height: 490,
    },
    vignette: "watch",
    cardMedia: "vignette",
    role: "Technical research & the LoRa link",
    team: [
      { name: "Abdullah Shata" },
      { name: "Noreen el Shenawey" },
      { name: "Ahmed Alsayed" },
      { name: "Noha Kamal" },
    ],
    stack: ["XIAO ESP32-C6", "Arduino IDE", "MPU6050", "MAX30100", "GPS", "LoRa", "1.28\" round TFT"],
    highlights: [
      "XIAO ESP32-C6 driving a 1.28\" round TFT, small enough to wear",
      "MPU6050 step counting and a MAX30100 pulse sensor",
      "Fixed unreliable pulse readings with 4.7kΩ resistors",
      "Live data to a web dashboard over the watch's own Wi-Fi connection",
    ],
    links: [{ label: "The story on LinkedIn", href: site.posts, kind: "post" }],
    hackathon: "damietta-hackathon",
    story: [
      {
        title: "The idea",
        body: [
          "A medical watch plus the full software around it — a real hardware + software product. Two sensors do the work, a bio sensor and an accelerometer, counting your steps and your heart rate, and everything lands nicely laid out in a web GUI.",
        ],
      },
      {
        title: "How we built the hardware",
        list: [
          "Brain: a tiny Seeed XIAO ESP32-C6 that fits a watch",
          "Display: a 1.28\" round TFT so it looks and feels like a real watch",
          "Steps: an MPU6050 motion sensor",
          "Pulse: a MAX30100 — it only read correctly after adding 4.7kΩ resistors",
          "Location: a GPS module; radio: LoRa",
        ],
      },
      {
        title: "Software",
        body: [
          "Everything is programmed in the Arduino IDE. The watch opens its own access point to join Wi-Fi and pushes every reading live to our dashboard.",
        ],
      },
      {
        title: "My part",
        body: ["Full technical research, and helping build the LoRa link in the hardware."],
        quote: "The MAX30100 kept throwing errors until we added 4.7kΩ resistors. Then it finally read right.",
      },
    ],
  },
  {
    slug: "robo-space",
    title: "Robo-Space",
    tagline: "Predicting machine failures before they happen",
    summary:
      "An AI-powered predictive maintenance system that analyzes industrial sensor data to predict machine failures before they happen — to cut downtime and repair costs.",
    date: "2026-06",
    period: "Jun 2026",
    categories: ["AI"],
    status: "Course project",
    vignette: "robo",
    role: "Teammate in a team of six",
    team: [
      { name: "Mohammed Ayman" },
      { name: "Abdullah Shata" },
      { name: "Abdelrahman Elshazly" },
      { name: "Ibrahim Kaml" },
      { name: "Abdo Ibrahim" },
    ],
    stack: ["Python", "scikit-learn", "Pandas", "Tkinter", "Matplotlib"],
    highlights: [
      "Random Forest classifier detecting 6 types of machine failure",
      "Live failure probabilities from temperature, RPM and torque",
      "ROC curves, feature importance and distribution plots",
      "Spoken text-to-speech alerts for instant diagnostics",
    ],
    links: [{ label: "Team post on LinkedIn", href: site.posts, kind: "post" }],
    story: [
      {
        title: "The problem",
        body: [
          "Unplanned downtime is expensive in industry. Robo-Space reads sensor data and predicts failures before they happen, so maintenance happens on a schedule instead of after a breakdown.",
        ],
      },
      {
        title: "What it does",
        list: [
          "AI model: a Random Forest trained to detect 6 different machine failure types",
          "Interactive dashboard: real-time analysis of temperature, RPM and torque inputs",
          "Analytics: ROC curves, feature importance and distribution plots",
          "Smart alerts: integrated text-to-speech for audio diagnostics",
        ],
      },
    ],
  },
  {
    slug: "numlab",
    title: "NumLab",
    tagline: "A desktop solver for numerical methods",
    summary:
      "A desktop program that solves numerical methods equations. Six first-year AI students wrote every algorithm by hand in Python.",
    date: "2026-06",
    period: "Jun 2026",
    categories: ["Apps"],
    status: "Course project",
    vignette: "numlab",
    role: "Teammate — algorithms in Python",
    team: [
      { name: "Abdullah Shata" },
      { name: "Mohammed Ayman" },
      { name: "Abdelrahman Elshazly" },
      { name: "Ibrahim Kaml" },
      { name: "Abdo Ibrahim" },
    ],
    stack: ["Python", "Numerical methods", "CustomTkinter"],
    highlights: [
      "All core logic and math algorithms written by the team in Python",
      "Focus on correct math and clean code",
      "CustomTkinter interface, built with AI tools as the course rules allowed",
    ],
    links: [{ label: "Team post on LinkedIn", href: site.posts, kind: "post" }],
    story: [
      {
        title: "How we made it",
        body: [
          "We were a team of six level-1 students at the Faculty of Artificial Intelligence, and this was our Numerical Methods course project. We wrote all of the core logic and math algorithms ourselves in Python, and cared most about getting the math right and the code clean.",
        ],
      },
      {
        title: "An honest note",
        quote:
          "We hadn't studied GUIs yet, so we used AI tools (Gemini and Claude) to build the CustomTkinter interface — allowed by the project rules — while we focused on the logic.",
      },
    ],
  },
  {
    slug: "afosh-ai",
    title: "Afosh AI",
    tagline: "A street-smart tech mentor, as a chatbot",
    summary:
      "A persona chatbot built for a Microsoft Student Club session at HUE: a street-smart tech mentor that explains Python, C++ and computer vision with an Egyptian twist.",
    date: "2026-03",
    period: "Mar 2026",
    categories: ["AI", "Web"],
    status: "Workshop build",
    size: "wide",
    vignette: "chat",
    role: "Solo",
    stack: ["React", "TypeScript", "Gemini API", "GitHub Actions"],
    highlights: [
      "Google Gemini API with a custom system persona",
      "Auto-deploys with GitHub Actions",
    ],
    links: [
      { label: "Source on GitHub", href: "https://github.com/iiafosh/portfolie_for_MSC-mostsfs-kmal", kind: "repo" },
    ],
    story: [
      {
        title: "The persona",
        body: [
          "Built for an MSC HUE session: instead of a polite assistant, a mentor who talks like a friend from the street — and still explains Python, C++ and computer vision properly.",
        ],
      },
    ],
  },
]

export function getProject(slug: string | null | undefined) {
  return projects.find((p) => p.slug === slug)
}
