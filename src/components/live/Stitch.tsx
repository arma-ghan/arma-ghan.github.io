import { useEffect, useMemo, useRef, useState, type PointerEvent } from "react";

const THREAD: Record<string, string> = {
  K: "#1d1714",
  W: "#ffffff",
  G: "#58a83f",
  P: "#e2738f",
};

/** Redrawn from the Cridget templates. */
const MOTIFS = {
  Egg: [
    "......KKKK......",
    "....KKWWWWKK....",
    "...KGGWWWWWWK...",
    "...KGGGWWWGGK...",
    "..KGGGWWWWGGGK..",
    "..KGGGWWWWGGGK..",
    ".KWGGWWWWWWGGWK.",
    ".KWWWWWWWWWWWWK.",
    "KWWWWWGGGGWWWWWK",
    "KWWWWGGGGGGWWWWK",
    "KWWWWGGGGGGWWWWK",
    "KGGWWGGGGGGWWGGK",
    "KGGGWWGGGGWWGGGK",
    ".KGGGWWWWWWGGGK.",
    ".KGGGWWWWWWGGGK.",
    "..KGGWWWWWWGGK..",
    "...KKWWWWWWKK...",
    ".....KKKKKK.....",
  ],
  Heart: [
    "..KKK...KKK..",
    ".KPPPK.KPPPK.",
    "KPWPPPKPPPPPK",
    "KPWPPPPPPPPPK",
    "KPPPPPPPPPPPK",
    ".KPPPPPPPPPK.",
    "..KPPPPPPPK..",
    "...KPPPPPK...",
    "....KPPPK....",
    ".....KPK.....",
    "......K......",
  ],
};
type Motif = keyof typeof MOTIFS;
const PHASES = ["Breathe in", "Hold", "Breathe out", "Hold"];

export function Stitch() {
  const [motif, setMotif] = useState<Motif>("Egg");
  const [done, setDone] = useState<ReadonlySet<number>>(new Set());
  const [beat, setBeat] = useState(-1);
  const svg = useRef<SVGSVGElement>(null);
  const last = useRef<[number, number] | null>(null);

  const rows = MOTIFS[motif];
  const cols = rows[0].length;
  const cells = useMemo(
    () => rows.flatMap((r, y) => [...r].map((c, x) => ({ x, y, c }))).filter((s) => s.c !== "."),
    [rows],
  );
  const finished = done.size === cells.length;
  const breathing = beat >= 0 && !finished;

  useEffect(() => {
    if (!breathing) return;
    const t = setTimeout(() => {
      setBeat((b) => b + 1);
      setDone((d) => {
        const next = cells.findIndex((_, i) => !d.has(i));
        return next < 0 ? d : new Set(d).add(next);
      });
    }, 1000);
    return () => clearTimeout(t);
  }, [breathing, beat, cells]);

  const at = (e: PointerEvent): [number, number] => {
    const r = svg.current!.getBoundingClientRect();
    return [
      ((e.clientX - r.left) / r.width) * (cols + 2) - 1,
      ((e.clientY - r.top) / r.height) * (rows.length + 2) - 1,
    ];
  };
  const sew = (e: PointerEvent) => {
    const to = at(e);
    const from = last.current ?? to;
    last.current = to;
    const steps = Math.ceil(Math.hypot(to[0] - from[0], to[1] - from[1]) * 3) + 1;
    const hit: number[] = [];
    for (let s = 0; s <= steps; s++) {
      const x = Math.floor(from[0] + ((to[0] - from[0]) * s) / steps);
      const y = Math.floor(from[1] + ((to[1] - from[1]) * s) / steps);
      const i = cells.findIndex((c) => c.x === x && c.y === y);
      if (i >= 0) hit.push(i);
    }
    if (hit.length) setDone((d) => new Set([...d, ...hit]));
  };

  const start = (m: Motif) => {
    setMotif(m);
    setDone(new Set());
    setBeat(-1);
  };

  return (
    <div className="stitch" data-ui>
      <svg
        ref={svg}
        className="cloth"
        viewBox={`-1 -1 ${cols + 2} ${rows.length + 2}`}
        role="img"
        aria-label={`Cross-stitch cloth with the ${motif.toLowerCase()} pattern, ${done.size} of ${cells.length} crosses stitched`}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          last.current = null;
          sew(e);
        }}
        onPointerMove={(e) => {
          if (e.buttons || e.pointerType === "touch") sew(e);
        }}
        onPointerUp={() => (last.current = null)}
      >
        {cells.map((c, i) =>
          done.has(i) ? (
            <path
              key={i}
              className="cross"
              stroke={THREAD[c.c]}
              d={`M${c.x + 0.12} ${c.y + 0.12}l.76 .76M${c.x + 0.88} ${c.y + 0.12}l-.76 .76`}
            />
          ) : (
            <circle key={i} className="hole" cx={c.x + 0.5} cy={c.y + 0.5} r={0.09} />
          ),
        )}
      </svg>
      <div className="stitch-side">
        <div className="breath" aria-hidden>
          <span
            className="breath-dot"
            style={
              {
                "--edge": breathing ? Math.floor(beat / 4) % 4 : 0,
                "--along": breathing ? (beat % 4) / 4 : 0,
              } as React.CSSProperties
            }
            data-edge={breathing ? Math.floor(beat / 4) % 4 : 0}
          />
          <span className="breath-word">
            {finished ? "Done" : breathing ? PHASES[Math.floor(beat / 4) % 4] : "Ready"}
          </span>
        </div>
        <p role="status">
          {finished
            ? `All ${cells.length} crosses. That is what calm looks like.`
            : `${done.size} of ${cells.length} crosses`}
        </p>
        <div className="stitch-actions">
          {finished ? (
            <button type="button" className="button" onClick={() => start(motif === "Egg" ? "Heart" : "Egg")}>
              Stitch the {motif === "Egg" ? "heart" : "egg"}
            </button>
          ) : (
            <button type="button" className="button" onClick={() => setBeat(breathing ? -1 : 0)}>
              {breathing ? "Pause" : "Stitch with my breath"}
            </button>
          )}
          {done.size > 0 && !finished && (
            <button type="button" className="button button--quiet" onClick={() => start(motif)}>
              Unpick it
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
