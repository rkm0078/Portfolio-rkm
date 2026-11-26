import { useEffect, useRef, useState } from 'react';
import LoopDrawing from './LoopDrawing';

const activityDuration = {
  curious: 2500, walk: 2900, play: 3400, eat: 3500, happy: 2300,
  angry: 2400, sad: 3000, surprised: 2300, shy: 2900, sleep: 5200, dizzy: 2400,
};

const activities = Object.keys(activityDuration);
const firstActivities = ['curious', 'walk', 'eat', 'happy', 'play'];
const reactions = { happy: '♡', angry: '✦', surprised: '!', sleep: 'z Z' };

// The first lines fit what Loop is doing. The common replies give later taps variety.
const activityReplies = {
  sleep: [{ mood: 'sleep', text: 'Huh? Five more minutes…' }],
  eat: [{ mood: 'happy', text: 'One sec. Still chewing!' }],
  play: [{ mood: 'happy', text: 'Did you see that bounce?' }],
  walk: [{ mood: 'curious', text: 'Coming with me?' }],
  sad: [{ mood: 'shy', text: 'Oh. Hi there.' }],
  angry: [{ mood: 'angry', text: 'Hey! Give me a minute.' }],
};
const commonReplies = [
  { mood: 'curious', text: 'What happened?' },
  { mood: 'happy', text: 'Oh, hi! You found me.' },
  { mood: 'surprised', text: 'Whoa! That startled me.' },
  { mood: 'shy', text: 'Were you looking at me?' },
  { mood: 'angry', text: 'Hey! That tickles.' },
  { mood: 'happy', text: 'I’m Loop. Nice to see you!' },
];

function nextActivity({ mood, take }) {
  if (take + 1 < firstActivities.length) return firstActivities[take + 1];
  if (mood === 'eat') return 'happy';
  if (mood === 'sleep') return 'curious';
  const choices = activities.filter(activity => activity !== mood);
  return choices[Math.floor(Math.random() * choices.length)];
}

export default function LoopPlayground() {
  const stage = useRef(null);
  const [scene, setScene] = useState({ mood: 'curious', take: 0 });
  const [running, setRunning] = useState(false);
  const [reply, setReply] = useState(null);
  const lastTap = useRef({ time: -Infinity, streak: 0 });

  function greet() {
    const now = performance.now();
    const streak = now - lastTap.current.time < 1200 ? lastTap.current.streak + 1 : 1;
    lastTap.current = { time: now, streak };
    const options = streak >= 3
      ? [{ mood: 'angry', text: 'Easy! I’m all tangled now.' }, { mood: 'angry', text: 'Hey, go easy on the wool!' }]
      : [...(activityReplies[scene.mood] || []), ...commonReplies];
    const choices = options.filter(option => option.text !== reply?.text);
    const next = choices[Math.floor(Math.random() * choices.length)];
    setReply({ ...next, time: now });
  }

  useEffect(() => {
    if (!reply) return;
    const timer = setTimeout(() => setReply(null), 2800);
    return () => clearTimeout(timer);
  }, [reply]);

  // Pause both the timer and the drawing when Loop is offscreen or motion is reduced.
  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let inView = !('IntersectionObserver' in window);
    function sync() {
      setRunning(inView && !document.hidden && !motion.matches);
    }

    const observer = inView ? null : new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    }, { threshold: 0.15 });
    observer?.observe(stage.current);
    sync();
    motion.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
      observer?.disconnect();
      motion.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);

  useEffect(() => {
    if (!running) return;
    const delay = activityDuration[scene.mood] + Math.random() * 650;
    const timer = setTimeout(() => {
      setScene(previous => ({ mood: nextActivity(previous), take: previous.take + 1 }));
    }, delay);
    return () => clearTimeout(timer);
  }, [running, scene]);

  const { mood, take } = scene;
  return (
    <figure className="loop-playground" aria-label="Loop, an animated yarn ball">
      <div className="loop-track" ref={stage} data-mood={mood} data-running={running} data-talking={Boolean(reply)}>
        <span className="loop-name-tag" aria-hidden="true">Loop</span>
        <div className="loop-speech" role="status">{reply?.text}</div>
        <div className="loop-scene">
          {/* Keep the button mounted so changing activities never moves keyboard focus. */}
          <button className="loop-runner" type="button" onClick={greet} aria-label="Say hello to Loop">
            <LoopDrawing key={take} mood={reply?.mood || mood} snacking={mood === 'eat'} />
            {reactions[reply?.mood || mood] && (
              <span className="loop-fx" aria-hidden="true">{reactions[reply?.mood || mood]}</span>
            )}
          </button>
          {mood === 'play' && <span className="loop-ball" key={take} aria-hidden="true" />}
        </div>
      </div>
    </figure>
  );
}
