// Each expression changes the face independently of the yarn and tail.
const mouths = {
  curious: 'M59 71q7 6 14 0',
  happy: 'M56 68q10 16 20 0Z',
  play: 'M56 69q10 12 20 0Z',
  eat: 'M61 70q5-5 10 0q-5 7-10 0Z',
  angry: 'M59 74q7-7 14-1',
  sad: 'M58 75q8-9 16 0',
  sleep: 'M61 70q5 3 10 0',
  surprised: 'M61 70a5 5 0 1 0 10 0a5 5 0 1 0-10 0',
  shy: 'M60 70q6 5 12 0',
  dizzy: 'M61 72q5-6 10 0',
};

function Eye({ x, mood }) {
  if (mood === 'sleep' || mood === 'happy') {
    const curve = mood === 'sleep' ? 'M-8 -1q8 8 16 0' : 'M-8 2q8-10 16 0';
    return <path d={curve} transform={`translate(${x} 55)`} className="loop-face-line" />;
  }
  if (mood === 'dizzy') {
    return <path d="M-5 -4l10 8m0-8l-10 8" transform={`translate(${x} 55)`} className="loop-face-line" />;
  }
  return (
    <g className="loop-eye">
      <ellipse cx={x} cy="55" rx="10" ry={mood === 'surprised' ? 13 : 11} fill="#fdfaf2" />
      <g transform={`translate(${x} 55)`}><g className="loop-pupil">
        <ellipse rx="5.8" ry="7" fill="#131313" />
        <circle cx="-2" cy="-2.8" r="2.3" fill="white" />
        <circle cx="2" cy="2.7" r=".85" fill="white" />
      </g></g>
    </g>
  );
}

export default function LoopDrawing({ mood = 'curious', snacking = false }) {
  return (
    <svg className="loop-drawing" data-expression={mood} viewBox="0 0 154 115" aria-hidden="true">
      <path className="loop-tail" d="M103 75c17-10 34-5 28 7-3 6-16 8-15 16 1 10 20 12 28 3" />
      <g className="loop-limbs">
        <path d="M27 73q-11 1-13-9m90 11q10 0 13-8" />
        <path className="loop-foot" d="M48 94l-3 10H34m49-10 4 10h11" />
      </g>
      <circle className="loop-yarn" cx="65" cy="55" r="45" />
      {/* Three changes in direction make the strands read as overlapping wraps. */}
      <g className="loop-strands">
        <path d="M53 15Q24 43 39 88M65 12Q44 24 36 45M78 14Q61 20 48 35" />
        <path d="M65 21Q84 23 100 41M56 27Q78 30 91 43M82 19Q93 23 99 31" />
        <path d="M42 78Q68 92 99 78M47 88Q67 99 89 89" />
      </g>
      <ellipse cx="66" cy="60" rx="33" ry="23" className="loop-face-patch" />
      <g className="loop-face">
        <Eye x={53} mood={mood} />
        <Eye x={79} mood={mood} />
        {(mood === 'angry' || mood === 'sad') && <path className="loop-face-line"
          d={mood === 'angry' ? 'M43 41l15 5m15 0 15-5' : 'M45 44q5 1 10-4m21 0q5 5 10 4'} />}
        <path className="loop-face-line loop-mouth" d={mouths[mood] || mouths.curious} />
        {(mood === 'shy' || mood === 'happy') && <path className="loop-blush" d="M42 67h6m36 0h6" />}
        {mood === 'sad' && <path className="loop-tear" d="M86 65q-6 7 0 8 6-1 0-8Z" />}
      </g>
      {snacking && <path className="loop-snack-yarn" pathLength="1"
        d="M71 71c19 1 23 16 39 17 9 0 3-14-5-12-10 2-1 24 19 25 11 0 17-5 22-1" />}
    </svg>
  );
}
