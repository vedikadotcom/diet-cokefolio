export interface SkillGroup {
  label?: string;
  items: string[];
}

export interface ExperienceEntry {
  role: string;
  organization: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface EducationEntry {
  period: string;
  institution: string;
  credential: string;
  note?: string;
}

export type SocialPlatform =
  | "gmail"
  | "x"
  | "linkedin"
  | "github"
  | "medium"
  | "spotify"
  | "instagram";

export interface ContactLink {
  id: SocialPlatform;
  name: string;
  handle: string;
  href: string;
}

export const PORTFOLIO_DATA = {
  name: "Vedika Kedar",
  firstName: "Vedika",
  lastName: "Kedar",
  location: "Pune Division, Maharashtra, India",
  tagline:
    "engineering student figuring out marketing, content & startups.",
  resumeUrl:
    "https://drive.google.com/file/d/1tyv6h0UyLgC9TwbwSmQloF1RUg-waZVL/view?usp=drive_link",
  resumeLabel: "view my resume →",

  about: {
    index: "01",
    title: "About",
    paragraphs: [
      "hi, i’m vedika kedar. i’m an engineering sophomore in pune with a cs diploma, and i’m pretty into marketing, tech twitter, and how startups actually get people to care about what they build.",
      "also i genuinely just like diet coke a lot, which is why the whole site looks like this.",
      "right now i spend most of my time studying engineering, sourcing content and ideas for tech writers, and trying to get better at writing and growth every day.",
    ],
  },

  skills: {
    index: "02",
    title: "Skills",
    groups: [
      {
        items: [
          "ai tools (claude, firefly, etc.)",
          "content creation & research",
          "writing & social media (x, linkedin, instagram)",
          "communication & handling people",
          "customer service",
          "basic html, css, js & git",
        ],
      },
    ] as SkillGroup[],
  },

  experience: {
    index: "03",
    title: "Experience",
    currentFocus:
      "Currently focused on undergraduate studies in Electronics and Telecommunication at ALARD College of Engineering, building on my Diploma in Computer Engineering — open to internships & project collaborations.",
    entries: [
      {
        role: "content sourcer / community researcher",
        organization: "freelance (for tech ghostwriter)",
        period: "oct 2026 – present",
        location: "remote",
        highlights: [
          "sourcing tweets, linkedin posts, and github activity to build content libraries and track what devs are talking about.",
          "researching founder, writer, and dev accounts to understand their voice, trends, and what actually hits.",
          "putting together ready-to-use content ideas and drafts while staying active in the feed.",
        ],
      },
      {
        role: "ai content & research associate",
        organization: "stealth comic startup",
        period: "mar 2026 – sep 2026",
        location: "remote",
        highlights: [
          "worked directly with the founder to make 3+ multi-panel comics and 20+ short-form videos using claude and adobe firefly.",
          "wrote original dialogue and generated 500+ illustrated panels, going through 2–3 feedback rounds per episode.",
          "handled the instagram calendar and posting (5 posts/week) so the founder didn’t have to worry about it.",
        ],
      },
      {
        role: "customer service associate",
        organization: "local medical shop",
        period: "june 2025 – dec 2025",
        location: "on-site",
        highlights: [
          "helped 50+ walk-in customers a day with prescriptions, queries, and orders at a busy pharmacy counter.",
          "handled pos billing, cash/upi payments, and daily sales logs during rush hours.",
          "ran the counter on my own during busy shifts and kept fast-moving stock sorted.",
        ],
      },
    ] as ExperienceEntry[],
  },

  education: {
    index: "04",
    title: "Education",
    entries: [
      {
        period: "2022 – 2025",
        institution: "Government Polytechnic Malvan",
        credential: "Diploma in Computer Engineering",
      },
      {
        period: "2026 – present",
        institution: "ALARD College of Engineering",
        credential:
          "Electronics and telecommunication in advance communication technology",
      },
    ] as EducationEntry[],
  },

  contact: {
    index: "05",
    title: "Contact",
    intro:
      "Open to internships, engineering conversations, and collaborative projects. Reach out on any of the channels below.",
    links: [
      {
        id: "gmail",
        name: "Gmail",
        handle: "vedikakedar2701@gmail.com",
        href: "https://mail.google.com/mail/?view=cm&fs=1&to=vedikakedar2701@gmail.com",
      },
      {
        id: "x",
        name: "X",
        handle: "@galwitnofilter",
        href: "https://x.com/galwitnofilter",
      },
      {
        id: "linkedin",
        name: "LinkedIn",
        handle: "in/vedika-kedar-b18358447",
        href: "https://www.linkedin.com/in/vedika-kedar-b18358447/",
      },
      {
        id: "github",
        name: "GitHub",
        handle: "@vedikadotcom",
        href: "https://github.com/vedikadotcom",
      },
      {
        id: "medium",
        name: "Medium",
        handle: "@vedikakedar2701",
        href: "https://medium.com/@vedikakedar2701",
      },
      {
        id: "spotify",
        name: "Spotify",
        handle: "Vedika's Spotify",
        href: "https://open.spotify.com/user/31mq5qvbuqfiehxwggz43e7grura?si=REKu8PTDR5qFwVV0ogVNgg&utm_source=copy-link&sci=spotify%3Acard-config%3A0UlDBKb9T87i5QSw2Mf4nw",
      },
      {
        id: "instagram",
        name: "Instagram",
        handle: "@_life_of_vedika_",
        href: "https://www.instagram.com/_life_of_vedika_?cnvx=ams2eXJhMm02N2E5",
      },
    ] as ContactLink[],
  },

  footer: {
    name: "Vedika Kedar",
    copyright: "© 2026 Vedika Kedar",
  },
} as const;
