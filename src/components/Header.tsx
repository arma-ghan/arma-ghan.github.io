import { useEffect, useRef } from "react";
import { Moon, Sun } from "lucide-react";
import { useLocation } from "react-router-dom";
import { Face } from "@/components/Face";
import { PageLink } from "@/components/PageLink";
import { useTheme } from "@/context/ThemeContext";
import { getProject } from "@/lib/data";

/** Takes the colours of whatever is under it; steps aside while you scroll down. */
export function Header() {
  const ref = useRef<HTMLElement>(null);
  const { pathname } = useLocation();
  const { toggleTheme } = useTheme();

  useEffect(() => {
    const el = ref.current!;
    let last = scrollY;
    let queued = 0;
    const update = () => {
      queued = 0;
      const y = scrollY;
      if (Math.abs(y - last) > 6 || y < 40) {
        el.classList.toggle("away", y > last && y > 120);
        last = y;
      }
      let under: HTMLElement | null = null;
      document.querySelectorAll<HTMLElement>("[data-field]").forEach((s) => {
        const r = s.getBoundingClientRect();
        if (r.top <= 34 && r.bottom > 34) under = s;
      });
      const style = under ? getComputedStyle(under as HTMLElement) : null;
      el.style.color = style?.color ?? "";
      el.style.backgroundColor =
        (under as HTMLElement | null)?.dataset.field === "clear"
          ? "transparent"
          : (style?.backgroundColor ?? "");
    };
    const onScroll = () => {
      queued ||= requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    addEventListener("fieldchange", onScroll);
    const theme = new MutationObserver(onScroll);
    theme.observe(document.documentElement, { attributeFilter: ["class"] });
    return () => {
      cancelAnimationFrame(queued);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      removeEventListener("fieldchange", onScroll);
      theme.disconnect();
    };
  }, [pathname]);

  // The right colours before any script has run.
  const project = getProject(pathname.match(/^\/projects\/([^/]+)/)?.[1]);
  const start = project && { color: project.ink, backgroundColor: project.field };
  const here = (on: boolean) => (on ? ("page" as const) : undefined);
  return (
    <header ref={ref} className="header" style={start}>
      <PageLink to="/" className="header-mark" aria-label="Armaghan Hasan, home">
        <Face id="mark" />
      </PageLink>
      <nav aria-label="Main">
        <PageLink to="/" aria-current={here(pathname === "/" || pathname.startsWith("/projects"))}>
          Work
        </PageLink>
        <PageLink to="/about/" aria-current={here(pathname.startsWith("/about"))}>
          About
        </PageLink>
        <PageLink to="/resume/" aria-current={here(pathname.startsWith("/resume"))}>
          Résumé
        </PageLink>
        <button
          type="button"
          className="header-theme"
          onClick={toggleTheme}
          aria-label="Switch between light and dark"
        >
          <Moon className="icon only-light" strokeWidth={2} />
          <Sun className="icon only-dark" strokeWidth={2} />
        </button>
      </nav>
    </header>
  );
}
