import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Code2,
  Terminal, Layers3, Cpu, ExternalLink, Download, Sparkles, MapPin,
  GitBranch, Trophy, Braces, Database, MonitorSmartphone, Sun, Moon
} from "lucide-react";
import { profile, skills, projects, achievements } from "./data";
import CodingActivity from "./CodingActivity";
import ProjectDetail from "./ProjectDetail";
import { useCodolioData } from "./liveData";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

function SectionHeading({ eyebrow, title, note }) {
  return <motion.div className="section-heading" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }}>
    <span className="eyebrow">{eyebrow}</span>
    <h2>{title}<span className="dot">.</span></h2>
    {note && <p>{note}</p>}
  </motion.div>;
}

function CustomCursor() {
  const [point, setPoint] = useState({ x: -100, y: -100 });
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const move = e => { setPoint({ x: e.clientX, y: e.clientY }); setVisible(true); };
    const leave = () => setVisible(false);
    window.addEventListener("mousemove", move);
    document.addEventListener("mouseleave", leave);
    return () => { window.removeEventListener("mousemove", move); document.removeEventListener("mouseleave", leave); };
  }, []);
  return <div className={`custom-cursor ${visible ? "is-visible" : ""}`} style={{ transform: `translate3d(${point.x}px, ${point.y}px, 0)` }} />;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem("portfolio-theme") || "dark");
  const codolio = useCodolioData();
  const location = useLocation();
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);
  const nav = ["About", "Skills", "Projects", "Journey", "Profiles", "Activity", "Contact"];
  const closeMenu = () => setMenuOpen(false);
  if (location.pathname.startsWith("/projects/")) return <div className="app-shell"><ProjectDetail /></div>;

  return <div className="app-shell">
    <CustomCursor />
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="site-header">
      <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">K<span>.</span></span><span>KISHAN GUPTA</span></a>
      <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      <button className="theme-toggle" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label="Toggle light and dark theme" title="Toggle theme">{theme === "dark" ? <Sun size={16}/> : <Moon size={16}/>}</button>
      <nav className={menuOpen ? "nav-links open" : "nav-links"}>
        {nav.map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
        <a className="nav-cta" href={profile.resume} download><Download size={15}/> Resume</a>
      </nav>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div className="availability" variants={fadeUp}><span className="pulse" /> OPEN TO OPPORTUNITIES <span className="availability-line" /></motion.div>
            <motion.p className="hero-kicker" variants={fadeUp}>HELLO, WORLD! I'M</motion.p>
            <motion.h1 variants={fadeUp}>Kishan<br/><span>Gupta<span className="dot">.</span></span></motion.h1>
            <motion.div className="hero-role" variants={fadeUp}><span className="role-line" /> FULL STACK DEVELOPER</motion.div>
            <motion.p className="hero-description" variants={fadeUp}>I turn ideas into reliable digital experiences. I enjoy building full-stack products, exploring new technologies, and solving problems one commit at a time.</motion.p>
            <motion.div className="hero-actions" variants={fadeUp}>
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
              <a className="button button-ghost" href="#contact">Let's connect <Mail size={16}/></a>
            </motion.div>
            <motion.div className="hero-socials" variants={fadeUp}>
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a>
              <a href={profile.codolio} target="_blank" rel="noreferrer" aria-label="Codolio"><Code2/></a>
              {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a>}
              <span className="social-caption">FIND ME AROUND THE WEB</span>
            </motion.div>
          </motion.div>
        </div>
        <motion.div className="hero-visual" initial={{ opacity: 0, scale: .92, rotate: 2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: .8, delay: .2 }}>
          <div className="visual-orbit orbit-a" /><div className="visual-orbit orbit-b" />
          <div className="code-window">
            <div className="window-top"><div className="window-dots"><i/><i/><i/></div><span>kishan.dev — profile.js</span><span className="window-menu">•••</span></div>
            <div className="code-content">
              <div className="code-line"><span className="ln">01</span><span><b className="code-purple">const</b> <b className="code-blue">developer</b> = {'{'}</span></div>
              <div className="code-line indent"><span className="ln">02</span><span><i>name</i>: <em>"Kishan Gupta"</em>,</span></div>
              <div className="code-line indent"><span className="ln">03</span><span><i>role</i>: <em>"Full Stack Dev"</em>,</span></div>
              <div className="code-line indent"><span className="ln">04</span><span><i>passion</i>: <em>"Building things"</em>,</span></div>
              <div className="code-line indent"><span className="ln">05</span><span><i>learning</i>: <em>"Always"</em>,</span></div>
              <div className="code-line"><span className="ln">06</span><span>{'}'};</span></div>
              <div className="code-line spacer"><span className="ln">07</span><span /></div>
              <div className="code-line"><span className="ln">08</span><span><b className="code-purple">while</b> (alive) {'{'}</span></div>
              <div className="code-line indent"><span className="ln">09</span><span>code(); <span className="code-comment">// make it better</span></span></div>
              <div className="code-line"><span className="ln">10</span><span>{'}'}</span></div>
              <div className="terminal-cursor">▍</div>
            </div>
            <div className="window-footer"><span><span className="status-dot"/> READY TO BUILD</span><span>UTF-8 · JAVASCRIPT</span></div>
          </div>
          <div className="floating-chip chip-react"><Braces size={16}/> React.js</div>
          <div className="floating-chip chip-java"><Code2 size={16}/> Java · DSA</div>
          <div className="floating-chip chip-api"><Terminal size={16}/> API BUILDER</div>
          <div className="visual-caption">CREATIVE MIND. ENGINEERING LOGIC.</div>
        </motion.div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
      </section>

      <section className="section-wrap about-section" id="about">
        <SectionHeading eyebrow="01 / WHO I AM" title="A little about me" note="Curious by nature. Developer by choice."/>
        <div className="about-grid">
          <motion.div className="about-main panel" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <div className="panel-icon"><Sparkles size={20}/></div>
            <h3>Building useful things<br/>with <span>code & curiosity.</span></h3>
            <p>I'm a Computer Science and Engineering graduate-in-progress at Galgotias University, specializing in Full Stack Development. I enjoy taking a problem from an early idea to a working product — shaping the interface, building the backend, and connecting the pieces.</p>
            <p>My interests span web development, backend systems, data structures and algorithms, and practical AI-powered products. I believe the best way to learn is to build, ship, and improve.</p>
            <div className="location-line"><MapPin size={15}/> Based in India <span className="mini-divider"/> <span className="mono">OPEN TO LEARNING & COLLABORATION</span></div>
          </motion.div>
          <motion.div className="about-side" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <motion.div className="stat-card" variants={fadeUp}><span className="stat-value">{codolio.data ? codolio.data.solved.toLocaleString() : codolio.loading ? "…" : "—"}</span><span className="stat-label">PROBLEMS SOLVED</span><small>Live total from Codolio</small></motion.div>
            <motion.div className="stat-card stat-card-accent" variants={fadeUp}><span className="stat-value">02<span>nd</span></span><span className="stat-label">DEVFUSION CHALLENGE</span><small>Team Sudarshan · Galgotias</small></motion.div>
          </motion.div>
        </div>
      </section>

      <section className="section-wrap skills-section" id="skills">
        <SectionHeading eyebrow="02 / MY TOOLKIT" title="Skills & technologies" note="Tools I use to turn concepts into working software."/>
        <div className="skills-grid">
          {skills.map((group, i) => <motion.div className="skill-card" key={group.group} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <div className="skill-card-top"><span className="skill-index">0{i+1}</span><span className="skill-symbol">{[<Code2/>,<MonitorSmartphone/>,<Layers3/>,<Database/>,<Cpu/>][i]}</span></div>
            <h3>{group.group}</h3>
            <div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div>
          </motion.div>)}
        </div>
      </section>

      <section className="section-wrap projects-section" id="projects">
        <SectionHeading eyebrow="03 / SELECTED WORK" title="Things I've built" note="A few projects where ideas became real-world applications."/>
        <div className="projects-list">
          {projects.map((project, i) => <motion.article className={`project-card ${project.featured ? "featured" : ""}`} key={project.number} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .15 }}>
            <div className="project-number">{project.number}<span> / 04</span></div>
            <div className="project-info">
              <div className="project-category">{project.category}{project.featured && <span className="featured-label"><Sparkles size={12}/> FEATURED</span>}</div>
              <h3><Link to={`/projects/${project.slug}`}>{project.name} <ArrowUpRight size={16}/></Link></h3>
              <p>{project.description}</p>
              <ul>{project.highlights.map(item => <li key={item}>{item}</li>)}</ul>
              <div className="project-tags">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
              <div className="project-links"><Link to={`/projects/${project.slug}`}><ExternalLink size={15}/> Case study <ArrowUpRight size={14}/></Link>
                {project.github ? <a href={project.github} target="_blank" rel="noreferrer"><Github size={15}/> Source code <ArrowUpRight size={14}/></a> : <span className="link-placeholder">Add repository URL in src/data.js</span>}
                {project.demo && <a href={project.demo} target="_blank" rel="noreferrer"><ExternalLink size={15}/> Live project <ArrowUpRight size={14}/></a>}
              </div>
            </div>
            <div className="project-art"><div className="art-grid"/><div className="art-icon">{[<Braces/>,<Cpu/>,<MonitorSmartphone/>,<Layers3/>][i]}</div><span className="art-label">{["AI APPOINTMENT SYSTEM","DIGITAL TWIN","ONLINE STOREFRONT","STUDENT RECORDS"][i]}</span><span className="art-orbit"/></div>
          </motion.article>)}
        </div>
      </section>

      <section className="section-wrap journey-section" id="journey">
        <SectionHeading eyebrow="04 / THE JOURNEY" title="Education & milestones" note="The foundations behind the work."/>
        <div className="journey-grid">
          <div className="timeline">
            <div className="timeline-item"><span className="timeline-dot"/><span className="timeline-date">UNDERGRADUATE</span><h3>B.Tech — Computer Science & Engineering</h3><p>Galgotias University</p><small>Specialization: Full Stack Development</small></div>
            <div className="timeline-item"><span className="timeline-dot"/><span className="timeline-date">SCHOOL EDUCATION</span><h3>Class 10 & Class 12</h3><p>Jai Hind Mission Inter College, Jhansi</p></div>
          </div>
          <div className="achievement-card">
            <div className="achievement-heading"><Trophy size={19}/><span>ACHIEVEMENTS</span></div>
            <div className="achievement-row"><strong>{codolio.data ? codolio.data.solved.toLocaleString() : codolio.loading ? "…" : "—"}</strong><div><b>Problems solved</b><small>Live total from Codolio</small></div></div>
            {achievements.map(a => <div className="achievement-row" key={a.label}><strong>{a.value}</strong><div><b>{a.label}</b><small>{a.detail}</small></div></div>)}
            <div className="team-note"><GitBranch size={16}/><span><b>Team Sudarshan</b> · Frontend Developer · DevFusion Full Stack Application Development Challenge · 2nd place</span></div>
          </div>
        </div>
      </section>

      <CodingActivity />

      <section className="section-wrap profiles-section" id="profiles">
        <SectionHeading eyebrow="05 / FIND ME ONLINE" title="Coding profiles" note="Follow my learning, problem-solving, and development journey."/>
        <div className="profiles-grid">
          <a className="profile-card" href={profile.leetcode} target="_blank" rel="noreferrer"><div className="profile-card-icon leetcode-icon"><Code2/></div><div><span className="profile-type">PROBLEM SOLVING</span><h3>LeetCode</h3><p>Java & DSA practice</p></div><ArrowUpRight className="profile-arrow"/></a>
          <a className="profile-card" href={profile.github} target="_blank" rel="noreferrer"><div className="profile-card-icon github-icon"><Github/></div><div><span className="profile-type">OPEN SOURCE & PROJECTS</span><h3>GitHub</h3><p>Kishan-2288 · Repositories & code</p></div><ArrowUpRight className="profile-arrow"/></a>
          <a className="profile-card" href={profile.codolio} target="_blank" rel="noreferrer"><div className="profile-card-icon codolio-icon"><Braces/></div><div><span className="profile-type">CODING DASHBOARD</span><h3>Codolio</h3><p>Kishan01 · Coding profile</p></div><ArrowUpRight className="profile-arrow"/></a>
        </div>
        <p className="profile-hint">Solved problem totals are fetched live from the <a href={profile.codolio} target="_blank" rel="noreferrer">Codolio profile</a>.</p>
      </section>

      <section className="section-wrap contact-section" id="contact">
        <div className="contact-panel">
          <div className="contact-glow"/>
          <span className="eyebrow">06 / WHAT'S NEXT?</span>
          <h2>Have an idea?<br/><span>Let's build it.</span></h2>
          <p>I'm always interested in meaningful projects, new opportunities, and conversations with people who love building things.</p>
          <div className="contact-actions">
            <a className="button button-primary" href={`mailto:${profile.email}?subject=Let's%20connect`}><Mail size={17}/> Get in touch <ArrowUpRight size={16}/></a>
            <a className="button button-ghost" href={profile.resume} download><Download size={16}/> Download resume</a>
          </div>
          <div className="contact-bottom"><span><MapPin size={14}/> INDIA</span><span>LET'S MAKE SOMETHING MATTER.</span></div>
        </div>
      </section>
    </main>

    <footer className="site-footer"><a className="brand" href="#home"><span className="brand-mark">K<span>.</span></span><span>KISHAN GUPTA</span></a><span>DESIGNED & BUILT WITH <b>♥</b> AND REACT</span><span>© {new Date().getFullYear()} KISHAN GUPTA</span></footer>
  </div>;
}

export default App;
