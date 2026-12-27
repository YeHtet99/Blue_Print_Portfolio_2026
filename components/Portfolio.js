"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, BriefcaseBusiness, CalendarDays, Check, Github, GraduationCap, Languages, Linkedin, Mail, Menu, MoveUpRight, X } from "lucide-react";
import gsap from "gsap";
import { ja } from "@/data/ja";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { experience, navigation, profile, projects, skills } from "@/data/content";
import EngineeringDisciplines from "@/components/disciplines/EngineeringDisciplines";
import ContactForm from "@/components/contact/ContactForm";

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
      <span>YE</span>
    </span>
  );
}

function BlueprintGrid({ className = "" }) {
  return <div className={`blueprint-grid ${className}`} aria-hidden="true" />;
}

export default function Portfolio() {
  const root = useRef(null);
  const [language, setLanguage] = useState("en");
  const jp = language === "ja";
  useEffect(() => { document.documentElement.lang = language; }, [language]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("top");
  const [skillId, setSkillId] = useState(skills[0].id);
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const smoothX = useSpring(cursorX, { stiffness: 90, damping: 22 });
  const smoothY = useSpring(cursorY, { stiffness: 90, damping: 22 });

  useEffect(() => {
    const currentRoot = root.current;
    const ctx = gsap.context(() => {
      const motionPreferences = gsap.matchMedia();
      motionPreferences.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(".hero-copy [data-reveal]", { y: 28, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.06, ease: "power3.out", clearProps: "transform,opacity,visibility"
        });
        gsap.fromTo(".portrait-motion", { autoAlpha: 0 }, {
          autoAlpha: 1, duration: 0.8, delay: 0.15, ease: "power3.out", clearProps: "opacity,visibility"
        });
        gsap.utils.toArray("[data-section-reveal]").forEach((element) => {
          gsap.fromTo(element, { y: 24, autoAlpha: 0 }, {
            y: 0, autoAlpha: 1, duration: 0.7, ease: "power3.out",
            clearProps: "transform,opacity,visibility",
            scrollTrigger: { trigger: element, start: "top 88%", once: true }
          });
        });
        gsap.fromTo(".about-copy strong", { backgroundSize: "0% 100%" }, {
          backgroundSize: "100% 100%",
          duration: 0.75,
          stagger: 0.28,
          ease: "power2.out",
          scrollTrigger: { trigger: ".about-copy", start: "top 80%", once: true }
        });
      });
    }, currentRoot);
    const sections = [...currentRoot.querySelectorAll("section[id]")];
    let frame = null;
    const updateActiveSection = () => {
      frame = null;
      const referenceLine = window.innerHeight * 0.35;
      const current = sections.find((section) => {
        const bounds = section.getBoundingClientRect();
        return bounds.top <= referenceLine && bounds.bottom > referenceLine;
      });
      if (current) setActiveSection(current.id);
    };
    const onScroll = () => {
      if (frame === null) frame = window.requestAnimationFrame(updateActiveSection);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    updateActiveSection();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame !== null) window.cancelAnimationFrame(frame);
      ctx.revert();
    };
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
  const skillText = jp ? ja.skills[skills.indexOf(activeSkill)] : [activeSkill.label, activeSkill.description, activeSkill.work];
  const closeMenu = () => setMenuOpen(false);
  const handleSkillKeyDown = (event, index) => {
    let nextIndex;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") nextIndex = (index + 1) % skills.length;
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft") nextIndex = (index - 1 + skills.length) % skills.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = skills.length - 1;
    else return;
    event.preventDefault();
    setSkillId(skills[nextIndex].id);
    document.getElementById(`skill-tab-${skills[nextIndex].id}`)?.focus();
  };

  return (
    <main ref={root}>
      <div className="scroll-progress" aria-hidden="true" />
      <header className="site-header">
        <a href="#top" className="brand" aria-label="Ye Myint Htet home"><BlueprintMark /><span>YE.dev</span></a>
        <nav className="desktop-nav" aria-label={jp ? "メインナビゲーション" : "Primary navigation"}>
          {navigation.map((item, index) => <a key={item.id} className={activeSection === item.id ? "is-active" : ""} aria-current={activeSection === item.id ? "location" : undefined} href={`#${item.id}`}>{jp ? ja.nav[index] : item.label}<span /></a>)}
        </nav>
        <div className="language-switch" data-language={language} role="group" aria-label={jp ? "表示言語" : "Display language"}>
          <button type="button" lang="en" aria-pressed={!jp} onClick={() => setLanguage("en")}>EN</button>
          <button type="button" lang="ja" aria-pressed={jp} onClick={() => setLanguage("ja")}>日本語</button>
        </div>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? (jp ? "メニューを閉じる" : "Close menu") : (jp ? "メニューを開く" : "Open menu")} aria-expanded={menuOpen} onClick={() => setMenuOpen((value) => !value)}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
      </header>
      <AnimatePresence>
        {menuOpen && <motion.nav className="mobile-nav" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} aria-label={jp ? "モバイルナビゲーション" : "Mobile navigation"}>
          {navigation.map((item, index) => <a key={item.id} className={activeSection === item.id ? "is-active" : ""} aria-current={activeSection === item.id ? "location" : undefined} href={`#${item.id}`} onClick={closeMenu}><span>{jp ? ja.nav[index] : item.label}</span><ArrowUpRight size={16} /></a>)}
        </motion.nav>}
      </AnimatePresence>

      <section id="top" className="hero-shell">
        <BlueprintGrid className="hero-grid" />
        <div className="hero-glow hero-glow--one" />
        <div className="hero-glow hero-glow--two" />
        <div className="hero-inner">
          <div className="hero-copy">
            <p className="eyebrow" data-reveal><span className="status-dot" /> {jp ? "ソフトウェアエンジニア · フルスタック開発" : "Software Engineer · Full-stack development"}</p>
            <h1 className="hero-name" data-reveal><em>Ye</em> Myint Htet</h1>
            <p className="hero-summary" data-reveal>{jp ? ja.summary : profile.summary}</p>
            <div className="hero-actions" data-reveal><a className="button button--orange" href="#work">{jp ? "プロジェクトを見る" : "Explore the work"} <ArrowDownRight size={17} /></a><a className="text-link" href={`mailto:${profile.email}`}>{jp ? "お問い合わせ" : "Let’s connect"} <ArrowUpRight size={16} /></a></div>
            <div className="hero-meta" data-reveal><span>{jp ? "拠点" : "BASED IN"}<br /><b>{jp ? "ミャンマー・マンダレー" : profile.location}</b></span><span>{jp ? "専門分野" : "FOCUS"}<br /><b>{jp ? "フルスタック製品開発" : "Full-stack product systems"}</b></span><span>{jp ? "言語" : "LANGUAGE"}<br /><b>English / 日本語 N3</b></span></div>
          </div>
          <motion.div className="portrait-motion" style={{ x: smoothX, y: smoothY }} data-reveal>
          <div className="portrait-wrap">
            <figure className="portrait-card">
              <img src="/images/portrait.png" alt={jp ? "Ye Myint Htetのポートレート" : "Professional portrait of Ye Myint Htet"} />
              <span className="portrait-corner portrait-corner--tl" aria-hidden="true" /><span className="portrait-corner portrait-corner--tr" aria-hidden="true" /><span className="portrait-corner portrait-corner--bl" aria-hidden="true" /><span className="portrait-corner portrait-corner--br" aria-hidden="true" />
              <svg className="leaders" viewBox="0 0 360 480" preserveAspectRatio="none" aria-hidden="true"><path className="p1" pathLength="100" d="M105 277 L40 150 L-18 150" /><path className="p2" pathLength="100" d="M259 277 L318 70 L392 70" /><path className="p1" pathLength="100" d="M180 367 L40 300 L-18 300" /><path className="p2" pathLength="100" d="M250 384 L392 384" /></svg>
              <span className="profile-dot" style={{ left: 105, top: 277 }} aria-hidden="true" /><span className="profile-dot" style={{ left: 259, top: 277 }} aria-hidden="true" /><span className="profile-dot" style={{ left: 180, top: 367 }} aria-hidden="true" /><span className="profile-dot" style={{ left: 250, top: 384 }} aria-hidden="true" />
              <div className="ann ann-l" style={{ top: 150 }}><b>{jp ? "フルスタック開発" : "Full-stack engineering"}</b><span>React.js · Node.js</span></div>
              <div className="ann ann-r ann-orange" style={{ top: 70 }}><b>{jp ? "4年以上の経験" : "4+ years’ experience"}</b><span>Evercomm Singapore<br />· Kumo Solutions</span></div>
              <div className="ann ann-l" style={{ top: 300 }}><b>{jp ? "ESG・炭素排出量報告" : "ESG & carbon reporting"}</b><span>NXStart · NXMap</span></div>
              <div className="ann ann-r" style={{ top: 384 }}><b>{jp ? "人事業務" : "HR operations"}</b><span>Alliance HRMS<br />{jp ? "· 休暇・勤怠" : "· Leave & attendance"}</span></div>
            </figure>
          </div>
          </motion.div>
        </div>
        <div className="hero-foot"><span>{jp ? "スクロールして見る" : "SCROLL TO EXPLORE"}</span><div className="scroll-line" /><span>01 / 06</span></div>
      </section>

      <section id="about" className="section-shell about-shell">
        <BlueprintGrid className="section-grid" /><div className="container">
          <div className="section-intro" data-section-reveal><SectionLabel number="01" children={jp ? "プロフィール" : "About the engineer"} /><p className="section-note">{jp ? "本質を見極め、製品づくりに取り組むエンジニア。" : "A product-minded engineer with an eye for the signal inside the noise."}</p></div>
          <div className="about-grid">
            <div data-section-reveal><h2>{jp ? <>実務に役立つ<span className="about-highlight">ソフトウェアを。</span></> : <>Building thoughtful software for <span className="about-highlight">real-world work.</span></>}</h2><p className="about-location"><span aria-hidden="true" /> {jp ? "ミャンマー・マンダレー在住" : "Based in Mandalay, Myanmar"}</p></div>
            <div className="about-copy" data-section-reveal>
              <p>{jp ? <>ESG報告、炭素排出量管理、人事業務向けのアプリケーション開発に携わる、<strong>4年以上のフルスタック開発経験</strong>を持つエンジニアです。</> : <>I’m a software engineer with <strong>over four years of full-stack experience</strong> building applications for ESG reporting, carbon emissions management, and HR operations.</>}</p>
              <p>{jp ? <><strong>画面、バックエンド、データ処理</strong>を通じて複雑な業務要件を保守しやすいソフトウェアに変えます。</> : <>My work spans <strong>responsive interfaces, backend services, and data workflows</strong>—turning complex business requirements into practical, maintainable software.</>}</p>
              <p>{jp ? <>分かりやすい読み込み・エラー表示から一貫した報告機能まで、<strong>信頼できるユーザー体験</strong>を重視します。</> : <>I focus on <strong>reliable user experiences</strong>, from clear loading and error states to consistent reporting and reusable components.</>}</p>
              <div className="about-education"><GraduationCap size={20} aria-hidden="true" /><div><span>{jp ? "学歴" : "Education"}</span><strong>{jp ? "情報技術学士" : "Bachelor’s Degree in Information Technology"}</strong><span>Technology University Mandalay · 2026</span></div></div>
              <div className="about-education"><Languages size={20} aria-hidden="true" /><div><span>{jp ? "語学資格" : "Language certification"}</span><strong>JLPT N3</strong><span>{jp ? "2026年合格" : "Passed in 2026"}</span></div></div>
              <div className="about-focus" aria-label={jp ? "専門分野" : "Areas of focus"}><span>{jp ? "フルスタック開発" : "Full-stack development"}</span><span>{jp ? "レポート業務" : "Reporting workflows"}</span><span>{jp ? "システム連携" : "System integration"}</span></div>
              <a className="text-link" href="#expertise">{jp ? "開発について見る" : "See how I work"} <ArrowDownRight size={16} /></a>
            </div>
          </div>
          <div className="stats-row"><div data-section-reveal><strong>04<span>+</span></strong><small>{jp ? "年の開発経験" : "YEARS OF EXPERIENCE"}</small></div><div data-section-reveal><strong>04</strong><small>{jp ? "業務プロジェクト" : "PROFESSIONAL PRODUCTS"}</small></div><div data-section-reveal><strong>N3</strong><small>{jp ? "日本語能力試験合格" : "JLPT PASSED"}</small></div></div>
        </div>
      </section>

      <EngineeringDisciplines jp={jp} />

      <section id="expertise" className="section-shell expertise-shell" aria-labelledby="expertise-title">
        <div className="container">
          <div className="section-intro" data-section-reveal>
            <div><SectionLabel number="03" children={jp ? "技術スキル" : "Technical expertise"} /><h2 id="expertise-title" className="expertise-title">{jp ? "目的に合った技術を。" : "Tools, applied with purpose."}</h2></div>
            <p className="section-note">{jp ? "使用する技術と、それが支える仕事をご紹介します。" : "Explore the tools I use and the work they support."}</p>
          </div>
          <div className="expertise-layout">
            <div className="skill-list" role="tablist" aria-label={jp ? "技術分野" : "Technical expertise categories"} aria-orientation="vertical">
              {skills.map((skill, index) => <button key={skill.id} id={`skill-tab-${skill.id}`} className={skill.id === skillId ? "skill-tab is-active" : "skill-tab"} onClick={() => setSkillId(skill.id)} onKeyDown={(event) => handleSkillKeyDown(event, index)} role="tab" aria-selected={skill.id === skillId} aria-controls="skill-panel" tabIndex={skill.id === skillId ? 0 : -1}><span>{skill.index}</span><b>{jp ? ja.skills[index][0] : skill.label}</b><ArrowUpRight size={15} aria-hidden="true" /></button>)}
            </div>
            <div id="skill-panel" className="expertise-detail" role="tabpanel" aria-labelledby={`skill-tab-${activeSkill.id}`} tabIndex={0} data-section-reveal>
              <div className="detail-top"><span>{jp ? "選択中の分野" : "SELECTED LAYER"} / {activeSkill.index}</span><span className="live-chip"><i /> {jp ? "選択中" : "SELECTED"}</span></div>
              <div key={activeSkill.id}>
                <h3>{skillText[0]}</h3><p>{skillText[1]}</p>
                <p className="expertise-detail-label">{jp ? "取り組むこと" : "What I build"}</p><p className="expertise-work">{skillText[2]}</p>
                <p className="expertise-detail-label">{jp ? "使用技術" : "Technologies"}</p><ul className="tech-cloud">{activeSkill.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
                {activeSkill.relatedProjects.length > 0 && <div className="expertise-related"><span>{jp ? "関連プロジェクト" : "Related projects"}</span><div>{activeSkill.relatedProjects.map((project) => { const match = projects.find((item) => item.title === project); return <a key={project} href={match ? `#project-${match.id}` : "#work"}>{project} <ArrowUpRight size={13} aria-hidden="true" /></a>; })}</div></div>}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="section-shell experience-shell" aria-labelledby="experience-title">
        <div className="container">
          <div className="section-intro" data-section-reveal>
            <div><SectionLabel number="04" children={jp ? "職務経歴" : "Professional experience"} /><h2 id="experience-title" className="experience-title">{jp ? "価値あるシステムを構築。" : "Building systems that matter."}</h2></div>
            <p className="section-note">{jp ? "携わった製品、役割、開発への貢献をご紹介します。" : "Roles, products, and the contributions behind the systems I’ve helped build."}</p>
          </div>
          <div className="experience-list">
            {experience.map((entry, index) => { const item = jp ? { ...entry, ...ja.experience[index] } : entry; return <article className={`experience-card${index === 0 ? " experience-card--current" : ""}`} key={item.number} data-section-reveal>
              <div className="experience-number" aria-hidden="true">{item.number}</div>
              <div className="experience-main">
                <div className="experience-heading"><div><h3>{item.role}</h3><p>{item.company}</p></div><span className="experience-period">{index === 0 && <span className="experience-current-dot" aria-hidden="true" />}{item.period}</span></div>
                <p className="experience-project"><span>{jp ? "プロジェクト" : (item.projectLabel || "Project")}</span> {item.project}</p>
                <p className="experience-summary">{item.summary}</p>
                <p className="experience-contributions-label">{jp ? "主な貢献" : "Selected contributions"}</p>
                <ul className="experience-contributions">{item.contributions.map((contribution) => <li key={contribution}>{contribution}</li>)}</ul>
                <ul className="experience-technologies" aria-label={jp ? "使用技術" : "Technologies used"}>{item.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
              </div>
            </article>; })}
          </div>
        </div>
      </section>

      <section id="work" className="section-shell work-shell" aria-labelledby="work-title">
        <div className="container">
          <div className="work-heading" data-section-reveal>
            <div><SectionLabel number="05" children={jp ? "主なプロジェクト" : "Selected professional work"} /><h2 id="work-title">{jp ? "4つの製品と、その開発。" : "Four products, and the work behind them."}</h2></div>
            <p>{jp ? "携わった製品、使用技術、開発への貢献をご紹介します。" : "Explore the products, technologies, and engineering contributions behind my professional work."}</p>
          </div>
          <nav className="work-index" aria-label={jp ? "プロジェクトへ移動" : "Jump to a project"} data-section-reveal>{projects.map((project) => <a key={project.id} href={`#project-${project.id}`}><span>{project.code}</span> {project.title}</a>)}</nav>
          <div className="case-list">{projects.map((entry, index) => { const project = jp ? { ...entry, ...ja.projects[index] } : entry; return <article id={`project-${project.id}`} className="case-card" key={project.id} data-section-reveal>
            <div className="case-copy">
              <p className="case-kicker">{jp ? "プロジェクト" : "Project"} {project.code} <span>·</span> {project.type}</p>
              <h3>{project.title}</h3>
              <div className="case-role"><span><BriefcaseBusiness size={16} aria-hidden="true" />{project.role}</span><span><CalendarDays size={16} aria-hidden="true" />{project.period}</span></div>
              <p className="case-lead">{project.description}</p>
              <p className="case-context">{project.context}</p>
              <ul className="case-stack" aria-label={jp ? "使用技術" : "Technologies used"}>{project.stack.map((technology) => <li key={technology}>{technology}</li>)}</ul>
            </div>
            <figure className="case-media"><div className={`case-image case-image--${project.imageKind}`}><img src={project.image} alt={jp ? `${project.title}の${project.imageKind === "logo" ? "ロゴ" : "ログイン画面"}` : project.imageAlt} loading="lazy" /></div><figcaption>{project.title} · {jp ? "プロジェクト画像" : "Project visual"}</figcaption></figure>
            <div className="case-details"><h4>{jp ? "開発への貢献" : "Engineering contributions"}</h4><ul className="case-contributions">{project.contributions.map((contribution) => <li key={contribution}><span className="case-check" aria-hidden="true"><Check size={11} strokeWidth={2.5} /></span><span>{contribution}</span></li>)}</ul></div>
          </article>; })}</div>
        </div>
      </section>

      <section id="contact" className="section-shell contact-shell" aria-labelledby="contact-title">
        <div className="container">
          <div className="contact-panel">
            <BlueprintGrid className="contact-grid" />
            <div className="contact-info" data-section-reveal>
              <div className="contact-copy">
                <SectionLabel number="06" children={jp ? "お問い合わせ" : "Contact"} />
                <h2 id="contact-title">{jp ? "一緒に価値あるものを。" : "Let’s build something useful."}</h2>
                <p>{jp ? "ソフトウェア開発の機会や協業について、お気軽にご連絡ください。" : "I’m open to conversations about software engineering opportunities, full-stack development, and collaboration."}</p>
              </div>
              <div className="contact-links">
                <p className="contact-links-heading">{jp ? "連絡先" : "Get in touch"}</p>
                <a href={`mailto:${profile.email}`}><Mail size={17} aria-hidden="true" /><span><small>{jp ? "メール" : "EMAIL"}</small>{profile.email}</span><ArrowUpRight size={16} aria-hidden="true" /></a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} aria-hidden="true" /><span><small>LINKEDIN</small>Ye Myint Htet</span><ArrowUpRight size={16} aria-hidden="true" /></a>
                <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} aria-hidden="true" /><span><small>GITHUB</small>YeHtet99</span><ArrowUpRight size={16} aria-hidden="true" /></a>
                <p className="contact-location">{jp ? "ミャンマー・マンダレー在住" : `Based in ${profile.location}`}</p>
              </div>
            </div>
            <div className="contact-form-wrap" data-section-reveal><ContactForm email={profile.email} jp={jp} /></div>
          </div>
          <footer><span>© {new Date().getFullYear()} YE MYINT HTET</span><span>{jp ? "マンダレーより、心を込めて" : "BUILT WITH CARE / MANDALAY"}</span><a href="#top">{jp ? "トップへ戻る" : "BACK TO TOP"} <ArrowUpRight size={13} /></a></footer>
        </div>
      </section>
    </main>
  );
}
