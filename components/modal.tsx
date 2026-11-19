'use client';
import { useEffect, useRef, type ReactNode } from 'react';
export default function Modal({ title, onClose, children, wide = false }: { title: string; onClose: () => void; children: ReactNode; wide?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { const d = ref.current, previous = document.body.style.overflow; d?.showModal(); document.body.style.overflow = 'hidden'; return () => { d?.close(); document.body.style.overflow = previous; }; }, []);
  return <dialog ref={ref} className={`editorial-modal ${wide ? 'wide' : ''}`} aria-label={title} onCancel={e => { e.preventDefault(); onClose(); }} onClick={e => { if (e.target === e.currentTarget) onClose(); }}><div className="modal-surface"><header className="modal-head"><span className="eyebrow">{title}</span><button className="icon-button" aria-label="Close preview" onClick={onClose}>×</button></header>{children}</div></dialog>;
}
