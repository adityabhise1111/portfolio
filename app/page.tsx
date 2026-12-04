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
  Download,
  X,
} from "lucide-react";

const principles = [
  ["01", "Curiosity", "Explore how things work. Question the defaults."],
  ["02", "Experimentation", "Turn ideas into working prototypes before waiting for perfect conditions."],
  ["03", "Ownership", "Stay responsible from the first problem to the final deployment."],
  ["04", "Evolution", "Carry every lesson from one build into the next."],
];

const journey = [
  ["The beginning", "11th & 12th", "HTML, CSS, JavaScript and PHP became the first tools for turning an idea into something visible."],
  ["Year 1", "Exploration", "Python and a growing set of development environments opened the door to practical software experimentation."],
  ["Year 1", "Math Mastery", "A first paid client project became a real-world lesson in PHP, MySQL, deployment and debugging."],
  ["Year 2", "Product experiments", "PerPage brought Node.js, Express and MongoDB together with harder questions around ethics and product viability."],
  ["Year 3", "Edumaths", "A 22–30 API educational platform exposed the difference between a working app and a scalable application."],
  ["Year 4", "LawBriefly", "A legal education mobile app focused on synchronization, notifications and a resilient local-first experience."],
];

const products = [
  {
    name: "LawBriefly",
    type: "Mobile product",
    status: "In progress",
    summary: "A legal education platform for Indian law students and aspiring legal professionals.",
    detail: "Building exam preparation, legal resources and notification flows around a mobile-first, local-first experience.",
    problem: "Legal learners need a reliable way to prepare for examinations and access useful resources from their phones.",
    solution: "LawBriefly brings exam preparation and legal resources into a dedicated legal education mobile application.",
    approach: "Building the product around notifications, synchronization and a local-first experience, while exploring scalable mobile architecture.",
    learning: "Designing a learning product means treating dependable access and synchronization as part of the core experience.",
    liveUrl: "https://lawbriefly.in",
  },
  {
    name: "Edumaths",
    type: "Educational platform",
    status: "Experiment archived",
    summary: "An ambitious educational platform built to learn backend architecture and system behavior under load.",
    detail: "Explored Redis, caching, database connections and Grafana k6 load testing across roughly 22–30 interconnected APIs.",
    problem: "The project explored how to deliver an ambitious educational platform and what its backend would need as usage grows.",
    solution: "Built an educational application with approximately 22–30 interconnected APIs.",
    approach: "Worked with Redis, caching and database connections, then used Grafana k6 load testing to examine system behavior and uncover bottlenecks.",
    learning: "A working application is not automatically a scalable one. Authentication, connections, caching and concurrent load all need deliberate testing.",
  },
  {
    name: "Math Mastery",
    type: "Client platform",
    status: "Delivered",
    summary: "An online Abacus examination platform for a paying customer.",
    detail: "A formative end-to-end build that combined PHP and MySQL with real delivery, deployment and debugging constraints.",
    problem: "The client needed an online platform for Abacus examinations.",
    solution: "Delivered an online Abacus examination platform for Math Mastery.",
    approach: "Built with PHP and MySQL and worked through the practical requirements of deployment and debugging for a paying client.",
    learning: "A first paid project taught me to take a product beyond implementation and work through real delivery constraints.",
    liveUrl: "https://mathmasteryabacus.com/",
  },
  {
    name: "PerPage",
    type: "Marketplace concept",
    status: "Exploration",
    summary: "An experimental marketplace concept for testing product feasibility and incentives.",
    detail: "The key lesson moved beyond Node.js and MongoDB: good software is not enough if the product model is not responsible.",
    problem: "The experiment asked whether a marketplace concept could be both useful to its participants and viable as a product.",
    solution: "Explored PerPage as a marketplace concept rather than treating technical feasibility as proof of product value.",
    approach: "Used Node.js, Express and MongoDB while evaluating product ethics and business viability alongside implementation.",
    learning: "A technically buildable idea still needs a responsible product model and a credible reason to exist.",
    liveUrl: "https://perpage-app.onrender.com/",
  },
];

const capabilities = [
  ["Product thinking", "Problem framing, rapid prototyping, product decisions"],
  ["Full-stack development", "React, Next.js, Node.js, Express, JavaScript, TypeScript"],
  ["Mobile development", "React Native, Expo and Firebase-backed experiences"],
  ["Architecture & data", "PostgreSQL, MongoDB, MySQL, SQLite, Redis, Supabase"],
  ["Performance", "Caching, API design, load testing and bottleneck analysis"],
];

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<(typeof products)[number] | null>(null);
  const projectDialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (selectedProject && projectDialog.current && !projectDialog.current.open) {
      projectDialog.current.showModal();
    }
  }, [selectedProject]);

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
            <div className="eyebrow"><span /> Builder</div>
            <h1>An idea is only the beginning. <em>Building</em> is where it gets interesting.</h1>
            <p className="hero-lead">
              I&apos;m Aditya — a product builder exploring ideas, solving real problems,
              and turning experiments into useful software.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work">Explore my work <ArrowDownRight size={18} /></a>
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
          <div className="journey-index">2019 — 2026</div>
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

      <section className="work-section section" id="work">
        <div className="section-heading">
          <div>
            <span className="kicker">03 / Selected work</span>
            <h2>Products with a point of view.</h2>
          </div>
          <p>Actual problems. Real tradeoffs. Different outcomes. Each build changed how I make the next one.</p>
        </div>
        <div className="product-grid">
          {products.map((product, index) => (
            <button
              className={`product-card product-${index + 1}`}
              key={product.name}
              type="button"
              onClick={() => setSelectedProject(product)}
              aria-label={`View ${product.name} case study`}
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
                <small>{product.detail}</small>
              </div>
            </button>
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
              <span className="kicker">{selectedProject.type} / Case study</span>
              <button
                className="dialog-close"
                type="button"
                onClick={() => projectDialog.current?.close()}
                aria-label="Close project details"
              >
                <X size={20} />
              </button>
            </div>
            <h2 id="project-dialog-title">{selectedProject.name}</h2>
            <p className="dialog-intro">{selectedProject.summary}</p>
            <div className="dialog-details">
              <section>
                <span>01 / The problem</span>
                <p>{selectedProject.problem}</p>
              </section>
              <section>
                <span>02 / What we built</span>
                <p>{selectedProject.solution}</p>
              </section>
              <section>
                <span>03 / How we approached it</span>
                <p>{selectedProject.approach}</p>
              </section>
              <section>
                <span>04 / What I learned</span>
                <p>{selectedProject.learning}</p>
              </section>
            </div>
            {selectedProject.liveUrl && (
              <a className="dialog-link" href={selectedProject.liveUrl} target="_blank" rel="noreferrer">
                Visit live project <ExternalLink size={16} />
              </a>
            )}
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
          <span className="kicker">04 / Experiments & lessons</span>
          <h2>Not every experiment becomes a product. Every one moves me forward.</h2>
          <p>
            Edumaths was where the distinction became concrete. A working application and a
            scalable application demand different answers—from authentication and database
            connections to caching, concurrent users and load testing.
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
            <span className="kicker">05 / Building process</span>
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
            <span className="kicker">06 / Capabilities</span>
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
          <span className="kicker">07 / In the arena</span>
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
        <span className="kicker">08 / What&apos;s next</span>
        <h2>Still building.<br /><em>Still learning.</em></h2>
        <p>
          I&apos;m looking for ambitious teams and interesting problems—where I can build meaningful
          products, explore entrepreneurship, understand growth and distribution, and keep evolving as a builder.
        </p>
      </section>

      <section className="contact" id="contact">
        <div className="contact-inner">
          <span className="kicker">09 / Start a conversation</span>
          <h2>Have an interesting problem?<br /><em>Let&apos;s build something.</em></h2>
          <div className="contact-links">
            <a href="mailto:adityabhise1111@gmail.com"><Mail size={18} /> Email me</a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={18} /></a>
            <a href="https://github.com/adityabhise1111" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={18} /></a>
            <a href="/resume.pdf"><Download size={18} /> Resume</a>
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
