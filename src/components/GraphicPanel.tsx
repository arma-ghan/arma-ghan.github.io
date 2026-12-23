import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowRight, Pause, Play, SkipForward } from "lucide-react";
import { PageLink } from "@/components/PageLink";
import { graphic } from "@/lib/data";

const pieces = [
  graphic.overthinking,
  graphic.rasa,
  graphic.rayRiley,
  graphic.rahul,
  graphic.zara,
  graphic.axar,
];

/** Graphic design as one entry in Work: a single piece shows, and the rest take turns. */
export function GraphicPanel() {
  const panel = useRef<HTMLElement>(null);
  const [now, setNow] = useState(0);
  const [playing, setPlaying] = useState(true);
  const piece = pieces[now];

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);

  useEffect(() => {
    if (!playing) return;
    let onScreen = false;
    const watch = new IntersectionObserver(([e]) => (onScreen = e.isIntersecting), {
      threshold: 0.4,
    });
    watch.observe(panel.current!);
    const t = setInterval(() => {
      if (onScreen && !document.hidden) setNow((i) => (i + 1) % pieces.length);
    }, 3200);
    return () => {
      clearInterval(t);
      watch.disconnect();
    };
  }, [playing]);

  // The header takes its text colour from whatever is under it.
  useEffect(() => {
    dispatchEvent(new Event("fieldchange"));
  }, [now]);

  return (
    <section
      ref={panel}
      className="panel panel--graphic"
      style={{ "--field": piece.field, "--on-field": piece.ink } as CSSProperties}
      data-field="clear"
      aria-label={graphic.title}
    >
      <PageLink to={graphic.to} className="panel-link">
        <div className="panel-picture">
          {pieces.map(({ title, picture: p }, i) => (
            <img
              key={title}
              className={i === now ? "on" : ""}
              src={p.src}
              srcSet={`${p.src.replace(".webp", "-800.webp")} 800w, ${p.src} ${p.w}w`}
              sizes="(max-width: 760px) 90vw, 46vw"
              alt=""
              width={p.w}
              height={p.h}
              loading="lazy"
            />
          ))}
        </div>
        <h3 className="panel-title">{graphic.title}</h3>
        <div className="line">
          <p>{graphic.line}</p>
          <p className="line-go">
            See all six
            <ArrowRight className="icon" aria-hidden />
          </p>
        </div>
      </PageLink>
      <div className="panel-turns">
        <button
          type="button"
          onClick={() => setPlaying(!playing)}
          aria-label={playing ? "Pause the pictures" : "Play the pictures"}
        >
          {playing ? <Pause className="icon" /> : <Play className="icon" />}
        </button>
        <button
          type="button"
          onClick={() => setNow((now + 1) % pieces.length)}
          aria-label="Next picture"
        >
          <SkipForward className="icon" />
        </button>
        <span>{piece.title}</span>
      </div>
    </section>
  );
}
