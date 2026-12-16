"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  BookOpenText,
  CodeXml,
  ExternalLink,
  FlaskConical,
  FolderKanban,
  House,
  Mail,
  MapPin,
  Phone,
  Route,
  UserRound,
  X,
} from "lucide-react";

type Tone = "building" | "delivered" | "paused";

type Project = {
  name: string;
  type: string;
  status: string;
  statusDetail?: string;
  tone: Tone;
  startDate?: string;
  summary: string;
  cardProblem: string;
  stack: string[];
  audience: string;
  problem: string;
  why: string;
  approach: string;
  built: string;
  technicalDecisions: string[];
  challenges: string;
  lessons: string;
  achievements: string[];
  technologies: { area: string; tools: string }[];
  website?: string;
  websiteLabel?: string;
  appPlaceholder?: string;
  relatedNotes?: string[];
  bottlenecksLink?: boolean;
};

type Experiment = {
  name: string;
  description: string;
  technologies: string[];
  highlights?: string[];
  href?: string;
  linkLabel?: string;
  githubHref?: string;
};

type ArticlePart = {
  heading: string;
  paragraphs: string[];
};

type BottleneckArticle = {
  id: string;
  title: string;
  project: string;
  summary: string;
  parts: ArticlePart[];
};

const principles = [
  ["01", "Curiosity", "Explore how things work. Question the defaults."],
  ["02", "Experimentation", "Turn ideas into working prototypes before waiting for perfect conditions."],
  ["03", "Ownership", "Stay responsible from the first problem to the final deployment."],
  ["04", "Evolution", "Carry every lesson from one build into the next."],
];

const journey = [
  ["The beginning", "11th & 12th", "HTML, CSS, JavaScript and PHP became the first tools for turning an idea into something visible."],
  ["Year 1", "Exploration", "Python and a growing set of development environments opened the door to practical software experimentation."],
  ["Year 1", "Math Mastery", "A first freelance client project became a real world lesson in PHP, MySQL, deployment and debugging."],
  ["Year 2", "Product experiments", "PerPage brought Node.js, Express and MongoDB together with harder questions around ethics and product viability."],
  ["Year 3", "Edumaths", "An education platform with around two dozen APIs showed me the difference between a working app and a scalable one."],
  ["Year 4", "LawBriefly", "I am building a legal learning app with exam preparation, resources and careful attention to mobile data."],
];

const products: Project[] = [
  {
    name: "LawBriefly",
    type: "Legal education",
    status: "Early stage",
    tone: "building",
    startDate: "June 2026",
    summary: "A mobile app for Indian law students, built around exam preparation, legal resources and notifications worth keeping switched on.",
    cardProblem: "Law students need exam preparation and study material they can reach quickly from a phone.",
    stack: ["React Native", "Expo", "Supabase", "SQLite"],
    audience: "Indian law students and aspiring legal professionals.",
    problem: "Preparing for law exams means gathering material from everywhere. Students need exam preparation and legal resources that are easy to reach from a phone, and that respect their mobile data while they are at it.",
    why: "After a few products I built mostly because I could, I wanted one aimed at a specific audience with a specific need. LawBriefly is also the one that has held up under deeper market and business validation, which is not a sentence I could have said about the earlier ones.",
    approach: "I am treating the data experience as part of the product. Someone revising the night before an exam should not be staring at a spinner, so I am designing the app to keep study data on the device and stay in step with the backend.",
    built: "The early stage mobile app is focused on exam preparation and legal resources, with authentication and notifications in its technology stack. The website is live at lawbriefly.in, the WhatsApp community has passed 500 members, and the live app link is on its way.",
    technicalDecisions: [
      "SQLite holds local data on the device, while Supabase with PostgreSQL is the backend. Keeping the two in agreement is where most of the thinking goes.",
      "Supabase Auth handles sign in, which means one less thing for me to run and look after.",
      "Zustand manages app state, TanStack Query manages data fetching, and MMKV covers fast local storage.",
      "Firebase Cloud Messaging sends notifications. Expo Router handles navigation, EAS Build ships the builds and NativeWind does the styling.",
      "Google AdMob is the monetisation option I am exploring.",
    ],
    challenges: "Keeping data on the phone and data on the server telling the same story is the hard part. It is easy to describe and surprisingly fiddly to make invisible.",
    lessons: "A study app has to feel dependable when someone is revising for an exam. The data experience is part of the product, not plumbing to hide under the floorboards.",
    achievements: ["A WhatsApp community of 500+ members", "A waitlist of 500+", "Website live at lawbriefly.in"],
    technologies: [
      { area: "Mobile app", tools: "React Native, Expo, TypeScript, NativeWind, Expo Router" },
      { area: "Backend and authentication", tools: "Supabase, PostgreSQL, Supabase Auth" },
      { area: "Local data and state", tools: "SQLite, Zustand, TanStack Query, MMKV" },
      { area: "Notifications and builds", tools: "Firebase Cloud Messaging, EAS Build" },
      { area: "Monetisation", tools: "Google AdMob" },
    ],
    website: "https://lawbriefly.in",
    websiteLabel: "Visit lawbriefly.in",
    appPlaceholder: "Live app link coming soon",
    relatedNotes: ["local-data", "serverless"],
    bottlenecksLink: true,
  },
  {
    name: "PerPage",
    type: "Marketplace",
    status: "Discontinued",
    statusDetail: "Built and deployed, then discontinued",
    tone: "paused",
    summary: "A marketplace connecting students with writers for assignment related services. I built it, deployed it, and then talked myself out of running it.",
    cardProblem: "The idea: give students and writers one place to find each other.",
    stack: ["Node.js", "Express", "MongoDB", "AWS S3"],
    audience: "Students looking for assignment related services, and the writers offering them.",
    problem: "The idea was simple. Students looking for help with assignments and writers looking for work should be able to find each other in one place, with proper accounts, profiles and file handling.",
    why: "I wanted to test a marketplace idea and find out whether I could build one. What I should have asked earlier was whether I should.",
    approach: "I built the engineering side on Node.js, Express and MongoDB, and deployed it. The harder questions about ethics and business validation arrived later, which is the wrong way round, and I know it.",
    built: "Authentication, user roles for students and writers, writer profiles, and PDF storage on AWS S3.",
    technicalDecisions: [
      "Node.js and Express for the backend, with MongoDB for application data.",
      "AWS S3 for PDF storage, so files lived outside the application itself.",
      "Authentication and user roles, so students and writers had different experiences.",
    ],
    challenges: "A marketplace for assignment related services sits on an uncomfortable line around academic integrity. Clean code does not answer that question.",
    lessons: "Building and deploying something is not the same as validating it. I discontinued PerPage after thinking harder about the ethics and the business, and I would rather say that plainly than dress it up as a launch.",
    achievements: [
      "Built and deployed a working platform end to end",
      "Not a launched business, and I am not pretending otherwise",
    ],
    technologies: [
      { area: "Backend", tools: "Node.js, Express" },
      { area: "Database", tools: "MongoDB" },
      { area: "File storage", tools: "AWS S3" },
      { area: "Product features", tools: "Authentication, user roles, writer profiles" },
      { area: "Hosting", tools: "Render" },
    ],
    website: "https://perpage-app.onrender.com/",
    websiteLabel: "See the deployed site",
  },
  {
    name: "Math Mastery",
    type: "Client project",
    status: "Delivered",
    tone: "delivered",
    summary: "My first freelance client project: an online platform for running abacus examinations and issuing certificates.",
    cardProblem: "The client needed to run abacus examinations online and hand out certificates afterwards.",
    stack: ["PHP", "MySQL"],
    audience: "Students taking abacus examinations, and the client running them.",
    problem: "The client wanted to run abacus examinations online and generate certificates for the students who took them.",
    why: "It was my first freelance project, which meant a real person depending on what I built. Nothing sharpens your attention quite like someone else needing your code to work.",
    approach: "PHP and MySQL turned out to be a sensible fit. They are easy to host almost anywhere, which helps when the project has to live on ordinary hosting.",
    built: "An examination platform with authentication and a certificate generation flow, hosted and deployed for the client.",
    technicalDecisions: [
      "PHP and MySQL for the application and its data.",
      "Authentication around the examination experience.",
      "Certificate generation built into the delivered platform.",
    ],
    challenges: "Getting the project onto real hosting and making it behave there was a job of its own. Hosting, deployment and debugging are the parts no tutorial gives you a button for.",
    lessons: "Delivery does not end when it works on your laptop. It ends when it works on someone else’s server, in front of someone else’s users. My first client taught me that, and it is still how I think about shipping.",
    achievements: ["Delivered a working platform to my first freelance client", "Deployed and live at mathmasteryabacus.com"],
    technologies: [
      { area: "Application", tools: "PHP, MySQL" },
      { area: "Delivery", tools: "Authentication, hosting and deployment" },
    ],
    website: "https://mathmasteryabacus.com/",
    websiteLabel: "Visit the live website",
  },
  {
    name: "Edumaths",
    type: "Educational platform",
    status: "Paused",
    tone: "paused",
    summary: "An education SaaS I took well beyond a prototype, right up to the point where the backend started asking questions I could not answer yet.",
    cardProblem: "I wanted a backend capable enough to carry a real education platform, not just a demo.",
    stack: ["Node.js", "Express", "Redis", "k6"],
    audience: "People using an online education platform, as an early SaaS attempt.",
    problem: "I wanted to build an education platform with enough backend strength to grow into a proper SaaS product, instead of stopping at a prototype.",
    why: "It was a chance to take a bigger idea beyond a prototype and find out where the architecture would bend. It bent, which was rather the point.",
    approach: "I built out the API layer and then went looking for trouble on purpose, with Redis experiments, database connection pooling and load tests using k6 and Grafana.",
    built: "A backend of around two dozen interconnected Node.js and Express APIs.",
    technicalDecisions: [
      "Node.js and Express across the whole API surface.",
      "Redis experiments, to see whether it could take repeated queries off the database.",
      "Database connection pooling, explored as a way to stop requests fighting over connections.",
      "k6 and Grafana, so I could watch the system under concurrent load instead of guessing.",
    ],
    challenges: "Authentication, database resources and concurrent users mattered far more than the number of endpoints. I never pinned down a fully validated fix for all of it.",
    lessons: "A large API count is not the same thing as a scalable system. I would rather measure a bottleneck and understand it than add another endpoint and hope. I paused Edumaths because the limits of its architecture had become clearer to me than its future.",
    achievements: [
      "Built around two dozen interconnected APIs",
      "Ran concurrent user experiments with k6 and Grafana",
      "Explored Redis caching and database connection pooling",
    ],
    technologies: [
      { area: "Backend", tools: "Node.js, Express" },
      { area: "Caching experiments", tools: "Redis" },
      { area: "Load testing and analysis", tools: "k6, Grafana" },
    ],
    relatedNotes: ["auth", "pooling", "redis", "load"],
    bottlenecksLink: true,
  },
];

const aiExperiments: Experiment[] = [
  {
    name: "Jarvis — Personal AI Voice & Browser Automation Agent",
    description:
      "A modular Python assistant for voice-driven AI tasks and browser workflows, with offline speech recognition and a Render-hosted web UI. Built around explicit action approval and verification across its CLI, desktop and per-tab web interfaces.",
    technologies: [
      "Python 3.12",
      "asyncio",
      "Pydantic",
      "HTML/CSS/JavaScript",
      "NVIDIA NIM",
      "OpenRouter",
      "faster-whisper",
      "sounddevice VAD",
      "pyttsx3 · Windows SAPI",
      "Web Speech API",
      "Chrome DevTools Protocol",
      "agent-browser",
      "Accessibility trees",
      "Win32 hotkey",
      "tkinter",
      "pytest",
      "mypy",
      "ruff",
      "import-linter",
      "Git/GitHub",
      "Render",
    ],
    highlights: [
      "A contract-driven RuntimeOrchestrator coordinates multi-step calls with NVIDIA NIM's nvidia/nemotron-3.5-lightning-30b-a3b model and falls back to OpenRouter's openrouter/free.",
      "RuntimePolicyEngine gates actions through approval; SHA-256-verified PendingActions, an append-only JSONL ledger, duplicate-send protection and a Win32 kill switch provide safety controls.",
      "CDP-backed AgentBrowserCliAdapter handles WhatsApp Web contact disambiguation and message preparation; WhatsAppMessagePresentVerifier checks the DOM after execution. Web search and e-commerce navigation use accessibility snapshots, scrollIntoView retries and link/tab fallbacks.",
      "Offline voice combines sounddevice energy-based VAD, faster-whisper STT and SAPI TTS. CLI, tkinter desktop and Render web interfaces include per-tab sessions, live steps, task timing and action links.",
      "Ruff, mypy, import-linter and pytest validate 60+ modules with unit, contract and integration tests using deterministic fakes and live CDP/LLM checks.",
    ],
    href: "https://jarvis-ai-voice-agent.onrender.com/",
    linkLabel: "Open live project",
    githubHref: "https://github.com/adityabhise1111/ai-voice-agent",
  },
  {
    name: "AI RAG Chatbot",
    description:
      "A document-aware chatbot with streaming answers, PDF uploads, Supabase vector search and query routing between document retrieval and direct answers. Uploaded documents expire after one hour.",
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "Vercel AI SDK",
      "Supabase · PostgreSQL · pgvector",
      "NVIDIA Nemotron embeddings",
      "OpenRouter",
      "Perplexity",
    ],
    href: "https://ai-rag-chatbot-peach.vercel.app/",
    linkLabel: "Open live project",
  },
  {
    name: "Astra Studio",
    description:
      "An AI video-to-reels pipeline that combines Whisper transcription and LLM analysis to find compelling moments, then uses OpenCV and FFmpeg to create short clips. Won 3rd place at the hackathon.",
    technologies: [
      "Python",
      "OpenAI API",
      "Whisper",
      "OpenCV",
      "FFmpeg",
      "Video processing",
      "Prompt engineering",
      "Automation",
    ],
    href: "https://github.com/adityabhise1111/PS04--chakravyuh-kurukshetra2027",
    linkLabel: "View on GitHub",
  },
];

const otherExperiments: Experiment[] = [
  {
    name: "Uber Clone",
    description:
      "A full-stack ride-hailing app with separate rider and captain flows, live ride updates over Socket.IO, JWT authentication, fare estimation and Leaflet maps with Geoapify.",
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Socket.IO",
      "REST APIs",
      "Tailwind CSS",
      "Leaflet",
      "Geoapify",
      "JWT",
      "Vercel",
      "Render",
      "Git",
    ],
    href: "https://uberclone-gamma.vercel.app/",
    linkLabel: "Open live project",
  },
  {
    name: "EpiNova",
    description:
      "A public-health mobile app for community disease reporting and outbreak monitoring, connecting mobile interfaces, backend APIs and centralized data services to support trend awareness.",
    technologies: [
      "MySQL",
      "JavaScript",
      "HTML5",
      "React Native",
      "Supabase",
      "REST APIs",
    ],
    href: "https://github.com/adityabhise1111/EpiNova/",
    linkLabel: "View on GitHub",
  },
];

const sectionLinks = [
  { id: "top", label: "Home", icon: House },
  { id: "thinking", label: "About me", icon: UserRound },
  { id: "journey", label: "Journey", icon: Route },
  { id: "side-quests", label: "Products", icon: FolderKanban },
  { id: "experiments", label: "Experiments", icon: FlaskConical },
  { id: "bottlenecks", label: "Engineering notes", icon: BookOpenText },
  { id: "capabilities", label: "Skills", icon: CodeXml },
  { id: "contact", label: "Contact", icon: Mail },
];

const capabilities = [
  ["Product thinking", "Problem framing, rapid prototyping, product decisions"],
  ["Full stack development", "React, Next.js, Node.js, Express, JavaScript, TypeScript"],
  ["Mobile development", "React Native, Expo and mobile product development"],
  ["Architecture & data", "PostgreSQL, MongoDB, MySQL, SQLite, Redis, Supabase"],
  ["Performance", "Caching, API design, load testing and bottleneck analysis"],
];

const bottleneckArticles: BottleneckArticle[] = [
  {
    id: "auth",
    title: "Every request needs to know who you are",
    project: "Edumaths",
    summary: "With around two dozen APIs behind it, authentication stopped being a feature and became a toll booth.",
    parts: [
      {
        heading: "What was going wrong",
        paragraphs: [
          "Edumaths had grown to around two dozen APIs, and almost every one of them opened with the same question: who is this, and are they allowed to do that? As the backend handled concurrent requests, authentication became one of the bottlenecks I investigated.",
        ],
      },
      {
        heading: "Why it happens",
        paragraphs: [
          "Authentication is not one feature. It is a toll booth that every request has to pass through. Checking credentials and tokens is cheap when one person does it and expensive when a crowd arrives together, and depending on how it is built it can lean on the database or other shared resources along the way.",
          "With around two dozen APIs behind that booth, any inefficiency got multiplied by every endpoint that relied on it.",
        ],
      },
      {
        heading: "How I went looking",
        paragraphs: [
          "I stopped thinking of authentication as a separate feature and started treating it as part of the request path. I used k6 to send concurrent requests at the backend and Grafana to observe how the system behaved. That gave me more than a hunch, but it did not isolate one failing endpoint or prove which part of authentication was responsible.",
        ],
      },
      {
        heading: "What I tried",
        paragraphs: [
          "Authentication sits right next to database access in the request path, so I examined the two together. That led me to the Redis and connection pooling experiments, which have their own stories here.",
        ],
      },
      {
        heading: "What worked and what did not",
        paragraphs: [
          "The honest answer is that the experiments told me where to look far better than they told me what to fix. I did not land a validated production fix for authentication before I paused Edumaths, and I am not going to pretend otherwise. What I did come away with was a method that holds up: measure first, change things second.",
        ],
      },
      {
        heading: "What stayed with me",
        paragraphs: [
          "Authentication is infrastructure, not a box to tick. I now design it as something every request pays for, and I would much rather discover that in a load test than from a confused user.",
        ],
      },
    ],
  },
  {
    id: "pooling",
    title: "Database connections are not infinite",
    project: "Edumaths",
    summary: "Why connections deserve a seat in the very first architecture conversation.",
    parts: [
      {
        heading: "The problem",
        paragraphs: [
          "As Edumaths grew, so did the number of places that talked to the database, and the number of people who might trigger those conversations at the same moment. Managing database connections turned into one of the backend scalability questions I could no longer ignore.",
        ],
      },
      {
        heading: "Why it matters",
        paragraphs: [
          "A database can only handle so many connections at once. If every request opens its own, they start competing for a limited supply, and eventually the database spends more energy managing connections than answering queries.",
          "A connection pool avoids that by keeping a sensible number of connections open and handing them out as requests need them. Think of a restaurant that seats people at tables instead of letting everyone crowd into the kitchen.",
        ],
      },
      {
        heading: "How I looked into it",
        paragraphs: [
          "I looked at how the application handled its connections during concurrent work, then used load tests to see how the backend behaved when many requests arrived together. I treated connections as a suspect, not a confirmed culprit, because plenty of things can slow a backend down and connections are only one of them.",
        ],
      },
      {
        heading: "What I tried",
        paragraphs: [
          "Connection pooling was the main thing I explored, alongside the caching experiments.",
        ],
      },
      {
        heading: "What worked and what did not",
        paragraphs: [
          "Pooling is a well understood idea, and exploring it taught me a great deal about how the pieces of a backend lean on each other. What I cannot give you is a tidy before and after number, because Edumaths was paused before I had a validated production result. I would rather leave the number out than invent one.",
        ],
      },
      {
        heading: "What I learned",
        paragraphs: [
          "Connections belong in the first architecture conversation. Saying it works tells you nothing about how many requests it works for, and the database is usually where that answer shows up first.",
        ],
      },
    ],
  },
  {
    id: "redis",
    title: "Redis is not a performance plan",
    project: "Edumaths",
    summary: "Caching sounded like an easy win. It turned out to be a design decision wearing an easy win's clothes.",
    parts: [
      {
        heading: "The itch",
        paragraphs: [
          "Repeated database queries were an obvious thing to reduce. If the same data is requested again and again, asking the database every single time is wasted effort, and I wanted to take that load off it.",
        ],
      },
      {
        heading: "Where caching helps and where it bites",
        paragraphs: [
          "A cache keeps frequently requested data somewhere faster than the database. The catch is freshness. The moment data can change, you have to decide how long a cached copy deserves to be trusted, and a wrong answer to that question is the kind of bug that looks perfect in testing and turns up politely at the worst possible moment.",
        ],
      },
      {
        heading: "What I tried",
        paragraphs: [
          "I experimented with Redis as a caching layer for data the application requested repeatedly, and spent real time thinking about which data was safe to cache and which was not.",
        ],
      },
      {
        heading: "What worked and what did not",
        paragraphs: [
          "Caching is a sound idea for repeated reads, but I never recorded a proper before and after comparison, so I cannot hand you a percentage, and I will not make one up. What the experiments did give me is a much better instinct for what is worth caching.",
        ],
      },
      {
        heading: "What I learned",
        paragraphs: [
          "Adding Redis and improving performance are two different sentences. A cache needs the right data, a plan for freshness and a measurement that proves it helped. Without all three, it is just another service to keep alive.",
        ],
      },
    ],
  },
  {
    id: "load",
    title: "What happens when everyone shows up at once",
    project: "Edumaths",
    summary: "Using k6 and Grafana to find out how Edumaths behaved when a crowd arrived.",
    parts: [
      {
        heading: "The problem",
        paragraphs: [
          "A working API only proves that it works for one person at a time. An education platform has a habit of getting busy in bursts, and I had no real idea how Edumaths would behave when a lot of people used it simultaneously.",
        ],
      },
      {
        heading: "Why one user proves nothing",
        paragraphs: [
          "When one person clicks around, everything feels fast because nothing is competing for anything. Under concurrent use, the shared pieces start to matter: the database, authentication, anything with a limit. Those problems stay invisible until there are enough users to expose them.",
        ],
      },
      {
        heading: "How I tested it",
        paragraphs: [
          "I used k6 to simulate concurrent users hitting the backend and Grafana to watch what the system did while they were there. Grafana mattered as much as k6, because knowing that something got slow is far less useful than seeing where and when.",
        ],
      },
      {
        heading: "What the tests showed me",
        paragraphs: [
          "They pointed me at authentication, database connections and caching as the places worth investigating, which is where the other stories in this section come from. I am not claiming a peak user count or a speed improvement, because I did not record verified figures.",
        ],
      },
      {
        heading: "What worked and what did not",
        paragraphs: [
          "The load testing worked in the sense that it replaced guesses with better questions. The fixes did not reach a validated state before I paused Edumaths. The limits of the architecture had become clearer to me than its future, and pausing was a more honest choice than stacking more APIs on a foundation I did not trust.",
        ],
      },
      {
        heading: "What I learned",
        paragraphs: [
          "Test the crowd before the crowd arrives. It is much cheaper to be embarrassed by a load test than by a launch.",
        ],
      },
    ],
  },
  {
    id: "local-data",
    title: "Local data and the sync problem",
    project: "LawBriefly",
    summary: "Why LawBriefly keeps study data on the phone, and why keeping it honest is the hard part.",
    parts: [
      {
        heading: "The problem",
        paragraphs: [
          "People study in awkward places at awkward times, and mobile data is not unlimited. If opening a study resource means waiting on a network request, the app has already let down the student who needed it.",
        ],
      },
      {
        heading: "Why local data changes everything",
        paragraphs: [
          "Keeping data on the device makes an app feel immediate and lets it use less data. It also creates a second copy of the truth. The phone and the server each hold a version, and the app has to make sure they agree without the student ever noticing the effort.",
        ],
      },
      {
        heading: "How I thought it through",
        paragraphs: [
          "LawBriefly uses SQLite for local data and Supabase with PostgreSQL as the backend. TanStack Query manages fetching, MMKV handles fast local storage and Zustand keeps app state in order. Each piece has a clear job, and the interesting question is what happens at the boundaries between them.",
        ],
      },
      {
        heading: "Where things stand",
        paragraphs: [
          "This is an active design problem, not a solved one. LawBriefly is early stage, and I am not going to dress up a decision I am still making as a production incident I survived. The synchronisation design is something I am working through deliberately instead of patching in at the end.",
        ],
      },
      {
        heading: "What I am learning",
        paragraphs: [
          "Where data lives is a product decision as much as a technical one. Students do not care which database I picked. They care whether the app opens when they need it.",
        ],
      },
    ],
  },
  {
    id: "serverless",
    title: "Choosing not to run a server",
    project: "LawBriefly",
    summary: "What Edumaths taught me about not owning every moving part.",
    parts: [
      {
        heading: "The problem",
        paragraphs: [
          "Edumaths left me with a healthy respect for running a backend. Between authentication, database connections and caching, I had spent a lot of energy on infrastructure and not much on the product. For LawBriefly I wanted to spend that energy where students would actually notice it.",
        ],
      },
      {
        heading: "Why I went this way",
        paragraphs: [
          "Managed services take on a whole category of work, like looking after the database layer and authentication, so a small team can stay focused on the product. That is the sensible choice when your scarcest resources are time and attention, which is exactly the situation when you are building a product alongside an engineering degree.",
        ],
      },
      {
        heading: "What I weighed",
        paragraphs: [
          "Supabase gives me PostgreSQL and authentication in one place. Firebase Cloud Messaging covers notifications, and Expo’s EAS Build covers shipping the app. The stack does not include a backend server that I run myself.",
          "In exchange I give up some control, and I accept that I will be learning the limits of these platforms as I go instead of knowing their internals.",
        ],
      },
      {
        heading: "What worked and what is untested",
        paragraphs: [
          "What I can say is that the amount of backend I maintain is far smaller than it was in Edumaths. What I cannot say yet is how this behaves at scale, because LawBriefly is early stage and has not earned that kind of load. I would genuinely like that to become a problem someday.",
        ],
      },
      {
        heading: "What I learned",
        paragraphs: [
          "Not building something is a legitimate engineering decision. The goal is a product that works for students, not the most impressive architecture diagram.",
        ],
      },
    ],
  },
];

function StoryRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className="story-row">
      <h3>{label}</h3>
      <div>{children}</div>
    </section>
  );
}

function GithubMark({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.25 3.34.95.1-.74.4-1.25.73-1.53-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedinMark({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.05-1.86-3.05-1.86 0-2.15 1.45-2.15 2.95v5.67H9.32V9h3.42v1.56h.05c.48-.9 1.64-1.86 3.38-1.86 3.61 0 4.28 2.37 4.28 5.46v6.29zM5.3 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zm1.78 13.02H3.52V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56c0 .95.79 1.72 1.77 1.72h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

export default function Home() {
  const [activeSection, setActiveSection] = useState("top");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<BottleneckArticle | null>(null);
  const projectDialog = useRef<HTMLDialogElement>(null);
  const articleDialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const sections = sectionLinks
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visibleSections[0]) setActiveSection(visibleSections[0].target.id);
      },
      { rootMargin: "-42% 0px -48% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (selectedProject && projectDialog.current && !projectDialog.current.open) {
      projectDialog.current.showModal();
    }
  }, [selectedProject]);

  useEffect(() => {
    if (!selectedArticle || !articleDialog.current) return;
    if (!articleDialog.current.open) articleDialog.current.showModal();
    articleDialog.current.scrollTo({ top: 0 });
  }, [selectedArticle]);

  const findArticle = (id: string) => bottleneckArticles.find((article) => article.id === id);

  const openArticleFromProject = (id: string) => {
    const article = findArticle(id);
    if (!article) return;
    projectDialog.current?.close();
    setSelectedArticle(article);
  };

  const nextArticle = selectedArticle
    ? bottleneckArticles[(bottleneckArticles.findIndex((a) => a.id === selectedArticle.id) + 1) % bottleneckArticles.length]
    : null;

  return (
    <main>
      <header className="nav-wrap">
        <nav aria-label="Primary navigation">
          <a className="brand" href="#top" aria-label="Aditya Bhise, back to top">
            <span className="brand-mark">AB</span>
            <span>Aditya Bhise</span>
          </a>
          <div className="nav-links">
            <a href="#journey">Journey</a>
            <a href="#work">Work</a>
            <a href="#experiments">Experiments</a>
            <a href="#thinking">Thinking</a>
            <a className="nav-contact" href="#contact">Let&apos;s talk <ArrowUpRight size={15} /></a>
            <div className="nav-socials" aria-label="Social profiles">
              <a
                className="nav-social-link"
                href="https://github.com/adityabhise1111/"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
              >
                <GithubMark size={16} /><span>GitHub</span>
              </a>
              <a
                className="nav-social-link"
                href="https://www.linkedin.com/in/adityabhise1111/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
              >
                <LinkedinMark size={16} /><span>LinkedIn</span>
              </a>
            </div>
          </div>
        </nav>
      </header>

      <nav className="section-dock" aria-label="Portfolio sections">
        {sectionLinks.map(({ id, label, icon: Icon }) => (
          <a
            className="section-dock-link"
            href={`#${id}`}
            key={id}
            aria-label={`Go to ${label}`}
            aria-current={activeSection === id ? "location" : undefined}
          >
            <Icon size={17} strokeWidth={1.8} aria-hidden="true" />
            <span className="section-dock-label" aria-hidden="true">{label}</span>
          </a>
        ))}
      </nav>

      <section className="hero" id="top">
        <div className="hero-grid">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="eyebrow"><span /> Founder minded builder</div>
            <h1>Curiosity killed the cat. But for me, it made a few <em>startups.</em></h1>
            <p className="hero-lead">
              I build products, obsess over how they work, and spend a fair amount of time making
              sure they don&apos;t fall apart in production. Marketing isn&apos;t exactly my favourite
              activity, but I occasionally get involved. Usually when there&apos;s revenue involved.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#side-quests">Explore the side quests <ArrowDownRight size={18} /></a>
              <a className="button button-line" href="#journey">My journey</a>
            </div>
            <div className="location"><MapPin size={15} /> Pune, India · Open to ambitious ideas</div>
          </motion.div>

          <motion.div
            className="portrait-wrap"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.12 }}
          >
            <div className="portrait-frame">
              <Image
                src="/aditya-bhise.png"
                alt="Portrait of Aditya Bhise"
                fill
                priority
                sizes="(max-width: 820px) 88vw, 43vw"
              />
              <div className="portrait-caption">
                <span>Currently pursuing</span>
                <strong>ENTC Engineering</strong>
              </div>
            </div>
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="build-badge">BUILD<br /><span>→</span><br />LEARN</div>
          </motion.div>
        </div>
      </section>

      <section className="philosophy section" id="thinking">
        <div className="section-heading">
          <div>
            <span className="kicker">01 / Philosophy</span>
            <h2>I learn by building.</h2>
          </div>
          <p>I don&apos;t separate engineering from product thinking. The work gets better when the problem, people and possibility stay in the same room.</p>
        </div>
        <div className="principle-grid">
          {principles.map(([number, title, text]) => (
            <article className="principle" key={number}>
              <span>{number}</span>
              <div className="principle-line" />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="journey-section section" id="journey">
        <div className="section-heading journey-heading">
          <div>
            <span className="kicker">02 / Journey</span>
            <h2>A path shaped by experiments.</h2>
          </div>
          <div className="journey-index">2019 to 2026</div>
        </div>
        <div className="timeline">
          {journey.map(([phase, title, text], index) => (
            <article className="timeline-row" key={title}>
              <div className="timeline-number">{String(index + 1).padStart(2, "0")}</div>
              <div className="timeline-phase">{phase}</div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="work-section section" id="side-quests">
        <div className="section-heading" id="work">
          <div>
            <span className="kicker">03 / Side quests</span>
            <h2>My product attempts.</h2>
          </div>
          <p>I have tried a few ideas. Some got built, one got deployed and then discontinued on purpose, and each one taught me something the next one needed. LawBriefly is the one that survived deeper market and business validation. It is still early, but it is the one I genuinely believe in.</p>
        </div>
        <div className="product-grid">
          {products.map((product, index) => (
            <div
              className={`product-card product-${index + 1}`}
              key={product.name}
              id={product.name === "LawBriefly" ? "lawbriefly" : undefined}
              role="button"
              tabIndex={0}
              onClick={() => setSelectedProject(product)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  setSelectedProject(product);
                }
              }}
              aria-label={`Read the ${product.name} project story`}
            >
              <div className="product-top">
                <span>{product.type}</span>
                <span className="status" data-tone={product.tone}><i /> {product.status}</span>
              </div>
              <div className="product-art" aria-hidden="true">
                <div className="product-window">
                  <div className="window-bar"><i /><i /><i /></div>
                  <div className="window-content">
                    <span>ADITYA / BUILD {String(index + 1).padStart(2, "0")}</span>
                    <strong>{product.name}</strong>
                    <div className="window-lines"><i /><i /><i /></div>
                  </div>
                </div>
              </div>
              <div className="product-copy">
                <h3>{product.name}</h3>
                <p>{product.summary}</p>
                <small>{product.startDate ? `Started ${product.startDate}. ` : ""}{product.cardProblem}</small>
                <ul className="product-stack" aria-label={`${product.name} technology`}>
                  {product.stack.map((tool) => <li key={tool}>{tool}</li>)}
                </ul>
                <span className="product-open">Read the project story <ArrowUpRight size={15} /></span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="experiments-section section" id="experiments">
        <div className="section-heading">
          <div>
            <span className="kicker">Project experiments</span>
            <h2>Things I built to see what was possible.</h2>
          </div>
          <p>
            A separate shelf for experiments beyond my main products: AI builds first, followed by
            other web and mobile projects. Some are live; others are on GitHub.
          </p>
        </div>
        {[
          { label: "AI experiments", projects: aiExperiments },
          { label: "Web & mobile builds", projects: otherExperiments },
        ].map(({ label, projects: group }) => (
          <div className="experiment-group" key={label}>
            <h3 className="experiment-group-title">{label}</h3>
            <div className="experiment-grid">
              {group.map((experiment, index) => (
                <article className="experiment-card" key={experiment.name}>
                  <div className="experiment-card-top">
                    <span>{label === "AI experiments" ? "AI / " : "BUILD / "}
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>
                      {experiment.linkLabel === "View on GitHub"
                        ? "GitHub"
                        : experiment.linkLabel === "Open live project"
                          ? "Deployed"
                          : "Project overview"}
                    </span>
                  </div>
                  <div className="experiment-card-copy">
                    <h4>{experiment.name}</h4>
                    <p>{experiment.description}</p>
                    {experiment.highlights && (
                      <details className="experiment-details">
                        <summary>Technical highlights <ArrowDownRight size={15} /></summary>
                        <ul>
                          {experiment.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                        </ul>
                      </details>
                    )}
                    <ul className="experiment-stack" aria-label={`${experiment.name} technologies`}>
                      {experiment.technologies.map((technology) => (
                        <li key={technology}>{technology}</li>
                      ))}
                    </ul>
                    {experiment.href && experiment.linkLabel && (
                      <a href={experiment.href} target="_blank" rel="noreferrer">
                        {experiment.linkLabel}
                        {experiment.linkLabel === "View on GitHub" ? <GithubMark size={15} /> : <ExternalLink size={15} />}
                      </a>
                    )}
                    {experiment.githubHref && (
                      <a href={experiment.githubHref} target="_blank" rel="noreferrer">
                        View on GitHub
                        <GithubMark size={15} />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        ))}
      </section>

      <dialog
        className="project-dialog"
        ref={projectDialog}
        aria-labelledby="project-dialog-title"
        onClose={() => setSelectedProject(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) projectDialog.current?.close();
        }}
      >
        {selectedProject && (
          <>
            <div className="dialog-top">
              <span className="kicker">{selectedProject.type} / Project notes</span>
              <button className="dialog-close" type="button" onClick={() => projectDialog.current?.close()} aria-label="Close project details">
                <X size={20} />
              </button>
            </div>
            <div className="dialog-body">
              <div className="dialog-meta">
                <span className="dialog-status" data-tone={selectedProject.tone}>{selectedProject.statusDetail ?? selectedProject.status}</span>
                {selectedProject.startDate && <span className="dialog-date">Started {selectedProject.startDate}</span>}
              </div>
              <h2 id="project-dialog-title">{selectedProject.name}</h2>
              <p className="dialog-intro">{selectedProject.summary}</p>

              <div className="story">
                <StoryRow label="Who it is for"><p>{selectedProject.audience}</p></StoryRow>
                <StoryRow label="The problem"><p>{selectedProject.problem}</p></StoryRow>
                <StoryRow label="Why I built it"><p>{selectedProject.why}</p></StoryRow>
                <StoryRow label="How I approached it"><p>{selectedProject.approach}</p></StoryRow>
                <StoryRow label="What I built"><p>{selectedProject.built}</p></StoryRow>
                <StoryRow label="Technical decisions">
                  <ul>{selectedProject.technicalDecisions.map((decision) => <li key={decision}>{decision}</li>)}</ul>
                </StoryRow>
                <StoryRow label="Challenges and lessons">
                  <p>{selectedProject.challenges}</p>
                  <p>{selectedProject.lessons}</p>
                </StoryRow>
                <StoryRow label="Achievements">
                  <ul>{selectedProject.achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}</ul>
                </StoryRow>
                <StoryRow label="Built with">
                  <ul className="project-stack">
                    {selectedProject.technologies.map(({ area, tools }) => (
                      <li key={area}><strong>{area}.</strong> {tools}</li>
                    ))}
                  </ul>
                </StoryRow>
                {selectedProject.relatedNotes && (
                  <StoryRow label="Related engineering notes">
                    <ul className="related-notes">
                      {selectedProject.relatedNotes.map((id) => {
                        const article = findArticle(id);
                        if (!article) return null;
                        return (
                          <li key={id}>
                            <button type="button" className="dialog-text-link" onClick={() => openArticleFromProject(id)}>
                              {article.title} <ArrowUpRight size={15} />
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </StoryRow>
                )}
              </div>

              {(selectedProject.website || selectedProject.appPlaceholder || selectedProject.bottlenecksLink) && (
                <div className="dialog-links">
                  {selectedProject.website && (
                    <a className="dialog-link" href={selectedProject.website} target="_blank" rel="noreferrer">
                      {selectedProject.websiteLabel ?? "Visit website"} <ExternalLink size={16} />
                    </a>
                  )}
                  {selectedProject.appPlaceholder && (
                    <span className="dialog-link dialog-link-placeholder">{selectedProject.appPlaceholder}</span>
                  )}
                  {selectedProject.bottlenecksLink && (
                    <a className="dialog-text-link" href="#bottlenecks" onClick={() => projectDialog.current?.close()}>
                      See the engineering notes <ArrowDownRight size={16} />
                    </a>
                  )}
                </div>
              )}
            </div>
          </>
        )}
      </dialog>

      <section className="bottlenecks section" id="bottlenecks">
        <div className="section-heading">
          <div>
            <span className="kicker">04 / Engineering notes</span>
            <h2>Bottlenecks I Faced &amp; Lessons I Learned</h2>
          </div>
          <p>
            Most of these come from Edumaths, where I ran straight into the limits of my own
            backend. A couple come from LawBriefly, where I am putting those lessons to work. I am
            honest in each one about what I investigated, what remains an experiment, and what I
            am still working on.
          </p>
        </div>
        <div className="bottleneck-rail" aria-label="Engineering articles">
          {bottleneckArticles.map((article) => (
            <div
              className="bottleneck-card"
              key={article.id}
              role="button"
              tabIndex={0}
              onClick={() => setSelectedArticle(article)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  setSelectedArticle(article);
                }
              }}
              aria-label={`Read article: ${article.title}`}
            >
              <span>{article.project}</span>
              <h3>{article.title}</h3>
              <p>{article.summary}</p>
              <span className="bottleneck-read">Read the story <ArrowUpRight size={16} /></span>
            </div>
          ))}
        </div>
      </section>

      <dialog
        className="article-dialog"
        ref={articleDialog}
        aria-labelledby="article-dialog-title"
        onClose={() => setSelectedArticle(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) articleDialog.current?.close();
        }}
      >
        {selectedArticle && (
          <>
            <div className="dialog-top">
              <span className="kicker">Notes from {selectedArticle.project}</span>
              <button className="dialog-close" type="button" onClick={() => articleDialog.current?.close()} aria-label="Close article">
                <X size={20} />
              </button>
            </div>
            <div className="dialog-body">
              <article className="article-content">
                <h2 id="article-dialog-title">{selectedArticle.title}</h2>
                <p className="article-author">By <strong>Aditya Bhise</strong></p>
                {selectedArticle.parts.map(({ heading, paragraphs }) => (
                  <section key={heading}>
                    <h3>{heading}</h3>
                    {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  </section>
                ))}
                {nextArticle && nextArticle.id !== selectedArticle.id && (
                  <button type="button" className="article-next" onClick={() => setSelectedArticle(nextArticle)}>
                    <span>Keep reading</span>
                    <strong>{nextArticle.title}</strong>
                    <ArrowUpRight size={18} />
                  </button>
                )}
              </article>
            </div>
          </>
        )}
      </dialog>

      <section className="lessons section">
        <div className="lesson-visual">
          <span>THE LESSON</span>
          <div className="lesson-circle">
            <strong>Working</strong>
            <i>≠</i>
            <strong>Scalable</strong>
          </div>
        </div>
        <div className="lesson-copy">
          <span className="kicker">05 / Experiments & lessons</span>
          <h2>Not every experiment becomes a product. Every one moves me forward.</h2>
          <p>
            Edumaths taught me that getting an app to work is only half the job. The other half is
            finding out what happens when a lot of people use it at the same time, and that is where
            k6 and Grafana earned their keep. Authentication, database connections, caching and
            concurrent load all had something to teach me.
          </p>
          <div className="lesson-tags">
            <span>Authentication</span><span>Connection pooling</span><span>Caching</span>
            <span>Concurrency</span><span>Load testing</span><span>Architecture</span>
          </div>
        </div>
      </section>

      <section className="process section">
        <div className="section-heading">
          <div>
            <span className="kicker">06 / Building process</span>
            <h2>How I move from a hunch to a system.</h2>
          </div>
        </div>
        <div className="process-flow" aria-label="Problem, research, idea, prototype, build, test, learn, improve">
          {["Problem", "Research", "Idea", "Prototype", "Build", "Test", "Learn", "Improve"].map((step, index) => (
            <div className="process-step" key={step}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{step}</strong>
              {index < 7 && <i />}
            </div>
          ))}
        </div>
      </section>

      <section className="capabilities section" id="capabilities">
        <div className="section-heading">
          <div>
            <span className="kicker">07 / Capabilities</span>
            <h2>What I can build.</h2>
          </div>
        </div>
        <ul className="capability-list">
          {capabilities.map(([title, text], index) => (
            <li key={title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="achievements section">
        <div className="achievement-intro">
          <span className="kicker">08 / In the arena</span>
          <h2>Building beyond the code.</h2>
        </div>
        <div className="achievement-grid">
          {[
            ["03", "IEI/IIC DSA Hackathon"],
            ["03", "Kurukshetra"],
            ["03", "Astra Hackathon"],
            ["↗", "ENTC Coding Club · Technical Head"],
          ].map(([place, title]) => (
            <article key={title}>
              <span>{place}</span>
              <p>{title}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="next section">
        <span className="kicker">09 / What&apos;s next</span>
        <h2>I am still building.<br /><em>I am still learning.</em></h2>
        <p>
          I want to work with ambitious people on useful products. I am curious about entrepreneurship,
          growth and distribution, and the kind of hard problem that keeps me thinking after the laptop is closed.
        </p>
      </section>

      <section className="contact" id="contact">
        <div className="contact-inner">
          <span className="kicker">10 / Start a conversation</span>
          <div className="contact-lead">
            <h2>Have something interesting in mind?</h2>
            <p>Ideas, collaborations, half formed startups, or a bug that refuses to explain itself. Send them my way.</p>
          </div>
          <div className="contact-links">
            <a href="mailto:adityabhise1111@gmail.com">
              <Mail size={18} /><span>Write to me here</span><strong>adityabhise1111@gmail.com</strong>
            </a>
            <a href="tel:+919503504298">
              <Phone size={18} /><span>Prefer a call?</span><strong>9503504298</strong>
            </a>
            <a href="https://github.com/adityabhise1111" target="_blank" rel="noreferrer">
              <GithubMark size={18} /><span>Check out my GitHub</span><strong>github.com/adityabhise1111</strong>
            </a>
          </div>
        </div>
      </section>

      <footer>
        <span>© 2026 Aditya Bhise</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  );
}
