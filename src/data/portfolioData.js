// ============================================================================
// PORTFOLIO DATA — MEET PATEL (UNITY GAME DEVELOPER)
// ============================================================================

export const navLinks = [
  { id: 'about', label: 'About', shortLabel: 'Home', href: '#about' },
  { id: 'projects', label: 'Projects', shortLabel: 'Projects', href: '#projects' },
  { id: 'skills', label: 'Skills', shortLabel: 'Skills', href: '#skills' },
  { id: 'experience', label: 'Experience', shortLabel: 'Journey', href: '#experience' },
  { id: 'contact', label: 'Contact', shortLabel: 'Contact', href: '#contact' },
];

export const profileData = {
  initials: 'MP',
  firstName: 'Meet',
  lastName: 'Patel',
  fullName: 'Meet Patel',
  location: 'Khambhat / Ahmedabad, Gujarat, India',
  phone: '+91 8347104754',
  roleTag: 'Unity Game Developer | Hyper-Casual & Mobile Gameplay Systems',
  availability: 'Open to Unity Game Developer roles & freelance contracts',
  lede: 'Crafting addictive hyper-casual game loops, snappy touch mechanics, and 60 FPS mobile titles in Unity C#.',
  aboutSummary:
    'Unity Game Developer with commercial experience shipping fast-paced hyper-casual puzzles, live mobile titles, and real-time multiplayer card systems. Building indie hyper-casual releases with Funmint Games.',
  avatarUrl: './images/me.png',
  primaryCta: {
    label: 'View Projects',
    href: '#projects',
  },
  secondaryCta: {
    label: 'Contact Me',
    href: '#contact',
  },
  resumeLabel: 'Resume',
  resumeUrl: './resume.pdf',
  email: 'meetpatel.id.dev@gmail.com',
  stats: [
    { value: '1.5+ yrs', label: 'Commercial Unity & C# experience' },
    { value: '10+', label: 'Commercial & indie titles built' },
    { value: '60 FPS', label: 'Mobile runtime & draw-call optimization' },
  ],
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      handle: '@meetjpatel11',
      url: 'https://github.com/meetjpatel11/',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'in/meet-patel',
      url: 'https://www.linkedin.com/in/meet-patel-864635224',
    },
    {
      id: 'itch',
      label: 'itch.io',
      handle: 'e-l-e-v-e-n.itch.io',
      url: 'https://e-l-e-v-e-n.itch.io/',
    },
    {
      id: 'youtube',
      label: 'YouTube',
      handle: '@GamesofUnity-ELEVEN',
      url: 'https://www.youtube.com/@GamesofUnity-ELEVEN',
    },
    {
      id: 'email',
      label: 'Email',
      handle: 'meetpatel.id.dev@gmail.com',
      url: 'mailto:meetpatel.id.dev@gmail.com',
    },
  ],
};

export const playStoreGames = [
  {
    id: 'animal-sort-puzzle',
    sourceGroup: 'playstore',
    title: 'Animal Sort Puzzle',
    status: 'live',
    genre: 'Casual Sorting Puzzle',
    bannerImage: './images/playstore/animal-sort-banner.png',
    summary:
      'Meet cute animals, make your move, and solve the sort! Pick animals from a launcher and place them into the correct tubes before running out of space.',
    playStoreUrl:
      'https://play.google.com/store/apps/details?id=com.funmintgames.animalsortpuzzle',
  },
  {
    id: 'color-bomb-shooter',
    sourceGroup: 'playstore',
    title: 'Color Bomb Shooter',
    status: 'live',
    genre: 'Color-Matching Puzzle Shooter',
    bannerImage: './images/playstore/color-shooter-banner.png',
    summary:
      'Aim the cannon, match colors, and blast cascading chains of colorful bomb blocks across hundreds of levels with one-touch aiming and offline play.',
    playStoreUrl:
      'https://play.google.com/store/apps/details?id=com.funmintgames.colorbombshooter',
  },
  {
    id: 'penguin-path',
    sourceGroup: 'playstore',
    title: 'Penguin Path',
    status: 'coming_soon',
    genre: 'Arcade Adventure',
    bannerImage: './images/playstore/penguin-path-banner.png',
    summary:
      'Arctic obstacle-dodging and path-navigation mobile game featuring custom character rigs, hazard patterns, and polished UI flows.',
    playStoreUrl: '',
  },
  {
    id: 'color-block-shift',
    sourceGroup: 'playstore',
    title: 'Color Block Shift',
    status: 'coming_soon',
    genre: 'Hybrid-Casual Grid Puzzle',
    bannerImage: './images/playstore/color-block-shift-banner.png',
    summary:
      'Hybrid-casual puzzle combining directional block-shifting mechanics with chain-merge color clearing.',
    playStoreUrl: '',
  },
];

export const itchProfileUrl = 'https://e-l-e-v-e-n.itch.io/';
export const itchTotalGamesCount = 19;

export const itchGames = [
  {
    id: 'unseen',
    sourceGroup: 'itch',
    title: 'Unseen',
    badge: 'Psychological Horror',
    genre: 'First-Person Horror / Puzzle',
    bannerImage: './images/itch/unseen.png',
    summary:
      'Short first-person psychological horror puzzle where looking can kill you—navigate a haunted house under constant tension and visibility mechanics.',
    itchUrl: 'https://e-l-e-v-e-n.itch.io/unseen',
  },
  {
    id: 'one-line-grid-fill',
    sourceGroup: 'itch',
    title: 'One Line Grid Fill',
    badge: 'Logic Puzzle',
    genre: 'Single-Line Grid Puzzle',
    bannerImage: './images/itch/one-line-grid-fill.jpeg',
    summary:
      'Brain-teasing casual puzzle set in ancient jungle ruins where you must fill every open tile on a grid using a single continuous line.',
    itchUrl: 'https://e-l-e-v-e-n.itch.io/one-line-grid-fill',
  },
  {
    id: 'killrush',
    sourceGroup: 'itch',
    title: 'KILLRUSH',
    badge: 'Multiplayer FPS',
    genre: 'Fast-Paced Arena Shooter',
    bannerImage: './images/itch/killrush.png',
    summary:
      'Fast-paced multiplayer first-person shooter emphasizing speed, momentum, and continuous movement over slow tactical play.',
    itchUrl: 'https://e-l-e-v-e-n.itch.io/killrush',
  },
  {
    id: 'bis-stick-man',
    sourceGroup: 'itch',
    title: 'Bis-Stick Man',
    badge: 'Platform Adventure',
    genre: '2D Night Platformer',
    bannerImage: './images/itch/bis-stick-man.png',
    summary:
      'Platform adventure following a daring stickman scaling towering city buildings at night in search of biscuits.',
    itchUrl: 'https://e-l-e-v-e-n.itch.io/bis-stick-man',
  },
];

export const companyProjects = [
  {
    id: 'jewelry-fill-pixel-color',
    sourceGroup: 'company',
    title: 'Jewelry Fill & Pixel Color',
    company: 'Gamecrio Pvt Ltd',
    year: '2026',
    platform: 'Android / iOS',
    iconImage: './images/company/jewelry-fill-icon.png',
    role: 'Unity Game Developer',
    summary:
      'Tactile mobile coloring and gem-placement hyper-casual puzzle title supported by custom level-creation tools and juicy tween animations.',
    videoDemoUrl:
      'https://drive.google.com/file/d/1MSFIxV-HTp0yFI0ZG13SN2bL-yu0WXoS/view?usp=drive_link',
  },
  {
    id: 'nail-salon-asmr',
    sourceGroup: 'company',
    title: 'Nail Salon & ASMR Simulator',
    company: 'Gamecrio Pvt Ltd',
    year: '2026',
    platform: 'Android / iOS',
    iconImage: './images/company/nail-salon-icon.png',
    role: 'Unity Game Developer',
    summary:
      'Interactive mobile makeover and ASMR simulator featuring satisfying touch painting, stencil-peeling mechanics, and multitouch gestures.',
    videoDemoUrl:
      'https://drive.google.com/file/d/17eJhN0zCmcwH-mgd1Zi2VFFQoEvHJVrw/view?usp=drive_link',
  },
  {
    id: 'pirate-poker',
    sourceGroup: 'company',
    title: 'Pirate Poker',
    company: 'Gamecrio Pvt Ltd',
    year: '2026',
    platform: 'Android / iOS',
    iconImage: './images/company/pirate-poker-icon.png',
    role: 'Unity Game Developer',
    summary:
      "Real-time multiplayer Texas Hold'em poker game with authoritative state machines, mid-round recovery, and transactional chip balances.",
    videoDemoUrl:
      'https://drive.google.com/file/d/1NCSVZvRR4-LjYzWLx21pi20rarWOBtAX/view?usp=drive_link',
  },
  {
    id: 'bikkie-baccarat',
    sourceGroup: 'company',
    title: 'Baccarat (Bikkie Suite)',
    company: 'Gamecrio Pvt Ltd',
    year: '2026',
    platform: 'Android / iOS',
    iconImage: './images/company/baccarat.png',
    role: 'Unity Game Developer',
    summary:
      'Multiplayer Baccarat table inside Bikkie supporting timed betting windows, card dealing animations, and real-time payout resolution.',
    videoDemoUrl:
      'https://drive.google.com/file/d/1mxpyqPfHJ_bpuhvRPQfYcE1_4WO3AO1l/view',
  },
  {
    id: 'bikkie-lucky9',
    sourceGroup: 'company',
    title: 'Lucky 9 (Bikkie Suite)',
    company: 'Gamecrio Pvt Ltd',
    year: '2026',
    platform: 'Android / iOS',
    iconImage: './images/company/lucky9.png',
    role: 'Unity Game Developer',
    summary:
      'Fast-paced multiplayer Lucky 9 card table inside Bikkie with live betting rounds, banker turns, and synchronized Socket.IO table states.',
    videoDemoUrl:
      'https://drive.google.com/file/d/1mxpyqPfHJ_bpuhvRPQfYcE1_4WO3AO1l/view',
  },
  {
    id: 'bikkie-tongits',
    sourceGroup: 'company',
    title: 'Tongits (Bikkie Suite)',
    company: 'Gamecrio Pvt Ltd',
    year: '2026',
    platform: 'Android / iOS',
    iconImage: './images/company/tongits.png',
    role: 'Unity Game Developer',
    summary:
      'Real-time multiplayer Filipino card game inside the 40+ game Bikkie suite, featuring melds, runs, sets, sapaw, and live room synchronization.',
    videoDemoUrl:
      'https://drive.google.com/file/d/1mxpyqPfHJ_bpuhvRPQfYcE1_4WO3AO1l/view',
  },
];

export const projectFilterTabs = [
  {
    id: 'all',
    label: 'All',
    count: playStoreGames.length + itchGames.length + companyProjects.length,
  },
  { id: 'playstore', label: 'Play Store', count: playStoreGames.length },
  { id: 'itch', label: 'itch.io', count: itchGames.length },
  { id: 'company', label: 'Company Work', count: companyProjects.length },
];

export const skillsSectionCopy = {
  eyebrow: 'TECHNICAL STACK',
  title: 'What a game team gets from me.',
  subtitle:
    'Built for fast-paced hyper-casual mechanics, responsive touch feel, and solid 60 FPS mobile performance.',
};

export const skillsData = [
  {
    id: 'engine-core',
    title: 'Engine & Core',
    tag: 'CORE RUNTIME',
    iconKey: 'cpu',
    summary: 'Hyper-casual mechanics, touch input, responsive camera rigs & data-driven level design.',
    skills: [
      'Unity (2D/3D, Unity 6)',
      'C#',
      'New Input System / Touch Controls',
      'Cinemachine 3',
      'URP',
      'ScriptableObjects',
    ],
  },
  {
    id: 'gameplay-juice-tools',
    title: 'Gameplay Juice & Tooling',
    tag: 'FEEL & PRODUCTIVITY',
    iconKey: 'sparkles',
    summary: 'Tactile haptics, level design pipelines, custom editor windows & punchy tweens.',
    skills: [
      'DOTween / LeanTween',
      'Custom Level Solvability Tools',
      'Custom Unity Editor Windows (IMGUI)',
      'RenderTextures & Masking',
      'ProBuilder Greyboxing',
    ],
  },
  {
    id: 'architecture-optimization',
    title: 'Architecture & Optimization',
    tag: '60 FPS TARGET',
    iconKey: 'layers',
    summary: 'Lightweight game loops, draw-call batching, and zero-GC pooling for budget devices.',
    skills: [
      'SOLID',
      'State Machines',
      'Object Pooling',
      'Unity Profiler & Frame Debugger',
      'Draw-Call & Memory Optimization',
    ],
  },
  {
    id: 'multiplayer-liveops',
    title: 'Multiplayer & LiveOps',
    tag: 'REAL-TIME & MONETIZATION',
    iconKey: 'network',
    summary:
      'Real-time card sync, room states, ad networks & analytics telemetry.',
    skills: [
      'Socket.IO',
      'Photon PUN 2',
      'Mirror Networking',
      'Google Mobile Ads (AdMob)',
      'Firebase Analytics & Remote Config',
    ],
  },
];

export const experienceSectionCopy = {
  eyebrow: 'CAREER MAP',
  title: 'Four levels so far.',
  subtitle:
    'Select any level node along the path to inspect roles & shipped builds.',
};

export const experienceData = [
  {
    id: 'lvl-1',
    level: 1,
    shortLabel: 'Epistral',
    shortDate: "'24",
    period: 'Sept 2024 – Dec 2024',
    status: 'LEVEL 1 · CLEARED',
    role: 'Game Developer Intern',
    organization: 'Epistral Protocol',
    location: 'Remote',
    summary:
      'Developed a 3D Endless Runner in Unity featuring responsive mobile swipe controls, jumping, and sliding kinematics.',
    tags: ['Unity 3D', 'C#', 'Mobile Controls', 'Kinematics'],
    isCurrent: false,
  },
  {
    id: 'lvl-2',
    level: 2,
    shortLabel: 'Invisible Fiction',
    shortDate: "'25",
    period: 'Jan 2025 – May 2025',
    status: 'LEVEL 2 · CLEARED',
    role: 'Game Developer (Unity / C#)',
    organization: 'Invisible Fiction',
    location: 'Anand, Gujarat',
    summary:
      'Engineered real-time multiplayer casino games (7 Up Down, Baccarat, Blackjack, Casino War) using Mirror Networking and authoritative server-client state machines.',
    tags: ['Unity', 'C#', 'Mirror Networking', 'Multiplayer State Machines'],
    isCurrent: false,
  },
  {
    id: 'lvl-3',
    level: 3,
    shortLabel: 'Gamecrio',
    shortDate: "'26 – Sep '26",
    period: 'Jan 2026 – Sept 2026',
    status: 'LEVEL 3 · CLEARED',
    role: 'Unity Game Developer',
    organization: 'Gamecrio Pvt Ltd',
    location: 'Ahmedabad, Gujarat',
    summary:
      'Developed mobile games, hyper-casual coloring & simulation mechanics, and real-time multiplayer card tables (Socket.IO, Photon PUN 2) with custom Editor authoring tools.',
    tags: ['Unity', 'C#', 'Socket.IO', 'Photon PUN 2', 'DOTween', 'GraphQL'],
    isCurrent: false,
  },
  {
    id: 'lvl-4',
    level: 4,
    shortLabel: 'Funmint Games',
    shortDate: "'26 – NOW",
    period: 'Oct 2026 – Present',
    status: 'LEVEL 4 · NOW PLAYING',
    role: 'Unity Game Developer (Indie / Freelance)',
    organization: 'Funmint Games',
    location: 'Khambhat / Ahmedabad, Gujarat',
    summary:
      'Co-developing hyper-casual and casual mobile puzzle titles with a 4-person indie team. Shipping live Google Play titles (Animal Sort Puzzle, Color Bomb Shooter) with rapid prototyping, level pipelines, and AdMob monetization.',
    tags: ['Unity', 'C#', 'Hyper-Casual', 'Level Pipelines', 'AdMob', 'Firebase'],
    isCurrent: true,
  },
];

export const contactSectionCopy = {
  eyebrow: 'CONTACT',
  title:
    'Need gameplay systems, hyper-casual prototypes, or a shipped Unity mobile build?',
  copyLabel: 'Copy Email',
  copiedLabel: 'Copied!',
  miniGameTitle: 'UNITY · BLOCKS',
  miniGameHint: 'Tap blocks or the gamepad to clear & score',
};

export const footerData = {
  address: 'Khambhat / Ahmedabad, Gujarat, India',
  phone: '+91 8347104754',
  copyright:
    '© 2026 Meet Patel · Unity Game Developer · Khambhat / Ahmedabad, Gujarat, India',
};
