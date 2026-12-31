export type Project = {
  slug: string;
  image: string;
  imagePosition: string;
  name: string;
  category: string;
  description: string;
  tags: string[];
  /** Live product / store link. `null` means it isn't ready yet — no
   *  placeholder or invented URL is ever used here. */
  url: string | null;
  /** Store pages, for apps published in more than one store. */
  storeLinks?: { label: string; href: string }[];
  /** Public repository link, when there is one to show. */
  github: string | null;
  overview: string;
  problem: string;
  role: string;
  howItWorks: string[];
  keyFeatures: string[];
  /** Screenshot gallery for the project detail page. `undefined` hides the
   *  section entirely; an empty array shows an honest "coming soon" state
   *  instead of fabricated placeholder images. */
  gallery?: string[];
  /** Link to a standalone privacy policy page, when the project needs one
   *  (e.g. a published mobile app with ads). */
  privacyPolicyUrl?: string;
  /** Optional "Visual Design Approach" section on the detail page.
   *  `undefined` hides the section entirely. */
  visualDesignNote?: string;
  /** Optional "Development Process & Status" section on the detail page.
   *  `undefined` hides the section entirely. */
  developmentStatus?: string;
};

export const PROJECTS: Project[] = [
  {
    slug: 'cargo-jam',
    image: '/images/projects/cargo-jam-cover.jpg',
    imagePosition: 'center top',
    name: 'Cargo Jam 3D',
    category: 'Mobile Puzzle Game',
    description:
      'A colorful harbor puzzle where players send containers to the ship of the same color before the dock jams. Live on iOS and Android.',
    tags: ['Flutter', 'Dart', 'Flame', 'iOS', 'Android'],
    url: null,
    storeLinks: [
      { label: 'App Store', href: 'https://apps.apple.com/app/id6819894525' },
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.aventramobile.cargo_jam_3d' },
    ],
    github: 'https://github.com/selinyilmazz/cargo-jam-showcase',
    overview:
      'Cargo Jam 3D: Dock Rush is a container-sorting puzzle set in a busy harbor. Players tap containers to send them out of the yard, fill each ship with its own color and keep the small holding area from filling up.',
    problem:
      'A one-tap puzzle has to be clear in seconds and still ask for planning later on. The goal with Cargo Jam was a simple rule, one color per ship, that keeps getting trickier through limited space, stacked containers and locked containers.',
    role: 'I developed Cargo Jam 3D using Flutter and the Flame game engine. The game is published on the App Store by Deniz Kilinc and on Google Play by Delsora Studio.',
    howItWorks: [
      'Tap a container to send it out of the yard. Each ship takes only containers of its own color.',
      'Containers that do not match the ship wait in the holding area, where space is limited.',
      'Levels are generated in code, and a solver checks that each one can be completed.',
      'Undo, Shuffle and Extra Slot help when a level gets stuck.',
    ],
    keyFeatures: [
      'One-tap container sorting',
      'Hundreds of solvable levels',
      'Stacked and locked containers',
      'Boosters, daily rewards and achievements',
      'Player profile and in-game shop',
      'Playable in English, Turkish and Dutch',
    ],
    gallery: ['home', 'play', 'win', 'daily'].map((name) => `/images/projects/cargo-jam/${name}.jpg`),
  },
  {
    slug: 'bus-bloom',
    image: '/images/projects/bus-bloom-cover.png',
    imagePosition: 'center 35%',
    name: 'Bus Bloom',
    category: 'Mobile Puzzle Game',
    description:
      'A colorful bus sorting and logic puzzle game where players organize buses by color and clear stops to progress through increasingly challenging levels.',
    tags: ['Flutter', 'Dart', 'Flame', 'SharedPreferences', 'Google AdMob'],
    url: null,
    github: null,
    overview:
      'Bus Bloom is a colorful bus sorting and logic puzzle game: players untangle a lot full of mixed-up buses, grouping them by color and clearing stops in the right order to open the way forward.',
    problem:
      'Sorting-puzzle games live or die on how satisfying each level feels to untangle. The goal with Bus Bloom was a simple, readable sorting mechanic — dressed in a bright, cheerful spring theme — with enough level variety to stay interesting over time.',
    role: 'I designed and built Bus Bloom end-to-end using Flutter and the Flame game engine, including the puzzle logic, level progression and AdMob monetization integration.',
    howItWorks: [
      'Each level presents a lot of buses in a jumbled order; players tap buses to sort them by color into the correct lanes.',
      'A level is cleared once every bus is grouped correctly and the stop is clear, unlocking the next, more complex layout.',
      'Progress is saved locally with SharedPreferences, and Google AdMob (banner, interstitial and rewarded ads) is integrated for monetization.',
    ],
    keyFeatures: [
      'Color-based bus sorting puzzle mechanics',
      'Progressively challenging level layouts',
      'Clean, satisfying tap-to-sort interactions',
      'Bright, spring-themed visual identity',
      'Local progress saving with SharedPreferences',
      'Monetized with Google AdMob (banner, interstitial and rewarded ads)',
    ],
    gallery: [],
    privacyPolicyUrl: '/bus-bloom/privacy-policy',
    visualDesignNote:
      "Bus Bloom's visual identity leans into a cheerful, spring-themed palette — pastel skies, blossoming pink trees and candy-colored buses in purple, blue, yellow, red and green, set in a clean park-and-bus-stop scene. The chunky, rounded bus shapes and bold bubble-letter logo keep the tone playful and approachable, matching the game's light, friendly puzzle pacing.",
  },
  {
    slug: 'plates-and-bites',
    image: '/images/projects/plates-and-bites-cover.png',
    imagePosition: 'center 38%',
    name: 'Plates & Bites',
    category: 'Mobile Game Development',
    description:
      'A colorful restaurant management and cooking game where players prepare dishes, unlock recipes, complete missions, upgrade their restaurant and progress through challenging levels.',
    tags: ['Flutter', 'Dart', 'Flame', 'SharedPreferences'],
    url: null,
    github: null,
    overview:
      'Plates & Bites is a colorful restaurant management and cooking game where players prepare dishes, unlock recipes and grow their own restaurant from a small kitchen into a thriving business.',
    problem:
      'Casual cooking games often feel repetitive once the first few levels are done. The goal with Plates & Bites was a progression loop with enough depth — upgrades, recipes, missions and leagues — to keep players coming back.',
    role: 'I designed and built Plates & Bites end-to-end using Flutter and the Flame game engine, from the gameplay systems to the restaurant progression and monetization loop.',
    howItWorks: [
      'Players cook and prepare dishes to complete orders and unlock new recipes as they progress.',
      'Earnings from completed orders and daily missions are used to upgrade the restaurant and unlock new content.',
      'League and achievement systems add longer-term goals on top of the core cooking and management gameplay.',
    ],
    keyFeatures: [
      'Restaurant management and upgrades',
      'Cooking and food preparation gameplay',
      'Recipe collection and progression',
      'Daily rewards and missions',
      'In-game shop and currency system',
      'League and achievement systems',
      'Level progression and unlockable content',
    ],
    gallery: ['prep', 'serve', 'restaurant', 'levels', 'recipes'].map(
      (name) => `/images/projects/plates-and-bites/${name}.jpg`
    ),
    privacyPolicyUrl: '/plates-and-bites/privacy-policy',
  },
  {
    slug: 'moonbrew',
    image: '/images/projects/moonbrew-cover.jpg',
    imagePosition: 'center 8%',
    name: 'Moonbrew',
    category: 'Mobile Puzzle Game',
    description:
      'A moonlit potion-sorting puzzle where players pour colored liquids between bottles, plan around special bottles and restore an old wizard tower.',
    tags: ['JavaScript', 'HTML5 Canvas', 'Java', 'Android', 'Google AdMob'],
    url: null,
    github: 'https://github.com/selinyilmazz/moonbrew-showcase',
    overview:
      'Moonbrew is a liquid-sort puzzle set in a wizard\u2019s workshop at night. Players pour layered potions from bottle to bottle until every bottle holds a single color, across 1,000 levels that slowly grow from relaxing to genuinely tricky.',
    problem:
      'Many sorting puzzles can be solved without thinking: any pour works sooner or later. The goal with Moonbrew was to make players plan ahead, with limited moves, special bottles that change the rules and levels that look almost won until one wrong pour.',
    role: 'I led Moonbrew from concept to Android release preparation: game design, level difficulty, visual direction, economy and testing, using AI tools for the artwork and as a development assistant.',
    howItWorks: [
      'Tap a bottle, then another, to pour the top color. A bottle is finished when it holds only one color.',
      'Special bottles such as frozen, chained, cracked or fogged ones each add their own rule and are introduced step by step.',
      'Every one of the 1,000 levels was checked by a solver, so each can be completed within its move limit.',
      'Coins earned in levels repair ten places around the wizard tower, which come back to life in color.',
    ],
    keyFeatures: [
      '1,000 solver-checked levels',
      'Special bottles with their own rules',
      'Tower restoration as a long-term goal',
      'Bottle and cork designs to collect',
      'Daily gifts and star chests',
      'Playable in English and Turkish',
    ],
    gallery: ['title', 'play', 'map', 'tower'].map((name) => `/images/projects/moonbrew/${name}.jpg`),
    privacyPolicyUrl: '/moonbrew/privacy-policy',
    developmentStatus: 'Moonbrew is currently being prepared for Google Play.',
  },
  {
    slug: 'cropaganda',
    image: '/images/projects/cropaganda-cover.jpg',
    imagePosition: 'left center',
    name: 'Cropaganda',
    category: 'Mobile Puzzle Game',
    description:
      'A comedy puzzle where players crop innocent photos to fit outrageous newspaper headlines, then see what actually happened.',
    tags: ['JavaScript', 'HTML5', 'Capacitor', 'Android', 'Google AdMob'],
    url: null,
    github: null,
    overview:
      'Cropaganda puts players in charge of the most exaggerated newspaper in town. Each case is one photo and a few wild headlines: crop out everything that gives the truth away, print the front page, then see what actually happened.',
    problem:
      'Cropping a photo is something everyone already knows how to do. The goal with Cropaganda was to turn that one gesture into a real puzzle: the part that is cut off never comes back, so every headline has to be printed in the right order.',
    role: 'I led Cropaganda from concept to Android release preparation: game design, level difficulty, visual direction, economy and testing, using AI tools for the artwork and as a development assistant.',
    howItWorks: [
      'Pick a headline, drag the edges of the photo until only the \u201cproof\u201d is left in the frame, and print.',
      'What is cropped away stays away. The next headline must fit into what is left, so the order matters.',
      'New rules arrive step by step: mirrors, speech bubbles, a logo that must stay in, ropes, moving characters and late guests.',
      'A solver checks that every case can be completed.',
    ],
    keyFeatures: [
      '100 cases and 354 headlines in 10 chapters',
      'A reveal after every print that shows the real story',
      'A new daily case with a flipped photo',
      'An album of collected front pages to share',
      'Nine outfits for the reporter',
      'Playable in English and Turkish',
    ],
    gallery: ['home', 'crop', 'actually', 'space'].map((name) => `/images/projects/cropaganda/${name}.jpg`),
    privacyPolicyUrl: '/cropaganda/privacy-policy',
    developmentStatus: 'Cropaganda is currently being prepared for Google Play.',
  },
  {
    slug: 'letter-bandit',
    image: '/images/projects/letter-bandit-cover.jpg',
    imagePosition: '20% center',
    name: 'Letter Bandit',
    category: 'Mobile Word Puzzle',
    description:
      'A cozy word puzzle where a cheeky raccoon steals a letter from one word and slips it into another. Every theft must leave a real word behind.',
    tags: ['JavaScript', 'HTML5', 'Capacitor', 'Android', 'Google AdMob'],
    url: null,
    github: 'https://github.com/selinyilmazz/letter-bandit-showcase',
    overview:
      'In Letter Bandit, players help a little raccoon with a sack full of letters. Take the R out of CROW and a COW is left; slip that R into another word and it changes too. Each of the 120 levels asks for a few target words within a limited number of moves.',
    problem:
      'Most word games ask players to build words from loose letters. The goal with Letter Bandit was to turn that around: the words are already there, and one stolen letter changes two of them at once, so every move has to be planned.',
    role: 'I led Letter Bandit from concept to Android release preparation: game design, level difficulty, visual direction, economy and testing, using AI tools for the artwork and as a development assistant.',
    howItWorks: [
      'Tap a letter to steal it. It goes into the sack, and the word left behind must still be a real word.',
      'Tap another word to slip the letter in. Reach all target words before the moves run out.',
      'New twists arrive step by step: locked, frozen and sticky letters, twins, jokers and picture targets.',
      'From time to time a guard is listening, and wrong words ring the alarm bells.',
    ],
    keyFeatures: [
      '120 levels in 10 areas',
      'Separate levels for English and Turkish',
      'Picture targets with hidden words',
      'A daily gift and a daily bonus puzzle',
      'Six costumes and five backgrounds to collect',
      'No timer on the levels',
    ],
    gallery: ['home', 'play', 'map', 'costumes'].map((name) => `/images/projects/letter-bandit/${name}.jpg`),
    privacyPolicyUrl: '/letter-bandit/privacy-policy',
    developmentStatus: 'Letter Bandit is currently being prepared for Google Play and has been submitted for a closed test.',
  },
  {
    slug: 'virexa',
    image: '/images/projects/virexa-cover.png',
    imagePosition: 'center',
    name: 'Virexa',
    category: 'AI-Powered News Platform',
    description:
      'A modern news platform with AI summaries, real-time information and a clean, minimal interface.',
    tags: ['Next.js', 'Supabase', 'AI'],
    url: 'https://news.selinyilmaz.dev',
    github: null,
    overview:
      'Virexa is a technology-focused news platform that brings programming, AI, cloud and open-source coverage together into a single, fast-loading feed — built to feel like a proper newsroom curated by a tireless AI assistant, rather than a generic link aggregator.',
    problem:
      "Developers and tech enthusiasts often have to check a dozen different sites, changelogs and release notes just to stay current. Virexa's goal was to bring all of that into one place, summarized and organized so the important parts are actually readable in a few minutes instead of an hour of tab-switching.",
    role: 'I developed Virexa during my software internship at Unico Studio, taking it from an initial idea to a live, fully functional platform — the content architecture, the AI summarization pipeline and the interface itself.',
    howItWorks: [
      'Articles and releases are pulled together and organized into sections like AI, Programming, Cloud, Security and Developer Hub.',
      'AI is used to generate concise summaries so readers can get the gist of a story before deciding to read further.',
      'Supabase handles data storage behind a Next.js frontend, keeping the site fast and easy to extend.',
    ],
    keyFeatures: [
      'AI-generated article summaries',
      'Organized topic sections (AI, Programming, Cloud, Security, Games)',
      'Most-read and latest developer-release tracking',
      'Clean, minimal, fast-loading interface',
    ],
    visualDesignNote:
      "Virexa's cover leans into the product's own indigo-and-violet \"V\" brand mark: a cheerful AI assistant character sits at its desk surrounded by floating news cards, a globe and code snippets, reading through the day's stories so the reader doesn't have to. The glowing, newsroom-at-night palette ties the illustration back to the site's own dark, tech-forward identity.",
  },
  {
    slug: 'aventra',
    image: '/images/projects/aventra-cover.png',
    imagePosition: 'center',
    name: 'Aventra',
    category: 'AI Travel Companion',
    description:
      'An AI trip planner that builds a day-by-day itinerary, packing list and budget from a single sentence, then turns the trip into a travel journal. Live on iOS and Android.',
    tags: ['AI-Powered', 'Travel Tech', 'Maps & Location'],
    url: 'https://useaventra.com',
    storeLinks: [
      { label: 'App Store', href: 'https://apps.apple.com/app/aventra-ai-trip-planner/id6811689086' },
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.aventraapp.aventra&hl=tr' },
    ],
    github: null,
    overview:
      'Aventra is an AI travel companion app built around TripBot, an assistant that turns a one-line request like "3 days in Rome" into a full day-by-day plan in about 30 seconds — then stays with the traveler through the trip and turns it into a keepsake afterwards.',
    problem:
      "Planning a trip usually means switching between maps, guidebooks, translation apps and a notes app just to keep track of everything. Aventra's goal was to bring AI-assisted planning, on-trip guidance and personal travel journaling into one companion, from the first idea to the memories afterward.",
    role: 'I co-developed Aventra together with Deniz Kılınç, from the product concept and AI integration through to the full app experience and its launch on the App Store and Google Play.',
    howItWorks: [
      'TripBot builds a day-by-day itinerary — real places, sensible timings and an estimated budget — from a single short request.',
      'Once the trip starts, the home screen becomes a live day view: today\'s stops, what\'s next, nearby places and spending so far.',
      'Afterward, a few photos and notes turn the trip into a written travel journal, and every visited country is added to a personal collection.',
    ],
    keyFeatures: [
      'TripBot: AI itinerary builder from a single sentence',
      'Smart, destination-aware packing lists',
      'Budget estimates and weather for the trip dates',
      'Travel journal written from photos and notes',
      'Offline access to a downloaded trip',
      'Country collection and streaks',
    ],
    visualDesignNote:
      "Aventra's cover illustrates the app's own premise — a friendly AI companion along for the trip — as a small astronaut-helmet robot mascot waving amid landmarks like the Eiffel Tower, Big Ben, the Statue of Liberty and a pyramid, with a plane and hot air balloons overhead and the bold \"Aventra\" wordmark and tagline front and center. Same premium 3D-illustrated poster style used across the other projects, in a warm cream, sage-green and gold vintage-travel-poster palette that fits the product's own branding.",
  },
  {
    slug: 'market-price-comparison',
    image: '/images/projects/market-price-comparison-cover.png',
    imagePosition: 'center',
    name: 'Market Price Comparison',
    category: 'Graduation Project — Full-Stack Web & Mobile',
    description:
      'My Computer Engineering graduation project: a web and mobile system for comparing supermarket prices, built with React, React Native, FastAPI and PostgreSQL.',
    tags: ['React', 'React Native', 'Expo', 'FastAPI', 'PostgreSQL', 'Docker'],
    url: null,
    github: null,
    overview:
      'Market Price Comparison is my Bachelor\u2019s graduation project in Computer Engineering: a full-stack system, on both web and mobile, that lets shoppers build a cart of everyday grocery items and see how the total compares across different supermarkets, so they can shop at whichever one is actually cheapest.',
    problem:
      'Grocery prices vary a lot between supermarkets, but comparing them item by item, by hand, is tedious and easy to get wrong. The goal was a complete, independently-built system — covering product and price management, the comparison logic itself and a working mobile app — that solves this end to end rather than as a single script.',
    role: 'I designed and developed this system independently as my graduation project, covering the full lifecycle from requirements and system design to implementation, testing and deployment.',
    howItWorks: [
      'Users browse or search products and add the ones they want to compare to a cart, on either the web app or the React Native mobile app.',
      'The FastAPI + PostgreSQL backend manages products, supermarkets and prices, and looks up the best total for each tracked market.',
      'A reporting dashboard visualizes price trends, and the whole stack runs in Docker for a reproducible setup.',
    ],
    keyFeatures: [
      'Cart-based multi-product comparison across supermarkets',
      'Companion mobile app built with React Native (Expo)',
      'Favorite product tracking',
      'Data visualization and reporting dashboards',
      'Product, supermarket and price management',
      'Containerized with Docker for a reproducible setup',
    ],
    visualDesignNote:
      "The cover illustration reframes the app's core idea — comparing baskets across markets — as a small scene: a cheerful robot pushing a grocery cart past a row of market stalls, with the best price highlighted in green. The fresh green-and-blue palette and friendly storefronts keep the tone approachable rather than spreadsheet-like, matching the game covers' premium illustrated style.",
  },
  {
    slug: 'playable-ad-generator',
    image: '/images/projects/playable-ad-generator-cover.png',
    imagePosition: 'center',
    name: 'Playable Ad Generator',
    category: 'Game Development Tool',
    description: 'Automation tool for generating playable ads in casual puzzle games.',
    tags: ['Unity', 'C#', 'Game Dev'],
    url: 'https://playable.selinyilmaz.dev',
    github: null,
    overview:
      'Playable Ad Generator turns a short text description of a game idea into a working, testable playable ad — going from a plain-language prompt to a playable build without a developer hand-assembling it in a game engine every single time.',
    problem:
      'Producing playable ads for casual games usually means a developer builds each variation by hand, which quickly becomes a bottleneck when many concepts need to be tested fast. The goal was to let someone describe the gameplay in plain language and get back a working playable to try, iterate on and score.',
    role: 'Developed in a work/internship context, where I contributed to the automation tooling that turns prompts into playable builds.',
    howItWorks: [
      'A short prompt describing the desired gameplay is submitted through the interface.',
      'An AI model selects matching game assets (characters, enemies, objects, effects, backgrounds) and assembles them into a playable build.',
      'The generated playable ad can be previewed live, scored for quality, and refined further before export.',
    ],
    keyFeatures: [
      'Prompt-to-playable generation',
      'AI-assisted asset matching from a shared library',
      'Live in-browser preview (portrait & landscape)',
      'AI quality scoring for generated builds',
    ],
    visualDesignNote:
      "The cover plays on the tool's own idea — a prompt turning into a playable — as a small robot wizard conjuring a finished mini-game out of a floating text prompt with a wave of its wand. The dark charcoal background with warm gold and amber glow nods to the product's own premium dark-and-gold interface.",
  },
  {
    slug: 'unity-auto-playbot',
    image: '/images/projects/unity-auto-playbot-cover.png',
    imagePosition: 'center',
    name: 'Unity Auto-Playbot',
    category: 'QA Automation Tool',
    description:
      'An automated bot built in Unity that plays through generated playable-ad builds to catch issues early, developed during my internship at Unico.',
    tags: ['Unity', 'C#', 'Automation'],
    url: null,
    github: null,
    overview:
      'Unity Auto-Playbot is an automated playtesting tool that runs simulated players — each with a different behavior profile — through a game\u2019s levels to measure difficulty, success rate and possible issues long before a human ever picks up the build.',
    problem:
      'Manually playtesting every level and variation of a game is slow, repetitive and inconsistent from one tester to the next. The goal was an automated tester that can run many playthroughs quickly and reliably flag levels that are too easy, too hard, or behaving unexpectedly.',
    role: 'Developed during my hardware-team internship at Unico, where I built the automation and reporting side of the tool.',
    howItWorks: [
      'Simulated player profiles (careful, normal, impulsive) attempt each level a configurable number of times.',
      'The engine records steps, wrong moves, difficulty and success rate for every run.',
      'Results are aggregated into a dashboard comparing profiles and levels, making it easy to spot outliers.',
    ],
    keyFeatures: [
      'Multiple AI player behavior profiles',
      'Per-level difficulty scoring',
      'Success-rate and performance dashboards',
      'Visual profile-vs-level comparison',
    ],
    visualDesignNote:
      'The cover shows the tool\u2019s own job in one scene: a small headset-wearing robot playing a level on a floating screen while a radar sweep and a crossed-out bug mark the automated QA pass happening in the background. The dark purple and electric-cyan palette mirrors the look of the actual results dashboard.',
  },
];

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
