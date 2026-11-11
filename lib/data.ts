// ─────────────────────────────────────────────────────────────
//  All site content lives here. Edit this file to update the site.
// ─────────────────────────────────────────────────────────────

export const site = {
  shortName: "Naitik",
  name: "Naitik Sahu",
  role: "Software Developer & AI Builder",
  location: "17, Lucknow, IND",
  /** Home banner: silent looping clip + first-frame poster */
  banner: "/banner.mp4",
  bannerPoster: "/banner-poster.jpg",
  /** Shown by default; the ◐ button flips to `avatar` (the real photo) */
  pfp: "/pfp.webp",
  avatar: "/hero-sec/main-image.jpeg",
  /** ▶ button next to the name plays this via Spotify */
  themeSong: { trackId: "2R4AlwtrrkMaRKojcTIzmL", title: "For the First Time", artist: "Mac DeMarco" },
  email: "naiitik1526@gmail.com",
  githubUser: "nAItiklearn",
  url: "https://www.naitik.lol",
};

export const socials = [
  { label: "GitHub", href: "https://github.com/nAItiklearn", icon: "github" },
  { label: "LinkedIn", href: "https://linkedin.com/in/nAItiklearn", icon: "linkedin" },
  { label: "Instagram", href: "https://instagram.com/naitiknyc", icon: "instagram" },
  { label: "Mail", href: "mailto:naiitik1526@gmail.com", icon: "mail" },
  {
    label: "Spotify",
    href: "https://open.spotify.com/user/31ci6wgdmntssp7xz3qekxigx64u?si=291ba40828d24fbd",
    icon: "spotify",
  },
] as const;

export const quote = {
  text: "Larp it till you make it.",
  author: "Naitik, probably",
};

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  /** Tailwind gradient classes for the frame behind the screenshot */
  gradient: string;
  tags: string[];
  repo?: string;
  website?: string;
  /** Featured projects show on the home page */
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "polishot",
    name: "Polishot",
    tagline: "Polished screenshots, private by default.",
    description:
      "Screenshot tool that captures, frames and exports, auto-covering emails, API keys and card numbers. Everything runs on-device, no account. Windows + Android.",
    image: "/projects/polishot.webp",
    gradient: "from-orange-200 via-stone-100 to-red-300",
    tags: ["Windows", "Android", "On-device"],
    website: "https://polishot.cam/",
    featured: true,
  },
  {
    slug: "krova",
    name: "Krova",
    tagline: "Every window, in its place.",
    description:
      "Free, offline window zone manager for Windows. Draw zones or let it auto-arrange windows as they open, with stacks, workspaces, hot corners and focus dim.",
    image: "/projects/krova.webp",
    gradient: "from-indigo-400 via-violet-200 to-purple-400",
    tags: ["Rust", "Tauri", "Svelte"],
    repo: "https://github.com/nAItiklearn/krova",
    website: "https://naitiklearn.github.io/krova/",
    featured: true,
  },
  {
    slug: "krovi",
    name: "Krovi",
    tagline: "Free tools in one desktop pill.",
    description:
      "A free, open-source Windows companion: a small pill at the top of your screen that opens into 19 tools. Local-first, no account, zero telemetry.",
    image: "/projects/krovi.webp",
    gradient: "from-orange-200 via-stone-100 to-sky-300",
    tags: ["Rust", "Tauri", "Svelte"],
    repo: "https://github.com/nAItiklearn/krovi",
    website: "https://krovi.tech/",
    featured: true,
  },
  {
    slug: "space-shooter",
    name: "Space Shooter",
    tagline: "Pygame arcade shooter.",
    description:
      "Arcade space shooter with custom sprite physics, particle explosions, dynamic wave difficulty, and real-time score tracking.",
    image: "/projects/game.webp",
    gradient: "from-indigo-300 via-violet-100 to-indigo-400",
    tags: ["Python", "Pygame"],
    repo: "https://github.com/nAItiklearn/SPACE-SHOOTER",
    website: "https://naitiklearn.github.io/SPACE-SHOOTER/",
    featured: true,
  },
  {
    slug: "scaffold",
    name: "Scaffold",
    tagline: "A local-first Markdown workspace.",
    description:
      "Free Markdown workspace for Windows and Android with wikilinks, backlinks, a graph, databases and a planner. Your notes stay as plain files on your device.",
    image: "/projects/scaffold.webp",
    gradient: "from-slate-300 via-zinc-100 to-blue-300",
    tags: ["Markdown", "Local-first", "Android"],
    website: "https://scaffold-rho-dusky.vercel.app/",
  },
  {
    slug: "egg",
    name: "Egg",
    tagline: "A digital time-capsule.",
    description:
      "Memories stay sealed inside virtual eggs until a future unlock date. FastAPI backend with SQLAlchemy, bcrypt & JWT auth, deployed on Railway.",
    image: "/projects/egg.webp",
    gradient: "from-amber-200 via-yellow-100 to-orange-300",
    tags: ["FastAPI", "SQLAlchemy", "JWT"],
    repo: "https://github.com/nAItiklearn/Egg",
    website: "https://egg-snowy.vercel.app/",
  },
  {
    slug: "ai-research",
    name: "AI Research",
    tagline: "Multi-agent research assistant.",
    description:
      "Multi-agent architecture using Gemini 2.5 that automates discovering, ingesting, and synthesizing academic research papers.",
    image: "/projects/multi-agent-assist.webp",
    gradient: "from-sky-300 via-sky-100 to-indigo-300",
    tags: ["Python", "Gemini", "Streamlit"],
    repo: "https://github.com/nAItiklearn/ai-research-assistant",
    website: "https://multi-agent-assist.streamlit.app/",
  },
  {
    slug: "windy",
    name: "Windy",
    tagline: "Clipboard history, one shortcut away.",
    description:
      "A small, private clipboard history for Windows, macOS and Linux. Press a shortcut, search, press Enter to paste. Everything stays on your device.",
    image: "/projects/windy.webp",
    gradient: "from-sky-400 via-blue-200 to-indigo-400",
    tags: ["Rust", "Tauri", "JavaScript"],
    repo: "https://github.com/nAItiklearn/windy",
    website: "https://windy-beryl.vercel.app/",
  },
  {
    slug: "movie-recommender",
    name: "Movie Recommender",
    tagline: "Find movies like your favorite.",
    description:
      "A content-based movie recommender built while learning ML. Pick a title and get similar films with TMDB posters, from a dataset of about 5,000 movies.",
    image: "/projects/movie-recommender.webp",
    gradient: "from-slate-400 via-orange-100 to-amber-400",
    tags: ["Python", "scikit-learn", "Streamlit"],
    repo: "https://github.com/nAItiklearn/movie-recommender",
  },
  {
    slug: "bias-detector",
    name: "Bias Detector",
    tagline: "Spot manipulative headlines.",
    description:
      "NLP engine that flags sensationalism, emotional triggers, and manipulative rhetoric in news headlines.",
    image: "/projects/bias.webp",
    gradient: "from-orange-200 via-rose-100 to-orange-400",
    tags: ["Python", "NLP"],
    repo: "https://github.com/nAItiklearn/bias-detecter-",
    website: "https://bias-detector.naitik.hackclub.app/",
  },
  {
    slug: "blackwood-18",
    name: "BLACKWOOD-18",
    tagline: "A corrupted CRT terminal.",
    description:
      "A small web project recreating an old, corrupted computer terminal with a dark red CRT-style interface.",
    image: "/projects/BLACKWOOD.webp",
    gradient: "from-red-400 via-red-200 to-rose-500",
    tags: ["HTML", "CSS", "JavaScript"],
    repo: "https://github.com/nAItiklearn/BLACKWOOD-18-M2",
    website: "https://naitiklearn.github.io/BLACKWOOD-18-M2/",
  },
  {
    slug: "rabbit-hole",
    name: "Rabbit Hole",
    tagline: "Fall into the internet.",
    description:
      "An interactive website where you dive into rabbit holes across history, cinema, and the internet. Built for Pixl, Hack Club.",
    image: "/projects/rabbit-hole.webp",
    gradient: "from-cyan-300 via-sky-100 to-cyan-400",
    tags: ["Web", "Netlify"],
    repo: "https://github.com/nAItiklearn/rabbit-hole",
    website: "https://rabbitholeee.netlify.app/",
  },
  {
    slug: "match-predictor",
    name: "Match Predictor",
    tagline: "T20 winner prediction model.",
    description:
      "Trained on 3,086 international cricket fixtures with 68.61% accuracy. Predicts winner probability and match trajectory.",
    image: "/projects/ml_model.webp",
    gradient: "from-yellow-200 via-amber-100 to-yellow-400",
    tags: ["Python", "Machine Learning"],
    repo: "https://github.com/nAItiklearn/T20-final-winner-predictor-",
  },
  {
    slug: "frequency-2004",
    name: "Frequency 2004",
    tagline: "iPod-era music party rooms.",
    description:
      "A throwback website with synchronized music party rooms, Winamp vibes, and early-2000s nostalgia.",
    image: "/projects/freq_2004.webp",
    gradient: "from-violet-300 via-fuchsia-100 to-violet-400",
    tags: ["Web", "Collab"],
    repo: "https://github.com/mishraansh07/Frequency2004",
  },
  {
    slug: "portfolio",
    name: "Portfolio",
    tagline: "This website.",
    description: "Minimal personal site built with Next.js, Tailwind CSS and Framer Motion.",
    image: "/projects/myspace.webp",
    gradient: "from-purple-300 via-purple-100 to-pink-300",
    tags: ["Next.js", "Tailwind CSS"],
    repo: "https://github.com/nAItiklearn/naitik-portfolio",
    website: "https://www.naitik.lol/",
  },
];

export type Experience = {
  role: string;
  org: string;
  href?: string;
  period: string;
  points: string[];
};

export const experience: Experience[] = [
  {
    role: "Open Source Contributor",
    org: "Hack Club",
    href: "https://hackclub.com",
    period: "2024 — Present",
    points: [
      "Contributing to open-source software and shipping projects through Hack Club programs like Pixl.",
      "Built and deployed apps such as Rabbit Hole and Bias Detector on Hack Club infrastructure.",
    ],
  },
];

/** Add posts here — they'll appear on /blogs. Empty = "coming soon" state. Date format: "YYYY-MM-DD". */
export const blogs: { title: string; date: string; summary: string; href: string }[] = [];

/** Add photos here — they'll appear on /clicks as a masonry grid. Put images in /public/clicks/. */
export const clicks: { src: string; alt: string }[] = [];
