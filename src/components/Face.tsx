import type { ReactNode, Ref } from "react";
import { face } from "@/generated/face";

/** The order the marker travels in: hair, glasses, nose, jaw and ear, mouth. */
const ORDER = [
  2, 6, 9, 1, 8, 4, 10, 12, 22, 18, 24, 17, 19, 5, 16, 3, 15, 21, 13, 14, 7, 0,
  11, 23, 20,
];
const GLINTS = new Set([13, 14, 15, 21]);
const MOUTH = 20;

/**
 * Armaghan's self-portrait as live vector strokes.
 * `lenses` is drawn behind the frames and clipped to the two lenses.
 */
export function Face({
  id,
  lenses,
  camera,
  draw = false,
  className = "",
  label,
}: {
  id: string;
  lenses?: ReactNode;
  camera?: Ref<SVGGElement>;
  draw?: boolean;
  className?: string;
  label?: string;
}) {
  let clock = 0;
  return (
    <svg
      viewBox="0 0 480 480"
      className={`face ${draw ? "face--draw" : ""} ${className}`}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <defs>
        <clipPath id={`${id}-lenses`}>
          <path d={face.lensLeft} />
          <path d={face.lensRight} />
        </clipPath>
      </defs>
      <g ref={camera}>
        <path className="face-flower" d={face.flower} />
        {lenses && (
          <g className="face-lenses" clipPath={`url(#${id}-lenses)`}>
            {lenses}
          </g>
        )}
        {ORDER.map((i) => {
          const s = face.strokes[i];
          const dur = 0.12 + s.len / 1500;
          const delay = clock;
          clock += dur * 0.62;
          return (
            <path
              key={i}
              d={s.d}
              pathLength={1}
              className={
                i === MOUTH
                  ? "face-line face-mouth"
                  : GLINTS.has(i)
                    ? "face-line face-glint"
                    : "face-line"
              }
              style={
                draw
                  ? {
                      animationDuration: `${dur.toFixed(2)}s`,
                      animationDelay: `${delay.toFixed(2)}s`,
                    }
                  : undefined
              }
            />
          );
        })}
      </g>
    </svg>
  );
}

export function Flower({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="262 20 204 160" className={className} aria-hidden>
      <path className="face-flower" d={face.flower} />
    </svg>
  );
}
