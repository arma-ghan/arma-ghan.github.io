import { useEffect, useRef, useState } from "react";
import { Face } from "@/components/Face";
import { PageLink } from "@/components/PageLink";
import { projects, siteConfig, works } from "@/lib/data";

/** Middle of the right lens in the drawing's own units, and its safe half-size. */
const LENS = { x: 279, y: 257, halfW: 26, halfH: 15 };
const clamp = (n: number) => Math.max(0, Math.min(1, n));
const ease = (t: number) => t * t * (3 - 2 * t);

/**
 * The opening scene. The lenses show whichever project you point at; scrolling
 * travels through the right lens until the first project fills the screen.
 */
export function Hero() {
  const [seen, setSeen] = useState(0);
  const touched = useRef(false);
  const scene = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const slot = useRef<HTMLDivElement>(null);
  const camera = useRef<SVGGElement>(null);
  const through = useRef<SVGImageElement>(null);
  const first = projects[0];

  // Until someone points at a project, keep looking around.
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => {
      if (!touched.current && scrollY < 40 && !document.hidden)
        setSeen((i) => (i + 1) % works.length);
    }, 2400);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let queued = 0;
    const frame = () => {
      queued = 0;
      const S = stage.current, C = camera.current, I = through.current;
      if (!S || !C || !I || !slot.current || !scene.current) return;
      const vw = S.clientWidth, vh = S.clientHeight;
      const run = scene.current.offsetHeight - vh;
      const p = clamp(-scene.current.getBoundingClientRect().top / run);
      const box = slot.current.getBoundingClientRect();
      const host = S.getBoundingClientRect();
      const unit = box.width / 480;
      const zoom = ease(clamp(p / 0.72));

      const end = Math.max(vw / 2 / LENS.halfW, vh / 2 / LENS.halfH) / unit;
      const k = Math.exp(Math.log(end) * zoom);
      // where the lens sits, travelling from its place in the drawing to mid-screen
      const mx = (vw / 2 - (box.left - host.left)) / unit;
      const my = (vh / 2 - (box.top - host.top)) / unit;
      const x = LENS.x + (mx - LENS.x) * zoom;
      const y = LENS.y + (my - LENS.y) * zoom;
      C.setAttribute(
        "transform",
        p === 0
          ? ""
          : `translate(${x} ${y}) scale(${k}) translate(${-LENS.x} ${-LENS.y})`,
      );

      // the picture grows on its own schedule: lens-sized first, screen-sized last
      // always just enough to fill whatever part of the lens is on screen
      const u = unit * k;
      const cx = box.left - host.left + x * unit;
      const cy = box.top - host.top + y * unit;
      const needW = Math.min(196, (2 * Math.max(cx, vw - cx)) / u);
      const needH = Math.min(62, (2 * Math.max(cy, vh - cy)) / u);
      const w = Math.max(needW, (needH * 16) / 9);
      I.setAttribute("width", String(w));
      I.setAttribute("height", String((w * 9) / 16));
      I.setAttribute("x", String(LENS.x - w / 2));
      I.setAttribute("y", String(LENS.y - (w * 9) / 32));
      I.style.opacity = String(clamp(p / 0.06));

      S.style.setProperty("--p", String(p));
      S.style.setProperty("--leave", String(clamp(p / 0.28)));
      S.classList.toggle("travelling", p > 0.02);
    };
    const queue = () => {
      queued ||= requestAnimationFrame(frame);
    };
    frame();
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(queued);
      removeEventListener("scroll", queue);
      removeEventListener("resize", queue);
    };
  }, []);

  const look = (i: number) => () => {
    touched.current = true;
    setSeen(i);
  };

  return (
    <section className="hero" ref={scene}>
      <div className="hero-stage" ref={stage} data-field="clear">
        <div className="hero-face" ref={slot}>
          <Face
            id="hero"
            draw
            camera={camera}
            label="Armaghan’s hand-drawn self-portrait, with his projects showing in the glasses"
            lenses={
              <>
                <rect className="lens-tint" x="15" y="220" width="370" height="75" />
                {works.map((p, i) => (
                  <g key={p.to} className={i === seen ? "seen on" : "seen"}>
                    <image href={p.lens} x="20" y="221" width="129" height="74" preserveAspectRatio="xMidYMid slice" />
                    <image href={p.lens} x="193" y="206" width="184" height="104" preserveAspectRatio="xMidYMid slice" />
                  </g>
                ))}
                <image
                  ref={through}
                  href={`/marks/${first.slug}-scene.svg`}
                  preserveAspectRatio="xMidYMid slice"
                  style={{ opacity: 0 }}
                />
              </>
            }
          />
        </div>
        <div className="hero-side">
          <p className="hero-intro">{siteConfig.intro}</p>
          <ul className="hero-index" aria-label="Projects">
            {works.map((p, i) => (
              <li key={p.to}>
                <PageLink
                  to={p.to}
                  className={i === seen ? "on" : ""}
                  onPointerEnter={look(i)}
                  onFocus={look(i)}
                >
                  {p.title}
                </PageLink>
              </li>
            ))}
          </ul>
        </div>
        <h1 className="hero-name">
          <span>Armaghan</span> <span>Hasan</span>
        </h1>
      </div>
    </section>
  );
}
