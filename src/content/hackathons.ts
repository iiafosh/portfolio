import { site } from "./site"
import type { Hackathon } from "./types"

// Hackathons tab. Newest first.

export const hackathons: Hackathon[] = [
  {
    slug: "genovate-2026",
    name: "GENOVATE Hackathon",
    date: "2026-11-26",
    dateLabel: "Nov 26, 2026",
    host: "Creativa Innovation Hub Alexandria",
    location: "Alexandria, Egypt",
    result: { kind: "place", place: 1, label: "1st Place · EdTech", stamp: "1st · EdTech" },
    title: "bataa — an AI mentor you learn by doing with",
    summary:
      "A month of sessions, mentoring and tasks at Creativa Alexandria, ending in a demo day. Our team won first place in the EdTech track with bataa.app and a prize of 46,000 EGP.",
    project: "bataa",
    role: "Web app and the assistant in the mobile app",
    team: [
      { name: "Abdelrahman Mohsen" },
      { name: "Yousef Mohamed Salah", href: "https://yust.dev" },
    ],
    journey: [
      { label: "Idea accepted · Oct 31", state: "done" },
      { label: "A month of sessions and mentoring", state: "done" },
      { label: "Demo day · 1st in EdTech", state: "done" },
    ],
    facts: [
      { label: "Result", value: "1st · EdTech" },
      { label: "Prize", value: "46,000 EGP" },
      { label: "Team", value: "3" },
    ],
    story: [
      {
        title: "What bataa is",
        body: [
          "A desktop app, a mobile app and a landing page. On desktop, a 3D duck lives on your screen and teaches hands-on tools like Blender, Godot, Unity and Premiere: it points at what to click, checks each step and replays it if you get stuck. The mobile app is like Duolingo for programmers, five minutes a day with an AI tutor inside.",
        ],
      },
      {
        title: "My part",
        body: [
          "I built the landing page at bataa.app in React and Vite with Lenis smooth scrolling: the How Bataa Works tabs and demos, the full 15-slide pitch deck you can browse and download, the learning paths, and four screens of the mobile app with a direct APK download.",
        ],
      },
      {
        title: "The month",
        body: [
          "Tiring, stressful and nonstop, and all of it was worth it the moment we won. It was a hard and fun month that showed me how Yousef and Abdelrahman hold up under pressure.",
        ],
      },
    ],
    proofs: [
      { label: "bataa.app", href: "https://bataa.app", kind: "live" },
      { label: "My post", href: site.posts, kind: "post" },
    ],
  },
  {
    slug: "loadout-ai-game-jam",
    name: "Loadout AI Game Jam",
    date: "2026-11-11",
    dateLabel: "Nov 2026",
    host: "Loadout",
    location: "Online",
    result: { kind: "entry", label: "One of the best of 300", stamp: "Standout" },
    title: "fosh&fish — a cozy fishing game, made with AI",
    summary:
      "An online jam for games made with AI, with about 300 submissions. I entered fosh&fish, my first game, and Loadout's founder wrote that it was one of the best of them.",
    project: "fosh-and-fish",
    role: "Solo",
    team: [],
    journey: [
      { label: "Submitted fosh&fish", state: "done" },
      { label: "Winners announced · Nov 11", state: "done" },
      { label: "Next jams · Dec 2026", state: "current" },
    ],
    facts: [
      { label: "Entries", value: "~300" },
      { label: "Engine", value: "Godot 4" },
      { label: "Team", value: "Solo" },
    ],
    story: [
      {
        title: "Why I entered",
        body: [
          "fosh&fish was already built with a lot of help from AI, from the scripts to the art pipeline, so an AI game jam was a natural place to show it.",
        ],
      },
      {
        title: "What came of it",
        body: [
          "fosh&fish didn't place, but when the winners were announced Loadout's founder wrote to me personally: out of all 300 submissions, it was one of the best. That pushed me to keep going, and I'm entering more AI game jams in December.",
        ],
      },
    ],
    proofs: [
      { label: "Play fosh&fish", href: "https://foshfish.xyz/play/", kind: "live" },
      { label: "Source on GitHub", href: "https://github.com/iiafosh/fosh-and-fish", kind: "repo" },
      { label: "loadout.xyz", href: "https://loadout.xyz", kind: "site" },
    ],
  },
  {
    slug: "green-loop",
    name: "Green Loop",
    date: "2026-09-10",
    dateLabel: "Sep 10, 2026",
    host: "Horus University",
    location: "New Damietta, Egypt",
    result: { kind: "place", place: 3, label: "3rd Place", stamp: "3rd · qualified" },
    title: "ReSpark — give tech a second life",
    summary:
      "A competition for recycling university waste. The Horus University round picked the top 3 teams to represent the university nationally — we took 3rd with ReSpark and qualified.",
    project: "respark",
    role: "Mobile app, with Abdelrahman Mohsen",
    team: [
      { name: "Yousef Mohammed Salah", href: "https://yust.dev" },
      { name: "Abdelrahman Mohsen" },
    ],
    journey: [
      { label: "Horus University round", state: "done" },
      { label: "Top 3 · 3rd place", state: "done" },
      { label: "National round", state: "current" },
    ],
    facts: [
      { label: "Result", value: "3rd at HUE" },
      { label: "Team", value: "3" },
      { label: "My part", value: "Mobile" },
    ],
    story: [
      {
        title: "How it started",
        body: [
          "I was sitting with my colleague Yousef Salah when he said: “There's a competition — come with us.” (He basically kidnapped me.) Green Loop is a competition for recycling university waste, and the Horus round decided who represents the university across Egypt.",
        ],
      },
      {
        title: "What we built",
        body: [
          "ReSpark, a website and an app that recycle e-waste on two fronts: physical e-waste (old student hardware projects, taken apart and sold as parts) and virtual e-waste (software strategies that cut the energy and water AI burns in data centers).",
        ],
      },
    ],
    proofs: [
      {
        label: "Horus University — Green Loop winners",
        href: "https://horus.edu.eg/ar/hue_latest_news/green-loop-competition-2026-winners-ar/",
        kind: "news",
      },
      { label: "Official announcement", href: "https://www.facebook.com/share/p/1cKjehsJfs/", kind: "news" },
      { label: "respark.tech", href: "https://respark.tech", kind: "live" },
      { label: "My post", href: site.posts, kind: "post" },
    ],
  },
  {
    slug: "damietta-hackathon",
    name: "Damietta Hackathon",
    date: "2026-07-13",
    dateLabel: "Jul 13, 2026",
    host: "Damietta Hackathon",
    location: "Damietta, Egypt",
    result: { kind: "qualified", label: "Qualified", stamp: "Qualified" },
    title: "Smart Medical Watch — hardware + software",
    summary:
      "My first hackathon, in my first year of college. We passed the qualifiers and built a working medical watch — sensors, firmware and a live dashboard.",
    project: "smart-medical-watch",
    role: "Research & the LoRa link",
    team: [
      { name: "Abdullah Shata" },
      { name: "Noreen el Shenawey" },
      { name: "Ahmed Alsayed" },
      { name: "Noha Kamal" },
    ],
    journey: [
      { label: "Qualifiers", state: "done" },
      { label: "Hackathon · Jul 13", state: "done" },
      { label: "Working prototype", state: "done" },
    ],
    facts: [
      { label: "Result", value: "Qualified" },
      { label: "Board", value: "ESP32-C6" },
      { label: "Year", value: "First" },
    ],
    story: [
      {
        title: "Why a medical watch",
        body: [
          "Yes, this post was a little late — but on 13/7 my team and I competed in the Damietta Hackathon after qualifying in the preliminaries. Our idea: a medical watch plus a full software stack around it, so it became a hardware + software project.",
        ],
      },
      {
        title: "Inside the watch",
        list: [
          "A tiny XIAO ESP32-C6 as the brain, with a 1.28\" round TFT",
          "MPU6050 for steps and a MAX30100 for pulse (fixed with 4.7kΩ resistors)",
          "GPS for location, LoRa for radio",
          "Arduino IDE firmware streaming live to a web dashboard",
        ],
      },
    ],
    proofs: [
      { label: "My post", href: site.posts, kind: "post" },
      { label: "Final stage", href: "/media/certificates/damietta-ai-hackathon.webp", kind: "certificate" },
    ],
  },
]

/**
 * Waiting for details: move an entry into `hackathons` above once it's filled in
 * and its photos are in public/media/. Nothing here is shown on the site.
 */
export function getHackathon(slug: string | null | undefined) {
  return hackathons.find((h) => h.slug === slug)
}
