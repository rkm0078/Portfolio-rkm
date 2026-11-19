'use client';
import { useEffect, useRef, useState, type MouseEvent } from 'react';

const activities = ['walk', 'sit', 'run', 'eat', 'sleep', 'watch', 'hover', 'fly'] as const;
type Activity = typeof activities[number] | 'fall' | 'faint' | 'wake' | 'curious';
const duration: Record<Activity, number> = {
  walk: 3200, sit: 3400, run: 1200, eat: 3000, sleep: 5200, watch: 2600,
  hover: 2200, fly: 1600, fall: 650, faint: 3200, wake: 950, curious: 1000
};

export function useLoopLife(open: boolean, openChat: () => void) {
  const ref = useRef<HTMLElement>(null);
  const [activity, setActivity] = useState<Activity>('sit');
  const [reduced, setReduced] = useState(false);
  const [turn, setTurn] = useState(0);
  const deck = useRef<Activity[]>([]);
  const lastTap = useRef(0);
  function place(x:number, y:number, ms = 0) {
    const el = ref.current;
    if (!el) return;
    el.style.transitionDuration = ms + 'ms';
    el.style.left = Math.max(12, Math.min(x, innerWidth - el.offsetWidth - 12)) + 'px';
    el.style.top = Math.max(18, Math.min(y, innerHeight - el.offsetHeight - 12)) + 'px';
    el.style.right = el.style.bottom = 'auto';
  }
  useEffect(() => {
    const mq = matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(mq.matches);
    const resize = () => { const r = ref.current?.getBoundingClientRect(); if (r) place(r.left, r.top); };
    sync(); resize();
    mq.addEventListener('change', sync); window.addEventListener('resize', resize);
    return () => { mq.removeEventListener('change', sync); window.removeEventListener('resize', resize); };
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || open) return;
    if (reduced && activity !== 'curious') {
      const r = el.getBoundingClientRect(); place(r.left, r.top); return;
    }
    const r = el.getBoundingClientRect();
    const floor = innerHeight - r.height - 14;
    const opposite = r.left + r.width / 2 < innerWidth / 2 ? 1 : -1;
    if (activity === 'walk' || activity === 'run') {
      place(r.left + opposite * innerWidth * (.28 + Math.random() * .32), floor, duration[activity] - 160);
    } else if (activity === 'fly') {
      el.style.setProperty('--flight-direction', String(opposite));
      place(r.left + opposite * innerWidth * .24, 20, 1400);
    } else if (activity === 'fall') {
      place(r.left, floor, 580);
    }
    function look(e: globalThis.PointerEvent) {
      if (e.pointerType === 'touch') return;
      const x = Math.max(-5, Math.min(5, (e.clientX - r.left - r.width / 2) / 30));
      const y = Math.max(-4, Math.min(4, (e.clientY - r.top - r.height / 2) / 30));
      el!.style.setProperty('--gaze-x', x + 'px'); el!.style.setProperty('--gaze-y', y + 'px');
    }
    if (activity === 'watch') window.addEventListener('pointermove', look);
    const timer = window.setTimeout(() => {
      const next: Partial<Record<Activity, Activity>> = { curious: reduced ? 'sit' : 'walk', fly:'fall', fall:'faint', faint:'wake' };
      if (next[activity]) { setActivity(next[activity]!); return; }
      if (!deck.current.length) {
        deck.current = [...activities];
        for (let i = deck.current.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [deck.current[i], deck.current[j]] = [deck.current[j], deck.current[i]];
        }
        if (deck.current.at(-1) === activity) deck.current.reverse();
      }
      setActivity(deck.current.pop()!);
      setTurn(n => n + 1);
    }, duration[activity]);
    return () => { clearTimeout(timer); window.removeEventListener('pointermove', look); };
  }, [activity, open, reduced, turn]);

  function click(e: MouseEvent<HTMLButtonElement>) {
    const rect = ref.current?.getBoundingClientRect();
    if (rect) place(rect.left, rect.top);
    const now = performance.now();
    if (!e.detail || (lastTap.current && now - lastTap.current <= 400)) {
      lastTap.current = 0; setActivity('sit'); openChat();
    } else {
      lastTap.current = now; setActivity('curious'); setTurn(n => n + 1);
    }
  }
  return { ref, activity, handlers:{onClick:click} };
}
