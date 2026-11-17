import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  BriefcaseBusiness,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import SiteHeader from './components/SiteHeader';
import ResumeAction from './components/ResumeAction';
import SectionTitle from './components/SectionTitle';
import { navItems, projects, skillGroups } from './data';
import type { Project } from './data';

const socialLinks = {
  github: 'https://github.com/RoshanSharmaCode',
  linkedin: 'https://www.linkedin.com/in/roshansharma9379/',
  email: 'mailto:roshansharma9379@gmail.com',
};

function ProjectEntry({ project }: { project: Project }) {
  const [screenshotSource, setScreenshotSource] = useState(project.storageScreenshot ?? project.screenshot ?? '');
  return (
    <article className={`project-entry${project.screenshot ? '' : ' project-entry--text-only'}`}>
      <div className="project-entry__content">
        <div className="project-entry__meta">
          <span className="project-entry__number">{project.number}</span>
          <span>{project.discipline}</span>
        </div>
        <h3 className="project-entry__title">
          {project.title}
          <span>{project.subtitle}</span>
        </h3>
        <p className="project-entry__description">{project.description}</p>
        <ul className="feature-list">
          {project.features.map((feature) => <li key={feature}>{feature}</li>)}
        </ul>
        <div className="technology-list" aria-label={`${project.title} technologies`}>
          {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
        </div>
        <div className="project-entry__links">
          <a href={project.repository} target="_blank" rel="noreferrer">
            <Github size={16} aria-hidden="true" />
            Source code
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <a href={project.demo} target="_blank" rel="noreferrer">
            Live demo
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
      {project.screenshot ? (
        <a
          className="project-entry__image-link"
          href={project.demo}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open ${project.title} live demo`}
        >
          <img
            className="project-entry__image"
            src={screenshotSource}
            alt={project.screenshotAlt ?? `Screenshot of ${project.title} from its live demo.`}
            loading="lazy"
            decoding="async"
            onError={() => {
              if (project.screenshot && screenshotSource !== project.screenshot) {
                setScreenshotSource(project.screenshot);
              }
            }}
          />
          <span className="image-caption">Live demo capture <ArrowUpRight size={13} aria-hidden="true" /></span>
        </a>
      ) : null}
    </article>
  );
}

export default function App() {
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const targets = navItems
      .map((item) => document.getElementById(item.id))
      .filter((element): element is HTMLElement => element !== null);

    let frame = 0;
    const updateActiveSection = () => {
      frame = 0;
      const atPageBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const activeTarget = atPageBottom
        ? targets.at(-1)
        : [...targets].reverse().find((target) => target.getBoundingClientRect().top <= window.innerHeight * 0.3);
      const nextActiveId = activeTarget?.id ?? targets[0]?.id ?? 'home';
      setActiveId((currentId) => currentId === nextActiveId ? currentId : nextActiveId);
    };

    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader activeId={activeId} />

      <main id="main-content" className="site-shell mx-auto max-w-[1200px] px-5 md:px-8">
        <section className="hero-section" id="home" aria-labelledby="hero-title">
          <div className="hero-section__main">
            <p className="eyebrow hero-section__eyebrow">Developer portfolio <span>·</span> Bengaluru, India</p>
            <h1 id="hero-title">Roshan Sharma</h1>
            <p className="hero-section__role">Backend-Focused Full Stack Developer</p>
            <p className="hero-section__lead">Building web applications, with a focus on backend engineering.</p>
            <p className="hero-section__body">
              I'm a developer interested in building reliable backend systems, designing REST APIs,
              working with databases, and developing complete web applications.
            </p>
            <div className="hero-actions">
              <a className="button button--primary" href="#projects">
                View projects <ArrowDown size={16} aria-hidden="true" />
              </a>
              <ResumeAction />
              <a className="button button--text" href="#contact">Contact me <ArrowUpRight size={16} aria-hidden="true" /></a>
            </div>
            <div className="hero-socials" aria-label="Social profiles">
              <a href={socialLinks.github} target="_blank" rel="noreferrer" aria-label="GitHub profile">
                <Github size={17} aria-hidden="true" /><span>GitHub</span><ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <a href={socialLinks.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
                <Linkedin size={17} aria-hidden="true" /><span>LinkedIn</span><ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>
          </div>

          <aside className="hero-aside" aria-label="Areas of interest">
            <p className="eyebrow">What I enjoy building</p>
            <ul>
              <li><span>01</span> REST APIs</li>
              <li><span>02</span> Authentication & access</li>
              <li><span>03</span> Data-backed applications</li>
              <li><span>04</span> Automated tests</li>
            </ul>
            <p className="hero-aside__note">Backend-first thinking, with the whole application in view.</p>
          </aside>
        </section>

        <section className="content-section about-section" id="about" aria-labelledby="about-title">
          <SectionTitle
              id="about-title"
              number="01"
              eyebrow="About"
            title="A practical interest in how the pieces fit together."
            description="Recent graduate, curious builder, and most at home where APIs, data and application behavior meet."
          />
          <div className="about-copy">
            <p>
              I'm a recent Information Science &amp; Engineering graduate from KNS Institute of Technology, Bengaluru.
              I enjoy working on the backend side of web development - designing APIs, managing databases,
              implementing authentication and authorization, and making applications work reliably.
            </p>
            <p>
              I've built projects involving recruitment workflows, restaurant reservations, financial management,
              and authentication systems using the MERN stack. Although backend engineering is my primary interest,
              I also enjoy working with React and understanding how frontend and backend systems connect.
            </p>
          </div>

          <div className="experience-block" id="experience" aria-labelledby="experience-title">
            <div className="experience-block__heading">
              <div>
                <p className="eyebrow">Experience &amp; education</p>
                <h3 id="experience-title">Learning by building and contributing.</h3>
              </div>
              <BriefcaseBusiness size={22} strokeWidth={1.5} aria-hidden="true" />
            </div>
            <article className="timeline-item">
              <div className="timeline-item__marker" aria-hidden="true" />
              <div className="timeline-item__body">
                <div className="timeline-item__topline">
                  <h4>Software Developer Intern <span>· MindMatrix.io</span></h4>
                  <span className="timeline-item__place">Bengaluru, Karnataka</span>
                </div>
                <p className="timeline-item__project">Project: Namma-Shaale - a React-based school asset management application.</p>
                <ul className="experience-list">
                  <li>Implemented asset registration, health checks, issue tracking and sharing workflows.</li>
                  <li>Built reusable React components and CRUD functionality; worked with client-side routing and application state.</li>
                  <li>Systematically tested the interface to identify and resolve UI and state-management bugs.</li>
                </ul>
              </div>
            </article>
            <article className="timeline-item timeline-item--education">
              <div className="timeline-item__marker" aria-hidden="true" />
              <div className="timeline-item__body">
                <div className="timeline-item__topline">
                  <h4>Bachelor of Engineering <span>· Information Science &amp; Engineering</span></h4>
                  <span className="timeline-item__place">2022–2026</span>
                </div>
                <p className="timeline-item__project">KNS Institute of Technology, Bengaluru</p>
              </div>
            </article>
          </div>
        </section>

        <section className="content-section skills-section" id="skills" aria-labelledby="skills-title">
          <SectionTitle
              id="skills-title"
              number="02"
              eyebrow="Skills"
            title="Tools I use to build complete applications."
            description="Grouped by where they fit in the work. No scores or proficiency bars."
          />
          <div className="skills-list">
            {skillGroups.map((group, index) => (
              <div className="skill-group" key={group.title}>
                <span className="skill-group__number">0{index + 1}</span>
                <h3>{group.title}</h3>
                <ul>
                  {group.skills.map((skill) => (
                    <li key={skill} className={skill.includes('learning') ? 'skill-learning' : undefined}>{skill}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="content-section projects-section" id="projects" aria-labelledby="projects-title">
          <SectionTitle
              id="projects-title"
              number="03"
              eyebrow="Selected projects"
            title="Applications with real workflows behind them."
            description="Full-stack work across finance, recruitment, reservations and authentication. Each link opens the original repository or live app."
          />
          <div className="project-list">
            {projects.map((project) => <ProjectEntry key={project.number} project={project} />)}
          </div>
        </section>

        <section className="content-section contact-section" id="contact" aria-labelledby="contact-title">
          <SectionTitle
              id="contact-title"
              number="04"
              eyebrow="Contact"
            title="Have an opportunity or project in mind?"
            description="Feel free to get in touch."
          />
          <div className="contact-grid">
            <a className="contact-email" href={socialLinks.email}>
              <span className="contact-email__icon"><Mail size={19} aria-hidden="true" /></span>
              <span><small>Email</small><strong>roshansharma9379@gmail.com</strong></span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <div className="contact-details">
              <a href={socialLinks.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} aria-hidden="true" /> LinkedIn <ArrowUpRight size={13} aria-hidden="true" /></a>
              <a href={socialLinks.github} target="_blank" rel="noreferrer"><Github size={16} aria-hidden="true" /> GitHub <ArrowUpRight size={13} aria-hidden="true" /></a>
              <p><MapPin size={16} aria-hidden="true" /> Bengaluru, Karnataka, India</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-shell site-footer__inner mx-auto max-w-[1200px] px-5 md:px-8">
          <a className="footer-brand" href="#home">
            <span className="brand__mark" aria-hidden="true">RS</span>
            <span><strong>Roshan Sharma</strong><small>Backend-Focused Full Stack Developer</small></span>
          </a>
          <div className="footer-links">
            <a href={socialLinks.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={socialLinks.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={socialLinks.email}>Email</a>
          </div>
          <p className="footer-year">© {new Date().getFullYear()} Roshan Sharma</p>
        </div>
      </footer>
    </>
  );
}
