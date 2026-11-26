'use client';
import { useEffect, useState } from 'react';
import Header from '../components/Header';
import { Intro, Work, About, Resume, Notes, Contact } from '../components/PortfolioSections';
import DetailDialog from '../components/DetailDialog';
import { useTheme } from '../hooks/useTheme.js';

export default function Home() {
  const [selection, setSelection] = useState(null);
  const { theme, changeTheme, night, clock } = useTheme();
  const openResume = () => setSelection({ type: 'resume' });

  // Each card animates once, the first time it becomes visible.
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('entered');
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header onResume={openResume} />
      <main id="main">
        <Intro onResume={openResume} clock={clock} night={night} />
        <Work onProject={item => setSelection({ type: 'project', item })} />
        <About />
        <Resume onResume={openResume} />
        <Notes onNote={item => setSelection({ type: 'note', item })} />
        <Contact theme={theme} onThemeChange={changeTheme} />
      </main>
      {selection && <DetailDialog selection={selection} onClose={() => setSelection(null)} />}
    </>
  );
}
