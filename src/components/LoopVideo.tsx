import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

/** Muted loop that only runs on screen, and never for people who asked for less motion. */
export function LoopVideo({
  src,
  poster,
  label,
  control = false,
}: {
  src: string;
  poster: string;
  label: string;
  control?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current!;
    stopped.current = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !stopped.current) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = ref.current!;
    stopped.current = !v.paused;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <>
      <video
        ref={ref}
        src={src}
        poster={poster}
        aria-label={label}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      {control && (
        <button type="button" className="button loop-toggle" onClick={toggle}>
          {playing ? <Pause className="icon" aria-hidden /> : <Play className="icon" aria-hidden />}
          {playing ? "Pause" : "Play"}
        </button>
      )}
    </>
  );
}
