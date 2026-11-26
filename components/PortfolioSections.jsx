import { useState } from 'react';
import { experience, notes, profile, projects } from '../lib/content.js';
import ThreadStudy from './ThreadStudy';
import LoopPlayground from './LoopPlayground';

export function Intro({ onResume, clock, night }) {
  const [firstName, ...familyName] = profile.name.split(' ');
  const [city, , country] = profile.location.split(', ');
  return (
    <section id="home" className="hero wrap">
      <div className="intro-copy">
        <p className="kicker"><b className="orange-square" />{profile.role}</p>
        <h1>{firstName}<br />{familyName.join(' ')}<span>.</span></h1>
        <p className="intro-text">{profile.intro}</p>
        <div className="actions">
          <a className="primary" href="#work">Selected work <span>↓</span></a>
          <button className="underline-link" onClick={onResume}>View résumé <span>↗</span></button>
        </div>
        <p className="location"><span aria-hidden="true">⌖</span> {city}, {country} <i /> <time>{clock || 'IST'}</time></p>
      </div>
      <div>
        <ThreadStudy night={night} />
        <LoopPlayground />
      </div>
    </section>
  );
}

export function Work({ onProject }) {
  return (
    <section id="work" className="section wrap">
      <h2>Selected work<span className="count">({String(projects.length).padStart(2, '0')})</span></h2>
      <div className="work-grid">
        {projects.map(project => (
          <button key={project.id} className="project-card reveal" onClick={() => onProject(project)}>
            <span className={'project-cover ' + project.type} aria-hidden="true">
              {project.type === 'library' && <span className="book-art"><i /><i /><i /><i /><i /></span>}
              {project.type === 'chat' && <span className="chat-art"><i /><i /></span>}
              {project.type === 'stream' && <span className="stream-art">{Array.from({length: 19}, (_, i) =>
                <i key={i} style={{ height: (16 + 65 * Math.abs(Math.sin(i * 0.56) * Math.cos(i * 0.3))) + '%' }} />
              )}</span>}
            </span>
            <span className="card-meta">{project.category}</span>
            <span className="card-title">{project.name}<span className="arrow">↗</span></span>
            <span className="card-stack">{project.stack.join(' · ')}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="section split wrap">
      <h2>About me</h2>
      <div className="reading-column">
        <p className="lead">{profile.about}</p>
        <h3 className="kicker">Technologies</h3>
        <ul className="skills">{profile.skills.map(skill => <li key={skill}>{skill}</li>)}</ul>
        <h3 className="kicker">Experience</h3>
        {experience.map(job => (
          <article className="experience reveal" key={job.company}>
            <div><h4>{job.company}</h4><small>{job.date}</small></div>
            <strong>{job.role}</strong><p>{job.detail}</p>
          </article>
        ))}
        <h3 className="kicker">Education</h3><p>{profile.education}</p>
      </div>
    </section>
  );
}

export function Resume({ onResume }) {
  return (
    <section id="resume" className="section resume-strip wrap">
      <div><h2>Résumé</h2><p>Experience, education, and selected projects on one page.</p></div>
      <div className="actions">
        <button className="primary" onClick={onResume}>Preview résumé <span>↗</span></button>
        <a className="underline-link" href="/rishabh-mishra-resume.pdf" download>Download PDF ↓</a>
      </div>
    </section>
  );
}

export function Notes({ onNote }) {
  return (
    <section id="notes" className="section split wrap">
      <h2>Field notes</h2>
      <div>{notes.map(note => (
        <button className="note-row reveal" key={note.id} onClick={() => onNote(note)}>
          <span className="card-meta">{note.category} · DRAFT · {note.reading}</span>
          <span className="card-title">{note.title}<span className="arrow">↗</span></span>
          <span className="card-stack">{note.excerpt}</span>
        </button>
      ))}</div>
    </section>
  );
}

export function Contact({ theme, onThemeChange }) {
  const [status, setStatus] = useState('');
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus('Email copied');
    } catch {
      setStatus('Select and copy the email address above.');
    }
  }
  return (
    <section className="contact" id="contact"><div className="wrap">
      <h2>Get in touch<span>.</span></h2>
      <a className="email" href={'mailto:' + profile.email}>{profile.email} ↗</a>
      <div className="contact-actions">
        <button onClick={copyEmail}>Copy email</button>
        <a href={'tel:' + profile.phone.replace(/\s/g, '')}>{profile.phone}</a>
        <a href={profile.github}>GitHub ↗</a><a href={profile.linkedin}>LinkedIn ↗</a>
      </div>
      <small role="status">{status}</small>
      <footer>
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <label className="theme-picker">
          Theme
          <select aria-label="Color theme" value={theme} onChange={event => onThemeChange(event.target.value)}>
            <option value="auto">Auto</option>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </label>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div></section>
  );
}
