'use client';
import { useEffect, useRef, useState } from 'react';
import { Costume, automaticOutfit, type Outfit } from './loop-atelier';
import { useLoopLife } from './use-loop-life';
import { guideAnswer } from '@/lib/loop-guide';

// Each cell is one stitch in Loop’s sprite.
const wool = [
  '.......kkkkkk.......',
  '.....kkhhhhhhkk.....',
  '....khhhhlhhhohk....',
  '...khhllhhhoohhhk...',
  '..khhlhhhoohhhllhk..',
  '..khhhhoohhhllhhhk..',
  '.khhhoohhhllhhhoohk.',
  '.khhohhhllhhhoohhhk.',
  '.kohhhllhhhoohhhllk.',
  '.khhllhhhoohhhllhhk.',
  '.kllhhhoohhhllhhook.',
  '.khhhoohhhllhhhoook.',
  '..koohhhllhhhohhsk..',
  '..khhhllhhhoohsssk..',
  '...kllhhhoohssssk...',
  '....khhoohssossk....',
  '.....kksssssskk.....',
  '.......kkkkkk.......',
];
const yarnPalette: Record<string,string> = {k:'#582b29', h:'#dd6448', l:'#ffad76', o:'#bd4839', s:'#9d3934'};
const stitches = wool.flatMap((row,y) => Array.from(row, (cell,x) => cell === '.' ? null :
  <rect key={y*32+x} x={8+x} y={6+y} width="1" height="1" fill={yarnPalette[cell]} />));
function PixelEye({x, faint, asleep}:{x:number;faint:boolean;asleep:boolean}) {
  return <g transform={`translate(${x} 13)`}>
    {faint ? <path d="M0 0h1v1H0z M2 0h1v1H2z M1 1h1v1H1z M0 2h1v1H0z M2 2h1v1H2z"/> :
      asleep ? <path d="M0 1h3v1H0z"/> : <><path d="M0 0h2v3H0z"/><rect width="1" height="1" fill="#fff1cf"/></>}
  </g>;
}
export function LoopDrawing({night=false, faint=false, outfit='everyday'}:{night?:boolean;faint?:boolean;outfit?:Outfit}) {
  return <svg className="loop-drawing" viewBox="0 0 36 31" shapeRendering="crispEdges" aria-hidden="true">
    <path fill="#ad4636" d="M26 18h3v-2h3v1h-2v3h-4z"/>
    <g fill="#64352d"><path className="pixel-foot" d="M13 22h2v4h-4v-2h2z"/><path className="pixel-foot" d="M21 22h2v2h2v2h-4z"/></g>
    {stitches}
    <path fill="#e78259" d="M7 16h3v3H8v-1H7z M26 16h3v2h-1v1h-2z"/>
    <g className="pixel-face" fill="#40282b">
      <PixelEye x={13} faint={faint} asleep={night}/><PixelEye x={20} faint={faint} asleep={night}/>
      <path d={faint ? 'M17 18h2v2h-2z' : 'M16 17h1v1h2v-1h1v2h-4z'}/>
    </g>
    <g transform="scale(.2)"><Costume outfit={outfit}/></g>
    {faint && <g fill="#d59b42" className="pixel-stars"><path d="M7 4h1v1h1v1H8v1H7V6H6V5h1z M26 2h1v1h1v1h-1v1h-1V4h-1V3h1z"/></g>}
  </svg>;
}

type ChatMessage = { role: 'user' | 'assistant'; content: string };
type LoopResponse = { mode?: 'ai' | 'guide'; answer?: string; error?: string; notice?: string };
export default function Loop({ night, onResume }: { night: boolean; onResume: () => void }) {
  const [open, setOpen] = useState(false), [input, setInput] = useState(''), [busy, setBusy] = useState(false);
  const [mode, setMode] = useState<'ai' | 'guide'>('guide');
  const [notice, setNotice] = useState('');
  const [nameVisible, setNameVisible] = useState(true);
  const nameTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  function showName() {
    clearTimeout(nameTimer.current);
    setNameVisible(true);
    nameTimer.current = setTimeout(() => setNameVisible(false), 2200);
  }
  useEffect(() => {
    showName();
    return () => clearTimeout(nameTimer.current);
  }, []);
  const life = useLoopLife(open, () => setOpen(true));
  const [outfit, setOutfit] = useState<Outfit>('everyday');
  useEffect(() => {
    const update = () => setOutfit(automaticOutfit());
    update();
    const timer = setInterval(update, 60000);
    return () => clearInterval(timer);
  }, []);
  const [messages, setMessages] = useState<ChatMessage[]>([{ role: 'assistant', content: 'Hi, I’m Loop. A little yarn, a little curiosity. Ask me about Rishabh’s work, skills, or résumé.' }]);
  const inputRef = useRef<HTMLInputElement>(null), logRef = useRef<HTMLDivElement>(null);
  useEffect(() => { fetch('/api/loop').then(async r => { const d = await r.json() as LoopResponse; setMode(d.mode === 'ai' ? 'ai' : 'guide'); }).catch(() => {}); }, []);
  useEffect(() => { if (open) inputRef.current?.focus(); }, [open]);
  useEffect(() => { logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: 'smooth' }); }, [messages, busy, open]);
  useEffect(() => { const close = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); }; window.addEventListener('keydown', close); return () => window.removeEventListener('keydown', close); }, []);
  async function ask(question: string) {
    if (busy || !question.trim()) return;
    const q = question.trim().slice(0, 1200);
    setMessages(old => [...old, { role: 'user', content: q }]); setInput(''); setBusy(true); setNotice('');
    try {
      const response = await fetch('/api/loop', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: q, history: messages.slice(1).slice(-6) }), signal: AbortSignal.timeout(22000) });
      const data = await response.json() as LoopResponse;
      if (!response.ok) { setNotice(data.error || 'Could not send. Please try again.'); return; }
      const answer = data.answer;
      if (typeof answer !== 'string') throw new Error('No answer received');
      setMode(data.mode === 'ai' ? 'ai' : 'guide'); setNotice(data.notice || ''); setMessages(old => [...old, { role: 'assistant', content: answer }]);
    } catch { setMode('guide'); setNotice('Offline portfolio guide'); setMessages(old => [...old, { role: 'assistant', content: guideAnswer(q) }]); }
    finally { setBusy(false); inputRef.current?.focus(); }
  }
  return <aside ref={life.ref} className="loop-widget" data-life={life.activity}>
    {open && <section className="loop-chat" role="dialog" aria-labelledby="loop-title" aria-modal="false">
      <div className="chat-head"><div><span className="eyebrow">YOUR LITTLE THREAD GUIDE</span><h2 id="loop-title">Ask Loop</h2></div><button className="icon-button" onClick={() => setOpen(false)} aria-label="Close Loop chat">×</button></div>
      <div className="loop-chat-content">
      <div className="chat-status"><span className={mode === 'ai' ? 'status-dot ai' : 'status-dot'} />{mode === 'ai' ? 'AI guide · portfolio questions' : 'Portfolio guide · preset answers'}</div>
      <div className="chat-log" ref={logRef} role="log" aria-live="polite" aria-relevant="additions text">{messages.map((m, i) => <div className={`chat-message ${m.role}`} key={i}><span>{m.role === 'assistant' ? 'LOOP' : 'YOU'}</span><p>{m.content}</p></div>)}{busy && <p className="thinking">Untangling that thought<span>…</span></p>}</div>
      <div className="chat-prompts"><button disabled={busy} onClick={() => ask('What projects has Rishabh built?')}>Projects ↗</button><button disabled={busy} onClick={() => ask('Tell me about his experience')}>Experience ↗</button><button onClick={() => { setOpen(false); onResume(); }}>Peek résumé ↗</button></div>
      <form className="chat-form" onSubmit={e => { e.preventDefault(); void ask(input); }}><label className="sr-only" htmlFor="loop-input">Ask Loop about Rishabh</label><input id="loop-input" ref={inputRef} value={input} onChange={e => setInput(e.target.value)} maxLength={1200} placeholder="Follow a thought…" autoComplete="off" /><button disabled={busy || !input.trim()} type="submit" aria-label="Send question">↗</button></form>
      {notice && <p className="chat-notice" role="status">{notice}</p>}<p className="chat-footnote">A guide to this portfolio. For anything else, ask Rishabh.</p></div>
    </section>}
    <button className={`loop-launcher ${open ? 'is-open' : ''}`} {...life.handlers} onPointerDown={showName} onFocus={showName}
      aria-label="Ask Loop" aria-description="Double tap to chat. Tap once to say hello."
      aria-expanded={open} title="Double tap to ask Loop">
      {life.activity === 'fly' && <span className="loop-wind" aria-hidden="true"><i/><i/><i/></span>}
      <span className="loop-pose"><LoopDrawing faint={life.activity === 'faint'} night={life.activity === 'sleep' || (night && life.activity === 'sit')} outfit={outfit} /></span>
      {life.activity === 'eat' && <span className="loop-biscuit" aria-hidden="true" />}
      <span className="loop-mood loop-name" data-visible={nameVisible} aria-hidden="true">Loop</span>
    </button>
  </aside>;
}
