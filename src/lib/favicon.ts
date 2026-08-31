import { siteConfig } from "@/lib/data";

/** Dark glyph for light browser chrome. */
const LIGHT_UI_FAVICON = siteConfig.faviconLightUi;
/** Light glyph for dark browser chrome. */
const DARK_UI_FAVICON = siteConfig.faviconDarkUi;

function getFaviconHref(scheme: "light" | "dark") {
  return scheme === "dark" ? DARK_UI_FAVICON : LIGHT_UI_FAVICON;
}

function getFaviconLinks() {
  return Array.from(
    document.querySelectorAll<HTMLLinkElement>(
      'link[rel="icon"], link[rel="shortcut icon"]',
    ),
  );
}

function setFaviconHref(href: string) {
  const links = getFaviconLinks();
  if (links.length === 0) return;

  for (const link of links) {
    if (link.getAttribute("href") === href) continue;
    link.setAttribute("href", href);
  }
}

export function getBrowserColorScheme(): "light" | "dark" {
  if (typeof window === "undefined") return "dark";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export function applyBrowserFavicon() {
  setFaviconHref(getFaviconHref(getBrowserColorScheme()));
}

export function initBrowserFavicon() {
  applyBrowserFavicon();

  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const onChange = () => applyBrowserFavicon();

  if (typeof media.addEventListener === "function") {
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }

  media.addListener(onChange);
  return () => media.removeListener(onChange);
}
