// `tagline` is the one-line pitch used in project lists; `plate` is the colour
// a project's screenshot is mounted on, taken from that product's own brand;
// `focus` is the side to keep when the screenshot is cropped.
// Screenshots for lists live in public/projects/shots as <slug>-720.webp and
// <slug>-1440.webp.
export const projects = {
  phishcore: {
    title: "PhishCore",
    tagline:
      "Phishing simulations that show security teams how staff really respond, without ever storing a password.",
    plate: "oklch(0.46 0.21 262)",
    focus: "left",
    year: "2026",
    description:
      "Human risk management platform built on controlled phishing simulations — realistic enough to produce honest behavioral signal, engineered so nothing an employee types into a simulated login page ever leaves their browser.",
    longDescription:
      "PhishCore helps security teams measure how their people respond to phishing under realistic inbox pressure, then coach them without harvesting anything sensitive. An admin proves ownership of a target domain via a DNS TXT record, imports an employee directory, launches controlled campaigns, and watches delivery, open, click, and submission telemetry come back in real time. It is a TypeScript monorepo: a NestJS API with BullMQ workers over PostgreSQL and Redis, a React operations console, and an Astro marketing site, with authentication delegated entirely to WorkOS so the platform never handles a password.",
    tags: ["TypeScript", "NestJS", "PostgreSQL", "Redis", "React", "Docker"],
    liveUrl: "https://phishcore.com",
    imageUrl: "/projects/phishcore.png",
    videoUrl: "",
    features: [
      "High-fidelity, controlled phishing simulations",
      "Cryptographic DNS domain-ownership verification before any launch",
      "Delivery, open, click, and submission telemetry",
      "Zero credential capture: nothing typed into a simulated login page leaves the browser",
      "WorkOS-delegated authentication and SSO; no passwords handled",
      "Employee directory with validated CSV import",
    ],
    challenges:
      "The central tension is realism without recklessness. A simulation has to be convincing enough to produce honest behavioral signal, while guaranteeing that no credential is ever collected. Nothing typed into a simulated login page leaves the browser, so only interaction events are sent and stored. Every campaign is gated behind cryptographic proof of domain ownership and strict tenant boundaries, so the platform cannot be aimed at a domain its operator does not control, and sensitive themes are locked out by policy defaults rather than left to an operator's judgment.",
    seoKeywords: [
      "phishing simulation platform",
      "human risk management software",
      "security awareness training platform",
      "NestJS developer Nigeria",
      "TypeScript backend engineer",
      "security platform developer",
    ],
    category: "Security Platform",
  },
  present: {
    title: "Present",
    tagline:
      "One link for a group gift. Friends chip in, and the person celebrating withdraws to their bank. Preparing to launch.",
    plate: "oklch(0.88 0.17 98)",
    focus: "center",
    year: "2026",
    description:
      "Group gifting for Nigeria, preparing to launch: friends chip in towards a wishlist from one link, and the person celebrating withdraws to their bank. The hard part is the money: every payment has to be counted exactly once.",
    longDescription:
      "Present gives someone one link for a cash gift or a full wishlist, so nobody has to post an account number in the group chat. Friends pick an item or chip in, and can add a letter that stays sealed until the day. A friend can also start one on someone's behalf, as a surprise if they like. It is an Astro app with React islands on Cloudflare Workers, using D1 with Drizzle for data and R2 for media. The site is up, and the payment side is waiting on final provider confirmations before launch.",
    tags: [
      "TypeScript",
      "Cloudflare Workers",
      "Astro",
      "React",
      "D1",
      "Drizzle",
    ],
    liveUrl: "https://getpresent.shop",
    imageUrl: "/projects/present.png",
    videoUrl: "",
    features: [
      "One shareable link for a cash gift or a wishlist",
      "Wishlist items imported from online stores",
      "Contributions by card or bank transfer, with no account needed to give",
      "Sealed letters with text, photos, and voice notes",
      "Presents started by a friend, including surprises",
      "Withdrawals to a Nigerian bank account",
    ],
    challenges:
      "Payment providers retry webhooks, deliver them late, and sometimes miss them. Present confirms each payment with the provider before crediting it, counts repeated webhooks once, and still settles a bank transfer that arrives after its checkout expired. Payments and withdrawals run as explicit state machines, and a daily check compares recorded balances with the provider's and flags any mismatch. Gifts are designed to go straight to an account held for the recipient, so Present never holds their money.",
    seoKeywords: [
      "group gifting platform Nigeria",
      "wishlist app Nigeria",
      "payment integration developer Nigeria",
      "fintech backend engineer",
      "Cloudflare Workers developer",
    ],
    category: "Gifting & Payments",
  },
  mirror: {
    title: "Mirror",
    tagline:
      "Bible verses on church screens, live. Built in Rust, and used in a service at Dominion Impact Church, Lagos.",
    plate: "oklch(0.8 0.09 278)",
    focus: "center",
    year: "2026",
    description:
      "Open-source desktop app that puts Bible verses on screen in church, used in a live service by Dominion Impact Church, Lagos. It has to keep up with a preacher in real time, and never lose the screen mid-service.",
    longDescription:
      'Mirror is built for the volunteer in the media booth. They type a reference like "jn 3 16", move through verses with the arrow keys, and each verse goes out as an NDI source for OBS, vMix, or ProPresenter, or straight to a projector. It is written in Rust with a Slint interface, reads Bibles from SQLite, and works offline with the KJV, ASV, and WEB included. Installers are released for Windows, macOS, and Linux.',
    tags: ["Rust", "Slint", "SQLite", "NDI", "GitHub Actions"],
    liveUrl: "https://usemirror.pages.dev",
    githubUrl: "https://github.com/divineamunega/mirror",
    imageUrl: "/projects/mirror.png",
    videoUrl: "",
    features: [
      "Keyboard-first verse search and navigation",
      "1080p NDI output with crossfades",
      "Full-screen projector output without OBS",
      "Works offline with three Bible versions included",
      "Restores the live verse after a crash or restart",
      "Installers for Windows, macOS, and Linux",
    ],
    challenges:
      "Projection bugs happen mid-service and are hard to reproduce: a slow lookup overwrites a newer verse, or an output stops and nobody notices. Mirror keeps every stateful decision in an explicit state machine with no clock or IO inside, so simulated services can be tested with crashes and out-of-order replies. A single renderer draws both the preview and the output, so what the operator sees is the frame the church sees.",
    seoKeywords: [
      "church presentation software",
      "Bible verse projection software",
      "NDI Bible verses OBS",
      "Rust desktop app developer",
      "open source church software",
    ],
    category: "Desktop Software",
  },
  clashgrid: {
    title: "ClashGrid",
    tagline:
      "One site for a gaming venue: sessions, tournaments, leaderboards, and the staff side behind them.",
    plate: "oklch(0.56 0.22 18)",
    focus: "left",
    year: "2026",
    description:
      "One public site for a gaming venue — product and tournament requests, leaderboards, and a protected admin workspace. The hard part was letting gamers signal interest without a request ever reading as a confirmed purchase or tournament spot.",
    collaborator: "@BrahimView",
    collaboratorUrl: "",
    longDescription:
      "ClashGrid gives a gaming venue one public site for products, tournament entries, leaderboards, and local competition. Gamers can submit a product or session request and continue with venue staff on WhatsApp for confirmation. A protected admin workspace lets staff manage requests, products, tournaments, players, rankings, and public results without a developer.",
    tags: ["Astro", "Supabase", "React"],
    liveUrl: "https://clashgrid-kappa.vercel.app/",
    imageUrl: "/projects/clashgrid.png",
    videoUrl: "",
    features: [
      "Product and session request flows",
      "Tournament entries and competitive leaderboards",
      "WhatsApp handoff for staff confirmation",
      "Protected admin workspace",
      "Product, tournament, player, and ranking management",
    ],
    challenges:
      "ClashGrid needs to make it easy for gamers to show interest without presenting a request as a completed purchase, booking, or tournament spot. The public flows create a traceable request, while staff retain control over availability, pricing, confirmation, and fulfilment. The admin side also needs to keep venue content current without exposing customer data or administrative controls to the public site.",
    seoKeywords: [
      "gaming venue website Nigeria",
      "tournament management website",
      "gaming store request platform",
      "Astro Supabase application",
      "gaming leaderboard website",
    ],
    category: "Gaming platform",
  },
  everbright: {
    title: "Everbright",
    tagline:
      "A cleaning company's whole service range, easy to scan and quick to book.",
    plate: "oklch(0.77 0.12 238)",
    focus: "left",
    year: "2026",
    description:
      "Marketing site for a Nigerian cleaning and facility-care company, spanning residential, commercial, fumigation, and post-construction work. The challenge was making a wide service range scannable without hiding the detail people need before requesting a quote.",
    collaborator: "@BrahimView",
    collaboratorUrl: "",
    longDescription:
      "Everbright helps households, offices, property managers, and event venues find cleaning and facility-care services. The site covers residential and commercial cleaning, sanitization, fumigation, move-in and move-out work, and post-construction care. We built clear service pages, direct quote and WhatsApp paths, responsive navigation, dark mode, and accessible interactions for people booking from any device.",
    tags: ["React", "Vite", "Tailwind CSS"],
    liveUrl: "",
    imageUrl: "/projects/everbright.png",
    videoUrl: "",
    features: [
      "Service pages for home, office, and facility care",
      "Quote and WhatsApp contact paths",
      "Responsive navigation and mobile layout",
      "Light and dark themes",
      "Keyboard-friendly controls and visible focus states",
    ],
    challenges:
      "Everbright offers several kinds of work, from home cleaning to fumigation and post-construction care. We needed to make those services easy to scan without hiding the detail people need before requesting a quote. The result gives each service a clear path while keeping contact options close at hand across desktop and mobile.",
    seoKeywords: [
      "cleaning company website Nigeria",
      "facility management website",
      "commercial cleaning website",
      "fumigation service website",
      "React business website",
    ],
    category: "Business website",
  },
  awaledger: {
    title: "Awaledger",
    tagline:
      "Bookkeeping that reads your receipts, drafts the entries, and posts nothing until you confirm.",
    plate: "oklch(0.67 0.2 33)",
    focus: "center",
    year: "2026",
    description:
      "Bookkeeping for small businesses: AI turns messy receipt and invoice uploads into reviewable ledger entries, and nothing posts until the owner confirms the numbers.",
    longDescription:
      "Awaledger helps small businesses keep their financial records in one place. AI reads receipt and invoice uploads into reviewable transactions, while CSV imports bring in existing records. The ledger tracks income and expenses, and reports, insights, and guided tools help business owners understand their day-to-day numbers.",
    tags: ["Next.js", "PostgreSQL", "AI"],
    liveUrl: "https://awaledger.com",
    imageUrl: "/projects/awaledger.png",
    videoUrl: "",
    features: [
      "Receipt and invoice review",
      "Income and expense ledger",
      "CSV imports",
      "Reports and guidance",
    ],
    challenges:
      "Turning receipts, invoices, handwritten records, and CSV files into reliable ledger entries means handling incomplete or messy source data without guessing. The upload flow creates a proposed transaction, lets users correct the amount, date, category, and line items, checks that reviewed totals add up, and saves nothing to the ledger until the user confirms it. The same path also needs to stay clear on a phone and keep each business's records separate.",
    seoKeywords: [
      "bookkeeping software for small businesses",
      "business ledger software Nigeria",
      "receipt tracking app",
      "AI bookkeeping software",
      "small business finance software Africa",
    ],
    category: "Business finance software",
  },
  praisejah: {
    title: "PraiseJah HealthCare",
    tagline:
      "Medical records for a busy clinic: a live patient queue, seven roles, and notes nobody can silently overwrite.",
    plate: "oklch(0.77 0.1 178)",
    focus: "left",
    year: "2026",
    description:
      "An electronic medical records system: SOAP notes, a real-time patient queue, vitals, lab orders, and prescriptions across seven clinical roles. The hard part was concurrent editing — notes are versioned, so a stale session can't silently overwrite another clinician's work.",
    longDescription:
      "PraiseJah is an EMR built for a clinic's daily flow. Secretaries and nurses check patients in and record vitals, the doctor's queue updates live over WebSockets, and lab results notify the requesting doctor the moment they are ready. Doctors document encounters as SOAP notes with auto-save, order labs, and write prescriptions. Access is split across seven roles, from super admin to pharmacist, and an audit log records clinical and administrative actions. It runs as a NestJS API with Prisma over PostgreSQL, Redis and BullMQ for background email jobs, and a React 19 front end, deployed with Docker Compose behind Nginx.",
    tags: ["NestJS", "PostgreSQL", "React", "Prisma", "Redis", "BullMQ"],
    liveUrl: "https://praisejah.health",
    githubUrl: "https://github.com/divineamunega/PraiseJah-HealthCare",
    imageUrl: "/projects/praisejah.png",
    videoUrl: "",
    features: [
      "Real-time patient queue over WebSockets",
      "SOAP encounter notes with auto-save and version-conflict detection",
      "Vitals, lab orders, and prescriptions",
      "Role-based access for seven clinical and admin roles",
      "Audit log of clinical and administrative actions",
      "Docker Compose deployment behind Nginx",
    ],
    challenges:
      "Several people touch the same patient at once: a nurse records vitals while the doctor writes notes and the lab posts results. Clinical notes carry a version number, and an update made against an old version is rejected with a conflict instead of overwriting newer work. Queue and visit changes are pushed to every connected client over WebSockets, so each role sees the same state without refreshing.",
    seoKeywords: [
      "electronic medical records system",
      "EMR software developer",
      "healthcare software Nigeria",
      "NestJS developer Nigeria",
      "real-time clinical queue",
    ],
    category: "Healthcare Software",
  },
  "jersey-co": {
    title: "Jersey.Co",
    tagline:
      "A football-shirt store with a fully interactive cart on a mostly static site.",
    plate: "oklch(0.62 0.15 150)",
    focus: "center",
    year: "2025",
    description:
      "Sports-jersey e-commerce store with browsing, cart, and checkout, built on Astro for fast static pages. The interesting part was running a fully interactive cart inside a mostly static site with careful client-side hydration.",
    longDescription:
      "A full-featured e-commerce site built with Astro and Tailwind CSS. Features include product browsing, shopping cart functionality, and a streamlined checkout process. The site focuses on performance with static generation while maintaining interactive cart features.",
    tags: ["Astro", "Tailwind", "E-commerce"],
    liveUrl: "https://jerseyco.vercel.app/",
    githubUrl: "https://github.com/divineamunega/jersey_co",
    imageUrl: "/projects/project_1.png",
    videoUrl: "",
    features: [
      "Product catalog with filtering",
      "Shopping cart management",
      "Responsive design",
      "Fast page loads with Astro",
    ],
    challenges:
      "Building an interactive cart system in a primarily static site required careful state management and client-side hydration strategies.",
    seoKeywords: [
      "e-commerce developer Nigeria",
      "online store developer",
      "shopping cart developer",
      "Astro developer Nigeria",
      "e-commerce website Nigeria",
      "online marketplace developer",
      "fullstack e-commerce developer",
    ],
    category: "E-commerce Development",
  },
  "plant-palace": {
    title: "Plant Palace",
    tagline:
      "A plant marketplace with accounts and listings, written without a framework.",
    plate: "oklch(0.5 0.12 140)",
    focus: "left",
    year: "2024",
    description:
      "A plant-trading marketplace with user accounts and listing management, built in vanilla HTML, CSS, and JavaScript — the hard part was a robust authentication flow with no framework to lean on.",
    longDescription:
      "A marketplace platform built with HTML, CSS, and JavaScript where users can buy and sell plants. Features user authentication and a clean interface for browsing plant listings.",
    tags: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://aptechota-plantpalace-cyberminds.vercel.app/",
    githubUrl: "https://github.com/MhideTech/Techwiz-Project-PlantPalace",
    imageUrl: "/projects/project_2.png",
    videoUrl: "",
    features: [
      "User authentication system",
      "Plant listing management",
      "Search and filter functionality",
      "Responsive layout",
    ],
    challenges:
      "Implementing a robust authentication flow with vanilla JavaScript while maintaining security best practices.",
    seoKeywords: [
      "marketplace developer Nigeria",
      "authentication developer",
      "JavaScript developer Nigeria",
      "web application developer",
      "listing platform developer",
      "marketplace website Nigeria",
      "frontend developer Nigeria",
    ],
    category: "Marketplace Development",
  },
  "duo-video-share": {
    title: "Duo Video Share",
    tagline: "Video calls straight from one browser to another over WebRTC.",
    plate: "oklch(0.7 0.18 25)",
    focus: "center",
    year: "2024",
    description:
      "Peer-to-peer video sharing over WebRTC, streaming directly between browsers with no server in the middle. Most of the work went into taming peer connections across different browsers and unreliable networks.",
    longDescription:
      "A peer-to-peer video sharing application built with React and WebRTC. Allows users to share video streams directly without server intermediation.",
    tags: ["React", "WebRTC", "P2P"],
    liveUrl: "https://duo-share-v2.vercel.app/",
    githubUrl: "",
    imageUrl: "/projects/project_3.png",
    videoUrl: "",
    features: [
      "Real-time video streaming",
      "P2P connection via WebRTC",
      "Room-based sharing",
      "Low latency communication",
    ],
    challenges:
      "Managing WebRTC peer connections and handling network issues across different browsers and network configurations.",
    seoKeywords: [
      "WebRTC developer Nigeria",
      "video streaming developer",
      "real-time application developer",
      "React developer Nigeria",
      "P2P developer",
      "video chat developer",
      "streaming platform developer Nigeria",
    ],
    category: "Real-time Communication",
  },
  "get-linked": {
    title: "Get Linked",
    tagline:
      "A hackathon entry built around smooth animation in plain JavaScript and CSS.",
    plate: "oklch(0.6 0.25 325)",
    focus: "left",
    year: "2023",
    description:
      "My Get Linked hackathon entry, built in vanilla JS and CSS around interactive, animated UI. The constraint was keeping complex animations at a smooth 60fps without a library.",
    longDescription:
      "My submission for the Get Linked Hackathon, built entirely with vanilla JavaScript and CSS. Features smooth animations and interactive elements.",
    tags: ["Vanilla JS", "CSS", "Animation"],
    liveUrl: "https://get-linked.netlify.app/",
    githubUrl: "https://github.com/divineamunega/getlinked-tech-hackathon",
    imageUrl: "/projects/project_4.png",
    videoUrl: "",
    features: [
      "Smooth scroll animations",
      "Interactive UI elements",
      "Performance optimized",
      "Mobile responsive",
    ],
    challenges:
      "Creating complex animations with vanilla JavaScript while maintaining smooth 60fps performance.",
    seoKeywords: [
      "animation developer Nigeria",
      "vanilla JavaScript developer",
      "UI/UX developer Nigeria",
      "interactive website developer",
      "performance optimization developer",
      "frontend animation specialist",
      "CSS animation developer",
    ],
    category: "Interactive Web Development",
  },
  "news-portal": {
    title: "News Portal",
    tagline: "A campus news site with its own CMS, accounts, and live updates.",
    plate: "oklch(0.84 0.11 200)",
    focus: "left",
    year: "2024",
    description:
      "A full-stack news portal (React, Node, MongoDB) with a CMS, authentication, and live updates. The engineering problem was a schema that scales alongside real-time updates that don't overload the server.",
    longDescription:
      "A comprehensive news portal built with React, Node.js, and MongoDB. Features include content management, user authentication, and real-time news updates.",
    tags: ["React", "Node.js", "MongoDB"],
    liveUrl: "https://acu-news-portal.vercel.app/",
    githubUrl: "",
    imageUrl: "/projects/project_5.png",
    videoUrl: "",
    features: [
      "Content management system",
      "User authentication",
      "Real-time updates",
      "Category management",
    ],
    challenges:
      "Designing a scalable database schema and implementing efficient real-time update mechanisms without overloading the server.",
    seoKeywords: [
      "fullstack developer Nigeria",
      "Node.js developer Nigeria",
      "MongoDB developer",
      "CMS developer Nigeria",
      "content management developer",
      "real-time application developer",
      "MERN stack developer Nigeria",
      "backend developer Nigeria",
    ],
    category: "Fullstack Web Application",
  },
  formfillr: {
    title: "FormFillr",
    tagline:
      "A Chrome extension that fills in web forms from a profile kept on your device.",
    plate: "oklch(0.52 0.23 295)",
    focus: "left",
    year: "2025",
    description:
      "A Chrome extension that reads a web form and uses AI to fill it from your saved profile. The tricky parts were detecting fields reliably across wildly different DOMs and keeping all profile data local and private.",
    longDescription:
      "An intelligent Chrome extension that scans web forms, identifies input fields, and uses AI to generate context-aware suggestions based on saved profile data. Optimized for Google Forms with plans to expand to other platforms.",
    tags: ["TypeScript", "Chrome Extension", "AI", "OpenRouter"],
    liveUrl: "",
    githubUrl: "https://github.com/divineamunega/formfillr",
    imageUrl: "/projects/project_6.png",
    videoUrl:
      "https://player.cloudinary.com/embed/?cloud_name=dop6fpt9e&public_id=output_h4c9qk",
    features: [
      "AI-powered field mapping",
      "One-click autofill",
      "Profile storage",
      "Google Forms optimization",
    ],
    challenges:
      "Building reliable form field detection across different DOM structures and implementing accurate AI field mapping while ensuring user data privacy and local storage security.",
    seoKeywords: [
      "Chrome extension developer Nigeria",
      "AI automation developer",
      "form automation developer",
      "TypeScript developer Nigeria",
      "browser extension developer",
      "productivity tool developer",
      "AI integration developer Nigeria",
    ],
    category: "Browser Extension & AI",
  },
};

// This order is intentional: it keeps the most current, production-facing work
// at the front of the portfolio instead of relying on the year alone.
export const projectOrder = [
  "phishcore",
  "present",
  "awaledger",
  "mirror",
  "praisejah",
  "clashgrid",
  "everbright",
  "formfillr",
  "jersey-co",
  "news-portal",
  "duo-video-share",
  "plant-palace",
  "get-linked",
] as const satisfies readonly (keyof typeof projects)[];

export const orderedProjects = projectOrder.map((slug) => ({
  slug,
  ...projects[slug],
}));

export type Project = (typeof orderedProjects)[number];

// The projects that get a full plate on the homepage; the rest are indexed.
const LEAD_COUNT = 5;
export const leadProjects = orderedProjects.slice(0, LEAD_COUNT);
export const indexedProjects = orderedProjects.slice(LEAD_COUNT);
