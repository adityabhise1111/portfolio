"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  X,
} from "lucide-react";

type Project = {
  name: string;
  type: string;
  status: string;
  summary: string;
  cardDetail: string;
  audience: string;
  problem: string;
  why: string;
  built: string;
  approach: string;
  technicalDecisions: string[];
  challenges: string;
  lessons: string;
  achievements: string[];
  technologies: { area: string; tools: string }[];
  startDate?: string;
  website?: string;
  appPlaceholder?: string;
  bottlenecksLink?: boolean;
};

type ArticlePart = {
  heading: string;
  text: string;
};

type BottleneckArticle = {
  title: string;
  summary: string;
  context: string;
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
    startDate: "Started: June 2026",
    summary: "A mobile legal learning product for Indian law students and aspiring legal professionals.",
    cardDetail: "Exam preparation, legal resources and notifications for law students.",
    audience: "Indian law students and aspiring legal professionals.",
    problem: "Legal learners need exam preparation and useful resources that are easy to reach from a phone.",
    why: "I wanted to build a focused learning product for a real audience, not another app that exists only to look good in a demo.",
    built: "The early stage mobile app is being built around exam preparation and legal resources. Local and remote data synchronization is still an active design challenge.",
    approach: "I am shaping the experience around mobile learning and dependable access to study material.",
    technicalDecisions: [
      "I chose SQLite for local data and Supabase with PostgreSQL for the backend.",
      "Supabase Auth handles authentication. Zustand, TanStack Query and MMKV support app state, data fetching and local storage.",
      "Firebase Cloud Messaging supports notifications. Expo Router and EAS Build support navigation and app builds.",
      "NativeWind handles styling, and Google AdMob is the monetization option being explored.",
    ],
    challenges: "Keeping local study data and remote data in sync is an important product and engineering challenge.",
    lessons: "A learning app has to feel dependable when someone is preparing for an exam. The data experience is part of the product, not plumbing to hide under the floorboards.",
    achievements: ["500+ members in the WhatsApp community", "500+ people on the waitlist"],
    technologies: [
      { area: "Mobile app", tools: "React Native, Expo, TypeScript, NativeWind, Expo Router" },
      { area: "Backend and authentication", tools: "Supabase, PostgreSQL, Supabase Auth" },
      { area: "Local data and state", tools: "SQLite, Zustand, TanStack Query, MMKV" },
      { area: "Notifications and builds", tools: "Firebase Cloud Messaging, EAS Build" },
      { area: "Monetization", tools: "Google AdMob" },
    ],
    website: "https://lawbriefly.in",
    appPlaceholder: "Live app link coming soon",
    bottlenecksLink: true,
  },
  {
    name: "Edumaths",
    type: "Educational platform",
    status: "Paused",
    summary: "An ambitious education SaaS experiment that taught me what happens after the API count stops being a useful success metric.",
    cardDetail: "Around two dozen APIs, Redis experiments and load testing lessons.",
    audience: "People using an online education platform. The project was an early SaaS attempt.",
    problem: "I wanted to build an educational platform with enough backend capability to support a broader product.",
    why: "The project gave me room to take a bigger product idea beyond a prototype and learn where the architecture would bend.",
    built: "I built around 22 to 30 interconnected Node.js and Express APIs.",
    approach: "I explored Redis caching and database connection pooling, then used k6 and Grafana to investigate behavior under concurrent load.",
    technicalDecisions: [
      "The backend used Node.js and Express across an interconnected API surface.",
      "I explored Redis to reduce repeated database queries.",
      "I investigated database connection pooling and used k6 with Grafana for load testing.",
    ],
    challenges: "Authentication behavior, database resource management and concurrent users exposed scalability concerns. The exact production fixes were not all validated.",
    lessons: "A larger API count does not make an application scalable. I learned to test system behavior and understand the bottleneck before adding more endpoints.",
    achievements: ["Built around 22 to 30 interconnected APIs", "Ran concurrent user experiments with k6 and Grafana"],
    technologies: [
      { area: "Backend", tools: "Node.js, Express" },
      { area: "Caching experiments", tools: "Redis" },
      { area: "Load testing and analysis", tools: "k6, Grafana" },
    ],
  },
  {
    name: "Math Mastery",
    type: "Client platform",
    status: "Delivered",
    summary: "An online Abacus examination platform built for my first freelance client.",
    cardDetail: "An examination and certificate platform, delivered and deployed for a client.",
    audience: "Students taking Abacus examinations and the client delivering those examinations.",
    problem: "The client needed an online way to run Abacus examinations and generate certificates.",
    why: "This was my first freelance project, and the brief was a chance to deliver something people could use beyond my laptop.",
    built: "I built the examination platform, authentication and certificate generation flow.",
    approach: "I used PHP and MySQL, then handled hosting and deployment for the client.",
    technicalDecisions: [
      "PHP and MySQL powered the application.",
      "Authentication supported the examination experience.",
      "Certificate generation was included in the delivered platform.",
    ],
    challenges: "Hosting, deployment and debugging were part of the work, not a magical final button.",
    lessons: "My first client project taught me that delivery includes getting the application onto a real host and making sure it behaves there.",
    achievements: ["Delivered the platform for my first freelance client", "Website is deployed"],
    technologies: [
      { area: "Application", tools: "PHP, MySQL" },
      { area: "Delivery", tools: "Authentication, hosting and deployment" },
    ],
    website: "https://mathmasteryabacus.com/",
  },
  {
    name: "PerPage",
    type: "Marketplace concept",
    status: "Discontinued",
    summary: "I built and deployed a marketplace connecting students with writers for assignment related services. I later discontinued it.",
    cardDetail: "Authentication, writer roles, profiles and PDF storage.",
    audience: "Students seeking assignment related services and writers offering them.",
    problem: "Students and writers needed a place to discover and coordinate assignment related services.",
    why: "I wanted to test a marketplace idea and learn whether the business made sense as well as whether I could build it.",
    built: "I built authentication, user roles, writer profiles and PDF storage using AWS S3.",
    approach: "I used Node.js, Express and MongoDB, then deployed the application.",
    technicalDecisions: [
      "Node.js and Express powered the application.",
      "MongoDB stored application data.",
      "AWS S3 stored PDFs.",
      "Authentication and user roles supported students and writers.",
    ],
    challenges: "The product raised questions about academic integrity, product ethics and whether the business model deserved to continue.",
    lessons: "Building and deploying a marketplace does not prove that it should become a business. I discontinued PerPage after thinking more carefully about ethics and business validation.",
    achievements: ["Built and deployed the platform", "No user, revenue or business success figures are claimed"],
    technologies: [
      { area: "Backend", tools: "Node.js, Express" },
      { area: "Database", tools: "MongoDB" },
      { area: "File storage", tools: "AWS S3" },
      { area: "Product features", tools: "Authentication, user roles, writer profiles" },
    ],
    website: "https://perpage-app.onrender.com/",
  },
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
    title: "Authentication across a growing API",
    summary: "The authentication bottleneck I noticed while Edumaths grew.",
    context: "Edumaths had around 22 to 30 connected Node.js and Express APIs. Authentication was one of the scalability concerns I investigated.",
    parts: [
      { heading: "The problem", text: "Authentication became a concern as the backend grew and requests arrived concurrently. I did not isolate a single failing endpoint or record a verified latency figure." },
      { heading: "How I investigated it", text: "I treated authentication as part of the wider request path and explored how it behaved alongside database access and concurrent use." },
      { heading: "What I tried", text: "I investigated the bottleneck and used load testing experiments to understand the backend under concurrent requests. I did not complete a validated production fix before pausing Edumaths." },
      { heading: "What I learned", text: "A suspected bottleneck needs evidence before it gets a confident fix. I learned to investigate the request path rather than keep adding APIs and hope the system sorts itself out." },
    ],
  },
  {
    title: "Database connections and pooling",
    summary: "Looking after database connections when requests start arriving together.",
    context: "Connection management became one of the backend scalability challenges I explored in Edumaths.",
    parts: [
      { heading: "The problem", text: "Database connection management became a concern as the API surface and expected concurrent use grew." },
      { heading: "Why it mattered", text: "An application can run short of database resources when requests compete for connections. I was investigating this as a possible source of backend pressure, not claiming a measured outage." },
      { heading: "What I tried", text: "I explored connection pooling and considered how the application managed its database connections during concurrent work." },
      { heading: "What worked and what did not", text: "Pooling was an approach I investigated. Edumaths was paused before I could verify a complete production result or publish performance numbers." },
      { heading: "What I learned", text: "Connection management belongs in architecture and load testing discussions. It is not a detail to postpone until the database starts complaining." },
    ],
  },
  {
    title: "Redis and repeated queries",
    summary: "Exploring whether caching could keep repeated database work in check.",
    context: "In Edumaths, I investigated Redis caching as a way to reduce repeated database queries.",
    parts: [
      { heading: "The problem", text: "Repeated database queries were an area I wanted to reduce while exploring backend scalability." },
      { heading: "How I approached it", text: "I investigated Redis caching and considered how it could serve data that the application requested repeatedly." },
      { heading: "The tradeoff", text: "A cache can reduce repeated work, but the application also needs a sound plan for data freshness. I did not record a verified before and after performance result." },
      { heading: "What I learned", text: "Caching is useful only when it matches the data and the way people use the product. Adding Redis is not the same thing as proving a performance improvement." },
    ],
  },
  {
    title: "Concurrent user load",
    summary: "Using k6 and Grafana to learn how Edumaths behaved under concurrent use.",
    context: "I experimented with concurrent user load testing on the Edumaths backend.",
    parts: [
      { heading: "The problem", text: "A working API does not tell me how the application behaves when many people use it at the same time." },
      { heading: "How I investigated it", text: "I experimented with k6 and Grafana to load test Edumaths and observe backend behavior under concurrent use." },
      { heading: "What I found", text: "The testing helped me investigate backend bottlenecks and think about how authentication, database connections and caching interacted under load. I am not claiming a peak user count or a particular speed improvement." },
      { heading: "What I learned", text: "Testing made system behavior more visible. It helped me ask better questions before expanding the product further." },
    ],
  },
  {
    title: "The limits of the Edumaths architecture",
    summary: "Why the project paused before its scalability questions were fully resolved.",
    context: "Edumaths grew to around 22 to 30 interconnected APIs before architectural scalability limitations led me to pause it.",
    parts: [
      { heading: "The problem", text: "The ambition of an education SaaS product outgrew the confidence I had in its architecture." },
      { heading: "How I investigated it", text: "I examined authentication, database connection management, caching and concurrent user behavior. I used k6 and Grafana to experiment with load testing." },
      { heading: "What I tried", text: "I explored Redis caching and connection pooling while measuring how the backend behaved under concurrent requests." },
      { heading: "What worked and what did not", text: "The experiments exposed areas that needed attention. They did not produce a verified, complete scalability fix, so I chose to pause the project rather than pretend the system was ready." },
      { heading: "What I learned", text: "Pausing a product can be the responsible engineering decision. A smaller, honest assessment is more useful than another layer of APIs on a shaky foundation." },
    ],
  },
  {
    title: "Planning local data and synchronization",
    summary: "The mobile architecture decisions behind LawBriefly’s local and remote data.",
    context: "LawBriefly uses SQLite for local data and Supabase with PostgreSQL for its backend. Synchronization is part of the product work.",
    parts: [
      { heading: "The product challenge", text: "Study resources need to feel dependable on a phone. LawBriefly’s architecture combines local data with a remote backend and synchronization." },
      { heading: "The decisions", text: "The mobile stack includes SQLite, Supabase and PostgreSQL, with TanStack Query and MMKV supporting data fetching and local storage." },
      { heading: "What I am exploring", text: "I am thinking through how local and remote data stay useful together. This is an active product architecture decision, not a claim that I solved a production incident." },
      { heading: "What I learned", text: "Local data changes how a product feels when connectivity is unreliable. Synchronization deserves deliberate design rather than a last minute patch." },
    ],
  },
];

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<BottleneckArticle | null>(null);
  const projectDialog = useRef<HTMLDialogElement>(null);
  const articleDialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (selectedProject && projectDialog.current && !projectDialog.current.open) {
      projectDialog.current.showModal();
    }
  }, [selectedProject]);

  useEffect(() => {
    if (selectedArticle && articleDialog.current && !articleDialog.current.open) {
      articleDialog.current.showModal();
    }
  }, [selectedArticle]);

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
            <a href="#thinking">Thinking</a>
            <a className="nav-contact" href="#contact">Let&apos;s talk <ArrowUpRight size={15} /></a>
          </div>
        </nav>
      </header>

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
          <p>I have tried a few ideas, and each taught me something. LawBriefly is the one that made it through deeper market and business validation. It is still early, but I believe in what we are building.</p>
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
                <span className="status"><i /> {product.status}</span>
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
                <small>{product.startDate ? `${product.startDate}. ` : ""}{product.cardDetail}</small>
                <span className="product-open">Read the project story <ArrowUpRight size={15} /></span>
              </div>
            </div>
          ))}
        </div>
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
              <div>
                <span className="kicker">{selectedProject.type} / Project notes</span>
                <span className="dialog-status">{selectedProject.status}</span>
              </div>
              <button className="dialog-close" type="button" onClick={() => projectDialog.current?.close()} aria-label="Close project details">
                <X size={20} />
              </button>
            </div>
            <h2 id="project-dialog-title">{selectedProject.name}</h2>
            <p className="dialog-intro">{selectedProject.summary}</p>
            {selectedProject.startDate && <p className="dialog-date">{selectedProject.startDate}.</p>}
            <div className="project-detail-grid">
              <section>
                <span>Who it is for</span>
                <p>{selectedProject.audience}</p>
              </section>
              <section>
                <span>The problem</span>
                <p>{selectedProject.problem}</p>
              </section>
              <section>
                <span>Why I built it</span>
                <p>{selectedProject.why}</p>
              </section>
              <section>
                <span>What I built</span>
                <p>{selectedProject.built}</p>
              </section>
              <section>
                <span>How I approached it</span>
                <p>{selectedProject.approach}</p>
              </section>
              <section>
                <span>Challenges</span>
                <p>{selectedProject.challenges}</p>
              </section>
              <section>
                <span>Technical decisions</span>
                <ul>
                  {selectedProject.technicalDecisions.map((decision) => <li key={decision}>{decision}</li>)}
                </ul>
              </section>
              <section>
                <span>What I learned</span>
                <p>{selectedProject.lessons}</p>
              </section>
              <section>
                <span>Achievements and milestones</span>
                <ul>
                  {selectedProject.achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}
                </ul>
              </section>
              <section>
                <span>Technology used</span>
                <ul className="project-stack">
                  {selectedProject.technologies.map(({ area, tools }) => (
                    <li key={area}><strong>{area}:</strong> {tools}</li>
                  ))}
                </ul>
              </section>
            </div>
            <div className="dialog-links">
              {selectedProject.website && (
                <a className="dialog-link" href={selectedProject.website} target="_blank" rel="noreferrer">
                  Visit live website <ExternalLink size={16} />
                </a>
              )}
              {selectedProject.appPlaceholder && (
                <span className="dialog-link dialog-link-placeholder">{selectedProject.appPlaceholder}</span>
              )}
              {selectedProject.bottlenecksLink && (
                <a className="dialog-text-link" href="#bottlenecks" onClick={() => projectDialog.current?.close()}>
                  Read the related engineering notes <ArrowDownRight size={16} />
                </a>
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
            Edumaths grew to around 22 to 30 connected APIs. I investigated authentication,
            database connections, caching and concurrent load. I paused the project before every
            possible fix could be validated, so these stories are honest about what I learned and
            what remains unresolved.
          </p>
        </div>
        <div className="bottleneck-rail" aria-label="Engineering articles">
          {bottleneckArticles.map((article, index) => (
            <div
              className="bottleneck-card"
              key={article.title}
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
              <span>{String(index + 1).padStart(2, "0")} / ENGINEERING NOTE</span>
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
              <span className="kicker">{selectedArticle.context}</span>
              <button className="dialog-close" type="button" onClick={() => articleDialog.current?.close()} aria-label="Close article">
                <X size={20} />
              </button>
            </div>
            <article className="article-content">
              <h2 id="article-dialog-title">{selectedArticle.title}</h2>
              <p className="article-author">By <strong>Aditya Bhise</strong></p>
              {selectedArticle.parts.map(({ heading, text }) => (
                <section key={heading}>
                  <h3>{heading}</h3>
                  <p>{text}</p>
                </section>
              ))}
            </article>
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
            Edumaths taught me that getting an application to work is only half the job. The harder
            part was learning how it behaved as more requests arrived. My k6 and Grafana experiments
            helped me investigate authentication, database connections, caching and concurrent use.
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

      <section className="capabilities section">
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
          <h2>Have something interesting in mind?</h2>
          <div className="contact-links">
            <a href="mailto:adityabhise1111@gmail.com">
              <Mail size={18} /><span>Write to me here</span><strong>adityabhise1111@gmail.com</strong>
            </a>
            <a href="tel:9503504298">
              <Phone size={18} /><span>Prefer a call?</span><strong>9503504298</strong>
            </a>
            <a href="https://github.com/adityabhise1111" target="_blank" rel="noreferrer">Check out my GitHub <ArrowUpRight size={18} /></a>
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
