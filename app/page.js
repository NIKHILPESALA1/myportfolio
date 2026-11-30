'use client';

import { useEffect, useState } from 'react';

const projects = [
  { title: 'Automated Meeting Summarizer', category: 'GenAI', description: 'A transcription and summarization pipeline integrated with Salesforce, Jenkins and GitHub.', tags: ['GenAI', 'Salesforce', 'Jenkins'], accent: true, url: 'https://github.com/NIKHILPESALA1/automated-meeting-summarizer' },
  { title: 'Advanced RAG Optimization Module', category: 'AI / ML', description: 'Hybrid retrieval, reranking and grounding for more reliable retrieval-augmented systems.', tags: ['Python', 'ChromaDB', 'BM25'], accent: false, url: 'https://github.com/NIKHILPESALA1/ADVANCE-RAG-MODULE' },
  { title: 'Spotify Playlist Automation', category: 'DevOps', description: 'Dockerized automation with Jenkins scheduling for reliable daily playlist updates.', tags: ['Docker', 'Jenkins', 'API'], accent: true, url: 'https://github.com/NIKHILPESALA1/spotify_automation' },
  { title: 'Honey Adulteration Detection', category: 'Machine Learning', description: 'An LDA and KNN classification pipeline reaching 92% accuracy.', tags: ['Python', 'LDA', 'KNN'], accent: false, url: 'https://github.com/NIKHILPESALA1/Adulteration_ML' },
];

const skills = [
  ['Programming', ['Java', 'Python', 'MySQL', 'SQL']],
  ['Cloud & Infrastructure', ['AWS', 'Lambda', 'EC2', 'Terraform', 'Azure']],
  ['DevOps & CI/CD', ['Docker', 'Jenkins', 'Prometheus', 'Grafana']],
  ['AI & Machine Learning', ['RAG', 'GenAI', 'NLP', 'LLMs']],
  ['Enterprise Platforms', ['Salesforce', 'Apex', 'Lightning']],
  ['Tools & APIs', ['BM25', 'ChromaDB', 'Git', 'REST APIs']],
];

export default function PortfolioHome() {
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [photoError, setPhotoError] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('portfolio-theme');
    const shouldDark = saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    setDark(shouldDark);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('portfolio-theme', dark ? 'dark' : 'light');
  }, [dark]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add('in');
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'module';
    script.id = 'flowise-embed-script';
    const chatflowId = process.env.NEXT_PUBLIC_FLOWISE_CHATFLOW_ID || '71a8880f-d168-4873-9740-1081d9d8865d';
    const apiHost = process.env.NEXT_PUBLIC_FLOWISE_API_HOST || 'https://your-flowise-host.com';
    const theme = {
      button: {
        backgroundColor: '#ff6b2b',
        right: 24,
        bottom: 24,
        size: 56,
        iconColor: '#ffffff',
        autoWindowOpen: { autoOpen: false },
      },
      tooltip: {
        showTooltip: true,
        tooltipMessage: 'Ask me about my work',
        tooltipBackgroundColor: '#18181b',
        tooltipTextColor: '#ffffff',
        tooltipFontSize: 13,
      },
      chatWindow: {
        showTitle: true,
        title: 'Nikhil’s Portfolio Assistant',
        titleTextColor: '#ffffff',
        titleBackgroundColor: '#18181b',
        welcomeMessage: 'Hi! Ask me about Nikhil’s experience, projects, or skills.',
        backgroundColor: '#ffffff',
        height: 600,
        width: 380,
        fontSize: 14,
        botMessage: {
          backgroundColor: '#f7f7f5',
          textColor: '#18181b',
        },
        userMessage: {
          backgroundColor: '#ff6b2b',
          textColor: '#ffffff',
        },
        textInput: {
          placeholder: 'Ask about my work…',
          backgroundColor: '#ffffff',
          textColor: '#18181b',
          sendButtonColor: '#ff6b2b',
        },
        footer: {
          textColor: '#71717a',
          text: 'Powered by',
          company: 'Flowise',
          companyLink: 'https://flowiseai.com',
        },
      },
    };
    script.textContent = `import Chatbot from "https://cdn.jsdelivr.net/npm/flowise-embed/dist/web.js"; Chatbot.init({ chatflowid: ${JSON.stringify(chatflowId)}, apiHost: ${JSON.stringify(apiHost)}, theme: ${JSON.stringify(theme)} });`;
    document.body.appendChild(script);
    return () => { script.remove(); document.querySelector('flowise-chatbot')?.remove(); };
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="site-shell">
      <header className={scrolled ? 'site-header scrolled' : 'site-header'}>
        <nav className="nav-inner" aria-label="Main navigation">
          <button className="wordmark" onClick={() => scrollTo('hero')} aria-label="Back to top">
            nik<span>hil</span>
          </button>

          <ul className="desktop-nav">
            <li><button onClick={() => scrollTo('services')}>Expertise</button></li>
            <li><button onClick={() => scrollTo('work')}>Work</button></li>
            <li><button onClick={() => scrollTo('about')}>About</button></li>
            <li><button onClick={() => scrollTo('contact')}>Contact</button></li>
          </ul>

          <div className="nav-actions">
            <button className="theme-toggle" onClick={() => setDark((value) => !value)} aria-label={dark ? 'Use light mode' : 'Use dark mode'}>
              {dark ? <SunIcon /> : <MoonIcon />}
            </button>
            <button className="hire-button" onClick={() => scrollTo('contact')}>Let’s talk <ArrowIcon /></button>
            <button className="menu-button" onClick={() => setMenuOpen((value) => !value)} aria-expanded={menuOpen} aria-label="Toggle menu">
              {menuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </nav>

        {menuOpen && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            <button onClick={() => scrollTo('services')}>Expertise</button>
            <button onClick={() => scrollTo('work')}>Work</button>
            <button onClick={() => scrollTo('about')}>About</button>
            <button onClick={() => scrollTo('contact')}>Contact</button>
          </nav>
        )}
      </header>

      <main>
        <section id="hero" className="hero-section">
          <div className="orb orb-orange" /><div className="orb orb-neutral" />
          <div className="section-inner hero-grid">
            <div>
              
              <h1 className="reveal d1">Hi, I’m <span>Nikhil</span></h1>
              <p className="reveal d2 hero-copy">
                Computer Science engineer focused on <strong>DevOps, cloud infrastructure, AI/ML and enterprise solutions</strong>.
                I build reliable systems that make teams faster.
              </p>
              <div className="reveal d3 hero-actions">
                <button className="button button-dark" onClick={() => scrollTo('work')}>View my work <ChevronDownIcon /></button>
                <button className="button button-outline" onClick={() => scrollTo('contact')}>Get in touch</button>
              </div>
              <div className="reveal d3 resume-actions" aria-label="Resume options">
                <a href="/Nikhil_CV.PDF" target="_blank" rel="noopener noreferrer">View resume <ArrowIcon /></a>
                <a href="/Nikhil_CV.PDF" download="Nikhil-Pesala-Resume.pdf">Download resume <DownloadIcon /></a>
              </div>
              <div className="reveal d4 hero-stats">
                <div><strong>9 mo</strong><span>Experience</span></div>
                <div><strong>2</strong><span>Internships</span></div>
                <div><strong>4+</strong><span>Professional Projects</span></div>
              </div>
            </div>

            <div className="reveal d2 hero-portrait-wrap">
              <div className="portrait-card photo-placeholder">
                <img
                  className={photoError ? 'profile-photo image-error' : 'profile-photo'}
                  src="/profile-photo.png"
                  alt="Nikhil Pesala"
                  onError={() => setPhotoError(true)}
                />
                {photoError && (
                  <div className="photo-placeholder-content">
                    <PhotoIcon />
                    <strong>Photo unavailable</strong>
                    <p>Check that <code>public/profile-photo.png</code> exists.</p>
                  </div>
                )}
              </div>
              {/* {<div className="portrait-badge">Open to work</div> } */}
            </div>
          </div>
        </section>

        <section id="services" className="section tinted">
          <div className="section-inner">
            <SectionHeading label="What I do" title="Expertise" />
            <div className="expertise-grid">
              <ExpertiseCard number="01" title="Cloud & Infrastructure" text="Designing scalable cloud environments across AWS and Azure with Terraform and secure infrastructure patterns." />
              <ExpertiseCard number="02" title="DevOps Automation" text="Building CI/CD pipelines and containerized workflows that improve deployment speed and operational reliability." dark />
              <ExpertiseCard number="03" title="AI & Enterprise Systems" text="Creating practical RAG applications and Salesforce solutions that turn complex workflows into useful products." />
            </div>
          </div>
        </section>

        <section id="work" className="section">
          <div className="section-inner">
            <div className="heading-row">
              <SectionHeading label="Portfolio" title="Selected work" />
              <button className="text-link" onClick={() => scrollTo('work')}>All projects <ArrowIcon /></button>
            </div>
            <div className="project-grid">
              {projects.map((project, index) => (
                <article className={`project-card reveal d${(index % 4) + 1}`} key={project.title}>
                  <div className={project.accent ? 'project-preview preview-accent' : 'project-preview'}>
                    <div className="preview-grid"><span /><span /><span /><span /></div>
                    <b>{project.category}</b>
                  </div>
                  <div className="project-content">
                    <div className="tag-row">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <a className="project-link" href={project.url} target="_blank" rel="noopener noreferrer">View project <ArrowIcon /></a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="section tinted">
          <div className="section-inner about-grid">
            <div>
              <p className="reveal eyebrow">A little about me</p>
              <h2 className="reveal d1 section-title">Engineer at heart.<br /><span>Problem solver by practice.</span></h2>
            </div>
            <div className="about-copy reveal d2">
              <p className="lead">I'm a Computer Science student, Software Engineer, and AI enthusiast who loves turning ideas into working products.

From working on AI and digital transformation projects at <strong>KPMG Global Services</strong> to building software solutions and MCP-based systems as an <strong>SDE Intern at Pratisthan Software Ventures</strong>, I've enjoyed exploring how technology can solve real-world problems.

I'm passionate about software engineering, Generative AI, automation, and building things that make a difference.</p>
              <div className="education experience">
                <h3>Experience</h3>
                <div><strong>SDE Intern</strong><span>Pratishthan Software Ventures Pvt. Ltd. · Oct 2026–Present</span></div>
                <div><strong>Transformation Intern</strong><span>KPMG Global Services · Jan 2026-Aug 2026</span></div>
              </div>
              <div className="education">
                <h3>Education</h3>
                <div><strong>B.Tech in Computer Science</strong><span>VIT Chennai · 2022–2026</span><b>9.06</b></div>
                <div><strong>Class XI–XII</strong><span>Narayana Junior College · 2020–2022</span><b>93.5%</b></div>
                <div><strong>Class X</strong><span>Narayana Concept School · 2019–2020</span><b>98.3%</b></div>
              </div>
              <div className="certifications">
                {['SQL (Coursera)', 'Azure DP-900', 'Agile Scrum', 'Oracle DevOps'].map((item) => <span key={item}>{item}</span>)}
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="section">
          <div className="section-inner">
            <SectionHeading label="Technical stack" title="Skills" />
            <div className="skills-grid">
              {skills.map(([category, items]) => (
                <article className="skill-card reveal" key={category}><h3>{category}</h3><div>{items.map((item) => <span key={item}>{item}</span>)}</div></article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <div className="section-inner">
            <div className="contact-card">
              <div>
                <p className="eyebrow">Let’s Work together</p>
                <h2>Want to connect<br />with me?</h2>
              </div>
              <div className="contact-links">
                <a href="mailto:nikhilpesala4@gmail.com"><span>Email</span><strong>nikhilpesala4@gmail.com</strong><ArrowIcon /></a>
                <a href="https://linkedin.com/in/nikhilpesala" target="_blank" rel="noopener noreferrer"><span>LinkedIn</span><strong>Connect professionally</strong><ArrowIcon /></a>
                <a href="/Nikhil_CV.PDF" target="_blank" rel="noopener noreferrer"><span>Resume</span><strong>View resume</strong><ArrowIcon /></a>
                <a href="/Nikhil_CV.PDF" download="NikhilPesala-Resume.pdf"><span>Resume</span><strong>Download PDF</strong><DownloadIcon /></a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-inner"><span>© {new Date().getFullYear()} Nikhil Pesala</span><button onClick={() => scrollTo('hero')}>Back to top ↑</button></div>
      </footer>
    </div>
  );
}

function SectionHeading({ label, title }) {
  return <div className="section-heading reveal"><p>{label}</p><h2>{title}</h2></div>;
}

function ExpertiseCard({ number, title, text, dark = false }) {
  return <article className={dark ? 'expertise-card dark-card reveal d2' : 'expertise-card reveal'}><span className="card-number">{number}</span><div className="expertise-icon"><CodeIcon /></div><h3>{title}</h3><p>{text}</p></article>;
}

function ArrowIcon() { return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>; }
function DownloadIcon() { return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3v12m0 0 4-4m-4 4-4-4M5 17v3h14v-3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>; }
function PhotoIcon() { return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7h3l1.5-2h7L17 7h3v12H4V7Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/><circle cx="12" cy="13" r="3.5" stroke="currentColor" strokeWidth="1.5"/></svg>; }
function ChevronDownIcon() { return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 5v14m-6-6 6 6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>; }
function MoonIcon() { return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 15.5A8.5 8.5 0 0 1 8.5 4 8.5 8.5 0 1 0 20 15.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>; }
function SunIcon() { return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>; }
function MenuIcon() { return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>; }
function CloseIcon() { return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>; }
function CodeIcon() { return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m8 9-3 3 3 3m8-6 3 3-3 3M14 5l-4 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>; }
