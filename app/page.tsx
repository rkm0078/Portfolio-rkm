'use client';
import { useEffect, useState } from 'react';
import Loop from '@/components/loop';
import Modal from '@/components/modal';
import ProjectPreview from '@/components/project-preview';
import { profile, projects, experience, notes } from '@/lib/content';
import { resolveTheme } from '@/lib/loop-guide';
type ThemeMode = 'auto' | 'light' | 'dark';
type OpenDialog = { type: 'resume' } | { type: 'project'; id: string } | { type: 'note'; id: string } | null;
function Sun() { return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" /></svg>; }
function Moon() { return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 15.3A8.6 8.6 0 0 1 8.7 4 8.6 8.6 0 1 0 20 15.3Z" /></svg>; }
export default function Home() {
  const [theme, setTheme] = useState<ThemeMode>('auto'), [night, setNight] = useState(false), [clock, setClock] = useState('');
  const [dialog, setDialog] = useState<OpenDialog>(null), [copied, setCopied] = useState(false);
  useEffect(() => {
    let preference: ThemeMode = 'auto';
    try { const saved = localStorage.getItem('margin-theme'); if (saved === 'light' || saved === 'dark' || saved === 'auto') preference = saved; } catch {}
    setTheme(preference); const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches; document.documentElement.dataset.motion = reduced ? 'paused' : 'on';
  }, []);
  useEffect(() => {
    function update() { const current = resolveTheme(theme, new Date().getHours()); document.documentElement.dataset.theme = current; setNight(current === 'dark'); setClock(new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date())); }
    update(); const timer = setInterval(update, 30000); return () => clearInterval(timer);
  }, [theme]);
  useEffect(() => {
    let frame = 0;
    const onScroll = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(() => { const available = document.documentElement.scrollHeight - window.innerHeight; const p = available > 0 ? window.scrollY / available : 0; document.documentElement.style.setProperty('--scroll-progress', String(Math.max(0, Math.min(1, p)))); }); };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
    const observer = new IntersectionObserver(entries => { entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in-view'); observer.unobserve(e.target); } }); }, { threshold: .08 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(frame); observer.disconnect(); };
  }, []);
  function chooseTheme(value: ThemeMode) { setTheme(value); try { localStorage.setItem('margin-theme', value); } catch {} }
  const selectedProject = dialog?.type === 'project' ? projects.find(p => p.id === dialog.id) : undefined;
  const selectedNote = dialog?.type === 'note' ? notes.find(n => n.id === dialog.id) : undefined;
  async function copyEmail() { try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 2500); } catch { window.location.href = `mailto:${profile.email}`; } }
  return <>
    <a className="skip-link" href="#main">Skip to content</a><div className="scroll-progress" aria-hidden="true" />
    <header className="site-header">
      <nav aria-label="Main navigation">
        <a href="#home">Home</a>
        <a href="#work">Work</a>
        <a href="#about">About</a>
        <a href="#notes">Blog</a>
        <button onClick={() => setDialog({ type: 'resume' })}>Resume</button>
        <a href="#contact">Contact</a>
      </nav>
      <button className="theme-toggle" type="button" aria-label="Dark mode" aria-pressed={night}
        title={night ? 'Switch to light mode' : 'Switch to dark mode'}
        onClick={() => chooseTheme(night ? 'light' : 'dark')}>
        {night ? <Sun /> : <Moon />}
      </button>
    </header>
    <main id="main"><div className="site-thread" aria-hidden="true"><svg viewBox="0 0 1440 4700" preserveAspectRatio="none"><path className="thread-ghost" d="M-10 235C340 235 270 90 510 133S1455 355 1370 620S1180 760 1350 1030S1040 1290 1190 1570S1450 1920 1290 2180S1210 2420 1360 2720S1160 3020 1310 3330S1500 3610 1270 3860S1120 4300 1450 4510" /><path className="thread-live" pathLength="1" d="M-10 235C340 235 270 90 510 133S1455 355 1370 620S1180 760 1350 1030S1040 1290 1190 1570S1450 1920 1290 2180S1210 2420 1360 2720S1160 3020 1310 3330S1500 3610 1270 3860S1120 4300 1450 4510" /></svg></div>
      <section id="home" className="hero section-wrap"><div className="hero-kicker"><span><i className="tiny-star">✳</i> A DEVELOPER. A WORK IN PROGRESS.</span><span className="place-time">{profile.location.toUpperCase()} <i /> {clock || 'LOCAL TIME'}</span></div><div className="hero-layout"><div className="hero-name"><span className="hello-note">Hello, I’m</span><h1>Rishabh<br /><em>Mishra.</em><svg className="name-underline" viewBox="0 0 620 40" aria-hidden="true"><path d="M5 27Q281 0 609 17M26 34Q330 16 582 29" /></svg></h1></div><div className="hero-intro"><span className="eyebrow red">01 / A LITTLE INTRODUCTION</span><h2>Software developer.<br /><em>Curious by default.</em></h2><p>{profile.intro}</p><div className="hero-focus"><span>JAVA & SPRING BOOT</span><span>ANDROID & APPLIED AI</span></div><a href="#work" className="text-link">Follow my work <span>↘</span></a><button className="resume-peek" onClick={() => setDialog({ type: 'resume' })}>Peek at my résumé <span>↗</span></button></div></div><div className="hero-bottom"><span className="margin-note">Ideas become better<br />when you build them.</span><span className="hero-caption">BACKENDS, INTERFACES & THE THREAD BETWEEN THEM.</span><a href="#work" className="scroll-hint" aria-label="Scroll to selected work">SCROLL A LITTLE <span>↓</span></a></div></section>
      <section id="work" className="work-section section-wrap"><div className="section-heading reveal"><div><span className="eyebrow red">02 / SELECTED WORK</span><h2>Follow the <em>thread.</em></h2></div><p>A few things I’ve built.<br />And what I learned along the way.</p></div>{projects.slice(0, 2).map(project => <article className={`project-feature ${project.type} reveal`} key={project.id}><div className="project-story"><div className="project-number">{project.number}<span> / {project.category}</span></div><h3>{project.title.split('\n').map((line, i) => <span key={line} className={i === 1 ? 'italic' : ''}>{line}</span>)}</h3><p className="project-name">{project.name}</p><p className="project-description">{project.description}</p><div className="project-stack">{project.stack.map(s => <span key={s}>{s}</span>)}</div><button className="text-link" onClick={() => setDialog({ type: 'project', id: project.id })}>Project notes <span>↗</span></button></div><div className="project-art"><ProjectPreview type={project.type} /><small className="illustration-caption">{project.note}</small></div></article>)}<article className="workbench reveal"><span className="workbench-number">03</span><div><span className="eyebrow red">STILL ON THE WORKBENCH</span><h3>YENRIX <em>— a streaming experiment.</em></h3><p>An Android prototype exploring configurable streaming settings and local preferences.</p></div><button className="round-arrow" aria-label="Read YENRIX project notes" onClick={() => setDialog({ type: 'project', id: 'yenrix' })}>↗</button></article></section>
      <section id="about" className="about-section section-wrap reveal"><div className="section-index"><span className="eyebrow red">03 / THE PERSON BEHIND THE CODE</span><span className="margin-note">Still curious.<br />Always learning.</span></div><div className="about-main"><h2>A builder, with an eye<br />for the <em>small things.</em></h2><p className="about-copy">{profile.about}</p><div className="skill-line">{profile.skills.map(s => <span key={s}>{s}</span>)}</div><div className="experience-list"><h3 className="eyebrow">A FEW CHAPTERS SO FAR</h3>{experience.map(e => <div className="experience-row" key={e.company}><span className="experience-date">{e.date}</span><div><h4>{e.company}</h4><span className="experience-role">{e.role}</span><p>{e.detail}</p></div></div>)}</div><p className="education"><span>THE FOUNDATION</span>{profile.education}</p></div></section>
      <section id="resume" className="resume-section section-wrap reveal"><div className="resume-copy"><span className="eyebrow red">04 / THE ONE-PAGE VERSION</span><h2>A little more<br /><em>on paper.</em></h2><p>My experience, projects, and skills.<br />One page. The actual résumé.</p><div className="resume-actions"><button className="solid-button" onClick={() => setDialog({ type: 'resume' })}>Peek inside <span>↗</span></button><a className="text-link" href="/rishabh-mishra-resume.pdf" download>Download PDF <span>↓</span></a></div></div><button className="resume-paper" aria-label="Preview Rishabh’s résumé" onClick={() => setDialog({ type: 'resume' })}><span className="paper-clip" /><img src="/resume-preview.webp" alt="A preview of Rishabh Mishra’s one-page résumé" width="595" height="842" loading="lazy" /><span className="resume-stamp">TAKE A<br />CLOSER LOOK ↗</span></button><span className="resume-margin margin-note">The details,<br />minus the scrolling.</span></section>
      <section id="notes" className="notes-section section-wrap"><div className="section-heading reveal"><div><span className="eyebrow red">05 / THE BLOG</span><h2>Notes from<br /><em>the margins.</em></h2></div><p>Short thoughts on building software.<br /><span className="draft-explainer">A few draft notes to start the conversation.</span></p></div><div className="notes-grid">{notes.map(note => <article className="note-item reveal" key={note.id}><div className="note-meta"><span>{note.number} / {note.category}</span><span>DRAFT</span></div><button className="note-open" onClick={() => setDialog({ type: 'note', id: note.id })}><h3>{note.title}</h3><p>{note.excerpt}</p><span className="note-bottom"><span>{note.reading} READ</span><span>Read note ↗</span></span></button></article>)}</div></section>
      <section id="contact" className="contact-section section-wrap reveal"><span className="eyebrow red">06 / START A CONVERSATION</span><div className="contact-layout"><h2>Good things<br />start with <em>hello.</em></h2><div className="contact-details"><span className="margin-note">Have something<br />in mind?</span><a className="contact-email" href={`mailto:${profile.email}`}>{profile.email} <span>↗</span></a><button className="copy-email" onClick={copyEmail} aria-live="polite">{copied ? 'Email copied ✓' : 'Copy email address'}</button><div className="contact-phone"><a href="tel:+917803894644">+91 78038 94644 ↗</a><span>Call me</span></div><div className="social-links"><a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></div></div></div></section>
      <footer className="site-footer section-wrap"><span>© {new Date().getFullYear()} RISHABH MISHRA</span><span className="footer-note">A little curiosity. One continuous thread.</span><a href="#home" aria-label="Back to top">BACK TO TOP ↑</a></footer>
    </main><Loop night={night} onResume={() => setDialog({ type: 'resume' })} />
    {dialog && <Modal title={dialog.type === 'resume' ? 'RISHABH MISHRA / RÉSUMÉ' : dialog.type === 'project' ? 'FROM THE PROJECT NOTEBOOK' : 'A NOTE FROM THE MARGINS'} onClose={() => setDialog(null)} wide={dialog.type === 'resume'}>
      {dialog.type === 'resume' && <><div className="resume-modal-toolbar"><h2>The one-page version.</h2><a className="solid-button" href="/rishabh-mishra-resume.pdf" download>Download PDF ↓</a></div><img className="full-resume" src="/resume-preview.webp" alt="Rishabh Mishra’s complete résumé, including skills, professional experience, projects, and education" width="1190" height="1684" /><a className="text-link resume-new-tab" href="/rishabh-mishra-resume.pdf" target="_blank" rel="noopener noreferrer">Open the accessible PDF in a new tab ↗</a></>}
      {selectedProject && <article className="project-modal-copy"><span className="eyebrow red">{selectedProject.number} / {selectedProject.category}</span><h2>{selectedProject.name}</h2><p>{selectedProject.description}</p><div className="project-stack">{selectedProject.stack.map(s => <span key={s}>{s}</span>)}</div><h3>What’s inside</h3><ul>{selectedProject.details.map(detail => <li key={detail}>{detail}</li>)}</ul><p className="project-modal-note">Project information is taken from my résumé. The portfolio visuals are interface illustrations.</p><a className="text-link" href={profile.github} target="_blank" rel="noopener noreferrer">Explore my GitHub profile ↗</a></article>}
      {selectedNote && <article className="note-modal-copy"><span className="eyebrow red">{selectedNote.category} / DRAFT NOTE / {selectedNote.reading} READ</span><h2>{selectedNote.title}</h2><p className="note-lede">{selectedNote.excerpt}</p>{selectedNote.paragraphs.map(p => <p key={p}>{p}</p>)}<span className="note-end">A thought to keep building on. ✳</span></article>}
    </Modal>}
  </>;
}
