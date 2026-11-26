import React from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight, Github, Linkedin, Mail, Code2, Layers3, ShoppingBag,
  BarChart3, Menu, ExternalLink
} from "lucide-react";
import "./styles.css";

// Darnel Walker — personal portfolio starter.
// Replace the sample project descriptions and links with your real work.

const skills = [
  "JavaScript", "TypeScript", "React", "Next.js", "Node.js",
  "Express.js", "HTML", "CSS", "PostgreSQL", "MongoDB",
  "Git", "Docker", "CI/CD"
];

const projects = [
  {
    number: "01",
    title: "E-commerce Platform",
    category: "Full-stack application",
    description:
      "A sample online store concept featuring product discovery, shopping cart flows, customer accounts, and order management.",
    stack: ["React", "Node.js", "PostgreSQL"],
    icon: ShoppingBag,
    github: "https://github.com/yourusername/your-ecommerce-project",
    demo: "https://example.com"
  },
  {
    number: "02",
    title: "Business Analytics Dashboard",
    category: "Dashboard & data visualization",
    description:
      "A sample dashboard concept for presenting business metrics, sales performance, and customer activity in one place.",
    stack: ["Next.js", "TypeScript", "Node.js"],
    icon: BarChart3,
    github: "https://github.com/yourusername/your-dashboard-project",
    demo: "https://example.com"
  },
  {
    number: "03",
    title: "Team Project Manager",
    category: "Productivity application",
    description:
      "A sample collaboration app concept for organizing projects, assigning tasks, and tracking team progress.",
    stack: ["React", "Express.js", "MongoDB"],
    icon: Layers3,
    github: "https://github.com/yourusername/your-project-manager",
    demo: "https://example.com"
  }
];

function App() {
  return (
    <div className="site-shell">
      <header className="header">
        <a className="brand" href="#home" aria-label="Darnel Walker home">DW<span>.</span></a>
        <nav className="nav" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="header-cta" href="#contact">Let's talk <ArrowUpRight size={16} /></a>
      </header>

      <main>
        <section className="hero section" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> OPEN TO PROFESSIONAL OPPORTUNITIES</div>
            <p className="intro">Hello, I'm</p>
            <h1>Darnel <span>Walker.</span></h1>
            <h2>Full-Stack Software Engineer</h2>
            <p className="hero-description">
              I build reliable, scalable web applications and thoughtful digital
              experiences. My work focuses on modern JavaScript technologies,
              frontend engineering, and backend development.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
              <a className="button button-secondary" href="#contact">Get in touch</a>
            </div>
            <div className="social-links">
              <a href="https://github.com/yourusername" target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a>
              <a href="https://www.linkedin.com/in/yourusername/" target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn</a>
              <a href="mailto:your.email@example.com"><Mail size={18} /> Email</a>
            </div>
          </div>
          <div className="hero-visual" aria-label="Decorative software code illustration">
            <div className="visual-glow" />
            <div className="code-card">
              <div className="code-top"><div><i /><i /><i /></div><span>developer.js</span></div>
              <pre><code><span className="code-purple">const</span> developer = {"{"}
{"\n"}  name: <span className="code-green">"Darnel Walker"</span>,
{"\n"}  role: <span className="code-green">"Software Engineer"</span>,
{"\n"}  skills: [
{"\n"}    <span className="code-green">"React"</span>,
{"\n"}    <span className="code-green">"Next.js"</span>,
{"\n"}    <span className="code-green">"Node.js"</span>
{"\n"}  ],
{"\n"}  passion: <span className="code-green">"Building useful things"</span>
{"\n"}{"}"};
{"\n\n"}<span className="code-purple">export default</span> developer;</code></pre>
            </div>
            <div className="floating-chip"><Code2 size={17} /> Building for the web</div>
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="section-label">01 / ABOUT</div>
          <div className="section-content">
            <h2>Engineering ideas<br /><span>into reality.</span></h2>
            <p className="large-copy">
              I'm a software engineer with experience building web applications
              and e-commerce solutions. I enjoy turning complex requirements into
              clean, maintainable software and collaborating with teams to deliver
              useful products.
            </p>
            <div className="about-facts">
              <div><strong>Full-stack</strong><span>Development focus</span></div>
              <div><strong>Web apps</strong><span>Product experience</span></div>
              <div><strong>Modern JS</strong><span>Core technology stack</span></div>
            </div>
            <p className="small-note">
              Update this section to accurately reflect your experience, industries,
              and measurable achievements.
            </p>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="section-label">02 / TOOLKIT</div>
          <div className="section-content">
            <h2>Technologies I <span>work with.</span></h2>
            <p className="section-intro">A selection of tools and technologies. Keep only the ones you can confidently discuss.</p>
            <div className="skills-grid">
              {skills.map((skill) => <div className="skill" key={skill}><Code2 size={16} />{skill}</div>)}
            </div>
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="section-label">03 / SELECTED WORK</div>
          <div className="section-content">
            <div className="projects-heading">
              <div>
                <h2>Featured <span>projects.</span></h2>
                <p className="section-intro">Replace these starter examples with your own completed projects.</p>
              </div>
              <a className="text-link" href="https://github.com/yourusername" target="_blank" rel="noreferrer">More on GitHub <ArrowUpRight size={16} /></a>
            </div>
            <div className="project-list">
              {projects.map((project) => {
                const Icon = project.icon;
                return (
                  <article className="project-card" key={project.number}>
                    <div className="project-number">{project.number}</div>
                    <div className="project-icon"><Icon size={26} /></div>
                    <div className="project-info">
                      <p className="project-category">{project.category}</p>
                      <h3>{project.title}</h3>
                      <p>{project.description}</p>
                      <div className="tag-list">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
                      <div className="project-links">
                        <a href={project.github} target="_blank" rel="noreferrer"><Github size={16} /> Source code <ExternalLink size={13} /></a>
                        <a href={project.demo} target="_blank" rel="noreferrer"><ExternalLink size={15} /> Live demo</a>
                      </div>
                    </div>
                    <ArrowUpRight className="project-arrow" size={22} />
                  </article>
                );
              })}
            </div>
            <div className="notice">
              <strong>Portfolio honesty note:</strong> The three projects above are illustrative placeholders,
              not claims that these applications have already been built. Replace them with real work before publishing.
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="section-label">04 / CONTACT</div>
          <div className="section-content contact-content">
            <p className="eyebrow">HAVE A PROJECT IN MIND?</p>
            <h2>Let's build something<br /><span>meaningful.</span></h2>
            <p className="section-intro">I'm happy to connect about software engineering opportunities, collaborations, and interesting projects.</p>
            <a className="button button-primary" href="mailto:your.email@example.com">Send me an email <ArrowUpRight size={17} /></a>
            <div className="contact-details">
              <span><Mail size={17} /> your.email@example.com</span>
              <a href="https://github.com/yourusername" target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
              <a href="https://www.linkedin.com/in/yourusername/" target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand" href="#home">DW<span>.</span></a>
        <p>© {new Date().getFullYear()} Darnel Walker. Built with React.</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
