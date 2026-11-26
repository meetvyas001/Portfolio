import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const skills = [
  {
    group: "Frontend",
    items: ["React.js", "JavaScript", "HTML5", "CSS3", "Material UI"],
  },
  {
    group: "Backend & Data",
    items: ["Node.js", "Express.js", "REST APIs", "MongoDB", "SQL"],
  },
  {
    group: "Programming & Tools",
    items: ["Python", "Java", "Git", "GitHub", "VS Code"],
  },
  {
    group: "Areas of Interest",
    items: [
      "Retrieval-Augmented Generation (RAG)",
      "AI-powered applications",
      "Testing & debugging",
      "AWS fundamentals",
    ],
  },
];

const projects = [
  {
    number: "01",
    type: "Full-stack web application · BCA project",
    title: "PITSTOP",
    subtitle: "Vehicle repair and assistance platform",
    description:
      "A vehicle service platform concept connecting customers with mechanics. Customers can submit vehicle issues and images, while mechanics can review requests and manage service progress.",
    features: [
      "Customer and mechanic workflows",
      "Vehicle issue submission with image upload",
      "Service status and history",
      "Feedback and review flow",
    ],
    stack: ["React.js", "Node.js", "MongoDB", "JWT", "Material UI"],
    mark: "P",
    theme: "violet",
  },
  {
    number: "02",
    type: "MSc dissertation · AI web application",
    title: "AI Student Assistant",
    subtitle: "RAG-based student question-answering website",
    description:
      "A web-based student assistant built around Retrieval-Augmented Generation (RAG), designed to help students find answers grounded in relevant information rather than relying only on general model knowledge.",
    features: [
      "Retrieval-grounded question answering",
      "Student-focused information support",
      "Web application interface",
      "Academic dissertation project",
    ],
    stack: ["RAG", "React / Web technologies", "AI integration"],
    mark: "AI",
    theme: "cyan",
  },
];

function Icon({ name, size = 18 }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };
  const paths = {
    arrow: (
      <>
        <path d="M7 17 17 7" />
        <path d="M7 7h10v10" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    pin: (
      <>
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    code: (
      <>
        <path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 4l-4 16" />
      </>
    ),
    menu: (
      <>
        <path d="M4 7h16M4 12h16M4 17h16" />
      </>
    ),
    close: (
      <>
        <path d="m6 6 12 12M18 6 6 18" />
      </>
    ),
    grad: (
      <>
        <path d="m2 10 10-5 10 5-10 5-10-5Z" />
        <path d="M6 12v5c3 3 9 3 12 0v-5M22 10v6" />
      </>
    ),
    briefcase: (
      <>
        <rect x="3" y="7" width="18" height="14" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2" />
      </>
    ),
    github: (
      <>
        <path d="M9 19c-4 1.3-4-2-5-2.5M14 21v-3.2a2.8 2.8 0 0 0-.8-2.2c2.7-.3 5.5-1.3 5.5-6A4.7 4.7 0 0 0 17.4 6a4.3 4.3 0 0 0-.1-3s-1-.3-3.3 1.3a11.4 11.4 0 0 0-6 0C5.7 2.7 4.7 3 4.7 3a4.3 4.3 0 0 0-.1 3 4.7 4.7 0 0 0-1.3 3.6c0 4.7 2.8 5.7 5.5 6A2.8 2.8 0 0 0 8 17.8V21" />
      </>
    ),
    linkedin: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M8 10v7M8 7h.01M12 17v-4a3 3 0 0 1 6 0v4M12 10v7" />
      </>
    ),
  };
  return <svg {...common}>{paths[name]}</svg>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const nav = [
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Verbal intro", "#introduction"],
    ["Education", "#education"],
    ["Contact", "#contact"],
  ];

  return (
    <div className="site-shell">
      <header className="header">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">M</span>
          <span>
            MEETKUMAR<span className="brand-dot">.</span>
          </span>
        </a>
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          <Icon name={menuOpen ? "close" : "menu"} />
        </button>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          {nav.map(([label, href]) => (
            <a key={label} href={href} onClick={closeMenu}>
              {label}
            </a>
          ))}
          <a className="nav-cta" href="mailto:meetvyas01@gmail.com">
            Let's talk <Icon name="arrow" size={15} />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="status-dot" /> GRADUATE SOFTWARE & IT
              PROFESSIONAL
            </div>
            <h1>
              Building useful
              <br />
              <span className="gradient-text">digital experiences.</span>
            </h1>
            <p className="hero-lead">
              I'm Meetkumar Vyas, a Computer Science postgraduate based in
              London, interested in building web applications and practical
              AI-powered solutions.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work <Icon name="arrow" size={16} />
              </a>
              <a
                className="button button-quiet"
                href="/Meetkumar-Vyas-CV.pdf"
                download
              >
                <Icon name="arrow" size={16} /> Download CV
              </a>
              <a
                className="button button-quiet"
                href="mailto:meetvyas01@gmail.com"
              >
                <Icon name="mail" size={16} /> Get in touch
              </a>
            </div>
            <div className="hero-meta">
              <span>
                <Icon name="pin" size={15} /> London, UK
              </span>
              <span className="meta-divider" />
              <span>Open to graduate & junior opportunities</span>
            </div>
            <div className="hero-social">
              <a
                href="https://www.linkedin.com/in/meet-vyas-a90477250"
                target="_blank"
                rel="noreferrer"
              >
                <Icon name="linkedin" size={16} /> LinkedIn
              </a>
              <a
                href="https://github.com/meetvyas001"
                target="_blank"
                rel="noreferrer"
              >
                <Icon name="github" size={16} /> GitHub
              </a>
            </div>
          </div>
          <div className="hero-visual" aria-label="Developer profile graphic">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="profile-card">
              <div className="profile-top">
                <span className="window-dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="profile-label">PROFILE / 2026</span>
              </div>
              <div className="avatar">
                MV<span className="avatar-spark">✦</span>
              </div>
              <div className="profile-name">Meetkumar Vyas</div>
              <div className="profile-role">Software Developer</div>
              <div className="profile-rule" />
              <div className="profile-stat">
                <span>FOCUS</span>
                <strong>Web · AI · Software</strong>
              </div>
              <div className="profile-stat">
                <span>BASED IN</span>
                <strong>London, United Kingdom</strong>
              </div>
              <div className="code-chip">
                <span className="code-green">const</span>{" "}
                <span className="code-blue">ideas</span> ={" "}
                <span className="code-pink">build()</span>;
              </div>
            </div>
            <div className="float-tag tag-top">{"</>"} React & web</div>
            <div className="float-tag tag-bottom">
              <span className="tag-pulse" /> Learning. Building. Improving.
            </div>
          </div>
          <a href="#about" className="scroll-cue">
            SCROLL TO EXPLORE <span />
          </a>
        </section>

        <section className="intro-strip">
          <div className="section-wrap strip-inner">
            <span>CURIOUS BY NATURE</span>
            <b>Thoughtful interfaces</b>
            <i>✳</i>
            <b>Practical problem-solving</b>
            <i>✳</i>
            <b>Continuous learning</b>
          </div>
        </section>

        <section className="section section-wrap" id="about">
          <div className="section-kicker">01 / ABOUT</div>
          <div className="section-heading-row">
            <h2>
              A little about
              <br />
              <span className="muted-heading">what I do.</span>
            </h2>
            <div className="about-copy">
              <p>
                I recently completed an MSc in Computer Science at Ravensbourne
                University London. I enjoy turning ideas into clear, useful
                software experiences, with an interest in full-stack development
                and AI applications.
              </p>
              <p>
                My academic projects have given me experience working across
                frontend interfaces, backend services, databases and application
                workflows. I'm now looking for an opportunity to keep learning
                and contribute to a development team.
              </p>
            </div>
          </div>
          <div className="career-objective">
            <span className="fact-label">CAREER OBJECTIVE</span>
            <p>
              Open to Graduate, Junior and entry-level IT/software opportunities
              across London and the UK.
            </p>
          </div>
          <div className="about-facts">
            <div>
              <span className="fact-label">01</span>
              <strong>Full-stack foundations</strong>
              <p>Frontend, backend and database concepts.</p>
            </div>
            <div>
              <span className="fact-label">02</span>
              <strong>AI application interest</strong>
              <p>Exploring retrieval-grounded student support.</p>
            </div>
            <div>
              <span className="fact-label">03</span>
              <strong>Growth mindset</strong>
              <p>Ready to learn, collaborate and improve.</p>
            </div>
          </div>
        </section>

        <section className="section section-alt" id="skills">
          <div className="section-wrap">
            <div className="section-kicker">02 / SKILLS</div>
            <div className="section-heading-row">
              <h2>
                Tools I work
                <br />
                <span className="muted-heading">with.</span>
              </h2>
              <p className="section-intro">
                A growing toolkit developed through academic work, hands-on
                projects and independent learning.
              </p>
            </div>
            <div className="skills-grid">
              {skills.map((group, i) => (
                <article className="skill-card" key={group.group}>
                  <div className="skill-card-top">
                    <span>0{i + 1}</span>
                    <Icon name="code" size={19} />
                  </div>
                  <h3>{group.group}</h3>
                  <div className="skill-tags">
                    {group.items.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-wrap" id="projects">
          <div className="section-kicker">03 / SELECTED WORK</div>
          <div className="section-heading-row">
            <h2>
              Projects with
              <br />
              <span className="muted-heading">a purpose.</span>
            </h2>
            <p className="section-intro">
              A selection of academic projects that reflect my interests in web
              development and AI-powered applications.
            </p>
          </div>
          <div className="projects-list">
            {projects.map((project) => (
              <article
                className={`project-card ${project.theme}`}
                key={project.number}
              >
                <div className="project-visual">
                  <div className="project-number">
                    {project.number} / PROJECT
                  </div>
                  <div className="project-monogram">{project.mark}</div>
                  <div className="project-visual-caption">{project.title}</div>
                  <div className="visual-orb" />
                </div>
                <div className="project-content">
                  <div className="project-type">{project.type}</div>
                  <h3>{project.title}</h3>
                  <h4>{project.subtitle}</h4>
                  <p>{project.description}</p>
                  <div className="feature-list">
                    {project.features.map((feature) => (
                      <span key={feature}>
                        <i />
                        {feature}
                      </span>
                    ))}
                  </div>
                  <div className="stack-list">
                    {project.stack.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                  <div className="project-case">
                    <strong>Project focus</strong>
                    <p>
                      {project.title === "PITSTOP"
                        ? "Designed around the service journey between a customer reporting a vehicle issue and a mechanic reviewing and progressing the request."
                        : "Explored how retrieval can connect student questions with relevant source information to support more grounded answers."}
                    </p>
                    <strong>My learning</strong>
                    <p>
                      {project.title === "PITSTOP"
                        ? "Worked with full-stack application concepts, user workflows, authentication, image submission and database-backed service records."
                        : "Developed an understanding of RAG-based application design and how a focused web interface can make AI assistance useful to students."}
                    </p>
                  </div>
                  <div className="project-actions">
                    <a
                      className="text-link"
                      href="https://github.com/meetvyas001"
                      target="_blank"
                      rel="noreferrer"
                    >
                      GitHub profile <Icon name="arrow" size={14} />
                    </a>
                    <span className="demo-unavailable">
                      Live demo: not currently published
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section section-wrap" id="introduction">
          <div className="section-kicker">04 / VERBAL INTRODUCTION</div>
          <div className="section-heading-row">
            <h2>
              My introduction,
              <br />
              <span className="muted-heading">in my own words.</span>
            </h2>
            <p className="section-intro">
              A short introduction you can use when speaking with recruiters or
              at interviews.
            </p>
          </div>
          <div className="verbal-card">
            <span className="contact-overline">30-SECOND INTRODUCTION</span>
            <p>
              “Hello, I'm Meetkumar Vyas. I recently completed my MSc in
              Computer Science at Ravensbourne University London. I have worked
              on academic projects including PITSTOP, a vehicle repair platform,
              and an AI Student Assistant using a Retrieval-Augmented Generation
              approach. My interests include React, Node.js, databases and
              AI-powered applications. I'm now looking for a graduate or junior
              software opportunity where I can contribute, keep learning and
              develop as a software professional.”
            </p>
            <button
              className="copy-intro"
              onClick={() =>
                navigator.clipboard?.writeText(
                  "Hello, I'm Meetkumar Vyas. I recently completed my MSc in Computer Science at Ravensbourne University London. I have worked on academic projects including PITSTOP, a vehicle repair platform, and an AI Student Assistant using a Retrieval-Augmented Generation approach. My interests include React, Node.js, databases and AI-powered applications. I'm now looking for a graduate or junior software opportunity where I can contribute, keep learning and develop as a software professional.",
                )
              }
            >
              Copy introduction
            </button>
          </div>
        </section>

        <section className="section section-alt" id="education">
          <div className="section-wrap">
            <div className="section-kicker">05 / EDUCATION</div>
            <div className="section-heading-row">
              <h2>
                Learning is
                <br />
                <span className="muted-heading">ongoing.</span>
              </h2>
              <p className="section-intro">
                My academic background has built a foundation in computing,
                software development and problem-solving.
              </p>
            </div>
            <div className="education-card">
              <div className="edu-icon">
                <Icon name="grad" size={25} />
              </div>
              <div className="edu-main">
                <span className="edu-label">POSTGRADUATE</span>
                <h3>MSc Computer Science</h3>
                <p>Ravensbourne University London</p>
                <span className="edu-detail">
                  Completed · Dissertation: RAG-based AI Student Assistant
                </span>
              </div>
              <div className="edu-side">United Kingdom</div>
            </div>
            <div className="education-card">
              <div className="edu-icon">
                <Icon name="grad" size={25} />
              </div>
              <div className="edu-main">
                <span className="edu-label">UNDERGRADUATE</span>
                <h3>Bachelor of Computer Applications (BCA)</h3>
                <p>GLS University India</p>
                <span className="edu-detail">
                  Academic project: PITSTOP vehicle repair platform
                </span>
              </div>
              <div className="edu-side">India</div>
            </div>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="section-kicker">06 / CONTACT</div>
          <div className="contact-panel">
            <div>
              <span className="contact-overline">HAVE AN OPPORTUNITY?</span>
              <h2>
                Let's build
                <br />
                <span className="gradient-text">something useful.</span>
              </h2>
              <p>
                I'm open to graduate, junior and entry-level IT/software
                opportunities across London and the UK.
              </p>
            </div>
            <div className="contact-links">
              <a href="/Meetkumar-Vyas-CV.pdf" download>
                <span className="contact-icon">
                  <Icon name="arrow" />
                </span>
                <span>
                  <small>CURRICULUM VITAE</small>
                  <strong>Download CV (PDF)</strong>
                </span>
                <Icon name="arrow" />
              </a>
              <a href="mailto:meetvyas01@gmail.com">
                <span className="contact-icon">
                  <Icon name="mail" />
                </span>
                <span>
                  <small>EMAIL</small>
                  <strong>meetvyas01@gmail.com</strong>
                </span>
                <Icon name="arrow" />
              </a>
              <a
                href="https://github.com/meetvyas001"
                target="_blank"
                rel="noreferrer"
              >
                <span className="contact-icon">
                  <Icon name="github" />
                </span>
                <span>
                  <small>GITHUB</small>
                  <strong>github.com/meetvyas001</strong>
                </span>
                <Icon name="arrow" />
              </a>
              <a
                href="https://www.linkedin.com/in/meet-vyas-a90477250"
                target="_blank"
                rel="noreferrer"
              >
                <Icon name="linkedin" /> LinkedIn
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer section-wrap">
        <a className="brand" href="#home">
          <span className="brand-mark">M</span>
          <span>
            MEETKUMAR<span className="brand-dot">.</span>
          </span>
        </a>
        <span>Designed & built with care · © 2026 Meetkumar Vyas</span>
        <a href="#home" className="back-top">
          BACK TO TOP ↑
        </a>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
