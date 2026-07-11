import { useEffect, useRef, useState } from "react";

const LINKS = {
  email: "farhanali510594@gmail.com",
  phone: "+92 355 4446837",
  github: "https://github.com/Farhanbuilds88",
  linkedin: "https://www.linkedin.com/in/farhan-ali-014444337/",
  cv: "/Farhan_Ali_CV.pdf",
  photo: "/profile.jpg",
};

/* Fades an element up into view the first time it scrolls into the viewport. */
function Reveal({ as: Tag = "div", className = "", children, ...rest }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={`reveal ${visible ? "in-view" : ""} ${className}`} {...rest}>
      {children}
    </Tag>
  );
}

function SignalTrace() {
  return (
    <div className="trace-wrap" aria-hidden="true">
      <svg viewBox="0 0 1000 90" preserveAspectRatio="none">
        <path
          className="trace-base"
          d="M0,45 L120,45 L145,45 L160,15 L180,75 L200,45 L260,45 L280,45 L300,25 L315,65 L335,45 L1000,45"
        />
        <path
          className="trace-line"
          d="M0,45 L120,45 L145,45 L160,15 L180,75 L200,45 L260,45 L280,45 L300,25 L315,65 L335,45 L1000,45"
        />
        <path
          className="trace-line trace-2"
          d="M0,60 L400,60 L420,60 L440,30 L455,80 L470,60 L1000,60"
        />
      </svg>
    </div>
  );
}

const NAV = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="wrap">
        <a href="#top" className="logo">
          farhan<span>.ali</span>
        </a>
        <nav
          className="nav-links"
          style={
            open
              ? {
                  display: "flex",
                  position: "absolute",
                  top: 68,
                  right: 32,
                  background: "var(--card)",
                  border: "1px solid var(--line)",
                  borderRadius: 8,
                  padding: 16,
                  flexDirection: "column",
                  alignItems: "flex-start",
                }
              : undefined
          }
        >
          {NAV.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)}>
              {n.label}
            </a>
          ))}
        </nav>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <a className="nav-cta" href={LINKS.cv} target="_blank" rel="noopener noreferrer">
            Download CV
          </a>
          <button
            className="nav-toggle"
            aria-label="Toggle navigation"
            onClick={() => setOpen((o) => !o)}
            style={{ display: "none", background: "none", border: "1px solid var(--line)", borderRadius: 4, padding: "6px 10px", fontFamily: "var(--font-mono)", color: "var(--ink)" }}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="hero" style={{ borderTop: "none" }}>
      <div className="wrap hero-grid">
        <div>
          <div className="hero-kicker">Available for AI/ML and data science internships </div>
          <h1>
            Building systems that <em>detect, learn,</em> and explain themselves.
          </h1>
          <p className="hero-sub">
            I'm Farhan Ali, a Computer Science student in Islamabad specializing in applied
            machine learning and security-aware monitoring systems — from anomaly detection
            models to the infrastructure that surfaces them in real time.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">View projects</a>
            <a className="btn btn-ghost" href="#contact">Get in touch</a>
          </div>
          <SignalTrace />
        </div>
        <div className="hero-photo-wrap">
          <div className="hero-photo-ring" />
          <div className="hero-photo">
            <img src={LINKS.photo} alt="Portrait of Farhan Ali" />
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about">
      <div className="wrap about-grid">
        <Reveal className="about-text">
          <span className="eyebrow">About</span>
          <h2 style={{ marginTop: 10, marginBottom: 20 }}> Computer science student who builds toward production, not just accuracy scores</h2>
          <p>
            I'm a 6th-semester BS Computer Science student at Air University Islamabad,
            focused on AI, machine learning, and data science. Most of my recent work sits at
            the intersection of deep learning and systems engineering — training models is
            only half the job; the other half is getting them into a pipeline someone can
            actually rely on.
          </p>
          <p>
            My final year project, InfraSentinel, reflects that: an AI-augmented monitoring
            platform that combines an LSTM-Autoencoder anomaly detector with a custom-built
            SIEM correlation engine and a RAG layer that explains what the system flags and
            why. Outside of coursework, I completed an AI internship at CodeAlpha and gave a
            talk introducing AI concepts in my home village.
          </p>
        </Reveal>
        <Reveal as="dl" className="fact-list" style={{ transitionDelay: "0.1s" }}>
          <div className="fact-item">
            <dt>Based in</dt>
            <dd>Islamabad, Pakistan</dd>
          </div>
          <div className="fact-item">
            <dt>Education</dt>
            <dd>BS Computer Science, Air University Islamabad (2023 – 2027)</dd>
          </div>
          <div className="fact-item">
            <dt>Focus areas</dt>
            <dd>Applied ML, anomaly detection, RAG systems, full-stack AI tooling</dd>
          </div>
          <div className="fact-item">
            <dt>Core stack</dt>
            <dd>Python · React · FastAPI · PostgreSQL</dd>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const PROJECTS = [
  {
    tag: "Security · AI Systems",
    title: "InfraSentinel",
    desc: "AI-augmented, centralized platform for multi-server infrastructure monitoring and security. Python collection agents feed a FastAPI backend, where an LSTM-Autoencoder flags anomalies, a custom SIEM engine correlates them into incidents, and a RAG layer explains each finding in plain language on a React/Chart.js dashboard.",
    stack: ["Python", "FastAPI", "PostgreSQL", "LSTM", "RAG", "React", "Chart.js"],
    featured: true,
  },
  {
    tag: "Security · Data Science",
    title: "Cybersecurity Log Analytics Platform",
    desc: "Log analytics pipeline built on the CICIDS2018 dataset, combining rule-based detection with Random Forest and XGBoost classifiers, plus anomaly detection via Isolation Forest, DBSCAN, Z-Score, and IQR methods, and a composite risk-scoring layer.",
    stack: ["Python", "Scikit-learn", "XGBoost", "Pandas"],
  },
  {
    tag: "Computer Vision",
    title: "Brain Tumor Segmentation in MRI",
    desc: "Dual-pipeline MRI segmentation system using CLAHE contrast enhancement and hybrid thresholding, reaching 80.6% accuracy on tumor cases and 88.8% on healthy cases.",
    stack: ["Python", "OpenCV", "NumPy", "SciPy"],
  },
  {
    tag: "Full-Stack",
    title: "E-Commerce Database System",
    desc: "A Flask and PostgreSQL storefront with a dark-themed admin panel, full CRUD operations, and session-based authentication for managing products and orders.",
    stack: ["Flask", "PostgreSQL", "JavaScript"],
  },
  {
    tag: "Machine Learning",
    title: "Energy Consumption Prediction",
    desc: "Regression model forecasting household appliance energy usage, covering preprocessing, exploratory analysis, feature selection, and evaluation end to end.",
    stack: ["Python", "Scikit-learn", "Pandas", "Matplotlib"],
  },
  {
    tag: "AI Tooling",
    title: "RAG-Based Q&A System",
    desc: "A retrieval-augmented generation pipeline that grounds model answers in a custom document set, later adapted into InfraSentinel's explanation layer.",
    stack: ["Python", "RAG", "Vector Search"],
  },
];

function Projects() {
  return (
    <section id="projects">
      <div className="wrap">
        <Reveal className="section-head">
          <span className="eyebrow">Projects</span>
          <h2>Selected work</h2>
        </Reveal>
        <div className="project-grid">
          {PROJECTS.map((p, i) =>
            p.featured ? (
              <Reveal as="article" key={p.title} className="project-card featured">
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  <span className="project-tag">{p.tag}</span>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                  <div className="stack-row">
                    {p.stack.map((s) => (
                      <span key={s} className="chip">{s}</span>
                    ))}
                  </div>
                </div>
                <div className="featured-metrics">
                  <div>
                    <div className="metric-num">7</div>
                    <div className="metric-label">System layers</div>
                  </div>
                  <div>
                    <div className="metric-num">3</div>
                    <div className="metric-label">Person team, cross-functional FYP</div>
                  </div>
                  <div>
                    <div className="metric-num">RAG</div>
                    <div className="metric-label">Explains every flagged anomaly</div>
                  </div>
                </div>
              </Reveal>
            ) : (
              <Reveal as="article" key={p.title} className="project-card" style={{ transitionDelay: `${(i % 3) * 0.08}s` }}>
                <span className="project-tag">{p.tag}</span>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <div className="stack-row">
                  {p.stack.map((s) => (
                    <span key={s} className="chip">{s}</span>
                  ))}
                </div>
              </Reveal>
            )
          )}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  const items = [
    {
      date: "Apr 2026 – May 2026",
      title: "Artificial Intelligence Intern",
      org: "CodeAlpha · Remote",
      desc: "Worked on AI and machine learning projects in Python, covering data preparation, model training, and evaluation using common ML libraries.",
    },
    {
      date: "2023 – Expected 2027",
      title: "BS Computer Science",
      org: "Air University, Islamabad",
      desc: "Focused coursework in AI, machine learning, and data science; currently completing a final year project on AI-driven infrastructure security.",
    },
    {
      date: "Completed 2022",
      title: "FSc (ICS)",
      org: "Pakistan",
      desc: "Intermediate studies in Computer Science, building the foundation for a CS degree.",
    },
  ];
  return (
    <section id="experience">
      <div className="wrap">
        <Reveal className="section-head">
          <span className="eyebrow">Experience &amp; Education</span>
          <h2>Where I've worked and studied</h2>
        </Reveal>
        <div className="timeline">
          {items.map((it, i) => (
            <Reveal as="div" key={it.title} className="timeline-item" style={{ transitionDelay: `${i * 0.1}s` }}>
              <span className="timeline-date">{it.date}</span>
              <h3>{it.title}</h3>
              <span className="timeline-org">{it.org}</span>
              <p>{it.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const SKILLS = {
  Languages: ["Python", "JavaScript", "HTML / CSS", "React"],
  "Machine Learning": ["Linear / Logistic Regression", "Decision Trees & Random Forest", "KNN & SVM", "Model Evaluation"],
  "Deep Learning": ["Neural Networks", "CNNs", "LSTM", "Deep Learning Fundamentals"],
  "Tools & Data": ["NumPy · Pandas · Matplotlib", "Scikit-learn", "Git & GitHub", "n8n (basics)"],
};

function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <Reveal className="section-head">
          <span className="eyebrow">Skills</span>
          <h2>What I work with</h2>
        </Reveal>
        <div className="skills-grid">
          {Object.entries(SKILLS).map(([group, items], i) => (
            <Reveal as="div" key={group} className="skill-group" style={{ transitionDelay: `${i * 0.08}s` }}>
              <h3>{group}</h3>
              <ul>
                {items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const CERTS = [
  { title: "Machine Learning with Python", issuer: "Coursera", date: "2026" },
  { title: "Cybersecurity Foundations", issuer: "Coursera", date: "2025" },
  { title: "Data Science with Python", issuer: "Coursera", date: "2025" },
  { title: "Frontend Web Development", issuer: "Udemy", date: "2024" },
];

function Certifications() {
  return (
    <section id="certifications">
      <div className="wrap">
        <Reveal className="section-head">
          <span className="eyebrow">Certifications</span>
          <h2>Licenses &amp; certifications</h2>
        </Reveal>
        <Reveal as="div" className="cert-list" style={{ transitionDelay: "0.1s" }}>
          {CERTS.map((c) => (
            <div key={c.title} className="cert-item">
              <div>
                <h3>{c.title}</h3>
                <span className="cert-issuer">{c.issuer}</span>
              </div>
              <span>{c.date}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="wrap contact-grid">
        <Reveal>
          <span className="eyebrow">Contact</span>
          <h2 style={{ marginTop: 10 }}>Let's talk about an opportunity, a project, or both.</h2>
        </Reveal>
        <Reveal as="div" className="contact-links" style={{ transitionDelay: "0.1s" }}>
          <a className="contact-link" href={`mailto:${LINKS.email}`}>
            <span>Email</span>
            <span>{LINKS.email}</span>
          </a>
          <a className="contact-link" href={`tel:${LINKS.phone.replace(/\s/g, "")}`}>
            <span>Phone</span>
            <span>{LINKS.phone}</span>
          </a>
          <a className="contact-link" href={LINKS.github} target="_blank" rel="noopener noreferrer">
            <span>GitHub</span>
            <span>Farhanbuilds88</span>
          </a>
          <a className="contact-link" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">
            <span>LinkedIn</span>
            <span>farhan-ali-014444337</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <div className="wrap">
        <span>© {new Date().getFullYear()} Farhan Ali</span>
        <span>Islamabad, Pakistan</span>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <Hero />
      <About />
      <Projects />
      <Experience />
      <Skills />
      <Certifications />
      <Contact />
      <Footer />
    </>
  );
}
