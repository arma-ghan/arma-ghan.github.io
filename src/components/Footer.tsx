import { useEffect, useState } from "react";
import { Face } from "@/components/Face";
import { PageLink } from "@/components/PageLink";
import { useTheme } from "@/context/ThemeContext";
import { siteConfig } from "@/lib/data";

function delhiTime() {
  return new Intl.DateTimeFormat("en-GB", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: siteConfig.timezone,
  }).format(new Date());
}

export function Footer() {
  const { toggleTheme } = useTheme();
  const [time, setTime] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const tick = () => setTime(delhiTime());
    tick();
    const t = setInterval(tick, 15_000);
    return () => clearInterval(t);
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      location.href = `mailto:${siteConfig.email}`;
    }
  };

  return (
    <footer className="footer" id="contact" data-field>
      <div className="footer-top">
        <div>
          <h2 className="footer-title rise">Make him smile</h2>
          <p className="footer-line rise">
            Write to me about a project, an internship or a football match.
            {time && <> It’s <span className="nowrap">{time}</span> in Delhi.</>}
          </p>
          <button type="button" className="button footer-copy" onClick={copy}>
            <span aria-live="polite">{copied ? "Address copied" : "Copy email address"}</span>
          </button>
        </div>
        <Face id="footer" className="footer-face" />
      </div>
      <a className="footer-mail" href={`mailto:${siteConfig.email}`}>
        {siteConfig.email}
      </a>
      <div className="footer-links">
        <a href={siteConfig.linkedin.href} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
        <a href={siteConfig.instagram.href} target="_blank" rel="noopener noreferrer">
          Instagram
        </a>
        <PageLink to="/resume/">Résumé</PageLink>
        <a href={siteConfig.phoneHref}>{siteConfig.phone}</a>
        <button type="button" onClick={toggleTheme}>
          <span className="only-light">Dark mode</span>
          <span className="only-dark">Light mode</span>
        </button>
      </div>
    </footer>
  );
}
