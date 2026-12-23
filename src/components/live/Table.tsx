import { useEffect, useRef, useState } from "react";

/**
 * Frames of the station's own 3D model (03-demo.mp4), named after the board angle measured in each.
 * The model's animation stops at 28 degrees, so the slider does too.
 */
const angles = [0, 1, 2, 3, 4, 5, 7, 9, 12, 14, 16, 18, 20, 22, 24, 25, 26, 27, 28];
const first = angles.indexOf(18);
const frame = (angle: number) =>
  `/projects/ergoflow-station/tilt/${String(angle).padStart(2, "0")}.webp`;

export function Table() {
  const [step, setStep] = useState(first);
  const [near, setNear] = useState(false);
  const view = useRef<HTMLDivElement>(null);
  const tilt = angles[step];

  // the other frames load shortly before the table scrolls into view
  useEffect(() => {
    const seen = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), {
      rootMargin: "800px",
    });
    if (view.current) seen.observe(view.current);
    return () => seen.disconnect();
  }, []);

  return (
    <div className="table" data-ui>
      <div
        className="table-view"
        ref={view}
        role="img"
        aria-label={`3D model of the station with its board tilted ${tilt} degrees`}
      >
        {angles.map(
          (angle, i) =>
            (near || i === first) && (
              <img
                key={angle}
                src={frame(angle)}
                alt=""
                width={1320}
                height={1080}
                loading={near ? "eager" : "lazy"}
                className={i === step ? "on" : undefined}
              />
            ),
        )}
      </div>
      <div className="table-controls">
        <label>
          <span>
            Tilt <output>{tilt}°</output>
          </span>
          <input
            type="range"
            min={0}
            max={angles.length - 1}
            value={step}
            aria-valuetext={`${tilt} degrees`}
            onChange={(e) => {
              setNear(true);
              setStep(+e.target.value);
            }}
          />
        </label>
        <p role="status">
          {tilt === 0
            ? "Flat, for cutting and model making."
            : tilt < 16
              ? "A gentle slope, for writing and sketching."
              : "A drafting angle, so your neck stays up."}
        </p>
      </div>
    </div>
  );
}
