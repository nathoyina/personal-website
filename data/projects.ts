export type Placement = "hero" | "featured" | "grid";

export type ProjectGroup = "learning" | "experiment";

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  personalNote: string;
  tags: string[];
  group: ProjectGroup;
  /** When the GitHub repo was created (ISO 8601, UTC). Each section lists newest first. */
  createdAt: string;
  demoUrl?: string;
  githubUrl: string;
  ctaText: string;
  imageUrl: string;
  /** Button labels to click before the screenshot, for demos that open on a menu. */
  captureSteps?: string[];
}

export const projects: Project[] = [
  {
    slug: "foundation-p6-math",
    title: "P6 visual maths",
    tagline: "See it, then answer it",
    personalNote:
      "A kid I tutor at my volunteering centre was drilling fractions without seeing them. Every question now has a visual model.",
    tags: ["Education", "Math", "Singapore"],
    group: "learning",
    createdAt: "2026-05-10T02:27:18Z",
    demoUrl: "https://foundation-p6-math.vercel.app",
    githubUrl: "https://github.com/nathoyina/foundation-p6-math",
    ctaText: "Try it →",
    imageUrl: "/projects/foundation-p6-math.png",
  },
  {
    slug: "p1-math-foundations",
    title: "Number builders",
    tagline: "P1 addition and subtraction with column working",
    personalNote:
      "After P6 visual maths, I went younger — digit boxes for renaming tens and ones, streak bonuses, and 10-question sets that feel like a game.",
    tags: ["Education", "Math", "Singapore"],
    group: "learning",
    createdAt: "2026-07-26T02:38:40Z",
    demoUrl: "https://p1-math-foundations.vercel.app",
    githubUrl: "https://github.com/nathoyina/p1-math-foundations",
    ctaText: "Try it →",
    imageUrl: "/projects/p1-math-foundations.png",
  },
  {
    slug: "learn-sight-words",
    title: "Sight word adventure",
    tagline: "English learning game for young readers",
    personalNote:
      "Built a level-based sight word game for young learners I tutor — placement quiz, phonics games, and a one-minute word dash. No login needed.",
    tags: ["Education", "Kids", "Phonics"],
    group: "learning",
    createdAt: "2026-05-01T03:20:44Z",
    demoUrl: "https://learn-sight-words-local.vercel.app",
    githubUrl: "https://github.com/nathoyina/learn-sight-words",
    ctaText: "Try it →",
    imageUrl: "/projects/learn-sight-words.png",
  },
  {
    slug: "pizza-rush",
    title: "Pizza Rush",
    tagline: "Run a pizza shop, practise money maths",
    personalNote:
      "Maths is the cash register and the kitchen here, never a worksheet. Count Singapore notes, give change, and split toppings, with no countdown and no game over.",
    tags: ["Education", "Math", "Game"],
    group: "learning",
    createdAt: "2026-12-24T06:14:38Z",
    demoUrl: "https://pizza-rush-one.vercel.app/pizza-rush/",
    githubUrl: "https://github.com/nathoyina/pizza-rush",
    ctaText: "Play it →",
    imageUrl: "/projects/pizza-rush.png",
  },
  {
    slug: "dewdrop-maths-quest",
    title: "Dewdrop Island",
    tagline: "Explore five islands, win maths battles",
    personalNote:
      "Singapore primary maths inside a pixel world. Walk up to a pet, answer questions to collect it, and spend your coins at the pet shop.",
    tags: ["Education", "Math", "Game"],
    group: "learning",
    createdAt: "2026-12-27T08:10:00Z",
    demoUrl: "https://dewdrop-maths-quest.vercel.app",
    githubUrl: "https://github.com/nathoyina/dewdrop-maths-quest",
    ctaText: "Play it →",
    imageUrl: "/projects/dewdrop-maths-quest.png",
  },
  {
    slug: "math-challenge",
    title: "Math Rush",
    tagline: "Race friends on quick maths",
    personalNote:
      "Up to five players race the same question, and faster correct answers score more. Practise solo, or switch to handwritten Chinese dictation.",
    tags: ["Education", "Math", "Multiplayer"],
    group: "learning",
    createdAt: "2026-12-24T09:50:27Z",
    demoUrl: "https://math-challenge-lime.vercel.app",
    githubUrl: "https://github.com/nathoyina/math-challenge",
    ctaText: "Play it →",
    imageUrl: "/projects/math-challenge.png",
    captureSteps: ["Math Rush", "Practice solo"],
  },
  {
    slug: "hideout",
    title: "Hideout",
    tagline: "Online deduction game for 3 to 5 friends",
    personalNote:
      "Each player holds one private clue about where a creature dens. Ask, mark, and search a shared 3D map until one space is left. Inspired by Cryptid.",
    tags: ["Game", "Multiplayer", "3D"],
    group: "experiment",
    createdAt: "2026-12-31T01:33:39Z",
    demoUrl: "https://hideout-xi.vercel.app",
    githubUrl: "https://github.com/nathoyina/hideout",
    ctaText: "Play it →",
    imageUrl: "/projects/hideout.png",
  },
  {
    slug: "exit-lah",
    title: "Exit Lah!",
    tagline: "Find the right MRT exit, then practise the walk in 3D",
    personalNote:
      "Search a place in Singapore, get the nearest MRT or LRT exit, and walk it in 3D at seven stations, from Orchard to Jurong East.",
    tags: ["Singapore", "Maps", "3D"],
    group: "experiment",
    createdAt: "2026-12-28T01:12:19Z",
    demoUrl: "https://exit-lah.vercel.app",
    githubUrl: "https://github.com/nathoyina/exit-lah",
    ctaText: "Try it →",
    imageUrl: "/projects/exit-lah.png",
  },
  {
    slug: "learning-powerup-kit",
    title: "Learning Power-up Kit",
    tagline: "SDK that adds primary maths questions to any web game",
    personalNote:
      "The game asks for a question at an exciting moment, and a correct answer earns a power-up. Published on npm, with an MCP server for coding agents.",
    tags: ["SDK", "Education", "MCP"],
    group: "experiment",
    createdAt: "2026-12-29T05:41:52Z",
    githubUrl: "https://github.com/nathoyina/learning-powerup-kit",
    ctaText: "Try it →",
    imageUrl: "/projects/learning-powerup-kit.png",
  },
  {
    slug: "habit-diary",
    title: "drift",
    tagline: "A habit diary that starts with the life you want",
    personalNote:
      "Reflect on life goals first, turn them into a few weekly habits, then close each week with photos and notes. Everything stays in the browser.",
    tags: ["Habits", "Wellness", "Local-first"],
    group: "experiment",
    createdAt: "2026-12-23T01:39:57Z",
    demoUrl: "https://habit-diary-nine.vercel.app",
    githubUrl: "https://github.com/nathoyina/habit-diary",
    ctaText: "Try it →",
    imageUrl: "/projects/habit-diary.png",
  },
  {
    slug: "learn-chinese",
    title: "Chinese conversation practice",
    tagline: "Real-world Mandarin for product managers",
    personalNote:
      "I kept fumbling through sprint planning in Mandarin. So I built the practice app I wished existed.",
    tags: ["TTS", "Education", "PM tools"],
    group: "experiment",
    createdAt: "2026-02-14T07:13:10Z",
    demoUrl: "https://learn-chinese-peach.vercel.app",
    githubUrl: "https://github.com/nathoyina/learn-chinese",
    ctaText: "Try it →",
    imageUrl: "/projects/learn-chinese.png",
  },
  {
    slug: "search-halal-food",
    title: "Halal food finder SG",
    tagline: "Find MUIS-certified halal food near you",
    personalNote:
      "Finding halal food in SG shouldn't mean checking 5 different lists. I scraped 4,500+ MUIS certs onto one map.",
    tags: ["Data", "Maps", "Singapore"],
    group: "experiment",
    createdAt: "2026-04-12T09:59:43Z",
    demoUrl: "https://search-halal-food.vercel.app",
    githubUrl: "https://github.com/nathoyina/search-halal-food",
    ctaText: "Try it →",
    imageUrl: "/projects/search-halal-food.png",
  },
  {
    slug: "kdrama-learn",
    title: "DramaK companion",
    tagline: "Learn Korean from the dramas you watch",
    personalNote:
      "Subtitles teach you the plot, not the language. Gemini breaks down slang, honorifics, and grammar from any line.",
    tags: ["LLM", "Gemini", "Education"],
    group: "experiment",
    createdAt: "2026-03-15T07:25:42Z",
    demoUrl: "https://k-drama-learn.vercel.app",
    githubUrl: "https://github.com/nathoyina/KDrama-Learn",
    ctaText: "Try it →",
    imageUrl: "/projects/kdrama-learn.png",
  },
  {
    slug: "pmos",
    title: "PM learning OS",
    tagline: "Duolingo meets case-study notebook for PMs",
    personalNote:
      "PM skills need deliberate practice, not another roadmap tool. I built a local-first cockpit for drills and reflection.",
    tags: ["PM tools", "Learning", "Local-first"],
    group: "experiment",
    createdAt: "2026-06-27T02:32:19Z",
    demoUrl: "https://pmos-xi.vercel.app",
    githubUrl: "https://github.com/nathoyina/pmos",
    ctaText: "Try it →",
    imageUrl: "/projects/pmos.png",
  },
  {
    slug: "agent-building",
    title: "Perso scout",
    tagline: "Weekly research agent for personalization PMs",
    personalNote:
      "Personalization PMs need signal, not another newsletter. This agent finds company conference talks on YouTube, ranks them, and writes structured briefs.",
    tags: ["Agents", "LLM", "PM tools"],
    group: "experiment",
    createdAt: "2026-07-26T02:37:39Z",
    demoUrl: "https://agent-building.vercel.app",
    githubUrl: "https://github.com/nathoyina/agent-building",
    ctaText: "Try it →",
    imageUrl: "/projects/agent-building.png",
  },
  {
    slug: "eat-what",
    title: "Eat what",
    tagline: "A curry puff picks three makan spots near you",
    personalNote:
      "The group chat never picks a restaurant. Pick your area, filter by price and cuisine, and let Puffy the curry puff deal three real spots to swipe through.",
    tags: ["Singapore", "Maps", "Fun"],
    group: "experiment",
    createdAt: "2026-08-02T07:49:09Z",
    demoUrl: "https://eat-what-sg.vercel.app",
    githubUrl: "https://github.com/nathoyina/eat-what",
    ctaText: "Try it →",
    imageUrl: "/projects/eat-what.png",
  },
];

function newestFirst(group: ProjectGroup): Project[] {
  return projects
    .filter((project) => project.group === group)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function getLearningProjects(): Project[] {
  return newestFirst("learning");
}

export function getExperimentProjects(): Project[] {
  return newestFirst("experiment");
}
