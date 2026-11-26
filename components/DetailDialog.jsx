import Modal from './modal';
import ProjectPreview from './project-preview';
import { profile } from '../lib/content.js';

const resumeFile = '/rishabh-mishra-resume.pdf';

export default function DetailDialog({ selection, onClose }) {
  const { type, item } = selection;
  const title = type === 'resume' ? 'Résumé' : item.name || item.title;
  return (
    <Modal title={title} onClose={onClose} wide={type === 'resume'}>
      {type === 'resume' && <>
        <div className="actions">
          <a className="primary" href={resumeFile} download>Download PDF ↓</a>
          <a className="underline-link" href={resumeFile} target="_blank" rel="noreferrer">Open PDF ↗</a>
        </div>
        <img className="full-resume" src="/resume-preview.webp" alt="Rishabh Mishra’s résumé. The full text is available through Open PDF." />
      </>}
      {type === 'project' && <>
        <p className="kicker">{item.category}</p>
        <p className="lead">{item.description}</p>
        <ul className="skills">{item.stack.map(skill => <li key={skill}>{skill}</li>)}</ul>
        <h3>What it does</h3>
        <ul>{item.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
        {item.type !== 'stream' && <figure className="project-illustration">
          <ProjectPreview type={item.type} /><figcaption>Interface illustration</figcaption>
        </figure>}
        <a className="underline-link" href={profile.github}>GitHub profile ↗</a>
      </>}
      {type === 'note' && <>
        <p className="kicker">{item.category} · Draft · {item.reading}</p>
        <p className="lead">{item.excerpt}</p>
        {item.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      </>}
    </Modal>
  );
}
