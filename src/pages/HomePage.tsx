import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { GraphicPanel } from "@/components/GraphicPanel";
import { Hero } from "@/components/Hero";
import { PageLink } from "@/components/PageLink";
import { Portrait } from "@/components/Portrait";
import { about, projects, type Project } from "@/lib/data";

const colours = (p: Project) =>
  ({ "--field": p.field, "--on-field": p.ink, "--spark": p.accent }) as CSSProperties;

export function HomePage() {
  const [furugiya, ...rest] = projects;
  return (
    <main id="main" tabIndex={-1}>
      <Hero />
      <h2 className="sr-only">Work</h2>

      <PageLink
        to={`/projects/${furugiya.slug}/`}
        className="landing"
        style={colours(furugiya)}
        data-field
      >
        <img
          className="landing-still"
          src={furugiya.mark.src}
          alt=""
          width={furugiya.mark.w}
          height={furugiya.mark.h}
        />
        <h3 className="landing-title rise">{furugiya.title}</h3>
        <Line project={furugiya} />
      </PageLink>

      <div className="panels">
        {rest.map((p) => (
          <PageLink
            key={p.slug}
            to={`/projects/${p.slug}/`}
            className={`panel panel--${p.slug}`}
            style={colours(p)}
            data-field
          >
            <div className="panel-picture">
              <img
                data-travels
                src={p.mark.src}
                alt=""
                width={p.mark.w}
                height={p.mark.h}
                loading="lazy"
              />
            </div>
            <h3 className="panel-title">{p.title}</h3>
            <Line project={p} still />
          </PageLink>
        ))}
        <GraphicPanel />
      </div>

      <section className="teaser" data-field>
        <Portrait />
        <div className="teaser-text">
          <h2 className="rise">Design with a personality</h2>
          <p className="statement rise">{about.statement}</p>
          <PageLink to="/about/" className="button rise">
            About me
          </PageLink>
        </div>
      </section>
    </main>
  );
}

function Line({ project, still = false }: { project: Project; still?: boolean }) {
  return (
    <div className={still ? "line" : "line rise"}>
      <p>{project.line}</p>
      <p className="line-go">
        {project.category}, {project.year}
        <ArrowRight className="icon" aria-hidden />
      </p>
    </div>
  );
}
