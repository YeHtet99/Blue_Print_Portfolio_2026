"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Check, Github, Linkedin, Mail, Menu, MoveUpRight, X } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { chapters, experience, navigation, profile, projects, skills } from "@/data/content";
import EngineeringDisciplines from "@/components/disciplines/EngineeringDisciplines";

gsap.registerPlugin(ScrollTrigger);

function SectionLabel({ number, children }) {
  return (
    <div className="section-label" aria-label={`${number} ${children}`}>
      <span>{number}</span>
      <span>{children}</span>
    </div>
  );
}

function BlueprintMark() {
  return (
    <span className="blueprint-mark" aria-hidden="true">
      <span />
      <span />
    </span>
  );
}

function BlueprintGrid({ className = "" }) {
  return <div className={`blueprint-grid ${className}`} aria-hidden="true" />;
}

function ProjectVisual({ tone, id }) {
  return (
    <div className={`project-visual project-visual--${tone}`} aria-hidden="true">
      <div className="visual-topline"><span>{id}</span><span>LIVE / SYSTEM MAP</span></div>
      <div className="visual-canvas">
        <div className="visual-axis" />
        <div className="visual-node visual-node--one"><i />01 <b>INPUT</b></div>
        <div className="visual-node visual-node--two"><i />02 <b>PROCESS</b></div>
        <div className="visual-node visual-node--three"><i />03 <b>OUTPUT</b></div>
        <svg viewBox="0 0 420 220" preserveAspectRatio="none">
          <path d="M42 161 C 100 85, 128 184, 198 110 S 287 55, 362 74" />
          <path d="M42 161 C 100 208, 168 198, 224 140 S 310 100, 362 74" className="secondary" />
        </svg>
        <div className="visual-readout"><span>CO₂e</span><strong>04.2</strong><em>trace</em></div>
      </div>
      <div className="visual-footer"><span>VERIFIED SCOPE</span><span>01 / 03</span></div>
    </div>
  );
}

function ArchitectureDiagram({ chapter }) {
  return (
    <div className="architecture-stage">
      <div className="stage-header"><span>FLOW / {chapter.step}</span><span>INTERACTIVE SCHEMATIC</span></div>
      <div className="architecture-canvas">
        <svg viewBox="0 0 720 390" role="img" aria-label={`${chapter.title} schematic`}>
          <defs>
            <linearGradient id="lineGradient" x1="0" x2="1">
              <stop offset="0" stopColor="#ff8a00" />
              <stop offset="1" stopColor="#a9e7f5" />
            </linearGradient>
            <filter id="softGlow"><feGaussianBlur stdDeviation="4" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
          </defs>
          <path d="M108 193 H272 M448 193 H612" className="diagram-path" />
          <path d="M360 70 V316" className="diagram-spine" />
          <path d="M108 193 C 190 193, 202 70, 360 70 S 512 193, 612 193" className="diagram-flow" />
          <path d="M108 193 C 210 193, 220 316, 360 316 S 514 193, 612 193" className="diagram-flow diagram-flow--secondary" />
          {[{x:108,y:193,label:chapter.nodes[0],position:"start"},{x:360,y:70,label:chapter.nodes[1],position:"top"},{x:360,y:316,label:chapter.nodes[2],position:"bottom"},{x:612,y:193,label:"DELIVERY",position:"end"}].map((node) => (
            <g key={node.label} className={`diagram-node diagram-node--${node.position}`}>
              <circle cx={node.x} cy={node.y} r="7" />
              <circle cx={node.x} cy={node.y} r="17" className="ring" />
              <text x={node.x} y={node.y + (node.position === "top" ? -32 : node.position === "bottom" ? 48 : 38)} textAnchor="middle">{node.label}</text>
            </g>
          ))}
          <text x="360" y="198" textAnchor="middle" className="diagram-center">SYSTEM</text>
          <text x="360" y="217" textAnchor="middle" className="diagram-sub">{chapter.step} / 04</text>
        </svg>
        <div className="stage-legend"><span><i className="dot dot--orange" />request path</span><span><i className="dot dot--blue" />response path</span></div>
      </div>
    </div>
  );
}

export default function Portfolio() {
  const root = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");
  const [skillId, setSkillId] = useState(skills[0].id);
  const [chapterId, setChapterId] = useState(chapters[0].id);
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const smoothX = useSpring(cursorX, { stiffness: 90, damping: 22 });
  const smoothY = useSpring(cursorY, { stiffness: 90, damping: 22 });

  useEffect(() => {
    const currentRoot = root.current;
    const revealItems = currentRoot.querySelectorAll("[data-reveal]");
    const ctx = gsap.context(() => {
      gsap.fromTo(revealItems, { y: 28, autoAlpha: 0 }, {
        y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.06, ease: "power3.out",
        scrollTrigger: { trigger: currentRoot, start: "top top", toggleActions: "play none none reverse" }
      });
      gsap.utils.toArray(".section-shell").forEach((section) => {
        gsap.fromTo(section.querySelectorAll("[data-section-reveal]"), { y: 24, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: 0.75, stagger: 0.08, ease: "power3.out",
          scrollTrigger: { trigger: section, start: "top 76%", once: true }
        });
      });
      const motionPreferences = gsap.matchMedia();
      motionPreferences.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(".about-copy strong", { backgroundSize: "0% 100%" }, {
          backgroundSize: "100% 100%",
          duration: 0.75,
          stagger: 0.28,
          ease: "power2.out",
          scrollTrigger: { trigger: ".about-copy", start: "top 80%", once: true }
        });
      });
      gsap.to(".hero-orbit", { rotate: 360, duration: 26, ease: "none", repeat: -1 });
      gsap.to(".hero-orbit--inner", { rotate: -360, duration: 18, ease: "none", repeat: -1 });
    }, currentRoot);
    const sections = [...currentRoot.querySelectorAll("section[id]")];
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: "-30% 0px -55%", threshold: [0.05, 0.2, 0.5] });
    sections.forEach((section) => observer.observe(section));
    return () => { observer.disconnect(); ctx.revert(); };
  }, []);

  useEffect(() => {
    const onMove = (event) => {
      cursorX.set((event.clientX / window.innerWidth - 0.5) * 18);
      cursorY.set((event.clientY / window.innerHeight - 0.5) * 12);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [cursorX, cursorY]);

  const activeSkill = skills.find((skill) => skill.id === skillId) ?? skills[0];
  const activeChapter = chapters.find((chapter) => chapter.id === chapterId) ?? chapters[0];
  const closeMenu = () => setMenuOpen(false);

  return (
    <main ref={root}>
      <div className="scroll-progress" aria-hidden="true" />
      <header className="site-header">
        <a href="#top" className="brand" aria-label="Ye Myint Htet home"><BlueprintMark /><span>YE / MYINT HTET</span></a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navigation.map((item) => <a key={item.id} className={activeSection === item.id ? "is-active" : ""} href={`#${item.id}`}>{item.label}<span /></a>)}
        </nav>
        <a className="header-contact" href={`mailto:${profile.email}`}>Start a conversation <ArrowUpRight size={14} /></a>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((value) => !value)}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
      </header>
      <AnimatePresence>
        {menuOpen && <motion.nav className="mobile-nav" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} aria-label="Mobile navigation">
          {navigation.map((item) => <a key={item.id} href={`#${item.id}`} onClick={closeMenu}><span>{item.label}</span><ArrowUpRight size={16} /></a>)}
        </motion.nav>}
      </AnimatePresence>

      <section id="top" className="hero-shell">
        <BlueprintGrid className="hero-grid" />
        <div className="hero-glow hero-glow--one" />
        <div className="hero-glow hero-glow--two" />
        <div className="hero-inner">
          <div className="hero-copy">
            <p className="eyebrow" data-reveal><span className="status-dot" /> Software Engineer · Full-stack development</p>
            <h1 className="hero-name" data-reveal><em>Ye</em> Myint Htet</h1>
            <p className="hero-summary" data-reveal>{profile.summary}</p>
            <div className="hero-actions" data-reveal><a className="button button--orange" href="#work">Explore the work <ArrowDownRight size={17} /></a><a className="text-link" href={`mailto:${profile.email}`}>Let&apos;s connect <ArrowUpRight size={16} /></a></div>
            <div className="hero-meta" data-reveal><span>BASED IN<br /><b>{profile.location}</b></span><span>FOCUS<br /><b>Full-stack product systems</b></span><span>LANGUAGE<br /><b>English / 日本語 N3</b></span></div>
          </div>
          <motion.div className="portrait-motion" style={{ x: smoothX, y: smoothY }} data-reveal>
          <div className="portrait-wrap">
            <figure className="portrait-card">
              <img src="/images/portrait.png" alt="Professional portrait of Ye Myint Htet" />
              <span className="portrait-corner portrait-corner--tl" aria-hidden="true" /><span className="portrait-corner portrait-corner--tr" aria-hidden="true" /><span className="portrait-corner portrait-corner--bl" aria-hidden="true" /><span className="portrait-corner portrait-corner--br" aria-hidden="true" />
              <svg className="leaders" viewBox="0 0 360 480" preserveAspectRatio="none" aria-hidden="true"><path className="p1" pathLength="100" d="M105 277 L40 150 L-18 150" /><path className="p2" pathLength="100" d="M259 277 L318 70 L392 70" /><path className="p1" pathLength="100" d="M180 367 L40 300 L-18 300" /><path className="p2" pathLength="100" d="M250 384 L392 384" /></svg>
              <span className="profile-dot" style={{ left: 105, top: 277 }} aria-hidden="true" /><span className="profile-dot" style={{ left: 259, top: 277 }} aria-hidden="true" /><span className="profile-dot" style={{ left: 180, top: 367 }} aria-hidden="true" /><span className="profile-dot" style={{ left: 250, top: 384 }} aria-hidden="true" />
              <div className="ann ann-l" style={{ top: 150 }}><b>Full-stack</b><span>React + Node.js,<br />front to back</span></div>
              <div className="ann ann-r ann-orange" style={{ top: 70 }}><b>4+ years</b><span>Evercomm Singapore<br />· Kumo Solutions</span></div>
              <div className="ann ann-l" style={{ top: 300 }}><b>ESG &amp; emissions</b><span>NXStart · NXMap<br />dashboards</span></div>
              <div className="ann ann-r" style={{ top: 384 }}><b>HR operations</b><span>Alliance HRMS leave<br />&amp; attendance</span></div>
            </figure>
          </div>
          </motion.div>
        </div>
        <div className="hero-foot"><span>SCROLL TO EXPLORE</span><div className="scroll-line" /><span>01 / 06</span></div>
      </section>

      <section id="about" className="section-shell about-shell">
        <BlueprintGrid className="section-grid" /><div className="container">
          <div className="section-intro" data-section-reveal><SectionLabel number="01" children="About the engineer" /><p className="section-note">A product-minded engineer with an eye for the signal inside the noise.</p></div>
          <div className="about-grid">
            <div data-section-reveal><h2>Building thoughtful software for <span className="about-highlight">real-world work.</span></h2><p className="about-location"><span aria-hidden="true" /> Based in Mandalay, Myanmar</p></div>
            <div className="about-copy" data-section-reveal>
              <p>I’m a software engineer with <strong>over four years of full-stack experience</strong> building applications for ESG reporting, carbon emissions management, and HR operations.</p>
              <p>My work spans <strong>responsive interfaces, backend services, and data workflows</strong>—turning complex business requirements into practical, maintainable software.</p>
              <p>I focus on <strong>reliable user experiences</strong>, from clear loading and error states to consistent reporting and reusable components.</p>
              <div className="about-focus" aria-label="Areas of focus"><span>Full-stack development</span><span>Reporting workflows</span><span>System integration</span></div>
              <a className="text-link" href="#expertise">See how I work <ArrowDownRight size={16} /></a>
            </div>
          </div>
          <div className="stats-row"><div data-section-reveal><strong>04<span>+</span></strong><small>YEARS OF EXPERIENCE</small></div><div data-section-reveal><strong>03</strong><small>PROFESSIONAL PRODUCTS</small></div><div data-section-reveal><strong>N3</strong><small>JLPT PASSED</small></div></div>
        </div>
      </section>

      <EngineeringDisciplines />

      <section id="expertise" className="section-shell expertise-shell"><div className="container"><div className="section-intro" data-section-reveal><SectionLabel number="02" children="Technical expertise" /><p className="section-note">A working map of the tools I use to turn product intent into reliable systems.</p></div><div className="expertise-layout"><div className="skill-list" role="tablist" aria-label="Technical expertise categories">{skills.map((skill) => <button key={skill.id} className={skill.id === skillId ? "skill-tab is-active" : "skill-tab"} onClick={() => setSkillId(skill.id)} role="tab" aria-selected={skill.id === skillId}><span>{skill.index}</span><b>{skill.label}</b><ArrowUpRight size={15} /></button>)}</div><div className="expertise-detail" data-section-reveal><div className="detail-top"><span>SELECTED LAYER / {activeSkill.index}</span><span className="live-chip"><i /> ACTIVE</span></div><AnimatePresence mode="wait"><motion.div key={activeSkill.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }}><h3>{activeSkill.label}</h3><p>{activeSkill.description}</p><div className="tech-cloud">{activeSkill.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div></motion.div></AnimatePresence><div className="detail-diagram"><span>INPUT</span><div className="mini-line"><i /><i /><i /></div><span>OUTPUT</span></div></div></div></div></section>

      <section id="experience" className="section-shell experience-shell" aria-labelledby="experience-title">
        <div className="container">
          <div className="section-intro" data-section-reveal>
            <div><SectionLabel number="03" children="Professional experience" /><h2 id="experience-title" className="experience-title">Building systems that matter.</h2></div>
            <p className="section-note">Roles, products, and the contributions behind the systems I’ve helped build.</p>
          </div>
          <div className="experience-list">
            {experience.map((item, index) => <article className={`experience-card${index === 0 ? " experience-card--current" : ""}`} key={item.number} data-section-reveal>
              <div className="experience-number" aria-hidden="true">{item.number}</div>
              <div className="experience-main">
                <div className="experience-heading"><div><h3>{item.role}</h3><p>{item.company}</p></div><span className="experience-period">{index === 0 && <span className="experience-current-dot" aria-hidden="true" />}{item.period}</span></div>
                <p className="experience-project"><span>Project</span> {item.project}</p>
                <p className="experience-summary">{item.summary}</p>
                <p className="experience-contributions-label">Selected contributions</p>
                <ul className="experience-contributions">{item.contributions.map((contribution) => <li key={contribution}>{contribution}</li>)}</ul>
                <ul className="experience-technologies" aria-label="Technologies used">{item.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
              </div>
            </article>)}
          </div>
        </div>
      </section>

      <section id="architecture" className="section-shell architecture-shell"><BlueprintGrid className="section-grid" /><div className="container"><div className="section-intro" data-section-reveal><SectionLabel number="04" children="Four chapters of engineering" /><p className="section-note">The way I think about moving from a product surface to a dependable delivery loop.</p></div><div className="chapter-layout"><div className="chapter-list" role="tablist" aria-label="Engineering chapters">{chapters.map((chapter) => <button key={chapter.id} className={chapter.id === chapterId ? "chapter-tab is-active" : "chapter-tab"} onClick={() => setChapterId(chapter.id)} role="tab" aria-selected={chapter.id === chapterId}><span>{chapter.step}</span><b>{chapter.title}</b><small>{chapter.kicker}</small></button>)}</div><div className="chapter-content" data-section-reveal><AnimatePresence mode="wait"><motion.div key={activeChapter.id} initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -14 }} transition={{ duration: 0.3 }}><h3>{activeChapter.title}</h3><p>{activeChapter.copy}</p></motion.div></AnimatePresence><ArchitectureDiagram chapter={activeChapter} /></div></div></div></section>

      <section id="work" className="section-shell work-shell"><div className="container"><div className="section-intro" data-section-reveal><SectionLabel number="05" children="Selected professional work" /><p className="section-note">Three products, one recurring question: how do we make important data easier to act on?</p></div><div className="project-grid">{projects.map((project) => <article className="project-card" key={project.id} data-section-reveal><ProjectVisual tone={project.tone} id={project.code} /><div className="project-card-copy"><div className="project-meta"><span>{project.type}</span><span>{project.code}</span></div><h3>{project.title}</h3><p>{project.description}</p><p className="project-contribution">{project.contribution}</p><div className="tag-row">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div></div><a className="project-link" href="#contact" aria-label={`Ask about ${project.title}`}><ArrowUpRight size={17} /></a></article>)}</div><div className="personal-note" data-section-reveal><span className="personal-mark"><Check size={15} /></span><div><p>Independent projects</p><span>No personal projects were included in the verified source material. This space is reserved for the next chapter.</span></div></div></div></section>

      <section id="contact" className="section-shell contact-shell"><div className="container"><div className="contact-panel"><BlueprintGrid className="contact-grid" /><div className="contact-copy" data-section-reveal><SectionLabel number="06" children="Contact" /><h2>Have a complex system that needs a clear next step?</h2><p>I&apos;m open to conversations about thoughtful product engineering, full-stack systems, and work that makes data more useful.</p><a className="button button--orange" href={`mailto:${profile.email}`}>Send an email <ArrowUpRight size={17} /></a></div><div className="contact-links" data-section-reveal><a href={`mailto:${profile.email}`}><Mail size={17} /><span><small>EMAIL</small>{profile.email}</span><ArrowUpRight size={16} /></a><a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /><span><small>GITHUB</small>YeHtet99</span><ArrowUpRight size={16} /></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /><span><small>LINKEDIN</small>ye-myint-htet</span><ArrowUpRight size={16} /></a></div></div><footer><span>© {new Date().getFullYear()} YE MYINT HTET</span><span>BUILT WITH CARE / MANDALAY</span><a href="#top">BACK TO TOP <ArrowUpRight size={13} /></a></footer></div></section>
    </main>
  );
}
