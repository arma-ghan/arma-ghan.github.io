import type { AnchorHTMLAttributes, MouseEvent } from "react";
import { useHref, useNavigate } from "react-router-dom";
import { nextArrival } from "@/lib/arrival";

/**
 * Internal link. Where the browser supports view transitions, a picture inside
 * the link marked `data-travels` becomes the next page's opening picture.
 */
export function PageLink({
  to,
  onClick,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & { to: string }) {
  const href = useHref(to);
  const navigate = useNavigate();

  const go = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey
    )
      return;
    e.preventDefault();

    const samePage =
      location.pathname.replace(/\/+$/, "") === href.replace(/\/+$/, "");
    if (samePage) return window.scrollTo({ top: 0, behavior: "smooth" });

    const move = async () => {
      const ready = nextArrival();
      navigate(to);
      await ready;
      window.scrollTo(0, 0);
      document.getElementById("main")?.focus({ preventScroll: true });
    };
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || calm) return void move();

    const traveller =
      e.currentTarget.querySelector<HTMLElement>("[data-travels]");
    if (traveller) traveller.style.viewTransitionName = "work";
    document.startViewTransition(() => {
      if (traveller) traveller.style.viewTransitionName = "";
      return move();
    });
  };

  return <a href={href} onClick={go} {...rest} />;
}
