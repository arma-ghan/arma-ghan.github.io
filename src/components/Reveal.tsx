import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** Adds `.in` to every `.rise` element once, as it enters the screen. */
export function useReveals() {
  const { pathname } = useLocation();
  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("in");
          seen.unobserve(e.target);
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    document.querySelectorAll(".rise:not(.in)").forEach((el) => seen.observe(el));
    return () => seen.disconnect();
  }, [pathname]);
}
