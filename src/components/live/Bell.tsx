import { useEffect, useRef, useState } from "react";

/** A small hand bell: a few inharmonic partials with separate decays. */
function strike(ctx: AudioContext) {
  const now = ctx.currentTime;
  const out = ctx.createGain();
  out.gain.value = 0.16;
  out.connect(ctx.destination);
  [
    [1, 1, 4.2],
    [2.01, 0.6, 3],
    [2.76, 0.42, 2.2],
    [4.07, 0.26, 1.3],
    [5.43, 0.16, 0.8],
  ].forEach(([ratio, level, decay]) => {
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.frequency.value = 622 * ratio;
    env.gain.setValueAtTime(0, now);
    env.gain.linearRampToValueAtTime(level, now + 0.004);
    env.gain.exponentialRampToValueAtTime(0.0001, now + decay);
    osc.connect(env).connect(out);
    osc.start(now);
    osc.stop(now + decay);
  });
}

const WORLDS = [
  "A quiet world. The bell hangs still.",
  "The first ring. Dust starts to lift.",
  "The second. The sky turns the colour of sand.",
  "The third. This world is ending, and Mesüt moves on.",
];

export function Bell() {
  const [rings, setRings] = useState(0);
  const audio = useRef<AudioContext>(null);
  useEffect(() => () => void audio.current?.close(), []);

  const ring = () => {
    try {
      audio.current ??= new AudioContext();
      void audio.current.resume();
      strike(audio.current);
    } catch {
      /* no sound available: the world still changes */
    }
    setRings((r) => (r + 1) % WORLDS.length);
  };

  return (
    <div className="bell" data-world={rings}>
      <div className="bell-figure">
        <img
          src="/projects/mesut/mesut-cutout.webp"
          alt="Mesüt holding the Zenith Staff"
          width={724}
          height={1024}
          loading="lazy"
        />
        <button type="button" className="bell-button" onClick={ring} aria-label="Ring the bell on the staff">
          <span key={rings} className={rings ? "bell-wave" : "bell-hint"} />
        </button>
      </div>
      <div className="bell-side">
        <p className="bell-world" role="status">
          {WORLDS[rings]}
        </p>
        <button type="button" className="button" onClick={ring}>
          {rings === WORLDS.length - 1 ? "Find another world" : "Ring it"}
        </button>
      </div>
    </div>
  );
}
